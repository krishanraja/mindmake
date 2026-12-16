import { afterEach, describe, expect, it, vi } from "vitest";
import { homepageMarkup } from "@/components/homepage-release/markup";
import { curtainDue, homepageSectionsMarkup, mastheadBrainMarkup, mountHomepageSections } from "@/components/homepage-release/homepageSections";
import { leadershipChaptersMarkup, mountLeadershipChapters, organisationGridMarkup, practiceRest, practiceSweep } from "@/components/leadership-chapters/leadershipChapters";
import { readFileSync } from "node:fs";

describe("the homepage in four sheets", () => {
  afterEach(() => { vi.unstubAllGlobals(); document.body.innerHTML = ""; });

  /* Ruling (2026-10-24): "drastically simplify everything here to be probably
     three sections". The R3 opening, then the problem, how it works and what
     the reader gets, then the R3 footer. */
  /* Krish, 2026-11-28: the ways cards and the client words join the
     homepage, ahead of the 30 days, in place of the wish chooser, the three
     results and /case-studies. Krish, 2026-12-02: the client words fold into
     the 30 days, which keeps its headline, its line, one quote board and the
     attendees' businesses. Krish, 2026-12-02: what AI is doing to your
     judgement, five curtained cards, follows the eras. */
  it("runs the opening, the four sheets and the footer, in that order", () => {
    const at = (needle: string) => homepageMarkup.indexOf(needle);
    expect(at('id="opening"')).toBeGreaterThan(-1);
    expect(at('id="hs-problem-title"')).toBeGreaterThan(at('id="opening"'));
    expect(at('id="footer"')).toBeGreaterThan(at('id="hs-get-title"'));
    /* The headings' key words carry a hand-drawn mark (Krish, 2026-11-04), so
       the order is read from the words, without the marks' own tags. */
    const sections = homepageSectionsMarkup();
    /* Since 2026-12-02 each heading sits in fixed rows (hs-row), read as one line. */
    const words = sections.replace(/<span class="hs-(?:mark|ul)"[^>]*>([^<]*)<\/span>/g, "$1").replace(/<\/span><span class="hs-row">/g, " ").replace(/<\/?span(?: class="hs-row")?>/g, "");
    const order = ["Every new technology asks us to change how we think.", "What AI without a brain will do to your judgement.", "Ways an AI brain can level you up.", "We build yours with you in 30 days."].map((title) => words.indexOf(title));
    expect(order.every((index, i) => index > -1 && (i === 0 || index > order[i - 1]))).toBe(true);
    expect(sections.match(/<section\b/g)).toHaveLength(4);
    for (const cut of ["In their words.", "A rule worth keeping", "hs-closing-voice"]) expect(sections, cut).not.toContain(cut);
    /* Krish, 2026-11-11: the chief of staff section moved to /ai-brain. */
    expect(words).not.toContain("Your AI brain knows how you think.");
    expect(sections).toContain('id="history"');
  });

  it("reads as words, not fused rows, to anything that reads the text alone", () => {
    /* Krish, 2026-12-03: the rows are blocks, so the page looks the same either
       way, but a crawler or answer engine reading textContent saw
       "brainwill" and "indecisionKeeping". */
    const root = document.createElement("div");
    root.innerHTML = homepageSectionsMarkup();
    const titles = [...root.querySelectorAll("h2.hs-title")].map((node) => node.textContent);
    expect(titles).toEqual(["Every new technology asks us to change how we think.", "What AI without a brain will do to your judgement.", "Ways an AI brain can level you up.", "We build yours with you in 30 days."]);
    const claim = root.querySelector(".hs-trap")?.textContent ?? "";
    expect(claim).toContain("AI amplifies your indecision Keeping you engaged");
    const era = root.querySelector(".hs-era")?.textContent ?? "";
    expect(era).toMatch(/Writing “If knowledge[^”]*” What actually happened instead \S/);
    const way = (root.querySelector(".vs-tilt-card-front")?.textContent ?? "").replace(/\s+/g, " ");
    expect(way).toMatch(/Taste Back the work you believe in\. 01 \/ 09/);
  });

  it("no longer carries the cut chapters: history pin, reach, practice, stories, returned hour, route or receipt", () => {
    for (const retired of ['data-component="authority"', 'data-component="leadership-dividend"', 'data-component="history"', 'id="route"', 'id="new-age-leadership"', "r3-mode-switch", "data-stage=", "data-practice=", "data-story-finder", "proof-return", "What stays with you", "Get your free AI brief"]) {
      expect(homepageMarkup + homepageSectionsMarkup(), retired).not.toContain(retired);
    }
    expect(homepageSectionsMarkup()).not.toContain("reach-sequence");
    expect(homepageSectionsMarkup()).not.toContain("work-scroll");
  });

  /* Krish, 2026-12-03: "two buttons at the top ... do exactly the same thing
     but there isn't really a continued path to the Brain page". */
  it("gives the opening one way in, its door, and keeps a way to /ai-brain in the masthead", () => {
    expect(homepageMarkup).not.toContain("hs-start");
    expect(homepageMarkup).not.toContain("heroStartMarkup");
    /* markup.ts interpolates the masthead's way in once on desktop, once on the phone, never in the open menu. */
    expect(homepageMarkup.split(mastheadBrainMarkup()).length - 1).toBe(2);
    const root = document.createElement("div");
    root.innerHTML = homepageMarkup;
    const opening = root.querySelector(".r3-opening")!;
    const doors = [...opening.querySelectorAll<HTMLAnchorElement>(".route-doors a")];
    expect(doors.map((door) => door.getAttribute("href"))).toEqual(["/ai-brain", "/ai-brain"]);
    expect(opening.querySelectorAll(".route-doors ~ a, .route-doors + div a")).toHaveLength(0);
    for (const masthead of opening.querySelectorAll(".site-masthead")) {
      expect([...masthead.children].map((node) => node.className)).toEqual(["brand", "hs-mast-brain", "hs-mast-toolkit"]);
    }
    /* No menu layer since 2026-12-16 (Krish: "strip the dead homepage menu layer"). */
    expect(root.querySelectorAll(".r3-navigation, .menu-control")).toHaveLength(0);
    const link = mastheadBrainMarkup();
    expect(link).toContain('href="/ai-brain"');
    expect(link).toContain("Your AI brain");
    expect(link).not.toContain("data-mm-primary");
    expect(homepageMarkup).toContain("So we build your AI brain out of it, for the people who shape creative work, culture and sport.");
  });

  it("lifts a curtain as its card rises into the window, not once it sits whole on screen", () => {
    const at = (top: number, left = 20, width = 256) => ({ top, bottom: top + 320, left, right: left + width, width });
    expect(curtainDue(at(600), 390, 844)).toBe(false);
    expect(curtainDue(at(540), 390, 844)).toBe(true);
    expect(curtainDue(at(-200), 390, 844)).toBe(false);
    /* Most of it across the row's window counts; a peeking edge does not. */
    expect(curtainDue(at(300, 290), 390, 844)).toBe(false);
    expect(curtainDue(at(300, 220), 390, 844)).toBe(true);
    expect(curtainDue(at(300, 0, 0), 390, 844)).toBe(false);
  });

  it("turns each era in place, the question giving way to what happened, and stops listening once unmounted", () => {
    const root = document.createElement("div");
    root.innerHTML = homepageSectionsMarkup();
    document.body.append(root);
    const tiles = [...root.querySelectorAll<HTMLButtonElement>("[data-hs-era]")];
    expect(tiles).toHaveLength(4);
    expect(tiles.map((tile) => tile.querySelector(".hs-era-q")?.textContent)).toEqual([
      "“If knowledge lives outside us, will memory grow weaker?”",
      "“If the machine can do the work, what happens to the worker?”",
      "“If the device does the arithmetic, will children stop learning to think?”",
      "“If the device knows the route, will we lose our sense of direction?”",
    ]);
    const unmount = mountHomepageSections(root);
    tiles[2].click();
    expect(tiles.map((tile) => tile.getAttribute("aria-pressed"))).toEqual(["false", "false", "true", "false"]);
    tiles[2].click();
    expect(tiles[2].getAttribute("aria-pressed")).toBe("false");
    unmount();
    tiles[0].click();
    expect(tiles[0].getAttribute("aria-pressed")).toBe("false");
  });

  it("closes on the 30 days, one quote board, the attendees' businesses and the shared way forward", () => {
    const root = document.createElement("div");
    root.innerHTML = homepageSectionsMarkup();
    const close = root.querySelector(".hs-build")!;
    expect(close.querySelector("h2")?.id).toBe("hs-get-title");
    expect(close.querySelectorAll(".hs-words-stack")).toHaveLength(1);
    expect(root.querySelectorAll(".hs-words-stack")).toHaveLength(1);
    expect(close.querySelector(".hs-logos")).not.toBeNull();
    expect([...close.children[0].children].map((node) => node.className)).toEqual(["hs-words-head", "hs-lede", "hs-words-stack", "hs-count", "hs-logos", "journey-end"]);
    /* One journey (2026-12-02): the close leads to /ai-brain, not the brief. */
    expect(close.querySelector(".journey-end button")).toBeNull();
    expect([...close.querySelectorAll(".journey-end a")].map((link) => link.getAttribute("href"))).toEqual(["/ai-brain"]);
    expect(root.querySelector(".wish-paths")).toBeNull();
  });

  it("turns a ways card over on a tap, the story taking the front's place, and stops listening once unmounted", () => {
    const root = document.createElement("main");
    root.innerHTML = homepageSectionsMarkup();
    document.body.append(root);
    const card = root.querySelector<HTMLElement>('.vs-tilt-card[data-way="calls"]')!;
    const toggle = card.querySelector<HTMLButtonElement>(".vs-tilt-card-toggle")!;
    const front = card.querySelector(".vs-tilt-card-front")!;
    const back = card.querySelector(".vs-tilt-card-back")!;
    expect(back.textContent?.replaceAll("\u00a0", " ")).toContain("Two quarters of argument over build or partner ended in one day.");
    expect(back.textContent).toContain("Result on the record");
    const unmount = mountHomepageSections(root);
    expect([toggle.getAttribute("aria-pressed"), front.getAttribute("aria-hidden"), back.getAttribute("aria-hidden")]).toEqual(["false", "false", "true"]);
    toggle.click();
    expect([toggle.getAttribute("aria-pressed"), front.getAttribute("aria-hidden"), back.getAttribute("aria-hidden")]).toEqual(["true", "true", "false"]);
    toggle.click();
    expect(toggle.getAttribute("aria-pressed")).toBe("false");
    unmount();
    toggle.click();
    expect(toggle.getAttribute("aria-pressed")).toBe("false");
  });

  it("puts each era and each card on its own picture, decorative and loaded when near", () => {
    const root = document.createElement("div");
    root.innerHTML = homepageSectionsMarkup();
    const eras = [...root.querySelectorAll<HTMLImageElement>("[data-hs-era] .hs-card-img")];
    const cards = [...root.querySelectorAll<HTMLImageElement>(".vs-tilt-card-img")];
    expect(eras).toHaveLength(4);
    expect(cards).toHaveLength(9);
    for (const image of [...eras, ...cards]) {
      expect(image.getAttribute("alt")).toBe("");
      expect(image.getAttribute("loading")).toBe("lazy");
      expect(image.getAttribute("src")).toBeTruthy();
    }
    expect(eras.map((image) => image.getAttribute("src")).join(" ")).toMatch(/history-writing.*history-loom.*history-calculator.*history-satnav/);
    expect(new Set(cards.map((image) => image.getAttribute("src"))).size).toBe(9);
  });

  it("shows one client quote at a time, moved only by its arrows", () => {
    const root = document.createElement("main");
    root.innerHTML = homepageSectionsMarkup();
    document.body.append(root);
    const unmount = mountHomepageSections(root);
    try {
      const shown = () => [...root.querySelectorAll(".hs-words-stack > li:not([inert])")];
      expect(shown()).toHaveLength(1);
      expect(root.querySelector('[data-hs-words-step="-1"]')?.hasAttribute("disabled")).toBe(true);
      root.querySelector<HTMLButtonElement>('[data-hs-words-step="1"]')!.click();
      expect(root.querySelector("[data-hs-words-at]")?.textContent).toBe("2");
      expect(shown()).toHaveLength(1);
      expect(root.querySelector(".hs-count")?.textContent).toContain("leaders who have adopted mind/make thinking");
    } finally { unmount(); }
  });

  /* Krish, 2026-12-02: five cards behind curtains (the vividsites Counter
     Curtain), each lifted by a tap to show what the claim costs you. */
  it("lifts each curtain on a tap and lets it fall on the next, keeping every card its size", () => {
    const root = document.createElement("main");
    root.innerHTML = homepageSectionsMarkup();
    document.body.append(root);
    const cards = [...root.querySelectorAll<HTMLButtonElement>("[data-hs-trap]")];
    /* Two fixed rows per claim (2026-12-02); two claims gained a word so no row holds one word alone. */
    expect(cards.map((card) => [...card.querySelectorAll(":scope > .hs-trap-claim .hs-row")].map((row) => row.textContent))).toEqual([["AI amplifies", "your indecision"], ["AI eats your", "time proactively"], ["AI takes", "your IP"], ["AI guesses", "with confidence"], ["AI thinks", "for you"]]);
    expect(cards.map((card) => card.querySelector(".hs-trap-cost")?.textContent?.replaceAll("\u00a0", " "))).toEqual(["Keeping you engaged, but no more focused.", "Bringing you tasks, but not clarity.", "Learning from you without improving your thoughts.", "And brings you back the average of fact and opinion.", "And is not designed to help you think."]);
    for (const card of cards) expect(card.querySelector(".hs-trap-curtain")?.getAttribute("aria-hidden")).toBe("true");
    vi.stubGlobal("requestAnimationFrame", () => 0);
    const unmount = mountHomepageSections(root);
    cards[3].click();
    expect(cards[3].getAttribute("aria-pressed")).toBe("true");
    cards[3].click();
    expect(cards[3].getAttribute("aria-pressed")).toBe("false");
    unmount();
    cards[3].click();
    expect(cards[3].getAttribute("aria-pressed")).toBe("false");
  });

  it("runs the eras as a carousel with a timeline of their stops, oldest first", () => {
    const root = document.createElement("div");
    root.innerHTML = homepageSectionsMarkup();
    const rails = [...root.querySelectorAll<HTMLElement>("[data-hs-rail]")];
    expect(rails).toHaveLength(3);
    expect([...rails[0].querySelectorAll("[data-hs-rail-go]")].map((stop) => stop.textContent)).toEqual(["370 BC", "1675", "1970s", "2000s"]);
    expect([...rails[1].querySelectorAll("[data-hs-rail-go]")].map((stop) => stop.textContent)).toEqual(["Focus", "Time", "IP", "Truth", "Think"]);
    expect([...rails[2].querySelectorAll("[data-hs-rail-go]")].map((stop) => stop.textContent)).toEqual(["01", "02", "03", "04", "05", "06", "07", "08", "09"]);
    for (const rail of rails) {
      expect(rail.querySelector('[data-hs-rail-step="-1"]')?.getAttribute("aria-label")).toMatch(/^Previous /);
      expect(rail.querySelector('[data-hs-rail-step="1"]')?.getAttribute("aria-label")).toMatch(/^Next /);
      expect(rail.querySelector('[data-hs-rail-go="0"]')?.getAttribute("aria-current")).toBe("true");
    }
  });

  /* One journey (Krish, 2026-12-02: "Homepage > Brain page > Media
     Subscription / Lead Capture"), with the toolkit back in the menus
     (Krish, 2026-12-16). Every primary action still leads to /ai-brain. */
  it("leads every way forward on the homepage to /ai-brain, and the masthead and footer to the rest", () => {
    const root = document.createElement("div");
    root.innerHTML = homepageMarkup;
    const site = root.querySelector("#site")!;
    expect(site.querySelectorAll("[data-start-route], a[href='/start']")).toHaveLength(0);
    expect(site.querySelectorAll("a[href*='makeyourmindup']")).toHaveLength(0);
    const inside = [...site.querySelectorAll<HTMLAnchorElement>("a[href^='/']")].map((link) => link.getAttribute("href"));
    expect(new Set(inside.filter((href) => !/^\/(?:#|$)|^\/(?:privacy|terms)$/.test(href!)))).toEqual(new Set(["/ai-brain", "/2-minute-ai-upgrade-toolkit", "/faq", "/about"]));
    /* No menu (Krish, 2026-12-16): the toolkit sits in the masthead and the
       footer; the questions and about us only in the footer. */
    for (const link of site.querySelectorAll("a[href='/2-minute-ai-upgrade-toolkit']")) expect(link.closest("nav, .site-masthead")).not.toBeNull();
    for (const link of site.querySelectorAll("a[href='/faq'], a[href='/about']")) expect(link.closest(".footer-routes")).not.toBeNull();
    expect([...site.querySelectorAll("[data-mm-primary]")].every((node) => node.getAttribute("href") === "/ai-brain")).toBe(true);
  });
});

describe("the new-age leadership chapters, shared with /new-age-leadership", () => {
  afterEach(() => { vi.unstubAllGlobals(); document.body.innerHTML = ""; });

  it("still carry reach, practice and the stories for /new-age-leadership", () => {
    const rendered = leadershipChaptersMarkup();
    for (const words of ["What people do, and should do,<br />", "When built right,<br />", "What your AI Brain makes possible", "What will you do with the hours you save on a task?"]) {
      expect(rendered).toContain(words);
    }
  });

  it("hides every decorative chapter film from assistive technology", () => {
    const videos = leadershipChaptersMarkup().split("<video").slice(1).map((video) => video.slice(0, video.indexOf(">")));
    expect(videos).toHaveLength(4);
    videos.forEach((video) => expect(video).toContain('aria-hidden="true"'));
  });

  /* What the AI Brain makes possible (15 October 2026): the reader picks a
     situation, opens a story whole, and starts the brief at that story's door. */
  it("finds a story by situation, opens it whole, starts the brief at its door, and stops listening once unmounted", () => {
    vi.stubGlobal("scrollTo", vi.fn());
    const root = document.createElement("div");
    root.innerHTML = leadershipChaptersMarkup();
    document.body.append(root);
    const sheet = root.querySelector<HTMLDialogElement>("[data-finder-sheet]")!;
    sheet.showModal = vi.fn(function (this: HTMLDialogElement) { this.setAttribute("open", ""); });
    sheet.close = vi.fn(function (this: HTMLDialogElement) { this.removeAttribute("open"); this.dispatchEvent(new Event("close")); });
    Object.defineProperty(sheet, "open", { configurable: true, get() { return this.hasAttribute("open"); } });
    const onStart = vi.fn();
    const unmount = mountLeadershipChapters(root, { reduced: true, media: true, onStart });
    const tabs = [...root.querySelectorAll<HTMLButtonElement>("[data-finder-tab]")];
    const panels = [...root.querySelectorAll<HTMLElement>("[data-finder-panel]")];
    const selected = () => tabs.map((tab) => tab.getAttribute("aria-selected"));
    expect(selected()).toEqual(["true", "false", "false", "false", "false", "false"]);
    /* The unchosen situations stay in place, out of reach, so the finder keeps
       its height (2026-10-24). */
    expect(panels.map((panel) => panel.hasAttribute("inert"))).toEqual([false, true, true, true, true, true]);
    /* Arrow keys move between situations and wrap; Home and End go to the ends. */
    tabs[0].dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowLeft", bubbles: true }));
    expect(selected()[5]).toBe("true");
    expect(document.activeElement).toBe(tabs[5]);
    tabs[5].dispatchEvent(new KeyboardEvent("keydown", { key: "Home", bubbles: true }));
    expect(selected()[0]).toBe("true");
    tabs[2].click();
    expect(panels.map((panel) => panel.hasAttribute("inert"))).toEqual([true, true, false, true, true, true]);
    /* A card opens as a sheet holding the whole story and its result on the record. */
    const summary = panels[2].querySelector<HTMLElement>("summary")!;
    summary.click();
    expect(sheet.showModal).toHaveBeenCalledTimes(1);
    const body = root.querySelector<HTMLElement>("[data-finder-sheet-body]")!;
    expect(body.querySelector("h3")!.textContent).toMatch(/^Two quarters of argument/);
    expect(body.querySelector(".finder-outcome")!.textContent).toMatch(/partner agreement was signed/);
    expect(body.querySelector(".finder-proof")!.getAttribute("href")).toBe("/#ways");
    /* The result on the record follows the outcome, headline first. */
    const after = body.querySelector("[data-finder-happened]")!.nextElementSibling!;
    expect(after.className).toBe("finder-outcome");
    expect(after.nextElementSibling!.querySelector(".finder-result-head")!.textContent!.replaceAll("\u00a0", " ")).toBe("A day's work, and a partner signed the month after.");
    expect(document.activeElement).toBe(root.querySelector("[data-finder-close]"));
    /* The brief opens at the story's door, and the sheet closes first. */
    const start = body.querySelector<HTMLAnchorElement>("[data-finder-start]")!;
    const event = new MouseEvent("click", { bubbles: true, cancelable: true });
    start.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(true);
    expect(onStart).toHaveBeenCalledWith("gtm");
    expect(sheet.hasAttribute("open")).toBe(false);
    expect(document.activeElement).toBe(summary);
    unmount();
    tabs[1].click();
    expect(panels[1].hasAttribute("inert")).toBe(true);
    expect(root.querySelector("[data-story-finder]")!.classList.contains("is-live")).toBe(false);
  });

  /* Without a script every situation and every card is on the page, each card
     opening in place, and the start link is an ordinary link to the brief. */
  it("reads every situation and card in place without a script", () => {
    const root = document.createElement("div");
    root.innerHTML = leadershipChaptersMarkup();
    expect(root.querySelectorAll("[data-finder-panel][hidden]")).toHaveLength(0);
    expect(root.querySelectorAll("details[data-finder-card] .finder-full")).toHaveLength(18);
    root.querySelectorAll<HTMLAnchorElement>("[data-finder-start]").forEach((link) => expect(link.getAttribute("href")).toMatch(/^\/\?start=(brain|gtm)$/));
  });

  /* The phone's practice sequence (r46): a mint line sweeps each scene in as
     the reader scrolls, and the rail's fill travels with it. */
  describe("the practice sweep on a phone", () => {
    const samples = Array.from({ length: 401 }, (_, i) => i / 400);

    it("starts on the first scene and ends on the last, with the rail empty then full", () => {
      expect(practiceSweep(0)).toMatchObject({ active: 0, sweeps: [0, 0], fill: 0, line: 0, copy: [1, 0, 0] });
      expect(practiceSweep(1)).toMatchObject({ active: 2, sweeps: [1, 1], fill: 1, line: 0, copy: [0, 0, 1] });
    });

    it("only ever moves forward as the reader scrolls on, so scrolling back retraces it exactly", () => {
      for (let i = 1; i < samples.length; i += 1) {
        const before = practiceSweep(samples[i - 1]);
        const after = practiceSweep(samples[i]);
        expect(after.sweeps[0]).toBeGreaterThanOrEqual(before.sweeps[0]);
        expect(after.sweeps[1]).toBeGreaterThanOrEqual(before.sweeps[1]);
        expect(after.fill).toBeGreaterThanOrEqual(before.fill);
        expect(after.active).toBeGreaterThanOrEqual(before.active);
      }
    });

    it("reaches each stop on the rail exactly as its sweep completes", () => {
      for (const progress of samples) {
        const state = practiceSweep(progress);
        expect(state.fill).toBeCloseTo((state.sweeps[0] + state.sweeps[1]) / 2, 10);
        expect(state.reached[1]).toBe(state.sweeps[0] >= 1);
        expect(state.reached[2]).toBe(state.sweeps[1] >= 1);
      }
    });

    it("never shows two scenes' words at once, and shows the line only mid-sweep", () => {
      for (const progress of samples) {
        const state = practiceSweep(progress);
        expect(state.copy.filter((value) => value > 0).length).toBeLessThanOrEqual(1);
        const sweeping = state.sweeps.some((value) => value > 0 && value < 1);
        if (!sweeping) expect(state.line).toBe(0);
      }
    });

    it("holds every scene still where its rail stop sends the reader", () => {
      practiceRest.forEach((rest, scene) => {
        const state = practiceSweep(rest);
        expect(state.active).toBe(scene);
        expect(state.line).toBe(0);
        expect(state.copy[scene]).toBe(1);
      });
    });

    it("with reduced motion, changes scene at the same points, all at once, with no line", () => {
      for (const progress of samples) {
        const state = practiceSweep(progress, true);
        expect(state.line).toBe(0);
        state.sweeps.forEach((value) => expect([0, 1]).toContain(value));
        expect(state.active).toBe(practiceSweep(progress).active);
      }
    });

    it("keeps every stacked scene available to a screen reader where the frame cannot pin", () => {
      vi.stubGlobal("scrollTo", vi.fn());
      vi.stubGlobal("innerWidth", 844);
      vi.stubGlobal("innerHeight", 390);
      const root = document.createElement("div");
      root.innerHTML = leadershipChaptersMarkup();
      document.body.append(root);
      const unmount = mountLeadershipChapters(root, { reduced: true });
      const hidden = [...root.querySelectorAll("[data-work-scene]")].map((scene) => scene.getAttribute("aria-hidden"));
      expect(hidden).toEqual(["false", "false", "false"]);
      unmount();
    });
  });
});
