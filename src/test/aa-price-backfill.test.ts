import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it, vi } from "vitest";
import {
  BACKFILL_METHOD,
  MAX_BACKFILL_DAYS,
  READ_PAGE_SIZE,
  parseBackfillRequest,
  rowFromStored,
  runBackfill,
  type ReadOnlyDb,
  type StoredRow,
} from "../../supabase/functions/aa-price-snapshot/backfill";
import { toMeasurements, toSnapshotRow } from "../../supabase/functions/aa-price-snapshot/snapshot";
import type { TrendPostResult } from "../../supabase/functions/_shared/trends/post";

/**
 * The backfill of stored snapshots to the trend store. These hold three
 * things: the range is checked before anything is read, a stored row maps
 * through the daily run's own code, and the backfill reads the table without
 * ever writing to it.
 */

const ROOT = resolve(__dirname, "../..");
const TODAY = "2026-12-03";

const stored = (over: Partial<StoredRow> = {}): StoredRow => ({
  snapshot_date: "2026-09-01",
  model_id: "model-a",
  name: "Model A",
  creator: "Example Lab",
  input_price_per_m: null,
  output_price_per_m: null,
  intelligence: null,
  tokens_per_sec: null,
  ttft_s: null,
  raw: {
    id: "model-a",
    model_creator: { name: "Example Lab" },
    evaluations: { artificial_analysis_intelligence_index: 55 },
    pricing: { price_1m_input_tokens: 2, price_1m_output_tokens: 8 },
    performance_v3: { mean_output_tokens_per_second: 90 },
  },
  ...over,
});

/** A fake client that serves rows by day and records every method called on it. */
function fakeDb(byDay: Record<string, StoredRow[]>, failOn?: string) {
  const calls: string[] = [];
  const db = {
    from(table: string) {
      calls.push(`from:${table}`);
      const forbidden = (name: string) => () => {
        calls.push(name);
        throw new Error(`${name} must never be called`);
      };
      return {
        insert: forbidden("insert"),
        upsert: forbidden("upsert"),
        update: forbidden("update"),
        delete: forbidden("delete"),
        select(columns: string) {
          calls.push(`select:${columns.split(",").length}`);
          return {
            eq(_column: string, day: string) {
              return {
                order() {
                  return {
                    range(from: number, to: number) {
                      calls.push(`range:${day}:${from}-${to}`);
                      if (day === failOn) return Promise.resolve({ data: null, error: { message: "boom" } });
                      const rows = (byDay[day] ?? []).slice(from, to + 1);
                      return Promise.resolve({ data: rows, error: null });
                    },
                  };
                },
              };
            },
          };
        },
      };
    },
  };
  return { db: db as unknown as ReadOnlyDb, calls };
}

const okPost = (measurements: unknown[]): TrendPostResult => ({
  posted: true,
  sent: measurements.length,
  batches: Math.ceil(measurements.length / 1000),
  inserted: measurements.length,
  duplicate: 0,
  refused: 0,
});

