/**
 * brief-pressure-counts
 *
 * Once a day, before the brief retention purge, counts how many leaders picked
 * each AI pressure (and on which route) the day before, and sends those counts
 * to Control Center's trend store as the series mindmake.brief.pressure.
 *
 * Counts only. The database returns no domain, address, id or text, and drops
 * any count under 3 before it answers; counts.ts drops them again. The
 * function stores nothing, sends no email and changes no row.
 *
 * When CONTROL_CENTER_URL or TREND_INGEST_TOKEN is absent, or there is nothing
 * to send, the post is skipped with a logged reason and the run still answers
 * 200. A post that was made and refused answers 502: the source rows are purged
 * later, so the day has to be run again, with {"day": "YYYY-MM-DD"}, first.
 *
 * Deploy with verify_jwt false and guard on the cron header, as the project's
 * other scheduled functions do.
 */

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { postTrendMeasurements, trendConfig } from "../_shared/trends/post.ts";
import { dayToCount, postWasRefused, suppressSmallCounts, toPressureMeasurements } from "./counts.ts";

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

Deno.serve(async (request) => {
  const expected = Deno.env.get("MINDMAKE_CRON_SECRET")?.trim();
  const presented = request.headers.get("x-mindmake-cron-secret")?.trim();
  if (!expected || presented !== expected) return json(403, { error: "forbidden" });

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!supabaseUrl || !serviceRoleKey) return json(503, { error: "service_unavailable" });

  let requested: unknown;
  try {
    const body = await request.json();
    requested = body?.day;
  } catch {
    requested = undefined;
  }
  const now = new Date();
  const day = dayToCount(now, requested);
  if (!day) return json(400, { error: "invalid_day" });

  const supabase = createClient(supabaseUrl, serviceRoleKey, { auth: { persistSession: false } });
  const { data, error } = await supabase.rpc("mindmake_brief_pressure_counts", { p_day: day });
  if (error) {
    console.error("[brief-pressure-counts] read", error.message);
    return json(500, { error: "read_failed" });
  }

  const { kept, suppressed } = suppressSmallCounts(Array.isArray(data) ? data : []);
  const trends = await postTrendMeasurements(
    toPressureMeasurements(kept, day, now.toISOString()),
    trendConfig((key) => Deno.env.get(key)),
    fetch,
  );

  const refused = postWasRefused(trends);
  if (refused) console.error(`[brief-pressure-counts] ${day} was not recorded (${trends.reason}); run it again before the purge`);
  return json(refused ? 502 : 200, { day, groups: kept.length, suppressed, trends });
});
