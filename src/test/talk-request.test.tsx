import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { buildMindmakeBriefRequestV2 } from "@/components/mindmake/leadDelivery";
import { TalkDirect } from "@/components/mindmake/HumanHandoff";
import { HANDOFF_REASONS, TALK_DIRECT_ACTION, TALK_DIRECT_REASON, TALK_WHEN } from "@/content/handoff";
import { CALL_RECORD_ACTION } from "@/data/callRecordSample";
import { getUseCase, situationOf } from "@/data/useCases";
import { briefArrivalOf, parseTalkArrival, type LeadArrival } from "@/lib/arrival";
import {
  CLIENT_KEEPS,
  CLIENT_KEEPS_TITLE,
  DOOR_NAME,
  FEE_LINE,
  FIRST_STEP_LINE,
  PAYER_LEAD,
  RULINGS,
  SPRINT_LINE,
  TALK_CALL_RETENTION_DAYS,
  TALK_PATH,
  TALK_PRIMARY_MODE,
} from "@/lib/offer";
import { START_LABEL } from "@/lib/publicLinks";
import TalkPage from "@/pages/Talk";
import { TALK_CALL_MAX, TALK_COMPANY_MAX, callsHeading, talkDirectPrivacy, talkRequestBody, talkRows } from "@/lib/talk";
import { staticPages } from "../../scripts/lib/pages.mjs";
import {
  HANDOFF_REASONS as SERVER_REASONS,
  InvalidRequestError,
  TALK_CALL_MAX as SERVER_CALL_MAX,
  TALK_COMPANY_MAX as SERVER_COMPANY_MAX,
  TALK_DIRECT_ON,
  TALK_REASON,
  TALK_WHEN_IDS,
  parseHandoff,
  renderHandoffNotice,
  talkRefOf as personalTalkRefOf,
} from "../../supabase/functions/mindmake-personal-read/core";
import { parseMindmakeBriefRequest, talkRefOf as briefTalkRefOf } from "../../supabase/functions/submit-mindmake-brief/core";

/**
 * M3: the Talk page (/talk), the AI Chief of Staff door.
 *
 * What is worth holding: the door a visit came through reaches Krish's
 * reply in both modes (the brief until the conversion path is ruled, the
 * direct form after it), the direct form is off until that ruling and the
 * call's retention exist, every word on the page is ruled, the canon's own
 * or a published record, and the page stays unlisted.
 */

const ROOT = resolve(__dirname, "../..");
const read = (path: string) => readFileSync(resolve(ROOT, path), "utf8");
const flat = (text: string) => text.replace(/\s+/g, " ");

const TALK_URL = "/talk?from=ctrl&src=call&decision=dec_abcd&a=ask_x1y2";

/* The brief is mocked to the props the page hands it, so the test reads the
   door it would send without walking eight steps of the real dialog. */
const briefProps: Array<{ open: boolean; arrival?: LeadArrival | null }> = [];
vi.mock("@/components/mindmake/LeadBrief", () => ({
  LeadBrief: (props: { open: boolean; arrival?: LeadArrival | null }) => {
    briefProps.push(props);
    return props.open ? <div role="dialog" aria-label="brief" /> : null;
  },
}));

afterEach(() => {
  cleanup();
  briefProps.length = 0;
  vi.unstubAllGlobals();
  delete (window as { plausible?: unknown }).plausible;
});

const leaderBase = {
  domain: "example.com",
  capacityChoice: "Grow this business" as const,
  email: "ana.rossi@example.com",
  pressure: "The real problem is still unclear" as const,
  publicationRequested: false,
  requestId: "f7f8ce98-76a3-49a4-bf73-f96735d60589",
  route: "home" as const,
  leader: { firstName: "Ana", lastName: "Rossi", division: "operations" as const },
};

