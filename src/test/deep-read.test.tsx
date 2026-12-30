import { TILE_CARRIES, TILE_DAYS, TILE_KEEP } from "@/components/mindmake/proposalContent";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  BriefTiles,
  CallFigure,
  CareerLine,
  CategoryTags,
  DeepBriefBody,
  DeepReadFindings,
  FROM_FOUNDER,
  FromFounder,
  IconChoices,
  MovesTiles,
  PersonBadge,
  SaidLine,
  SEEN_LINES,
  SeenLine,
} from "@/components/mindmake/deepRead/DeepRead";
import { isDeepBrief, isDeepRead, monthYear } from "@/components/mindmake/deepRead/deepRead";
import { BRIEF_CHOICE_LEGEND, BRIEF_EMAIL_ACTION, BRIEF_SEND, DEEP_FINE, LeadBrief } from "@/components/mindmake/LeadBrief";
import { NOTE_COMPACT_TITLE } from "@/components/mindmake/BriefNote";
import { DECISION_IDS } from "@/lib/offer";
import { DEEP_READ_ID, deepBriefFixture, deepReadFixture } from "./fixtures/deepRead";

const { invoke } = vi.hoisted(() => ({ invoke: vi.fn() }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: { functions: { invoke } } }));

const dossier = {
  identity: { name: "Permutive" },
  understanding: { descriptor: "Permutive puts publishers in control of their revenue." },
  synthesis: "Permutive puts publishers in control of their revenue.",
};

type Mode = { read?: "ok" | "fail" | "noperson"; brief?: "ok" | "fail" };
function mockFlow({ read = "ok", brief = "ok" }: Mode = {}) {
  invoke.mockImplementation((name: string, options?: { body?: Record<string, unknown> }) => {
    const body = options?.body ?? {};
    if (name === "brief-deep-read" && body.action === "read") {
      if (read === "fail") return Promise.resolve({ data: null, error: new Error("down") });
      const data = read === "noperson" ? { ...deepReadFixture, person: null } : deepReadFixture;
      return Promise.resolve({ data, error: null });
    }
    if (name === "brief-deep-read" && body.action === "brief") {
      if (brief === "fail") return Promise.resolve({ data: null, error: new Error("down") });
      return Promise.resolve({ data: { version: 1, readId: body.readId, brief: deepBriefFixture }, error: null });
    }
    if (name === "enrich-company") return Promise.resolve({ data: dossier, error: null });
    if (name === "submit-mindmake-brief") return Promise.resolve({ data: { version: 2, success: true, status: "verification_required", requestId: body.requestId }, error: null });
    return Promise.resolve({ data: null, error: new Error("unexpected") });
  });
}

async function reachRead(email = "dave.rosner@permutive.com") {
  fireEvent.change(screen.getByLabelText("Work email"), { target: { value: email } });
  fireEvent.click(screen.getByRole("button", { name: new RegExp(BRIEF_EMAIL_ACTION) }));
  return screen.findByRole("group", { name: BRIEF_CHOICE_LEGEND });
}

beforeEach(() => {
  invoke.mockReset();
  window.sessionStorage.clear();
  window.localStorage.setItem("mindmake_consent", "accepted");
  vi.stubEnv("VITE_MINDMAKE_BRIEF_HANDOFF_ENABLED", "true");
});

afterEach(() => {
  cleanup();
  vi.unstubAllEnvs();
  window.localStorage.clear();
});

describe("the contract guards", () => {
  it("accepts the read and the brief the contract describes", () => {
    expect(isDeepRead(deepReadFixture)).toBe(true);
    expect(isDeepBrief(deepBriefFixture)).toBe(true);
    expect(isDeepBrief({ ...deepBriefFixture, figure: null })).toBe(true);
  });

  it("refuses anything it did not agree to, so the fallback takes over", () => {
    expect(isDeepRead({ ...deepReadFixture, version: 2 })).toBe(false);
    expect(isDeepRead({ ...deepReadFixture, readId: "not-a-uuid" })).toBe(false);
    expect(isDeepRead({ ...deepReadFixture, choices: deepReadFixture.choices.slice(0, 2) })).toBe(false);
    expect(isDeepRead({ ...deepReadFixture, choices: [{ ...deepReadFixture.choices[0], icon: "bomb" }, ...deepReadFixture.choices.slice(1)] })).toBe(false);
    expect(isDeepRead({ ...deepReadFixture, company: { ...deepReadFixture.company, tags: [] } })).toBe(false);
    expect(isDeepRead({ ...deepReadFixture, company: { ...deepReadFixture.company, tags: ["A", "B", "C", "D"] } })).toBe(false);
    /* The read sends one to three tags and never pads with fillers (Permutive, 17 Dec: two). */
    expect(isDeepRead({ ...deepReadFixture, company: { ...deepReadFixture.company, tags: ["Publisher ad tech", "Publisher audience tech"] } })).toBe(true);
    expect(isDeepRead({ ...deepReadFixture, company: { ...deepReadFixture.company, tags: ["One"] } })).toBe(true);
    expect(isDeepRead({ ...deepReadFixture, sources: [{ label: "x", url: "http://insecure.example" }] })).toBe(false);
    expect(isDeepBrief({ ...deepBriefFixture, headline: "" })).toBe(false);
    expect(isDeepBrief({ ...deepBriefFixture, figure: { from: ["Only one"], to: "One story" } })).toBe(false);
  });

  it("reads a start month the way the mock wrote it", () => {
    expect(monthYear("2026-02")).toBe("Feb 2026");
  });
});

