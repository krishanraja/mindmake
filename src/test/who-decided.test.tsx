import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { readFileSync } from "node:fs";
import { FACTS, LEVELS, STEPS, SUBTITLE, THESIS, readDecision } from "@/features/who-decided/audit";
import {
  ANSWERS_STAY, AUDIT_ARRIVAL, AUDIT_HANDOFF_ON, AUDIT_READ_LINE_ON, BRING_BUTTON, BRING_WITH, BRING_WITHOUT,
  DECISION_HINT, DECISION_QUESTION, auditHandoff, cleanDecision,
} from "@/features/who-decided/handoff";
import { buildMindmakeBriefRequestV2 } from "@/components/mindmake/leadDelivery";
import { BriefValidationError, arrivalLine, parseMindmakeBriefRequest, routeRead } from "../../supabase/functions/submit-mindmake-brief/core";
import WhoDecided from "@/pages/WhoDecided";
import { resetReadLine } from "@/lib/publicationGate";
import { PUBLICATION_JSON_URL } from "../../supabase/functions/_shared/publication";

/* The brief is mocked here: these tests read what the audit hands it. The
   brief's own behaviour is LeadBrief.test.tsx's. */
vi.mock("@/components/mindmake/LeadBrief", () => ({
  LeadBrief: (props: { open: boolean; route?: string; initialContext?: string; arrival?: unknown }) => props.open
    ? <div data-testid="lead-brief" data-route={props.route} data-context={props.initialContext ?? ""} data-arrival={JSON.stringify(props.arrival ?? null)} />
    : null,
}));

const source = (path: string) => readFileSync(path, "utf8");

const choices = [2, 1, 0, 2, 2, 1];
afterEach(cleanup);

function openAudit(handoff?: boolean) {
  Element.prototype.scrollIntoView = vi.fn();
  render(<MemoryRouter initialEntries={["/measure-your-ai-judgement"]}>{handoff === undefined ? <WhoDecided /> : <WhoDecided handoff={handoff} />}</MemoryRouter>);
  return within(screen.getByRole("article"));
}

function completeQuestions(audit: ReturnType<typeof openAudit>, positions = choices) {
  for (const [index, step] of STEPS.entries()) fireEvent.click(audit.getByRole("button", { name: step.options[positions[index]].text }));
}