describe("the door a Talk visit came through", () => {
  it("reads the door, its surface and both refs from the address", () => {
    expect(parseTalkArrival(TALK_URL.split("?")[1])).toEqual({
      from: "ctrl", src: "call", decisionRef: "dec_abcd", askRef: "ask_x1y2",
    });
  });

  it("drops anything of the wrong shape, and everything without a known door", () => {
    /* The shared ref pattern is 4 to 64 opaque characters, so a 3-character
       ref such as "abc" is dropped rather than stored. */
    expect(parseTalkArrival("from=ctrl&decision=abc&a=x1")).toEqual({ from: "ctrl" });
    expect(parseTalkArrival("from=ctrl&decision=Ana%20Rossi&src=Some%20Page")).toEqual({ from: "ctrl" });
    expect(parseTalkArrival("from=linkedin&decision=dec_abcd")).toBeNull();
    expect(parseTalkArrival("")).toBeNull();
  });

  it("brief mode: stores from_source ctrl and the decision ref, through the brief's one-ref contract", () => {
    const arrival = briefArrivalOf(parseTalkArrival(TALK_URL.split("?")[1]));
    expect(arrival).toEqual({ from: "ctrl", ref: "dec_abcd", src: "call" });
    const parsed = parseMindmakeBriefRequest(buildMindmakeBriefRequestV2({ ...leaderBase, arrival }));
    if (parsed.action !== "request") throw new Error("Expected request action");
    expect(parsed.arrival).toEqual({ from: "ctrl", ref: "dec_abcd", src: "call" });
    /* mindmake_lead_inbound reads from_ref back as decision_ref for ctrl and
       ask_ref for ask (supabase/tests/lead_inbound.sql replays it). */
    const inbound = read("supabase/migrations/20261210120000_mindmake_talk_requests.sql");
    expect(inbound).toContain("case when r.from_source = 'ctrl' then r.from_ref end as decision_ref");
    expect(inbound).toContain("case when r.from_source = 'ask' then r.from_ref end as ask_ref");
  });

  it("brief mode: an ask keeps its ask_ref, and a Mindmake page keeps no ref", () => {
    expect(briefArrivalOf(parseTalkArrival("from=ask&a=ask_x1y2&decision=dec_abcd"))).toEqual({ from: "ask", ref: "ask_x1y2" });
    expect(briefArrivalOf(parseTalkArrival("from=mm&src=audit&a=ask_x1y2"))).toEqual({ from: "mm", src: "audit" });
    expect(briefArrivalOf(null)).toBeNull();
  });

  it("direct mode: stores from_source ctrl, decision_ref and ask_ref, both refs at once", () => {
    const body = talkRequestBody(
      { firstName: "Ana", lastName: "Rossi", email: "ana.rossi@example.com", division: "operations", domain: "example.com" },
      { company: " Example  Studio ", call: "Build our own model, or partner?", when: "this-quarter" },
      parseTalkArrival(TALK_URL.split("?")[1]),
    );
    const parsed = parseHandoff(body, true);
    expect(parsed.reason).toBe(TALK_REASON);
    expect(parsed.talk).toEqual({
      company: "Example Studio",
      call_text: "Build our own model, or partner?",
      call_when: "this-quarter",
      from_source: "ctrl",
      from_surface: "call",
      ask_ref: "ask_x1y2",
      decision_ref: "dec_abcd",
    });
  });
});

