/**
 * V2 request and confirmation endpoint for the private Mindmake brief.
 *
 * The browser supplies identifiers only. Company research, every narrative
 * sentence and all three emails are created by trusted server code.
 */

import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient, type SupabaseClient } from "https://esm.sh/@supabase/supabase-js@2";
import { assembleDossier } from "../_shared/enrich/orchestrate.ts";
import type { Dossier } from "../_shared/enrich/types.ts";
import { sendResendEmail, toBase64 } from "../_shared/http/resend.ts";
import { verifyTailoredChoice } from "../_shared/lead/choiceSignature.ts";
import { readLineFor, readLineOpen, readPublication } from "../_shared/publication.ts";
import {
  BODY_LIMIT_BYTES,
  BriefValidationError,
  confirmedBriefResponse,
  createStoredBrief,
  deepBriefFromStore,
  deliveryIdempotencyKey,
  hmacIdentifier,
  parseMindmakeBriefRequest,
  payloadHash,
  renderOperatorEmail,
  confirmLinkUrl,
  renderVerificationEmail,
  renderVisitorEmail,
  safeAttachmentName,
  talkRefOf,
  verificationRequiredResponse,
  type DeepBriefIn,
  type DeliveryKind,
  type DeliveryState,
  type MindmakeBriefConfirmActionV2,
  type MindmakeBriefRequestActionV2,
  type StoredBrief,
  type StoredCompanyResearch,
} from "./core.ts";

const RPC_NAME = "mindmake_brief_rpc";
const RPC_STALE_SECONDS = 120;
const ALLOWED_REQUEST_HEADERS = "authorization, x-client-info, apikey, content-type";

type AdminClient = SupabaseClient;

interface RuntimeConfig {
  supabaseUrl: string;
  serviceRoleKey: string;
  rateLimitSalt: string;
  verificationSecret: string;
  from: string;
  operatorEmail: string;
  allowedOrigins: ReadonlySet<string>;
  /** The site the confirm link opens (MINDMAKE_PUBLIC_URL's origin). */
  publicOrigin: string;
}

interface BriefRow {
  id: string;
  created_at: string;
  request_id: string;
  request_payload_sha256: string;
  email: string;
  company_domain: string;
  pressure_id: MindmakeBriefRequestActionV2["choices"]["pressureId"];
  returned_time_id: MindmakeBriefRequestActionV2["choices"]["returnedTimeId"];
  entry_route: MindmakeBriefRequestActionV2["choices"]["entryRoute"];
  utm_source: string | null;
  utm_medium: "referral" | null;
  /* Migration 20261208120000: who the brief is for, the door it came from and
     its payment ref. Null on rows made before it (or before the browser sent
     them); undefined until the migration is applied. */
  first_name?: string | null;
  last_name?: string | null;
  division?: string | null;
  from_source?: string | null;
  from_ref?: string | null;
  /* The surface of that door (src=, such as audit). */
  from_surface?: string | null;
  talk_ref?: string | null;
  publication_requested: boolean;
  consent_wording_version: MindmakeBriefRequestActionV2["consent"]["wordingVersion"];
  company_research: StoredCompanyResearch | null;
  assembly_state: "pending" | "sending" | "ready" | "failed";
  verification_nonce: string;
  verification_code_hash: string;
  verification_expires_at: string;
  verified_at: string | null;
  verification_delivery: DeliveryState;
  visitor_delivery: DeliveryState;
  operator_delivery: DeliveryState;
}

interface RpcEnvelope {
  outcome: string;
  row?: BriefRow;
  claim_token?: string;
}

class PayloadTooLargeError extends Error {}
class InvalidJsonError extends Error {}
class ConfigurationError extends Error {}
class StorageError extends Error {}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const isEmail = (value: string | undefined): value is string =>
  Boolean(value && value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value));

const isSafeSender = (value: string | undefined): value is string =>
  Boolean(
    value
    && value.length <= 320
    && !/[\r\n]/.test(value)
    && /^[^<>]{1,100}<[^\s@]+@[^\s@]+\.[^\s@]+>$/.test(value),
  );

