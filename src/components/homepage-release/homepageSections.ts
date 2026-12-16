import writingImage from "../../../prototypes/website-redesign-recovery/new-age-leadership/media/history-writing-s2.webp";
import loomImage from "../../../prototypes/website-redesign-recovery/new-age-leadership/media/history-loom-s2.webp";
import calculatorImage from "../../../prototypes/website-redesign-recovery/new-age-leadership/media/history-calculator-s2.webp";
import satnavImage from "../../../prototypes/website-redesign-recovery/new-age-leadership/media/history-satnav-s2.webp";
import { attendeeBrands } from "@/data/rebuildProof";
import { canShowStoryQuote, featuredQuotes, publicClientQuotes } from "@/data/testimonials";
import { partSlug, WAYS, type BrainPart, type WayCard } from "@/data/ways";
import { placeholderFor, srcsetFor } from "@/lib/responsiveImages";
import { buildOnScroll } from "@/lib/scrollBuild";
import { track } from "@/lib/analytics";
import { swipeIntent, tieLast } from "@/components/leadership-chapters/storyFinder";
import { mountTiltCards } from "@/lib/tiltCard";
import { revealOnArrival } from "@/hooks/useReveal";
import trapFocus from "@/assets/traps/traps-focus-r01-800.webp";
import trapTime from "@/assets/traps/traps-time-r01-800.webp";
import trapIp from "@/assets/traps/traps-ip-r01-800.webp";
import trapTruth from "@/assets/traps/traps-truth-r01-800.webp";
import trapThink from "@/assets/traps/traps-think-r01-800.webp";

/**
 * The homepage after its opening, in three sections since 2026-12-02 (Ruling,
 * Krish, 2026-10-24: "drastically simplify everything here to be probably
 * three sections"; every page answers what problem it solves, how it solves
 * it, and what the reader gets and how they know it works).
 *
 * 1. The problem: we have been here before. The four eras of the old history
 *    chapter, each on its own picture from that chapter, in a carousel swiped
 *    through time from left to right; a tile turns on a tap; nothing pins
 *    ("keeping a user here for so long through the scroll... is not worth
 *    it").
 * 2. How it helps: "Ways an AI brain can level you up.", one card per way.
 * 3. What you get and how you know: "We build yours with you in 30 days.",
 *    the client quote board, the attendees' businesses and the way in
 *    (Krish, 2026-12-02: "the 30 days headline - subheading, logo carousel,
 *    and one quote board are all that is really needed").
 *
 * "Your AI brain knows how you think." moved to /ai-brain on
 * 2026-11-11 (src/components/mindmake/chiefOfStaff.ts).
 *
 * The carousels and pictures follow Krish's review on the phone, 24 October
 * 2026: "make these cards a carousel, which the user obviously knows they have
 * to scroll through, time left to right", and the pictures "faded enough that
 * the text is all visible". A picture sits behind its card under the card's
 * own ink, never under less than 90% of it where text can fall, so the words
 * keep their contrast whatever the picture holds (homepageSections.css).
 *
 * Hand-written, like heroRotation.ts; scripts/qa/build-homepage-release.mjs
 * injects it between the R3 opening and footer, and the hero's way in after
 * the doors.
 */

/* Every heading in fixed rows, the same on every screen (Krish, 2026-12-02:
   "Visually headings should all occupy the same number of lines on all
   devices"): each row is one unbroken line, and the size scales so the
   longest row fits the narrowest phone (homepageSections.css). */
/* Rows are blocks, so a reader sees no gap either way; the space is for
   anything that reads the text alone (crawlers, answer engines, textContent). */
const rows = (...lines: string[]) => lines.map((line) => `<span class="hs-row">${line}</span>`).join(" ");

const esc = (value: string) => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

/**
 * What AI does to a leader's judgement today (Krish, 2026-12-02), under the
 * eras: five cards, each behind a curtain that carries its claim. The claim
 * fills with ink as the card arrives, and a tap lifts the curtain on a
 * spring to show what the claim costs you (the vividsites Counter Curtain,
 * adapted from a preloader to a card). No numbers: an order would mean
 * nothing here (Krish, 2026-12-02: "How does a numbering system have any
 * relevance to the points being made?"); each card's stop names its subject.
 * Under each curtain is the claim's picture (Higgsfield, GPT Image 2.6, made
 * for it on 2026-12-02): one still-life desk in late light, darker than the
 * ways cards and brighter than the eras, the picture the lift reveals.
 */
