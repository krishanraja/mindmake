import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import {
  AA_ENDPOINTS,
  fetchAllModels,
  methodFor,
  readPage,
  toMeasurements,
  toSnapshotRows,
  type RawModel,
} from "../../supabase/functions/aa-price-snapshot/snapshot";
import { postTrendMeasurements, trendConfig } from "../../supabase/functions/_shared/trends/post";

/**
 * The daily price recorder. These hold three things: a model in the shape
 * Artificial Analysis publishes today maps to real numbers (the old field
 * names left every price null), a rerun never updates or deletes a stored
 * row, and the trend post is skipped or fails without touching the snapshot.
 */

const ROOT = resolve(__dirname, "../..");
const read = (path: string) => readFileSync(resolve(ROOT, path), "utf8");

const current = (over: Partial<RawModel> = {}): RawModel => ({
  id: "0f1e2d3c-0000-4000-8000-000000000001",
  slug: "example-model",
  name: "Example Model",
  model_creator: { name: "Example Lab" },
  evaluations: { artificial_analysis_intelligence_index: 61.2 },
  pricing: { price_1m_input_tokens: 1.25, price_1m_output_tokens: 10 },
  performance_v3: { mean_output_tokens_per_second: 140.5, mean_time_to_first_token_seconds: 0.6 },
  ...over,
});

const jsonResponse = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

describe("mapping a model", () => {
  it("reads the current Artificial Analysis field names", () => {
    const [row] = toSnapshotRows([current()], "2026-12-03");
    expect(row).toMatchObject({
      snapshot_date: "2026-12-03",
      model_id: "0f1e2d3c-0000-4000-8000-000000000001",
      creator: "Example Lab",
      input_price_per_m: 1.25,
      output_price_per_m: 10,
      intelligence: 61.2,
      tokens_per_sec: 140.5,
      ttft_s: 0.6,
    });
  });

  it("still reads the older field names", () => {
    const [row] = toSnapshotRows([{
      id: "legacy",
      pricing: { input_per_million_tokens: 3, output_per_million_tokens: 15 },
      evaluations: { quality_index: 50 },
      median_output_tokens_per_second: 80,
    }], "2026-12-03");
    expect(row).toMatchObject({ input_price_per_m: 3, output_price_per_m: 15, intelligence: 50, tokens_per_sec: 80 });
  });

  it("keeps one row per model per day, the first one read", () => {
    const rows = toSnapshotRows([current(), current({ pricing: { price_1m_input_tokens: 99 } })], "2026-12-03");
    expect(rows).toHaveLength(1);
    expect(rows[0].input_price_per_m).toBe(1.25);
  });

  it("drops a model with no id, slug or name", () => {
    expect(toSnapshotRows([{ pricing: { price_1m_input_tokens: 1 } }], "2026-12-03")).toEqual([]);
  });
});

describe("the trend measurements", () => {
  it("maps each published value to its series with model and creator dims", () => {
    const rows = toSnapshotRows([current()], "2026-12-03");
    const out = toMeasurements(rows, "2026-12-03T11:00:00.000Z", methodFor(AA_ENDPOINTS[0]), 4);
    expect(out.map((m) => m.series_key).sort()).toEqual([
      "aa.intelligence_index",
      "aa.price_input_per_1m",
      "aa.price_output_per_1m",
      "aa.tokens_per_second",
    ]);
    for (const m of out) {
      expect(m.observed_on).toBe("2026-12-03");
      expect(m.retrieved_at).toBe("2026-12-03T11:00:00.000Z");
      expect(m.collector.startsWith("mindmake/")).toBe(true);
      expect(m.dims.model_id).toBe("0f1e2d3c-0000-4000-8000-000000000001");
      expect(m.dims.creator).toBe("Example Lab");
      expect(m.method).toBe("aa.v2.language.models");
    }
    expect(out.find((m) => m.series_key === "aa.intelligence_index")?.dims.index_version).toBe(4);
  });

  it("never posts a fallback score from another scale as the intelligence index", () => {
    const rows = toSnapshotRows([
      { id: "elo-only", model_creator: { name: "Example Lab" }, evaluations: { arena_elo: 1200 } },
      { id: "quality-only", model_creator: { name: "Example Lab" }, evaluations: { quality_index: 50 } },
    ], "2026-12-03");
    expect(rows.map((r) => r.intelligence)).toEqual([1200, 50]);
    const keys = toMeasurements(rows, "2026-12-03T11:00:00.000Z", "aa.v2.language.models", 4).map((m) => m.series_key);
    expect(keys).not.toContain("aa.intelligence_index");
  });

  it("never sends a missing value as zero", () => {
    const rows = toSnapshotRows([current({ pricing: { price_1m_input_tokens: null, price_1m_output_tokens: null } })], "2026-12-03");
    const keys = toMeasurements(rows, "2026-12-03T11:00:00.000Z", "aa.v2.language.models", null).map((m) => m.series_key);
    expect(keys).not.toContain("aa.price_input_per_1m");
    expect(keys).not.toContain("aa.price_output_per_1m");
  });

  it("names the free list as a different method", () => {
    expect(methodFor("/api/v2/language/models/free")).toBe("aa.v2.language.models.free");
  });
});

