import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * Brain module sales, read by Control Center as weekly counts. The rules that
 * matter: counts only, nothing changed, the service role alone, and the free
 * codes told apart from money by the marks kits-webhook itself writes. What
 * the counts come to is proven on a real database by the replay.
 */

const ROOT = resolve(__dirname, "../..");
const read = (path: string) => readFileSync(resolve(ROOT, path), "utf8");
const sql = read("supabase/migrations/20261226190000_mindmake_module_counts.sql").replace(/--.*$/gm, "");

describe("the module counts read", () => {
  it("returns a week and three counts, and no name, address, amount or id", () => {
    expect(sql).toMatch(/returns table \(week_of date, modules_paid integer, modules_free_code integer, modules_refunded integer\)/);
    expect(sql).not.toMatch(/amount_cents|file_path|kit_slug|\bp\.email\b/);
  });

  it("changes nothing", () => {
    expect(sql).not.toMatch(/\b(insert|update|delete|truncate|alter|drop)\b/i);
  });

  it("is the service role's alone", () => {
    expect(sql).toMatch(/revoke all on function public\.mindmake_module_counts\(date\)\s+from public, anon, authenticated;/);
    expect(sql.match(/grant [^;]+;/g)).toEqual(["grant execute on function public.mindmake_module_counts(date) to service_role;"]);
  });

  it("tells money from a free code by the marks the webhook writes", () => {
    const core = read("supabase/functions/_shared/kits/core.ts");
    expect(core).toContain('coupon === FOUNDING_COUPON ? "founding" : "member"');
    expect(core).toMatch(/\^pi_\[a-zA-Z0-9_\]\+\$/);
    expect(sql).toContain("p.payment_intent like 'pi\\_%' as paid");
    /* A second claim on a one-module code sends no module, so it is no module taken. */
    expect(core).toContain('owed?: "repeat" | "research"');
    expect(sql).toContain("'owed' is distinct from 'repeat'");
  });

  it("is replayed against a real database by supabase/tests/module_counts.sql", () => {
    expect(read("supabase/tests/module_counts.sql")).toContain("public.mindmake_module_counts(");
  });
});
