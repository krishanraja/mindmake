import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { LeadExit, SiteExit } from "@/components/ui/lead-exit";
import { resetReadLine } from "@/lib/publicationGate";

function advance(ms: number) {
  act(() => { vi.advanceTimersByTime(ms); });
}

function pointer(type: string, y: number, pointerType = "mouse", relatedTarget: EventTarget | null = null) {
  fireEvent(document.documentElement, new PointerEvent(type, {
    bubbles: true, isPrimary: true, pointerType, clientX: 220, clientY: y, relatedTarget,
  }));
}

function enterPage(pointerType = "mouse") {
  pointer("pointerover", 180, pointerType);
  pointer("pointermove", 180, pointerType);
  pointer("pointermove", 36, pointerType);
}

function leavePage(pointerType = "mouse") {
  enterPage(pointerType);
  pointer("pointerout", 0, pointerType);
}

function scrollBack() {
  vi.spyOn(document.documentElement, "scrollHeight", "get").mockReturnValue(4000);
  vi.stubGlobal("innerHeight", 800);
  vi.stubGlobal("scrollY", 2450);
  fireEvent.scroll(window);
  advance(100);
  vi.stubGlobal("scrollY", 800);
  fireEvent.scroll(window);
}

function mount(pathname = "/") {
  return render(<>
    <main className="mm-homepage-release"><a href="#work">Our work</a></main>
    <aside className="r3-navigation" role="dialog" aria-modal="true" aria-label="Site navigation" aria-hidden="true" ref={node => node?.setAttribute("inert", "")} />
    <SiteExit pathname={pathname} />
  </>);
}

const invitation = () => screen.queryByRole("dialog", { name: "Before you go" });