describe("Measure your AI judgement evidence, never a score", () => {
  it("maps each step's four behaviours to the four evidence levels", () => {
    expect(STEPS.map(step => step.id)).toEqual(["decision", "evidence", "standard", "numbers", "handover", "pattern"]);
    for (const step of STEPS) {
      expect(step.options.map(option => option.level)).toEqual(["Aware", "Supported", "Independent", "Adapting"]);
      for (const option of step.options) {
        expect(option.text.length).toBeGreaterThan(20);
        expect(option.meaning.length).toBeGreaterThan(20);
      }
    }
  });

  it("chooses the lowest level, with ties in question order, for every combination", () => {
    for (let combination = 0; combination < 4096; combination++) {
      const positions = STEPS.map((_, index) => Math.floor(combination / 4 ** index) % 4);
      const answers = positions.map(index => LEVELS[index]);
      const read = readDecision(answers)!;
      expect(read.first.id).toBe(STEPS[positions.indexOf(Math.min(...positions))].id);
      expect(read.lines.map(line => line.level)).toEqual(answers);
      expect(Object.keys(read)).toEqual(["lines", "first"]);
      expect(JSON.stringify(read)).not.toMatch(/score|percentage|grade|badge/i);
      read.lines.forEach((line, index) => expect(line.meaning).toBe(STEPS[index].options[positions[index]].meaning));
    }
  });

  it("does not turn missing, extra or unknown answers into a read", () => {
    expect(readDecision([])).toBeNull();
    expect(readDecision([null, ...Array(5).fill("Independent")])).toBeNull();
    expect(readDecision(Array(6).fill("unknown"))).toBeNull();
    expect(readDecision(Array(7).fill("Aware"))).toBeNull();
    expect(readDecision(new Array(6))).toBeNull();
  });

  it("has no answer transport, persistence, tracking or form submission in the audit module", () => {
    for (const path of ["src/features/who-decided/audit.ts", "src/pages/WhoDecided.tsx", "src/features/who-decided/DecisionResults.tsx", "src/features/who-decided/CompoundingExample.tsx", "src/features/who-decided/handoff.ts"]) {
      expect(source(path)).not.toMatch(/\b(fetch|sendBeacon|XMLHttpRequest|WebSocket|localStorage|sessionStorage|indexedDB|supabase|track|gtag|plausible)\b|<form\b|document\.cookie/);
    }
    expect(source("scripts/lib/pages.mjs")).not.toContain("/measure-your-ai-judgement");
    expect(source("src/lib/publicLinks.ts")).not.toContain("/measure-your-ai-judgement");
    const head = source("index.html");
    // The audit loads as its own private document; a stale path here makes the page reload forever.
    expect(head).toContain("window.mmPrivateAuditDocument = /^\\/measure-your-ai-judgement\\/?$/.test(window.location.pathname)");
    expect(head).toContain("window.mmPrivateAuditDocument || window.mmGoogleTagLoaded");
    expect(head).toContain("window.mmPrivateAuditDocument || window.mmClarityLoaded");
    expect(head).toContain('!window.mmPrivateAuditDocument && !["localhost", "127.0.0.1"]');
  });

  it("shows one question at a time and grounds the first result in the reader’s choices", () => {
    const audit = openAudit();
    expect(audit.getByText(SUBTITLE)).toBeVisible();
    fireEvent.click(audit.getByRole("button", { name: /Begin/ }));
    for (const [index, step] of STEPS.entries()) {
      const question = audit.getByRole("heading", { level: 1 });
      expect(question).toHaveTextContent(step.question);
      expect(question).toHaveTextContent(`Question ${index + 1} of 6`);
      expect(audit.queryByText(step.prompt)).toBeNull();
      expect(within(audit.getByRole("group")).getAllByRole("button")).toHaveLength(4);
      if (index === 1) {
        fireEvent.click(audit.getByRole("button", { name: "Previous question" }));
        const previous = audit.getByRole("button", { name: STEPS[0].options[2].text });
        expect(previous).toHaveAttribute("aria-pressed", "true");
        fireEvent.click(previous);
      }
      fireEvent.click(audit.getByRole("button", { name: step.options[choices[index]].text }));
    }
    const standard = STEPS[2];
    expect(audit.getByRole("heading", { name: standard.nextTitle })).toHaveFocus();
    expect(audit.getByText(standard.options[0].meaning, { exact: true })).toBeVisible();
    expect(audit.getByText(standard.practice)).toBeVisible();
    fireEvent.click(audit.getByText("See my six answers"));
    expect(audit.getAllByRole("listitem")).toHaveLength(6);
    expect(audit.getByText(`“${standard.options[0].text}”`)).toBeVisible();
  });

  it("copies the reader’s rule and offers manual copying if the clipboard is unavailable", async () => {
    const clipboard = vi.fn().mockResolvedValue(undefined);
    const originalClipboard = Object.getOwnPropertyDescriptor(navigator, "clipboard");
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: clipboard } });
    try {
      const audit = openAudit();
      fireEvent.click(audit.getByRole("button", { name: /Begin/ }));
      completeQuestions(audit);
      fireEvent.click(audit.getByRole("button", { name: "Turn this into an AI brain rule" }));
      expect(audit.getByRole("heading", { name: "Give your AI a rule you own." })).toHaveFocus();
      expect(audit.getByText(STEPS[2].example)).toBeVisible();
      fireEvent.click(audit.getByRole("button", { name: "Copy my rule" }));
      expect(await audit.findByRole("button", { name: "Rule copied" })).toBeVisible();
      expect(clipboard).toHaveBeenCalledWith(STEPS[2].rule);
      clipboard.mockRejectedValueOnce(new Error("clipboard unavailable"));
      fireEvent.click(audit.getByRole("button", { name: "Rule copied" }));
      expect(await audit.findByText(/Use your device’s Copy command/)).toBeVisible();
      expect(window.getSelection()?.toString()).toBe(STEPS[2].rule);
    } finally {
      if (originalClipboard) Object.defineProperty(navigator, "clipboard", originalClipboard);
      else Reflect.deleteProperty(navigator, "clipboard");
    }
  });

  it("models adjustable growth separately from the audit, caps the catch rate and opens a fresh brief", () => {
    const audit = openAudit(false);
    fireEvent.click(audit.getByRole("button", { name: /Begin/ }));
    completeQuestions(audit);
    fireEvent.click(audit.getByRole("button", { name: "Turn this into an AI brain rule" }));
    fireEvent.click(audit.getByRole("button", { name: "See how the gains add up" }));
    expect(audit.getByRole("heading", { name: "What if each week built on the last?" })).toHaveFocus();
    expect(audit.getByLabelText("Assumed weekly gain")).toHaveValue("10");
    expect(audit.getByLabelText("Time improving the rule")).toHaveValue("13");
    expect(audit.getByText("Week 13 · 34.5%")).toBeVisible();
    expect(audit.getByText("3.45×", { exact: true })).toBeVisible();
    expect(audit.getByText("147 more")).toBeVisible();
    fireEvent.change(audit.getByLabelText("Time improving the rule"), { target: { value: "52" } });
    expect(audit.getByText("Week 52 · 100%")).toBeVisible();
    fireEvent.change(audit.getByLabelText("Assumed weekly gain"), { target: { value: "0" } });
    expect(audit.getByText("Week 52 · 10%")).toBeVisible();
    expect(audit.getByText("0 more")).toBeVisible();
    fireEvent.click(audit.getByRole("button", { name: "Back to your AI brain" }));
    fireEvent.click(audit.getByRole("button", { name: "See how the gains add up" }));
    expect(audit.getByLabelText("Assumed weekly gain")).toHaveValue("0");
    expect(audit.getByLabelText("Time improving the rule")).toHaveValue("52");
    fireEvent.click(audit.getByText("Research behind the audit"));
    for (const fact of FACTS) {
      expect(audit.getByText(fact.text)).toBeVisible();
      expect(audit.getByRole("link", { name: fact.attribution })).toHaveAttribute("href", fact.href);
    }
    expect(audit.getByText(THESIS)).toBeVisible();
    expect(audit.getByRole("link", { name: "Start your brief" })).toHaveAttribute("href", "/?start=1");
  });

  it("honours established habits and supports revising, cancelling and clearing", () => {
    const audit = openAudit();
    fireEvent.click(audit.getByRole("button", { name: /Begin/ }));
    completeQuestions(audit);
    fireEvent.click(audit.getByRole("button", { name: "Revisit my answers" }));
    expect(audit.getByRole("button", { name: STEPS[0].options[2].text })).toHaveAttribute("aria-pressed", "true");
    completeQuestions(audit, Array(6).fill(3));
    expect(audit.getByRole("heading", { name: "Take a good habit into your next decision." })).toBeVisible();
    expect(audit.getByText(STEPS[0].options[3].meaning)).toBeVisible();
    fireEvent.click(audit.getByRole("button", { name: "Clear my work" }));
    fireEvent.click(audit.getByRole("button", { name: "Keep working" }));
    expect(audit.getByRole("button", { name: "Turn this into an AI brain rule" })).toBeVisible();
    fireEvent.click(audit.getByRole("button", { name: "Clear my work" }));
    fireEvent.click(audit.getByRole("button", { name: "Yes, clear them" }));
    fireEvent.click(audit.getByRole("button", { name: /Begin/ }));
    expect(within(audit.getByRole("group")).getAllByRole("button").every(button => button.getAttribute("aria-pressed") === "false")).toBe(true);
    fireEvent(window, new Event("pagehide"));
    expect(audit.getByRole("button", { name: /Begin/ })).toBeVisible();
  });

  it("retains the three research findings verbatim", () => {
    expect(FACTS.map(fact => fact.text)).toEqual([
      "Across 106 experiments, people working with AI did better when they were already better than the AI at the task, and worse when they were not.",
      "Consultants given AI on a task beyond what it could do were 19 percentage points less likely to get it right.",
      "Knowledge workers who trusted AI more reported thinking less critically; those more confident in their own judgement thought more critically.",
    ]);
  });
});

