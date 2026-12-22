import { afterEach, describe, expect, it, vi } from "vitest";
import { webcrypto } from "node:crypto";
import { offerJson } from "../build-offer-json.mjs";
import { diagnose, settledCash } from "./commercial-health.mjs";
import { resendOperatorNotices } from "../../supabase/functions/submit-mindmake-brief/stored";
import { sendResendEmail } from "../../supabase/functions/_shared/http/resend";

vi.mock("../../supabase/functions/_shared/http/resend", () => ({ sendResendEmail: vi.fn() }));
afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

const now = Date.parse("2026-12-22T12:00:00Z");
const ago = (minutes: number) => new Date(now - minutes * 60_000).toISOString();
const clean = { as_of: ago(0), briefs: [], handoffs: [], receipts: [] };
const confirmed = {
  created_at: ago(20), assembly_state: "ready", verified_at: ago(10),
  operator_delivery: "failed", operator_attempts: 1,
  visitor_delivery: "queued", visitor_attempts: 1,
};
const alerts = (patch: object, offer = offerJson()) => diagnose({ ...clean, ...patch }, offer, now);

describe("a private commercial snapshot", () => {
  it("fails closed on stale, missing, or future evidence and any offer drift", () => {
    expect(alerts({ as_of: ago(15) })).toEqual([]);
    for (const as_of of [ago(16), ago(-1), undefined, "bad"]) {
      expect(alerts({ as_of })).toEqual([{ issue: "snapshot_stale_or_missing" }]);
    }
    expect(alerts({ briefs: null, receipts: undefined }, "older offer")).toEqual([
      { issue: "offer_stale" }, { source: "briefs", issue: "source_missing" }, { issue: "receipts_quarantined" },
    ]);
  });

  it("distinguishes a slow worker from a lost one and a confirmed lead from someone still deciding", () => {
    const sending = { created_at: ago(10), verified_at: null, assembly_state: "sending" };
    const awaiting = { ...sending, assembly_state: "ready", verification_delivery: "queued" };
    expect(alerts({ briefs: [
      { ...sending, assembly_attempted_at: ago(1) }, { ...sending, assembly_attempted_at: ago(2) },
      awaiting, { ...awaiting, verification_delivery: "failed" }, { ...confirmed, verified_at: ago(5) },
      confirmed, { ...confirmed, operator_attempts: 3 }, { ...confirmed, operator_delivery: "queued" },
      { ...confirmed, operator_delivery: "sending", operator_attempted_at: ago(2) },
    ] })).toEqual([
      { source: "briefs", index: 1, issue: "assembly_stalled" },
      { source: "briefs", index: 3, issue: "confirmation_unsent" },
      { source: "briefs", index: 5, issue: "operator_unsent" },
      { source: "briefs", index: 6, issue: "operator_exhausted" },
      { source: "briefs", index: 8, issue: "operator_reconcile" },
    ]);
  });

  it("checks visitor delivery independently of the operator and respects an active visitor claim", () => {
    const failed = { ...confirmed, visitor_delivery: "failed", operator_delivery: "queued" };
    const sending = { ...failed, visitor_delivery: "sending" };
    expect(alerts({ briefs: [
      { ...failed, visitor_attempts: 3 }, failed,
      { ...sending, visitor_attempted_at: ago(1) }, { ...sending, visitor_attempted_at: ago(2) },
      { ...failed, operator_delivery: "failed" }, sending,
      { ...confirmed, visitor_attempts: undefined },
    ] })).toEqual([
      { source: "briefs", index: 0, issue: "visitor_exhausted" },
      { source: "briefs", index: 1, issue: "visitor_unsent" },
      { source: "briefs", index: 3, issue: "visitor_reconcile" },
      { source: "briefs", index: 4, issue: "visitor_unsent" },
      { source: "briefs", index: 4, issue: "operator_unsent" },
      { source: "briefs", index: 5, issue: "quarantine" },
      { source: "briefs", index: 6, issue: "quarantine" },
      { source: "briefs", index: 6, issue: "operator_unsent" },
    ]);
  });

  it("flags a missing notice marker for reconciliation and never echoes row data", () => {
    const note = { created_at: ago(8), handoff_reason: "ask-direct", email: "hidden@example.org" };
    expect(alerts({ briefs: [null], handoffs: [note, { ...note, notice_sent_at: null }] })).toEqual([
      { source: "briefs", index: 0, issue: "quarantine" },
      { source: "handoffs", index: 0, issue: "quarantine" },
      { source: "handoffs", index: 1, issue: "handoff_reconcile" },
    ]);
    expect(alerts({ handoffs: [{ ...note, notice_sent_at: ago(7) }] })).toEqual([]);
  });

  it("counts settled USD once over the trailing four weeks and quarantines ambiguous joins", () => {
    const paid = {
      session_id: "cs_1", payment_intent: "pi_1", amount_received: 123, currency: "usd",
      status: "paid", settled_at: ago(5),
    };
    const refunded = { payment_intent: "pi_1", status: "refunded" };
    const zero = { count: 0, usdCents: 0 };
    expect(settledCash([
      paid, paid, { ...paid, status: "pending" }, { ...paid, status: "declined" },
      { ...paid, payment_intent: "member_cs_2" }, { ...paid, payment_intent: "founding_cs_3" },
      { ...paid, payment_intent: "pi_4", session_id: "cs_4", settled_at: ago(28 * 1440) },
    ], now)).toEqual({ count: 1, usdCents: 123 });
    expect(settledCash([paid, refunded], now)).toEqual(zero);
    expect(settledCash([refunded, paid], now)).toEqual(zero);
    expect(settledCash([{ ...paid, amount_refunded: 1 }], now)).toBeNull();
    expect(settledCash([{ ...paid, amount_refunded: 0 }], now)).toEqual({ count: 1, usdCents: 123 });
    expect(settledCash([{ ...paid, status: "refunded", amount_refunded: 1 }], now)).toBeNull();
    for (const bad of [{ amount_received: 9 }, { currency: "gbp" }, { session_id: "cs_2" },
      { payment_intent: "pi_2" }, { settled_at: ago(-1) }, { settled_at: null }]) {
      expect(settledCash([paid, { ...paid, ...bad }], now)).toBeNull();
    }
  });
});