describe("the direct request on the server", () => {
  const direct = {
    action: "handoff", reason: "ask-direct", first_name: "Ana", last_name: "Rossi", division: "operations",
    email: "ana.rossi@example.com", company: "Example Studio", call_text: "Build or partner?", call_when: "this-week",
  };
  /* The server's switch held on, as it will be once Krish rules. */
  const on = (body: unknown) => parseHandoff(body, true);

  it("refuses every direct request while the server's switch is off, whatever the page says", () => {
    expect(TALK_DIRECT_ON).toBe(false);
    expect(() => parseHandoff(direct)).toThrow(InvalidRequestError);
    expect(() => parseHandoff(direct, false)).toThrow("reason");
    expect(on(direct).reason).toBe(TALK_REASON);
    /* A dead end is untouched by the switch. */
    const { company: _c, call_text: _t, call_when: _w, ...person } = direct;
    expect(parseHandoff({ ...person, reason: "read-failed" }).reason).toBe("read-failed");
  });

  it("refuses a request missing its call, its when or its company, and an unknown when", () => {
    for (const key of ["call_text", "call_when", "company"] as const) {
      const rest: Record<string, string> = { ...direct };
      delete rest[key];
      expect(() => on(rest), key).toThrow(InvalidRequestError);
    }
    expect(() => on({ ...direct, call_when: "someday" })).toThrow(InvalidRequestError);
    expect(() => on({ ...direct, call_text: "x".repeat(SERVER_CALL_MAX + 1) })).toThrow(InvalidRequestError);
  });

  it("refuses a ref without its door, a ref of the wrong shape, and talk fields on a dead end", () => {
    expect(() => on({ ...direct, ask_ref: "ask_x1y2" })).toThrow(InvalidRequestError);
    expect(() => on({ ...direct, from_source: "ctrl", decision_ref: "has spaces" })).toThrow(InvalidRequestError);
    expect(() => on({ ...direct, from_source: "linkedin" })).toThrow(InvalidRequestError);
    expect(() => on({ ...direct, reason: "read-failed" })).toThrow(InvalidRequestError);
  });

  it("keeps the call to one line", () => {
    const parsed = on({ ...direct, call_text: "  Build\nor\tpartner?  " });
    expect(parsed.talk?.call_text).toBe("Build or partner?");
  });

  it("tells the operator the call, the door and the payment ref, and sends the visitor nothing", async () => {
    const parsed = on({ ...direct, from_source: "ask", ask_ref: "ask_x1y2" });
    const ref = await personalTalkRefOf("0b6f3c2e-6a8d-4c1e-9f2a-1d2e3f4a5b6c");
    const notice = renderHandoffNotice(parsed, ref);
    expect(notice.subject).toBe("Asked to talk: Ana Rossi at Example Studio");
    expect(notice.text).toContain("The call: Build or partner?");
    expect(notice.text).toContain("When: This week");
    expect(notice.text).toContain("Arrived from: Your personal ask. Refs: ask_ref ask_x1y2.");
    expect(notice.text).toContain(`talk_ref ${ref} and ask_ref ask_x1y2`);
    expect(notice.text).toContain("Nothing has been sent to them.");
    expect(notice.html).toContain(ref);
  });

  it("leaves a dead end's notice as it was", () => {
    const { company: _company, call_text: _call, call_when: _when, ...person } = direct;
    const notice = renderHandoffNotice(parseHandoff({ ...person, reason: "read-failed" }));
    expect(notice.subject).toBe("Asked for a person: Ana Rossi at example.com");
    expect(notice.text).toContain("They asked to speak to a person after the site could not help them.");
    expect(notice.text).not.toContain("talk_ref");
  });

  it("derives the talk ref by the brief's rule, so Control Center reads one shape", async () => {
    const id = "f7f8ce98-76a3-49a4-bf73-f96735d60589";
    expect(await personalTalkRefOf(id)).toBe(await briefTalkRefOf(id));
    expect(await personalTalkRefOf(id)).toBe("tr_a8e9970d921bcd19a1be");
  });

  it("counts a direct request's notice only against earlier direct requests", () => {
    /* A dead end an hour before must not swallow the notice that carries the
       call and its talk_ref (supabase/functions/mindmake-personal-read/index.ts). */
    const handler = read("supabase/functions/mindmake-personal-read/index.ts");
    expect(handler).toContain('parsed.reason === TALK_REASON\n    ? await prior.eq("handoff_reason", TALK_REASON)');
  });

  it("keeps the dead ends' list as it was, and the direct reason off it", () => {
    expect([...SERVER_REASONS]).toEqual([...HANDOFF_REASONS]);
    expect(HANDOFF_REASONS as readonly string[]).not.toContain(TALK_DIRECT_REASON);
    expect(TALK_DIRECT_REASON).toBe(TALK_REASON);
  });

  it("holds the page's choices and limits identical to the server's", () => {
    expect(TALK_WHEN.map((entry) => entry.id)).toEqual([...TALK_WHEN_IDS]);
    expect(TALK_CALL_MAX).toBe(SERVER_CALL_MAX);
    expect(TALK_COMPANY_MAX).toBe(SERVER_COMPANY_MAX);
    const migration = read("supabase/migrations/20261210120000_mindmake_talk_requests.sql");
    expect(migration).toContain("'this-week', 'this-month', 'this-quarter', 'no-date'");
    expect(migration).toContain("'delivery-failed', 'ask-unmatched', 'ask-direct'");
    expect(migration).toContain(`char_length(call_text) between 1 and ${SERVER_CALL_MAX}`);
  });
});

describe("the direct form", () => {
  it("sends the four details, the company, the call, when and both refs, then promises a person", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ status: "received" }) });
    vi.stubGlobal("fetch", fetchMock);
    render(<TalkDirect arrival={parseTalkArrival(TALK_URL.split("?")[1])} />);

    fireEvent.change(screen.getByLabelText("First name"), { target: { value: "Ana" } });
    fireEvent.change(screen.getByLabelText("Last name"), { target: { value: "Rossi" } });
    fireEvent.change(screen.getByLabelText("Work email"), { target: { value: "ana.rossi@example.com" } });
    fireEvent.click(screen.getByRole("button", { name: "Operations" }));
    fireEvent.click(screen.getByRole("button", { name: new RegExp(TALK_DIRECT_ACTION) }));
    expect(screen.getByRole("alert").textContent).toContain("company");
    expect(fetchMock).not.toHaveBeenCalled();

    fireEvent.change(screen.getByLabelText("Company"), { target: { value: "Example Studio" } });
    fireEvent.change(screen.getByLabelText("The call, in one line"), { target: { value: "Build or partner?" } });
    fireEvent.click(screen.getByRole("button", { name: "This quarter" }));
    fireEvent.click(screen.getByRole("button", { name: new RegExp(TALK_DIRECT_ACTION) }));

    await waitFor(() => expect(screen.getByRole("status").textContent).toContain("That is with a person now."));
    const body = JSON.parse(fetchMock.mock.calls[0][1].body);
    const parsed = parseHandoff(body, true);
    expect(parsed.talk).toMatchObject({ from_source: "ctrl", decision_ref: "dec_abcd", ask_ref: "ask_x1y2", call_when: "this-quarter" });
  });
});

