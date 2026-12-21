import { beforeEach, describe, expect, it, vi } from "vitest";
import { webcrypto } from "node:crypto";

/**
 * The ways a real lead could be lost in silence, run through the edge
 * functions themselves with the database and the email service faked:
 * research that never finished, an operator notice that was refused, a request
 * for a person that was neither stored nor sent, and a day's counts that did
 * not arrive. The SQL behind them is replayed on a real database by
 * supabase/tests/lead_recovery.sql. Synthetic data only.
 */

const { handlers, sendEmail, state } = vi.hoisted(() => ({
  handlers: [] as Array<(request: Request) => Promise<Response>>,
  sendEmail: vi.fn(),
  state: { client: null as unknown },
}));

vi.mock("https://deno.land/std@0.190.0/http/server.ts", () => ({ serve: (handler: (request: Request) => Promise<Response>) => { handlers.push(handler); } }));
vi.mock("https://esm.sh/@supabase/supabase-js@2", () => ({ createClient: () => state.client }));
vi.mock("../../supabase/functions/_shared/http/resend.ts", () => ({ sendResendEmail: sendEmail, toBase64: (value: string) => value }));
vi.mock("../../supabase/functions/_shared/publication.ts", async (original) => ({
  ...(await original<object>()),
  readPublication: async () => null,
}));

const ORIGIN = "https://mindmake.co";
const ENV: Record<string, string> = {
  SUPABASE_URL: "https://example.supabase.co",
  SUPABASE_SERVICE_ROLE_KEY: "s".repeat(40),
  MINDMAKE_RATE_LIMIT_SALT: "r".repeat(40),
  MINDMAKE_VERIFICATION_SECRET: "v".repeat(40),
  RESEND_API_KEY: "re_synthetic",
  MINDMAKE_BRIEF_FROM: "Mindmake <brief@example.com>",
  MINDMAKE_OPERATOR_EMAIL: "operator@example.com",
  MINDMAKE_PUBLIC_URL: ORIGIN,
  MINDMAKE_ALLOWED_ORIGINS: ORIGIN,
  MINDMAKE_CRON_SECRET: "cron",
  CONTROL_CENTER_URL: "https://control.example.com",
  TREND_INGEST_TOKEN: "synthetic",
};

/** Loads one function fresh and returns the handler it serves. */
async function load(name: string): Promise<(request: Request) => Promise<Response>> {
  handlers.length = 0;
  vi.resetModules();
  await import(`../../supabase/functions/${name}/index.ts`);
  return handlers[0];
}

const post = (body: unknown, headers: Record<string, string> = {}) => new Request("https://example.supabase.co/functions/v1/x", {
  method: "POST",
  headers: { "content-type": "application/json", origin: ORIGIN, "x-mindmake-cron-secret": "cron", ...headers },
  body: JSON.stringify(body),
});

beforeEach(() => {
  vi.stubGlobal("crypto", webcrypto);
  vi.stubGlobal("Deno", {
    env: { get: (key: string) => ENV[key] },
    serve: (handler: (request: Request) => Promise<Response>) => { handlers.push(handler); },
  });
  vi.spyOn(console, "error").mockImplementation(() => undefined);
  vi.spyOn(console, "log").mockImplementation(() => undefined);
  sendEmail.mockReset().mockResolvedValue({ ok: true, id: "email-1" });
});

const row = {
  id: "0f7f2a4e-1111-4111-8111-111111111111",
  request_id: "f7f8ce98-76a3-49a4-bf73-f96735d60589",
  email: "ana.rossi@example.com",
  company_domain: "example.com",
  pressure_id: "real-problem-still-unclear",
  returned_time_id: "grow-this-business",
  entry_route: "home",
  publication_requested: false,
  consent_wording_version: "mindmake-publication-consent-v1",
  company_research: { name: "Example Studio", read: "A read of Example Studio.", evidence: [], readSource: "live" },
  assembly_state: "ready",
  verified_at: "2026-12-21T00:00:00Z",
  talk_ref: "tr_a8e9970d921bcd19a1be",
  visitor_delivery: "queued",
  operator_delivery: "failed",
};

