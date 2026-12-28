import { webcrypto } from "node:crypto";
import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import {
  LINE_CONSENT_VERSION,
  arrivingLines,
  carriesPrivateDetail,
  cleanLine,
  handleLine,
  ProviderRefused,
  lineToken,
  normaliseCaller,
  parseKeptLines,
  verifyLineToken,
  type LineConfig,
} from "../../supabase/functions/mindmake-line/core";
import { hmacIdentifier } from "../../supabase/functions/_shared/security/hmac";

/**
 * The line (supabase/functions/mindmake-line). Everything is made up: the
 * numbers are from the range Ofcom keeps for drama, and no provider or
 * database is reached. supabase/tests/line.sql holds the database's half.
 */

const NOW = Date.UTC(2026, 11, 27, 12);
const SECONDS = NOW / 1000;
const ID = "f7f8ce98-76a3-49a4-bf73-f96735d60589";
const LINE_ID = "11111111-1111-4111-8111-111111111111";
const ORIGIN = "https://mindmake.co";
const TYPED = "+44 (0)7700 900123";
const HELD = "I don't sign off anything I couldn't explain to the person it hurts.";
const EXPIRES = "2027-02-25T12:00:00+00:00";

const config: LineConfig = {
  enabled: true,
  tokenSecret: "link".repeat(10),
  serviceToken: "service".repeat(6),
  cronSecret: "cron".repeat(10),
  salt: "salt".repeat(10),
  agentIds: ["agent_line"],
  origins: [ORIGIN],
  phone: "+44 7700 900000",
  whatsapp: "+44 7700 900001",
};

const rpc = vi.fn();
const within = vi.fn();
const list = vi.fn();
const read = vi.fn();
const run = (request: Request, change: Partial<LineConfig> = {}) =>
  handleLine(request, { config: { ...config, ...change }, rpc, within, provider: { list, read }, now: () => NOW });

/** One conversation as the provider keeps it, with parts that must never leave it. */
const record = (change: Record<string, unknown> = {}, keptLines: unknown = JSON.stringify([{ line: HELD, part: "standards", changed: false }])) => ({
  agent_id: "agent_line",
  conversation_id: "conv_1",
  status: "done",
  transcript: [{ role: "user", message: "SPOKEN IN PRIVATE" }],
  metadata: { start_time_unix_secs: SECONDS - 400, call_duration_secs: 312, phone_call: { external_number: "+447700900123" } },
  analysis: {
    transcript_summary: "SUMMED UP IN PRIVATE",
    data_collection_results: { kept_lines: { value: keptLines }, wants_to_talk_to_krish: { value: true } },
  },
  ...change,
});
const collect = (...records: Array<Record<string, unknown> | null>) => {
  list.mockResolvedValueOnce(records.map((_, index) => ({ conversation_id: `conv_${index + 1}`, call_duration_secs: 312 })));
  for (const one of records) read.mockResolvedValueOnce(one);
  return run(new Request("https://x.test/mindmake-line?action=collect", { method: "POST", headers: { "x-mindmake-cron-secret": config.cronSecret } }));
};
const recorded = () => rpc.mock.calls.filter(([operation]) => operation === "record_conversation").map(([, payload]) => payload);
const press = (action: string, body: Record<string, unknown>, origin = ORIGIN) =>
  new Request(`https://x.test/mindmake-line?action=${action}`, { method: "POST", headers: { origin }, body: JSON.stringify(body) });
const link = (seconds = SECONDS + 3600) => lineToken(ID, seconds, config.tokenSecret);

const found = { outcome: "found", consented: true, expires_at: EXPIRES, lines: [{ id: LINE_ID, line: HELD, part: "standards", state: "proposed", changed: false }] };

beforeAll(() => vi.stubGlobal("crypto", webcrypto));
beforeEach(() => {
  rpc.mockReset().mockImplementation(async (operation: string) => (operation === "get_lines" ? found : operation === "known_conversations" ? { outcome: "found", known: {} } : { outcome: "saved" }));
  list.mockReset().mockResolvedValue([]);
  read.mockReset();
  within.mockReset().mockReturnValue(true);
});

describe("the switch", () => {
  it.each(["view", "answer", "accept", "close", "collect", "health", "invite", "lines", "counts", ""])("off, answers 404 to %s and reaches nothing", async (action) => {
    for (const method of ["GET", "POST", "OPTIONS"]) {
      const reply = await run(new Request(`https://x.test/mindmake-line?action=${action}`, { method, headers: { origin: ORIGIN } }), { enabled: false });
      expect(reply.status).toBe(404);
    }
    expect(rpc).not.toHaveBeenCalled();
  });

  it("on without its secrets, says it is unavailable", async () => {
    expect((await run(press("view", { token: await link() }), { tokenSecret: "short" })).status).toBe(503);
  });
});

