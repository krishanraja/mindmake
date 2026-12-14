/**
 * aa-price-snapshot
 *
 * Records what published models cost and how they score, once a day, and
 * sends the same day's figures to Control Center's trend store.
 *
 * This renders nothing on the site today. It exists because the price history a
 * future cost curve needs cannot be back-filled: every day this does not run is
 * a gap in the record.
 *
 * The day's rows are append-only. A second run on the same day keeps the rows
 * the first run wrote (ON CONFLICT DO NOTHING) and never updates or deletes
 * one. The trend post is a side path: when CONTROL_CENTER_URL or
 * TREND_INGEST_TOKEN is absent it is skipped with a logged reason, and a failed
 * post never fails the local snapshot.
 *
 * Backfill: a POST body {"backfill": true, "from": "YYYY-MM-DD", "to":
 * "YYYY-MM-DD"}, behind the same cron header, sends days already held in
 * aa_model_snapshots to the trend store (backfill.ts). It reads the table
 * only, never calls Artificial Analysis and never writes a row.
 *
 * Deploy with verify_jwt false and guard on the cron header, as the project's
 * other scheduled functions do.
 */

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { postTrendMeasurements, trendConfig } from "../_shared/trends/post.ts";
import { fetchAllModels, methodFor, toMeasurements, toSnapshotRows, panelReadback, postSnapshot } from "./snapshot.ts";
import { isBackfillBody, parseBackfillRequest, runBackfill, readDay, rowFromStored, type ReadOnlyDb } from "./backfill.ts";

const FETCH_TIMEOUT_MS = 30_000;

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

Deno.serve(async (request) => {
  const expected = Deno.env.get("MINDMAKE_CRON_SECRET")?.trim();
  const presented = request.headers.get("x-mindmake-cron-secret")?.trim();
  if (!expected || presented !== expected) return json(403, { error: "forbidden" });

  let body: unknown = null;
  if (request.method === "POST") {
    try {
      body = await request.json();
    } catch {
      body = null; // The daily cron may post no body or a non-JSON one; that is the daily run.
    }
  }
  if (isBackfillBody(body)) return backfill(body);

  const apiKey = Deno.env.get("ARTIFICIALANALYSIS_API_KEY");
  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!apiKey || !supabaseUrl || !serviceRoleKey) {
    console.error("[aa-price-snapshot] missing configuration", {
      artificialanalysis_key: Boolean(apiKey),
      supabase_url: Boolean(supabaseUrl),
      service_role: Boolean(serviceRoleKey),
    });
    return json(503, { error: "service_unavailable" });
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  let fetched;
  try {
    fetched = await fetchAllModels(fetch, apiKey, controller.signal);
  } catch (error) {
    fetched = { ok: false as const, reason: `fetch_${(error as Error).name}` };
  } finally {
    clearTimeout(timer);
  }
  if (!fetched.ok) {
    console.error("[aa-price-snapshot] fetch", fetched.reason);
    return json(502, { error: "upstream_unavailable", reason: fetched.reason });
  }

  const retrievedAt = new Date().toISOString();
  const snapshotDate = retrievedAt.slice(0, 10);
  const method = methodFor(fetched.endpoint);
  const rows = toSnapshotRows(fetched.models.map(model => ({ ...model,
    _snapshot: { retrieved_at: retrievedAt, method, index_version: fetched.indexVersion },
  })), snapshotDate);
  if (rows.length === 0) return json(502, { error: "no_models", endpoint: fetched.endpoint });

  const supabase = createClient(supabaseUrl, serviceRoleKey, { auth: { persistSession: false } });
  // Append only: a row already held for this day and model is kept as it was.
  const { error, count } = await supabase
    .from("aa_model_snapshots")
    .upsert(rows, { onConflict: "snapshot_date,model_id", ignoreDuplicates: true, count: "exact" });
  if (error) return json(500, { error: "write_failed", trends: { posted: false, reason: "write_failed" } });

  // An ignored conflict can leave a different earlier reading in storage.
  // Publish only persisted rows, with their original times and index version.
  const saved = await readDay(supabase as unknown as ReadOnlyDb, snapshotDate);
  if (!saved.ok) return json(500, { error: saved.reason, trends: { posted: false } });
  const panel = panelReadback(rows, saved.rows.map(rowFromStored));
  if (!panel.ok) return json(409, { error: panel.reason, trends: { posted: false } });
  const measurements = toMeasurements(panel.rows, retrievedAt, method, fetched.indexVersion);
  const trends = await postSnapshot(measurements, async batch => {
    return await postTrendMeasurements(batch, trendConfig((key) => Deno.env.get(key)), fetch);
  });
  return json(200, {
    snapshot_date: snapshotDate,
    endpoint: fetched.endpoint,
    pages: fetched.pages,
    models: rows.length,
    inserted: count ?? null,
    trends,
  });
});

/** The backfill branch: reads the stored table and posts it; never inserts, updates or deletes. */
async function backfill(body: unknown): Promise<Response> {
  const retrievedAt = new Date().toISOString();
  const parsed = parseBackfillRequest(body, retrievedAt.slice(0, 10));
  if (!parsed.ok) return json(400, { error: "invalid_backfill", reason: parsed.reason });

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!supabaseUrl || !serviceRoleKey) {
    console.error("[aa-price-snapshot] backfill missing configuration", {
      supabase_url: Boolean(supabaseUrl),
      service_role: Boolean(serviceRoleKey),
    });
    return json(503, { error: "service_unavailable" });
  }
  const config = trendConfig((key) => Deno.env.get(key));
  if (!config.ok) return json(503, { error: "trend_store_unconfigured", reason: config.reason });

  const supabase = createClient(supabaseUrl, serviceRoleKey, { auth: { persistSession: false } });
  const result = await runBackfill(
    supabase as unknown as ReadOnlyDb,
    parsed.days,
    retrievedAt,
    (measurements) => postSnapshot(measurements, batch => postTrendMeasurements(batch, config, fetch)),
  );
  console.log("[aa-price-snapshot] backfill", JSON.stringify({ from: result.from, to: result.to, totals: result.totals, stopped: result.stopped ?? null }));
  return json(result.stopped ? 502 : 200, { backfill: result });
}
