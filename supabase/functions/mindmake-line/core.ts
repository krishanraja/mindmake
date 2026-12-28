/**
 * @file core.ts
 * @description The line: a number a leader rings or messages, and the short
 *   sentences they choose to keep. Everything that decides anything is here
 *   and pure of I/O; index.ts hands it the settings, the database, the voice
 *   provider and a clock.
 *
 *   Off unless switched on: off answers 404 to everything.
 *
 *   POST ?action=view|accept|answer|close   the page at /line, with its link
 *   POST ?action=collect                    the ten-minute job, with the cron secret
 *   POST ?action=invite|lines|counts        Control Center, with the service bearer
 *
 *   Finished conversations are read from the voice provider, never pushed by it,
 *   so nobody outside can hand this function a conversation. The transcript and
 *   the summary come with each one and are never looked at, stored or logged. A
 *   phone number is turned into a one-way code the moment it is read.
 */

import { hmacIdentifier, sha256Hex } from "../_shared/security/hmac.ts";

export const LINE_PARTS = ["north_star", "vision", "taste", "judgement", "standards", "hand_over", "never_hand_over"] as const;
export type LinePart = typeof LINE_PARTS[number];
export type LineChannel = "phone" | "whatsapp" | "web";
export type LineAnswer = "keep" | "leave_out" | "change";

/** The wording a leader agrees to on /line. Change it when those words change. */
export const LINE_CONSENT_VERSION = "2026-12-27";
export const LINE_MAX_CHARS = 400;
/** The voice reads back at most three at a time, but a WhatsApp conversation
 *  picked up again is reported whole, with the earlier lines in it. */
export const LINES_PER_CONVERSATION = 12;

const LINK_BASE = "https://mindmake.co/line";
/** How far back a look for finished conversations goes, and the most it reads. */
const COLLECT_SECONDS = 28 * 24 * 60 * 60;
const COLLECT_MAX = 60;
const COLLECT_PRESSES = 20;
/** A finished call the provider never analysed is recorded without lines after this. */
const ANALYSIS_SECONDS = 60 * 60;
const BODY_MAX_BYTES = 4_000;
const RATE_MAX = 60;
const UUID = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
const HEX_64 = /^[0-9a-f]{64}$/;
const CONVERSATION_ID = /^[\w-]{1,128}$/;

export interface LineConfig {
  enabled: boolean;
  tokenSecret: string;
  serviceToken: string;
  cronSecret: string;
  /** The brief's own salt, so an address has one code across Mindmake. */
  salt: string;
  agentIds: string[];
  origins: string[];
  phone: string;
  whatsapp: string;
}

export interface ListedConversation { conversation_id?: unknown; call_duration_secs?: unknown }

export interface LineDeps {
  config: LineConfig;
  /** The voice provider's own record of an agent's conversations. */
  provider: {
    list(agentId: string, sinceSeconds: number): Promise<ListedConversation[]>;
    read(conversationId: string): Promise<unknown>;
  };
  rpc(operation: string, payload: Record<string, unknown>): Promise<Record<string, unknown>>;
  now(): number;
  within(key: string, max: number, now: number): boolean;
}

/** What the page draws from. The numbers appear only once the leader has agreed. */
export interface LineView {
  success: true;
  consented: boolean;
  expiresAt: string;
  /** Whether messages are offered at all, so that the page says nothing of them if not. */
  offersWhatsapp: boolean;
  phone: string;
  whatsapp: string;
  lines: Array<{ id: string; line: string; state: "proposed" | "kept" }>;
}

/* ---- Codes and links ---- */

function sameText(expected: string, supplied: string): boolean {
  let difference = expected.length ^ supplied.length;
  for (let i = 0; i < expected.length; i++) difference |= expected.charCodeAt(i) ^ (supplied.charCodeAt(i) || 0);
  return difference === 0;
}

const linkSignature = (id: string, expiry: number, secret: string) => hmacIdentifier(secret, `mindmake-line:${id}:${expiry}`);

export async function lineToken(id: string, expiry: number, secret: string): Promise<string> {
  return `${id}.${expiry}.${await linkSignature(id, expiry, secret)}`;
}

