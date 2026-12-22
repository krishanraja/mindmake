import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

/* The first version of each package that is outside its published security
   advisories, read from `npm audit` on 22 December 2026. A lockfile that goes
   back below one of these brings the hole back without any other test failing.
   Raise a number when a new advisory lands; never lower one. */
const floors: Record<string, string> = {
  "react-router": "7.18.3",
  sharp: "0.35.5",
  vite: "6.4.6",
  esbuild: "0.25.0",
};

const packages = JSON.parse(readFileSync("package-lock.json", "utf8")).packages as Record<string, { version?: string }>;
const parts = (version: string) => version.split("-")[0].split(".").map(Number);
const below = (version: string, floor: string) => {
  const [a, b] = [parts(version), parts(floor)];
  const at = a.findIndex((n, i) => n !== b[i]);
  return at !== -1 && a[at] < b[at];
};

describe("security floors in the lockfile", () => {
  it.each(Object.entries(floors))("%s stays at %s or later, every copy of it", (name, floor) => {
    const copies = Object.entries(packages).filter(([path]) => path.endsWith(`node_modules/${name}`));
    expect(copies.length).toBeGreaterThan(0);
    expect(copies.filter(([, meta]) => below(meta.version!, floor)).map(([path, meta]) => `${path} ${meta.version}`)).toEqual([]);
  });
});
