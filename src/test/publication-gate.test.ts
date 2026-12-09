import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import {
  PUBLICATION_JSON_URL,
  READ_LINE_LABEL,
  READ_SURFACES,
  parsePublication,
  readLineFor,
  readLineHref,
  readLineOpen,
  readPublication,
} from "../../supabase/functions/_shared/publication";
import { refreshReadLine, resetReadLine } from "@/lib/publicationGate";
import buildSnapshot from "@/data/publication.json";

/**
 * M7: the Read line, "Make Your Mind Up: Brain Food, free", shows only while
 * Brain Food is really sending. Missing evidence never opens it.
 */

const DAY = 864e5;
const NOW = Date.parse("2026-12-19T09:00:00Z");
const sentAgo = (days: number) => new Date(NOW - days * DAY).toISOString();

const answer = (body: unknown, ok = true) =>
  (async () => ({ ok, json: async () => body })) as unknown as typeof fetch;

describe("the Read line's rule", () => {
  it("opens while Brain Food was sent 7 days ago or less", () => {
    expect(readLineOpen({ sending: true, last_brain_food_sent: sentAgo(0) }, NOW)).toBe(true);
    expect(readLineOpen({ sending: true, last_brain_food_sent: sentAgo(6.9) }, NOW)).toBe(true);
    expect(readLineOpen({ sending: true, last_brain_food_sent: sentAgo(7) }, NOW)).toBe(true);
  });

  it("closes once the last send is more than 7 days old", () => {
    expect(readLineOpen({ sending: true, last_brain_food_sent: sentAgo(7.01) }, NOW)).toBe(false);
    expect(readLineOpen({ sending: true, last_brain_food_sent: sentAgo(30) }, NOW)).toBe(false);
  });

  it("stays closed on any missing or contradicting evidence", () => {
    expect(readLineOpen(null, NOW)).toBe(false);
    expect(readLineOpen(undefined, NOW)).toBe(false);
    expect(readLineOpen({ sending: false, last_brain_food_sent: sentAgo(1) }, NOW)).toBe(false);
    expect(readLineOpen({ sending: true, last_brain_food_sent: null }, NOW)).toBe(false);
    expect(readLineOpen({ sending: true, last_brain_food_sent: "not a date" }, NOW)).toBe(false);
    // A date far in the future is not a send.
    expect(readLineOpen({ sending: true, last_brain_food_sent: sentAgo(-3) }, NOW)).toBe(false);
  });

  it("reads only the published shape", () => {
    expect(parsePublication({ sending: true, last_brain_food_sent: "2026-12-12T08:00:00Z", state: "sending" }))
      .toEqual({ sending: true, last_brain_food_sent: "2026-12-12T08:00:00Z" });
    expect(parsePublication({ sending: "yes", last_brain_food_sent: null })).toBeNull();
    expect(parsePublication({ last_brain_food_sent: null })).toBeNull();
    expect(parsePublication({ sending: true, last_brain_food_sent: 12 })).toBeNull();
    expect(parsePublication([])).toBeNull();
    expect(parsePublication(null)).toBeNull();
  });
});

describe("the link it carries", () => {
  it("says the same words everywhere and names the door and surface", () => {
    expect(READ_LINE_LABEL).toBe("Make Your Mind Up: Brain Food, free");
    expect(readLineHref("day14")).toBe("https://makeyourmindup.ai/?subscribe&from=mm&src=day14");
    expect(PUBLICATION_JSON_URL).toBe("https://makeyourmindup.ai/.well-known/publication.json");
  });

  it("uses surfaces makeyourmindup's counter admits", () => {
    // makeyourmindup apps/cover/lib/tally.ts: SRC = /^[a-z0-9][a-z0-9-]{0,31}$/
    for (const src of READ_SURFACES) expect(src).toMatch(/^[a-z0-9][a-z0-9-]{0,31}$/);
  });

  it("gives an email nothing while closed", () => {
    expect(readLineFor("brief-email", false)).toBeNull();
    expect(readLineFor("brief-email", true)).toEqual({
      label: READ_LINE_LABEL,
      href: "https://makeyourmindup.ai/?subscribe&from=mm&src=brief-email",
    });
  });
});

describe("reading publication.json", () => {
  it("returns the state on a good answer", async () => {
    await expect(readPublication(answer({ sending: true, last_brain_food_sent: sentAgo(1) })))
      .resolves.toEqual({ sending: true, last_brain_food_sent: sentAgo(1) });
  });

  it("returns null when it cannot be read, never throws", async () => {
    await expect(readPublication(answer({}, false))).resolves.toBeNull();
    await expect(readPublication(answer({ nonsense: true }))).resolves.toBeNull();
    const broken = (async () => { throw new Error("offline"); }) as unknown as typeof fetch;
    await expect(readPublication(broken)).resolves.toBeNull();
  });
});

describe("the site's gate", () => {
  it("ships closed: Brain Food has not sent yet", () => {
    expect(buildSnapshot).toEqual({ sending: false, last_brain_food_sent: null });
    expect(readLineOpen(parsePublication(buildSnapshot), Date.now())).toBe(false);
  });

  it("opens on a runtime answer and closes again on a stale one", async () => {
    try {
      resetReadLine(null, NOW);
      await expect(refreshReadLine(answer({ sending: true, last_brain_food_sent: sentAgo(2) }), () => NOW)).resolves.toBe(true);
      await expect(refreshReadLine(answer({ sending: false, last_brain_food_sent: sentAgo(9) }), () => NOW)).resolves.toBe(false);
    } finally {
      resetReadLine();
    }
  });

  it("keeps what it knew when the runtime read fails, judged again by the clock", async () => {
    try {
      resetReadLine({ sending: true, last_brain_food_sent: sentAgo(2) }, NOW);
      await expect(refreshReadLine(answer({}, false), () => NOW)).resolves.toBe(true);
      // Six days later the same knowledge is eight days old: hidden.
      await expect(refreshReadLine(answer({}, false), () => NOW + 6 * DAY)).resolves.toBe(false);
    } finally {
      resetReadLine();
    }
  });

  it("is read at build time without ever failing the build", () => {
    const pkg = JSON.parse(readFileSync(resolve(process.cwd(), "package.json"), "utf8"));
    expect(pkg.scripts.build).toContain("node scripts/fetch-publication.mjs");
    const script = readFileSync(resolve(process.cwd(), "scripts/fetch-publication.mjs"), "utf8");
    expect(script).toContain("https://makeyourmindup.ai/.well-known/publication.json");
    expect(script).toContain("status: 'KEPT'");
    expect(script).not.toMatch(/process\.exit\(1\)|throw error/);
  });
});
