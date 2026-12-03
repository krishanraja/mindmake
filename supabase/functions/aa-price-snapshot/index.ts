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
 * Deploy with verify_jwt false and guard on the cron header, as the project's
 * other scheduled functions do.
 */

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { postTrendMeasurements, trendConfig } from "../_shared/trends/post.ts";
import { fetchAllModels, methodFor, toMeasurements, toSnapshotRows } from "./snapshot.ts";

const FETCH_TIMEOUT_MS = 30_000;

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

Deno.serve(async (request) => {
  const expected = Deno.env.get("MINDMAKE_CRON_SECRET")?.trim();
  const presented = request.headers.get("x-mindmake-cron-secret")?.trim();
  if (!expected || presented !== expected) return json(403, { error: "forbidden" });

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
  const rows = toSnapshotRows(fetched.models, snapshotDate);
  if (rows.length === 0) return json(502, { error: "no_models", endpoint: fetched.endpoint });

  const supabase = createClient(supabaseUrl, serviceRoleKey, { auth: { persistSession: false } });
  // Append only: a row already held for this day and model is kept as it was.
  const { error, count } = await supabase
    .from("aa_model_snapshots")
    .upsert(rows, { onConflict: "snapshot_date,model_id", ignoreDuplicates: true, count: "exact" });
  if (error) console.error("[aa-price-snapshot] insert", error.message);

  const trends = await postTrendMeasurements(
    toMeasurements(rows, retrievedAt, methodFor(fetched.endpoint), fetched.indexVersion),
    trendConfig((key) => Deno.env.get(key)),
    fetch,
  );

  if (error) return json(500, { error: "write_failed", trends });
  return json(200, {
    snapshot_date: snapshotDate,
    endpoint: fetched.endpoint,
    pages: fetched.pages,
    models: rows.length,
    inserted: count ?? null,
    trends,
  });
});
