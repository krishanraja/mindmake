import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { buildMindmakeBriefRequestV2 } from "@/components/mindmake/leadDelivery";
import {
  BriefNote,
  NOTE_CALL_MISSING,
  NOTE_COMPANY_MISSING,
  NOTE_NAME_MISSING,
  NOTE_SENT_TITLE,
  NOTE_TITLE,
  noteLabel,
  noteRequestBody,
} from "@/components/mindmake/BriefNote";
import { briefArrivalOf, parseTalkArrival } from "@/lib/arrival";
import { REPLY_PROMISE, RULINGS, TALK_CALL_RETENTION_DAYS, TALK_PATH, TALK_PRIMARY_MODE, publicOffer } from "@/lib/offer";
import { talkDirectPrivacy } from "@/lib/talk";
import { staticPages } from "../../scripts/lib/pages.mjs";
import { parseMindmakeBriefRequest } from "../../supabase/functions/submit-mindmake-brief/core";

/**
 * The note: the one way a leader asks for the first conversation (the owner's
 * rulings, 2026-12-17: a short note, a reply within two working days, the
 * call kept 90 days, one system with the brief, and /talk retired into it).
 *
 * What is worth holding: the note sends only what the visitor gave and the
 * door they came through, never a guess and never a division or a "when"; it
 * promises the ruled reply in the ruled words; /privacy states the ruled days;
 * /talk now opens the note, and no page links to a Talk page any more.
 */

const ROOT = resolve(__dirname, "../..");
const read = (path: string) => readFileSync(resolve(ROOT, path), "utf8");

const { post } = vi.hoisted(() => ({ post: vi.fn() }));
vi.mock("@/lib/personalReadClient", () => ({ postPersonalRead: post }));

const received = () => new Response(JSON.stringify({ status: "received" }), { status: 200 });

beforeEach(() => post.mockReset());
afterEach(() => { cleanup(); localStorage.removeItem("mindmake_consent"); });

const TALK_QUERY = "talk=1&from=ctrl&src=call&decision=dec_abcd&a=ask_x1y2";

describe("the door a note came through", () => {
  it("reads the door, its surface and both refs from the address", () => {
    expect(parseTalkArrival(TALK_QUERY)).toEqual({ from: "ctrl", src: "call", decisionRef: "dec_abcd", askRef: "ask_x1y2" });
  });

  it("drops anything of the wrong shape, and everything without a known door", () => {
    expect(parseTalkArrival("from=ctrl&decision=abc&a=x1")).toEqual({ from: "ctrl" });
    expect(parseTalkArrival("from=ctrl&decision=Ana%20Rossi&src=Some%20Page")).toEqual({ from: "ctrl" });
    expect(parseTalkArrival("from=linkedin&decision=dec_abcd")).toBeNull();
    expect(parseTalkArrival("talk=1")).toBeNull();
  });

  it("carries the brief's one ref through the brief's own contract", () => {
    const arrival = briefArrivalOf(parseTalkArrival(TALK_QUERY));
    expect(arrival).toEqual({ from: "ctrl", ref: "dec_abcd", src: "call" });
    const parsed = parseMindmakeBriefRequest(buildMindmakeBriefRequestV2({
      domain: "example.com",
      capacityChoice: "Make room for important decisions",
      email: "ana.rossi@example.com",
      pressure: "The real problem is still unclear",
      publicationRequested: false,
      requestId: "f7f8ce98-76a3-49a4-bf73-f96735d60589",
      route: "home",
      arrival,
    }));
    if (parsed.action !== "request") throw new Error("Expected request action");
    expect(parsed.arrival).toEqual({ from: "ctrl", ref: "dec_abcd", src: "call" });
  });
});

