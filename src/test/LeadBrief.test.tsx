import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { useState } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  BRIEF_BLOB_REVOKE_DELAY_MS,
  BRIEF_CHOICE_LEGEND,
  BRIEF_EMAIL_ACTION,
  BRIEF_EMAIL_LEDE,
  BRIEF_EMAIL_TITLE,
  BRIEF_RESEARCH_FAILED,
  BRIEF_RETRY,
  BRIEF_SEND,
  BRIEF_SEND_FAILED,
  BRIEF_SENT,
  BRIEF_SOMETHING_ELSE,
  COMPANY_READ_TIMEOUT_MS,
  LeadBrief,
  SWIPE_CLOSE_PX,
} from "@/components/mindmake/LeadBrief";
import { NOTE_STANDALONE_TITLE, NOTE_TITLE } from "@/components/mindmake/BriefNote";
import { dropVisitTag } from "@/lib/visitTag";
import { declineAnalytics } from "@/lib/consent";
import { FREE_EMAIL_PROBLEM } from "@/lib/workEmail";
import { DEEP_READ_TIMEOUT_MS } from "@/components/mindmake/deepRead/deepRead";
import { REPLY_PROMISE } from "@/lib/offer";

const { invoke } = vi.hoisted(() => ({ invoke: vi.fn() }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: { functions: { invoke } } }));

const dossier = {
  identity: { name: "Example Company" },
  understanding: { descriptor: "A useful business.", products: ["A clear offer"] },
  synthesis: "Example Company helps teams do useful work.",
};

const signed = (n: number) => n.toString(16).padStart(64, "0");
const tailored = [
  { id: signed(1), label: "Clients can now picture the result before they call us", lensId: "customers-can-do-more-without-us" },
  { id: signed(2), label: "Our fees still reflect drawing time that AI now takes", lensId: "price-still-reflects-old-work" },
  { id: signed(3), label: "We have more ideas for AI than people to choose", lensId: "team-has-too-many-possible-moves" },
];

const verificationResponse = (requestId: string) => ({ version: 2, success: true, status: "verification_required", requestId });

function mockFlow(read: unknown = dossier) {
  invoke.mockImplementation((name: string, options?: { body?: Record<string, unknown> }) => {
    if (name === "enrich-company") return Promise.resolve({ data: read, error: null });
    if (options?.body?.action === "request") return Promise.resolve({ data: verificationResponse(String(options.body.requestId)), error: null });
    return Promise.resolve({ data: null, error: new Error("unexpected-call") });
  });
}

const submitCalls = () => invoke.mock.calls.filter(([name]) => name === "submit-mindmake-brief").map(([, options]) => options.body);

async function reachRead(email = "ada.lovelace@example.com") {
  fireEvent.change(screen.getByLabelText("Work email"), { target: { value: email } });
  fireEvent.click(screen.getByRole("button", { name: new RegExp(BRIEF_EMAIL_ACTION) }));
  return screen.findByRole("group", { name: BRIEF_CHOICE_LEGEND });
}

async function reachBrief(choice = "Customers can now do more without us") {
  await reachRead();
  fireEvent.click(screen.getByRole("button", { name: new RegExp(choice) }));
  return screen.findByRole("heading", { name: "Your brief for Example Company." });
}

const setPhone = (phone: boolean) => {
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: phone && query.includes("max-width"),
    media: query,
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
  }));
};

beforeEach(() => {
  invoke.mockReset();
  window.sessionStorage.clear();
  window.localStorage.setItem("mindmake_consent", "accepted");
});

afterEach(() => {
  cleanup();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.useRealTimers();
  window.localStorage.clear();
});

