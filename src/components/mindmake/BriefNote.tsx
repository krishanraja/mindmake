import { useId, useState, type FormEvent } from "react";
import { track } from "@/lib/analytics";
import { analyticsAllowed } from "@/lib/consent";
import type { TalkArrival } from "@/lib/arrival";
import { REPLY_PROMISE } from "@/lib/offer";
import { postPersonalRead } from "@/lib/personalReadClient";
import { CONTACT_EMAIL } from "@/lib/publicLinks";
import { anyEmailProblem } from "@/lib/workEmail";

/**
 * The note: the one way a leader asks for a conversation (Ruling, Krish,
 * 2026-12-17: one system, opened from the end of the brief, the day-14 email,
 * the dead ends and `?talk` links). At the end of the brief it asks for the
 * call alone, because the brief already knows the rest. Opened on its own
 * (`?talk`) it also asks for the name, the work email and the company.
 *
 * It posts a handoff with reason ask-direct to mindmake-personal-read. No
 * division and no "when": the server takes neither for a note.
 */

export const NOTE_TITLE = "Want to talk this through with me?";
export const NOTE_STANDALONE_TITLE = "Tell me the call on your mind";
/** The deep brief's note, as the approved mock drew it: one question, one box. */
export const NOTE_COMPACT_TITLE = "What's the call on your mind?";
export const NOTE_SEND = "Send";
export const NOTE_SENT_TITLE = "Thank you. That's with me now.";
export const NOTE_CALL_MAX = 200;
export const NOTE_COMPANY_MAX = 120;
export const NOTE_NAME_MAX = 80;
export const NOTE_COMPANY_MISSING = "Add your company so I know who I'm replying to.";
export const NOTE_CALL_MISSING = "Tell me the call in a line or two.";
export const NOTE_NAME_MISSING = "Add your first and last name.";

export const noteLabel = (company: string) =>
  `Tell me the call on your mind at ${company}, in a line or two. Your brief comes with it, so you won't have to explain twice.`;

const oneLine = (value: string, max: number) => value.trim().replace(/\s+/g, " ").slice(0, max);

export interface NoteSender {
  email: string;
  company: string;
  call: string;
  firstName?: string;
  lastName?: string;
}

/** The body the note sends: nothing the visitor did not give, never a guess
 *  dressed as an answer. Names only when both are known. Pure. */
export function noteRequestBody(sender: NoteSender, arrival: TalkArrival | null) {
  const firstName = oneLine(sender.firstName ?? "", NOTE_NAME_MAX);
  const lastName = oneLine(sender.lastName ?? "", NOTE_NAME_MAX);
  return {
    action: "handoff" as const,
    reason: "ask-direct" as const,
    email: sender.email.trim().toLowerCase(),
    company: oneLine(sender.company, NOTE_COMPANY_MAX),
    call_text: oneLine(sender.call, NOTE_CALL_MAX),
    ...(firstName && lastName ? { first_name: firstName, last_name: lastName } : {}),
    ...(arrival ? { from_source: arrival.from } : {}),
    ...(arrival?.src ? { from_surface: arrival.src } : {}),
    ...(arrival?.askRef ? { ask_ref: arrival.askRef } : {}),
    ...(arrival?.decisionRef ? { decision_ref: arrival.decisionRef } : {}),
  };
}

interface BriefNoteProps {
  /** Opened on its own: also asks for the name, email and company. */
  standalone?: boolean;
  company?: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  arrival?: TalkArrival | null;
  /** Where the note was opened from, for the one analytics event. */
  surface: "brief" | "talk";
  /** Under a deep brief: the mock's one question, one box and an arrow. */
  compact?: boolean;
}

type Sending = "idle" | "sending" | "sent" | "failed";

