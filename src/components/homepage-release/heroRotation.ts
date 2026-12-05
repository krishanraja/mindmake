/**
 * The hero headline turns through six lines once, then rests on the first
 * (Krish, 2026-09-27), and each underlines the "you" or "your" it turns on.
 * The first says what an AI brain does for a leader (Krish, 2026-10-15). The
 * second and third speak to standards and taste, early in the turn, so a
 * reader who does not see themselves in them knows the page is not for them.
 *
 * Every headline is set in the same three fixed lines (Krish: "every headline
 * takes exactly the same amount of lines on mobile and desktop"), so the block
 * keeps one shape and nothing under it moves as they turn. The generator sets
 * the first in the markup the same way, so the page never reflows on load. The
 * type keeps the approved size wherever the longest of all the rows fits
 * the column, and steps down only where it would not.
 *
 * The first line is the approved headline and stays the h1's accessible name,
 * so a screen reader, a crawler, a page without script and a reader with
 * reduced motion only ever meet that one. The turn waits while the hero is
 * off screen or the tab is hidden.
 */
type Row = string;
/** Three rows per headline; *word* marks the underlined you or your. The most
    impactful leads (Krish, 2026-10-15): what an AI brain does for a leader, in
    the terms a chief executive grasped at once. R3's headline turns last. */
export const LINES: ReadonlyArray<readonly [Row, Row, Row]> = [
  ["AI can copy almost", "anything except", "*your* taste."],
  /* The closing chapter's headline, folded into the rotation when that
     chapter was cut (Ruling, Krish, 2026-10-24: "the copy for Own Your
     Judgment and Amplify it... should maybe just go in to the top section"). */
  ["Own *your*", "judgement, and", "amplify it."],
  ["High standards", "deserve an AI that", "knows *yours*."],
  ["Keep the final", "say on *your*", "best work."],
  ["Amplify *your*", "judgement, and the", "business follows."],
  ["Build the human + AI", "business that augments", "*your* vision."],
];
/* The first turn comes inside three seconds of the page opening (Krish,
   2026-12-05: "The hero text doesn't change within 3 sec of page load"). */
const FIRST_HOLD = 2000;
const HOLD = 5500;
/* How long the outgoing line lingers over the incoming one before it is removed. */
const CROSS = 800;

let underlines = 0;
const row = (words: Row) => {
  const node = document.createElement("span");
  node.className = "mm-hero-row";
  for (const [index, part] of words.split("*").entries()) {
    if (!part) continue;
    if (index % 2) {
      const mark = document.createElement("span");
      mark.className = "mm-hero-your";
      /* One of three hand-drawn underlines, so consecutive headlines differ. */
      mark.dataset.ul = String(++underlines % 3);
      mark.textContent = part;
      node.append(mark);
    } else node.append(part);
  }
  return node;
};
const fill = (line: HTMLElement, rows: readonly [Row, Row, Row]) => {
  const [a, b, c] = rows.map(row);
  [a, b, c].forEach((node, index) => node.style.setProperty("--row", String(index)));
  line.replaceChildren(a, " ", b, " ", c);
};

export function mountHeroRotation(root: HTMLElement) {
  const headings = [...root.querySelectorAll<HTMLElement>(".r3-opening h1")];
  const hero = root.querySelector<HTMLElement>(".r3-opening");
  const lines = headings.map((heading) => heading.querySelector<HTMLElement>(".mm-hero-line"));
  if (!headings.length || !hero || lines.some((line) => !line)) return () => undefined;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const abort = new AbortController();
  headings.forEach((heading, index) => {
    heading.setAttribute("aria-label", heading.textContent?.replace(/\s+/g, " ").trim() ?? "");
    lines[index]!.setAttribute("aria-hidden", "true");
  });

  /* The approved size unless the longest row of every headline would overrun
     the column, measured at this width on a hidden copy. */
  const fit = () => headings.forEach((heading, index) => {
    heading.style.fontSize = "";
    if (heading.offsetParent === null) return;
    const probe = lines[index]!.cloneNode() as HTMLElement;
    probe.classList.add("mm-hero-probe");
    heading.append(probe);
    let widest = 0;
    for (const rows of LINES) {
      fill(probe, rows);
      for (const node of probe.children) widest = Math.max(widest, (node as HTMLElement).getBoundingClientRect().width);
    }
    probe.remove();
    const room = heading.clientWidth;
    if (widest > room) heading.style.fontSize = `${Math.floor(parseFloat(getComputedStyle(heading).fontSize) * (room / widest) * 100) / 100}px`;
  });

  let current = 0;
  let timer = 0;
  let visible = true;
  let finished = motion.matches;
  /* The lines cross rather than take turns: the outgoing one is copied over
     the incoming one and each lifts away row by row while the next rises in
     beneath it, so the heading is never empty. */
  const ghosts = new Set<HTMLElement>();
  const show = (index: number) => {
    current = index;
    lines.forEach((line, n) => {
      const ghost = line!.cloneNode(true) as HTMLElement;
      /* The clone carries whatever classes the line holds, including the
         is-entering the previous turn left on it. Strip it, or the ghost's
         rows match the higher-specificity .is-entering rule and rise in over
         the incoming line instead of lifting away, so both headlines stack
         for a beat before the ghost is removed. */
      ghost.classList.remove("is-entering");
      ghost.classList.add("mm-hero-outgoing");
      ghost.setAttribute("aria-hidden", "true");
      headings[n].append(ghost);
      ghosts.add(ghost);
      window.setTimeout(() => { ghost.remove(); ghosts.delete(ghost); }, CROSS);
      fill(line!, LINES[index]);
      line!.classList.remove("is-entering");
      void line!.offsetWidth;
      line!.classList.add("is-entering");
    });
    if (index === 0) { finished = true; return; }
    schedule(HOLD);
  };
  const schedule = (delay: number) => {
    window.clearTimeout(timer);
    if (finished || !visible || document.hidden) return;
    timer = window.setTimeout(() => show((current + 1) % LINES.length), delay);
  };
  const resume = () => schedule(current === 0 ? FIRST_HOLD : HOLD);

  const observer = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) resume(); else window.clearTimeout(timer);
  }, { threshold: 0.35 });
  observer?.observe(hero);
  document.addEventListener("visibilitychange", () => (document.hidden ? window.clearTimeout(timer) : resume()), { signal: abort.signal });
  motion.addEventListener("change", () => {
    if (!motion.matches) return;
    finished = true;
    window.clearTimeout(timer);
    ghosts.forEach((ghost) => ghost.remove());
    lines.forEach((line) => { fill(line!, LINES[0]); line!.classList.remove("is-entering"); });
  }, { signal: abort.signal });
  let frame = 0;
  addEventListener("resize", () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(fit); }, { passive: true, signal: abort.signal });
  document.fonts?.ready.then(() => { if (!abort.signal.aborted) fit(); });
  fit();
  resume();

  return () => {
    abort.abort();
    observer?.disconnect();
    window.clearTimeout(timer);
    cancelAnimationFrame(frame);
    ghosts.forEach((ghost) => ghost.remove());
    headings.forEach((heading, index) => {
      fill(lines[index]!, LINES[0]);
      lines[index]!.removeAttribute("aria-hidden");
      lines[index]!.classList.remove("is-entering");
      heading.removeAttribute("aria-label");
      heading.style.fontSize = "";
    });
  };
}