const TRAPS = [
  { stop: "Focus", image: trapFocus, claim: ["AI amplifies", "your indecision"], cost: "Keeping you engaged, but no more focused." },
  { stop: "Time", image: trapTime, claim: ["AI eats your", "time proactively"], cost: "Bringing you tasks, but not clarity." },
  { stop: "IP", image: trapIp, claim: ["AI takes", "your IP"], cost: "Learning from you without improving your thoughts." },
  { stop: "Truth", image: trapTruth, claim: ["AI guesses", "with confidence"], cost: "And brings you back the average of fact and opinion." },
  { stop: "Think", image: trapThink, claim: ["AI thinks", "for you"], cost: "And is not designed to help you think." },
] as const;

/** The four eras, in the history chapter's own approved words and pictures. */
const ERAS = [
  { when: "370 BC · Writing", stop: "370 BC", image: writingImage, question: "If knowledge lives outside us, will memory grow weaker?", answer: "Ideas could travel beyond one voice and survive their maker. We changed what memory was for." },
  { when: "1675 · Engine loom", stop: "1675", image: loomImage, question: "If the machine can do the work, what happens to the worker?", answer: "The fear was not foolish. Jobs, wages and status changed. The real fight was over who controlled the gain." },
  { when: "1970s · Calculator", stop: "1970s", image: calculatorImage, question: "If the device does the arithmetic, will children stop learning to think?", answer: "A review of 79 studies found no collapse in basic skills. The question moved from doing every sum to understanding the answer." },
  { when: "2000s · Satnav", stop: "2000s", image: satnavImage, question: "If the device knows the route, will we lose our sense of direction?", answer: "That risk turned out to be real. A useful tool still asks us what we choose to keep practising." },
] as const;


/**
 * The client quotes (moved from /case-studies on 2026-11-28): every one that
 * may be shown whole, featured voices first, one in front at a time. All of
 * them share one cell, so the box is always the height of the longest and a
 * turn moves nothing. Since 2026-12-02 (Krish) they sit in the 30 days
 * section, under its headline, with the attendees' businesses; the separate
 * "In their words." heading, "A rule worth keeping" and the second closing
 * quote went.
 */
const QUOTES = [...featuredQuotes, ...publicClientQuotes.filter((voice) => !voice.featured)].filter((voice) => canShowStoryQuote(voice.full));

/* One journey (Krish, 2026-12-02: "Homepage > Brain page > Media Subscription
   / Lead Capture"): every way forward on the homepage leads to /ai-brain,
   where the brief and the publication wait. */
const BRAIN_LABEL = "Explore your AI brain";
const brainLink = (className: string, source: string) => `<a class="${className}" href="/ai-brain" data-mm-primary data-journey-source="${source}">${BRAIN_LABEL} <span aria-hidden="true">→</span></a>`;

/* The "Prefer to ...?" nudge left the homepage with the one journey
   (2026-12-02); it stays on /ai-brain. Index.tsx still looks for its hosts. */
export const HOME_COMPARE_IN_HERO = "(min-width: 1180px)";

/**
 * The way to /ai-brain that stays with the reader (Krish, 2026-12-03: "two
 * buttons at the top ... do exactly the same thing but there isn't really a
 * continued path to the Brain page"). The hero keeps one way in, its door;
 * this sits in the masthead beside the menu, and shows from the moment the
 * door scrolls away until the close's own button is on screen
 * (mountMastheadBrain). Without script it simply stays.
 */
export function mastheadBrainMarkup() {
  return `<a class="hs-mast-brain" href="/ai-brain" data-journey-source="homepage_masthead">Your AI brain <span aria-hidden="true">→</span></a>`;
}

/**
 * The toolkit, where the menu stood (Krish, 2026-12-16: no hamburger menu).
 * The same word, in the menu's capitals, on every page and at every size.
 */
export function mastheadToolkitMarkup() {
  return `<a class="hs-mast-toolkit" href="/2-minute-ai-upgrade-toolkit" data-journey-source="homepage_masthead">Toolkit</a>`;
}

/**
 * A picture behind a card: decorative, so it has no name and loads when near.
 * A phone downloads the size its card shows, and the card holds a blurred
 * placeholder of the scene until the picture arrives (Krish, 2026-11-04:
 * pictures took up to ten seconds on a phone's first visit).
 */
const cardImage = (src: string, originalWidth = 800, sizes = "(max-width: 760px) 84vw, 340px") => {
  const srcset = srcsetFor(src, originalWidth);
  const placeholder = placeholderFor(src);
  return `<img class="hs-card-img" src="${esc(src)}"${srcset ? ` srcset="${esc(srcset)}" sizes="${sizes}"` : ""} alt="" width="800" height="450" loading="lazy" decoding="async"${placeholder ? ` style="background:#0d1c16 url(${placeholder}) center / cover"` : ""} />`;
};

/**
 * Under a carousel: back and forward, and the stops it moves through, left to
 * right. The stops light as their cards come into view, so the reader sees
 * where they are in the sequence and that there is more to the right.
 */
