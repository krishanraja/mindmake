/**
 * The backfill half of aa-price-snapshot: sends days already held in
 * public.aa_model_snapshots to Control Center's trend store, which never saw
 * them (the table holds 28 August to 4 November 2026; the trend post began on
 * 3 December 2026).
 *
 * It only reads the table. Nothing here inserts, updates or deletes a row, and
 * the function's backfill branch never reaches the daily upsert.
 *
 * Each stored row is mapped by the same code the daily run uses: the row is
 * rebuilt from its stored `raw` model with toSnapshotRow (so a row stored by
 * the older code, under the older field names, still maps), the stored column
 * fills any value the raw model lacks, and toMeasurements does the rest,
 * including its rule that aa.intelligence_index comes only from
 * raw.evaluations.artificial_analysis_intelligence_index.
 *
 * Stored retrieved_at is the time of this backfill read. A stamped snapshot
 * sends both clocks and the receiver normalises it before scoring. The
 * route refuses a retrieved_at older than 36 hours, and a row read today is
 * honestly a vintage read today. The method label names the stored table, so a
 * backfilled point is never spliced silently into the live endpoint's series.
 *
 * Rerunning is safe on the same UTC day: the route's identity is
 * (series_key, observed_on, dims, method, retrieved_on, value), so a second run
 * that day is counted as duplicate and writes nothing. A rerun on a later day
 * is a new vintage and writes the points again with that day's retrieved_on.
 */

import type { TrendMeasurement, TrendPostResult } from "../_shared/trends/post.ts";
import { toMeasurements, toSnapshotRow, type RawModel, type SnapshotRow } from "./snapshot.ts";

/** The method every backfilled point carries: read from the stored table, not the live endpoint. */
export const BACKFILL_METHOD = "aa.backfill.aa_model_snapshots";

/**
 * At most this many days in one request. A day is about 700 models and up to
 * four series, so about three posts of 1000; the route allows 60 requests a
 * minute per caller, and an edge function has a bounded wall clock.
 */
export const MAX_BACKFILL_DAYS = 10;

/** Rows read from the table per page (PostgREST's default row cap). */
export const READ_PAGE_SIZE = 1000;

/** The first day the table holds; nothing earlier exists to send. */
export const EARLIEST_SNAPSHOT_DATE = "2026-08-28";

const DAY = /^\d{4}-\d{2}-\d{2}$/;