describe("the backfill range", () => {
  it("accepts two real days, in order, before today", () => {
    const r = parseBackfillRequest({ backfill: true, from: "2026-08-28", to: "2026-09-01" }, TODAY);
    expect(r).toEqual({
      ok: true,
      from: "2026-08-28",
      to: "2026-09-01",
      days: ["2026-08-28", "2026-08-29", "2026-08-30", "2026-08-31", "2026-09-01"],
    });
  });

  it("refuses a body that is not a backfill", () => {
    expect(parseBackfillRequest({ from: "2026-09-01", to: "2026-09-01" }, TODAY)).toEqual({ ok: false, reason: "not_a_backfill" });
    expect(parseBackfillRequest({ backfill: "true", from: "2026-09-01", to: "2026-09-01" }, TODAY).ok).toBe(false);
  });

  it("refuses malformed and impossible dates", () => {
    expect(parseBackfillRequest({ backfill: true, from: "2026-9-1", to: "2026-09-01" }, TODAY)).toEqual({ ok: false, reason: "from_invalid" });
    expect(parseBackfillRequest({ backfill: true, from: "2026-09-01", to: "2026-09-31" }, TODAY)).toEqual({ ok: false, reason: "to_invalid" });
    expect(parseBackfillRequest({ backfill: true, from: 20260901, to: "2026-09-01" }, TODAY)).toEqual({ ok: false, reason: "from_invalid" });
  });

  it("refuses from after to, today or later, and a range before the table began", () => {
    expect(parseBackfillRequest({ backfill: true, from: "2026-09-02", to: "2026-09-01" }, TODAY)).toEqual({ ok: false, reason: "from_after_to" });
    expect(parseBackfillRequest({ backfill: true, from: "2026-12-01", to: TODAY }, TODAY)).toEqual({ ok: false, reason: "to_not_before_today" });
    expect(parseBackfillRequest({ backfill: true, from: "2026-08-01", to: "2026-08-10" }, TODAY)).toEqual({ ok: false, reason: "before_first_snapshot" });
  });

  it(`refuses more than ${MAX_BACKFILL_DAYS} days in one request`, () => {
    expect(parseBackfillRequest({ backfill: true, from: "2026-09-01", to: "2026-09-10" }, TODAY).ok).toBe(true);
    expect(parseBackfillRequest({ backfill: true, from: "2026-09-01", to: "2026-09-11" }, TODAY)).toEqual({ ok: false, reason: `range_over_${MAX_BACKFILL_DAYS}_days` });
  });
});

describe("mapping a stored row", () => {
  it("maps through the daily run's own toSnapshotRow and toMeasurements", () => {
    const row = stored();
    const retrievedAt = "2026-12-03T12:00:00.000Z";
    const expected = toMeasurements([toSnapshotRow(row.raw!, row.snapshot_date)!], retrievedAt, BACKFILL_METHOD, null);
    const got = toMeasurements([rowFromStored(row)], retrievedAt, BACKFILL_METHOD, null);
    expect(got).toEqual(expected);
    expect(got.map((m) => m.series_key)).toEqual([
      "aa.price_input_per_1m",
      "aa.price_output_per_1m",
      "aa.intelligence_index",
      "aa.tokens_per_second",
    ]);
    for (const m of got) {
      expect(m.observed_on).toBe("2026-09-01");
      expect(m.retrieved_at).toBe(retrievedAt);
      expect(m.method).toBe(BACKFILL_METHOD);
    }
  });

  it("maps a row stored under the older field names, and fills a gap from the stored column", () => {
    const row = stored({
      tokens_per_sec: "42.5",
      raw: { slug: "model-a", pricing: { input_per_million_tokens: 3, output_per_million_tokens: 12 } },
    });
    const mapped = rowFromStored(row);
    expect(mapped.model_id).toBe("model-a");
    expect(mapped.input_price_per_m).toBe(3);
    expect(mapped.output_price_per_m).toBe(12);
    expect(mapped.tokens_per_sec).toBe(42.5);
  });

  it("sends aa.intelligence_index only from raw.evaluations.artificial_analysis_intelligence_index", () => {
    const row = stored({ intelligence: 1210, raw: { id: "model-a", evaluations: { arena_elo: 1210 } } });
    const series = toMeasurements([rowFromStored(row)], "2026-12-03T12:00:00.000Z", BACKFILL_METHOD, null).map((m) => m.series_key);
    expect(series).not.toContain("aa.intelligence_index");
  });
});