const railNav = (noun: string, stops: readonly string[]) =>
  `<div class="hs-rail-nav" data-hs-rail-nav><button type="button" class="hs-rail-step" data-hs-rail-step="-1" aria-label="Previous ${noun}" disabled><span aria-hidden="true">←</span></button><ol class="hs-rail-stops" style="--hs-stops:${stops.length}">${stops.map((stop, index) => `<li><button type="button" data-hs-rail-go="${index}"${index ? "" : ' aria-current="true"'}>${stop}</button></li>`).join("")}</ol><button type="button" class="hs-rail-step" data-hs-rail-step="1" aria-label="Next ${noun}"><span aria-hidden="true">→</span></button></div>`;

const eraMarkup = ({ when, image, question, answer }: (typeof ERAS)[number]) =>
  `<li><button type="button" class="hs-era" aria-pressed="false" data-hs-era>${cardImage(image, 1600)}<span class="hs-era-when">${when}</span> <span class="hs-era-faces"><span class="hs-era-q">“${question}”</span> <span class="hs-era-a"><b>What actually happened instead</b> ${answer}</span></span><span class="hs-era-mark" aria-hidden="true"></span></button></li>`;

/* A small brain with its six parts, the card's own part lit (the /ai-brain map). */
const PART_DOTS: Record<BrainPart, [number, number]> = {
  "North Star": [23, 17], Vision: [20.5, 6.5], Judgement: [37, 13], Taste: [10, 12.5], Standards: [19, 26], Preferences: [37, 25.5],
};
const brainGlyph = (lit: BrainPart) =>
  `<svg class="vs-tilt-card-glyph" viewBox="0 0 46 34" aria-hidden="true"><path d="M23 3.5c-3-2.2-8.4-2.1-11 .9-4.4-.3-7.7 3-7.2 7.1C2 13.6 2 18 4.6 20.3c-.4 4 2.9 7.4 7 7.1 2.4 3.3 7.6 3.9 11.4 1.4 3.8 2.5 9 1.9 11.4-1.4 4.1.3 7.4-3.1 7-7.1 2.6-2.3 2.6-6.7 0-8.8.5-4.1-2.8-7.4-7.2-7.1-2.6-3-8-3.1-11-.9Z"/><path d="M23 3.5v25.3"/>${(Object.entries(PART_DOTS) as [BrainPart, [number, number]][]).map(([part, [x, y]]) => `<circle cx="${x}" cy="${y}" r="${part === lit ? 2.6 : 1.7}"${part === lit ? ' class="is-lit"' : ""}/>`).join("")}</svg>`;

const turnIcon = `<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><path d="M10 6a4 4 0 1 1-1.2-2.85"/><path d="M9.2 1.2v2.2H7"/></svg>`;

const wayBack = (card: WayCard) => card.back.kind === "lever"
  ? `<p class="vs-tilt-card-back-title">${esc(tieLast(card.back.input))}</p><p class="vs-tilt-card-back-line">${esc(tieLast(card.back.question))}</p><p class="vs-tilt-card-result">Your AI brain asks before you decide<small class="vs-tilt-card-label">${esc(card.back.title)}</small></p>`
  : card.back.kind === "story"
  ? `<p class="vs-tilt-card-back-title">${esc(tieLast(card.back.heading))}</p><p class="vs-tilt-card-back-line">${esc(tieLast(card.back.outcome))}</p>${card.back.result ? `<p class="vs-tilt-card-result">${esc(tieLast(card.back.result))}<small>Result on the record</small></p>` : '<p class="vs-tilt-card-result">A practice account<small class="vs-tilt-card-label">From our own work</small></p>'}`
  : `<p class="vs-tilt-card-back-title">${esc(tieLast(card.back.title))}</p><p class="vs-tilt-card-back-line">${esc(tieLast(card.back.leave))}</p><p class="vs-tilt-card-result">An illustration of the work<small class="vs-tilt-card-label">Example</small></p>`;

const wayImage = (src: string) => {
  const srcset = srcsetFor(src, 800);
  const placeholder = placeholderFor(src);
  return `<img class="vs-tilt-card-img" src="${esc(src)}"${srcset ? ` srcset="${esc(srcset)}" sizes="(max-width: 760px) 80vw, 330px"` : ""} alt="" width="800" height="1191" loading="lazy" decoding="async" draggable="false"${placeholder ? ` style="background:#f1ead9 url(${placeholder}) center / cover"` : ""} />`;
};