type Rpc = (name: string, args: Record<string, unknown>) => unknown;
const rpcClient = (answer: Rpc) => {
  const calls: Array<[string, Record<string, unknown>]> = [];
  return {
    calls,
    client: {
      rpc: async (name: string, args: Record<string, unknown>) => {
        calls.push([name, args]);
        const data = answer(name, args);
        return data instanceof Error ? { data: null, error: { message: data.message } } : { data, error: null };
      },
      from: () => ({ upsert: async () => ({ error: null }) }),
    },
  };
};

describe("a brief whose research never finished", () => {
  const confirm = { version: 2, action: "confirm", requestId: row.request_id, contact: { email: row.email }, code: "123456" };

  /** The database as the confirm path meets it: not ready until the assembly is finished. */
  const stalled = (claim: unknown) => {
    let ready = false;
    let research: unknown = null;
    return rpcClient((name, args) => {
      if (name === "mindmake_brief_claim_stalled") return claim;
      if (name !== "mindmake_brief_rpc") return new Error("not here");
      const payload = args.p_payload as Record<string, unknown>;
      const current = { ...row, company_research: research, operator_delivery: "queued" };
      switch (args.p_operation) {
        case "confirm": return ready ? { outcome: "verified", row: current } : { outcome: "not_ready" };
        case "finish_assembly": ready = true; research = payload.company_research; return { outcome: "finished", row: current };
        case "claim_delivery": return { outcome: "claimed", claim_token: "t", row: current };
        case "finish_delivery": return { outcome: "finished", row: current };
        default: return { outcome: "found", row: current };
      }
    });
  };

  it("confirms, with the brief a company we cannot read already gets", async () => {
    const { client, calls } = stalled({ outcome: "claimed", claim_token: "taken", row: { ...row, company_research: null } });
    state.client = client;
    const response = await (await load("submit-mindmake-brief"))(post(confirm));
    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({ status: "confirmed", visitorDelivery: "queued", operatorDelivery: "queued" });
    const finish = calls.find(([, args]) => args.p_operation === "finish_assembly")![1].p_payload;
    expect(finish).toMatchObject({ row_id: row.id, claim_token: "taken", ok: true, company_research: { name: "Example", readSource: "fallback" } });
    expect(sendEmail.mock.calls.map(([email]) => email.to[0]).sort()).toEqual(["ana.rossi@example.com", "operator@example.com"]);
  });

  it("still waits while the research is running, or before the routine is there", async () => {
    for (const claim of [{ outcome: "not_claimed" }, new Error("Could not find the function")]) {
      state.client = stalled(claim).client;
      const response = await (await load("submit-mindmake-brief"))(post(confirm));
      expect(response.status).toBe(409);
      expect(await response.json()).toMatchObject({ error: "request_in_progress" });
    }
    expect(sendEmail).not.toHaveBeenCalled();
  });
});

describe("an operator notice that was refused", () => {
  const daily = (unsent: unknown) => rpcClient((name, args) => {
    if (name === "mindmake_brief_operator_unsent") return unsent;
    if (name === "mindmake_follow_ups_due") return [];
    if (name === "mindmake_purge_follow_ups") return [];
    if (name === "mindmake_deep_read_rpc") return { outcome: "none" };
    return args.p_operation === "claim_delivery" ? { outcome: "claimed", claim_token: "t", row } : { outcome: "finished", row };
  });

  it("goes out on the next daily run, to the operator, with the key the first try used", async () => {
    const { client, calls } = daily([{ row_id: row.id, talk_ref: row.talk_ref, attempts: 1 }]);
    state.client = client;
    const response = await (await load("send-follow-ups"))(post({}));
    expect(await response.json()).toMatchObject({ operator_notices: { sent: 1, undelivered: 0 } });
    expect(sendEmail).toHaveBeenCalledTimes(1);
    const [email, options] = sendEmail.mock.calls[0];
    expect(email.to).toEqual(["operator@example.com"]);
    expect(options.idempotencyKey).toMatch(/^mindmake-brief-v2\/operator\/[0-9a-f]{64}$/);
    expect(calls.find(([, args]) => args.p_operation === "finish_delivery")![1].p_payload).toMatchObject({ ok: true, delivery_kind: "operator" });
  });

  it("stops at three tries and says so, by a ref that names nobody", async () => {
    state.client = daily([{ row_id: row.id, talk_ref: row.talk_ref, attempts: 3 }]).client;
    const response = await (await load("send-follow-ups"))(post({}));
    expect(await response.json()).toMatchObject({ operator_notices: { sent: 0, undelivered: 1 } });
    expect(sendEmail).not.toHaveBeenCalled();
    const logged = vi.mocked(console.error).mock.calls.flat().join("\n");
    expect(logged).toContain(row.talk_ref);
    expect(logged).not.toContain(row.email);
  });

  it("never stops the follow-ups, even before the routine is there", async () => {
    state.client = daily(new Error("Could not find the function")).client;
    const response = await (await load("send-follow-ups"))(post({}));
    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({ due: 0, operator_notices: null });
  });
});