describe("collecting finished conversations", () => {
  it("needs the cron secret, and reads nothing without it", async () => {
    for (const secret of ["", "wrong", config.serviceToken]) {
      expect((await run(new Request("https://x.test/mindmake-line?action=collect", { method: "POST", headers: { "x-mindmake-cron-secret": secret } }))).status).toBe(401);
    }
    expect((await run(new Request("https://x.test/mindmake-line?action=collect", { method: "POST", headers: { "x-mindmake-cron-secret": "" } }), { cronSecret: "" })).status).toBe(401);
    expect(list).not.toHaveBeenCalled();
  });

  it("keeps the named fields and nothing else: no number, no transcript, no summary", async () => {
    const reply = await collect(record());
    expect(await reply.json()).toEqual({ success: true, recorded: 1, failed: 0 });
    expect(list).toHaveBeenCalledWith("agent_line", SECONDS - 28 * 24 * 3600);
    expect(recorded()).toEqual([{
      provider_conversation_id: "conv_1",
      channel: "phone",
      started_at: new Date(NOW - 400_000).toISOString(),
      seconds: 312,
      caller_hash: await hmacIdentifier(config.salt, "+447700900123"),
      wants_krish: true,
      lines: [{ line: HELD, part: "standards", changed: false, state: "kept", code: await hmacIdentifier(config.salt, `line:${HELD}`) }],
    }]);
    expect(JSON.stringify(rpc.mock.calls)).not.toMatch(/PRIVATE|900123/);
  });

  it("reads one again only when it has grown", async () => {
    rpc.mockImplementation(async (operation: string) => (operation === "known_conversations" ? { known: { conv_1: 312, conv_2: 200, conv_3: null } } : { outcome: "saved" }));
    list.mockResolvedValueOnce([1, 2, 3].map((n) => ({ conversation_id: `conv_${n}`, call_duration_secs: 312 })));
    read.mockImplementation(async (id: string) => record({ conversation_id: id }));
    await run(new Request("https://x.test/mindmake-line?action=collect", { method: "POST", headers: { "x-mindmake-cron-secret": config.cronSecret } }));
    expect(read.mock.calls).toEqual([["conv_2"], ["conv_3"]]);
  });

  it("waits for the analysis, and after an hour records the call without lines", async () => {
    await collect(record({ analysis: null }));
    expect(recorded()).toEqual([]);
    await collect(record({ analysis: null, status: "in-progress", metadata: { start_time_unix_secs: SECONDS - 7200, call_duration_secs: 0 } }));
    expect(recorded()).toEqual([]);
    await collect(record({ analysis: null, metadata: { start_time_unix_secs: SECONDS - 7200, call_duration_secs: 9, phone_call: { external_number: "+447700900123" } } }));
    expect(recorded()).toMatchObject([{ seconds: 9, lines: [] }]);
  });

  it("reads a WhatsApp sender the same way, and leaves web lines waiting for a press", async () => {
    await collect(record({ metadata: { whatsapp: { whatsapp_user_id: "447700900123" } } }), record({ metadata: {} }));
    expect(recorded()[0]).toMatchObject({ channel: "whatsapp", caller_hash: await hmacIdentifier(config.salt, "+447700900123"), lines: [{ state: "kept" }], started_at: null, seconds: null });
    expect(recorded()[1]).toMatchObject({ channel: "web", caller_hash: null, lines: [{ state: "proposed" }] });
  });

  it("prefers the number WhatsApp gives, and matches nobody by a username code", async () => {
    await collect(
      record({ metadata: { whatsapp: { whatsapp_user_id: "GB.13491208655302741918", recipient: { phone: "447700900123" } } } }),
      record({ metadata: { whatsapp: { whatsapp_user_id: "GB.13491208655302741918" } } }),
    );
    expect(recorded()[0]).toMatchObject({ channel: "whatsapp", caller_hash: await hmacIdentifier(config.salt, "+447700900123") });
    expect(recorded()[1]).toMatchObject({ channel: "whatsapp", caller_hash: null });
  });

  it("leaves a line the call ended on waiting, once, and never as kept", async () => {
    const unanswered = JSON.stringify([{ line: HELD, part: "standards" }, { line: "I read it aloud.", part: "standards" }]);
    const body = record();
    Object.assign(body.analysis.data_collection_results, { unanswered_lines: { value: unanswered } });
    await collect(body);
    expect(recorded()[0].lines.map(({ line, state }: { line: string; state: string }) => [line, state])).toEqual([[HELD, "kept"], ["I read it aloud.", "proposed"]]);
    const [kept] = parseKeptLines(JSON.stringify([{ line: HELD, part: "standards" }]));
    expect(arrivingLines("web", [kept], [kept])).toEqual([{ ...kept, state: "proposed" }]);
  });

  it("stores nothing for another agent or an answer that is not a conversation", async () => {
    await collect(record({ agent_id: "agent_other" }), record({ conversation_id: "" }), null);
    expect(recorded()).toEqual([]);
  });

  it("bad or missing lines are no lines, never an error", async () => {
    await collect(...[null, "", "nonsense", "{}", 7, "[1,null,{}]"].map((value) => record({}, value)));
    expect(recorded().map(({ lines }) => lines)).toEqual([[], [], [], [], [], []]);
  });

  it("one that cannot be read does not stop the rest, and no words are logged", async () => {
    const logged = vi.spyOn(console, "error").mockImplementation(() => undefined);
    list.mockResolvedValueOnce([{ conversation_id: "conv_1" }, { conversation_id: "conv_2" }, { conversation_id: "../secrets" }]);
    read.mockRejectedValueOnce(new Error(`${HELD} +447700900123`)).mockResolvedValueOnce(record());
    const reply = await run(new Request("https://x.test/mindmake-line?action=collect", { method: "POST", headers: { "x-mindmake-cron-secret": config.cronSecret } }));
    expect(await reply.json()).toEqual({ success: true, recorded: 1, failed: 1 });
    expect(read).toHaveBeenCalledTimes(2);
    expect(logged.mock.calls).toEqual([["[mindmake-line] conversations not read", 1]]);
    logged.mockRestore();
  });

  it("remembers a good read, and says why when the voice provider refuses", async () => {
    await collect();
    expect(rpc.mock.calls.at(-1)).toEqual(["record_read", { good: true }]);
    const logged = vi.spyOn(console, "error").mockImplementation(() => undefined);
    list.mockRejectedValueOnce(new ProviderRefused(401, "missing_permissions"));
    const reply = await run(new Request("https://x.test/mindmake-line?action=collect", { method: "POST", headers: { "x-mindmake-cron-secret": config.cronSecret } }));
    expect(reply.status).toBe(502);
    expect(await reply.json()).toEqual({ success: false, error: "voice_provider_refused", status: 401, why: "missing_permissions" });
    expect(rpc.mock.calls.at(-1)).toEqual(["record_read", { good: false, why: "401 missing_permissions" }]);
    expect(new ProviderRefused(400, `${HELD} +447700900123`).why).toBe("");
    logged.mockRestore();
  });

  it("tells anybody only whether it is reading", async () => {
    const ask = () => run(new Request("https://x.test/mindmake-line?action=health"));
    rpc.mockResolvedValue({ outcome: "found", reading: true });
    expect((await ask()).status).toBe(200);
    rpc.mockResolvedValue({ outcome: "found", reading: false });
    const reply = await ask();
    expect(reply.status).toBe(503);
    expect(await reply.json()).toEqual({ success: false, reading: false });
  });

  it("happens at once when a leader asks for their lines, and a failure still shows what is here", async () => {
    await run(press("view", { token: await link() }));
    expect(list).not.toHaveBeenCalled();
    await run(press("view", { token: await link(), look: true }));
    expect(list).toHaveBeenCalledTimes(1);
    const logged = vi.spyOn(console, "error").mockImplementation(() => undefined);
    list.mockRejectedValueOnce(new Error("down"));
    const reply = await run(press("view", { token: await link(), look: true }));
    expect((await reply.json()).lines).toHaveLength(1);
    logged.mockRestore();
  });
});