const isAllowedUrl = (url: URL): boolean =>
  url.protocol === "https:"
  || ((url.hostname === "localhost" || url.hostname === "127.0.0.1") && url.protocol === "http:");

function readRequiredEnv(name: string): string {
  const value = Deno.env.get(name)?.trim();
  if (!value) throw new ConfigurationError(`${name} is missing`);
  return value;
}

function loadRuntimeConfig(): RuntimeConfig {
  const supabaseUrl = readRequiredEnv("SUPABASE_URL");
  const serviceRoleKey = readRequiredEnv("SUPABASE_SERVICE_ROLE_KEY");
  const rateLimitSalt = readRequiredEnv("MINDMAKE_RATE_LIMIT_SALT");
  const verificationSecret = readRequiredEnv("MINDMAKE_VERIFICATION_SECRET");
  const resendKey = readRequiredEnv("RESEND_API_KEY");
  const from = readRequiredEnv("MINDMAKE_BRIEF_FROM");
  const operatorEmail = readRequiredEnv("MINDMAKE_OPERATOR_EMAIL").toLowerCase();
  const publicUrlValue = readRequiredEnv("MINDMAKE_PUBLIC_URL");
  const allowedOriginValue = readRequiredEnv("MINDMAKE_ALLOWED_ORIGINS");

  let serviceUrl: URL;
  let publicUrl: URL;
  try {
    serviceUrl = new URL(supabaseUrl);
    publicUrl = new URL(publicUrlValue);
  } catch {
    throw new ConfigurationError("A configured URL is invalid");
  }
  if (!isAllowedUrl(serviceUrl) || !isAllowedUrl(publicUrl)) {
    throw new ConfigurationError("Configured URLs must use HTTPS outside local development");
  }
  if (publicUrl.username || publicUrl.password || publicUrl.search || publicUrl.hash) {
    throw new ConfigurationError("MINDMAKE_PUBLIC_URL must be a fixed public URL");
  }
  if (serviceRoleKey.length < 32 || rateLimitSalt.length < 32 || verificationSecret.length < 32) {
    throw new ConfigurationError("Server keys and salts are too short");
  }
  if (rateLimitSalt === verificationSecret) {
    throw new ConfigurationError("Rate and verification secrets must be independent");
  }
  if (!resendKey.startsWith("re_") || !isSafeSender(from) || !isEmail(operatorEmail)) {
    throw new ConfigurationError("Email delivery configuration is invalid");
  }

  const allowedOrigins = new Set<string>();
  for (const candidate of allowedOriginValue.split(",").map((item) => item.trim()).filter(Boolean)) {
    let parsed: URL;
    try {
      parsed = new URL(candidate);
    } catch {
      throw new ConfigurationError("MINDMAKE_ALLOWED_ORIGINS contains an invalid origin");
    }
    if (
      !isAllowedUrl(parsed)
      || parsed.origin !== candidate
      || parsed.pathname !== "/"
      || parsed.search
      || parsed.hash
      || parsed.username
      || parsed.password
    ) {
      throw new ConfigurationError("MINDMAKE_ALLOWED_ORIGINS must contain exact origins only");
    }
    allowedOrigins.add(candidate);
  }
  if (!allowedOrigins.size || !allowedOrigins.has(publicUrl.origin)) {
    throw new ConfigurationError("The fixed public URL must be in MINDMAKE_ALLOWED_ORIGINS");
  }

  return {
    supabaseUrl: serviceUrl.origin,
    serviceRoleKey,
    rateLimitSalt,
    verificationSecret,
    from,
    operatorEmail,
    allowedOrigins,
    publicOrigin: publicUrl.origin,
  };
}

const corsHeaders = (origin: string): Record<string, string> => ({
  "Access-Control-Allow-Origin": origin,
  "Access-Control-Allow-Headers": ALLOWED_REQUEST_HEADERS,
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Max-Age": "600",
  "Vary": "Origin",
});

const responseJson = (
  body: unknown,
  status: number,
  origin: string | null,
  extraHeaders: Record<string, string> = {},
): Response => new Response(JSON.stringify(body), {
  status,
  headers: {
    ...(origin ? corsHeaders(origin) : { Vary: "Origin" }),
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    ...extraHeaders,
  },
});

