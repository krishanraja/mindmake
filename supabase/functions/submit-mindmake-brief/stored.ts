/**
 * A stored brief, back from its row: what the confirm path and the daily
 * send-follow-ups run both need to write the operator's notice. No Deno
 * global and no database client of its own, so it is tested from the app's
 * suite (src/test/lead-recovery.test.ts).
 */

import { sendResendEmail } from "../_shared/http/resend.ts";
import {
  createStoredBrief,
  deepBriefFromStore,
  deliveryIdempotencyKey,
  hmacIdentifier,
  parseMindmakeBriefRequest,
  renderOperatorEmail,
  talkRefOf,
  type DeepBriefIn,
  type DeliveryState,
  type MindmakeBriefRequestActionV2,
  type StoredBrief,
  type StoredCompanyResearch,
} from "./core.ts";

/** The one method of the service-role client these helpers use. */
export interface RpcClient {
  rpc(name: string, args: Record<string, unknown>): PromiseLike<{ data: unknown; error: { message: string } | null }>;
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

export interface BriefRow {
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

/** The database gives an operator notice three tries (claim_delivery). */
const OPERATOR_MAX_ATTEMPTS = 3;
const OPERATOR_BATCH = 20;
const STALE_SECONDS = 120;

/**
 * The deep brief brief-deep-read wrote for this address and company, if any
 * (Ruling, Krish, 2026-12-17). Found by the same HMAC of the address the
 * brief already uses for its limits, plus the domain, so nothing the browser
 * sends can point a brief at someone else's read. Any failure means no deep
 * brief: the fixed brief goes out exactly as before.
 */
export async function deepBriefFor(client: RpcClient, row: BriefRow, rateLimitSalt: string): Promise<DeepBriefIn | null> {
  try {
    const emailHash = await hmacIdentifier(rateLimitSalt, row.email);
    const { data, error } = await client.rpc("mindmake_deep_read_rpc", {
      p_operation: "latest_brief",
      p_payload: { email_hash: emailHash, domain: row.company_domain },
    });
    if (error || !isRecord(data) || data.outcome !== "found") return null;
    return deepBriefFromStore(data.read, data.brief);
  } catch {
    return null;
  }
}

export function storedBriefFromRow(row: BriefRow, tailoredLabel?: string, deep?: DeepBriefIn | null): StoredBrief {
  if (!row.company_research) throw new Error("The brief has no research");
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
  if (reconstructed.action !== "request") throw new Error("The stored brief is not a request");
  return createStoredBrief(reconstructed, row.company_research, tailoredLabel, deep);
}

/** The operator's notice for one confirmed brief: to the operator, never the visitor. */
export async function sendOperatorNotice(
  row: BriefRow,
  brief: StoredBrief,
  config: { from: string; operatorEmail: string },
): Promise<{ ok: boolean; id?: string }> {
  const email = renderOperatorEmail(brief, row.talk_ref ?? await talkRefOf(row.request_id));
  return await sendResendEmail({
    from: config.from,
    to: [config.operatorEmail],
    reply_to: row.email,
    subject: email.subject,
    html: email.html,
    text: email.text,
  }, { label: "mindmake-brief:operator", idempotencyKey: await deliveryIdempotencyKey("operator", row.request_id) });
}

/**
 * Takes over a brief whose research failed or stopped, for the visitor whose
 * confirm link just proved the address. Null when it is still running, or
 * when the database does not have the routine yet.
 */
export async function claimStalledBrief(
  client: RpcClient,
  payload: { request_id: string; email: string; verification_code_hash: string; stale_seconds: number },
): Promise<{ row: BriefRow; claimToken: string } | null> {
  const { data, error } = await client.rpc("mindmake_brief_claim_stalled", { p_payload: payload });
  if (error) {
    console.error("[mindmake-brief] stalled research could not be claimed", error.message);
    return null;
  }
  if (!isRecord(data) || data.outcome !== "claimed" || typeof data.claim_token !== "string" || !isRecord(data.row)) return null;
  return { row: data.row as unknown as BriefRow, claimToken: data.claim_token };
}

/**
 * The daily second and third try at an operator notice that was refused, so a
 * confirmed lead never waits on the visitor pressing Confirm again. Same
 * claim, same key, same limit of three as the confirm path. A brief still
 * unannounced afterwards is one error line, by its talk_ref, which names
 * nobody. Never throws: the follow-ups after it must still go.
 */
export async function resendOperatorNotices(
  client: RpcClient,
  config: { from: string; operatorEmail: string; rateLimitSalt?: string },
): Promise<{ sent: number; undelivered: number } | null> {
  const due = await client.rpc("mindmake_brief_operator_unsent", { p_limit: OPERATOR_BATCH });
  if (due.error || !Array.isArray(due.data)) {
    console.error("[mindmake-brief] unsent operator notices could not be read", due.error?.message ?? "invalid");
    return null;
  }
  let sent = 0;
  const undelivered: string[] = [];
  for (const item of due.data as Array<{ row_id: string; talk_ref: string; attempts: number }>) {
    let ok = false;
    try {
      ok = item.attempts < OPERATOR_MAX_ATTEMPTS && await retryOperatorNotice(client, item.row_id, config);
    } catch (error) {
      console.error("[mindmake-brief] operator notice retry failed", (error as Error).message);
    }
    if (ok) sent += 1;
    else undelivered.push(item.talk_ref);
  }
  if (undelivered.length) {
    console.error(`[mindmake-brief] confirmed briefs with no operator notice: ${undelivered.length} (${undelivered.join(", ")})`);
  }
  return { sent, undelivered: undelivered.length };
}

async function retryOperatorNotice(
  client: RpcClient,
  rowId: string,
  config: { from: string; operatorEmail: string; rateLimitSalt?: string },
): Promise<boolean> {
  const rpc = async (operation: string, payload: Record<string, unknown>) => {
    const { data, error } = await client.rpc("mindmake_brief_rpc", { p_operation: operation, p_payload: payload });
    if (error || !isRecord(data)) throw new Error(`${operation} RPC failed`);
    return data;
  };
  const claim = await rpc("claim_delivery", { row_id: rowId, delivery_kind: "operator", stale_seconds: STALE_SECONDS });
  if (claim.outcome !== "claimed" || !isRecord(claim.row)) {
    return isRecord(claim.row) && claim.row.operator_delivery === "queued";
  }
  const row = claim.row as unknown as BriefRow;
  let result: { ok: boolean; id?: string } = { ok: false };
  try {
    const deep = config.rateLimitSalt ? await deepBriefFor(client, row, config.rateLimitSalt) : null;
    result = await sendOperatorNotice(row, storedBriefFromRow(row, undefined, deep), config);
  } catch (error) {
    console.error("[mindmake-brief] operator rendering failed", (error as Error).message);
  }
  await rpc("finish_delivery", {
    row_id: rowId,
    delivery_kind: "operator",
    claim_token: claim.claim_token,
    ok: result.ok,
    delivery_id: result.ok ? result.id ?? null : null,
  });
  return result.ok;
}