export async function verifyLineToken(token: unknown, secret: string, nowSeconds: number): Promise<{ id: string } | { error: "link_invalid" | "link_expired" }> {
  const [id, expiry, supplied, extra] = typeof token === "string" ? token.split(".") : [];
  if (extra !== undefined || !UUID.test(id ?? "") || !/^\d{10}$/.test(expiry ?? "") || !HEX_64.test(supplied ?? "")) return { error: "link_invalid" };
  if (!sameText(await linkSignature(id, Number(expiry), secret), supplied)) return { error: "link_invalid" };
  return Number(expiry) > nowSeconds ? { id } : { error: "link_expired" };
}

/**
 * One phone number, one spelling, so the number typed on the page and the one
 * the provider reports give the same code. A typed number must carry its
 * country code: guessing one would give a stranger's number. WhatsApp reports
 * its senders with the country code and no plus sign (bare).
 */
export function normaliseCaller(value: unknown, bare = false): string | null {
  if (typeof value !== "string") return null;
  let number = value.trim().replace(/\(0\)/g, "").replace(/[\s().-]/g, "").replace(/^00/, "+");
  if (bare && /^\d/.test(number)) number = `+${number}`;
  return /^\+[1-9]\d{7,14}$/.test(number) ? number : null;
}

/* ---- Lines ---- */

const PRIVATE_DETAIL = [
  /[^\s@]+@[^\s@]+\.[^\s@]+/, // an email address
  /\b\S+ at \S+ dot \S+/i, // the same, said aloud
  /https?:\/\/|\bwww\.|\b[a-z0-9-]+\.(?:com|co|org|net|io|ai|app|dev|uk|eu|us|tv|me|info)\b/i, // a web address
  /(?:\d[\s().-]*){9,}|\+\d(?:[\s().-]*\d){6,}/, // a phone or card number
  /\b(?:password|passcode|passphrase|pin(?: number| code)?|api key|secret key)\s*(?:is|was|:|=)/i,
  /\b(?:sk|pk|rk|ghp|gho|xox[a-z]|AKIA|eyJ)[-_A-Za-z0-9]{12,}/, // a known key
  /(?=\S*[A-Za-z])(?=\S*\d)[A-Za-z0-9_\-+/=.]{20,}/, // long, unbroken, letters and digits
];

/** True when a line carries something that should never be kept in one. */
export const carriesPrivateDetail = (line: string): boolean => PRIVATE_DETAIL.some((pattern) => pattern.test(line));

/** One line, tidied, or null when it is empty, too long or carries a private detail. */
export function cleanLine(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const line = value.replace(/[\s\p{Cc}\p{Cf}]+/gu, " ").trim();
  return line && line.length <= LINE_MAX_CHARS && !carriesPrivateDetail(line) ? line : null;
}

export interface KeptLine { line: string; part: LinePart; changed: boolean }

/** The lines in a provider's answer. Anything that is not one is left behind. */
export function parseKeptLines(value: unknown): KeptLine[] {
  let items = value;
  if (typeof value === "string") {
    try { items = JSON.parse(value); } catch { return []; }
  }
  if (!Array.isArray(items)) return [];
  const kept: KeptLine[] = [];
  for (const item of items) {
    const line = cleanLine(item?.line);
    const part = LINE_PARTS.find((name) => name === item?.part);
    if (!line || !part || kept.some((other) => other.line === line)) continue;
    kept.push({ line, part, changed: item.changed === true });
    if (kept.length === LINES_PER_CONVERSATION) break;
  }
  return kept;
}

/** A line as it arrives: already kept, or waiting on the page for its answer. */
export interface ArrivingLine extends KeptLine { state: "kept" | "proposed" }

/**
 * On the phone the leader pressed 1 and on WhatsApp they pressed a button, so
 * those lines are already kept. Nothing on the web has been pressed yet, and a
 * call can end before its lines are answered: the page asks about those.
 */
export function arrivingLines(channel: LineChannel, kept: KeptLine[], unanswered: KeptLine[]): ArrivingLine[] {
  const answered = kept.map((line): ArrivingLine => ({ ...line, state: channel === "web" ? "proposed" : "kept" }));
  const waiting = unanswered.filter(({ line }) => !kept.some((other) => other.line === line));
  return [...answered, ...waiting.map((line): ArrivingLine => ({ ...line, state: "proposed" }))].slice(0, LINES_PER_CONVERSATION);
}

/* ---- The provider's record of a conversation ---- */

type Json = Record<string, unknown>;
const at = (value: unknown, ...path: string[]): unknown =>
  path.reduce<unknown>((inner, key) => (inner && typeof inner === "object" ? (inner as Json)[key] : undefined), value);

