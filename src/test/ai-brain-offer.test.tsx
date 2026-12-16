import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import AiBrain from "@/pages/AiBrainLocked";
import {
  AI_BRAIN_OFFER_ON,
  DECISION_IDS,
  DOOR_NAME,
  FIRST_STEP_LINE,
  RULINGS,
  TALK_LINK_ON,
  TALK_PATH,
} from "@/lib/offer";
import { AI_BRAIN_ARRIVAL, aiBrainArrivalOf } from "@/lib/arrival";
import { START_LABEL } from "@/lib/publicLinks";
import { getUseCase } from "@/data/useCases";
import { quoteById } from "@/data/testimonials";
import { buildMindmakeBriefRequestV2 } from "@/components/mindmake/leadDelivery";
import { arrivalLine, parseMindmakeBriefRequest, routeRead } from "../../supabase/functions/submit-mindmake-brief/core";

/**
 * M5: /ai-brain carries the first step and the three calls, and the brief
 * stays primary.
 *
 * What ships on: every brief opened on /ai-brain carries from=mm and
 * src=ai-brain (door 3), recorded on the brief row. What waits on Krish, each
 * behind a switch that is off and tested here in both states: the first step
 * as the first node of the Sprint's trace and the three calls (his material
 * review of the rendered page, RULINGS.aiBrainOffer), and a third link at the
 * close to the Talk door (the conversion-path ruling).
 */

/* The brief is mocked: these tests read what /ai-brain hands it. The brief's
   own behaviour is LeadBrief.test.tsx's. */
vi.mock("@/components/mindmake/LeadBrief", () => ({
  LeadBrief: (props: { open: boolean; route?: string; arrival?: unknown }) => props.open
    ? <div data-testid="lead-brief" data-route={props.route} data-arrival={JSON.stringify(props.arrival ?? null)} />
    : null,
}));

vi.mock("@/components/mindmake/MediaFrame", () => ({
  MediaFrame: ({ title }: { title: string }) => <div aria-label={title} />,
}));

afterEach(() => {
  cleanup();
  vi.doUnmock("@/lib/offer");
  vi.resetModules();
});

const renderPage = (Page: typeof AiBrain) => render(<MemoryRouter initialEntries={["/ai-brain"]}><Page /></MemoryRouter>);

/** The page with the offer's switches set as Krish's rulings would set them. */
async function pageWith(switches: { offer: boolean; talk: boolean }) {
  vi.resetModules();
  vi.doMock("@/lib/offer", async (importOriginal) => ({
    ...(await importOriginal<typeof import("@/lib/offer")>()),
    AI_BRAIN_OFFER_ON: switches.offer,
    TALK_LINK_ON: switches.talk,
  }));
  return (await import("@/pages/AiBrainLocked")).default;
}

describe("the switches stay off until Krish rules", () => {
  it("ties each switch to its ruling", () => {
    expect(AI_BRAIN_OFFER_ON).toBe(RULINGS.aiBrainOffer !== null);
    expect(TALK_LINK_ON).toBe(RULINGS.conversionPath !== null);
    /* Neither has been ruled; when one is, its ruling date goes into RULINGS
       and this line moves with it. */
    expect([RULINGS.aiBrainOffer, RULINGS.conversionPath]).toEqual([null, null]);
  });

  it("leaves /ai-brain as it is: no first step, no calls, no link to the Talk door", () => {
    const { container } = renderPage(AiBrain);
    expect(container.querySelector("[data-first-step]")).toBeNull();
    expect(container.querySelector("[data-brain-calls]")).toBeNull();
    expect(container.querySelector("[data-talk-link]")).toBeNull();
    expect(container.querySelector(`a[href="${TALK_PATH}"]`)).toBeNull();
    const rows = [...container.querySelectorAll(".sprint-trace .mm-trace-row")];
    expect(rows).toHaveLength(6);
    expect(rows[0]).toHaveClass("sprint-name");
  });
});