describe("reading the list", () => {
  it("reads every page until has_more is false", async () => {
    const urls: string[] = [];
    const fetchFn = async (url: string) => {
      urls.push(url);
      const page = Number(new URL(url).searchParams.get("page"));
      return jsonResponse(200, {
        intelligence_index_version: 4,
        pagination: { page, has_more: page < 3 },
        data: [current({ id: `m${page}` })],
      });
    };
    const out = await fetchAllModels(fetchFn, "key");
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    expect(out.models.map((m) => m.id)).toEqual(["m1", "m2", "m3"]);
    expect(out.indexVersion).toBe(4);
    expect(urls.every((u) => u.startsWith("https://artificialanalysis.ai/api/v2/language/models?"))).toBe(true);
  });

  it("moves to the free list when the full list is forbidden", async () => {
    const fetchFn = async (url: string) =>
      url.includes("/free")
        ? jsonResponse(200, { pagination: { has_more: false }, data: [current()] })
        : jsonResponse(403, { error: "pro_only" });
    const out = await fetchAllModels(fetchFn, "key");
    expect(out.ok && out.endpoint).toBe("/api/v2/language/models/free");
  });

  it("reports a bad key as a bad key", async () => {
    const out = await fetchAllModels(async () => jsonResponse(401, {}), "key");
    expect(out).toEqual({ ok: false, reason: "upstream_401:/api/v2/language/models" });
  });

  it("reads a bare list too", () => {
    expect(readPage([current()]).models).toHaveLength(1);
  });
});

describe("posting to the trend store", () => {
  it("is skipped with a reason when the settings are absent", async () => {
    const logs: string[] = [];
    let called = false;
    const out = await postTrendMeasurements(
      [{ series_key: "aa.price_input_per_1m", observed_on: "2026-12-03", value: 1, unit: "x", source: "s", method: "m", collector: "mindmake/x" }],
      trendConfig(() => undefined),
      async () => { called = true; return jsonResponse(200, {}); },
      (line) => logs.push(line),
    );
    expect(called).toBe(false);
    expect(out).toMatchObject({ posted: false, reason: "control_center_url_missing" });
    expect(logs.join(" ")).toMatch(/skipped: control_center_url_missing/);
    expect(trendConfig((k) => (k === "CONTROL_CENTER_URL" ? "https://cc.example" : undefined))).toEqual({ ok: false, reason: "trend_ingest_token_missing" });
  });

  it("posts batches of at most 1000 to the mindmake route with the bearer", async () => {
    const calls: { url: string; init: RequestInit }[] = [];
    const measurements = Array.from({ length: 2300 }, (_, i) => ({
      series_key: "aa.price_input_per_1m", observed_on: "2026-12-03", value: i, unit: "x",
      source: "s", method: "m", collector: "mindmake/aa-price-snapshot",
    }));
    const out = await postTrendMeasurements(
      measurements,
      trendConfig((k) => ({ CONTROL_CENTER_URL: "https://cc.example", TREND_INGEST_TOKEN: "t0ken" } as Record<string, string>)[k]),
      async (url, init) => {
        calls.push({url,init});
        const n = JSON.parse(String(init.body)).measurements.length;
        return jsonResponse(200, {ok:true, measurements:{received:n,inserted:n,duplicate:0,refused:0}});
      },
      () => {},
    );
    expect(calls.map((c) => JSON.parse(String(c.init.body)).measurements.length)).toEqual([1000, 1000, 300]);
    expect(calls[0].url).toBe("https://cc.example/api/trends/mindmake");
    expect((calls[0].init.headers as Record<string, string>).Authorization).toBe("Bearer t0ken");
    expect(out).toMatchObject({ posted: true, sent: 2300, batches: 3 });
  });

  it("never throws when the route is down", async () => {
    const cfg = trendConfig((k) => ({ CONTROL_CENTER_URL: "https://cc.example", TREND_INGEST_TOKEN: "t" } as Record<string, string>)[k]);
    const one = [{ series_key: "aa.x", observed_on: "2026-12-03", value: 1, unit: "x", source: "s", method: "m", collector: "mindmake/x" }];
    await expect(postTrendMeasurements(one, cfg, async () => { throw new TypeError("down"); }, () => {})).resolves.toMatchObject({ posted: false, reason: "network" });
    await expect(postTrendMeasurements(one, cfg, async () => jsonResponse(503, {}), () => {})).resolves.toMatchObject({ posted: false, reason: "status_503" });
    for (const body of [
      {ok:false,measurements:{received:1,inserted:1,duplicate:0,refused:0}},
      {ok:true,measurements:{received:1,inserted:0,duplicate:0,refused:0}},
      {ok:true,measurements:{received:1,inserted:0,duplicate:0,refused:1}},
    ]) expect((await postTrendMeasurements(one,cfg,async()=>jsonResponse(200,body),()=>{})).posted).toBe(false);
  });
});