describe("the switches", () => {
  it("keeps the Talk door on the brief until the conversion path is ruled", () => {
    if (RULINGS.conversionPath === null) expect(TALK_PRIMARY_MODE).toBe("brief");
  });

  it("turns the server's direct switch on with the page's, and only after both rulings", () => {
    expect(TALK_DIRECT_ON).toBe(TALK_PRIMARY_MODE === "direct");
    if (TALK_DIRECT_ON) {
      expect(RULINGS.conversionPath).not.toBeNull();
      expect(RULINGS.callTextRetention).not.toBeNull();
    }
  });

  it("cannot switch the direct form on before the call's retention is set", () => {
    if (TALK_PRIMARY_MODE === "direct") {
      expect(TALK_CALL_RETENTION_DAYS).not.toBeNull();
      expect(RULINGS.callTextRetention).not.toBeNull();
    }
    expect(TALK_CALL_RETENTION_DAYS === null).toBe(RULINGS.callTextRetention === null);
  });

  it("says nothing on /privacy about the direct form until it is on, then states the days", () => {
    expect(talkDirectPrivacy()).toBeNull();
    expect(talkDirectPrivacy("direct", null)).toBeNull();
    expect(talkDirectPrivacy("brief", 30)).toBeNull();
    expect(talkDirectPrivacy("direct", 30)).toContain("deleted 30 days after you send it");
    expect(read("src/pages/Privacy.tsx")).toContain("talkDirectPrivacy()");
  });

  it("keeps the old buying routes where they go until the ruling", () => {
    const vercel = JSON.parse(read("vercel.json"));
    for (const source of ["/immersion", "/sprint", "/fractional-caio", "/strategy-day", "/war-room"]) {
      const redirect = vercel.redirects.find((entry: { source: string }) => entry.source === source);
      if (RULINGS.conversionPath === null) expect(redirect?.destination, source).toBe("/?start=1");
    }
    expect(vercel.redirects.some((entry: { destination: string }) => entry.destination === TALK_PATH)).toBe(RULINGS.conversionPath !== null);
  });
});

describe("the words on the page", () => {
  const canon = flat(read("project-documentation/01_CANON.md"));

  it("takes every offer line word for word from the canon", () => {
    for (const line of [FIRST_STEP_LINE, SPRINT_LINE, FEE_LINE, CLIENT_KEEPS_TITLE, ...CLIENT_KEEPS]) {
      expect(canon, line).toContain(line);
    }
  });

  it("quotes each call's client exactly, and C-15's is the compounding line", () => {
    const rows = talkRows();
    expect(rows.map((row) => row.id)).toEqual(["C-15", "C-17", "C-18"]);
    expect(rows[0].quote.text).toBe("Krish knows how to add value immediately which continues to compound");
    for (const row of rows) expect(row.entry.heading).toBe(getUseCase(row.id).heading);
  });

  it("heads the three calls only with words that cover all three, never one call's situation", () => {
    const heading = callsHeading();
    if (heading !== null) for (const row of talkRows()) expect(situationOf(row.id).label).toBe(heading);
    /* Today C-18 sits apart from C-15, so the calls carry no heading. */
    expect(new Set(talkRows().map((row) => situationOf(row.id).label)).size).toBeGreaterThan(1);
    expect(heading).toBeNull();
  });

  it("draws the page with the door's name, the calls, the fee line and the brief as its one action", () => {
    const track = vi.fn();
    (window as { plausible?: unknown }).plausible = track;
    render(<MemoryRouter initialEntries={[TALK_URL]}><TalkPage /></MemoryRouter>);

    expect(screen.getByRole("heading", { level: 1, name: DOOR_NAME })).toBeTruthy();
    const main = document.querySelector(".mm-talk-page") as HTMLElement;
    expect(main.querySelectorAll("[data-talk-call]")).toHaveLength(3);
    expect(main.textContent).toContain("Krish knows how to add value immediately which continues to compound");
    expect(main.textContent).toContain(FEE_LINE);
    expect(within(main).getByRole("button", { name: CALL_RECORD_ACTION })).toBeTruthy();
    /* The payer's opening line is unruled: nothing stands in its place. */
    if (PAYER_LEAD === null) expect(main.textContent).not.toMatch(/Bring us the one AI call/);

    expect(track).toHaveBeenCalledWith("talk_open", { props: { from: "ctrl", src: "call" } });
    expect(JSON.stringify(track.mock.calls)).not.toContain("dec_abcd");

    /* A call's story opens in a sheet, never inline: the section keeps its size. */
    const before = main.querySelector('[data-talk-call="C-15"]')?.textContent;
    fireEvent.click(within(main).getAllByRole("button", { name: "Read the story" })[0]);
    expect(main.querySelector('[data-talk-call="C-15"]')?.textContent).toBe(before);
    expect(main.querySelector("details")).toBeNull();
    const sheet = document.querySelector("dialog.mm-talk-sheet") as HTMLDialogElement;
    expect(sheet.open).toBe(true);
    expect(sheet.textContent).toContain(getUseCase("C-15").whatWeDid);
    fireEvent.click(within(sheet).getByRole("button", { name: "Close" }));
    expect(sheet.open).toBe(false);

    const primary = within(main).getByRole("button", { name: new RegExp(START_LABEL) });
    fireEvent.click(primary);
    const open = briefProps.filter((props) => props.open).at(-1);
    expect(open?.arrival).toEqual({ from: "ctrl", ref: "dec_abcd", src: "call" });
  });
});