describe("a phone number", () => {
  it("typed or reported, gives one spelling", () => {
    for (const typed of [TYPED, "+447700900123", "0044 7700 900 123", " +44-7700-900123 "]) expect(normaliseCaller(typed)).toBe("+447700900123");
    expect(normaliseCaller("447700900123", true)).toBe("+447700900123");
  });

  it("without a country code is refused rather than guessed", () => {
    for (const typed of ["07700 900123", "447700900123", "+44", "+0123456789", "", "ring me", null, 447700900123]) expect(normaliseCaller(typed)).toBeNull();
  });
});

describe("the lines", () => {
  it("keeps good ones, tidied, and leaves junk behind", () => {
    const kept = parseKeptLines(JSON.stringify([
      { line: "  I read it \n aloud. ", part: "standards", changed: true },
      { line: "I read it aloud.", part: "taste" },
      { line: "No such part.", part: "salary" },
      { line: "Ring me on +44 7700 900123.", part: "vision" },
      { line: 4, part: "vision" }, "x", null,
      { line: "Two.", part: "taste", changed: "yes" },
      { line: "Three.", part: "never_hand_over" },
      { line: "Four.", part: "hand_over" },
    ]));
    expect(kept).toEqual([
      { line: "I read it aloud.", part: "standards", changed: true },
      { line: "Two.", part: "taste", changed: false },
      { line: "Three.", part: "never_hand_over", changed: false },
      { line: "Four.", part: "hand_over", changed: false },
    ]);
    expect(parseKeptLines(Array.from({ length: 40 }, (_, i) => ({ line: `Line ${i}.`, part: "taste" })))).toHaveLength(12);
  });

  it.each([
    "Write to ana@example.com first.", "Write to ana at example dot com.", "See https://example.com/x", "It is on example.co.uk already.",
    "Ring 07700 900123 before noon.", "Ring +1 (212) 555 0123.", "My password is swordfish.", "The key is sk-abcdefghijklmnop123.", "Use a8f5f167f44f4964e6c998dee827110c here.",
  ])("refuses %s", (line) => {
    expect(carriesPrivateDetail(line)).toBe(true);
    expect(cleanLine(line)).toBeNull();
  });

  it.each([HELD, "We cut 1,400 titles to 90 between 2024 and 2025.", "Our 2026-2027 plan has one page.", "I never pin a decision on somebody junior.", "If it reads like everybody else, it goes back."])("keeps %s", (line) => {
    expect(cleanLine(line)).toBe(line);
  });

  it("refuses one over 400 characters", () => {
    expect(cleanLine("a ".repeat(200).trim())).not.toBeNull();
    expect(cleanLine(`${"a ".repeat(200)}bc`)).toBeNull();
  });
});

