import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import {
  MIN_COUNT,
  dayToCount,
  suppressSmallCounts,
  toPressureMeasurements,
} from "../../supabase/functions/brief-pressure-counts/counts";

/**
 * Leaders' AI-pressure choices, kept as daily counts before the purge. The
 * rules that matter: a count under 3 never leaves, nothing but the pressure,
 * the route and a count ever leaves, and the database read deletes and
 * changes nothing.
 */

const ROOT = resolve(__dirname, "../..");
const read = (path: string) => readFileSync(resolve(ROOT, path), "utf8");

describe("the small-count floor", () => {
  it("drops any count under 3 and keeps 3 and over", () => {
    const { kept, suppressed } = suppressSmallCounts([
      { pressure_id: "real-problem-still-unclear", entry_route: "home", choices: 1 },
      { pressure_id: "price-no-longer-matches-value", entry_route: "home", choices: 2 },
      { pressure_id: "customers-can-do-more-without-us", entry_route: "gtm", choices: 3 },
      { pressure_id: "important-context-lives-in-my-head", entry_route: "brain", choices: 12 },
    ]);
    expect(MIN_COUNT).toBe(3);
    expect(kept.map((r) => r.choices)).toEqual([3, 12]);
    expect(suppressed).toBe(2);
  });

  it("drops a row of the wrong shape rather than sending it", () => {
    const { kept, suppressed } = suppressSmallCounts([
      { pressure_id: "someone@example.com", entry_route: "home", choices: 9 },
      { pressure_id: "real-problem-still-unclear", entry_route: "Home Page!", choices: 9 },
      { pressure_id: "real-problem-still-unclear", entry_route: "home", choices: 4.5 },
      null,
    ]);
    expect(kept).toEqual([]);
    expect(suppressed).toBe(4);
  });

  it("sends only the pressure, the route and the count", () => {
    const { kept } = suppressSmallCounts([
      { pressure_id: "real-problem-still-unclear", entry_route: "home", choices: 5, company_domain: "acme.example", email: "a@acme.example" },
    ]);
    const [m] = toPressureMeasurements(kept, "2026-12-02", "2026-12-03T01:47:00.000Z");
    expect(m).toEqual({
      series_key: "mindmake.brief.pressure",
      observed_on: "2026-12-02",
      retrieved_at: "2026-12-03T01:47:00.000Z",
      value: 5,
      unit: "count",
      dims: { pressure_id: "real-problem-still-unclear", entry_route: "home" },
      source: "mindmake_brief",
      method: "daily_count_min3",
      collector: "mindmake/brief-pressure-counts",
    });
    expect(JSON.stringify(m)).not.toMatch(/acme|@/);
  });
});

describe("which day is counted", () => {
  const now = new Date("2026-12-03T01:47:00Z");

  it("counts yesterday in UTC by default", () => {
    expect(dayToCount(now)).toBe("2026-12-02");
  });

  it("allows a recent day the purge has not reached", () => {
    expect(dayToCount(now, "2026-11-27")).toBe("2026-11-27");
  });

  it("refuses today, the future, a malformed day or one the purge may have thinned", () => {
    expect(dayToCount(now, "2026-12-03")).toBeNull();
    expect(dayToCount(now, "2027-01-01")).toBeNull();
    expect(dayToCount(now, "2026-11-26")).toBeNull();
    expect(dayToCount(now, "2026-02-30")).toBeNull();
    expect(dayToCount(now, "yesterday")).toBeNull();
  });
});

describe("the database read", () => {
  const sql = read("supabase/migrations/20261203120000_mindmake_brief_pressure_counts.sql");

  it("applies the same floor before anything leaves the database", () => {
    expect(sql).toMatch(/having count\(\*\) >= 3/);
  });

  it("returns counts only and changes nothing", () => {
    expect(sql).toMatch(/returns table \(pressure_id text, entry_route text, choices integer\)/);
    const body = sql.replace(/--.*$/gm, "");
    expect(body).not.toMatch(/\b(delete|update|insert|truncate)\b/i);
    expect(body).not.toMatch(/company_domain|email|request_id|company_research/);
  });

  it("is reachable only by the service role", () => {
    expect(sql).toMatch(/revoke all on function public\.mindmake_brief_pressure_counts\(date\)\s+from public, anon, authenticated/);
    expect(sql).toMatch(/grant execute on function public\.mindmake_brief_pressure_counts\(date\) to service_role/);
    // The wrapper is security invoker, so without this grant every run fails.
    expect(sql).toMatch(/grant execute on function private\.mindmake_brief_pressure_counts\(date\) to service_role/);
    expect(sql).not.toMatch(/grant execute on function private\.mindmake_brief_pressure_counts\(date\) to (public|anon|authenticated)/);
  });

  it("runs before the 02:17 retention purge and carries no project id", () => {
    expect(sql).toContain("'47 1 * * *'");
    expect(sql).not.toMatch(/[a-z]{20}\.supabase\.co/);
  });

  it("the function stores nothing and sends no email", () => {
    const source = read("supabase/functions/brief-pressure-counts/index.ts");
    expect(source).not.toMatch(/\.(insert|update|upsert|delete)\(/);
    expect(source).not.toMatch(/resend/i);
  });
});