export function BriefNote({ standalone = false, company = "", email = "", firstName = "", lastName = "", arrival = null, surface, compact = false }: BriefNoteProps) {
  const id = useId();
  const [call, setCall] = useState("");
  const [fields, setFields] = useState({ firstName, lastName, email, company });
  const [problem, setProblem] = useState("");
  const [sending, setSending] = useState<Sending>("idle");

  const set = (key: keyof typeof fields) => (value: string) => {
    setFields((current) => ({ ...current, [key]: value }));
    setProblem("");
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending === "sending") return;
    const sender = standalone ? fields : { firstName, lastName, email, company };
    if (standalone && (!sender.firstName.trim() || !sender.lastName.trim())) { setProblem(NOTE_NAME_MISSING); return; }
    const emailProblem = anyEmailProblem(sender.email);
    if (emailProblem) { setProblem(emailProblem); return; }
    if (!sender.company.trim()) { setProblem(NOTE_COMPANY_MISSING); return; }
    if (!call.trim()) { setProblem(NOTE_CALL_MISSING); return; }
    setProblem("");
    setSending("sending");
    try {
      const source = analyticsAllowed() ? arrival : null;
      const response = await postPersonalRead(noteRequestBody({ ...sender, call }, source));
      if (!response.ok) throw new Error(String(response.status));
      const data = await response.json();
      if (data?.status !== "received") throw new Error("not-received");
      setSending("sent");
      track("talk_request", { from: source?.from ?? surface });
    } catch {
      setSending("failed");
    }
  };

  if (sending === "sent") {
    return (
      <div className="mm-brief-note is-sent" role="status" data-brief-note="sent">
        <p className="mm-brief-note-title">{NOTE_SENT_TITLE}</p>
        <p>{REPLY_PROMISE}</p>
      </div>
    );
  }

  const field = (key: "firstName" | "lastName" | "email" | "company", label: string, extra: Record<string, string>) => (
    <p className="mm-brief-note-field">
      <label htmlFor={`${id}-${key}`}>{label}</label>
      <input
        id={`${id}-${key}`}
        value={fields[key]}
        onChange={(event) => set(key)(event.target.value)}
        {...extra}
      />
    </p>
  );

  const failed = sending === "failed" && (
    <p className="mm-form-error" role="alert">
      That didn't send. Email me at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> and I'll reply all the same.
    </p>
  );

  if (compact && !standalone) {
    return (
      <form className="mm-brief-note is-compact" data-brief-note="compact" onSubmit={(event) => void submit(event)} noValidate>
        <label htmlFor={`${id}-call`} className="mm-brief-note-question">{NOTE_COMPACT_TITLE}</label>
        <div className="mm-brief-note-row">
          <textarea id={`${id}-call`} rows={2} maxLength={NOTE_CALL_MAX} value={call} onChange={(event) => { setCall(event.target.value); setProblem(""); }} />
          <button className="mm-button" type="submit" aria-label={NOTE_SEND} disabled={sending === "sending"}>
            <span aria-hidden="true">→</span>
          </button>
        </div>
        {problem && <p className="mm-form-error" role="alert">{problem}</p>}
        {failed}
        <small>{REPLY_PROMISE}</small>
      </form>
    );
  }

  return (
    <form className="mm-brief-note" data-brief-note={standalone ? "standalone" : "brief"} onSubmit={(event) => void submit(event)} noValidate>
      {standalone ? (
        <>
          <div className="mm-brief-note-pair">
            {field("firstName", "First name", { autoComplete: "given-name", maxLength: String(NOTE_NAME_MAX), enterKeyHint: "next" })}
            {field("lastName", "Last name", { autoComplete: "family-name", maxLength: String(NOTE_NAME_MAX), enterKeyHint: "next" })}
          </div>
          {field("email", "Work email", { type: "email", inputMode: "email", autoComplete: "email", autoCapitalize: "none", spellCheck: "false", enterKeyHint: "next" })}
          {field("company", "Company", { autoComplete: "organization", maxLength: String(NOTE_COMPANY_MAX), enterKeyHint: "next" })}
          <p className="mm-brief-note-field">
            <label htmlFor={`${id}-call`}>The call on your mind</label>
            <textarea id={`${id}-call`} rows={3} maxLength={NOTE_CALL_MAX} value={call} aria-describedby={`${id}-hint`} onChange={(event) => { setCall(event.target.value); setProblem(""); }} />
            <small id={`${id}-hint`}>A line or two is enough. I read it before I reply.</small>
          </p>
        </>
      ) : (
        <>
          <p className="mm-brief-note-title">{NOTE_TITLE}</p>
          <label htmlFor={`${id}-call`}>{noteLabel(company)}</label>
          <textarea id={`${id}-call`} rows={2} maxLength={NOTE_CALL_MAX} value={call} onChange={(event) => { setCall(event.target.value); setProblem(""); }} />
        </>
      )}
      {problem && <p className="mm-form-error" role="alert">{problem}</p>}
      {failed}
      <p className="mm-brief-note-send">
        <button className="mm-button" type="submit" disabled={sending === "sending"}>
          {NOTE_SEND} <span aria-hidden="true">→</span>
        </button>
        <small>{REPLY_PROMISE}</small>
      </p>
    </form>
  );
}