/* M6 (plan approved by Krish, 8 December 2026): the audit asks which decision
   is being measured, and its close brings that decision to us, recorded on
   the brief as from=mm and src=audit. Behind AUDIT_HANDOFF_ON, on since Krish's
   yes of 30 December 2026. */
describe("bringing the measured decision to us (M6, behind its switch)", () => {
  function finish(audit: ReturnType<typeof openAudit>) {
    fireEvent.click(audit.getByRole("button", { name: /Begin/ }));
    completeQuestions(audit);
    fireEvent.click(audit.getByRole("button", { name: "Turn this into an AI brain rule" }));
    fireEvent.click(audit.getByRole("button", { name: "See how the gains add up" }));
  }

  it("is on, and with its switch off the page is still the locked audit", () => {
    expect(AUDIT_HANDOFF_ON).toBe(true);
    const audit = openAudit(false);
    expect(audit.queryByLabelText(DECISION_QUESTION)).toBeNull();
    finish(audit);
    expect(audit.getByRole("link", { name: "Start your brief" })).toHaveAttribute("href", "/?start=1");
    expect(audit.queryByRole("button", { name: BRING_BUTTON })).toBeNull();
  });

  it("goes to the brief, which ends on the note, or straight to the note, carrying the door and surface only", () => {
    expect(auditHandoff()).toEqual({ kind: "brief", arrival: { from: "mm", src: "audit" } });
    expect(auditHandoff("direct")).toEqual({ kind: "link", href: "/?talk=1&from=mm&src=audit" });
    expect(cleanDecision("  Whether to   renew the\nrights deal ")).toBe("Whether to renew the rights deal");
    expect(cleanDecision("   ")).toBeNull();
    expect(cleanDecision("x".repeat(400))).toHaveLength(160);
  });

  it("asks for the decision on the intro, keeps the questions bare, and brings it to the brief", async () => {
    const audit = openAudit(true);
    const field = audit.getByLabelText(DECISION_QUESTION);
    expect(audit.getByText(DECISION_HINT)).toBeVisible();
    fireEvent.change(field, { target: { value: "Whether to renew the rights deal" } });
    fireEvent.click(audit.getByRole("button", { name: /Begin/ }));
    /* Each question screen still shows only the question and its answers. */
    expect(audit.queryByText(/rights deal/)).toBeNull();
    expect(audit.queryByRole("textbox")).toBeNull();
    completeQuestions(audit);
    fireEvent.click(audit.getByRole("button", { name: "Turn this into an AI brain rule" }));
    fireEvent.click(audit.getByRole("button", { name: "See how the gains add up" }));
    expect(audit.getByText("“Whether to renew the rights deal”")).toBeVisible();
    expect(audit.getByText(`${BRING_WITH} ${ANSWERS_STAY}`)).toBeVisible();
    expect(audit.queryByRole("link", { name: "Start your brief" })).toBeNull();
    fireEvent.click(audit.getByRole("button", { name: BRING_BUTTON }));
    const brief = await screen.findByTestId("lead-brief");
    expect(brief).toHaveAttribute("data-route", "brain");
    expect(brief).toHaveAttribute("data-context", "Whether to renew the rights deal");
    expect(JSON.parse(brief.getAttribute("data-arrival")!)).toEqual({ from: "mm", src: "audit" });
  });

  it("claims nothing the brief does with the decision, which is shown beside it and never sent", () => {
    for (const line of [BRING_WITH, BRING_WITHOUT]) {
      expect(line).not.toMatch(/starts from it|built around|first rule|we will use|sent with/i);
    }
  });

  it("offers the same door when no decision was named, and forgets the decision with the answers", async () => {
    const audit = openAudit(true);
    finish(audit);
    expect(audit.getByText(`${BRING_WITHOUT} ${ANSWERS_STAY}`)).toBeVisible();
    fireEvent.click(audit.getByRole("button", { name: BRING_BUTTON }));
    expect(await screen.findByTestId("lead-brief")).toHaveAttribute("data-context", "");

    fireEvent(window, new Event("pagehide"));
    expect(screen.queryByTestId("lead-brief")).toBeNull();
    fireEvent.change(audit.getByLabelText(DECISION_QUESTION), { target: { value: "A pricing call" } });
    fireEvent(window, new Event("pagehide"));
    expect(audit.getByLabelText(DECISION_QUESTION)).toHaveValue("");
  });

  it("records from=mm and src=audit on the brief, and never the decision or the answers", () => {
    const request = buildMindmakeBriefRequestV2({
      domain: "example.com",
      capacityChoice: "Grow this business",
      email: "leader@example.com",
      pressure: "The real problem is still unclear",
      publicationRequested: false,
      requestId: "5d1c9a7e-2b4f-4e6a-8c3d-9e0f1a2b3c4d",
      route: "home",
      arrival: AUDIT_ARRIVAL,
    });
    expect(request.arrival).toEqual({ from: "mm", src: "audit" });
    const wire = JSON.stringify(request);
    for (const step of STEPS) for (const option of step.options) expect(wire).not.toContain(option.text);
    /* The brief's request has no field for free text from the page. */
    expect(source("src/components/mindmake/leadDelivery.ts")).not.toContain("initialContext");
    const parsed = parseMindmakeBriefRequest(request);
    if (parsed.action !== "request") throw new Error("Expected request action");
    expect(parsed.arrival).toEqual({ from: "mm", src: "audit" });
    expect(arrivalLine(parsed.arrival)).toBe("Another Mindmake page. Page: audit.");
    /* The audit opens the brief with the brain door; the team's read names the audit. */
    expect(routeRead("brain", parsed.arrival)).toMatch(/^They came from the free audit/);
    expect(routeRead("brain", undefined)).toMatch(/^They came through Build Your AI Brain/);
    for (const src of ["Whether to renew", "audit?x=1", "a", "AUDIT"]) {
      expect(() => parseMindmakeBriefRequest({ ...request, arrival: { from: "mm", src } })).toThrow(BriefValidationError);
    }
    const sql = source("supabase/migrations/20261208120000_mindmake_lead_inbound.sql");
    expect(sql).toContain("from_surface ~ '^[a-z][a-z0-9-]{1,31}$'");
    expect(sql).toContain("p_payload ->> 'from_surface'");
  });
});

