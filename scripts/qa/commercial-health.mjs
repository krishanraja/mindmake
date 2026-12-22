// Node 22.18+. Local only. Pipe one minimised JSON snapshot to stdin.
// The operator can locate a finding by array index. Never emit row contents,
// totals or identifiers. A non-zero exit means review the snapshot privately.
// Input { as_of, briefs, handoffs, receipts }. See commercial-health.test.ts
// for the minimal projections. Use ISO timestamps with an explicit offset.
// Briefs come from private.mindmake_brief_requests. Never bring email, codes,
// company research, call text or other personal details into this check.
// For assembly failures, let the visitor's valid Confirm reclaim the work.
// For handoff_reconcile and operator_exhausted, check provider acceptance
// privately, including hourly suppression. No automatic or manual blind replay.
// For offer_stale, rebuild locally from the approved src/lib/offer.ts.
// Rollback: stop running this check. No writes, network calls or schedules.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { offerJson, offerJsonPath } from "../build-offer-json.mjs";

const minute = 60_000;
const fourWeeks = 28 * 24 * 60 * minute;
const record = value => value !== null && typeof value === "object" && !Array.isArray(value);
const instant = value => typeof value === "string" && /T.*(Z|[+-]\d\d:\d\d)$/.test(value)
  ? Date.parse(value) : NaN;

// Fixture projection only. Control Center revenue_events owns the actual metric.
// Join Stripe settlement time and actual amount received to the purchase.
// kit_purchases.created_at and default amount_cents are NOT payment evidence.
// Require a snapshot of current status, not a stream of historical transitions.
// A refund wins in either arrival order. Conflicts suppress the whole estimate.
export function settledCash(receipts, asOf) {
  if (!Array.isArray(receipts) || !Number.isFinite(asOf)) return null;
  const paid = new Map(), sessions = new Map(), refunded = new Set();
  for (const row of receipts) {
    if (!record(row)) return null;
    const { payment_intent: intent, session_id: session, status } = row;
    if (typeof intent !== "string") return null;
    if (/^(member|founding)_cs_/.test(intent)) continue;
    if (!/^pi_[a-zA-Z0-9_]+$/.test(intent)) return null;
    // Do not interpret a partial or contradictory refund as a gross receipt.
    if (row.amount_refunded !== undefined) {
      const amount = row.amount_refunded;
      if (!Number.isSafeInteger(amount) || amount < 0) return null;
      if (status === "refunded" ? amount === 0 || amount !== row.amount_received : amount !== 0) return null;
    }
    if (status === "refunded") {
      refunded.add(intent);
      continue;
    }
    if (status === "pending" || status === "declined") continue;
    const time = instant(row.settled_at);
    const cents = row.amount_received;
    if (status !== "paid" || row.currency !== "usd" || !Number.isSafeInteger(cents) || cents <= 0 ||
        !Number.isFinite(time) || time > asOf || typeof session !== "string" || !/^cs_[\w]+$/.test(session)) return null;
    const previous = paid.get(intent);
    if ((sessions.has(session) && sessions.get(session) !== intent) ||
        (previous && (previous.time !== time || previous.cents !== cents || previous.session !== session))) return null;
    sessions.set(session, intent);
    paid.set(intent, { session, cents, time });
  }
  let usdCents = 0, count = 0;
  for (const [intent, { cents, time }] of paid) {
    if (refunded.has(intent) || time <= asOf - fourWeeks) continue;
    usdCents += cents;
    count++;
  }
  return Number.isSafeInteger(usdCents) ? { count, usdCents } : null;
}

