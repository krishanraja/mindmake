import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

/**
 * This repository is public. Ruling (Krish, 2026-12-26): the internal rates and
 * the client engagement records are held in a private repository, not here.
 * These checks look for the shape of the material, so they quote none of it.
 */
const files = execFileSync("git", ["ls-files", "-z", "--", "*.md"], { encoding: "utf8" })
  .split("\0")
  .filter((path) => path && existsSync(path))
  .map((path) => ({ path, text: readFileSync(path, "utf8").replace(/\r\n/g, "\n") }));

const PUBLIC_KIT_PRICE = "$59";

/** Any amount of money under a "## Pricing" heading, other than the public module price. */
const pricedSections = (text: string) =>
  [...text.matchAll(/^## Pricing\s*$([\s\S]*?)(?=^## |(?![\s\S]))/gm)].flatMap(([, body]) =>
    (body.match(/[$£€]\s?\d+(?:[,.]\d+)*[KkMm]?/g) ?? []).filter((amount) => amount !== PUBLIC_KIT_PRICE),
  );

const holdsRateTable = (text: string) => /^\|.*\b(?:per hour|effective rate)\b.*\|/im.test(text);
const holdsEngagementRecord = (text: string) => /^- \*\*id:\*\* R-\d+/m.test(text);

describe("private terms stay out of this public repository", () => {
  it("reads the documents it guards", () => {
    const paths = files.map((file) => file.path);
    expect(paths).toContain("project-documentation/01_CANON.md");
    expect(paths).toContain("project-documentation/04_PROOF_RECORDS.md");
    expect(paths).toContain("project-documentation/history/ARCHIVE.md");
  });

  it("no pricing section states an amount beyond the public module price", () => {
    expect(files.filter((file) => pricedSections(file.text).length).map((file) => file.path)).toEqual([]);
  });

  it("no document holds a rate table or an engagement record", () => {
    expect(files.filter((file) => holdsRateTable(file.text)).map((file) => file.path)).toEqual([]);
    expect(files.filter((file) => holdsEngagementRecord(file.text)).map((file) => file.path)).toEqual([]);
  });

  it("notices each of them when it comes back", () => {
    expect(pricedSections("## Pricing\n\nModules are $59. A month is $1,234.\n\n## Next\n\n$9")).toEqual(["$1,234"]);
    expect(pricedSections("## Pricing\n\nModules are $59 each.\n")).toEqual([]);
    expect(holdsRateTable("| Who | Effective rate |")).toBe(true);
    expect(holdsEngagementRecord("### R-99\n\n- **id:** R-99\n")).toBe(true);
  });
});
