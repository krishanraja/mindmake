import { afterEach, describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { ELASTIC_CARDS, PRESS_DELAY_MS, mountElasticTouch } from "@/lib/elasticTouch";

/* Krish, 2026-12-02: "Make the mobile experience stretchy and elastic in
   terms of how the cards react to touch, and ensure this experience
   replicates across the entire site." */
describe("elastic touch", () => {
  let frames: FrameRequestCallback[] = [];
  const flush = (ms: number) => { let now = performance.now(); for (let t = 0; t < ms; t += 16) { now += 16; const run = frames; frames = []; run.forEach((cb) => cb(now)); } };
  afterEach(() => { vi.unstubAllGlobals(); vi.useRealTimers(); document.body.innerHTML = ""; frames = []; });
  const setup = (reduced = false) => {
    vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => { frames.push(cb); return frames.length; });
    vi.stubGlobal("cancelAnimationFrame", () => undefined);
    vi.stubGlobal("matchMedia", (query: string) => ({ matches: query.includes("reduce") ? reduced : true, addEventListener() {}, removeEventListener() {} }));
    document.body.innerHTML = '<ul><li><button class="hs-trap">A card</button></li></ul><p class="plain">Not a card</p>';
    return mountElasticTouch(document);
  };
  const touch = (type: string, target: Element, x: number, y: number) =>
    target.dispatchEvent(Object.assign(new Event(type, { bubbles: true }), { pointerType: "touch", isPrimary: true, pointerId: 1, clientX: x, clientY: y }));

  it("squashes a card under a finger held still, stretches it toward a drag, and lets it spring back to rest", () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
    const stop = setup();
    const card = document.querySelector<HTMLElement>(".hs-trap")!;
    touch("pointerdown", card, 50, 50);
    flush(60);
    /* Not yet a press: a scroll might still begin. */
    expect(card.style.scale).toBe("");
    vi.advanceTimersByTime(PRESS_DELAY_MS + 5);
    flush(200);
    expect(Number(card.style.scale.split(" ")[0])).toBeLessThan(1);
    touch("pointermove", card, 70, 50);
    flush(200);
    expect(card.style.translate).toMatch(/^\d/);
    touch("pointerup", card, 70, 50);
    flush(2000);
    expect(card.style.scale).toBe("");
    expect(card.style.translate).toBe("");
    stop();
  });

  /* 2026-12-03, on a phone: "Lots of glitches when scrolling this section".
     A thumb that starts a scroll on a card must not animate it. */
  it("never moves a card when the touch turns into a scroll", () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
    const stop = setup();
    const card = document.querySelector<HTMLElement>(".hs-trap")!;
    touch("pointerdown", card, 50, 50);
    touch("pointermove", card, 50, 70);
    vi.advanceTimersByTime(PRESS_DELAY_MS + 50);
    flush(400);
    expect(card.style.scale).toBe("");
    touch("pointercancel", card, 50, 90);
    flush(400);
    expect(card.style.scale).toBe("");
    stop();
  });

  it("leaves anything that is not a card, a mouse, and a reader who asks for stillness alone", () => {
    const stop = setup();
    const plain = document.querySelector<HTMLElement>(".plain")!;
    touch("pointerdown", plain, 10, 10);
    flush(200);
    expect(plain.style.scale).toBe("");
    const card = document.querySelector<HTMLElement>(".hs-trap")!;
    card.dispatchEvent(Object.assign(new Event("pointerdown", { bubbles: true }), { pointerType: "mouse", isPrimary: true, pointerId: 2, clientX: 0, clientY: 0 }));
    flush(200);
    expect(card.style.scale).toBe("");
    stop();
    const still = setup(true);
    touch("pointerdown", document.querySelector(".hs-trap")!, 10, 10);
    flush(200);
    expect(document.querySelector<HTMLElement>(".hs-trap")!.style.scale).toBe("");
    still();
  });

  /* 2026-12-03, on a phone: "a lot of movement glitches from side to side". */
  it("lets a swiped row of cards settle with no wobble", () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
    const stop = setup();
    document.body.innerHTML = '<ul data-hs-rail-track><li class="hs-trap">A</li><li class="hs-trap">B</li></ul>';
    const row = document.querySelector<HTMLElement>("[data-hs-rail-track]")!;
    const animate = vi.fn();
    for (const card of row.children) (card as HTMLElement).animate = animate;
    for (let left = 0; left <= 300; left += 30) { row.scrollLeft = left; row.dispatchEvent(new Event("scroll")); vi.advanceTimersByTime(16); }
    vi.advanceTimersByTime(500);
    expect(animate).not.toHaveBeenCalled();
    stop();
  });

  it("covers the cards of every page", () => {
    for (const card of [".hs-era", ".hs-trap", ".vs-tilt-card", ".finder-card", ".product-tile", ".lx-card", ".mm-idea-entry", ".mc-module"]) expect(ELASTIC_CARDS).toContain(card);
  });
});

/* Krish, 2026-12-02: the brain spins in elastically on every page load. */
describe("the splash", () => {
  const html = readFileSync(resolve(process.cwd(), "index.html"), "utf8");
  it("is drawn only by its script, skipped under reduced motion, and gone on a fixed clock", () => {
    expect(html).toContain('<div class="mm-splash" aria-hidden="true"><div class="mm-splash-brain"></div></div>');
    expect(html).toMatch(/\.mm-splash \{ display: none; \}/);
    expect(html).toMatch(/if\(!SPLASH\|\|matchMedia\("\(prefers-reduced-motion: reduce\)"\)\.matches\)return;/);
    expect(html).toMatch(/\},820\);/);
    expect(html).toContain('href="/media/brain/brain-spin-r1.webp"');
  });
});
