import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { SEO } from "@/components/SEO";
import { LeadBrief } from "@/components/mindmake/LeadBrief";
import { MindmakeShell } from "@/components/mindmake/MindmakeShell";
import { TalkDirect } from "@/components/mindmake/HumanHandoff";
import { CALL_RECORD_ACTION, buildCallRecordHtml } from "@/data/callRecordSample";
import { track } from "@/lib/analytics";
import { briefArrivalOf, parseTalkArrival } from "@/lib/arrival";
import { callsHeading, talkRows } from "@/lib/talk";
import {
  CLIENT_KEEPS,
  CLIENT_KEEPS_TITLE,
  DOOR_NAME,
  FEE_LINE,
  FIRST_STEP_LINE,
  FIRST_STEP_NAME,
  PAYER_LEAD,
  SPRINT_LINE,
  SPRINT_NAME,
  TALK_PATH,
  TALK_PRIMARY_MODE,
} from "@/lib/offer";
import { START_LABEL } from "@/lib/publicLinks";
import { TALK_DIRECT_ACTION } from "@/content/handoff";
import "@/styles/mindmake.css";

/** The words on each call's story button, as M3 wrote them. */
const TALK_STORY_ACTION = "Read the story";

/**
 * The Talk door: where a leader brings the one call they cannot get wrong.
 *
 * Unlisted, noindex and linked from nowhere until the conversion path is
 * ruled (RULINGS in src/lib/offer.ts). Every word on it is either ruled
 * (DOOR_NAME), the canon's own sentence (the offer lines and the fee line,
 * copied from 01_CANON.md by offer.ts), a published story from
 * src/data/useCases.ts, or a client's own quote from src/data/testimonials.ts.
 * The payer's opening line is PAYER_LEAD, which stays null until it is ruled,
 * and nothing stands in its place.
 *
 * It reads the door a visit came through (from=ask|ctrl|mm, src=, a= and
 * decision=; src/lib/arrival.ts), records the arrival as talk_open, and hands
 * the door to the one action: the brief until the ruling (TALK_PRIMARY_MODE
 * "brief"), the direct form after it. Nothing on screen changes with the door.
 */

/** Opens the sample as its own page, the private brief's document, from memory. */
function openCallRecord() {
  const url = URL.createObjectURL(new Blob([buildCallRecordHtml()], { type: "text/html;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener";
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

export default function Talk() {
  const { search } = useLocation();
  const talk = useMemo(() => parseTalkArrival(search), [search]);
  const brief = useMemo(() => briefArrivalOf(talk), [talk]);
  const direct = TALK_PRIMARY_MODE === "direct";
  const [briefOpen, setBriefOpen] = useState(false);
  const [directOpen, setDirectOpen] = useState(false);
  const directRef = useRef<HTMLDivElement>(null);
  const rows = useMemo(talkRows, []);
  const calls = callsHeading();
  /* A call's whole story opens in a sheet, as every story on the site does
     (CLAUDE.md, "Stories never pin"), so pressing it never changes the size of
     the section it sits in. */
  const [storyId, setStoryId] = useState<string | null>(null);
  const sheetRef = useRef<HTMLDialogElement>(null);
  const story = rows.find((row) => row.id === storyId);
  useEffect(() => {
    const sheet = sheetRef.current;
    if (!sheet) return;
    if (story && !sheet.open) {
      if (typeof sheet.showModal === "function") sheet.showModal();
      else sheet.setAttribute("open", "");
    }
    if (!story && sheet.open) {
      if (typeof sheet.close === "function") sheet.close();
      else sheet.removeAttribute("open");
    }
  }, [story]);

  /* One arrival, one event: the door and its surface, never a ref. The refs
     go only where a person reads them, the brief or the direct form. */
  const announced = useRef(false);
  useEffect(() => {
    if (announced.current) return;
    announced.current = true;
    track("talk_open", { from: talk?.from ?? "talk", ...(talk?.src ? { src: talk.src } : {}) });
  }, [talk]);

  useEffect(() => {
    if (directOpen) directRef.current?.scrollIntoView({ block: "start" });
  }, [directOpen]);

  const start = () => (direct ? setDirectOpen(true) : setBriefOpen(true));

  return (
    <MindmakeShell onStart={start}>
      <SEO title={DOOR_NAME} description={FIRST_STEP_LINE} canonical={TALK_PATH} ogType="website" noindex />
      <article className="mm-legal-page mm-talk-page">
        <header className="mm-container mm-legal-hero">
          <h1>{DOOR_NAME}</h1>
          {PAYER_LEAD && <p>{PAYER_LEAD}</p>}
        </header>

        <div className="mm-container mm-legal-sections">
          <section>
            <h2>{FIRST_STEP_NAME}</h2>
            <div><p>{FIRST_STEP_LINE}</p></div>
          </section>
          <section>
            <h2>{SPRINT_NAME}</h2>
            <div>
              <p>{SPRINT_LINE}</p>
              <p>{CLIENT_KEEPS_TITLE}</p>
              <ul>{CLIENT_KEEPS.map((line) => <li key={line}>{line}</li>)}</ul>
              <p>{FEE_LINE}</p>
            </div>
          </section>
          <section>
            {calls ? <h2>{calls}</h2> : <div aria-hidden="true" />}
            <div>
              {rows.map(({ id, entry, quote }) => (
                <div key={id} data-talk-call={id}>
                  <h3>{entry.heading}</h3>
                  <p>&ldquo;{quote.text}&rdquo;</p>
                  <p><small>{quote.name ? `${quote.name}, ${quote.role}` : quote.role}</small></p>
                  <p>
                    <button className="mm-talk-story-open" type="button" data-talk-story={id} onClick={() => setStoryId(id)}>
                      {TALK_STORY_ACTION}
                    </button>
                  </p>
                </div>
              ))}
            </div>
          </section>
          {direct && directOpen && (
            <section>
              <h2>{TALK_DIRECT_ACTION}</h2>
              <div ref={directRef}><TalkDirect arrival={talk} /></div>
            </section>
          )}
        </div>

        <dialog
          ref={sheetRef}
          className="mm-talk-sheet"
          aria-label={story?.entry.heading ?? TALK_STORY_ACTION}
          onClose={() => setStoryId(null)}
        >
          <button className="mm-talk-sheet-close" type="button" aria-label="Close" onClick={() => setStoryId(null)}>×</button>
          {story && (
            <div data-talk-story-body={story.id}>
              <h2>{story.entry.heading}</h2>
              <p>{story.entry.startingPoint}</p>
              <p>{story.entry.whatWeDid}</p>
              <p>{story.entry.outcome}</p>
            </div>
          )}
        </dialog>

        <div className="mm-container mm-talk-actions">
          <button className="mm-button mm-button-quiet" type="button" onClick={openCallRecord}>
            {CALL_RECORD_ACTION}
          </button>
          <button className="mm-button" data-mm-primary type="button" onClick={start}>
            {direct ? TALK_DIRECT_ACTION : START_LABEL} <span aria-hidden="true">→</span>
          </button>
        </div>
      </article>
      {!direct && <LeadBrief open={briefOpen} onClose={() => setBriefOpen(false)} arrival={brief} />}
    </MindmakeShell>
  );
}
