/**
 * The pure half of aa-price-snapshot: where Artificial Analysis publishes its
 * model list, how to read every page of it, and how one model becomes one
 * stored row and up to four trend measurements.
 *
 * Kept apart from index.ts so the Vitest suite can test it without Deno or a
 * network. Nothing here writes anything.
 *
 * Why this was rewritten on 3 December 2026: the function read
 * /api/v2/data/llms/models and looked for `pricing.input_per_million_tokens`
 * and `evaluations.quality_index`. Artificial Analysis now documents its model
 * list at /api/v2/language/models (Pro and above; a Free key gets 403 there
 * and must use /api/v2/language/models/free), paged, with prices at
 * `pricing.price_1m_input_tokens` and `price_1m_output_tokens`, the index at
 * `evaluations.artificial_analysis_intelligence_index`, and speed under
 * `performance` or `performance_v3`. The old names are kept as fallbacks so a
 * response in either shape still maps.
 */

export const AA_BASE = "https://artificialanalysis.ai";

/** Tried in order: the full list first, then the free list a Free key may read. */
export const AA_ENDPOINTS = ["/api/v2/language/models", "/api/v2/language/models/free"] as const;

/** A safety stop on paging, far above the few pages the list runs to. */
export const MAX_PAGES = 25;

export const COLLECTOR = "mindmake/aa-price-snapshot";
export const SOURCE = "artificial_analysis";
export const SOURCE_URL = "https://artificialanalysis.ai/";

export interface RawModel {
  /** Stamped locally on insertion. Earlier rows carry no assumed vintage. */
  _snapshot?: { retrieved_at: string; method: string; index_version: number | null };
  id?: string;
  slug?: string;
  name?: string;
  model_creator?: { name?: string } | null;
  evaluations?: {
    artificial_analysis_intelligence_index?: number | null;
    quality_index?: number | null;
    arena_elo?: number | null;
  } | null;
  pricing?: {
    price_1m_input_tokens?: number | null;
    price_1m_output_tokens?: number | null;
    input_per_million_tokens?: number | null;
    input?: number | null;
    output_per_million_tokens?: number | null;
    output?: number | null;
  } | null;
  performance?: {
    median_output_tokens_per_second?: number | null;
    median_time_to_first_token_seconds?: number | null;
  } | null;
  performance_v3?: {
    mean_output_tokens_per_second?: number | null;
    mean_time_to_first_token_seconds?: number | null;
  } | null;
  median_output_tokens_per_second?: number | null;
  median_time_to_first_token_seconds?: number | null;
}

export interface AaPage {
  models: RawModel[];
  hasMore: boolean;
  indexVersion: number | null;
}

export interface SnapshotRow {
  snapshot_date: string;
  model_id: string;
  name: string | null;
  creator: string | null;
  input_price_per_m: number | null;
  output_price_per_m: number | null;
  intelligence: number | null;
  tokens_per_sec: number | null;
  ttft_s: number | null;
  raw: RawModel;
}

const numberOrNull = (value: unknown): number | null =>
  typeof value === "number" && Number.isFinite(value) ? value : null;

const first = (...values: unknown[]): number | null => {
  for (const value of values) {
    const n = numberOrNull(value);
    if (n !== null) return n;
  }
  return null;
};

/** Read one page body in either the current shape or the older bare list. */
export function readPage(body: unknown): AaPage {
  const b = body as { data?: unknown; pagination?: { has_more?: unknown }; intelligence_index_version?: unknown } | unknown[] | null;
  if (Array.isArray(b)) return { models: b as RawModel[], hasMore: false, indexVersion: null };
  const models = Array.isArray(b?.data) ? (b!.data as RawModel[]) : [];
  return {
    models,
    hasMore: b?.pagination?.has_more === true,
    indexVersion: numberOrNull(b?.intelligence_index_version),
  };
}

export function toSnapshotRow(model: RawModel, snapshotDate: string): SnapshotRow | null {
  const modelId = model.id ?? model.slug ?? model.name;
  if (!modelId) return null;
  return {
    snapshot_date: snapshotDate,
    model_id: String(modelId),
    name: model.name ?? null,
    creator: model.model_creator?.name ?? null,
    input_price_per_m: first(
      model.pricing?.price_1m_input_tokens,
      model.pricing?.input_per_million_tokens,
      model.pricing?.input,
    ),
    output_price_per_m: first(
      model.pricing?.price_1m_output_tokens,
      model.pricing?.output_per_million_tokens,
      model.pricing?.output,
    ),
    intelligence: first(
      model.evaluations?.artificial_analysis_intelligence_index,
      model.evaluations?.quality_index,
      model.evaluations?.arena_elo,
    ),
    tokens_per_sec: first(
      model.performance_v3?.mean_output_tokens_per_second,
      model.performance?.median_output_tokens_per_second,
      model.median_output_tokens_per_second,
    ),
    ttft_s: first(
      model.performance_v3?.mean_time_to_first_token_seconds,
      model.performance?.median_time_to_first_token_seconds,
      model.median_time_to_first_token_seconds,
    ),
    raw: model,
  };
}

