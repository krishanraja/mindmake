import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { MindmakeShell } from "@/components/mindmake/MindmakeShell";
import { LeadBrief } from "@/components/mindmake/LeadBrief";
import { track } from "@/lib/analytics";
import { SEO } from "@/components/SEO";
import { useLeadBriefHistory } from "@/hooks/useLeadBriefHistory";
import { ProductSprint, TraceWords } from "@/components/mindmake/ProductSprint";
import { filmsMayLoad } from "@/lib/filmGate";
import { BrainStage } from "@/components/mindmake/BrainStage";
import { BRAIN_PARTS } from "@/components/mindmake/LiquidBrain";
import { buildOnScroll } from "@/lib/scrollBuild";
import "@/styles/mindmake.css";
import "@/styles/product-pages.css";
import { START_LABEL } from "@/lib/publicLinks";
import { AI_BRAIN_OFFER_ON } from "@/lib/offer";
import { callsHeading, talkRows } from "@/lib/talk";
import { aiBrainArrivalOf } from "@/lib/arrival";
import heroImage from "@/assets/films/aug2026/film-02-poster.jpg";
import heroImageWebp from "@/assets/films/aug2026/film-02-poster.webp";
import heroLoop from "@/assets/films/aug2026/film-02-loop.mp4";
import heroLoopWebm from "@/assets/films/aug2026/film-02-loop.webm";

/**
 * /ai-brain (Krish, 2026-11-28): the homepage's look and feel, the story told
 * in headlines rather than paragraphs, the hero film playing again (it had
 * been a still since 25 November), and the AI brain in 3D beside the words,
 * lighting the part of itself each passage is about as the reader scrolls:
 * the problem lights the North Star, how it knows you walks through Vision,
 * Taste, Judgement and Preferences, the 30 days light Standards. A tap on a
 * part, or an address such as /ai-brain#taste, lights it too.
 *
 * Headlines rise out of their lines as they arrive (the scroll-type spec,
 * reskinned): each line is a .ln mask. Nothing is hidden without script, an
 * observer or motion (src/hooks/useReveal.ts), and scroll is never held.
 */
const lines = (...rows: string[]) => rows.map((row, i) => <span className="ln" key={row} style={{ ["--i" as string]: i }}><span>{row}{i < rows.length - 1 ? " " : ""}</span></span>);

const PARTS = BRAIN_PARTS.map(([name]) => name) as string[];
const fromHash = () => {
  const slug = typeof location === "undefined" ? "" : decodeURIComponent(location.hash.slice(1));
  return PARTS.find((name) => name.toLowerCase().replace(/\s+/g, "-") === slug);
};

/**
 * The hero film. The server and the first client render are the poster alone,
 * so hydration has nothing to disagree about; the loop mounts after, only
 * where motion is allowed and the line is fast enough (src/lib/filmGate.ts),
 * and fades up over its own first frame once it is actually playing.
 */
function HeroFilm() {
  const [play, setPlay] = useState(false);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let live = true;
    void filmsMayLoad().then((ok) => { if (live && ok) setPlay(true); });
    return () => { live = false; };
  }, []);
  return <div className="product-hero-film" aria-hidden="true">
    <picture>
      <source srcSet={heroImageWebp} type="image/webp" />
      <img className="mm-plate-media" src={heroImage} alt="" decoding="async" {...{ fetchpriority: "high" }} />
    </picture>
    {play && <video className="mm-plate-media mm-plate-loop" poster={heroImage} autoPlay muted loop playsInline preload="auto"
      onPlaying={(event) => event.currentTarget.classList.add("is-live")}>
      {/* macOS WebKit can stall on the WebM even when it advertises support. */}
      <source src={heroLoop} type="video/mp4" />
      <source src={heroLoopWebm} type="video/webm" />
    </video>}
  </div>;
}

const TRUTHS = [
  ["Taste", "Correct its reading.", "A guess stays dotted until you say yes. Change the reading when it misses your point."],
  ["Judgement", "Weigh a choice.", "Your own rules come back as questions before a hard call."],
  ["Preferences", "Keep control of what you share.", "Nothing is shared or reused without your say."],
] as const;

/* The three calls paying buyers brought (M5), by DECISION_IDS, each with its
   published quote. Shown only once Krish's material review turns
   AI_BRAIN_OFFER_ON on. */
function Calls() {
  const rows = talkRows();
  const heading = callsHeading();
  return <div className="brain-calls" data-brain-calls>
    {heading && <h3>{heading}</h3>}
    <ul>{rows.map(({ id, entry, quote }) => <li key={id} data-call={id}>
      <strong>{entry.heading}</strong>
      <blockquote><p>&ldquo;{quote.text}&rdquo;</p></blockquote>
      <small>{quote.name ? `${quote.name}, ${quote.role}` : quote.role}</small>
    </li>)}</ul>
  </div>;
}

