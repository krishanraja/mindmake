import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { webcrypto } from "node:crypto";
import { kitTests } from "../../scripts/qa/kits-test-cases";
import { RECORDED_EVENTS } from "../../supabase/functions/_shared/kits/core";

describe("kits catalogue and commerce with mocked providers", () => {
  beforeAll(() => vi.stubGlobal("crypto", webcrypto));
  afterAll(() => vi.unstubAllGlobals());
  for (const [name, test] of kitTests) it(name, test);
});

/* The cases above fake the database, so they once passed while the real
   function refused a settled bank payment. This reads the function itself, as
   the newest migration leaves it. */
describe("the database function behind the webhook", () => {
  const dir = resolve(process.cwd(), "supabase/migrations");
  const definitions = readdirSync(dir).filter((file) => file.endsWith(".sql")).sort()
    .map((file) => readFileSync(resolve(dir, file), "utf8").match(/create (?:or replace )?function public\.kits_record_event\([\s\S]*?end \$\$;/)?.[0])
    .filter((sql): sql is string => Boolean(sql));

  it("handles every event the webhook hands it", () => {
    const body = definitions.at(-1) ?? "";
    const handled = [...body.matchAll(/(?:els)?if p_event_type (?:= |in \()([^)]*?)\)? then/g)]
      .flatMap((branch) => [...branch[1].matchAll(/'([^']+)'/g)].map((name) => name[1]));
    expect(handled.sort()).toEqual([...RECORDED_EVENTS].sort());
  });
});