describe("running the backfill", () => {
  it("reads in pages, posts each day, and counts per day", async () => {
    const big = Array.from({ length: READ_PAGE_SIZE + 5 }, (_, i) =>
      stored({ model_id: `m-${String(i).padStart(5, "0")}`, raw: { id: `m-${i}`, pricing: { price_1m_input_tokens: 1 } } }),
    );
    const { db, calls } = fakeDb({ "2026-09-01": big, "2026-09-02": [stored({ snapshot_date: "2026-09-02" })] });
    const post = vi.fn(async (m: unknown[]) => okPost(m));
    const result = await runBackfill(db, ["2026-09-01", "2026-09-02", "2026-09-03"], "2026-12-03T12:00:00.000Z", post);

    expect(calls.filter((c) => c.startsWith("range:2026-09-01"))).toEqual([
      `range:2026-09-01:0-${READ_PAGE_SIZE - 1}`,
      `range:2026-09-01:${READ_PAGE_SIZE}-${2 * READ_PAGE_SIZE - 1}`,
    ]);
    expect(result.days.map((d) => [d.day, d.status, d.rows, d.measurements])).toEqual([
      ["2026-09-01", "posted", READ_PAGE_SIZE + 5, READ_PAGE_SIZE + 5],
      ["2026-09-02", "posted", 1, 4],
      ["2026-09-03", "empty", 0, 0],
    ]);
    expect(post).toHaveBeenCalledTimes(2);
    expect(result.totals.inserted).toBe(READ_PAGE_SIZE + 9);
    expect(result.method).toBe(BACKFILL_METHOD);
  });

  it("never inserts, upserts, updates or deletes a local row", async () => {
    const { db, calls } = fakeDb({ "2026-09-01": [stored()] });
    await runBackfill(db, ["2026-09-01"], "2026-12-03T12:00:00.000Z", async (m) => okPost(m));
    expect(calls.some((c) => ["insert", "upsert", "update", "delete"].includes(c))).toBe(false);
    expect(calls.every((c) => c.startsWith("from:aa_model_snapshots") || c.startsWith("select:") || c.startsWith("range:"))).toBe(true);
  });

  it("stops at a failed post and reports the rest as not attempted", async () => {
    const day = (d: string) => [stored({ snapshot_date: d })];
    const { db } = fakeDb({ "2026-09-01": day("2026-09-01"), "2026-09-02": day("2026-09-02"), "2026-09-03": day("2026-09-03") });
    const post = vi
      .fn()
      .mockResolvedValueOnce(okPost([1, 2, 3, 4]))
      .mockResolvedValueOnce({ posted: false, reason: "status_429", sent: 0, batches: 0 });
    const result = await runBackfill(db, ["2026-09-01", "2026-09-02", "2026-09-03"], "2026-12-03T12:00:00.000Z", post);
    expect(result.days.map((d) => d.status)).toEqual(["posted", "post_failed", "not_attempted"]);
    expect(result.stopped).toBe("post_failed:2026-09-02:status_429");
    expect(post).toHaveBeenCalledTimes(2);
  });

  it("stops at a failed read", async () => {
    const { db } = fakeDb({}, "2026-09-01");
    const post = vi.fn();
    const result = await runBackfill(db, ["2026-09-01", "2026-09-02"], "2026-12-03T12:00:00.000Z", post);
    expect(result.days.map((d) => d.status)).toEqual(["read_failed", "not_attempted"]);
    expect(post).not.toHaveBeenCalled();
  });
});

describe("the function's backfill branch", () => {
  const index = readFileSync(resolve(ROOT, "supabase/functions/aa-price-snapshot/index.ts"), "utf8");
  const branch = index.slice(index.indexOf("async function backfill("));

  it("is checked after the cron secret and before the Artificial Analysis fetch", () => {
    const secret = index.indexOf('presented !== expected');
    const route = index.indexOf("if (isBackfillBody(body)) return backfill(body);");
    const fetchAa = index.indexOf("fetchAllModels(fetch");
    expect(secret).toBeGreaterThan(-1);
    expect(route).toBeGreaterThan(secret);
    expect(fetchAa).toBeGreaterThan(route);
  });

  it("never writes to the table", () => {
    expect(branch).not.toMatch(/\.(upsert|insert|update|delete)\(/);
  });
});