async function readJsonWithLimit(request: Request): Promise<unknown> {
  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(contentLength) && contentLength > BODY_LIMIT_BYTES) {
    throw new PayloadTooLargeError();
  }
  if (!request.body) throw new InvalidJsonError();

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      if (!value) continue;
      total += value.byteLength;
      if (total > BODY_LIMIT_BYTES) {
        await reader.cancel();
        throw new PayloadTooLargeError();
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  try {
    return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
  } catch {
    throw new InvalidJsonError();
  }
}

const getClientIdentifier = (request: Request): string => {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (forwarded) return forwarded.slice(0, 64);
  const cfIp = request.headers.get("cf-connecting-ip")?.trim();
  if (cfIp) return cfIp.slice(0, 64);
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp.slice(0, 64);
  return "unavailable";
};

async function callRpc(
  admin: AdminClient,
  operation: string,
  payload: Record<string, unknown>,
): Promise<RpcEnvelope> {
  const { data, error } = await admin.rpc(RPC_NAME, {
    p_operation: operation,
    p_payload: payload,
  });
  if (error || !isRecord(data) || typeof data.outcome !== "string") {
    console.error(`[mindmake-brief] ${operation} RPC failed`);
    throw new StorageError();
  }
  return data as unknown as RpcEnvelope;
}

const requireRow = (envelope: RpcEnvelope): BriefRow => {
  if (!envelope.row || typeof envelope.row.id !== "string") throw new StorageError();
  return envelope.row;
};

async function deriveVerificationCode(
  secret: string,
  requestId: string,
  nonce: string,
): Promise<string> {
  const digest = await hmacIdentifier(secret, `mindmake-code:${requestId}:${nonce}`);
  const value = Number.parseInt(digest.slice(0, 13), 16) % 1_000_000;
  return value.toString().padStart(6, "0");
}

const verificationCodeHash = (
  secret: string,
  requestId: string,
  email: string,
  code: string,
): Promise<string> => hmacIdentifier(
  secret,
  `mindmake-code-check:${requestId}:${email}:${code}`,
);

const cleanResearchText = (value: unknown, max: number): string | null => {
  if (typeof value !== "string") return null;
  const clean = value.replace(/[\r\n\t]+/g, " ").replace(/\s{2,}/g, " ").trim();
  if (!clean) return null;
  return clean.slice(0, max);
};

const fallbackCompanyName = (domain: string): string => {
  const root = domain.split(".")[0]?.replace(/[-_]+/g, " ").trim() || domain;
  return root.replace(/\b\w/g, (letter) => letter.toUpperCase()).slice(0, 160);
};

/* The read must land as a written statement. The synthesis prompt already
   forbids questions and invitations to correct, but models drift; any
   sentence that asks the visitor something is dropped rather than sent. */
