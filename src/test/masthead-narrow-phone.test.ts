import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync("src/styles/mindmake.css", "utf8");

describe("masthead on a common phone width", () => {
  it("drops the next-step arrow up to at least 430px wide", () => {
    const blocks = [...css.matchAll(/@media \(max-width: (\d+)px\) \{([\s\S]*?)\n\}/g)];
    const widths = blocks
      .filter((m) => m[2].includes(".mm-nav-next > span[aria-hidden=\"true\"]") && m[2].includes("display: none"))
      .map((m) => Number(m[1]));
    expect(widths.length).toBeGreaterThan(0);
    expect(Math.max(...widths)).toBeGreaterThanOrEqual(430);
  });
});
