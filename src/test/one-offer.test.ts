import { describe, expect, it } from "vitest";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import {
  BUYER_LINE,
  DOOR_NAME,
  FIRST_STEP_NAME,
  OFFER_SPOKEN,
  PAYER_LEAD,
  PUBLICATION_CADENCE,
  REPLY_PROMISE,
  RULINGS,
  SPRINT_NAME,
  TALK_PRIMARY_MODE,
  publicOffer,
} from "@/lib/offer";
import { offerJson } from "../../scripts/build-offer-json.mjs";

/**
 * One home per word (ruling pack M2, December 2026).
 *
 * The offer's name, its buyer and the publication's cadence are each written
 * once, in src/lib/offer.ts, and read from there. Five names for the paid offer,
 * four buyers and four cadences had drifted across the site; this test is what
 * stops the next one.
 */

const ROOT = resolve(__dirname, "../..");
const OFFER_FILE = "src/lib/offer.ts";
const CADENCE_HOME = "supabase/functions/_shared/publication.ts";

const TEXT = /\.(tsx?|m?js|cjs|json|html|txt|md|xml|webmanifest)$/;
const walk = (dir: string): string[] => {
  const abs = resolve(ROOT, dir);
  if (!existsSync(abs)) return [];
  if (statSync(abs).isFile()) return [dir];
  return readdirSync(abs).flatMap((name) => {
    if (name === "node_modules") return [];
    const path = join(abs, name);
    const rel = relative(ROOT, path);
    return statSync(path).isDirectory() ? walk(rel) : TEXT.test(name) ? [rel] : [];
  });
};

/** Everything that is, or writes, a word a visitor can read. Tests are not copy. */
const COPY_FILES = [
  ...walk("src").filter((path) => !path.startsWith("src/test/") && !/\.test\.tsx?$/.test(path)),
  ...walk("public"),
  ...walk("api"),
  /* The emails a lead receives are written here, so they are copy too. */
  ...walk("supabase/functions").filter((path) => !path.includes("/fixtures/")),
  "index.html",
  "scripts/generate-llms.mjs",
  "scripts/generate-sitemap.mjs",
  "scripts/generate-answers-feed.mjs",
  "scripts/lib/pages.mjs",
].filter((path) => existsSync(resolve(ROOT, path)));

/* Written by a script from offer.ts, so they carry the words without owning them. */
const GENERATED_FROM_OFFER = new Set(["public/llms.txt", "public/llms-full.txt", "public/.well-known/offer.json"]);

const read = (path: string) => readFileSync(resolve(ROOT, path), "utf8");
const hits = (pattern: RegExp, files: string[]) => files.filter((path) => pattern.test(read(path)));
const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const literal = (text: string) => new RegExp(escape(text), "i");

describe("the offer's words have one home", () => {
  const handWritten = COPY_FILES.filter((path) => path !== OFFER_FILE && !GENERATED_FROM_OFFER.has(path));

  it.each([
    ["the door name", DOOR_NAME],
    ["the first step's name", FIRST_STEP_NAME],
    ["the buyer line", BUYER_LINE],
  ])("writes %s only in offer.ts", (_label, word) => {
    expect(hits(literal(word), handWritten)).toEqual([]);
  });

  it("writes the Sprint's name only in offer.ts and the locked brain contract", () => {
    /* ProductSprint.tsx is approved R3 copy under the route lock and is a
       contract source for /ai-brain; it keeps its words until a material
       review moves it onto the constant. */
    const allowed = new Set(["src/components/mindmake/ProductSprint.tsx"]);
    expect(hits(literal(SPRINT_NAME), handWritten).filter((path) => !allowed.has(path))).toEqual([]);
  });

  it("states a cadence only through its one home", () => {
    /* The cadence lives in supabase/functions/_shared/publication.ts, which the
       edge functions read and offer.ts re-exports. Static pages under public/
       cannot import, so they may write the cadence, but only this one. Code
       under src/ and the emails under supabase/functions read the constant. */
    const code = handWritten.filter(
      (path) =>
        (path.startsWith("src/") || path.startsWith("supabase/functions/")) && path !== CADENCE_HOME,
    );
    expect(hits(literal(PUBLICATION_CADENCE), code)).toEqual([]);
    const STALE_CADENCE = /pieces a week|three pieces|twice a week|daily (email|newsletter|edition)|every (monday|tuesday|wednesday|thursday|friday|sunday)\b/i;
    expect(hits(STALE_CADENCE, COPY_FILES)).toEqual([]);
  });

  it("names no buyer but the ruled one", () => {
    const OLD_BUYERS = /commissioning editor|creative producer|studio owner|business leaders broadly/i;
    expect(hits(OLD_BUYERS, COPY_FILES)).toEqual([]);
  });
});