describe("what the note sends", () => {
  it("sends the email, the company, the call and the door with both refs, and nothing else", () => {
    expect(noteRequestBody(
      { email: " Ana.Rossi@Example.com ", company: " Example  Studio ", call: " Build our own\nmodel, or partner? ", firstName: "Ana", lastName: "Rossi" },
      parseTalkArrival(TALK_QUERY),
    )).toEqual({
      action: "handoff",
      reason: "ask-direct",
      email: "ana.rossi@example.com",
      company: "Example Studio",
      call_text: "Build our own model, or partner?",
      first_name: "Ana",
      last_name: "Rossi",
      from_source: "ctrl",
      from_surface: "call",
      ask_ref: "ask_x1y2",
      decision_ref: "dec_abcd",
    });
  });

  it("never sends a division or a when, and sends names only when both are known", () => {
    const body = noteRequestBody({ email: "a@example.com", company: "Example", call: "A call", firstName: "Ana" }, null);
    expect(body).not.toHaveProperty("first_name");
    expect(body).not.toHaveProperty("last_name");
    expect(body).not.toHaveProperty("division");
    expect(body).not.toHaveProperty("call_when");
    expect(body).not.toHaveProperty("from_source");
  });

  it("keeps the call and the company within the server's limits", () => {
    const body = noteRequestBody({ email: "a@example.com", company: "c".repeat(300), call: "x".repeat(400) }, null);
    expect(body.company).toHaveLength(120);
    expect(body.call_text).toHaveLength(200);
  });
});

describe("the note at the end of the brief", () => {
  it("asks for the call alone, sends it with what the brief knows, then promises the ruled reply", async () => {
    post.mockResolvedValue(received());
    render(<BriefNote surface="brief" arrival={parseTalkArrival(TALK_QUERY)} company="Peldon Rose" email="anya.divekar@peldonrose.com" firstName="Anya" lastName="Divekar" />);
    expect(screen.getByText(NOTE_TITLE)).toBeVisible();
    expect(screen.getByText(REPLY_PROMISE)).toBeVisible();
    expect(screen.getAllByRole("textbox")).toHaveLength(1);
    fireEvent.click(screen.getByRole("button", { name: /Send/ }));
    expect(await screen.findByText(NOTE_CALL_MISSING)).toBeVisible();
    expect(post).not.toHaveBeenCalled();
    fireEvent.change(screen.getByLabelText(noteLabel("Peldon Rose")), { target: { value: "Build or partner on the 2027 model?" } });
    fireEvent.click(screen.getByRole("button", { name: /Send/ }));
    await waitFor(() => expect(post).toHaveBeenCalledTimes(1));
    expect(post.mock.calls[0][0]).toEqual({
      action: "handoff",
      reason: "ask-direct",
      email: "anya.divekar@peldonrose.com",
      company: "Peldon Rose",
      call_text: "Build or partner on the 2027 model?",
      first_name: "Anya",
      last_name: "Divekar",
    });
    expect(await screen.findByText(NOTE_SENT_TITLE)).toBeVisible();
    expect(screen.getByText(REPLY_PROMISE)).toBeVisible();
  });

  it("hands over an address when the note cannot be sent", async () => {
    post.mockResolvedValue(new Response("{}", { status: 503 }));
    render(<BriefNote surface="brief" company="Example" email="a@example.com" />);
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "A call" } });
    fireEvent.click(screen.getByRole("button", { name: /Send/ }));
    const alert = await screen.findByText(/didn't send/);
    expect(alert.querySelector("a[href^='mailto:']")).not.toBeNull();
  });
});

describe("the note on its own (?talk)", () => {
  it("asks for the name, the email and the company as well, and checks each", async () => {
    post.mockResolvedValue(received());
    localStorage.setItem("mindmake_consent", "analytics");
    render(<BriefNote standalone surface="talk" arrival={parseTalkArrival(TALK_QUERY)} />);
    const send = () => fireEvent.click(screen.getByRole("button", { name: /Send/ }));
    expect(screen.getByLabelText("Work email")).toHaveAttribute("inputmode", "email");
    expect(screen.getByLabelText("Work email")).toHaveAttribute("autocomplete", "email");
    send();
    expect(await screen.findByText(NOTE_NAME_MISSING)).toBeVisible();
    fireEvent.change(screen.getByLabelText("First name"), { target: { value: "Ana" } });
    fireEvent.change(screen.getByLabelText("Last name"), { target: { value: "Rossi" } });
    fireEvent.change(screen.getByLabelText("Work email"), { target: { value: "ana@example.com" } });
    send();
    expect(await screen.findByText(NOTE_COMPANY_MISSING)).toBeVisible();
    fireEvent.change(screen.getByLabelText("Company"), { target: { value: "Example" } });
    fireEvent.change(screen.getByLabelText("The call on your mind"), { target: { value: "A call" } });
    send();
    await waitFor(() => expect(post).toHaveBeenCalledTimes(1));
    expect(post.mock.calls[0][0]).toMatchObject({ first_name: "Ana", last_name: "Rossi", email: "ana@example.com", company: "Example", from_source: "ctrl", ask_ref: "ask_x1y2", decision_ref: "dec_abcd" });
  });
});