describe("homepage exit invitation", () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "Date", "performance"] });
    window.sessionStorage.clear();
  });

  afterEach(() => {
    cleanup();
    window.sessionStorage.clear();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it("offers both routes only after arming and a sustained mouse departure through the top", () => {
    mount();
    advance(7800);
    leavePage();
    advance(500);
    expect(invitation()).not.toBeInTheDocument();

    leavePage();
    advance(180);
    expect(invitation()).not.toBeInTheDocument();
    advance(320);
    const sheet = screen.getByRole("dialog", { name: "Before you go" });
    expect(within(sheet).getByRole("link", { name: /Measure your AI judgement/ })).toHaveAttribute("href", "/measure-your-ai-judgement");
    expect(within(sheet).getByRole("link", { name: /Brain modules/ })).toHaveAttribute("href", "/brain-modules");
    /* Brain Food has not sent, so there is no Read line (M7). */
    expect(within(sheet).queryByRole("link", { name: /Brain Food, free/ })).not.toBeInTheDocument();
  });

  it("adds the Read line under the cards only while Brain Food is sending (M7)", () => {
    resetReadLine({ sending: true, last_brain_food_sent: new Date(Date.now() - 864e5).toISOString() });
    try {
      mount();
      advance(8100);
      leavePage();
      advance(500);
      const sheet = screen.getByRole("dialog", { name: "Before you go" });
      const line = within(sheet).getByRole("link", { name: /Make Your Mind Up: Brain Food, free/ });
      expect(line).toHaveAttribute("href", "https://makeyourmindup.ai/?subscribe&from=mm&src=exit");
      expect(line).toHaveClass("lx-dismiss");
      // The same two offers everywhere (Krish, 2026-12-30), then the line, then No thanks.
      expect(within(sheet).getAllByRole("link").map(link => link.textContent?.trim())).toEqual([
        expect.stringContaining("Measure your AI judgement"),
        expect.stringContaining("Brain modules"),
        "Make Your Mind Up: Brain Food, free ↗",
      ]);
      expect(within(sheet).getByRole("button", { name: "No thanks" })).toBeInTheDocument();
    } finally {
      resetReadLine();
    }
  });

  it("keeps a page's own exit sheet without the Read line unless it asks for one", () => {
    resetReadLine({ sending: true, last_brain_food_sent: new Date(Date.now() - 864e5).toISOString() });
    try {
      render(<LeadExit offers={["modules"]} />);
      advance(8100);
      fireEvent.mouseOut(document, { clientY: 0, relatedTarget: null });
      const sheet = screen.getByRole("dialog", { name: "Before you go" });
      expect(within(sheet).queryByRole("link", { name: /Brain Food, free/ })).not.toBeInTheDocument();
    } finally {
      resetReadLine();
    }
  });

  it("leaves ordinary reading, scrolling back, and keyboard navigation uninterrupted", () => {
    mount();
    advance(8100);
    scrollBack();
    fireEvent.keyDown(document, { key: "Home" });
    fireEvent.keyDown(document, { key: "Tab" });
    advance(500);
    expect(invitation()).not.toBeInTheDocument();
  });

  it.each([
    ["a wheel", () => fireEvent.wheel(window, { deltaY: -400 })],
    ["a finger", () => fireEvent.touchMove(window)],
  ] as const)("offers both routes when a reader scrolls back up by %s (Krish, 2026-12-11)", (_, byHand) => {
    mount();
    advance(8100);
    vi.spyOn(document.documentElement, "scrollHeight", "get").mockReturnValue(4000);
    vi.stubGlobal("innerHeight", 800);
    vi.stubGlobal("scrollY", 2450);
    fireEvent.scroll(window);
    advance(100);
    byHand();
    vi.stubGlobal("scrollY", 800);
    fireEvent.scroll(window);
    const sheet = screen.getByRole("dialog", { name: "Before you go" });
    expect(within(sheet).getByRole("link", { name: /Measure your AI judgement/ })).toHaveAttribute("href", "/measure-your-ai-judgement");
    expect(within(sheet).getByRole("link", { name: /Brain modules/ })).toHaveAttribute("href", "/brain-modules");
  });

  it("still offers when a flick carries the page on after the finger lifts, and a wheel does not last as long (Krish, 2026-12-30)", () => {
    const back = (byHand: () => void, coast: number) => {
      mount();
      advance(8100);
      vi.spyOn(document.documentElement, "scrollHeight", "get").mockReturnValue(4000);
      vi.stubGlobal("innerHeight", 800);
      vi.stubGlobal("scrollY", 2450);
      fireEvent.scroll(window);
      byHand();
      advance(coast);
      fireEvent.scroll(window);
      advance(100);
      vi.stubGlobal("scrollY", 800);
      fireEvent.scroll(window);
    };
    back(() => fireEvent.touchMove(window), 900);
    expect(invitation()).toBeInTheDocument();
    cleanup();
    window.sessionStorage.clear();
    back(() => fireEvent.wheel(window, { deltaY: -400 }), 900);
    expect(invitation()).not.toBeInTheDocument();
  });

  it("stays quiet on a hand scroll back before arming, above half the page, or straight after a click", () => {
    mount();
    vi.spyOn(document.documentElement, "scrollHeight", "get").mockReturnValue(4000);
    vi.stubGlobal("innerHeight", 800);
    const back = (from: number, to: number, before?: () => void) => {
      vi.stubGlobal("scrollY", from);
      fireEvent.scroll(window);
      advance(600);
      fireEvent.scroll(window);
      advance(100);
      fireEvent.wheel(window, { deltaY: -400 });
      before?.();
      vi.stubGlobal("scrollY", to);
      fireEvent.scroll(window);
    };
    back(2450, 800);
    expect(invitation()).not.toBeInTheDocument();
    advance(8100);
    cleanup();
    mount();
    advance(8100);
    back(1400, 100);
    expect(invitation()).not.toBeInTheDocument();
    back(2450, 800, () => fireEvent.click(document.body));
    expect(invitation()).not.toBeInTheDocument();
  });

  it("ignores touch, pen, internal target changes, and a departure away from the top", () => {
    mount();
    advance(8100);
    for (const kind of ["touch", "pen"]) {
      leavePage(kind);
      advance(500);
      expect(invitation()).not.toBeInTheDocument();
    }
    enterPage();
    pointer("pointerout", 0, "mouse", document.body);
    advance(500);
    expect(invitation()).not.toBeInTheDocument();
    pointer("pointerout", 170);
    advance(500);
    expect(invitation()).not.toBeInTheDocument();
  });

  it("cancels a quick return, then shows once when the visitor actually stays outside", () => {
    const first = mount();
    advance(8100);
    leavePage();
    advance(150);
    pointer("pointerover", 1);
    advance(500);
    expect(invitation()).not.toBeInTheDocument();

    leavePage();
    advance(500);
    fireEvent.click(screen.getByRole("button", { name: "No thanks" }));
    expect(invitation()).not.toBeInTheDocument();
    first.unmount();
    mount();
    advance(8100);
    leavePage();
    advance(500);
    expect(invitation()).not.toBeInTheDocument();
  });

  it.each([
    ["keyboard input", () => fireEvent.keyDown(document, { key: "Tab" })],
    ["a pointer press", () => pointer("pointerdown", 10)],
    ["window blur", () => fireEvent(window, new Event("blur"))],
    ["a visibility change", () => fireEvent(document, new Event("visibilitychange"))],
  ] as const)("cancels a pending departure on %s", (_, interrupt) => {
    mount();
    advance(8100);
    leavePage();
    advance(150);
    interrupt();
    advance(500);
    expect(invitation()).not.toBeInTheDocument();
  });

  it("stays quiet when the visitor returns from checkout", () => {
    const original = window.location.href;
    try {
      window.history.replaceState(null, "", "/?checkout=success");
      mount();
      advance(8100);
      leavePage();
      advance(500);
      expect(invitation()).not.toBeInTheDocument();
    } finally {
      window.history.replaceState(null, "", original);
    }
  });

  it("returns keyboard focus to the previous control when Escape dismisses the invitation", () => {
    mount();
    const previous = screen.getByRole("link", { name: "Our work" });
    previous.focus();
    advance(8100);
    leavePage();
    advance(500);
    expect(invitation()).toBeInTheDocument();
    fireEvent.keyDown(document.activeElement ?? document, { key: "Escape" });
    advance(10);
    expect(invitation()).not.toBeInTheDocument();
    expect(previous).toHaveFocus();
  });

  it.each(["menu", "brief"] as const)("keeps an open %s in control through the dwell", surface => {
    const { container } = mount();
    const menu = container.querySelector<HTMLElement>(".r3-navigation")!;
    const panel = document.createElement("div");
    panel.className = "mm-brief-panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "true");
    panel.setAttribute("aria-label", "Start your brief");
    advance(8100);
    leavePage();
    if (surface === "menu") {
      menu.classList.add("is-open");
      menu.setAttribute("aria-hidden", "false");
      menu.removeAttribute("inert");
    } else {
      container.append(panel);
    }
    advance(500);
    expect(invitation()).not.toBeInTheDocument();
    if (surface === "menu") {
      menu.classList.remove("is-open");
      menu.setAttribute("aria-hidden", "true");
      menu.setAttribute("inert", "");
    } else {
      panel.remove();
    }
    leavePage();
    advance(500);
    expect(invitation()).toBeInTheDocument();
  });

  it("retains the existing upward-scroll offer on other eligible routes", () => {
    mount("/about");
    advance(8100);
    scrollBack();
    expect(invitation()).toBeInTheDocument();
  });
});