/** One model id once per day: the first row read wins, a later duplicate is dropped. */
export function toSnapshotRows(models: RawModel[], snapshotDate: string): SnapshotRow[] {
  const seen = new Set<string>();
  const rows: SnapshotRow[] = [];
  for (const model of models) {
    const row = toSnapshotRow(model, snapshotDate);
    if (!row || seen.has(row.model_id)) continue;
    seen.add(row.model_id);
    rows.push(row);
  }
  return rows;
}

export interface Measurement {
  raw?: { backfill_read_at: string; source_retrieved_at: string; source_method: string };
  series_key: string;
  observed_on: string;
  retrieved_at: string;
  value: number;
  unit: string;
  dims: Record<string, string | number | null>;
  source: string;
  source_url: string;
  method: string;
  collector: string;
}

/**
 * The day's rows as trend measurements. A value Artificial Analysis did not
 * publish is left out, never sent as zero. The intelligence index is sent only
 * from Artificial Analysis's own index field, never a fallback on another
 * scale, and carries its version, because a score is comparable only within
 * one major version.
 */
export function toMeasurements(
  rows: SnapshotRow[],
  retrievedAt: string,
  method: string,
  indexVersion: number | null,
): Measurement[] {
  const out: Measurement[] = [];
  for (const row of rows) {
    const dims = { model_id: row.model_id, creator: row.creator };
    const vintage = row.raw?._snapshot;
    const replay = method === "aa.backfill.aa_model_snapshots";
    const base = { observed_on: row.snapshot_date, retrieved_at: vintage?.retrieved_at ?? retrievedAt,
      ...(replay && vintage ? {raw: {backfill_read_at:retrievedAt,source_retrieved_at:vintage.retrieved_at,source_method:vintage.method}} : {}),
      source: SOURCE, source_url: SOURCE_URL, method: replay ? method : vintage?.method ?? method, collector: COLLECTOR };
    if (row.input_price_per_m !== null) out.push({ ...base, series_key: "aa.price_input_per_1m", value: row.input_price_per_m, unit: "usd_per_1m_tokens", dims });
    if (row.output_price_per_m !== null) out.push({ ...base, series_key: "aa.price_output_per_1m", value: row.output_price_per_m, unit: "usd_per_1m_tokens", dims });
    // Only Artificial Analysis's own index is posted as aa.intelligence_index.
    // The local column may fall back to quality_index or arena_elo, which are
    // other scales, and the trend store is append-only, so a fallback value
    // posted under this series could never be corrected.
    const aaIndex = numberOrNull(row.raw?.evaluations?.artificial_analysis_intelligence_index);
    if (aaIndex !== null) out.push({ ...base, series_key: "aa.intelligence_index", value: aaIndex, unit: "index", dims: { ...dims, index_version: vintage ? vintage.index_version : indexVersion } });
    if (row.tokens_per_sec !== null) out.push({ ...base, series_key: "aa.tokens_per_second", value: row.tokens_per_sec, unit: "tokens_per_second",
      dims: { ...dims, statistic: numberOrNull(row.raw?.performance_v3?.mean_output_tokens_per_second) !== null
        ? "v3_mean" : numberOrNull(row.raw?.performance?.median_output_tokens_per_second ?? row.raw?.median_output_tokens_per_second) !== null
        ? "legacy_median" : "unknown" } });
  }
  return out;
}

/** The method label for a series, so a change of endpoint is a change of method, never a silent splice. */
export const methodFor = (endpoint: string): string =>
  endpoint.endsWith("/free") ? "aa.v2.language.models.free" : "aa.v2.language.models";

type FetchFn = (input: string, init: RequestInit) => Promise<Response>;

export type FetchOutcome =
  | { ok: true; endpoint: string; models: RawModel[]; indexVersion: number | null; pages: number }
  | { ok: false; reason: string };

/**
 * Read every page of the model list. A 403 on the full list moves to the free
 * list; any other failure stops with its status, so a bad key is reported as a
 * bad key rather than retried.
 */