describe("a request for a person", () => {
  const ask = { action: "handoff", reason: "read-failed", first_name: "Ana", last_name: "Rossi", division: "product", email: "ana.rossi@example.com" };

  /** mindmake_personal_reads, with what this address asked for in the last hour. */
  const reads = (options: { stored?: number; sent?: number; column?: boolean; insertFails?: boolean }) => {
    const updates: unknown[] = [];
    const from = () => ({
      select: () => {
        let sentOnly = false;
        const query = {
          eq: () => query,
          gt: () => query,
          not: (column: string) => { sentOnly ||= column === "notice_sent_at"; return query; },
          then: (resolve: (value: unknown) => void) => resolve(sentOnly && options.column === false
            ? { count: null, error: { message: "" } }
            : { count: (sentOnly ? options.sent : options.stored) ?? 0, error: null }),
        };
        return query;
      },
      insert: () => ({ select: () => ({ single: async () => options.insertFails ? { data: null, error: { message: "down" } } : { data: { id: "read-1" }, error: null } }) }),
      update: (values: unknown) => ({ eq: async () => { updates.push(values); return { error: null }; } }),
    });
    return { updates, client: { from } };
  };
  const send = async (options: Parameters<typeof reads>[0]) => {
    const fake = reads(options);
    state.client = fake.client;
    const response = await (await load("mindmake-personal-read"))(post(ask));
    return { response, updates: fake.updates };
  };

  it("is stored and sent, and the notice that left is marked", async () => {
    const { response, updates } = await send({});
    expect(await response.json()).toEqual({ status: "received" });
    expect(sendEmail).toHaveBeenCalledTimes(1);
    expect(updates).toEqual([{ notice_sent_at: expect.any(String) }]);
  });

  it("is refused when it was neither stored nor sent, so the page hands over an address", async () => {
    sendEmail.mockResolvedValue({ ok: false });
    const { response } = await send({ insertFails: true });
    expect(response.status).toBe(502);
  });

  it("is always sent when it could not be stored, even within the hour", async () => {
    const { response } = await send({ insertFails: true, stored: 1, sent: 1 });
    expect(response.status).toBe(200);
    expect(sendEmail).toHaveBeenCalledTimes(1);
  });

  it("is sent again within the hour when the earlier notice was refused, and held when it left", async () => {
    await send({ stored: 1, sent: 0 });
    expect(sendEmail).toHaveBeenCalledTimes(1);
    sendEmail.mockClear();
    const { response } = await send({ stored: 1, sent: 1 });
    expect(await response.json()).toEqual({ status: "received" });
    expect(sendEmail).not.toHaveBeenCalled();
  });

  it("counts what was stored until the column is there", async () => {
    await send({ stored: 1, column: false });
    expect(sendEmail).not.toHaveBeenCalled();
  });
});

describe("the day's pressure counts", () => {
  const run = async (fetchFn: typeof fetch, data: unknown[] = [{ pressure_id: "real-problem-still-unclear", entry_route: "home", choices: 4 }]) => {
    vi.stubGlobal("fetch", fetchFn);
    state.client = rpcClient(() => data).client;
    return await (await load("brief-pressure-counts"))(post({}));
  };

  it("answers 502 when Control Center refused them, and 200 when it took them or there were none", async () => {
    expect((await run(async () => new Response("no", { status: 401 }))).status).toBe(502);
    const taken = async () => new Response(JSON.stringify({ ok: true, measurements: { received: 1, inserted: 1, duplicate: 0, refused: 0 } }));
    expect((await run(taken)).status).toBe(200);
    expect((await run(taken, [])).status).toBe(200);
  });
});
