import { type FormEvent, useCallback, useEffect, useRef, useState } from "react";
import { SEO } from "@/components/SEO";
import { MindmakeShell } from "@/components/mindmake/MindmakeShell";
import { writtenOn } from "@/lib/ideaFormat";
import { CONTACT_EMAIL } from "@/lib/publicLinks";
import { LINE_CONSENT_VERSION, LINE_MAX_CHARS, normaliseCaller, type LineAnswer, type LineView } from "../../supabase/functions/mindmake-line/core";
import "@/styles/mindmake.css";
import "@/styles/line.css";

/**
 * The page behind a leader's private link to the line: what happens when they
 * ring, the number to ring, and one press for each short line they said.
 *
 * Built like /confirm. The link's key is in the fragment, which never reaches
 * a server log, and leaves the address bar as soon as it is read. Opening the
 * page only looks (email systems open links to scan them); every change waits
 * for a press. Every press answers with the page as it now stands, so what is
 * on screen is always what is stored.
 *
 * When supabase/functions/mindmake-line is switched off, this page says it could
 * not be opened. If the words a leader agrees to
 * change, change LINE_CONSENT_VERSION in its core.ts with them.
 */

export const LINE_COPY = {
  title: "Your private line",
  opening: "Opening your page",
  agreeTitle: "Before you ring us",
  agreeLede: "You talk about your work. Near the end you are given up to three short lines in your own words, and you choose which ones to keep. The lines you keep become the start of your private Mindmake profile.",
  agreePoints: (until: string, onWhatsapp = false) => [
    "You will be talking to software, not to a person.",
    "The sound of the call is not recorded. What is said is written down. ElevenLabs, the company that runs the voice, keeps that written record for 30 days. We can read it until then, and then it is deleted.",
    `Other companies handle the conversation for us. ElevenLabs runs the voice, Anthropic's AI works out what to say, and Twilio carries the phone call.${onWhatsapp ? " Meta carries the messages if you use WhatsApp." : ""}`,
    `After those 30 days, the only words of yours that we still have are the lines you choose to keep. You choose with the 1 key on the phone${onWhatsapp ? ", a button in WhatsApp," : ""} or Keep it on this page.`,
    "If a conversation ends before you have chosen, up to three lines wait on this page for your answer. A line you do not answer is deleted after 30 days. We can read the lines you keep and the ones still waiting.",
    `You can come back to this page at any time and press Delete everything. We delete whatever is still here after ${until}.`,
  ],
  phoneLabel: "The phone number you will use",
  phoneHint: "Start with the country code, for example +44 or +1. We use the number once, to make a one-way code that tells us a call is yours. We do not store the number.",
  agree: "I agree, show me the number to ring",
  phoneInvalid: "That number does not look complete. Start with the country code, for example +44 or +1.",
  ringTitle: "You can ring us now",
  ringLede: "Use the phone number you gave us, so that we know the lines are yours.",
  ring: (number: string) => `Ring ${number}`,
  whatsapp: "Message us on WhatsApp",
  noNumber: "There is no number to ring yet. Please open this page again another day.",
  afterwards: "When you have finished, come back to this page to see your lines. They can take a minute or two to arrive.",
  look: "Show me my lines",
  none: "No lines have arrived yet. Please try again in a minute.",
  otherNumber: "Use a different phone number",
  lineTitle: "Is this how you would say it?",
  left: (count: number) => (count === 1 ? "1 line to answer" : `${count} lines to answer`),
  keep: "Keep it",
  change: "Change it",
  leaveOut: "Leave it out",
  editLabel: "Write it the way you would say it",
  keepMine: "Keep my version",
  back: "Go back",
  refused: `Please take out any email address, phone number, web address or password, and use no more than ${LINE_MAX_CHARS} characters. Then press Keep my version again.`,
  keptTitle: "The lines you kept",
  keptLede: (until: string) => `We can read these lines. We delete whatever is still here after ${until}.`,
  keptNone: "You left every line out, so there are no lines here.",
  reopen: "Change it or leave it out",
  again: "To add more lines, ring us again.",
  deleteAll: "Delete everything",
  deleteAsk: "This deletes every line on this page and closes your link. It cannot be undone.",
  deleteYes: "Yes, delete everything",
  deletedTitle: "Everything is deleted",
  deleted: "Your lines and the code made from your phone number are gone, and this link no longer works. ElevenLabs deletes its written record of each conversation 30 days after it took place. To have it deleted sooner, email us at",
  closedTitle: "This link is closed",
  closed: "Either you deleted everything, or the link ran out. To start again, email us at",
  incompleteTitle: "This link is incomplete",
  incomplete: "Please open it again from the message it came in. If it still does not open, email us at",
  unreachableTitle: "We could not open this page",
  unreachable: "The line may not be open yet, or your connection dropped.",
  tryAgain: "Try again",
  failed: "That did not go through. Please press it again.",
  tooMany: "That was a lot of presses in a short time. Please wait ten minutes, then try again.",
} as const;