describe("the stored record is append-only", () => {
  const source = read("supabase/functions/aa-price-snapshot/index.ts");

  it("inserts with ON CONFLICT DO NOTHING, so a rerun keeps the day's first rows", () => {
    expect(source).toMatch(/\.upsert\(rows,\s*\{[^}]*ignoreDuplicates:\s*true/);
  });

  it("never updates or deletes a snapshot row", () => {
    expect(source).not.toMatch(/\.update\(/);
    expect(source).not.toMatch(/\.delete\(/);
    expect(source).not.toMatch(/ignoreDuplicates:\s*false/);
  });

  it("does not let a failed trend post fail the snapshot", () => {
    expect(source.indexOf("await postTrendMeasurements(")).toBeGreaterThan(source.indexOf(".from(\"aa_model_snapshots\")"));
    expect(source).not.toMatch(/if\s*\(!trends\.posted\)\s*return/);
  });
});

describe("panel integrity", () => {
  const page = (id: string, more: boolean, version = 5) => ({
    intelligence_index_version:version, pagination:{has_more:more}, data:[current({id})],
  });
  it("withholds a repeated page, index seam, malformed page, empty page or incomplete total", async () => {
    for (const next of [page("a",false),page("b",false,6),{}, {data:[]},
      {...page("b",false),pagination:{has_more:false,total:3}},
      {...page("b",false),pagination:{has_more:"false"}},
      {...page("b",false),data:[{id:"b",pricing:{price_1m_input_tokens:"1.2"}}]}]) {
      let n=0;
      const out=await fetchAllModels(async () => jsonResponse(200, n++ === 0 ? page("a",true) : next), "test");
      expect(out.ok).toBe(false);
    }
  });
  it("does not report a truncated list as a successful panel", async () => {
    let n=0;
    const out=await fetchAllModels(async () => jsonResponse(200, page(String(++n),true)), "test");
    expect(out).toMatchObject({ok:false, reason:"pagination_limit"});
  });
  it("keeps rate limits and absent entitlement explicit", async () => {
    for (const status of [403,429]) {
      const out=await fetchAllModels(async () => jsonResponse(status,{}), "test");
      expect(out).toMatchObject({ok:false,reason:expect.stringContaining(String(status))});
    }
  });
});


import { panelReadback, postSnapshot } from "../../supabase/functions/aa-price-snapshot/snapshot";

describe("local snapshot before remote delivery", () => {
  const stamp = {retrieved_at:"2026-12-03T01:00:00Z", method:"aa.v2.language.models", index_version:4};
  const saved = toSnapshotRows([current({_snapshot:stamp})],"2026-12-03");
  const measurements = toMeasurements(saved,"2026-12-04T00:00:00Z","other",5);
  it("preserves the first stored vintage through replay", () => {
    expect(panelReadback(saved,saved).ok).toBe(true);
    expect(panelReadback(saved,[]).ok).toBe(false);
    expect(panelReadback(saved,[{...saved[0],model_id:"absent"}]).ok).toBe(false);
    expect(measurements.every(m=>m.retrieved_at===stamp.retrieved_at && m.method===stamp.method)).toBe(true);
    expect(measurements.find(m=>m.series_key==="aa.intelligence_index")?.dims.index_version).toBe(4);
  });
  it("accepts duplicates but refuses missing or partial tallies and unresolved outcomes", async () => {
    const run=(duplicate:number,refused:number)=>postSnapshot(measurements,async()=>({
      posted:true,sent:measurements.length,batches:1,inserted:0,duplicate,refused,
    }));
    expect((await run(measurements.length,0)).posted).toBe(true);
    expect((await run(0,0)).posted).toBe(false);
    expect((await run(0,measurements.length)).posted).toBe(false);
  });
});
