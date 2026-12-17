import { describe, expect, it } from "vitest";
import { ARRIVAL_SRC_PATTERN } from "@/lib/arrival";
import {
  CONSENT_CHOICES,
  CONSENT_WORDS,
  STORY_LOOP,
  checkRecord,
  ideaCandidate,
  mayHandOff,
  proofRecordDraft,
  screen,
  storyArrival,
  storyOfSrc,
  storySrc,
  tallyStoryLeads,
  useCaseDraft,
  type StoryLoopSwitch,
  type StoryRecord,
} from "@/features/story-loop/storyLoop";

/* A synthetic record. Every name in it is invented; no real client data. */
const record = (over: Partial<StoryRecord> = {}): StoryRecord => ({
  id: "S-01",
  consent: { choice: "anonymised", wordsVersion: CONSENT_WORDS.version, givenOn: "2027-01-15" },
  krish: { idea: { yes: true, on: "2027-01-16" }, "use-case": { yes: true, on: "2027-01-16" }, "proof-record": { yes: true, on: "2027-01-16" } },
  role: "Chief Executive",
  sector: "independent film distribution",
  identifiers: ["Example Pictures", "Jo Example", "Lisbon"],
  situation: "A distributor with a slate it believed in and no shared view of which title to back first.",
  theCall: "Decide the lead title from the audience evidence, not the loudest room.",
  theWork: "Built an AI brain holding the team's past calls and what each one taught them.",
  outcome: "The lead title was chosen in one meeting instead of a month.",
  pattern: {
    tension: "A slate of good options and a team that argues from taste alone.",
    move: "Write down how past calls were made, then test the next one against it.",
    lesson: "Taste decides faster when it can see its own track record.",
  },
  mode: "decide",
  icp: "leader",
  ...over,
});

const ALL_ON: Record<StoryLoopSwitch, boolean> = {
  consentStep: true, ideaHandoff: true, useCaseHandoff: true, proofRecordHandoff: true, storyMeasures: true,
};
const APPROVED = { version: CONSENT_WORDS.version, approved: true };

describe("story loop: defaults", () => {
  it("ships with every switch off and consent-v1 approved by Krish", () => {
    expect(Object.values(STORY_LOOP).every((on) => on === false)).toBe(true);
    expect(CONSENT_WORDS.version).toBe("consent-v1");
    expect(CONSENT_WORDS.approved).toBe(true);
  });

  it("holds every hand-off by default, even for a whole record with Krish's yes", () => {
    for (const handoff of ["idea", "use-case", "proof-record"] as const) {
      expect(mayHandOff(record(), handoff).ok).toBe(false);
    }
    expect(ideaCandidate(record()).ok).toBe(false);
  });

  it("offers exactly three choices, each with its words, and no dashes", () => {
    expect([...CONSENT_CHOICES]).toEqual(["named", "anonymised", "private"]);
    const all = JSON.stringify(CONSENT_WORDS);
    expect(all).not.toMatch(/[\u2013\u2014]/);
    for (const c of CONSENT_CHOICES) expect(CONSENT_WORDS.choices[c].words.length).toBeGreaterThan(20);
  });
});

describe("story loop: the gate", () => {
  it("passes a whole, consented, approved story with its switch on", () => {
    expect(mayHandOff(record(), "idea", ALL_ON, APPROVED)).toEqual({ ok: true, reasons: [] });
  });

  it.each([
    ["private", record({ consent: { choice: "private", wordsVersion: CONSENT_WORDS.version, givenOn: "2027-01-15" } }), "chose private"],
    ["withdrawn", record({ consent: { choice: "anonymised", wordsVersion: CONSENT_WORDS.version, givenOn: "2027-01-15", withdrawnOn: "2027-02-01" } }), "withdrew"],
    ["other words", record({ consent: { choice: "anonymised", wordsVersion: "consent-v0", givenOn: "2027-01-15" } }), "different version"],
    ["no yes from Krish", record({ krish: {} }), "Krish has not said yes"],
  ])("holds a story when %s", (_label, r, reason) => {
    const gate = mayHandOff(r, "use-case", ALL_ON, APPROVED);
    expect(gate.ok).toBe(false);
    expect(gate.reasons.join("\n")).toContain(reason);
  });

  it("holds a story while the words are unapproved, whatever the switches say", () => {
    expect(mayHandOff(record(), "idea", ALL_ON, { version: CONSENT_WORDS.version, approved: false }).ok).toBe(false);
  });

  it("asks Krish per hand-off, so a yes to one is not a yes to another", () => {
    const r = record({ krish: { "proof-record": { yes: true, on: "2027-01-16" } } });
    expect(mayHandOff(r, "proof-record", ALL_ON, APPROVED).ok).toBe(true);
    expect(mayHandOff(r, "use-case", ALL_ON, APPROVED).ok).toBe(false);
  });

  it("holds each hand-off on its own switch", () => {
    const off = { ...ALL_ON, useCaseHandoff: false };
    expect(mayHandOff(record(), "use-case", off, APPROVED).ok).toBe(false);
    expect(mayHandOff(record(), "idea", off, APPROVED).ok).toBe(true);
  });

  it("refuses a name on an anonymised story and a named story without one", () => {
    expect(checkRecord(record({ named: { name: "Jo Example", organisation: "Example Pictures" } })).ok).toBe(false);
    expect(checkRecord(record({ consent: { choice: "named", wordsVersion: CONSENT_WORDS.version, givenOn: "2027-01-15" } })).ok).toBe(false);
  });
});