describe("the rulings", () => {
  it("records each ruling with its date and turns the note on", () => {
    expect(RULINGS.conversionPath).toBe("2026-12-17");
    expect(RULINGS.replyPromise).toBe("2026-12-17");
    expect(RULINGS.callTextRetention).toBe("2026-12-17");
    expect(RULINGS.priceUntilAsked).toBe("2026-12-17");
    expect(TALK_PRIMARY_MODE).toBe("direct");
    expect(REPLY_PROMISE).toBe("I'll reply myself within two working days.");
    expect(TALK_CALL_RETENTION_DAYS).toBe(90);
  });

  it("keeps price out of the public offer", () => {
    const offer = JSON.stringify(publicOffer());
    expect(offer).not.toMatch(/\$\s?\d|\bfee\b|credited|2,500|2500/i);
    expect(publicOffer().price).toBe("private");
    expect(publicOffer().reply_promise).toBe(REPLY_PROMISE);
  });

  it("states the ruled days on /privacy, and nothing about a note that is off", () => {
    expect(talkDirectPrivacy()).toContain("deleted 90 days after you send it");
    expect(talkDirectPrivacy()).not.toMatch(/part of the business|when it has to be made/);
    expect(talkDirectPrivacy("brief", 90)).toBeNull();
    expect(talkDirectPrivacy("direct", null)).toBeNull();
    expect(read("src/pages/Privacy.tsx")).toContain("talkDirectPrivacy()");
  });
});

describe("/talk, retired into the note", () => {
  it("redirects /talk to the note, on the host and in the router", () => {
    expect(TALK_PATH).toBe("/?talk=1");
    const vercel = JSON.parse(read("vercel.json"));
    const redirect = vercel.redirects.find((entry: { source: string }) => entry.source === "/talk");
    expect(redirect).toEqual({ source: "/talk", destination: "/?talk=1", permanent: false });
    expect(read("src/App.tsx")).toContain('<Route path="/talk" element={<Navigate to="/?talk=1" replace />} />');
    expect(read("src/entry-server.tsx")).not.toContain("pages/Talk");
    expect(read("scripts/prerender.mjs")).not.toContain('"/talk"');
  });

  it("is linked from nowhere on the site", () => {
    const hits = execSync("git grep -n -E \"['\\\"\\`]/talk(\\\\?|['\\\"\\`])\" -- src public index.html || true", { cwd: ROOT, encoding: "utf8" })
      .trim().split("\n").filter(Boolean)
      .map((line) => line.split(":")[0]);
    const allowed = new Set(["src/App.tsx", "src/test/talk-request.test.tsx", "src/test/discoverability.test.ts"]);
    expect(hits.filter((file) => !allowed.has(file))).toEqual([]);
  });

  it("opens the note from ?talk where the brief's address is read", () => {
    expect(read("src/hooks/useLeadBriefHistory.ts")).toContain('const TALK_PARAM = "talk"');
    expect(read("src/pages/Index.tsx")).toContain("mode={briefMode}");
  });
});

describe("/confirm, unlisted", () => {
  it("is routed, prerendered noindex, and out of the sitemap and the page list", () => {
    expect(read("src/App.tsx")).toContain('path="/confirm"');
    expect(read("src/entry-server.tsx")).toContain('path="/confirm"');
    expect(read("scripts/prerender.mjs")).toContain('{ path: "/confirm" }');
    expect(staticPages.map((page: { path: string }) => page.path)).not.toContain("/confirm");
    expect(read("src/pages/Confirm.tsx")).toMatch(/canonical="\/confirm" noindex/);
    const vercel = JSON.parse(read("vercel.json"));
    const header = vercel.headers.find((entry: { source: string }) => entry.source === "/confirm");
    expect(header?.headers).toContainEqual({ key: "X-Robots-Tag", value: "noindex, nofollow" });
    expect(header?.headers).toContainEqual({ key: "Referrer-Policy", value: "no-referrer" });
    expect(read("public/robots.txt")).toContain("Disallow: /confirm");
  });
});