const declarativeOnly = (value: string | null): string | null => {
  if (!value) return null;
  const sentences = value.match(/[^.!?]+[.!?]+["')\]]*\s*|[^.!?]+$/g) ?? [];
  const kept = sentences
    .map((sentence) => sentence.trim())
    .filter((sentence) =>
      sentence.length > 0
      && !sentence.includes("?")
      && !/\b(tell me|let me know|correct me|if I(?:'| a)m (?:wrong|off))\b/i.test(sentence)
    );
  const joined = kept.join(" ").trim();
  return joined.length ? joined : null;
};

function researchFromDossier(domain: string, dossier: Dossier | null): StoredCompanyResearch {
  const name = cleanResearchText(dossier?.identity.name, 160) ?? fallbackCompanyName(domain);
  const liveRead = declarativeOnly(cleanResearchText(
    dossier?.synthesis
      ?? dossier?.understanding.descriptor
      ?? dossier?.understanding.tagline,
    3000,
  ));
  const read = liveRead
    ?? "Mindmake could not verify enough public company detail, so this brief starts with the choices you made about the work.";

  const candidates: string[] = [];
  const add = (prefix: string, value: unknown) => {
    const clean = cleanResearchText(value, Math.max(1, 500 - prefix.length));
    if (clean) candidates.push(`${prefix}${clean}`);
  };
  const descriptor = cleanResearchText(dossier?.understanding.descriptor, 500);
  const tagline = cleanResearchText(dossier?.understanding.tagline, 500);
  if (descriptor && descriptor !== liveRead) add("", descriptor);
  if (tagline && tagline !== liveRead && tagline !== descriptor) add("", tagline);
  add("Industry: ", dossier?.understanding.industry);
  for (const product of dossier?.understanding.products?.slice(0, 3) ?? []) add("Product: ", product);
  for (const item of dossier?.currency.slice(0, 3) ?? []) add("Recent signal: ", item.text);

  const evidence = [...new Set(candidates)].filter((item) => item !== read).slice(0, 8);
  return {
    name,
    read,
    evidence,
    readSource: liveRead ? "live" : "fallback",
  };
}

async function assembleResearch(request: MindmakeBriefRequestActionV2): Promise<StoredCompanyResearch> {
  const result = await assembleDossier({
    domain: request.company.domain,
    depth: "full",
    visitorCountry: "GB",
  });
  return researchFromDossier(request.company.domain, result.dossier);
}

/**
 * The deep brief brief-deep-read wrote for this address and company, if any
 * (Ruling, Krish, 2026-12-17). Found by the same HMAC of the address the
 * brief already uses for its limits, plus the domain, so nothing the browser
 * sends can point a brief at someone else's read. Any failure means no deep
 * brief: the fixed brief goes out exactly as before.
 */
async function deepBriefFor(admin: AdminClient, row: BriefRow, config: RuntimeConfig): Promise<DeepBriefIn | null> {
  try {
    const emailHash = await hmacIdentifier(config.rateLimitSalt, row.email);
    const { data, error } = await admin.rpc("mindmake_deep_read_rpc", {
      p_operation: "latest_brief",
      p_payload: { email_hash: emailHash, domain: row.company_domain },
    });
    if (error || !isRecord(data) || data.outcome !== "found") return null;
    return deepBriefFromStore(data.read, data.brief);
  } catch {
    return null;
  }
}

function storedBriefFromRow(row: BriefRow, tailoredLabel?: string, deep?: DeepBriefIn | null): StoredBrief {
  if (!row.company_research) throw new StorageError();
  const reconstructed = parseMindmakeBriefRequest({
    version: 2,
    action: "request",
    requestId: row.request_id,
    contact: { email: row.email },
    company: { domain: row.company_domain },
    choices: {
      pressureId: row.pressure_id,
      returnedTimeId: row.returned_time_id,
      entryRoute: row.entry_route,
    },
    consent: {
      publicationRequested: row.publication_requested,
      wordingVersion: row.consent_wording_version,
    },
    website: "",
    ...(row.first_name && row.last_name && row.division
      ? { leader: { firstName: row.first_name, lastName: row.last_name, division: row.division } }
      : {}),
    ...(row.from_source
      ? { arrival: {
        from: row.from_source,
        ...(row.from_ref ? { ref: row.from_ref } : {}),
        ...(row.from_surface ? { src: row.from_surface } : {}),
      } }
      : {}),
  });
  if (reconstructed.action !== "request") throw new StorageError();
  return createStoredBrief(reconstructed, row.company_research, tailoredLabel, deep);
}

async function finishDelivery(
  admin: AdminClient,
  rowId: string,
  kind: DeliveryKind,
  claimToken: string,
  result: { ok: boolean; id?: string },
): Promise<void> {
  const envelope = await callRpc(admin, "finish_delivery", {
    row_id: rowId,
    delivery_kind: kind,
    claim_token: claimToken,
    ok: result.ok,
    delivery_id: result.ok ? result.id ?? null : null,
  });
  if (envelope.outcome !== "finished" && envelope.outcome !== "stale_claim") {
    throw new StorageError();
  }
}

async function deliverVerification(
  admin: AdminClient,
  row: BriefRow,
  config: RuntimeConfig,
  tailored?: { id: string; label: string },
): Promise<boolean> {
  const claim = await callRpc(admin, "claim_delivery", {
    row_id: row.id,
    delivery_kind: "verification",
    stale_seconds: RPC_STALE_SECONDS,
  });
  if (claim.outcome !== "claimed") {
    const current = claim.row ?? row;
    return claim.outcome === "not_claimed"
      && (current.verification_delivery === "queued" || current.verification_delivery === "sending");
  }
  if (!claim.claim_token) throw new StorageError();

  const current = requireRow(claim);
  const code = await deriveVerificationCode(
    config.verificationSecret,
    current.request_id,
    current.verification_nonce,
  );
  const expectedHash = await verificationCodeHash(
    config.verificationSecret,
    current.request_id,
    current.email,
    code,
  );
  if (expectedHash !== current.verification_code_hash) throw new StorageError();

  const email = renderVerificationEmail(
    confirmLinkUrl(config.publicOrigin, current.request_id, current.email, code, tailored),
  );
  const result = await sendResendEmail({
    from: config.from,
    to: [current.email],
    reply_to: config.operatorEmail,
    subject: email.subject,
    html: email.html,
    text: email.text,
  }, {
    label: "mindmake-brief:verification",
    idempotencyKey: await deliveryIdempotencyKey(
      "verification",
      `${current.request_id}:${current.verification_nonce}`,
    ),
  });
  await finishDelivery(admin, current.id, "verification", claim.claim_token, result);
  return result.ok;
}

async function deliverBrief(
  admin: AdminClient,
  row: BriefRow,
  kind: "visitor" | "operator",
  brief: StoredBrief,
  config: RuntimeConfig,
): Promise<void> {
  const claim = await callRpc(admin, "claim_delivery", {
    row_id: row.id,
    delivery_kind: kind,
    stale_seconds: RPC_STALE_SECONDS,
  });
  if (claim.outcome !== "claimed") return;
  if (!claim.claim_token) throw new StorageError();

  let result: { ok: boolean; id?: string } = { ok: false };
  try {
    const idempotencyKey = await deliveryIdempotencyKey(kind, row.request_id);
    if (kind === "visitor") {
      /* The Read line (M7), only while Brain Food is sending. A slow or
         failed read leaves it out; it never holds the brief back. */
      const readLine = readLineFor("brief-email", readLineOpen(await readPublication(), Date.now()));
      const email = renderVisitorEmail(brief, readLine);
      result = await sendResendEmail({
        from: config.from,
        to: [row.email],
        reply_to: config.operatorEmail,
        subject: email.subject,
        html: email.html,
        text: email.text,
        attachments: [{
          filename: safeAttachmentName(row.company_domain),
          content: toBase64(email.attachmentHtml),
        }],
      }, { label: "mindmake-brief:visitor", idempotencyKey });
    } else {
      const email = renderOperatorEmail(brief, row.talk_ref ?? await talkRefOf(row.request_id));
      result = await sendResendEmail({
        from: config.from,
        to: [config.operatorEmail],
        reply_to: row.email,
        subject: email.subject,
        html: email.html,
        text: email.text,
      }, { label: "mindmake-brief:operator", idempotencyKey });
    }
  } catch {
    console.error(`[mindmake-brief] ${kind} rendering or delivery failed`);
  }
  await finishDelivery(admin, row.id, kind, claim.claim_token, result);
}

/** Fourteen days, the one follow-up the two-email cap allows. */
const FOLLOW_UP_DAYS = 14;

/**
 * Queues the single day-14 follow-up.
 *
 * Best effort by design: this runs after the visitor's brief has already been
 * accepted, so a queue failure must never turn a delivered brief into a
 * reported failure. The queue's unique constraint on (email, source) means a
 * returning visitor cannot stack a second follow-up, which is what keeps the
 * two-email cap true rather than merely stated.
 */
async function queueFollowUp(admin: AdminClient, email: string, briefId: string): Promise<void> {
  try {
    const sendAfter = new Date(Date.now() + FOLLOW_UP_DAYS * 864e5).toISOString();
    /* M7: the row points at its brief (migration 20261209120000), so the
       day-14 email can name the company and the pressure. Before that
       migration is applied the column is missing, and the row is queued
       without it rather than not at all. */
    const row = { email, source: "brief", send_after: sendAfter };
    let { error } = await admin
      .from("follow_up_queue")
      .upsert({ ...row, brief_request_id: briefId }, { onConflict: "email,source" });
    if (error && /brief_request_id/.test(error.message)) {
      ({ error } = await admin.from("follow_up_queue").upsert(row, { onConflict: "email,source" }));
    }
    if (error) console.error(`[mindmake-brief] follow-up queue failed: ${error.message}`);
  } catch (error) {
    console.error(`[mindmake-brief] follow-up queue threw: ${(error as Error).message}`);
  }
}

async function deliverConfirmedBrief(
  admin: AdminClient,
  row: BriefRow,
  config: RuntimeConfig,
  tailoredLabel?: string,
): Promise<BriefRow> {
  const brief = storedBriefFromRow(row, tailoredLabel, await deepBriefFor(admin, row, config));
  await Promise.all([
    deliverBrief(admin, row, "visitor", brief, config),
    deliverBrief(admin, row, "operator", brief, config),
  ]);
  const finished = requireRow(await callRpc(admin, "get", { row_id: row.id }));
  if (finished.visitor_delivery === "queued") await queueFollowUp(admin, finished.email, finished.id);
  return finished;
}

/**
 * Work that may finish after the response, where the runtime offers it.
 * Supabase's edge runtime keeps a worker alive for a promise handed to
 * `EdgeRuntime.waitUntil`; anywhere else (tests, a local runner) there is no
 * such thing, and the caller does the work in line instead.
 */
declare const EdgeRuntime: { waitUntil(promise: Promise<unknown>): void } | undefined;
function runAfterResponse(work: Promise<unknown>): boolean {
  if (typeof EdgeRuntime === "undefined" || typeof EdgeRuntime?.waitUntil !== "function") return false;
  EdgeRuntime.waitUntil(work);
  return true;
}

/**
 * The company research behind a brief, written to its row. It takes most of
 * half a minute against the outside providers, which is why the code is sent
 * before it (below): the reader opens their email while it runs, and a code
 * confirmed before it is done waits for it (`confirm` answers `not_ready`,
 * which spends no attempt, and the browser asks again).
 */
async function assembleBrief(
  admin: AdminClient,
  row: BriefRow,
  claimToken: string,
  parsed: MindmakeBriefRequestActionV2,
): Promise<BriefRow> {
  try {
    const research = await assembleResearch(parsed);
    createStoredBrief(parsed, research);
    const envelope = await callRpc(admin, "finish_assembly", {
      row_id: row.id,
      claim_token: claimToken,
      ok: true,
      company_research: research,
    });
    if (envelope.outcome !== "finished" && envelope.outcome !== "stale_claim") {
      throw new StorageError();
    }
    return requireRow(envelope);
  } catch (error) {
    await callRpc(admin, "finish_assembly", {
      row_id: row.id,
      claim_token: claimToken,
      ok: false,
      company_research: null,
    }).catch(() => undefined);
    console.error("[mindmake-brief] company research assembly failed");
    throw error instanceof StorageError ? error : new StorageError();
  }
}

async function handleRequestAction(
  admin: AdminClient,
  request: Request,
  parsed: MindmakeBriefRequestActionV2,
  config: RuntimeConfig,
  origin: string,
): Promise<Response> {
  const requestHash = await payloadHash(parsed);
  const ipHash = await hmacIdentifier(config.rateLimitSalt, getClientIdentifier(request));
  const emailHash = await hmacIdentifier(config.rateLimitSalt, parsed.contact.email);
  const rawUserAgent = request.headers.get("user-agent")?.trim();
  const userAgentHash = rawUserAgent
    ? await hmacIdentifier(config.rateLimitSalt, rawUserAgent.slice(0, 500))
    : null;
  if (parsed.choices.tailored) {
    const tailoredValid = await verifyTailoredChoice(
      config.verificationSecret,
      parsed.company.domain,
      parsed.choices.pressureId,
      parsed.choices.tailored.label,
      parsed.choices.tailored.id,
    );
    if (!tailoredValid) {
      return responseJson({ success: false, error: "tailored_choice_invalid" }, 400, origin);
    }
  }

  const proposedNonce = crypto.randomUUID();
  const proposedCode = await deriveVerificationCode(
    config.verificationSecret,
    parsed.requestId,
    proposedNonce,
  );
  const proposedCodeHash = await verificationCodeHash(
    config.verificationSecret,
    parsed.requestId,
    parsed.contact.email,
    proposedCode,
  );

  const envelope = await callRpc(admin, "begin", {
    request_id: parsed.requestId,
    request_payload_sha256: requestHash,
    email: parsed.contact.email,
    company_domain: parsed.company.domain,
    pressure_id: parsed.choices.pressureId,
    returned_time_id: parsed.choices.returnedTimeId,
    entry_route: parsed.choices.entryRoute,
    /* The growth placement, already held to the engine's shape by the parser;
       null when the visit came from none. */
    utm_source: parsed.placement?.source ?? null,
    utm_medium: parsed.placement?.medium ?? null,
    /* Who the brief is for and the door it came through (M4), already held
       to their allowlists by the parser; null when the browser sent none.
       The talk ref is what a payment link carries so Control Center can read
       "paid" from Stripe; it is derived from the request id and names nobody. */
    first_name: parsed.leader?.firstName ?? null,
    last_name: parsed.leader?.lastName ?? null,
    division: parsed.leader?.division ?? null,
    from_source: parsed.arrival?.from ?? null,
    from_ref: parsed.arrival?.ref ?? null,
    from_surface: parsed.arrival?.src ?? null,
    talk_ref: await talkRefOf(parsed.requestId),
    publication_requested: parsed.consent.publicationRequested,
    consent_wording_version: parsed.consent.wordingVersion,
    rate_limit_ip_hash: ipHash,
    rate_limit_email_hash: emailHash,
    user_agent_hash: userAgentHash,
    verification_nonce: proposedNonce,
    verification_code_hash: proposedCodeHash,
    stale_seconds: RPC_STALE_SECONDS,
  });

  if (envelope.outcome === "conflict") {
    return responseJson({ success: false, error: "request_id_conflict" }, 409, origin);
  }
  if (envelope.outcome === "rate_limited") {
    return responseJson(
      { success: false, error: "too_many_requests" },
      429,
      origin,
      { "Retry-After": "3600" },
    );
  }
  if (envelope.outcome === "processing") {
    return responseJson(
      { success: false, error: "request_in_progress" },
      409,
      origin,
      { "Retry-After": "2" },
    );
  }
  if (envelope.outcome === "assembly_failed") throw new StorageError();

  let row = requireRow(envelope);
  if (envelope.outcome === "assemble") {
    if (!envelope.claim_token) throw new StorageError();
    const assembly = assembleBrief(admin, row, envelope.claim_token, parsed);
    /* The code first (the owner, 2026-10-26: "Send the code" had taken 35
       seconds with nothing but a spinner, while this research ran). The code
       email needs only the request and the address, both written by `begin`. */
    if (runAfterResponse(assembly.catch(() => undefined))) {
      const accepted = await deliverVerification(admin, row, config, parsed.choices.tailored);
      if (!accepted) {
        return responseJson({ success: false, error: "verification_delivery_failed" }, 503, origin);
      }
      return responseJson(verificationRequiredResponse(parsed.requestId), 200, origin);
    }
    row = await assembly;
  }

  if (envelope.outcome === "already_confirmed" || row.verified_at) {
    row = await deliverConfirmedBrief(admin, row, config);
    return responseJson(confirmedBriefResponse(row), 200, origin);
  }
  if (row.assembly_state !== "ready") throw new StorageError();

  const accepted = await deliverVerification(admin, row, config, parsed.choices.tailored);
  if (!accepted) {
    return responseJson({ success: false, error: "verification_delivery_failed" }, 503, origin);
  }
  return responseJson(verificationRequiredResponse(parsed.requestId), 200, origin);
}

async function handleConfirmAction(
  admin: AdminClient,
  parsed: MindmakeBriefConfirmActionV2,
  config: RuntimeConfig,
  origin: string,
): Promise<Response> {
  const codeHash = await verificationCodeHash(
    config.verificationSecret,
    parsed.requestId,
    parsed.contact.email,
    parsed.code,
  );
  const envelope = await callRpc(admin, "confirm", {
    request_id: parsed.requestId,
    email: parsed.contact.email,
    verification_code_hash: codeHash,
  });

  if (["invalid", "not_found"].includes(envelope.outcome)) {
    return responseJson({ success: false, error: "verification_invalid" }, 400, origin);
  }
  if (envelope.outcome === "locked") {
    return responseJson(
      { success: false, error: "verification_locked" },
      429,
      origin,
      { "Retry-After": "600" },
    );
  }
  if (envelope.outcome === "expired") {
    return responseJson({ success: false, error: "verification_expired" }, 410, origin);
  }
  if (envelope.outcome === "not_ready") {
    return responseJson(
      { success: false, error: "request_in_progress" },
      409,
      origin,
      { "Retry-After": "2" },
    );
  }
  if (envelope.outcome !== "verified" && envelope.outcome !== "already_confirmed") {
    throw new StorageError();
  }

  const verifiedRow = requireRow(envelope);
  let tailoredLabel: string | undefined;
  if (parsed.tailored) {
    const tailoredValid = await verifyTailoredChoice(
      config.verificationSecret,
      verifiedRow.company_domain,
      verifiedRow.pressure_id,
      parsed.tailored.label,
      parsed.tailored.id,
    );
    if (tailoredValid) tailoredLabel = parsed.tailored.label;
    else console.warn("[mindmake-brief] tailored choice signature failed; using the lens label");
  }
  const row = await deliverConfirmedBrief(admin, verifiedRow, config, tailoredLabel);
  return responseJson(confirmedBriefResponse(row), 200, origin);
}

export async function handleMindmakeBriefRequest(request: Request): Promise<Response> {
  let config: RuntimeConfig;
  try {
    config = loadRuntimeConfig();
  } catch {
    console.error("[mindmake-brief] required runtime configuration is missing or invalid");
    return responseJson({ success: false, error: "service_unavailable" }, 503, null);
  }

  const origin = request.headers.get("origin")?.trim() ?? "";
  if (!config.allowedOrigins.has(origin)) {
    return responseJson({ success: false, error: "origin_not_allowed" }, 403, null);
  }
  if (request.method === "OPTIONS") {
    return responseJson({ success: true }, 200, origin);
  }
  if (request.method !== "POST") {
    return responseJson(
      { success: false, error: "method_not_allowed" },
      405,
      origin,
      { Allow: "POST, OPTIONS" },
    );
  }
  if (!(request.headers.get("content-type") ?? "").toLowerCase().includes("application/json")) {
    return responseJson({ success: false, error: "content_type_not_supported" }, 415, origin);
  }

  try {
    const parsed = parseMindmakeBriefRequest(await readJsonWithLimit(request));
    const admin = createClient(config.supabaseUrl, config.serviceRoleKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    return parsed.action === "request"
      ? await handleRequestAction(admin, request, parsed, config, origin)
      : await handleConfirmAction(admin, parsed, config, origin);
  } catch (error) {
    if (error instanceof PayloadTooLargeError) {
      return responseJson({ success: false, error: "payload_too_large" }, 413, origin);
    }
    if (error instanceof InvalidJsonError) {
      return responseJson({ success: false, error: "invalid_json" }, 400, origin);
    }
    if (error instanceof BriefValidationError) {
      return responseJson(
        { success: false, error: "invalid_input", issues: error.issues },
        400,
        origin,
      );
    }
    if (error instanceof StorageError) {
      console.error("[mindmake-brief] storage operation failed");
      return responseJson({ success: false, error: "service_unavailable" }, 503, origin);
    }
    console.error("[mindmake-brief] unexpected failure");
    return responseJson({ success: false, error: "service_unavailable" }, 503, origin);
  }
}

serve(handleMindmakeBriefRequest);