describe("the private link", () => {
  it("opens, and is refused once expired, forged or altered", async () => {
    const good = await link();
    expect(await verifyLineToken(good, config.tokenSecret, SECONDS)).toEqual({ id: ID });
    expect(await verifyLineToken(good, config.tokenSecret, SECONDS + 3600)).toEqual({ error: "link_expired" });
    expect(await verifyLineToken(await lineToken(ID, SECONDS + 3600, "other".repeat(8)), config.tokenSecret, SECONDS)).toEqual({ error: "link_invalid" });
    const [id, expiry, signature] = good.split(".");
    for (const bad of [`${LINE_ID}.${expiry}.${signature}`, `${id}.${Number(expiry) + 1}.${signature}`, `${good}.x`, id, "", null, undefined, 5]) {
      expect(await verifyLineToken(bad, config.tokenSecret, SECONDS)).toEqual({ error: "link_invalid" });
    }
  });

  it("is checked on every press, from an allowed origin, inside the limit", async () => {
    for (const action of ["view", "accept", "answer", "close"]) {
      expect((await run(press(action, { token: "forged" }))).status).toBe(403);
      expect((await run(press(action, { token: await link(SECONDS - 1) }))).status).toBe(410);
      expect((await run(press(action, { token: await link() }, "https://evil.example"))).status).toBe(403);
    }
    within.mockReturnValue(false);
    expect((await run(press("view", { token: await link() }))).status).toBe(429);
    expect(rpc).not.toHaveBeenCalled();
  });
});