describe("story loop: hand-offs", () => {
  it("files the idea as a pattern with an opaque ref, under content-engine's own source name", () => {
    const result = ideaCandidate(record(), ALL_ON, APPROVED);
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.draft.source_type).toBe("sprint_pattern");
    expect(result.draft.source_ref).toBe("story:S-01");
    expect(result.draft.raw_text).toContain("Taste decides faster");
  });

  it("never lets the pattern name the client, the products or Krish, even for a named story", () => {
    const named = record({
      consent: { choice: "named", wordsVersion: CONSENT_WORDS.version, givenOn: "2027-01-15" },
      named: { name: "Jo Example", organisation: "Example Pictures" },
    });
    for (const leak of ["Jo Example", "Example Pictures", "Lisbon", "Mindmake", "CTRL", "mind/make", "Krish"]) {
      const r = { ...named, pattern: { ...named.pattern, move: `Worked with ${leak} on it.` } };
      const result = ideaCandidate(r, ALL_ON, APPROVED);
      expect(result.ok, leak).toBe(false);
    }
  });

  it("refuses a dash in the pattern", () => {
    const r = record({ pattern: { ...record().pattern, lesson: "Taste decides faster \u2014 with a record." } });
    expect(ideaCandidate(r, ALL_ON, APPROVED).ok).toBe(false);
  });

  it("drafts an anonymised use case at role and sector, for material review, with its measure", () => {
    const result = useCaseDraft(record({ quote: "We chose in one meeting." }), ALL_ON, APPROVED);
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.draft.status).toBe("draft-for-material-review");
    expect(result.draft.attribution).toBe("Chief Executive, independent film distribution");
    expect(result.draft.arrival).toEqual({ from: "mm", src: "story-s01" });
  });

  it("refuses an anonymised use case whose words identify the client", () => {
    const r = record({ outcome: "Example Pictures chose its lead title in one meeting." });
    expect(useCaseDraft(r, ALL_ON, APPROVED).ok).toBe(false);
  });

  it("names a named client on the use case only", () => {
    const named = record({
      consent: { choice: "named", wordsVersion: CONSENT_WORDS.version, givenOn: "2027-01-15" },
      named: { name: "Jo Example", organisation: "Example Pictures" },
    });
    const use = useCaseDraft(named, ALL_ON, APPROVED);
    expect(use.ok && use.draft.attribution).toBe("Jo Example, Chief Executive, Example Pictures");
    const proof = proofRecordDraft(named, ALL_ON, APPROVED);
    expect(proof.ok).toBe(true);
    if (proof.ok) {
      expect(proof.draft).toContain("- **attribution:** Chief Executive, independent film distribution");
      expect(proof.draft).not.toContain("Jo Example");
    }
  });
});

describe("story loop: measures", () => {
  it("tags a story on the existing src= contract and reads it back", () => {
    expect(storySrc("S-01")).toBe("story-s01");
    expect(storySrc("S-120")).toBe("story-s120");
    expect(ARRIVAL_SRC_PATTERN.test(storySrc("S-07"))).toBe(true);
    expect(storyOfSrc("story-s07")).toBe("S-07");
    expect(storyOfSrc("audit")).toBeNull();
    expect(storyArrival("S-02")).toEqual({ from: "mm", src: "story-s02" });
    expect(() => storySrc("Jo Example")).toThrow();
  });

  it("counts briefs and payments per story, across doors, money first", () => {
    const tally = tallyStoryLeads([
      { from_source: "mm", from_surface: "story-s01" },
      { from_source: "ctrl", from_surface: "story-s01", paid: true },
      { from_source: "mm", from_surface: "story-s02" },
      { from_source: "mm", from_surface: "story-s02" },
      { from_source: "mm", from_surface: "audit", paid: true },
      { from_source: null, from_surface: null },
    ]);
    expect(tally).toEqual([
      { story: "S-01", briefs: 2, paid: 1, byDoor: { mm: 1, ctrl: 1 } },
      { story: "S-02", briefs: 2, paid: 0, byDoor: { mm: 2 } },
    ]);
  });

  it("screens whole words only", () => {
    expect(screen("The CTRLs of the deck", ["CTRL"])).toEqual([]);
    expect(screen("Built in CTRL.", ["CTRL"])).toEqual(["CTRL"]);
  });
});