const isRealDay = (value: unknown): value is string => {
  if (typeof value !== "string" || !DAY.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
};

const addDay = (day: string): string => {
  const d = new Date(`${day}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
};

export type BackfillRequest =
  | { ok: true; from: string; to: string; days: string[] }
  | { ok: false; reason: string };

/** Is this body a backfill request at all? Only an explicit `backfill: true` is. */
export const isBackfillBody = (body: unknown): boolean =>
  typeof body === "object" && body !== null && (body as { backfill?: unknown }).backfill === true;

/**
 * Validate the range: two real calendar days, from no later than to, to before
 * today (today belongs to the daily run), and at most MAX_BACKFILL_DAYS days.
 */
export function parseBackfillRequest(body: unknown, today: string): BackfillRequest {
  if (!isBackfillBody(body)) return { ok: false, reason: "not_a_backfill" };
  const { from, to } = body as { from?: unknown; to?: unknown };
  if (!isRealDay(from)) return { ok: false, reason: "from_invalid" };
  if (!isRealDay(to)) return { ok: false, reason: "to_invalid" };
  if (from > to) return { ok: false, reason: "from_after_to" };
  if (to >= today) return { ok: false, reason: "to_not_before_today" };
  if (to < EARLIEST_SNAPSHOT_DATE) return { ok: false, reason: "before_first_snapshot" };
  const days: string[] = [];
  for (let day = from; day <= to; day = addDay(day)) {
    days.push(day);
    if (days.length > MAX_BACKFILL_DAYS) return { ok: false, reason: `range_over_${MAX_BACKFILL_DAYS}_days` };
  }
  return { ok: true, from, to, days };
}

export interface StoredRow {
  snapshot_date: string;
  model_id: string;
  name: string | null;
  creator: string | null;
  input_price_per_m: number | string | null;
  output_price_per_m: number | string | null;
  intelligence: number | string | null;
  tokens_per_sec: number | string | null;
  ttft_s: number | string | null;
  raw: RawModel | null;
}

/** A numeric column as PostgREST returns it (a number, or a string for numeric). */
const storedNumber = (value: unknown): number | null => {
  const n = typeof value === "string" && value.trim() !== "" ? Number(value) : value;
  return typeof n === "number" && Number.isFinite(n) ? n : null;
};

/**
 * One stored row as the daily run would have built it. The stored model_id
 * and date are kept (they are the row's identity); each value is mapped from
 * the stored raw model first and the stored column second.
 */
export function rowFromStored(stored: StoredRow): SnapshotRow {
  const raw: RawModel = stored.raw && typeof stored.raw === "object" ? stored.raw : {};
  const mapped = toSnapshotRow({ ...raw, id: raw.id ?? stored.model_id }, stored.snapshot_date);
  const pick = (fromRaw: number | null | undefined, column: unknown) => fromRaw ?? storedNumber(column);
  return {
    snapshot_date: stored.snapshot_date,
    model_id: stored.model_id,
    name: stored.name ?? mapped?.name ?? null,
    creator: stored.creator ?? mapped?.creator ?? null,
    input_price_per_m: pick(mapped?.input_price_per_m, stored.input_price_per_m),
    output_price_per_m: pick(mapped?.output_price_per_m, stored.output_price_per_m),
    intelligence: pick(mapped?.intelligence, stored.intelligence),
    tokens_per_sec: pick(mapped?.tokens_per_sec, stored.tokens_per_sec),
    ttft_s: pick(mapped?.ttft_s, stored.ttft_s),
    raw,
  };
}

/** The read-only slice of a Supabase client the backfill uses: select, filter, order, range. */
export interface ReadOnlyDb {
  from(table: string): {
    select(columns: string): {
      eq(column: string, value: string): {
        order(column: string, options: { ascending: boolean }): {
          range(from: number, to: number): PromiseLike<{ data: StoredRow[] | null; error: { message: string } | null }>;
        };
      };
    };
  };
}

export const STORED_COLUMNS =
  "snapshot_date,model_id,name,creator,input_price_per_m,output_price_per_m,intelligence,tokens_per_sec,ttft_s,raw";

/** Every stored row for one day, read in pages, ordered by model id so pages are stable. */
export async function readDay(db: ReadOnlyDb, day: string): Promise<{ ok: true; rows: StoredRow[] } | { ok: false; reason: string }> {
  const rows: StoredRow[] = [];
  const seen = new Set<string>();
  for (let offset = 0; offset < READ_PAGE_SIZE * 100; offset += READ_PAGE_SIZE) {
    const { data, error } = await db
      .from("aa_model_snapshots")
      .select(STORED_COLUMNS)
      .eq("snapshot_date", day)
      .order("model_id", { ascending: true })
      .range(offset, offset + READ_PAGE_SIZE - 1);
    if (error) return { ok: false, reason: "read_failed" };
    if (!Array.isArray(data)) return { ok: false, reason: "read_failed" };
    const page = data;
    for (const row of page) {
      if (row.snapshot_date !== day || !row.model_id || seen.has(row.model_id)) return { ok: false, reason: "invalid_stored_page" };
      seen.add(row.model_id);
    }
    rows.push(...page);
    if (page.length < READ_PAGE_SIZE) return { ok: true, rows };
  }
  return { ok: false, reason: "stored_page_limit" };
}

export interface DayResult {
  day: string;
  rows: number;
  measurements: number;
  status: "posted" | "empty" | "read_failed" | "post_failed" | "not_attempted";
  reason?: string;
  batches?: number;
  inserted?: number;
  duplicate?: number;
  refused?: number;
}

export interface BackfillResult {
  from: string;
  to: string;
  retrieved_at: string;
  method: string;
  days: DayResult[];
  totals: { rows: number; measurements: number; inserted: number; duplicate: number; refused: number };
  stopped?: string;
}

type Post = (measurements: TrendMeasurement[]) => Promise<TrendPostResult>;

/**
 * Read each day, map it, post it. A failed post stops the run (a 429 or an
 * outage would fail every later day too), and the days after it are reported
 * as not attempted so the next request knows where to start.
 */
export async function runBackfill(
  db: ReadOnlyDb,
  days: string[],
  retrievedAt: string,
  post: Post,
): Promise<BackfillResult> {
  const result: BackfillResult = {
    from: days[0],
    to: days[days.length - 1],
    retrieved_at: retrievedAt,
    method: BACKFILL_METHOD,
    days: [],
    totals: { rows: 0, measurements: 0, inserted: 0, duplicate: 0, refused: 0 },
  };
  for (const day of days) {
    if (result.stopped) {
      result.days.push({ day, rows: 0, measurements: 0, status: "not_attempted" });
      continue;
    }
    const read = await readDay(db, day);
    if (!read.ok) {
      result.days.push({ day, rows: 0, measurements: 0, status: "read_failed", reason: read.reason });
      result.stopped = `read_failed:${day}`;
      continue;
    }
    const measurements = toMeasurements(read.rows.map(rowFromStored), retrievedAt, BACKFILL_METHOD, null);
    result.totals.rows += read.rows.length;
    result.totals.measurements += measurements.length;
    if (measurements.length === 0) {
      result.days.push({ day, rows: read.rows.length, measurements: 0, status: "empty" });
      continue;
    }
    const posted = await post(measurements);
    const counts = {
      batches: posted.batches,
      inserted: posted.inserted ?? 0,
      duplicate: posted.duplicate ?? 0,
      refused: posted.refused ?? 0,
    };
    result.totals.inserted += counts.inserted;
    result.totals.duplicate += counts.duplicate;
    result.totals.refused += counts.refused;
    if (!posted.posted) {
      result.days.push({ day, rows: read.rows.length, measurements: measurements.length, status: "post_failed", reason: posted.reason, ...counts });
      result.stopped = `post_failed:${day}:${posted.reason ?? "unknown"}`;
      continue;
    }
    result.days.push({ day, rows: read.rows.length, measurements: measurements.length, status: "posted", ...counts });
  }
  return result;
}