export interface Conversation {
  conversationId: string;
  channel: LineChannel;
  startedAt: string | null;
  seconds: number | null;
  caller: string | null;
  lines: ArrivingLine[];
  wantsKrish: boolean;
}

/** The named fields and nothing else, or null when it is not ours to keep or not ready. */
export function readConversation(body: unknown, agentIds: readonly string[], nowSeconds: number): Conversation | null {
  const agent = at(body, "agent_id");
  const conversationId = at(body, "conversation_id");
  if (typeof agent !== "string" || !agentIds.includes(agent)) return null;
  if (typeof conversationId !== "string" || !CONVERSATION_ID.test(conversationId)) return null;

  const whole = (value: unknown): number | null => (typeof value === "number" && Number.isFinite(value) && value >= 0 && value < 1e10 ? Math.round(value) : null);
  const started = whole(at(body, "metadata", "start_time_unix_secs"));
  const seconds = whole(at(body, "metadata", "call_duration_secs"));
  /* The lines come from the provider's analysis, which arrives a little after
     the conversation ends. Until then there is nothing to record. */
  const analysed = Boolean(at(body, "analysis", "data_collection_results"));
  if (!analysed && !(at(body, "status") === "done" && started !== null && nowSeconds - started > ANALYSIS_SECONDS)) return null;
  /* A WhatsApp sender can be a username code with no number, which belongs to
     nobody here. Where the provider gives the number as well, that one is used. */
  const whatsapp = at(body, "metadata", "whatsapp");
  const sender = at(whatsapp, "recipient", "phone") || at(whatsapp, "whatsapp_user_id");
  const number = at(body, "metadata", "phone_call", "external_number");
  const channel: LineChannel = whatsapp ? "whatsapp" : at(body, "metadata", "phone_call") ? "phone" : "web";
  const collected = (field: string) => at(body, "analysis", "data_collection_results", field, "value");
  const wants = collected("wants_to_talk_to_krish");
  return {
    conversationId,
    channel,
    startedAt: started === null ? null : new Date(started * 1000).toISOString(),
    seconds: seconds !== null && seconds < 1e9 ? seconds : null,
    caller: whatsapp ? normaliseCaller(sender, true) : normaliseCaller(number),
    lines: arrivingLines(channel, parseKeptLines(collected("kept_lines")), parseKeptLines(collected("unanswered_lines"))),
    wantsKrish: wants === true || (typeof wants === "string" && /^(?:true|yes)$/i.test(wants.trim())),
  };
}

/* ---- Requests ---- */

function respond(body: unknown, status: number, origin: string | null = null, extra: Record<string, string> = {}): Response {
  const headers: Record<string, string> = { "Content-Type": "application/json", "Cache-Control": "no-store", ...extra };
  if (origin) {
    headers["Access-Control-Allow-Origin"] = origin;
    headers["Access-Control-Allow-Headers"] = "authorization, x-client-info, apikey, content-type";
    headers["Access-Control-Allow-Methods"] = "POST, OPTIONS";
    headers.Vary = "Origin";
  }
  return new Response(JSON.stringify(body), { status, headers });
}
const refuse = (error: string, status: number, origin: string | null = null, extra: Record<string, string> = {}) =>
  respond({ success: false, error }, status, origin, extra);

/** The body as text, or null once it passes the cap: the rest is never read. */
async function readBody(request: Request, max: number): Promise<string | null> {
  if (Number(request.headers.get("content-length") ?? 0) > max) return null;
  const reader = request.body?.getReader();
  if (!reader) return "";
  const decoder = new TextDecoder();
  let text = "";
  let size = 0;
  for (;;) {
    const { value, done } = await reader.read();
    if (done) return text + decoder.decode();
    size += value.byteLength;
    if (size > max) {
      await reader.cancel().catch(() => undefined);
      return null;
    }
    text += decoder.decode(value, { stream: true });
  }
}

const parseObject = (text: string): Json | null => {
  try {
    const value = JSON.parse(text);
    return value && typeof value === "object" && !Array.isArray(value) ? value : null;
  } catch {
    return null;
  }
};

/**
 * Reads the conversations that have finished and records what was kept. Safe to
 * run twice: one already recorded at the same length is not read again, and one
 * picked up again on WhatsApp adds only what is new. A conversation that cannot
 * be read is left for the next look, and the rest still go through.
 */
/** The voice provider said no: its status and its own short code for why, and nothing else it said. */
export class ProviderRefused extends Error {
  readonly why: string;
  constructor(readonly status: number, why: unknown) {
    super("voice provider refused");
    this.why = typeof why === "string" && /^[a-z_]{1,60}$/.test(why) ? why : "";
  }
}