type Problem = "incomplete" | "closed" | "unreachable";
type Action = "view" | "accept" | "answer" | "close";

const dayOf = (iso: string) =>
  writtenOn(new Date(iso).toISOString().slice(0, 10));

const codeOf = async (error: unknown): Promise<string> => {
  const context = (error as { context?: unknown } | null)?.context;
  if (!(context instanceof Response)) return "";
  const body = await context.clone().json().catch(() => null) as { error?: unknown } | null;
  return typeof body?.error === "string" ? body.error : "";
};

const isView = (data: unknown): data is LineView =>
  Boolean(data && typeof data === "object" && Array.isArray((data as LineView).lines) && typeof (data as LineView).expiresAt === "string");

export default function Line() {
  const [view, setView] = useState<LineView | null>(null);
  const [problem, setProblem] = useState<Problem | null>(null);
  const [deleted, setDeleted] = useState(false);
  const [answered, setAnswered] = useState(false);
  const [otherNumber, setOtherNumber] = useState(false);
  const [phone, setPhone] = useState("");
  const [reopened, setReopened] = useState<string | null>(null);
  const [draft, setDraft] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [message, setMessage] = useState("");
  /* Read once: the fragment is cleared as soon as it is read, and React's
     development double run must not call a good link incomplete. */
  const token = useRef<string>();
  const busy = useRef(false);
  const pressed = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const editor = useRef<HTMLTextAreaElement>(null);

  /** One request at a time. The page as it now stands, or null when nothing came back to show. */
  const send = useCallback(async (action: Action, extra: Record<string, unknown> = {}): Promise<LineView | null> => {
    if (busy.current) return null;
    busy.current = true;
    setMessage("");
    try {
      const { supabase } = await import("@/integrations/supabase/client");
      const { data, error } = await supabase.functions.invoke(`mindmake-line?action=${action}`, { body: { token: token.current, ...extra } });
      if (error) {
        const code = await codeOf(error);
        if (code === "link_closed" || code === "link_expired") setProblem("closed");
        else if (code === "link_invalid") setProblem("incomplete");
        else if (code === "phone_invalid") setMessage(LINE_COPY.phoneInvalid);
        else if (code === "line_refused") setMessage(LINE_COPY.refused);
        else if (action === "view" && !pressed.current) setProblem("unreachable");
        else setMessage(code === "too_many_requests" ? LINE_COPY.tooMany : LINE_COPY.failed);
        return null;
      }
      if (action === "close") {
        setDeleted(true);
        setView(null);
        return null;
      }
      if (!isView(data)) throw new Error("not a view");
      setView(data);
      setProblem(null);
      return data;
    } catch {
      if (action === "view" && !pressed.current) setProblem("unreachable");
      else setMessage(LINE_COPY.failed);
      return null;
    } finally {
      busy.current = false;
    }
  }, []);

  useEffect(() => {
    if (token.current !== undefined) return;
    token.current = window.location.hash.replace(/^#/, "");
    if (window.location.hash) window.history.replaceState(window.history.state, "", `${window.location.pathname}${window.location.search}`);
    if (token.current) void send("view");
    else setProblem("incomplete");
  }, [send]);

  const waiting = view?.lines.filter((line) => line.state === "proposed") ?? [];
  const kept = view?.lines.filter((line) => line.state === "kept") ?? [];
  const current = kept.find((line) => line.id === reopened) ?? waiting[0];
  const until = view ? dayOf(view.expiresAt) : "";
  const stage = deleted ? "deleted"
    : problem ?? (!view ? "opening"
      : !view.consented || otherNumber ? "agree"
        : current ? "line"
          : kept.length || answered ? "kept" : "ring");

  /* A new screen is read from its heading, but only after a press: nothing
     takes the focus while the page is opening. */
  useEffect(() => {
    if (pressed.current) heading.current?.focus();
  }, [stage]);
  useEffect(() => {
    if (draft !== null && document.activeElement !== editor.current) editor.current?.focus();
  }, [draft]);

  const press = (work: () => Promise<unknown> | void) => () => {
    if (busy.current) return;
    pressed.current = true;
    void work();
  };

  const accept = async (event: FormEvent) => {
    event.preventDefault();
    if (busy.current) return;
    pressed.current = true;
    if (!normaliseCaller(phone)) { setMessage(LINE_COPY.phoneInvalid); return; }
    if (await send("accept", { phone, consent: LINE_CONSENT_VERSION })) {
      setPhone("");
      setOtherNumber(false);
    }
  };

  const answer = async (given: LineAnswer) => {
    if (!current) return;
    /* Rewritten into the same words is a plain yes to them. */
    const same = given === "change" && draft?.trim() === current.line;
    if (await send("answer", { lineId: current.id, answer: same ? "keep" : given, ...(given === "change" && !same ? { words: draft } : {}) })) {
      setAnswered(true);
      setReopened(null);
      setDraft(null);
    }
  };

  const look = async () => {
    const now = await send("view", { look: true });
    if (now && !now.lines.length) setMessage(LINE_COPY.none);
  };

  const editing = draft !== null;
  /* It cannot be undone, so it asks once. */
  const deleteAll = deleting ? (
    <div className="mm-line-delete" role="group" aria-label={LINE_COPY.deleteAll}>
      <p role="alert">{LINE_COPY.deleteAsk}</p>
      <div className="mm-line-actions">
        <button className="mm-button mm-button-quiet" type="button" onClick={press(() => send("close"))}>{LINE_COPY.deleteYes}</button>
        <button className="mm-button mm-button-quiet" type="button" onClick={press(() => setDeleting(false))}>{LINE_COPY.back}</button>
      </div>
    </div>
  ) : (
    <div className="mm-line-actions">
      <button className="mm-button mm-button-quiet" type="button" onClick={press(() => { setMessage(""); setDeleting(true); })}>{LINE_COPY.deleteAll}</button>
    </div>
  );
  /** The number and WhatsApp, whichever there are. One primary, on the screen that is for ringing. */
  const ways = (primary: boolean) => view && (view.phone || view.whatsapp) && (
    <div className="mm-line-actions">
      {view.phone && <a className={primary ? "mm-button" : "mm-button mm-button-quiet"} data-mm-primary={primary || undefined} href={`tel:${view.phone.replace(/[^+\d]/g, "")}`}>{LINE_COPY.ring(view.phone)}</a>}
      {view.whatsapp && <a className="mm-button mm-button-quiet" href={`https://wa.me/${view.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noreferrer">{LINE_COPY.whatsapp}</a>}
    </div>
  );
  const said = <p className="mm-form-error mm-line-message" role="alert">{message}</p>;
  const title = {
    opening: LINE_COPY.opening,
    agree: LINE_COPY.agreeTitle,
    ring: LINE_COPY.ringTitle,
    line: LINE_COPY.lineTitle,
    kept: LINE_COPY.keptTitle,
    deleted: LINE_COPY.deletedTitle,
    closed: LINE_COPY.closedTitle,
    incomplete: LINE_COPY.incompleteTitle,
    unreachable: LINE_COPY.unreachableTitle,
  }[stage];

  return (
    <MindmakeShell onStart={() => window.location.assign("/?start=1")} showMobileActionBar={false}>
      <SEO title={LINE_COPY.title} description="The private page behind a link from Mindmake." canonical="/line" noindex />
      <article className="mm-legal-page mm-line-page" data-stage={stage}>
        <header className="mm-container mm-legal-hero">
          <h1 ref={heading} tabIndex={-1}>{title}</h1>
          {stage === "agree" && <p>{LINE_COPY.agreeLede}</p>}
          {stage === "ring" && <p>{view?.phone || view?.whatsapp ? LINE_COPY.ringLede : LINE_COPY.noNumber}</p>}
          {stage === "kept" && <p>{kept.length ? LINE_COPY.keptLede(until) : LINE_COPY.keptNone}</p>}
          {stage === "deleted" && <p>{LINE_COPY.deleted} <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>}
          {stage === "closed" && <p>{LINE_COPY.closed} <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>}
          {stage === "incomplete" && <p>{LINE_COPY.incomplete} <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>}
          {stage === "unreachable" && <p>{LINE_COPY.unreachable}</p>}
        </header>

        {stage === "agree" && (
          <div className="mm-container mm-line-body">
            <ul className="mm-line-points">{LINE_COPY.agreePoints(until, view?.offersWhatsapp).map((point) => <li key={point}>{point}</li>)}</ul>
            <form className="mm-line-form" onSubmit={accept} noValidate>
              <label htmlFor="line-phone">{LINE_COPY.phoneLabel}</label>
              <input id="line-phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={40} aria-describedby="line-phone-hint" value={phone} onChange={(event) => setPhone(event.target.value)} />
              <p id="line-phone-hint">{LINE_COPY.phoneHint}</p>
              <button className="mm-button" data-mm-primary type="submit">{LINE_COPY.agree}</button>
              {said}
            </form>
          </div>
        )}

        {stage === "ring" && view && (
          <div className="mm-container mm-line-body">
            {ways(true)}
            <p>{LINE_COPY.afterwards}</p>
            <div className="mm-line-actions">
              <button className="mm-button mm-button-quiet" type="button" onClick={press(look)}>{LINE_COPY.look}</button>
              <button className="mm-button mm-button-quiet" type="button" onClick={press(() => { setMessage(""); setOtherNumber(true); })}>{LINE_COPY.otherNumber}</button>
            </div>
            {deleteAll}
            {said}
          </div>
        )}

        {stage === "line" && current && (
          <div className="mm-container mm-line-body">
            {/* Reading and rewriting share one space, so nothing moves when one
                becomes the other. The one not in use is hidden from everybody. */}
            <div className="mm-line-stack">
              <blockquote aria-live="polite" data-long={current.line.length > 140 || undefined} style={{ visibility: editing ? "hidden" : "visible" }}>{current.line}</blockquote>
              <div className="mm-line-edit" style={{ visibility: editing ? "visible" : "hidden" }}>
                <label htmlFor="line-words">{LINE_COPY.editLabel}</label>
                <textarea id="line-words" ref={editor} maxLength={LINE_MAX_CHARS} value={draft ?? current.line} onChange={(event) => setDraft(event.target.value)} />
              </div>
            </div>
            <div className="mm-line-stack">
              <div className="mm-line-actions" style={{ visibility: editing ? "hidden" : "visible" }}>
                <button className="mm-button" data-mm-primary type="button" onClick={press(() => answer("keep"))}>{LINE_COPY.keep}</button>
                <button className="mm-button mm-button-quiet" type="button" onClick={press(() => { setMessage(""); setDraft(current.line); })}>{LINE_COPY.change}</button>
                <button className="mm-button mm-button-quiet" type="button" onClick={press(() => answer("leave_out"))}>{LINE_COPY.leaveOut}</button>
              </div>
              <div className="mm-line-actions" style={{ visibility: editing ? "visible" : "hidden" }}>
                <button className="mm-button" type="button" onClick={press(() => answer("change"))}>{LINE_COPY.keepMine}</button>
                <button className="mm-button mm-button-quiet" type="button" onClick={press(() => { setMessage(""); setDraft(null); })}>{LINE_COPY.back}</button>
              </div>
            </div>
            {!reopened && <p className="mm-line-count">{LINE_COPY.left(waiting.length)}</p>}
            {said}
          </div>
        )}

        {stage === "kept" && (
          <div className="mm-container mm-line-body">
            {kept.length > 0 && (
              <ul className="mm-line-kept">
                {kept.map((line) => (
                  <li key={line.id}>
                    <p id={`line-${line.id}`}>{line.line}</p>
                    <button className="mm-button mm-button-quiet mm-button-small" type="button" aria-describedby={`line-${line.id}`} onClick={press(() => { setMessage(""); setReopened(line.id); })}>{LINE_COPY.reopen}</button>
                  </li>
                ))}
              </ul>
            )}
            {(view?.phone || view?.whatsapp) && <p>{LINE_COPY.again}</p>}
            {ways(false)}
            {deleteAll}
            {said}
          </div>
        )}

        {stage === "unreachable" && (
          <div className="mm-container mm-line-body">
            <button className="mm-button" data-mm-primary type="button" onClick={() => void send("view")}>{LINE_COPY.tryAgain}</button>
          </div>
        )}
      </article>
    </MindmakeShell>
  );
}