describe("stale words stay gone", () => {
  /* Each one shipped and was wrong: retired publication names, a cadence the
     publication no longer keeps, a test count no release record shows, and
     subscriber figures nobody can read back. "Fixed price" contradicts the
     canon, where scope and fee are agreed privately. */
  const STALE: Array<[string, RegExp]> = [
    ["a retired publication name", /the money of ai|built with ai/i],
    ["the old cadence", /three pieces a week/i],
    ["an untraced test count", /289 automated tests|355 simulated/i],
    ["an unread subscriber figure", /\b6,000\b|\b9k\b/i],
    ["a public fixed price", /fixed[ -]price/i],
  ];
  it.each(STALE)("keeps %s out of public copy", (_label, pattern) => {
    expect(hits(pattern, COPY_FILES)).toEqual([]);
  });

  it("has deleted the retired chief-of-staff section", () => {
    expect(existsSync(resolve(ROOT, "src/components/mindmake/chiefOfStaff.ts"))).toBe(false);
    expect(existsSync(resolve(ROOT, "src/styles/mindmake-brain-cos.css"))).toBe(false);
  });
});

describe("offer.ts agrees with the canon", () => {
  const northStar = read("project-documentation/00_NORTH_STAR.md");
  const canon = read("project-documentation/01_CANON.md");

  it("carries the buyer line the North Star states under 'Who this is for'", () => {
    const section = northStar.split("## Who this is for")[1]?.trim().split("\n\n")[0];
    expect(section).toBe(BUYER_LINE);
  });

  it("records the door name and the buyer in the canon with their rulings", () => {
    const contract = canon.split("## Current public contract")[1]?.split("\n---")[0] ?? "";
    expect(contract).toContain(`**${DOOR_NAME}**`);
    expect(contract).toContain(`Ruling (Krish, ${RULINGS.doorName})`);
    expect(contract).toContain(BUYER_LINE);
    expect(contract).toContain(`Ruling (Krish, ${RULINGS.buyer})`);
    expect(contract).toContain(`**${FIRST_STEP_NAME}**`);
    expect(contract).toContain(`**${SPRINT_NAME}**`);
  });

  it("carries the spoken offer word for word under its ruling in 'The offer, as it is spoken'", () => {
    const section = canon.split("### The offer, as it is spoken")[1]?.split("\n### ")[0] ?? "";
    expect(section).toContain(`Ruling (Krish, ${RULINGS.offerSpoken})`);
    const paragraphs = [
      OFFER_SPOKEN.whoIAm,
      OFFER_SPOKEN.firstConversation,
      ...OFFER_SPOKEN.whatItBecame,
      OFFER_SPOKEN.howWeStart,
      OFFER_SPOKEN.whatIWontDo,
    ];
    for (const paragraph of paragraphs) expect(section).toContain(`\n\n${paragraph}\n`);
  });

  it("keeps the spoken offer out of the public offer.json", () => {
    const json = JSON.stringify(publicOffer());
    expect(json).not.toContain(OFFER_SPOKEN.whoIAm);
    expect(json).not.toContain(OFFER_SPOKEN.howWeStart);
  });

  it("no longer retires the door name in the canon's banned framing", () => {
    expect(canon).not.toMatch(/chief of staff[”"]? is retired across all public copy/i);
  });

  it("names the door in every current document that retires the old framing", () => {
    /* Ruling (Krish, 2026-12-08): "AI Chief of Staff" is the name of Mindmake's
       Talk door, reversing the 25 Nov retirement. A current document may still
       say the old framing was retired, but only beside the ruling that names the
       door, so no reader takes the 25 November retirement as the last word.
       history/ is the record of what was, and is left as it was written. */
    const docs = walk("project-documentation").filter((path) => path.endsWith(".md") && !path.includes("/history/"));
    const stale = docs.flatMap((path) =>
      read(path)
        .split(/\n\s*\n|\n(?=\s*- )/)
        .filter((block) => /ai chief of staff/i.test(block) && /retire/i.test(block))
        .filter((block) => !block.includes(RULINGS.doorName) && !/8 December 2026/.test(block))
        .map((block) => `${path}: ${block.trim().slice(0, 80)}`),
    );
    expect(stale).toEqual([]);
  });
});

describe("words that wait on Krish stay unset", () => {
  it("keeps the Talk door on the brief until the conversion path is ruled", () => {
    if (RULINGS.conversionPath === null) expect(TALK_PRIMARY_MODE).toBe("brief");
  });

  it("keeps the payer lead and the reply promise null until each is ruled", () => {
    expect(PAYER_LEAD === null).toBe(RULINGS.payerLead === null);
    expect(REPLY_PROMISE === null).toBe(RULINGS.replyPromise === null);
  });

  it("keeps the buyer line out of the public offer.json until Krish rules it may be public", () => {
    /* The canon keeps the buyer archetype off every published surface
       (NOW.md, never_publish), and offer.json goes live on mindmake.co the
       moment main promotes. */
    if (RULINGS.buyerLinePublic === null) {
      expect(publicOffer().buyer_line).toBeNull();
      expect(JSON.stringify(publicOffer())).not.toContain(BUYER_LINE);
    }
  });
});

describe("offer.json", () => {
  it("is the committed output of scripts/build-offer-json.mjs", () => {
    expect(read("public/.well-known/offer.json")).toBe(offerJson());
  });

  it("carries no price and no fee", () => {
    const json = JSON.stringify(publicOffer());
    expect(json).not.toMatch(/\$\s?\d|\bfee\b|credited/i);
    expect(publicOffer().price).toBe("private");
  });

});