function Passage({ part, children }: { part: string; children: ReactNode }) {
  return <div className="brain-passage" data-brain-part={part}>{children}</div>;
}

export default function AiBrainLocked() {
  const { briefOpen, briefJourneyKey, openBrief, closeBrief } = useLeadBriefHistory();
  /* The door this visit came through, when the address names one; otherwise
     every brief opened here says it came from /ai-brain (M5). */
  const { search } = useLocation();
  const arrival = useMemo(() => aiBrainArrivalOf(search), [search]);
  const start = () => openBrief("brain");
  const startFromHero = () => {
    track("scoping_request", { source: "hero", route: "brain" });
    start();
  };
  const [active, setActive] = useState<string>("North Star");
  const pinnedByTap = useRef(0);
  const story = useRef<HTMLDivElement>(null);

  /* The part the reader is reading about: the last passage whose top has
     passed 55% of the screen. A tap holds its choice until the reader moves
     on to another passage. */
  useEffect(() => {
    const root = story.current;
    if (!root) return;
    const passages = [...root.querySelectorAll<HTMLElement>("[data-brain-part]")];
    let frame = 0, last = "";
    const read = () => {
      frame = 0;
      let at = passages[0];
      for (const passage of passages) if (passage.getBoundingClientRect().top < innerHeight * .55) at = passage;
      const part = at?.dataset.brainPart ?? "North Star";
      if (part === last) return;
      last = part;
      if (Date.now() - pinnedByTap.current < 400) return;
      setActive(part);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(read); };
    const hashPart = fromHash();
    if (hashPart) {
      setActive(hashPart);
      pinnedByTap.current = Date.now();
      document.getElementById("inside")?.scrollIntoView({ block: "start" });
    } else read();
    addEventListener("scroll", onScroll, { passive: true });
    return () => { removeEventListener("scroll", onScroll); cancelAnimationFrame(frame); };
  }, []);

  /* Each section builds as the reader reaches it, as the homepage does. */
  useEffect(() => {
    const root = story.current;
    if (!root) return;
    return buildOnScroll(root, { sections: ".product-section", title: "h2", lede: ".brain-lede", items: ".mm-trace-row" });
  }, []);

  const choose = (part: string) => { pinnedByTap.current = Date.now(); setActive(part); };

  return <MindmakeShell showMobileActionBar={false} mastheadAction="start" mainClassName="product-page brain-page" onStart={start} startLabel={START_LABEL}>
    <SEO title="Build your AI brain" description="An AI brain keeps your ideas, memories and plans in a private record you own." canonical="/ai-brain" />
    <header className="product-hero">
      <HeroFilm />
      <div>
        <h1>{lines("Teach your AI what", "experience taught you.")}</h1>
        <p>An AI brain keeps your ideas, memories and plans in a private record you own.</p>
        <button className="mm-button" data-early-start="brain" data-mm-primary data-mm-hero onClick={startFromHero}>{START_LABEL}</button>
      </div>
    </header>
    <div className="brain-story" ref={story}>
      <aside className="brain-aside" aria-label="Your AI brain">
        <BrainStage active={active} onSelect={choose} />
      </aside>
      <section className="product-section product-problem" id="you">
        <Passage part="North Star">
          <h2>{lines("The questions only", "you can answer.")}</h2>
          <p className="brain-lede">If you worked with someone new tomorrow, what would you have to teach them first?</p>
        </Passage>
      </section>
      <section className="product-section brain-inside" id="inside">
        <Passage part="Vision">
          <div>
            <h2>{lines("Your AI brain knows", "how you think.")}</h2>
            <p className="brain-lede">It holds your goals, taste and standards, so you can trust its answers.</p>
          </div>
        </Passage>
        {/* Three truths on one trace (the owner, 2026-12-03): each is whole on
            the page, and a tap lights its part on the brain, as scrolling to
            it does. Choosing one changes a node's colour and nothing's size. */}
        <ol className="mm-trace brain-truths">{TRUTHS.map(([part, title, detail]) =>
          <li className="mm-trace-row brain-truth" key={part} data-brain-part={part}>
            <button type="button" className="mm-trace-hit" aria-pressed={active === part} onClick={() => choose(part)}>
              <span className="mm-trace-node" aria-hidden="true" />
              <strong>{title}</strong>
              <span className="mm-trace-text"><TraceWords text={detail} /></span>
            </button>
          </li>)}
        </ol>
      </section>
      <div className="brain-passage" data-brain-part="Standards">
        <ProductSprint door="brain" onStart={openBrief} calls={AI_BRAIN_OFFER_ON ? <Calls /> : undefined} />
      </div>
    </div>
    <LeadBrief open={briefOpen} onClose={closeBrief} route="brain" presentation="drawer" journeyKey={briefJourneyKey} arrival={arrival} />
  </MindmakeShell>;
}