describe("screen one: the work email, and nothing else", () => {
  it("asks one question in the approved words, with the keyboard a phone needs", () => {
    render(<LeadBrief open onClose={() => undefined} route="gtm" />);
    const dialog = screen.getByRole("dialog", { name: BRIEF_EMAIL_TITLE });
    expect(within(dialog).getByText(BRIEF_EMAIL_LEDE)).toBeVisible();
    expect(within(dialog).getByText(/Nothing reaches our team until you choose to send it\./)).toBeVisible();
    expect(within(dialog).getByRole("link", { name: "How we handle information" })).toHaveAttribute("href", "/privacy");
    const field = within(dialog).getByLabelText("Work email");
    expect(field).toHaveAttribute("type", "email");
    expect(field).toHaveAttribute("inputmode", "email");
    expect(field).toHaveAttribute("autocomplete", "work email");
    expect(field).toHaveAttribute("enterkeyhint", "go");
    expect(field).toHaveAttribute("autocapitalize", "none");
    expect(dialog.querySelectorAll("input, textarea, select")).toHaveLength(1);
    expect(within(dialog).getAllByRole("listitem").map((item) => item.textContent)).toEqual(["You", "Your company", "Your brief"]);
  });

  it("names a wrong address on the field and reads nothing", async () => {
    render(<LeadBrief open onClose={() => undefined} route="gtm" />);
    fireEvent.change(screen.getByLabelText("Work email"), { target: { value: "not an email" } });
    fireEvent.click(screen.getByRole("button", { name: new RegExp(BRIEF_EMAIL_ACTION) }));
    const error = await screen.findByRole("alert");
    expect(screen.getByLabelText("Work email")).toHaveAttribute("aria-describedby", error.id);
    expect(invoke).not.toHaveBeenCalled();
  });

  it("offers a person, beside the form and not inside it, for a personal address", async () => {
    render(<LeadBrief open onClose={() => undefined} route="gtm" />);
    fireEvent.change(screen.getByLabelText("Work email"), { target: { value: "ada@gmail.com" } });
    fireEvent.click(screen.getByRole("button", { name: new RegExp(BRIEF_EMAIL_ACTION) }));
    expect(await screen.findByText(FREE_EMAIL_PROBLEM)).toBeVisible();
    const trigger = document.querySelector(".mm-handoff-trigger")!;
    expect(trigger.closest("form")).toBeNull();
  });

  it("asks about analytics on the first screen only when no choice is stored", () => {
    window.localStorage.clear();
    render(<LeadBrief open onClose={() => undefined} route="gtm" />);
    expect(screen.getByText(/Can we use analytics cookies/)).toBeVisible();
  });
});