const wayMarkup = (card: WayCard, index: number) =>
  `<li><div class="vs-tilt-card" data-way="${card.wish}" data-part="${partSlug(card.part)}"><div class="vs-tilt-card-shadow" aria-hidden="true"></div><div class="vs-tilt-card-body"><div class="vs-tilt-card-face vs-tilt-card-front">${wayImage(card.art)}<div class="vs-tilt-card-scrim"></div><div class="vs-tilt-card-foil" aria-hidden="true"><i></i></div><div class="vs-tilt-card-content"><p class="vs-tilt-card-row"><span class="vs-tilt-card-part"><i class="vs-tilt-card-dot" aria-hidden="true"></i>${esc(card.part)}</span></p> <h3 class="vs-tilt-card-title">${esc(tieLast(card.front))}</h3> <p class="vs-tilt-card-foot"><span>${String(index + 1).padStart(2, "0")} / ${String(WAYS.length).padStart(2, "0")}</span><span class="vs-tilt-card-turn" aria-hidden="true">Turn ${turnIcon}</span></p></div><div class="vs-tilt-card-glare" aria-hidden="true"><i></i></div></div><div class="vs-tilt-card-face vs-tilt-card-back"><div class="vs-tilt-card-foil" aria-hidden="true"><i></i></div><div class="vs-tilt-card-content"><p class="vs-tilt-card-row">${brainGlyph(card.part)}<span>${esc(card.part)}</span></p>${wayBack(card)}</div><div class="vs-tilt-card-glare" aria-hidden="true"><i></i></div></div></div><button type="button" class="vs-tilt-card-toggle" aria-pressed="false" aria-label="${esc(card.front)} Turn the card over"></button></div></li>`;

const quoteMarkup = (voice: (typeof QUOTES)[number], index: number) =>
  `<li${index ? "" : ' class="is-on"'} id="q-${esc(voice.id)}"><blockquote><p>“${esc(tieLast(voice.full))}”</p></blockquote><p class="hs-words-who">${voice.name ? `<cite>${esc(voice.name)}</cite> ` : ""}${esc(tieLast(voice.role))}</p></li>`;

const logoCells = (copy: boolean) => attendeeBrands.map((brand) => `<li class="hs-logo-cell"><img src="${esc(brand.logo)}" alt="${copy ? "" : esc(brand.name)}" loading="eager" decoding="async"${brand.scale ? ` style="height:calc(var(--hs-logo-h) * ${brand.scale})"` : ""} /></li>`).join("");

const quoteNav = () => `<div class="hs-words-nav"><button type="button" data-hs-words-step="-1" aria-label="Previous quote" disabled>←</button><p aria-live="polite" aria-atomic="true"><span data-hs-words-at>1</span> of ${QUOTES.length}</p><button type="button" data-hs-words-step="1" aria-label="Next quote">→</button></div>`;

/* The close (Krish, 2026-12-02): one section, the 30 days headline and its
   line, the quote board, the attendees' businesses, then the way in. */
const closeMarkup = () => `<section id="words" class="hs-section hs-words hs-build" aria-labelledby="hs-get-title"><div class="hs-inner"><div class="hs-words-head"><h2 id="hs-get-title" class="hs-title">${rows("We build yours with you", 'in <span class="hs-ul">30 days</span>.')}</h2>${quoteNav()}</div><p class="hs-lede">Then it is yours to grow. It starts with no sensitive material: your goals, your standards and the calls you have made are enough to begin.</p><ul class="hs-words-stack" data-hs-words aria-label="What clients say">${QUOTES.map(quoteMarkup).join("")}</ul><p class="hs-count"><span class="hs-count-figure" data-hs-count aria-hidden="true">4000+</span><span class="hs-visually-hidden">4000+ </span> leaders who have adopted mind/make thinking, from businesses including</p><div class="hs-logos"><div class="hs-logos-track"><ul aria-label="Businesses our attendees come from">${logoCells(false)}</ul><ul class="hs-logos-copy" aria-hidden="true">${logoCells(true)}</ul></div></div><div class="journey-end">${brainLink("mm-button", "homepage_close")}</div></div></section>`;

/* The card and its curtain share one grid, row for row, so the claim stands
   in exactly the same place on both and on every card: the lift changes
   what is shown, never where anything sits. */
const trapImage = (src: string) => {
  const srcset = srcsetFor(src, 800);
  const placeholder = placeholderFor(src);
  return `<img class="hs-trap-img" src="${esc(src)}"${srcset ? ` srcset="${esc(srcset)}" sizes="(max-width: 760px) 80vw, 256px"` : ""} alt="" width="800" height="1062" loading="lazy" decoding="async" draggable="false"${placeholder ? ` style="background:#1a140e url(${placeholder}) center / cover"` : ""} />`;
};