async function collect({ config, rpc, provider, now }: LineDeps): Promise<{ recorded: number; failed: number }> {
  const seconds = now() / 1000;
  const known = (await rpc("known_conversations", {})).known as Record<string, number | null> ?? {};
  let recorded = 0;
  let failed = 0;
  for (const agentId of config.agentIds) {
    const listed = await provider.list(agentId, Math.floor(seconds - COLLECT_SECONDS)).catch(async (error) => {
      const why = error instanceof ProviderRefused ? `${error.status} ${error.why}`.trim() : "unreachable";
      await rpc("record_read", { good: false, why });
      throw error;
    });
    const fresh = listed.filter(({ conversation_id: id, call_duration_secs: length }) =>
      typeof id === "string" && CONVERSATION_ID.test(id) && !(typeof length === "number" && known[id] === length));
    for (const { conversation_id: id } of fresh.slice(0, COLLECT_MAX)) {
      try {
        const conversation = readConversation(await provider.read(id as string), config.agentIds, seconds);
        if (!conversation) continue;
        await rpc("record_conversation", {
          provider_conversation_id: conversation.conversationId,
          channel: conversation.channel,
          started_at: conversation.startedAt,
          seconds: conversation.seconds,
          caller_hash: conversation.caller && await hmacIdentifier(config.salt, conversation.caller),
          wants_krish: conversation.wantsKrish,
          /* The code tells a line already here from a new one when a WhatsApp
             conversation is picked up again and read a second time. */
          lines: await Promise.all(conversation.lines.map(async (line) => ({ ...line, code: await hmacIdentifier(config.salt, `line:${line.line}`) }))),
        });
        recorded++;
      } catch {
        failed++;
      }
    }
  }
  if (failed) console.error("[mindmake-line] conversations not read", failed);
  /* One that can never be read does not count as a stop while others arrive. */
  await rpc("record_read", failed && !recorded ? { good: false, why: "conversations_unread" } : { good: true });
  return { recorded, failed };
}

const bearer = async (request: Request, secret: string): Promise<boolean> => {
  const supplied = /^Bearer (.+)$/.exec(request.headers.get("authorization") ?? "")?.[1] ?? "";
  return sameText(await sha256Hex(secret), await sha256Hex(supplied));
};

/** Control Center: make a private link, read one leader's lines, or the totals. */
async function service(action: string, request: Request, { config, rpc }: LineDeps): Promise<Response> {
  if (!await bearer(request, config.serviceToken)) return refuse("not_authorised", 401);
  if (request.method !== "POST") return refuse("method_not_allowed", 405);
  if (action === "counts") return respond({ success: true, ...await rpc("counts", {}) }, 200);
  const body = parseObject(await readBody(request, BODY_MAX_BYTES) ?? "");

  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  const firstName = typeof body?.first_name === "string" ? body.first_name.trim() : "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 || firstName.length > 40) return refuse("invalid_input", 400);
  const emailHash = await hmacIdentifier(config.salt, email);
  const found = action === "lines"
    ? await rpc("get_lines", { email_hash: emailHash })
    : await rpc("create_invite", { email_hash: emailHash, first_name: firstName || null });
  if (found.outcome === "closed") return respond({ success: true, link: null }, 200);
  const token = await lineToken(String(found.id), Math.floor(Date.parse(String(found.expires_at)) / 1000), config.tokenSecret);
  /* The link is handed back to whoever asked. Nothing is sent from here. */
  const { id: _id, outcome: _outcome, ...rest } = found;
  return respond({ success: true, link: `${LINK_BASE}#${token}`, ...rest }, 200);
}