// Mirrors the timing and claim limits in 20261222110000_mindmake_lead_recovery.
// Visitor retries belong to Confirm. Only the operator notice is also retried
// by send-follow-ups. Reconcile missing acknowledgements before manual action.
function briefIssue(row, asOf) {
  if (!record(row)) return "quarantine";
  const age = asOf - instant(row.created_at);
  if (!(age >= 0)) return "quarantine";
  if (row.assembly_state !== "ready") {
    if (row.verified_at !== null) return "quarantine";
    if (row.assembly_state === "failed") return "assembly_failed";
    if (!["pending", "sending"].includes(row.assembly_state)) return "quarantine";
    const elapsed = row.assembly_state === "pending" ? age : asOf - instant(row.assembly_attempted_at);
    if (!(elapsed >= 0 && elapsed <= age)) return "quarantine";
    return elapsed >= 2 * minute ? "assembly_stalled" : null;
  }
  if (row.verified_at === null) {
    if (row.verification_delivery === "queued") return null; // Await the visitor.
    if (!["failed", "pending", "sending"].includes(row.verification_delivery)) return "quarantine";
    return age > 5 * minute ? "confirmation_unsent" : null;
  }
  const verifiedAge = asOf - instant(row.verified_at);
  if (!(verifiedAge >= 0 && verifiedAge <= age)) return "quarantine";
  return ["visitor", "operator"].map(kind => deliveryIssue(row, kind, asOf, verifiedAge));
}

function deliveryIssue(row, kind, asOf, verifiedAge) {
  const attempts = row[kind + "_attempts"];
  const state = row[kind + "_delivery"];
  if (!Number.isInteger(attempts) || attempts < 0 || attempts > 3 ||
      !["pending", "queued", "failed", "sending"].includes(state)) return "quarantine";
  if (verifiedAge <= 5 * minute || state === "queued") return null;
  if (state === "sending") {
    const elapsed = asOf - instant(row[kind + "_attempted_at"]);
    if (!(elapsed >= 0 && elapsed <= verifiedAge)) return "quarantine";
    return elapsed < 2 * minute ? null : kind + "_reconcile";
  }
  return kind + (attempts === 3 ? "_exhausted" : "_unsent");
}

// mindmake_personal_reads, handoffs only. A null marker can mean refusal,
// rate limiting or a failed marker write. Never infer permission to resend.
function handoffIssue(row, asOf) {
  if (!record(row) || !row.handoff_reason || typeof row.handoff_reason !== "string") return "quarantine";
  const created = instant(row.created_at);
  if (!(created <= asOf)) return "quarantine";
  if (row.notice_sent_at === null) return asOf - created > 5 * minute ? "handoff_reconcile" : null;
  const sent = instant(row.notice_sent_at);
  return sent >= created && sent <= asOf ? null : "quarantine";
}

export function diagnose(snapshot, offerBytes, now = Date.now()) {
  const alerts = [];
  if (offerBytes !== offerJson()) alerts.push({ issue: "offer_stale" });
  const asOf = instant(snapshot?.as_of);
  // Local freshness budget. A stale snapshot cannot establish a healthy queue.
  if (!(now >= asOf && now - asOf <= 15 * minute)) return [...alerts, { issue: "snapshot_stale_or_missing" }];
  for (const [source, check] of [["briefs", briefIssue], ["handoffs", handoffIssue]]) {
    const rows = snapshot[source];
    if (!Array.isArray(rows)) alerts.push({ source, issue: "source_missing" });
    else rows.forEach((row, index) => {
      for (const issue of new Set([check(row, asOf)].flat())) {
        if (issue) alerts.push({ source, index, issue });
      }
    });
  }
  if (!settledCash(snapshot.receipts, asOf)) alerts.push({ issue: "receipts_quarantined" });
  return alerts;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  let snapshot, offer;
  try { snapshot = JSON.parse(readFileSync(0, "utf8")); } catch { /* Fail closed without echoing input. */ }
  try { offer = readFileSync(offerJsonPath, "utf8"); } catch { /* Missing offer is stale. */ }
  const alerts = diagnose(snapshot, offer);
  console.log(JSON.stringify({ alerts }));
  process.exitCode = alerts.length ? 1 : 0;
}