describe("unlisted until the ruling", () => {
  it("is routed, prerendered noindex, and out of the sitemap and the page list", () => {
    expect(read("src/App.tsx")).toContain('path="/talk"');
    expect(read("src/entry-server.tsx")).toContain('path="/talk"');
    expect(read("scripts/prerender.mjs")).toContain('{ path: "/talk" }');
    expect(staticPages.map((page: { path: string }) => page.path)).not.toContain(TALK_PATH);
    expect(read("src/pages/Talk.tsx")).toMatch(/canonical=\{TALK_PATH\}[^>]*noindex/);
    const vercel = JSON.parse(read("vercel.json"));
    const noindex = vercel.headers.find((header: { source: string }) => header.source === "/talk");
    expect(noindex?.headers).toContainEqual({ key: "X-Robots-Tag", value: "noindex, nofollow" });
    expect(read("public/robots.txt")).toContain("Disallow: /talk");
  });

  it("is linked from nowhere on the site", () => {
    const hits = execSync("git grep -n -E \"['\\\"\\`]/talk(\\\\?|['\\\"\\`])\" -- src public index.html", { cwd: ROOT, encoding: "utf8" })
      .trim().split("\n").filter(Boolean)
      .map((line) => line.split(":")[0]);
    /* The audit's hand-off names it only in its direct mode, behind the same
       ruling (src/features/who-decided/handoff.ts, through TALK_PATH), and its
       test asserts that link. */
    const allowed = new Set(["src/App.tsx", "src/entry-server.tsx", "src/lib/offer.ts", "src/test/talk-request.test.tsx", "src/test/who-decided.test.tsx"]);
    expect(hits.filter((file) => !allowed.has(file))).toEqual([]);
  });

  it("is linked through TALK_PATH only by the files that hold the link behind a ruling", () => {
    /* A link built from the constant is invisible to the literal search above,
       so every file that names it is listed here with the switch that holds it:
       JourneyEnd behind TALK_LINK_ON (src/test/ai-brain-offer.test.tsx renders
       both states), the audit's hand-off behind TALK_PRIMARY_MODE
       (src/test/who-decided.test.tsx), and the page's own canonical. A new file
       that names TALK_PATH fails here until it is held the same way. */
    const users = execSync('git grep -l "TALK_PATH" -- src', { cwd: ROOT, encoding: "utf8" }).trim().split("\n").filter(Boolean);
    const held = new Set([
      "src/lib/offer.ts",
      "src/pages/Talk.tsx",
      "src/components/mindmake/JourneyEnd.tsx",
      "src/features/who-decided/handoff.ts",
      "src/test/ai-brain-offer.test.tsx",
      "src/test/talk-request.test.tsx",
    ]);
    expect(users.filter((file) => !held.has(file))).toEqual([]);
    expect(read("src/components/mindmake/JourneyEnd.tsx")).toMatch(/TALK_LINK_ON && <Link to=\{TALK_PATH\}/);
    expect(read("src/features/who-decided/handoff.ts")).toContain("TALK_PRIMARY_MODE");
  });
});
