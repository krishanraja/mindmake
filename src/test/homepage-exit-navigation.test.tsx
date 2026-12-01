import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { SiteExit } from "@/components/ui/lead-exit";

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