/* M7: the Read line under the audit's close, "Make Your Mind Up: Brain Food,
   free", with from=mm and src=audit. Two conditions: its switch, off until
   Krish says yes to the locked audit's rendered change, and Brain Food
   really sending. */
describe("the audit's Read line", () => {
  const sending = () => resetReadLine({ sending: true, last_brain_food_sent: new Date(Date.now() - 864e5).toISOString() });
  function reachClose(readLine?: boolean) {
    Element.prototype.scrollIntoView = vi.fn();
    /* These hold the locked close, so the hand-off (on since 2026-12-30) is set off here. */
    render(<MemoryRouter initialEntries={["/measure-your-ai-judgement"]}>{readLine === undefined ? <WhoDecided handoff={false} /> : <WhoDecided handoff={false} readLine={readLine} />}</MemoryRouter>);
    const audit = within(screen.getByRole("article"));
    fireEvent.click(audit.getByRole("button", { name: /Begin/ }));
    completeQuestions(audit);
    fireEvent.click(audit.getByRole("button", { name: "Turn this into an AI brain rule" }));
    fireEvent.click(audit.getByRole("button", { name: "See how the gains add up" }));
    return audit;
  }

  it("is off by default, even while Brain Food is sending", () => {
    expect(AUDIT_READ_LINE_ON).toBe(false);
    sending();
    try {
      const audit = reachClose();
      expect(audit.queryByRole("link", { name: /Brain Food, free/ })).not.toBeInTheDocument();
      expect(audit.getByRole("link", { name: "Start your brief" })).toHaveAttribute("href", "/?start=1");
    } finally {
      resetReadLine();
    }
  });

  /* "Nothing you pick leaves this page": with the switch off, the audit must
     not ask makeyourmindup.ai anything, on load or at its close. The gate
     skips its runtime read in test mode, so this runs it as a built page
     would, with a fetch that records every call. */
  it("switched off, never asks makeyourmindup.ai, on load or at the close", async () => {
    const fetcher = vi.fn(async (_url: RequestInfo | URL, _init?: RequestInit) => new Response("{}", { status: 404 }));
    vi.stubEnv("MODE", "production");
    vi.stubGlobal("fetch", fetcher);
    try {
      resetReadLine();
      const asked = () => fetcher.mock.calls.filter(([url]) => String(url) === PUBLICATION_JSON_URL).length;
      reachClose();
      await Promise.resolve();
      expect(asked()).toBe(0);
      cleanup();
      /* The control: switched on, the same page does ask once it reaches the
         close, so the check above can fail. */
      resetReadLine();
      reachClose(true);
      await Promise.resolve();
      expect(asked()).toBe(1);
    } finally {
      vi.unstubAllEnvs();
      vi.unstubAllGlobals();
      resetReadLine();
    }
  });

  it("switched on, shows only while Brain Food is sending, under the one primary", () => {
    const closed = reachClose(true);
    expect(closed.queryByRole("link", { name: /Brain Food, free/ })).not.toBeInTheDocument();
    cleanup();
    sending();
    try {
      const audit = reachClose(true);
      const line = audit.getByRole("link", { name: /Make Your Mind Up: Brain Food, free/ });
      expect(line).toHaveAttribute("href", "https://makeyourmindup.ai/?subscribe&from=mm&src=audit");
      expect(line).not.toHaveAttribute("data-mm-primary");
      expect(audit.getAllByRole("link").filter(link => link.hasAttribute("data-mm-primary"))).toHaveLength(1);
    } finally {
      resetReadLine();
    }
  });
});
