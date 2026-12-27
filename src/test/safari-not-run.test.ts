import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

// The Safari leg can only be stood down if three names agree across jobs in one
// workflow. If one drifts, a run with no Mac quietly goes back to reading as a
// failure, or the wrong leg is cancelled.
const workflow = readFileSync(".github/workflows/approved-route-lock.yml", "utf8");
const job = (name: string) => {
  const body = workflow.split(new RegExp(`^  ${name}:\\n`, "m"))[1] ?? "";
  return body.split(/^ {2}[a-z][a-z-]*:\n/m)[0];
};

describe("a Safari check that no Mac took reads as not run", () => {
  it("keeps the Safari leg on a Mac", () => {
    expect(job("browser-verification")).toMatch(/- os: macos-latest\n\s+engine: webkit/);
  });

  it("stands down the Safari leg's group and no other", () => {
    expect(job("browser-verification")).toContain("group: browser-${{ github.run_id }}-${{ matrix.engine }}");
    expect(job("safari-not-run")).toContain("group: browser-${{ github.run_id }}-webkit");
  });

  it("acts only when the watch saw no Mac, and changes nothing on GitHub", () => {
    expect(job("safari-not-run")).toContain("if: needs.safari-runner-watch.outputs.claimed == 'no'");
    expect(job("safari-runner-watch")).toContain('test("^browser-verification .*webkit")');
    expect(workflow).not.toMatch(/actions: write/);
  });
});