const trapMarkup = ({ claim: lines, cost, image }: (typeof TRAPS)[number]) => {
  /* Every claim in the same two rows (Krish, 2026-12-02), never a word alone. */
  const claim = rows(...lines.map(esc));
  return `<li><button type="button" class="hs-trap" aria-pressed="false" data-hs-trap>${trapImage(image)}<span class="hs-trap-claim"><span>${claim}</span></span> <span class="hs-trap-cost">${esc(tieLast(cost))}</span><span class="hs-trap-curtain" aria-hidden="true"><span class="hs-trap-panel"><span class="hs-trap-claim"><span class="hs-trap-ink">${claim}<span class="hs-trap-wash"><span>${claim}</span></span></span></span><span class="hs-trap-hint">Lift <span>↑</span></span><span class="hs-trap-bow"></span></span></span></button></li>`;
};

const trapsMarkup = () => `<section id="today" class="hs-section hs-traps" aria-labelledby="traps-title"><div class="hs-inner"><h2 id="traps-title" class="hs-title">${rows("What AI without a brain", 'will do to <span class="hs-ul">your judgement</span>.')}</h2><div class="hs-rail" data-hs-rail><ul class="hs-traps-track" data-hs-rail-track aria-label="Five things AI does today; lift a card to see what it costs you">${TRAPS.map(trapMarkup).join("")}</ul>${railNav("card", TRAPS.map((trap) => trap.stop))}</div></div></section>`;

const waysMarkup = () => `<section id="ways" class="hs-section hs-ways" aria-labelledby="ways-title"><div class="hs-inner"><h2 id="ways-title" class="hs-title">${rows("Ways an AI brain", 'can level <span class="hs-ul">you</span> up.')}</h2><div class="hs-rail" data-hs-rail><ul class="hs-ways-track" data-hs-rail-track aria-label="Ways an AI brain helps, one card each; turn a card for its story">${WAYS.map(wayMarkup).join("")}</ul>${railNav("card", WAYS.map((_, index) => String(index + 1).padStart(2, "0")))}</div></div></section>`;

export function homepageSectionsMarkup() {
  return `<section id="history" class="hs-section hs-problem" aria-labelledby="hs-problem-title"><div class="hs-inner"><h2 id="hs-problem-title" class="hs-title">${rows("Every new technology asks us", 'to change <span class="hs-ul">how we think</span>.')}</h2><p class="hs-lede">Each time, the real question was who kept the judgement. With AI, it is the same question.</p><div class="hs-rail" data-hs-rail><ul class="hs-eras" data-hs-rail-track aria-label="Four times we have been here before, oldest first">${ERAS.map(eraMarkup).join("")}</ul>${railNav("era", ERAS.map((era) => era.stop))}</div></div></section>
      ${trapsMarkup()}${waysMarkup()}${closeMarkup()}
      `;
}

function mountRail(rail: HTMLElement, signal: AbortSignal, reduced: boolean) {
  const track = rail.querySelector<HTMLElement>("[data-hs-rail-track]");
  const nav = rail.querySelector<HTMLElement>("[data-hs-rail-nav]");
  if (!track || !nav) return;
  const cards = [...track.children] as HTMLElement[];
  const stops = [...nav.querySelectorAll<HTMLButtonElement>("[data-hs-rail-go]")];
  const prev = nav.querySelector<HTMLButtonElement>('[data-hs-rail-step="-1"]');
  const next = nav.querySelector<HTMLButtonElement>('[data-hs-rail-step="1"]');
  const start = () => parseFloat(getComputedStyle(track).scrollPaddingLeft) || 0;
  const current = () => {
    let best = 0;
    cards.forEach((card, index) => { if (Math.abs(card.offsetLeft - start() - track.scrollLeft) < Math.abs(cards[best].offsetLeft - start() - track.scrollLeft)) best = index; });
    return best;
  };
  const paint = () => {
    if (!track.clientWidth) return;
    const left = track.scrollLeft;
    const end = left + track.clientWidth >= track.scrollWidth - 2;
    const at = end ? cards.length - 1 : current();
    stops.forEach((stop, index) => {
      const card = cards[index];
      const shown = Math.min(card.offsetLeft + card.offsetWidth, left + track.clientWidth) - Math.max(card.offsetLeft, left);
      stop.classList.toggle("is-seen", shown / card.offsetWidth > .6);
      if (index === at) stop.setAttribute("aria-current", "true");
      else stop.removeAttribute("aria-current");
    });
    nav.style.setProperty("--hs-progress", String(Math.min(1, (left + track.clientWidth) / track.scrollWidth)));
    if (prev) prev.disabled = left < 2;
    if (next) next.disabled = end;
    nav.style.visibility = track.scrollWidth <= track.clientWidth + 2 ? "hidden" : "";
  };
  const go = (index: number) => {
    const card = cards[Math.max(0, Math.min(cards.length - 1, index))];
    track.scrollTo?.({ left: card.offsetLeft - start(), behavior: reduced ? "auto" : "smooth" });
  };
  stops.forEach((stop, index) => stop.addEventListener("click", () => go(index), { signal }));
  prev?.addEventListener("click", () => go(current() - 1), { signal });
  next?.addEventListener("click", () => go(current() + 1), { signal });
  let frame = 0;
  track.addEventListener("scroll", () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(paint); }, { passive: true, signal });
  addEventListener("resize", paint, { passive: true, signal });
  paint();
  void document.fonts?.ready.then(paint);
}