describe("the page's presses", () => {
  it("view gives the lines, and the numbers only after agreeing", async () => {
    const reply = await run(press("view", { token: await link() }));
    expect(reply.headers.get("Access-Control-Allow-Origin")).toBe(ORIGIN);
    expect(await reply.json()).toEqual({ success: true, consented: true, expiresAt: EXPIRES, offersWhatsapp: true, phone: config.phone, whatsapp: config.whatsapp, lines: [{ id: LINE_ID, line: HELD, state: "proposed" }] });
    rpc.mockResolvedValue({ ...found, consented: false, lines: [] });
    expect(await (await run(press("view", { token: await link() }))).json()).toMatchObject({ consented: false, phone: "", whatsapp: "" });
    rpc.mockResolvedValue({ outcome: "closed" });
    expect((await run(press("view", { token: await link() }))).status).toBe(410);
  });

  it("accept stores a code for the number, the same one a call gives, and never the number", async () => {
    expect((await run(press("accept", { token: await link(), phone: TYPED, consent: LINE_CONSENT_VERSION }))).status).toBe(200);
    expect(rpc.mock.calls[0]).toEqual(["accept_invite", { invite_id: ID, consent_version: LINE_CONSENT_VERSION, caller_hash: await hmacIdentifier(config.salt, "+447700900123") }]);
    expect(JSON.stringify(rpc.mock.calls)).not.toContain("900123");
    rpc.mockClear();
    expect((await run(press("accept", { token: await link(), phone: "07700 900123", consent: LINE_CONSENT_VERSION }))).status).toBe(422);
    expect((await run(press("accept", { token: await link(), phone: TYPED, consent: "older words" }))).status).toBe(400);
    expect(rpc).not.toHaveBeenCalled();
  });

  it("answer passes on keep, leave out and changed words, and refuses words it should not keep", async () => {
    await run(press("answer", { token: await link(), lineId: LINE_ID, answer: "keep", words: "ignored" }));
    expect(rpc.mock.calls[0]).toEqual(["answer_line", { invite_id: ID, line_id: LINE_ID, answer: "keep", words: null, answered_on: "web" }]);
    await run(press("answer", { token: await link(), lineId: LINE_ID, answer: "change", words: " Better  words. " }));
    expect(rpc.mock.calls[2][1]).toMatchObject({ answer: "change", words: "Better words." });
    rpc.mockClear();
    expect((await run(press("answer", { token: await link(), lineId: LINE_ID, answer: "change", words: "ana@example.com" }))).status).toBe(422);
    expect((await run(press("answer", { token: await link(), lineId: LINE_ID, answer: "publish" }))).status).toBe(400);
    expect((await run(press("answer", { token: await link(), lineId: "1", answer: "keep" }))).status).toBe(400);
    expect(rpc).not.toHaveBeenCalled();
  });

  it("close deletes and says so", async () => {
    expect(await (await run(press("close", { token: await link() }))).json()).toEqual({ success: true, closed: true });
    expect(rpc.mock.calls).toEqual([["close_invite", { invite_id: ID }]]);
  });
});

describe("what Control Center may ask", () => {
  const ask = (action: string, bearer: string, body?: Record<string, unknown>) =>
    new Request(`https://x.test/mindmake-line?action=${action}`, { method: body ? "POST" : "GET", headers: { authorization: `Bearer ${bearer}` }, ...(body ? { body: JSON.stringify(body) } : {}) });

  it("are refused without the bearer", async () => {
    for (const bearer of ["", "wrong", `${config.serviceToken}x`]) {
      expect((await run(ask("counts", bearer))).status).toBe(401);
      expect((await run(ask("invite", bearer, { email: "ana@example.com" }))).status).toBe(401);
    }
    expect(rpc).not.toHaveBeenCalled();
  });

  it("invite stores the brief's own code for the address and gives back a link that opens", async () => {
    rpc.mockResolvedValue({ outcome: "created", id: ID, expires_at: EXPIRES });
    const reply = await (await run(ask("invite", config.serviceToken, { email: " Ana@Example.com ", first_name: "Ana" }))).json();
    expect(rpc.mock.calls).toEqual([["create_invite", { email_hash: await hmacIdentifier(config.salt, "ana@example.com"), first_name: "Ana" }]]);
    const [page, token] = reply.link.split("#");
    expect(page).toBe("https://mindmake.co/line");
    expect(await verifyLineToken(token, config.tokenSecret, SECONDS)).toEqual({ id: ID });
  });

  it("lines gives one leader's lines and the same link, by address, or says there is none", async () => {
    rpc.mockResolvedValue({ ...found, id: ID, conversations: 1, wants_krish: true });
    const reply = await (await run(ask("lines", config.serviceToken, { email: "Ana@example.com" }))).json();
    expect(reply).toMatchObject({ success: true, consented: true, conversations: 1, wants_krish: true, lines: [{ line: HELD, part: "standards" }] });
    expect(await verifyLineToken(reply.link.split("#")[1], config.tokenSecret, SECONDS)).toEqual({ id: ID });
    expect(reply).not.toHaveProperty("id");
    expect(rpc.mock.calls).toEqual([["get_lines", { email_hash: await hmacIdentifier(config.salt, "ana@example.com") }]]);
    rpc.mockResolvedValue({ outcome: "closed" });
    expect(await (await run(ask("lines", config.serviceToken, { email: "ana@example.com" }))).json()).toEqual({ success: true, link: null });
    expect((await run(ask("lines", config.serviceToken, { email: "x" }))).status).toBe(400);
    expect((await run(ask("lines", "wrong", { email: "ana@example.com" }))).status).toBe(401);
  });

  it("counts passes on the totals", async () => {
    rpc.mockResolvedValue({ outcome: "counted", lines: [] });
    expect(await (await run(ask("counts", config.serviceToken, {}))).json()).toEqual({ success: true, outcome: "counted", lines: [] });
  });
});