async function page(action: string, request: Request, deps: LineDeps): Promise<Response> {
  const { config, rpc } = deps;
  const origin = request.headers.get("origin")?.trim() ?? "";
  if (!config.origins.includes(origin)) return refuse("origin_not_allowed", 403);
  if (request.method === "OPTIONS") return respond({ success: true }, 200, origin);
  if (request.method !== "POST") return refuse("method_not_allowed", 405, origin, { Allow: "POST, OPTIONS" });

  const now = deps.now();
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!deps.within(`ip:${await hmacIdentifier(config.salt, ip)}`, RATE_MAX, now)) return refuse("too_many_requests", 429, origin, { "Retry-After": "600" });

  const body = parseObject(await readBody(request, BODY_MAX_BYTES) ?? "");
  if (!body) return refuse("invalid_input", 400, origin);
  const link = await verifyLineToken(body.token, config.tokenSecret, now / 1000);
  if ("error" in link) return refuse(link.error, link.error === "link_expired" ? 410 : 403, origin);
  if (!deps.within(`invite:${link.id}`, RATE_MAX, now)) return refuse("too_many_requests", 429, origin, { "Retry-After": "600" });
  const invite = { invite_id: link.id };

  if (action === "close") {
    await rpc("close_invite", invite);
    return respond({ success: true, closed: true }, 200, origin);
  }

  if (action === "accept") {
    if (body.consent !== LINE_CONSENT_VERSION) return refuse("invalid_input", 400, origin);
    const caller = normaliseCaller(body.phone);
    if (body.phone && !caller) return refuse("phone_invalid", 422, origin);
    const done = await rpc("accept_invite", { ...invite, consent_version: LINE_CONSENT_VERSION, caller_hash: caller && await hmacIdentifier(config.salt, caller) });
    if (done.outcome === "closed") return refuse("link_closed", 410, origin);
  }

  if (action === "answer") {
    const answer = (["keep", "leave_out", "change"] as const).find((name) => name === body.answer);
    if (!answer || typeof body.lineId !== "string" || !UUID.test(body.lineId)) return refuse("invalid_input", 400, origin);
    const words = answer === "change" ? cleanLine(body.words) : null;
    if (answer === "change" && !words) return refuse("line_refused", 422, origin);
    const done = await rpc("answer_line", { ...invite, line_id: body.lineId, answer, words, answered_on: "web" });
    if (done.outcome === "closed") return refuse("link_closed", 410, origin);
  }

  /* "Show me my lines" looks for conversations that have just finished, so
     nobody waits for the ten-minute job. If that fails, what is here still shows. */
  if (action === "view" && body.look === true && deps.within("collect", COLLECT_PRESSES, now)) {
    await collect(deps).catch(() => console.error("[mindmake-line] look failed"));
  }

  /* Every press answers with the page as it now stands. */
  const found = await rpc("get_lines", invite);
  if (found.outcome !== "found") return refuse("link_closed", 410, origin);
  const lines = (found.lines as LineView["lines"]).map(({ id, line, state }) => ({ id, line, state }));
  const view: LineView = {
    success: true,
    consented: found.consented === true,
    expiresAt: String(found.expires_at),
    offersWhatsapp: Boolean(config.whatsapp),
    phone: found.consented ? config.phone : "",
    whatsapp: found.consented ? config.whatsapp : "",
    lines,
  };
  return respond(view, 200, origin);
}

export async function handleLine(request: Request, deps: LineDeps): Promise<Response> {
  const { config } = deps;
  if (!config.enabled) return refuse("not_found", 404);
  const action = new URL(request.url).searchParams.get("action") ?? "";
  if (!["view", "accept", "answer", "close", "collect", "health", "invite", "lines", "counts"].includes(action)) return refuse("not_found", 404);
  if ([config.tokenSecret, config.serviceToken, config.salt].some((secret) => secret.length < 32)) {
    console.error("[mindmake-line] configuration is missing");
    return refuse("service_unavailable", 503);
  }
  try {
    /* Anybody may ask whether finished conversations are being read: yes or no, and nothing else. */
    if (action === "health") {
      const reading = (await deps.rpc("reading", {})).reading === true;
      return respond({ success: reading, reading }, reading ? 200 : 503);
    }
    if (action === "collect") {
      if (!config.cronSecret || !sameText(await sha256Hex(config.cronSecret), await sha256Hex(request.headers.get("x-mindmake-cron-secret") ?? ""))) return refuse("not_authorised", 401);
      return respond({ success: true, ...await collect(deps) }, 200);
    }
    if (action === "invite" || action === "lines" || action === "counts") return await service(action, request, deps);
    return await page(action, request, deps);
  } catch (error) {
    /* The operation's name only: never what was in it. */
    console.error("[mindmake-line] failed", action);
    /* The job's own record then says why nothing is arriving. */
    if (action === "collect" && error instanceof ProviderRefused) return respond({ success: false, error: "voice_provider_refused", status: error.status, why: error.why }, 502);
    const origin = request.headers.get("origin")?.trim() ?? "";
    return refuse("service_unavailable", 503, config.origins.includes(origin) ? origin : null);
  }
}