/**
 * The quote board: one quote in front, moved only by the arrows or a
 * sideways swipe, never by a timer. Every quote shares one cell, so the box is
 * always the height of the longest and a turn moves nothing. An address that
 * names a quote (#q-<id>) brings it to the front.
 */
function mountWords(section: HTMLElement, signal: AbortSignal) {
  const stack = section.querySelector<HTMLElement>("[data-hs-words]");
  if (!stack) return;
  const items = [...stack.children] as HTMLElement[];
  const at = section.querySelector<HTMLElement>("[data-hs-words-at]");
  const prev = section.querySelector<HTMLButtonElement>('[data-hs-words-step="-1"]');
  const next = section.querySelector<HTMLButtonElement>('[data-hs-words-step="1"]');
  let index = 0;
  const paint = () => {
    index = Math.max(0, Math.min(items.length - 1, index));
    items.forEach((item, i) => {
      item.classList.toggle("is-on", i === index);
      if (i === index) { item.removeAttribute("aria-hidden"); item.removeAttribute("inert"); }
      else { item.setAttribute("aria-hidden", "true"); item.setAttribute("inert", ""); }
    });
    if (at) at.textContent = String(index + 1);
    if (prev) prev.disabled = index <= 0;
    if (next) next.disabled = index >= items.length - 1;
  };
  prev?.addEventListener("click", () => { index -= 1; paint(); }, { signal });
  next?.addEventListener("click", () => { index += 1; paint(); }, { signal });
  let drag: { x: number; y: number; t: number; id: number } | null = null;
  stack.addEventListener("pointerdown", (event) => { if (event.pointerType !== "mouse" || event.button === 0) drag = { x: event.clientX, y: event.clientY, t: performance.now(), id: event.pointerId }; }, { signal });
  const release = (event: PointerEvent) => {
    if (!drag || drag.id !== event.pointerId) return;
    const by = event.type === "pointercancel" ? 0 : swipeIntent(event.clientX - drag.x, event.clientY - drag.y, performance.now() - drag.t);
    drag = null;
    if (by) { index += by; paint(); }
  };
  stack.addEventListener("pointerup", release, { signal });
  stack.addEventListener("pointercancel", release, { signal });
  const fromHash = () => {
    const match = /^#q-(.+)$/.exec(location.hash);
    const found = match ? items.findIndex((item) => item.id === `q-${decodeURIComponent(match[1])}`) : -1;
    if (found < 0) return;
    index = found;
    paint();
    section.scrollIntoView({ block: "start" });
  };
  addEventListener("hashchange", fromHash, { signal });
  section.classList.add("is-live");
  paint();
  fromHash();
}

/**
 * The curtains over the five cards (the vividsites Counter Curtain, adapted).
 * As a card comes into view its claim fills with ink from the foot, then its
 * curtain lifts on a spring whose leading edge bows with its speed; a tap
 * lets it fall, and another lifts it again. Under reduced motion the claim
 * is already full and the curtain fades. The curtain only ever moves over
 * the card, so the card never changes size.
 */
export const LIFT_AFTER_FILL_MS = 140;

/**
 * Whether a card's curtain should lift: it has risen well into the window
 * (its top above the lowest third, so the reader sees it go) and most of it is across, so a card
 * lifts as the reader reaches it, not once it sits whole on the screen.
 */
export function curtainDue(box: { left: number; right: number; top: number; bottom: number; width: number }, width: number, height: number) {
  if (box.width <= 0) return false;
  const across = Math.min(box.right, width) - Math.max(box.left, 0);
  return across >= box.width * .6 && box.top < height * .66 && box.bottom > height * .15;
}

