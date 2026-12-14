/**
 * Posting measurements to Control Center's trend store.
 *
 * Control Center keeps one record of where AI is going, and every repository
 * outside its own database writes to it through one route:
 * POST {CONTROL_CENTER_URL}/api/trends/mindmake, on this repository's own
 * bearer (TREND_INGEST_TOKEN). The route appends and never updates, so a
 * rerun the same day writes nothing new.
 *
 * This repository is public, so what it sends is counts, ids and dates only:
 * no text, no domain, no address. The route refuses a public caller's text
 * outright, and this file never sends any.
 *
 * Posting is a side path. A missing setting or a failed post is logged with a
 * plain reason and returned; it never throws and never fails the caller's own
 * work.
 */

export interface TrendMeasurement {
  series_key: string;
  observed_on: string;
  retrieved_at?: string;
  value: number;
  unit: string;
  dims?: Record<string, string | number | boolean | null>;
  source: string;
  source_url?: string | null;
  method: string;
  collector: string;
}

export type TrendConfig =
  | { ok: true; url: string; token: string }
  | { ok: false; reason: "control_center_url_missing" | "trend_ingest_token_missing" | "control_center_url_invalid" };

export interface TrendPostResult {
  posted: boolean;
  reason?: string;
  sent: number;
  batches: number;
  inserted?: number;
  duplicate?: number;
  refused?: number;
}

/** The route takes at most this many measurements in one request. */
export const MAX_MEASUREMENTS_PER_POST = 1000;

type EnvGet = (key: string) => string | undefined;
type FetchFn = (input: string, init: RequestInit) => Promise<Response>;

/** Read the route and bearer from the environment, or say plainly what is missing. */
export function trendConfig(get: EnvGet): TrendConfig {
  const base = get("CONTROL_CENTER_URL")?.trim();
  const token = get("TREND_INGEST_TOKEN")?.trim();
  if (!base) return { ok: false, reason: "control_center_url_missing" };
  if (!token) return { ok: false, reason: "trend_ingest_token_missing" };
  let url: URL;
  try {
    url = new URL("/api/trends/mindmake", base);
  } catch {
    return { ok: false, reason: "control_center_url_invalid" };
  }
  if (url.protocol !== "https:") return { ok: false, reason: "control_center_url_invalid" };
  return { ok: true, url: url.toString(), token };
}

/**
 * Post measurements in batches the route accepts. Never throws. The log line
 * carries counts and reasons only, never the bearer or a payload.
 */
export async function postTrendMeasurements(
  measurements: TrendMeasurement[],
  config: TrendConfig,
  fetchFn: FetchFn,
  log: (message: string) => void = (message) => console.log(message),
): Promise<TrendPostResult> {
  if (!config.ok) {
    log(`[trends] skipped: ${config.reason}`);
    return { posted: false, reason: config.reason, sent: 0, batches: 0 };
  }
  if (measurements.length === 0) {
    log("[trends] skipped: nothing_to_send");
    return { posted: false, reason: "nothing_to_send", sent: 0, batches: 0 };
  }

  const result: TrendPostResult = { posted: true, sent: 0, batches: 0, inserted: 0, duplicate: 0, refused: 0 };
  for (let i = 0; i < measurements.length; i += MAX_MEASUREMENTS_PER_POST) {
    const batch = measurements.slice(i, i + MAX_MEASUREMENTS_PER_POST);
    let response: Response;
    try {
      response = await fetchFn(config.url, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${config.token}` },
        body: JSON.stringify({ measurements: batch }),
      });
    } catch (error) {
      log(`[trends] post failed: network (${(error as Error).name})`);
      return { ...result, posted: false, reason: "network" };
    }
    if (!response.ok) {
      log(`[trends] post failed: status ${response.status}`);
      return { ...result, posted: false, reason: `status_${response.status}` };
    }
    result.batches += 1;
    result.sent += batch.length;
    try {
      const body = await response.json();
      const tally = body?.measurements ?? {};
      if (body?.ok !== true || tally.received !== batch.length ||
          ![tally.inserted,tally.duplicate,tally.refused].every(n => Number.isSafeInteger(n) && n >= 0) ||
          tally.inserted + tally.duplicate + tally.refused !== batch.length) {
        return { ...result, posted: false, reason: "invalid_receipt" };
      }
      result.inserted! += tally.inserted;
      result.duplicate! += tally.duplicate;
      result.refused! += tally.refused;
      if (tally.refused) return { ...result, posted: false, reason: "receiver_refused" };
    } catch {
      return { ...result, posted: false, reason: "invalid_receipt" };
    }
  }
  log(`[trends] posted ${result.sent} in ${result.batches} batches: ${result.inserted} new, ${result.duplicate} already held, ${result.refused} refused`);
  return result;
}