it("runs the actual retry worker against a refused notice, a lost acknowledgement, replay and a second cycle", async () => {
  vi.stubGlobal("crypto", webcrypto);
  vi.spyOn(console, "error").mockImplementation(() => undefined);
  const accepted = new Set<string>();
  const send = vi.mocked(sendResendEmail).mockReset();
  send.mockImplementation(async (_, options) => {
    if (!options?.idempotencyKey) throw new Error("Missing provider replay key");
    accepted.add(options.idempotencyKey); // Synthetic provider honours the same key on replay.
    return { ok: true, id: "stub" };
  });
  const row = {
    ...confirmed, id: "synthetic", talk_ref: "synthetic",
    request_id: "f7f8ce98-76a3-49a4-bf73-f96735d60589", email: "ana.rossi@example.com",
    company_domain: "example.com", pressure_id: "real-problem-still-unclear",
    returned_time_id: "grow-this-business", entry_route: "home", publication_requested: false,
    consent_wording_version: "mindmake-publication-consent-v1",
    company_research: { name: "Example Studio", read: "A read of Example Studio.", evidence: [], readSource: "live" },
  };
  let loseAcknowledgement = true;
  let leaseActive = false;
  const client = {
    async rpc(name: string, args: Record<string, unknown>) {
      if (name === "mindmake_brief_operator_unsent") {
        const due = row.operator_delivery === "queued" ? [] :
          [{ row_id: row.id, talk_ref: row.talk_ref, attempts: row.operator_attempts }];
        return { data: due, error: null };
      }
      if (args.p_operation === "claim_delivery") {
        if (leaseActive) return { data: { outcome: "in_progress", row }, error: null };
        leaseActive = true;
        row.operator_delivery = "sending";
        row.operator_attempts++;
        return { data: { outcome: "claimed", row, claim_token: "synthetic" }, error: null };
      }
      if (args.p_operation !== "finish_delivery") throw new Error("Unexpected operation");
      if (loseAcknowledgement) {
        loseAcknowledgement = false;
        return { data: null, error: { message: "simulated loss" } };
      }
      leaseActive = false;
      row.operator_delivery = (args.p_payload as { ok: boolean }).ok ? "queued" : "failed";
      return { data: { outcome: "finished" }, error: null };
    },
  };
  const run = () => resendOperatorNotices(client, { from: "brief@example.org", operatorEmail: "operator@example.org" });
  expect(await run()).toEqual({ sent: 0, undelivered: 1 });
  expect(await run()).toEqual({ sent: 0, undelivered: 1 });
  expect(send).toHaveBeenCalledTimes(1);
  leaseActive = false; // Simulate lease expiry within the stub provider's deduplication window.
  expect(await run()).toEqual({ sent: 1, undelivered: 0 });
  expect(await run()).toEqual({ sent: 0, undelivered: 0 });
  expect(send).toHaveBeenCalledTimes(2);
  expect(accepted.size).toBe(1);
  expect(alerts({ briefs: [row] })).toEqual([]);
  Object.assign(row, confirmed, { request_id: "a7f8ce98-76a3-49a4-bf73-f96735d60589" });
  expect(await run()).toEqual({ sent: 1, undelivered: 0 });
  expect(accepted.size).toBe(2);
  Object.assign(row, confirmed, { operator_attempts: 3 });
  expect(await run()).toEqual({ sent: 0, undelivered: 1 });
  expect(send).toHaveBeenCalledTimes(3);
  expect(send.mock.calls.every(([message]) => message.to[0] === "operator@example.org")).toBe(true);
});