describe("screen two: the read fills in, then one tap", () => {
  it("greets by the name in the address, shows the read arriving, then the choices", async () => {
    let finish: (value: unknown) => void = () => undefined;
    invoke.mockImplementation((name: string) => name === "enrich-company"
      ? new Promise((resolve) => { finish = resolve; })
      : Promise.resolve({ data: null, error: null }));
    render(<LeadBrief open onClose={() => undefined} route="gtm" />);
    fireEvent.change(screen.getByLabelText("Work email"), { target: { value: "ada.lovelace@example.com" } });
    fireEvent.click(screen.getByRole("button", { name: new RegExp(BRIEF_EMAIL_ACTION) }));
    const heading = await screen.findByRole("heading", { name: /^Ada, here's what we can see about/ });
    expect(heading.closest("section")).toHaveAttribute("aria-busy", "true");
    expect(document.querySelectorAll(".mm-brief-shimmer")).toHaveLength(2);
    expect(screen.queryByRole("group", { name: BRIEF_CHOICE_LEGEND })).toBeNull();
    await act(async () => finish({ data: dossier, error: null }));
    expect(await screen.findByRole("heading", { name: "Ada, here's what we can see about Example Company." })).toBeVisible();
    expect(screen.getByText("Example Company helps teams do useful work.")).toBeVisible();
    expect(screen.getByRole("group", { name: BRIEF_CHOICE_LEGEND })).toBeVisible();
    expect(invoke).toHaveBeenCalledWith("enrich-company", expect.objectContaining({ body: { domain: "example.com", depth: "full" } }));
  });

  it("says nothing about a name the address does not hold", async () => {
    mockFlow();
    render(<LeadBrief open onClose={() => undefined} route="gtm" />);
    await reachRead("info@example.com");
    expect(screen.getByRole("heading", { name: "Here's what we can see about Example Company." })).toBeVisible();
  });

  it("offers up to three signed choices written for the company, and the door's list behind Something else", async () => {
    mockFlow({ ...dossier, choices: [...tailored, { id: "bad", label: "Unsigned choice that must not show", lensId: "x" }] });
    render(<LeadBrief open onClose={() => undefined} route="gtm" />);
    const group = await reachRead();
    const buttons = within(group).getAllByRole("button").filter((button) => !button.classList.contains("mm-text-button"));
    expect(buttons.map((button) => button.textContent?.replace(/\d$/, ""))).toEqual(tailored.map((item) => item.label));
    fireEvent.click(within(group).getByRole("button", { name: BRIEF_SOMETHING_ELSE }));
    expect(within(group).getByRole("button", { name: /Customers can now do more without us/ })).toBeVisible();
  });

  it("picks with 1 to 3 on a keyboard, and moves straight to the brief", async () => {
    setPhone(false);
    mockFlow({ ...dossier, choices: tailored });
    render(<LeadBrief open onClose={() => undefined} route="gtm" />);
    await reachRead();
    expect(document.querySelectorAll(".dr-choices kbd")).toHaveLength(3);
    fireEvent.keyDown(document, { key: "2" });
    expect(await screen.findByRole("heading", { name: "Your brief for Example Company." })).toBeVisible();
    expect(screen.getAllByText(new RegExp(tailored[1].label)).length).toBeGreaterThan(0);
  });

  it("is honest when the read fails, keeps the visitor moving and can ask again", async () => {
    invoke.mockResolvedValue({ data: null, error: new Error("down") });
    render(<LeadBrief open onClose={() => undefined} route="gtm" />);
    await reachRead();
    expect(screen.getByText(BRIEF_RESEARCH_FAILED)).toBeVisible();
    expect(screen.getByRole("heading", { name: "Ada, here's what we can see about Example." })).toBeVisible();
    mockFlow();
    fireEvent.click(screen.getByRole("button", { name: BRIEF_RETRY }));
    expect(await screen.findByText("Example Company helps teams do useful work.")).toBeVisible();
  });

  it("stops waiting on a slow read after the timeout", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    invoke.mockImplementation(() => new Promise(() => undefined));
    render(<LeadBrief open onClose={() => undefined} route="gtm" />);
    fireEvent.change(screen.getByLabelText("Work email"), { target: { value: "ada@example.com" } });
    fireEvent.click(screen.getByRole("button", { name: new RegExp(BRIEF_EMAIL_ACTION) }));
    /* The deep read gives up first, then the company read it falls back to. */
    await act(async () => { await vi.advanceTimersByTimeAsync(DEEP_READ_TIMEOUT_MS + 50); });
    await act(async () => { await vi.advanceTimersByTimeAsync(COMPANY_READ_TIMEOUT_MS + 50); });
    expect(screen.getByText(BRIEF_RESEARCH_FAILED)).toBeVisible();
    expect(screen.getByRole("group", { name: BRIEF_CHOICE_LEGEND })).toBeVisible();
  });

  it("repairs a comma-separated read and drops sentences that ask the visitor anything", async () => {
    mockFlow({ ...dossier, synthesis: "You're, the, BBC, a, public, broadcaster, reaching, people, across, TV, radio, and, digital, platforms., Tell, me, if, this, is, wrong." });
    render(<LeadBrief open onClose={() => undefined} route="gtm" />);
    await reachRead("ada@bbc.com");
    expect(screen.getByText("You're the BBC a public broadcaster reaching people across TV radio and digital platforms.")).toBeInTheDocument();
    expect(screen.queryByText(/Tell me/)).not.toBeInTheDocument();
  });
});

describe("screen three: the brief, at once", () => {
  it("shows the brief and the note with no send step when sending is off", async () => {
    vi.stubEnv("VITE_MINDMAKE_BRIEF_HANDOFF_ENABLED", "false");
    mockFlow();
    render(<LeadBrief open onClose={() => undefined} route="gtm" />);
    const heading = await reachBrief();
    const section = heading.closest("section")!;
    expect(within(section).queryByRole("button", { name: new RegExp(BRIEF_SEND) })).toBeNull();
    expect(within(section).getByRole("button", { name: /Download/ })).toBeVisible();
    expect(within(section).getByText(NOTE_TITLE)).toBeVisible();
    expect(within(section).getAllByText(REPLY_PROMISE).length).toBeGreaterThan(0);
    expect(submitCalls()).toHaveLength(0);
  });

  it("sends the exact version 2 request once, and never asks for a code", async () => {
    vi.stubEnv("VITE_MINDMAKE_BRIEF_HANDOFF_ENABLED", "true");
    mockFlow();
    const confirmed = vi.fn();
    render(<LeadBrief open onClose={() => undefined} route="gtm" onConfirmed={confirmed} />);
    await reachBrief();
    fireEvent.click(screen.getByRole("button", { name: new RegExp(BRIEF_SEND) }));
    expect(await screen.findByText(BRIEF_SENT)).toBeVisible();
    const [request] = submitCalls();
    expect(request).toEqual({
      version: 2,
      action: "request",
      requestId: expect.any(String),
      contact: { email: "ada.lovelace@example.com" },
      company: { domain: "example.com" },
      choices: { pressureId: "customers-can-do-more-without-us", returnedTimeId: "make-room-for-important-decisions", entryRoute: "gtm" },
      consent: { publicationRequested: false, wordingVersion: "mindmake-publication-consent-v1" },
      website: "",
    });
    expect(submitCalls().some((body) => body.action === "confirm")).toBe(false);
    expect(screen.queryByLabelText(/code/i)).toBeNull();
    expect(confirmed).toHaveBeenCalledTimes(1);
  });

  it("carries a signed choice and a held placement with the request", async () => {
    vi.stubEnv("VITE_MINDMAKE_BRIEF_HANDOFF_ENABLED", "true");
    window.mmVisitTag = { campaign_source: "growth-podcast", campaign_medium: "referral" };
    window.localStorage.setItem("mindmake_consent", "analytics");
    mockFlow({ ...dossier, choices: tailored });
    render(<LeadBrief open onClose={() => undefined} route="gtm" arrival={{ from: "ctrl", ref: "dec_abcd", src: "call" }} />);
    await reachRead();
    fireEvent.click(screen.getByRole("button", { name: new RegExp(tailored[0].label) }));
    fireEvent.click(await screen.findByRole("button", { name: new RegExp(BRIEF_SEND) }));
    await screen.findByText(BRIEF_SENT);
    const [request] = submitCalls();
    expect(request.choices.tailored).toEqual({ id: tailored[0].id, label: tailored[0].label });
    expect(request.placement).toEqual({ source: "growth-podcast", medium: "referral" });
    expect(request.arrival).toEqual({ from: "ctrl", ref: "dec_abcd", src: "call" });
    delete window.mmVisitTag;
  });

  it("drops referral attribution if the visitor declines before sending the brain brief", async () => {
    vi.stubEnv("VITE_MINDMAKE_BRIEF_HANDOFF_ENABLED", "true");
    mockFlow();
    window.mmVisitTag = { campaign_source: "growth-podcast", campaign_medium: "referral" };
    render(<LeadBrief open onClose={() => undefined} route="brain" />);
    await reachBrief("Too much important context lives in my head");
    dropVisitTag();
    fireEvent.click(screen.getByRole("button", { name: new RegExp(BRIEF_SEND) }));
    await screen.findByText(BRIEF_SENT);
    expect(submitCalls()).toHaveLength(1);
    expect(submitCalls()[0].placement).toBeUndefined();
    delete window.mmVisitTag;
  });

  it("is honest when sending fails, and offers a person", async () => {
    vi.stubEnv("VITE_MINDMAKE_BRIEF_HANDOFF_ENABLED", "true");
    invoke.mockImplementation((name: string) => name === "enrich-company"
      ? Promise.resolve({ data: dossier, error: null })
      : Promise.resolve({ data: null, error: new Error("down") }));
    render(<LeadBrief open onClose={() => undefined} route="gtm" />);
    await reachBrief();
    fireEvent.click(screen.getByRole("button", { name: new RegExp(BRIEF_SEND) }));
    expect(await screen.findByText(BRIEF_SEND_FAILED)).toBeVisible();
    expect(document.querySelector(".mm-handoff-trigger")).not.toBeNull();
    expect(screen.getByRole("button", { name: new RegExp(BRIEF_SEND) })).toBeEnabled();
  });

  it("downloads on a desktop, and waits before revoking the file", async () => {
    setPhone(false);
    mockFlow();
    const create = vi.fn(() => "blob:brief");
    const revoke = vi.fn();
    vi.stubGlobal("URL", Object.assign(URL, { createObjectURL: create, revokeObjectURL: revoke }));
    render(<LeadBrief open onClose={() => undefined} route="gtm" />);
    await reachBrief();
    vi.useFakeTimers({ shouldAdvanceTime: true });
    fireEvent.click(screen.getByRole("button", { name: /Download/ }));
    await waitFor(() => expect(create).toHaveBeenCalledTimes(1));
    expect(revoke).not.toHaveBeenCalled();
    await act(async () => { await vi.advanceTimersByTimeAsync(BRIEF_BLOB_REVOKE_DELAY_MS); });
    expect(revoke).toHaveBeenCalledWith("blob:brief");
  });

  it("uses the phone's own share sheet when it can share a file, and downloads when it cannot", async () => {
    setPhone(true);
    mockFlow();
    const share = vi.fn(() => Promise.resolve());
    const canShare = vi.fn(() => true);
    Object.assign(navigator, { share, canShare });
    const create = vi.fn(() => "blob:brief");
    vi.stubGlobal("URL", Object.assign(URL, { createObjectURL: create, revokeObjectURL: vi.fn() }));
    render(<LeadBrief open onClose={() => undefined} route="gtm" />);
    await reachBrief();
    fireEvent.click(screen.getByRole("button", { name: /Save/ }));
    await waitFor(() => expect(share).toHaveBeenCalledTimes(1));
    const [data] = share.mock.calls[0] as unknown as [{ files: File[] }];
    expect(data.files[0].name).toBe("mindmake-example-com-private-brief.html");
    expect(create).not.toHaveBeenCalled();
    canShare.mockReturnValue(false);
    fireEvent.click(screen.getByRole("button", { name: /Save/ }));
    await waitFor(() => expect(create).toHaveBeenCalledTimes(1));
    Object.assign(navigator, { share: undefined, canShare: undefined });
  });
});

describe("the sheet", () => {
  it("closes on Escape and opens fresh at the first screen", async () => {
    mockFlow();
    function Harness() {
      const [open, setOpen] = useState(true);
      return <><button type="button" onClick={() => setOpen(true)}>Open brief</button><LeadBrief open={open} onClose={() => setOpen(false)} route="gtm" /></>;
    }
    render(<Harness />);
    await reachRead();
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Open brief" }));
    expect(screen.getByRole("dialog", { name: BRIEF_EMAIL_TITLE })).toBeVisible();
    expect(screen.getByLabelText("Work email")).toHaveValue("");
  });

  it("closes on a phone when the top bar is dragged down far enough, and not for a short drag", () => {
    setPhone(true);
    const close = vi.fn();
    render(<LeadBrief open onClose={close} route="gtm" />);
    const top = document.querySelector(".mm-brief-top")!;
    fireEvent.touchStart(top, { touches: [{ clientY: 10 }] });
    fireEvent.touchEnd(top, { changedTouches: [{ clientY: 10 + SWIPE_CLOSE_PX / 2 }] });
    expect(close).not.toHaveBeenCalled();
    fireEvent.touchStart(top, { touches: [{ clientY: 10 }] });
    fireEvent.touchEnd(top, { changedTouches: [{ clientY: 10 + SWIPE_CLOSE_PX + 1 }] });
    expect(close).toHaveBeenCalledTimes(1);
  });

  it("resumes an interrupted draft for the same journey", async () => {
    mockFlow();
    const first = render(<LeadBrief open onClose={() => undefined} route="gtm" journeyKey="resume" />);
    await reachRead();
    first.unmount();
    render(<LeadBrief open onClose={() => undefined} route="gtm" journeyKey="resume" />);
    expect(await screen.findByRole("group", { name: BRIEF_CHOICE_LEGEND })).toBeVisible();
  });

  it("opens straight at the note on its own when asked to", () => {
    render(<LeadBrief open onClose={() => undefined} mode="talk" />);
    expect(screen.getByRole("dialog", { name: NOTE_STANDALONE_TITLE })).toBeVisible();
    expect(screen.getByLabelText("Company")).toBeVisible();
    expect(screen.queryByRole("list", { name: "Your progress" })).toBeNull();
  });
});

describe("analytics", () => {
  afterEach(() => {
    delete window.gtag;
    delete window.mmGoogleTagLoaded;
  });

  it("sends the opening, each screen and the send once, with nothing typed", async () => {
    vi.stubEnv("VITE_MINDMAKE_BRIEF_HANDOFF_ENABLED", "true");
    mockFlow();
    const gtag = vi.fn();
    window.gtag = gtag;
    window.mmGoogleTagLoaded = true;
    render(<LeadBrief open onClose={() => undefined} route="gtm" />);
    await reachBrief();
    fireEvent.click(screen.getByRole("button", { name: new RegExp(BRIEF_SEND) }));
    await screen.findByText(BRIEF_SENT);
    const sent = gtag.mock.calls.map(([command, name, params]) => ({ command, name, params }));
    expect(sent.filter(({ name }) => name === "brief_open")).toHaveLength(1);
    expect(sent.filter(({ name }) => name === "brief_submit")).toHaveLength(1);
    const steps = sent.filter(({ name }) => name === "brief_step").map(({ params }) => params.brief_step);
    expect(steps).toEqual(["email", "read", "brief"]);
    expect(JSON.stringify(sent)).not.toMatch(/ada|lovelace|example|customers/i);
  });
});

describe("the stylesheet", () => {
  it("styles every part of itself the component renders", () => {
    const source = readFileSync(resolve("src/components/mindmake/LeadBrief.tsx"), "utf8")
      + readFileSync(resolve("src/components/mindmake/BriefNote.tsx"), "utf8");
    const css = readFileSync(resolve("src/styles/mindmake-brief.css"), "utf8") + readFileSync(resolve("src/styles/mindmake.css"), "utf8");
    const parts = new Set([...source.matchAll(/className=(?:"|\{`)([^"`]+)/g)].flatMap(([, names]) => names.split(/\s+/)).filter((name) => name.startsWith("mm-") && !name.includes("$")));
    for (const part of parts) expect(css, part).toContain(`.${part}`);
  });

  it("keeps the shimmer still under reduced motion", () => {
    const css = readFileSync(resolve("src/styles/mindmake-brief.css"), "utf8");
    expect(css).toMatch(/prefers-reduced-motion: reduce\) \{ \.mm-brief-shimmer \{ animation: none; \} \}/);
  });
});

describe("interrupted submission", () => {
  it("reuses the stored key after a lost response, without tracking or duplicate sends", async () => {
    vi.stubEnv("VITE_MINDMAKE_BRIEF_HANDOFF_ENABLED", "true");
    localStorage.removeItem("mindmake_consent");
    window.mmVisitTag = { campaign_source: "growth-podcast", campaign_medium: "referral" };
    const rows = new Set<string>();
    invoke.mockImplementation(async (name, { body }) => {
      if (name === "enrich-company") return { data: dossier };
      if (name !== "submit-mindmake-brief") throw new Error("unavailable");
      if (!rows.has(body.requestId)) {
        rows.add(body.requestId);
        throw new Error("lost response");
      }
      return { data: verificationResponse(body.requestId) };
    });
    const mount = () => render(<LeadBrief open journeyKey="retry" onClose={() => undefined} route="gtm" arrival={{ from: "ask", ref: "test" }} />);
    const first = mount();
    await reachBrief();
    const send = screen.getByRole("button", { name: BRIEF_SEND });
    send.focus();
    fireEvent.click(send);
    fireEvent.click(send);
    await screen.findByText(BRIEF_SEND_FAILED);
    expect(send).toHaveAccessibleDescription(BRIEF_SEND_FAILED);
    expect(submitCalls()).toHaveLength(1);
    expect(sessionStorage.getItem("mindmake-brief-draft:retry")).not.toContain("growth-podcast");
    first.unmount();
    mount();
    fireEvent.click(await screen.findByRole("button", { name: BRIEF_SEND }));
    await screen.findByText(BRIEF_SENT);
    expect(rows.size).toBe(1);
    expect(submitCalls()).toHaveLength(2);
    expect(submitCalls()[1]).toEqual(submitCalls()[0]);
    expect(submitCalls()[0].placement).toBeUndefined();
    expect(submitCalls()[0].arrival).toBeUndefined();
    expect(sessionStorage.getItem("mindmake-brief-draft:retry")).toBeNull();
    delete window.mmVisitTag;
  });

  it("survives unavailable storage and rejects an unrelated acknowledgement", async () => {
    vi.stubEnv("VITE_MINDMAKE_BRIEF_HANDOFF_ENABLED", "true");
    vi.stubGlobal("sessionStorage", { getItem() { throw new Error("blocked"); } });
    mockFlow();
    render(<LeadBrief open journeyKey="private" onClose={() => undefined} route="gtm" />);
    await reachBrief();
    invoke.mockResolvedValueOnce({ data: verificationResponse("different") });
    fireEvent.click(screen.getByRole("button", { name: BRIEF_SEND }));
    expect(await screen.findByText(BRIEF_SEND_FAILED)).toBeVisible();
    expect(screen.queryByText(BRIEF_SENT)).toBeNull();
  });
});

it("recognises work in progress and an email confirmed in another tab on retry", async () => {
  vi.stubEnv("VITE_MINDMAKE_BRIEF_HANDOFF_ENABLED", "true");
  mockFlow();
  render(<LeadBrief open onClose={() => undefined} route="gtm" />);
  await reachBrief();
  const send = screen.getByRole("button", { name: BRIEF_SEND });
  invoke.mockResolvedValueOnce({ error: { context: Response.json({ error: "request_in_progress" }, { status: 409 }) } });
  fireEvent.click(send);
  expect(await screen.findByText("Finishing your brief")).toBeVisible();
  const confirmed = { version: 2, success: true, status: "confirmed", leadId: "synthetic",
    operatorDelivery: "queued", publicationInterestRecorded: false };
  invoke.mockResolvedValueOnce({ data: { ...confirmed, visitorDelivery: "failed" } });
  fireEvent.click(send);
  await screen.findByText(BRIEF_SEND_FAILED);
  invoke.mockResolvedValueOnce({ data: { ...confirmed, visitorDelivery: "queued" } });
  fireEvent.click(send);
  expect(await screen.findByText("Done. Your brief is on its way to your inbox.")).toBeVisible();
  expect(new Set(submitCalls().map(body => body.requestId)).size).toBe(1);
});

it("rechecks permission before replaying an initially attributed brief", async () => {
  vi.stubEnv("VITE_MINDMAKE_BRIEF_HANDOFF_ENABLED", "true");
  localStorage.setItem("mindmake_consent", "analytics");
  window.mmVisitTag = { campaign_source: "growth-podcast", campaign_medium: "referral" };
  try {
    mockFlow();
    render(<LeadBrief open onClose={() => undefined} route="gtm" arrival={{ from: "ask", ref: "test" }} />);
    await reachBrief();
    const send = screen.getByRole("button", { name: BRIEF_SEND });
    invoke.mockResolvedValueOnce({ error: new Error("acknowledgement lost") });
    fireEvent.click(send);
    await screen.findByText(BRIEF_SEND_FAILED);
    // A different tab withdraws permission. This page still has the tag in memory.
    localStorage.setItem("mindmake_consent", "essential");
    fireEvent.click(send);
    await screen.findByText(BRIEF_SENT);
    const [first, retry] = submitCalls();
    expect(first.placement.source).toBe("growth-podcast");
    expect(first.arrival.ref).toBe("test");
    expect(retry).toEqual({ ...first, placement: undefined, arrival: undefined });
    expect(retry).not.toHaveProperty("placement");
    expect(retry).not.toHaveProperty("arrival");
  } finally {
    delete window.mmVisitTag;
  }
});

it("honours a decline when storage still reads an older opt-in but writes fail", async () => {
  vi.stubEnv("VITE_MINDMAKE_BRIEF_HANDOFF_ENABLED", "true");
  localStorage.setItem("mindmake_consent", "analytics");
  mockFlow();
  render(<LeadBrief open onClose={() => undefined} route="gtm" arrival={{ from: "ask", ref: "test" }} />);
  await reachBrief();
  const write = vi.spyOn(localStorage, "setItem").mockImplementation(() => {
    throw new DOMException("Storage full", "QuotaExceededError");
  });
  try {
    act(() => declineAnalytics());
    expect(localStorage.getItem("mindmake_consent")).toBe("analytics");
    fireEvent.click(screen.getByRole("button", { name: BRIEF_SEND }));
    await screen.findByText(BRIEF_SENT);
    expect(submitCalls()).toHaveLength(1);
    expect(submitCalls()[0]).not.toHaveProperty("arrival");
    expect(submitCalls()[0]).not.toHaveProperty("placement");
  } finally {
    write.mockRestore();
    act(() => declineAnalytics());
  }
});

it.each(["live", "restored"])("keeps the brief usable with malformed %s company lists", async (source) => {
  const partial = {
    ...dossier,
    understanding: { products: "not a list" },
    choices: { unavailable: true },
    currency: [null, { text: 42 }],
  };
  mockFlow(source === "live" ? partial : dossier);
  const view = () => render(<LeadBrief open onClose={() => undefined} route="gtm" journeyKey="partial" />);
  const first = view();
  await reachRead();
  if (source === "restored") {
    first.unmount();
    const key = "mindmake-brief-draft:partial";
    const draft = JSON.parse(sessionStorage.getItem(key)!);
    sessionStorage.setItem(key, JSON.stringify({ ...draft, dossier: partial }));
    view();
    await screen.findByRole("group", { name: BRIEF_CHOICE_LEGEND });
  }
  fireEvent.click(screen.getByRole("button", { name: /Customers can now do more without us/ }));
  expect(await screen.findByRole("heading", { name: "Your brief for Example Company." })).toBeVisible();
  expect(submitCalls()).toHaveLength(0);
});