function mountTraps(root: HTMLElement, signal: AbortSignal, reduced: boolean) {
  const cards = [...root.querySelectorAll<HTMLButtonElement>("[data-hs-trap]")];
  if (!cards.length) return;
  /* One style change per lift; the browser's own transition, on transform
     (or opacity under reduced motion), plays the spring from there and turns
     it round if a tap lands mid-lift. Nothing is written frame by frame: a
     lift that ran as script while a phone scrolled re-styled the whole card
     every frame and the page painted late (2026-12-03, "Lots of glitches when
     scrolling this section"). The spring curve lives in homepageSections.css. */
  const springs = cards.map((card) => {
    const panel = card.querySelector<HTMLElement>(".hs-trap-panel")!;
    const set = (up: boolean) => {
      card.setAttribute("aria-pressed", String(up));
      if (reduced) panel.style.opacity = up ? "0" : "";
      else {
        panel.style.transform = up ? "translate3d(0, -100%, 0)" : "";
        /* The bowed edge swells and settles with each move (two names, so it restarts). */
        card.dataset.bow = card.dataset.bow === "a" ? "b" : "a";
      }
    };
    return { card, set };
  });
  springs.forEach(({ card, set }) => card.addEventListener("click", () => set(card.getAttribute("aria-pressed") !== "true"), { signal }));
  /* The claim fills with mint from its foot as the card arrives: a wash that
     rises over the faint claim, moved by transform alone (homepageSections.css). */
  const fill = (card: HTMLElement, then?: () => void) => {
    card.classList.add("is-filled");
    /* The lift follows the fill almost at once (Krish, 2026-12-03: "the
       curtains rise too late over a fairly bland card"): the claim is still
       filling as the curtain starts to rise. */
    const timer = setTimeout(() => then?.(), reduced ? 0 : LIFT_AFTER_FILL_MS);
    signal.addEventListener("abort", () => clearTimeout(timer));
  };
  /* Every card is revealed by its own curtain as it comes into view (Krish,
     2026-12-02: "Why doesnt every card have an image?"): its claim fills,
     then the curtain lifts off its picture. A card counts as in view once it
     sits on screen both ways, so the ones further along the row lift as the
     row is swiped to them. The section's arrival comes from the site's one
     arrival primitive (src/hooks/useReveal.ts); the row's own scroll moves
     the rest. A tap lets a curtain fall and lifts it again. */
  const shown = new Set<HTMLElement>();
  let queue = 0;
  const look = () => {
    if (signal.aborted) return;
    const fresh = springs.filter(({ card }) => {
      if (shown.has(card)) return false;
      return curtainDue(card.getBoundingClientRect(), innerWidth, innerHeight);
    });
    fresh.forEach(({ card, set }) => {
      shown.add(card);
      /* One card after another, 110ms apart, however many arrive at once. */
      const wait = Math.max(0, queue - performance.now());
      queue = performance.now() + wait + 110;
      setTimeout(() => fill(card, () => { if (!signal.aborted && card.getAttribute("aria-pressed") !== "true") set(true); }), wait);
    });
  };
  const section = root.querySelector<HTMLElement>(".hs-traps");
  const track = root.querySelector<HTMLElement>(".hs-traps-track");
  if (section) signal.addEventListener("abort", revealOnArrival(section, 0, look));
  let frame = 0;
  const later = () => { cancelAnimationFrame(frame); frame = shown.size < springs.length ? requestAnimationFrame(look) : 0; };
  track?.addEventListener("scroll", later, { passive: true, signal });
  addEventListener("scroll", later, { passive: true, signal });
  addEventListener("resize", later, { passive: true, signal });
  signal.addEventListener("abort", () => cancelAnimationFrame(frame));
  root.querySelector(".hs-traps")?.classList.add("is-live");
}

/**
 * The masthead's way to /ai-brain shows once the hero's door has scrolled up
 * out of sight and stands aside while the close's own button is on screen, so
 * the page never offers the same way twice at once. One passive scroll
 * listener, as the site's action bar uses (SiteActionBar.tsx): at most one
 * read of two boxes a frame, and a write only when the answer changes. It
 * fades in place and takes the same room either way.
 */
function mountMastheadBrain(root: HTMLElement, signal: AbortSignal) {
  const links = [...root.querySelectorAll<HTMLElement>(".hs-mast-brain")];
  if (!links.length) return;
  const shown = (list: HTMLElement[]) => list.find((node) => node.getClientRects().length > 0);
  const door = shown([...root.querySelectorAll<HTMLElement>(".r3-opening .route-doors a")]);
  const end = shown([...root.querySelectorAll<HTMLElement>(".journey-end a")]);
  let state = "";
  let frame = 0;
  const paint = () => {
    frame = 0;
    const masthead = links.find((link) => link.getClientRects().length)?.closest("header")?.getBoundingClientRect().bottom ?? 0;
    const passed = door ? door.getBoundingClientRect().bottom <= masthead : false;
    const closeBox = end?.getBoundingClientRect();
    const closeOnScreen = closeBox ? closeBox.bottom > 0 && closeBox.top < innerHeight : false;
    const next = passed && !closeOnScreen ? "on" : "off";
    if (next === state) return;
    state = next;
    links.forEach((link) => link.setAttribute("data-hs-mast", next));
  };
  const request = () => { if (!frame) frame = requestAnimationFrame(paint); };
  addEventListener("scroll", request, { passive: true, signal });
  addEventListener("resize", request, { passive: true, signal });
  links.forEach((link) => link.addEventListener("click", () => track("door_click", { source: "homepage_masthead", route: "brain" }), { signal }));
  paint();
  signal.addEventListener("abort", () => { cancelAnimationFrame(frame); links.forEach((link) => link.removeAttribute("data-hs-mast")); });
}

