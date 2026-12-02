/**
 * Elastic touch, site-wide (the owner, 2026-12-02: "Make the mobile experience
 * stretchy and elastic in terms of how the cards react to touch, and ensure
 * this experience replicates across the entire site").
 *
 * One delegated listener for every card the site has. Under a finger a card
 * squashes a little; dragged, it stretches toward the finger against a rubber
 * band that stiffens the further it goes; let go, it springs back past rest
 * and settles. A row of cards that is swiped leans with its speed and springs
 * upright when it stops. Only touch and pen: a mouse keeps the desktop's own
 * hover and tilt. Reduced motion turns it all off.
 *
 * A pressed card moves by the individual `translate` and `scale` properties,
 * which compose with any `transform` it already uses (the ways cards' tilt);
 * a row's lean is a skew on each card's list item, which carries no transform
 * of its own. Neither changes a card's layout size, so nothing around a card
 * moves (qa:line-breaks).
 */

/** Every card and tile a reader can press, on every page. */
export const ELASTIC_CARDS = [
  ".hs-era", ".hs-trap", ".vs-tilt-card", ".hs-words-stack > li",
  ".finder-card", ".product-tile", ".lx-card", ".mm-idea-entry", ".mc-module",
  ".kit-card", ".uc-card-link", ".wish-paths a", ".journey-question-choice",
  ".mm-blog-card", ".mm-deck-card", ".proof-story-card", ".route-doors a",
].join(", ");

/** Rows of cards that swipe sideways. */
export const ELASTIC_ROWS = "[data-hs-rail-track]";

type Spring = { x: number; vx: number; y: number; vy: number; sx: number; vsx: number; sy: number; vsy: number; tx: number; ty: number; tsx: number; tsy: number; k: number; c: number };

const rubber = (d: number, limit: number) => (d * limit) / (Math.abs(d) + limit);