describe("every brief opened on /ai-brain says where it came from", () => {
  it("hands the brief from=mm and src=ai-brain from the hero", () => {
    const { container, getByTestId } = renderPage(AiBrain);
    const hero = container.querySelector<HTMLElement>(".product-hero")!;
    fireEvent.click(within(hero).getByRole("button", { name: START_LABEL }));
    expect(JSON.parse(getByTestId("lead-brief").getAttribute("data-arrival")!)).toEqual({ from: "mm", src: "ai-brain" });
    expect(getByTestId("lead-brief")).toHaveAttribute("data-route", "brain");
  });

  it("keeps the door the address names, and labels only a plain visit ai-brain", () => {
    expect(aiBrainArrivalOf("")).toEqual(AI_BRAIN_ARRIVAL);
    expect(aiBrainArrivalOf("?from=linkedin")).toEqual(AI_BRAIN_ARRIVAL);
    expect(aiBrainArrivalOf("?from=ask&a=ask_x1y2")).toEqual({ from: "ask", ref: "ask_x1y2" });
    expect(aiBrainArrivalOf("?from=ctrl&src=call&decision=dec_abcd")).toEqual({ from: "ctrl", ref: "dec_abcd", src: "call" });
    expect(aiBrainArrivalOf("?from=mm")).toEqual(AI_BRAIN_ARRIVAL);
    expect(aiBrainArrivalOf("?from=mm&src=audit")).toEqual({ from: "mm", src: "audit" });

    const { container, getByTestId } = render(<MemoryRouter initialEntries={["/ai-brain?from=ask&a=ask_x1y2"]}><AiBrain /></MemoryRouter>);
    const hero = container.querySelector<HTMLElement>(".product-hero")!;
    fireEvent.click(within(hero).getByRole("button", { name: START_LABEL }));
    expect(JSON.parse(getByTestId("lead-brief").getAttribute("data-arrival")!)).toEqual({ from: "ask", ref: "ask_x1y2" });
  });

  it("hands the brief the same from the close", () => {
    const { container, getByTestId } = renderPage(AiBrain);
    const close = container.querySelector<HTMLElement>(".journey-end")!;
    fireEvent.click(close.querySelector<HTMLButtonElement>("[data-mm-primary]")!);
    expect(JSON.parse(getByTestId("lead-brief").getAttribute("data-arrival")!)).toEqual(AI_BRAIN_ARRIVAL);
  });

  it("carries the door and surface on the request, and the team's read still names the brain page", () => {
    const request = buildMindmakeBriefRequestV2({
      domain: "example.com",
      capacityChoice: "Grow this business",
      email: "leader@example.com",
      pressure: "Too much important context lives in my head",
      publicationRequested: false,
      requestId: "7a2c4e6f-1b3d-4f5a-9c8e-0d2f4a6b8c1e",
      route: "brain",
      arrival: AI_BRAIN_ARRIVAL,
    });
    expect(request.arrival).toEqual({ from: "mm", src: "ai-brain" });
    const parsed = parseMindmakeBriefRequest(request);
    if (parsed.action !== "request") throw new Error("Expected request action");
    expect(parsed.arrival).toEqual({ from: "mm", src: "ai-brain" });
    expect(arrivalLine(parsed.arrival)).toBe("Another Mindmake page. Page: ai-brain.");
    expect(routeRead("brain", parsed.arrival)).toMatch(/^They came through Build Your AI Brain/);
  });
});

describe("once Krish's material review turns the offer on", () => {
  it("opens the Sprint's trace with the first step, in the canon's own sentence", async () => {
    const Page = await pageWith({ offer: true, talk: false });
    const { container } = renderPage(Page);
    const rows = [...container.querySelectorAll(".sprint-trace .mm-trace-row")];
    expect(rows).toHaveLength(7);
    expect(rows[0]).toHaveAttribute("data-first-step");
    expect(rows[0].querySelector("small")?.textContent).toBe("Before day 1");
    /* Only the canon's sentence: the first session's deliverable is not ruled
       (RULINGS.firstSessionDeliverable), so nothing promises one. */
    expect(rows[0].querySelector(".mm-trace-text")?.textContent).toBe(FIRST_STEP_LINE);
    expect(RULINGS.firstSessionDeliverable).toBeNull();
    expect(rows[1]).toHaveClass("sprint-name");
  });

  it("shows the three calls by DECISION_IDS, each with its published quote", async () => {
    const Page = await pageWith({ offer: true, talk: false });
    const { container } = renderPage(Page);
    const calls = container.querySelector<HTMLElement>("[data-brain-calls]")!;
    expect(calls).not.toBeNull();
    const items = [...calls.querySelectorAll<HTMLElement>("[data-call]")];
    expect(items.map((item) => item.dataset.call)).toEqual([...DECISION_IDS]);
    for (const item of items) {
      const entry = getUseCase(item.dataset.call as (typeof DECISION_IDS)[number]);
      const quote = quoteById((entry.result?.quoteId ?? entry.quoteId)!);
      expect(item.querySelector("strong")?.textContent).toBe(entry.heading);
      expect(item.querySelector("blockquote")?.textContent).toBe(`“${quote.excerpt}”`);
      expect(item.querySelector("small")?.textContent).toContain(quote.role);
    }
    /* The calls sit under the thread and above the close. */
    const sprint = container.querySelector("#built")!;
    const order = [...sprint.children].map((child) => child.className);
    expect(order.indexOf("brain-calls")).toBeGreaterThan(order.findIndex((name) => name.includes("sprint-trace")));
    expect(order.indexOf("brain-calls")).toBeLessThan(order.indexOf("journey-end"));
  });

  it("keeps the brief as the close's one primary action, with the publication beside it", async () => {
    const Page = await pageWith({ offer: true, talk: false });
    const { container } = renderPage(Page);
    const close = container.querySelector<HTMLElement>(".journey-end")!;
    expect(close.querySelectorAll("[data-mm-primary]")).toHaveLength(1);
    expect(close.querySelector("[data-mm-primary]")?.tagName).toBe("BUTTON");
    expect(close.querySelector("[data-subscribe-source='brain_close']")).not.toBeNull();
    expect(close.querySelector("[data-talk-link]")).toBeNull();
  });
});

describe("once Krish rules the conversion path", () => {
  it("adds a link at the close, to the Talk door, and the brief stays primary", async () => {
    const Page = await pageWith({ offer: false, talk: true });
    const { container } = renderPage(Page);
    const close = container.querySelector<HTMLElement>(".journey-end")!;
    const link = close.querySelector<HTMLAnchorElement>("[data-talk-link]")!;
    expect(link).toHaveAttribute("href", TALK_PATH);
    expect(link.textContent).toContain(DOOR_NAME);
    expect(link).not.toHaveAttribute("data-mm-primary");
    expect(close.querySelectorAll("[data-mm-primary]")).toHaveLength(1);
    /* The brief, the publication, the toolkit (Krish, 2026-12-16), then Talk. */
    expect(close.children).toHaveLength(4);
  });
});