describe("the pieces, from a Permutive read", () => {
  it("draws the person, the career, the company's own words, its moves and its category", () => {
    render(<DeepReadFindings person={deepReadFixture.person} company={deepReadFixture.company} />);
    expect(screen.getByText("CMO, Permutive")).toBeVisible();
    expect(screen.getByText("since Feb 2026")).toBeVisible();
    const career = within(screen.getByRole("list", { name: "Career" })).getAllByRole("listitem");
    expect(career.map((item) => item.textContent)).toEqual(["Collab", "Audigent", "Permutive"]);
    expect(career.at(-1)).toHaveAttribute("data-now", "true");
    expect(screen.getByText("Puts publishers in control of their revenue.")).toBeVisible();
    expect(screen.getByText("Halo agents live")).toBeVisible();
    expect(screen.getByText("Jul 2026")).toBeVisible();
    expect(screen.getByText("Agentic buying")).toBeVisible();
  });

  it("draws nothing for what the read did not find", () => {
    const { container } = render(
      <>
        <PersonBadge person={{ firstName: "Dave" }} company="Permutive" />
        <CareerLine career={["Permutive"]} />
        <MovesTiles moves={[]} />
        <CategoryTags tags={[]} />
      </>,
    );
    expect(container).toBeEmptyDOMElement();
  });

  it("quotes the company with its source", () => {
    render(<SaidLine quote={{ text: "Puts publishers in control of their revenue.", source: "permutive.com" }} />);
    expect(screen.getByText("permutive.com")).toBeVisible();
  });

  it("gives every choice its icon and, on a desktop, its key", () => {
    const pick = vi.fn();
    render(<IconChoices legend={BRIEF_CHOICE_LEGEND} showKeys choices={deepReadFixture.choices.map((choice) => ({ key: choice.id, label: choice.label, icon: choice.icon, pick }))} />);
    const buttons = screen.getAllByRole("button");
    expect(buttons).toHaveLength(3);
    buttons.forEach((button, index) => {
      expect(button.querySelector("svg")).not.toBeNull();
      expect(button).toHaveAttribute("aria-keyshortcuts", String(index + 1));
    });
    fireEvent.click(buttons[1]);
    expect(pick).toHaveBeenCalledTimes(1);
  });

  it("draws the call as a figure when it is a choice between named options, and as a line when not", () => {
    const { rerender } = render(<CallFigure figure={deepBriefFixture.figure} caption={deepBriefFixture.caption} />);
    expect(screen.getByRole("figure")).toHaveTextContent("CurationHaloIdentity");
    expect(screen.getByText("One story")).toBeVisible();
    expect(screen.getByText(deepBriefFixture.caption)).toBeVisible();
    rerender(<CallFigure figure={null} caption={deepBriefFixture.caption} />);
    expect(screen.queryByRole("figure")).toBeNull();
    expect(screen.getByText(deepBriefFixture.caption)).toBeVisible();
  });

  it("names the three tiles in the mock's words", () => {
    render(<BriefTiles brief={deepBriefFixture} />);
    for (const label of [TILE_CARRIES, TILE_KEEP, TILE_DAYS]) expect(screen.getByText(label)).toBeVisible();
    expect(screen.getByText(deepBriefFixture.days)).toBeVisible();
  });

  it("has one consented story line for every decision the site may show, and falls back to the first", () => {
    for (const id of DECISION_IDS) expect(SEEN_LINES[id]).toBeTruthy();
    const { container } = render(<SeenLine proofId="C-99" />);
    expect(container.querySelector("[data-proof]")).toHaveAttribute("data-proof", "C-15");
  });

  it("signs the brief from Krish, with his portrait", () => {
    render(<FromFounder />);
    expect(screen.getByText(FROM_FOUNDER)).toBeVisible();
  });

  it("puts the brief together in the mock's order", () => {
    const { container } = render(<DeepBriefBody brief={deepBriefFixture} />);
    expect([...container.querySelectorAll("[data-deep]")].map((element) => element.getAttribute("data-deep"))).toEqual(["figure", "tiles", "blind", "seen"]);
  });
});