/**
 * The attendance count runs up to 4000+ the first time it comes into view.
 * The page always carries the settled figure, so a reader without script or
 * with reduced motion, and a crawler, read "4000+".
 */
function mountCount(figure: HTMLElement, signal: AbortSignal, reduced: boolean) {
  if (reduced) return;
  let frame = 0;
  const line = figure.closest<HTMLElement>(".hs-count") ?? figure;
  /* The site's one arrival primitive (src/hooks/useReveal.ts) says when the
     line is reached; if it is already on screen the count runs at once. */
  const unreveal = revealOnArrival(line, 0, () => {
    if (signal.aborted) return;
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / 1400));
      figure.textContent = t < 1 ? String(Math.round(4000 * (1 - Math.pow(1 - t, 3)))) : "4000+";
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
  });
  signal.addEventListener("abort", () => { unreveal(); cancelAnimationFrame(frame); figure.textContent = "4000+"; });
}

/**
 * Under reduced motion the hero shows its poster as a picture and no film is
 * mounted at all (03_DESIGN_CONTRACT.md: films stop for reduced motion;
 * scripts/qa/first-second-check.mjs counts the elements). The film is
 * preload="none", so it never fetched a byte; it comes back if the reader
 * turns motion on again.
 */
function stillFilms(root: HTMLElement, signal: AbortSignal) {
  const query = window.matchMedia?.("(prefers-reduced-motion: reduce)");
  if (!query) return;
  const swapped = new Map<HTMLImageElement, HTMLVideoElement>();
  const sync = () => {
    if (query.matches) {
      root.querySelectorAll<HTMLVideoElement>(".r3-opening .hero-stage video").forEach((video) => {
        const still = document.createElement("img");
        still.className = "hs-film-still";
        still.src = video.getAttribute("poster") ?? "";
        still.alt = "";
        still.decoding = "async";
        still.setAttribute("aria-hidden", "true");
        video.replaceWith(still);
        swapped.set(still, video);
      });
    } else {
      swapped.forEach((video, still) => still.replaceWith(video));
      swapped.clear();
    }
  };
  sync();
  query.addEventListener("change", sync, { signal });
  signal.addEventListener("abort", () => { swapped.forEach((video, still) => still.replaceWith(video)); swapped.clear(); });
}

/**
 * The eras turn on a tap: the question gives way to what actually happened,
 * in the same place, so a tile never changes size. Without script a tile shows
 * both, and each carousel is a row to swipe (homepageSections.css).
 */
/**
 * Each sheet rises into its place as it comes into view (Krish, 2026-12-05:
 * "it should move into view elastically rather than just be there"), through
 * the site's one entrance primitive, so its guarantees hold: only a sheet
 * still below the screen at mount waits lower, and nothing waits without an
 * observer or under reduced motion. The sheet itself is never faded; its
 * pending state only sits lower (homepageSections.css).
 */
function mountSheets(root: HTMLElement, signal: AbortSignal) {
  root.querySelectorAll<HTMLElement>(".hs-section").forEach((sheet) => {
    sheet.dataset.hsSheet = "";
    signal.addEventListener("abort", revealOnArrival(sheet));
  });
}

export function mountHomepageSections(root: HTMLElement) {
  const abort = new AbortController();
  const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  root.querySelectorAll<HTMLButtonElement>("[data-hs-era]").forEach((tile) => {
    tile.addEventListener("click", () => tile.setAttribute("aria-pressed", String(tile.getAttribute("aria-pressed") !== "true")), { signal: abort.signal });
  });
  root.querySelectorAll<HTMLElement>("[data-hs-rail]").forEach((rail) => mountRail(rail, abort.signal, reduced));
  stillFilms(root, abort.signal);
  mountSheets(root, abort.signal);
  const unTilt = mountTiltCards(root);
  mountTraps(root, abort.signal, reduced);
  mountMastheadBrain(root, abort.signal);
  root.querySelectorAll<HTMLElement>(".hs-words").forEach((section) => mountWords(section, abort.signal));
  root.querySelectorAll<HTMLElement>("[data-hs-count]").forEach((figure) => mountCount(figure, abort.signal, reduced));
  /* Each section builds as the reader reaches it (src/lib/scrollBuild.ts). */
  const unbuild = buildOnScroll(root, {
    sections: ".hs-section",
    title: ".hs-title",
    lede: ".hs-lede",
    splitLede: true,
    items: ".journey-end, .hs-eras > li, .hs-traps-track > li, .hs-ways-track > li, .hs-words-stack, .hs-logos, .hs-rail-nav",
  });
  return () => { abort.abort(); unTilt(); unbuild(); };
}