export function mountElasticTouch(doc: Document = document): () => void {
  const win = doc.defaultView;
  if (!win || !win.matchMedia) return () => undefined;
  const reduced = win.matchMedia("(prefers-reduced-motion: reduce)");
  const springs = new Map<HTMLElement, Spring>();
  let frame = 0;
  let last = 0;

  const paint = (el: HTMLElement, s: Spring) => {
    el.style.translate = `${s.x.toFixed(2)}px ${s.y.toFixed(2)}px`;
    el.style.scale = `${s.sx.toFixed(4)} ${s.sy.toFixed(4)}`;
  };
  const clear = (el: HTMLElement) => { el.style.removeProperty("translate"); el.style.removeProperty("scale"); };

  const tick = (now: number) => {
    const dt = Math.min(0.033, (now - (last || now)) / 1000);
    last = now;
    for (const [el, s] of springs) {
      for (let t = 0; t < dt; t += 1 / 240) {
        const h = Math.min(1 / 240, dt - t);
        s.vx += (-s.k * (s.x - s.tx) - s.c * s.vx) * h; s.x += s.vx * h;
        s.vy += (-s.k * (s.y - s.ty) - s.c * s.vy) * h; s.y += s.vy * h;
        s.vsx += (-s.k * (s.sx - s.tsx) - s.c * s.vsx) * h; s.sx += s.vsx * h;
        s.vsy += (-s.k * (s.sy - s.tsy) - s.c * s.vsy) * h; s.sy += s.vsy * h;
      }
      const resting = Math.abs(s.x - s.tx) + Math.abs(s.y - s.ty) < 0.05 && Math.abs(s.sx - s.tsx) + Math.abs(s.sy - s.tsy) < 0.0005
        && Math.abs(s.vx) + Math.abs(s.vy) < 0.5 && Math.abs(s.vsx) + Math.abs(s.vsy) < 0.005;
      if (resting && s.tx === 0 && s.ty === 0 && s.tsx === 1 && s.tsy === 1) { clear(el); springs.delete(el); }
      else paint(el, s);
    }
    frame = springs.size ? win.requestAnimationFrame(tick) : 0;
    if (!frame) last = 0;
  };
  const run = () => { if (!frame) frame = win.requestAnimationFrame(tick); };
  const spring = (el: HTMLElement) => {
    let s = springs.get(el);
    if (!s) { s = { x: 0, vx: 0, y: 0, vy: 0, sx: 1, vsx: 0, sy: 1, vsy: 0, tx: 0, ty: 0, tsx: 1, tsy: 1, k: 520, c: 22 }; springs.set(el, s); }
    return s;
  };

  /* The press: squash under the finger, stretch toward it as it drags. */
  let held: { el: HTMLElement; id: number; x: number; y: number; w: number; h: number } | null = null;
  const down = (event: PointerEvent) => {
    if (reduced.matches || event.pointerType === "mouse" || !event.isPrimary) return;
    const el = (event.target as Element | null)?.closest?.<HTMLElement>(ELASTIC_CARDS);
    if (!el) return;
    const box = el.getBoundingClientRect();
    held = { el, id: event.pointerId, x: event.clientX, y: event.clientY, w: box.width || 1, h: box.height || 1 };
    const s = spring(el);
    s.k = 520; s.c = 26; s.tsx = 0.965; s.tsy = 0.965; s.tx = 0; s.ty = 0;
    run();
  };
  const move = (event: PointerEvent) => {
    if (!held || event.pointerId !== held.id) return;
    const s = springs.get(held.el);
    if (!s) return;
    const dx = event.clientX - held.x, dy = event.clientY - held.y;
    s.tx = rubber(dx, 22); s.ty = rubber(dy, 22);
    /* Stretch along the pull, and give back a little across it, as a soft thing does. */
    const along = Math.min(0.07, (Math.abs(s.tx) / held.w) * 1.6), across = Math.min(0.07, (Math.abs(s.ty) / held.h) * 1.6);
    s.tsx = 0.965 * (1 + along - across * 0.5);
    s.tsy = 0.965 * (1 + across - along * 0.5);
    run();
  };
  const up = (event: PointerEvent) => {
    if (!held || event.pointerId !== held.id) return;
    const s = springs.get(held.el);
    held = null;
    if (!s) return;
    /* Let go: a looser spring, so it overshoots and settles. */
    s.k = 380; s.c = 11; s.tx = 0; s.ty = 0; s.tsx = 1; s.tsy = 1;
    run();
  };

  /* The rows: each card leans with the row's speed and springs upright. */
  const rows = new Map<HTMLElement, { left: number; t: number; lean: number; v: number; target: number; frame: number }>();
  const lean = (row: HTMLElement) => {
    const r = rows.get(row);
    if (!r) return;
    const step = () => {
      r.v += (-260 * (r.lean - r.target) - 16 * r.v) / 60; r.lean += r.v / 60;
      r.target *= 0.82;
      const cards = row.children as HTMLCollectionOf<HTMLElement>;
      if (Math.abs(r.lean) < 0.02 && Math.abs(r.v) < 0.05 && Math.abs(r.target) < 0.02) { r.frame = 0; for (const card of cards) card.style.removeProperty("transform"); return; }
      for (const card of cards) card.style.transform = `skewX(${r.lean.toFixed(2)}deg)`;
      r.frame = win.requestAnimationFrame(step);
    };
    if (!r.frame) r.frame = win.requestAnimationFrame(step);
  };
  const scrolled = (event: Event) => {
    if (reduced.matches || !win.matchMedia("(pointer: coarse)").matches) return;
    const row = event.target as HTMLElement;
    if (!(row instanceof win.HTMLElement) || !row.matches(ELASTIC_ROWS)) return;
    const now = win.performance.now();
    let r = rows.get(row);
    if (!r) { r = { left: row.scrollLeft, t: now, lean: 0, v: 0, target: 0, frame: 0 }; rows.set(row, r); }
    const speed = (row.scrollLeft - r.left) / Math.max(8, now - r.t);
    r.left = row.scrollLeft; r.t = now;
    r.target = Math.max(-9, Math.min(9, -speed * 7));
    lean(row);
  };

  doc.addEventListener("pointerdown", down, { capture: true, passive: true });
  doc.addEventListener("pointermove", move, { capture: true, passive: true });
  doc.addEventListener("pointerup", up, { capture: true, passive: true });
  doc.addEventListener("pointercancel", up, { capture: true, passive: true });
  doc.addEventListener("scroll", scrolled, { capture: true, passive: true });
  return () => {
    doc.removeEventListener("pointerdown", down, { capture: true });
    doc.removeEventListener("pointermove", move, { capture: true });
    doc.removeEventListener("pointerup", up, { capture: true });
    doc.removeEventListener("pointercancel", up, { capture: true });
    doc.removeEventListener("scroll", scrolled, { capture: true });
    win.cancelAnimationFrame(frame);
    for (const [el] of springs) clear(el);
    springs.clear();
    for (const [row, r] of rows) { win.cancelAnimationFrame(r.frame); for (const card of row.children as HTMLCollectionOf<HTMLElement>) card.style.removeProperty("transform"); }
    rows.clear();
  };
}