describe("the brief with the deep read", () => {
  it("reads the person, writes the brief for the choice, and sends the read with the brief", async () => {
    mockFlow();
    render(<LeadBrief open onClose={() => undefined} route="gtm" />);
    const group = await reachRead();
    expect(screen.getByRole("heading", { name: "Dave, here's what I can see." })).toBeVisible();
    expect(screen.getByText("For Dave Rosner")).toBeVisible();
    expect(invoke.mock.calls.some(([name]) => name === "enrich-company")).toBe(false);
    fireEvent.click(within(group).getByRole("button", { name: /Three stories, and the board wants one/ }));
    expect(await screen.findByRole("heading", { name: deepBriefFixture.headline })).toBeVisible();
    const briefCall = invoke.mock.calls.find(([name, options]) => name === "brief-deep-read" && options.body.action === "brief");
    expect(briefCall?.[1].body).toEqual({ version: 1, action: "brief", readId: DEEP_READ_ID, choiceId: deepReadFixture.choices[1].id });
    expect(screen.getByText(FROM_FOUNDER)).toBeVisible();
    expect(screen.getByText(deepBriefFixture.blind)).toBeVisible();
    expect(screen.getByLabelText(NOTE_COMPACT_TITLE)).toBeVisible();
    expect(screen.getByText(new RegExp(DEEP_FINE))).toBeVisible();
    expect(screen.getByRole("link", { name: "Permutive, 26 Feb 2026" })).toHaveAttribute("href", deepReadFixture.sources[0].url);
    fireEvent.click(screen.getByRole("button", { name: new RegExp(BRIEF_SEND) }));
    await screen.findByRole("status");
    const sent = invoke.mock.calls.find(([name]) => name === "submit-mindmake-brief")?.[1].body;
    expect(sent.readId).toBe(DEEP_READ_ID);
    expect(sent.choices.tailored).toEqual({ id: deepReadFixture.choices[1].id, label: deepReadFixture.choices[1].label });
    expect(sent.company.domain).toBe("permutive.com");
  });

  it("falls back to the company read when the deep read fails, and sends no read id", async () => {
    mockFlow({ read: "fail" });
    render(<LeadBrief open onClose={() => undefined} route="gtm" />);
    await reachRead();
    expect(screen.getByRole("heading", { name: "Dave, here's what we can see about Permutive." })).toBeVisible();
    expect(screen.getByText("Your private brief")).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: /Customers can now do more without us/ }));
    expect(await screen.findByRole("heading", { name: "Your brief for Permutive." })).toBeVisible();
    expect(screen.queryByText(FROM_FOUNDER)).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: new RegExp(BRIEF_SEND) }));
    await screen.findByRole("status");
    expect(invoke.mock.calls.find(([name]) => name === "submit-mindmake-brief")?.[1].body).not.toHaveProperty("readId");
  });

  it("falls back to the lens brief when writing the brief fails", async () => {
    mockFlow({ brief: "fail" });
    render(<LeadBrief open onClose={() => undefined} route="gtm" />);
    const group = await reachRead();
    fireEvent.click(within(group).getByRole("button", { name: /Buyers still see a data tool/ }));
    expect(await screen.findByRole("heading", { name: "Your brief for Permutive." })).toBeVisible();
    expect(screen.queryByText(deepBriefFixture.blind)).toBeNull();
    expect(screen.queryByText(FROM_FOUNDER)).toBeNull();
    expect(screen.getByRole("button", { name: new RegExp(BRIEF_SEND) })).toBeVisible();
  });

  it("names nobody the read did not find", async () => {
    mockFlow({ read: "noperson" });
    render(<LeadBrief open onClose={() => undefined} route="gtm" />);
    await reachRead("hello@permutive.com");
    expect(screen.getByRole("heading", { name: "Here's what I can see." })).toBeVisible();
    expect(screen.getByText("Your private brief")).toBeVisible();
    expect(screen.queryByText(/CMO/)).toBeNull();
  });
});
