/**
 * The pure half of brief-pressure-counts: which day to count, which counts
 * may leave, and how they become trend measurements.
 *
 * What a leader picked as their AI pressure is the one signal the brief holds
 * that says what leaders feel, and the retention purge deletes the requests
 * themselves. Before that happens, the day's choices are kept as counts only:
 * how many picked each pressure, on which route. No domain, no address, no id
 * and no free text ever leaves the database.
 *
 * A count under MIN_COUNT is dropped, never rounded or sent as zero, so a day
 * with one or two takers of a pressure cannot point at anyone. The database
 * applies the same floor before returning anything; this is the second lock.
 */

export const MIN_COUNT = 3;
export const SERIES_KEY = "mindmake.brief.pressure";
export const COLLECTOR = "mindmake/brief-pressure-counts";
export const METHOD = "daily_count_min3";
export const SOURCE = "mindmake_brief";
/** The oldest day that can still be counted: unverified requests purge after 7 days. */
export const MAX_DAYS_BACK = 6;

const ID = /^[a-z0-9][a-z0-9-]{1,79}$/;
const ROUTE = /^[a-z]{2,20}$/;
const DAY = /^\d{4}-\d{2}-\d{2}$/;

export interface PressureCountRow {
  pressure_id: string;
  entry_route: string;
  choices: number;
}

export interface PressureMeasurement {
  series_key: string;
  observed_on: string;
  retrieved_at: string;
  value: number;
  unit: string;
  dims: { pressure_id: string; entry_route: string };
  source: string;
  method: string;
  collector: string;
}

const isoDay = (date: Date) => date.toISOString().slice(0, 10);

/** Yesterday in UTC, or a requested day inside the window the purge leaves. */
export function dayToCount(now: Date, requested?: unknown): string | null {
  const yesterday = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - 1));
  if (requested === undefined || requested === null || requested === "") return isoDay(yesterday);
  if (typeof requested !== "string" || !DAY.test(requested)) return null;
  const asked = new Date(`${requested}T00:00:00Z`);
  if (Number.isNaN(asked.getTime()) || isoDay(asked) !== requested) return null;
  const oldest = new Date(yesterday.getTime() - (MAX_DAYS_BACK - 1) * 86_400_000);
  if (asked > yesterday || asked < oldest) return null;
  return requested;
}

/**
 * Keep only counts that may leave: a known shape of id and route, a whole
 * number, and at least MIN_COUNT. Returns what was kept and how many groups
 * were held back, which is itself only a count.
 */
export function suppressSmallCounts(rows: unknown[]): { kept: PressureCountRow[]; suppressed: number } {
  const kept: PressureCountRow[] = [];
  let suppressed = 0;
  for (const item of rows) {
    const row = item as Partial<PressureCountRow> | null;
    const choices = Number(row?.choices);
    if (
      !row || typeof row.pressure_id !== "string" || typeof row.entry_route !== "string" ||
      !ID.test(row.pressure_id) || !ROUTE.test(row.entry_route) || !Number.isInteger(choices)
    ) {
      suppressed += 1;
      continue;
    }
    if (choices < MIN_COUNT) {
      suppressed += 1;
      continue;
    }
    kept.push({ pressure_id: row.pressure_id, entry_route: row.entry_route, choices });
  }
  return { kept, suppressed };
}

export function toPressureMeasurements(rows: PressureCountRow[], day: string, retrievedAt: string): PressureMeasurement[] {
  return rows.map((row) => ({
    series_key: SERIES_KEY,
    observed_on: day,
    retrieved_at: retrievedAt,
    value: row.choices,
    unit: "count",
    dims: { pressure_id: row.pressure_id, entry_route: row.entry_route },
    source: SOURCE,
    method: METHOD,
    collector: COLLECTOR,
  }));
}

/** The reasons a post is skipped on purpose. Anything else means the day was not recorded. */
const SKIPPED = ["control_center_url_missing", "trend_ingest_token_missing", "nothing_to_send"];

/** True when a post that should have been recorded was not, so the day has to be run again. */
export const postWasRefused = (trends: { posted: boolean; reason?: string }): boolean =>
  !trends.posted && !SKIPPED.includes(trends.reason ?? "");