export async function fetchAllModels(fetchFn: FetchFn, apiKey: string, signal?: AbortSignal): Promise<FetchOutcome> {
  let lastReason = "no_endpoint";
  for (const endpoint of AA_ENDPOINTS) {
    const models: RawModel[] = [];
    let indexVersion: number | null = null;
    const seen = new Set<string>();
    let pageCount: number | undefined;
    let page = 1;
    let forbidden = false;
    for (; page <= MAX_PAGES; page++) {
      const response = await fetchFn(`${AA_BASE}${endpoint}?page=${page}`, {
        headers: { "x-api-key": apiKey, Accept: "application/json" },
        signal,
      });
      if (response.status === 403 && page === 1) {
        forbidden = true;
        lastReason = `upstream_403:${endpoint}`;
        break;
      }
      if (!response.ok) return { ok: false, reason: `upstream_${response.status}:${endpoint}` };
      const body = await response.json().catch(() => null);
      const parsed = readPage(body);
      const meta = body?.pagination;
      if (!parsed.models.length || typeof meta?.has_more !== "boolean" ||
        (meta.page !== undefined && meta.page !== page) ||
        (meta.total_pages !== undefined && (!Number.isSafeInteger(meta.total_pages) || meta.total_pages < page ||
          (meta.total_pages > page) !== parsed.hasMore)) ||
        (meta.page_size !== undefined && (!Number.isSafeInteger(meta.page_size) || meta.page_size < parsed.models.length ||
          (parsed.hasMore && parsed.models.length !== meta.page_size))) ||
        (body.intelligence_index_version != null && parsed.indexVersion === null)) {
        return { ok: false, reason: "invalid_page" };
      }
      if (page > 1 && (indexVersion !== parsed.indexVersion || pageCount !== meta.total_pages)) {
        return { ok: false, reason: "panel_changed" };
      }
      indexVersion = parsed.indexVersion;
      pageCount = meta.total_pages;
      for (const model of parsed.models) {
        if (typeof model?.id !== "string" || !model.id.trim() || model._snapshot !== undefined ||
          [model.pricing?.price_1m_input_tokens, model.pricing?.price_1m_output_tokens,
            model.evaluations?.artificial_analysis_intelligence_index,
            model.performance_v3?.mean_output_tokens_per_second, model.performance_v3?.mean_time_to_first_token_seconds]
            .some(v => v != null && numberOrNull(v) === null)) {
          return { ok: false, reason: "invalid_model" };
        }
        if (seen.has(model.id)) return { ok: false, reason: "duplicate_model" };
        seen.add(model.id);
        models.push(model);
      }
      if (!parsed.hasMore) {
        if (meta.total !== undefined && meta.total !== models.length) return { ok: false, reason: "partial_panel" };
        break;
      }
      if (page === MAX_PAGES) return { ok: false, reason: "pagination_limit" };
    }
    if (forbidden) continue;
    if (!models.some(model => [model.pricing?.price_1m_input_tokens, model.pricing?.price_1m_output_tokens,
      model.evaluations?.artificial_analysis_intelligence_index, model.performance_v3?.mean_output_tokens_per_second]
      .some(value => numberOrNull(value) !== null))) return { ok: false, reason: "no_usable_metrics" };
    return { ok: true, endpoint, models, indexVersion, pages: page };
  }
  return { ok: false, reason: lastReason };
}


/** A mixed collection from two runs cannot stand for a single complete panel. */
export function panelReadback(requested: SnapshotRow[], stored: SnapshotRow[]):
  { ok: true; rows: SnapshotRow[] } | { ok: false; reason: string } {
  const ids = new Set(requested.map(row => row.model_id));
  const day = requested[0]?.snapshot_date;
  const vintage = stored[0]?.raw?._snapshot;
  if (!vintage || typeof vintage.retrieved_at !== 'string' || !vintage.retrieved_at.startsWith(day + "T") ||
    !Number.isFinite(Date.parse(vintage.retrieved_at)) ||
    !AA_ENDPOINTS.some(endpoint => methodFor(endpoint) === vintage.method) ||
    !requested.length || requested.length !== stored.length ||
    !stored.every(row => ids.delete(row.model_id) && row.snapshot_date === day &&
      row.raw?._snapshot?.retrieved_at === vintage.retrieved_at &&
      row.raw._snapshot.method === vintage.method && row.raw._snapshot.index_version === vintage.index_version)) {
    return { ok: false, reason: "snapshot_readback_mismatch" };
  }
  return { ok: true, rows: stored };
}

import type { TrendMeasurement, TrendPostResult } from "../_shared/trends/post.ts";

/** This collector requires exact receiver counts, including confirmed duplicates. */
export async function postSnapshot(rows: TrendMeasurement[],
  post: (batch: TrendMeasurement[]) => Promise<TrendPostResult>): Promise<TrendPostResult> {
  const receipt = await post(rows);
  if (!receipt.posted) return receipt;
  const { sent, inserted, duplicate, refused } = receipt;
  if (!rows.length || sent !== rows.length || inserted == null || duplicate == null || refused == null ||
    ![inserted, duplicate, refused].every(n => Number.isSafeInteger(n) && n >= 0) ||
    inserted + duplicate + refused !== sent) {
    return { ...receipt, posted: false, reason: "unconfirmed_receipt" };
  }
  return refused ? { ...receipt, posted: false, reason: "measurement_refused" } : receipt;
}
