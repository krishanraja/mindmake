import { JourneyEnd } from "@/components/mindmake/JourneyEnd";
import { Fragment, useRef, type ReactNode } from "react";
import { StoryLibrary } from "./StoryLibrary";
import { CompareNudge } from "./CompareNudge";
import { results, type Door } from "@/data/useCases";
import { AI_BRAIN_OFFER_ON, FIRST_STEP_LINE } from "@/lib/offer";

/**
 * The trace (the owner, 2026-12-03, on a phone: "These sections are really
 * poorly designed on mobile and they glitch as well", with the Drive folder's
 * Thinking Text component as the reference). A thread with a node per step,
 * as an AI answer shows its reasoning: every word is on the page from the
 * start, nothing opens, folds or changes size, and arriving steps draw their
 * thread and lift their words in once, by CSS alone, with no script running
 * while the page scrolls.
 */
export function TraceWords({ text }: { text: string }) {
  /* The spaces sit between the words, never inside them: a word lifts as its
     own inline block, and a block's trailing space would collapse. */
  return <>{text.split(" ").map((word, i) => <Fragment key={i}>{i ? " " : ""}<span className="mm-trace-word" style={{ ["--w" as string]: i }}>{word}</span></Fragment>)}</>;
}

/**
 * The first step, before day 1 of the Sprint (M5): the first node of the
 * brain's trace, in the canon's own sentence. Shown only once Krish's material
 * review turns AI_BRAIN_OFFER_ON on; its label reads on its own line, so the
 * thread's narrow margin never splits it.
 */
function FirstStep() {
  return <p className="mm-trace-row sprint-first" data-first-step>
    <span className="mm-trace-node" aria-hidden="true" /><small>Before day 1</small><span className="mm-trace-text"><TraceWords text={FIRST_STEP_LINE} /></span>
  </p>;
}

export function ProductSprint({ door, onStart, calls }: { door: Door; onStart: (door: Door) => void; calls?: ReactNode }) {
  const stories = useRef<HTMLDialogElement>(null);
  const openStories = () => {
    stories.current?.showModal();
    // The story deck first measures while its dialog is hidden.
    window.dispatchEvent(new Event("resize"));
  };
  const startFromStory = (to: Door) => {
    stories.current?.close();
    onStart(to);
  };
  const business = door === "gtm";
  const steps = [
    business ? "Pick one production, distribution or revenue decision." : "Agree your North Star and one real call or piece of work.",
    business ? "Build a working brief around that decision." : "Build your brain around the work.",
    "Test it on something new.",
    "Do it again on your own and keep the result.",
  ];
  return <section className="product-section sprint" id="built">
    {/* Two set rows, so the heading reads on two lines on every screen. */}
    <h2>{(business ? ["One decision, from", "brief to return."] : ["We build yours with", "you in 30 days."]).map((row, i) =>
      <span className="ln" key={row} style={{ ["--i" as string]: i }}><span>{row}{i ? "" : " "}</span></span>)}</h2>
    <div className="mm-trace sprint-trace">
      {door === "brain" && AI_BRAIN_OFFER_ON && <FirstStep />}
      <p className="mm-trace-row sprint-name"><span className="mm-trace-node" aria-hidden="true" />30-day Sprint</p>
      <ol className="sprint-weeks">{steps.map((step, i) => <li className="mm-trace-row" key={step}>
        <span className="mm-trace-node" aria-hidden="true" /><small>Week {i + 1}</small><span className="mm-trace-text"><TraceWords text={step} /></span>
      </li>)}</ol>
      <div className="mm-trace-row mm-trace-end product-receipt">
        <span className="mm-trace-node" aria-hidden="true" />
        <h3>What stays with you</h3>
        <p><TraceWords text={business ? "The finished work, the terms you agreed and a brief for the next release." : "Your brain, built out. Your standards, the systems you tested and a record of the call."} /></p>
      </div>
    </div>
    {calls}
    <noscript><a href="/#ways">Explore the stories</a></noscript>
    <div className="product-actions">
      <button className="product-story-link" onClick={openStories}>Explore the stories</button>
      <small>{results.length} results on the record</small>
      <CompareNudge page={door} />
    </div>
    <JourneyEnd page={business ? "gtm" : "brain"} onStart={() => onStart(door)} />
    <dialog ref={stories} className="product-stories" aria-label="Stories by wish">
      <button className="product-close" onClick={() => stories.current?.close()}>Close stories</button>
      <StoryLibrary door={door} deck onStart={startFromStory} />
    </dialog>
  </section>;
}
