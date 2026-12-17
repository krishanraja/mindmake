/**
 * The story loop: step 5 of the ecosystem loop Krish approved on 9 December
 * 2026 (content, CTRL Brain, mindmake.co, free session, first paid session,
 * the Sprint, then back to content).
 *
 * Every finished Sprint can end with a story Krish is allowed to tell. At day
 * 30 the client chooses named, anonymised or private, and sees the exact words
 * below. A consented story then feeds three hand-offs, each behind its own
 * switch and each needing Krish's yes for that story:
 *
 *   1. an idea candidate for content-engine's intake, as an anonymised
 *      pattern only (never a client, never Mindmake or CTRL inside
 *      makeyourmindup editorial);
 *   2. a use case draft for mindmake.co, which still goes through the
 *      material-review gate before any page shows it;
 *   3. a proof record draft in the 04_PROOF_RECORDS.md field schema, at role
 *      and sector only.
 *
 * And one measure: every surface that carries the story links with
 * src=story-<id>, the existing from=/src= arrival contract (src/lib/arrival.ts),
 * so Control Center can count the briefs and payments each story brings.
 *
 * WALL: this repository is public. The consent record itself names a real
 * client and never lives here; scripts/story-loop/story-loop.mjs refuses a
 * record path inside the repository. This file holds only the contract, the
 * words and pure functions. It imports nothing, so node runs it directly.
 */

/* ------------------------------------------------------------------ */
/* Switches. Every one defaults off; each is turned on by its own pull  */
/* request with Krish's ruling recorded in the commit body.             */
/* ------------------------------------------------------------------ */

export const STORY_LOOP = {
  /** CTRL's day-30 record asks the consent question with CONSENT_WORDS. */
  consentStep: false,
  /** A consented story may be filed as a content-engine idea candidate. */
  ideaHandoff: false,
  /** A consented story may become a use case draft for material review. */
  useCaseHandoff: false,
  /** A consented story may become a proof record draft. */
  proofRecordHandoff: false,
  /** Surfaces that carry a story link with src=story-<id>. */
  storyMeasures: false,
} as const;

export type StoryLoopSwitch = keyof typeof STORY_LOOP;

/* ------------------------------------------------------------------ */
/* The consent step: the exact words the client sees at day 30.         */
/* ------------------------------------------------------------------ */

export type ConsentChoice = "named" | "anonymised" | "private";
export const CONSENT_CHOICES: readonly ConsentChoice[] = ["named", "anonymised", "private"];

/**
 * The words are versioned. A record carries the version its client saw, and a
 * story can only be told under a version Krish has approved. `approved` stays
 * true since Krish approved consent-v1 on 17 December 2026; any change to the
 * words is a new version, approved afresh. While it is false no story
 * passes the gate, whatever the switches say.
 */
export const CONSENT_WORDS = {
  version: "consent-v1",
  approved: true,
  question: "Your 30 days are done. Can we tell the story of what changed?",
  choices: {
    named: {
      label: "Tell it with my name",
      words:
        "You may use my name, my role and my organisation, and quote my words exactly as I said them. The lesson in it may also shape what you write and film, without my name or anything that points to me. Nothing is published until I have seen it.",
    },
    anonymised: {
      label: "Tell it without my name",
      words:
        "Use my role and sector only, with no detail that could identify me or my organisation. The lesson in it may also shape what you write and film. Nothing is published until I have seen it.",
    },
    private: {
      label: "Keep it private",
      words: "Nothing about my work is published or shared outside Mindmake.",
    },
  },
  after: "You can change your mind at any time by writing to us, and we will take down anything not yet published.",
} as const;

/* ------------------------------------------------------------------ */
/* The record. It lives privately (never in this repository).           */
/* ------------------------------------------------------------------ */

/** Story ids are opaque: S- and two or three digits. They name nobody. */
export const STORY_ID_PATTERN = /^S-\d{2,3}$/;

export type Handoff = "idea" | "use-case" | "proof-record";
export const HANDOFFS: readonly Handoff[] = ["idea", "use-case", "proof-record"];

export interface StoryRecord {
  id: string;
  /** What the client chose, and the version of the words they saw. */
  consent: {
    choice: ConsentChoice;
    wordsVersion: string;
    /** ISO date the client chose. */
    givenOn: string;
    /** ISO date the client withdrew, if they did. A withdrawn story passes nothing. */
    withdrawnOn?: string;
  };
  /** Krish's yes, per hand-off, for this story. Absent means no. */
  krish?: Partial<Record<Handoff, { yes: true; on: string }>>;
  /** Role and sector only: what an anonymised telling may say. */
  role: string;
  sector: string;
  /** Only for a named story: the client's own name and organisation. */
  named?: { name: string; organisation: string };
  /**
   * Words that would identify the client (names, organisation, products,
   * places, a distinctive figure). Every public draft is screened against
   * them, and the content-engine pattern against them and the product names.
   */
  identifiers: string[];
  /** The story, in the 04_PROOF_RECORDS.md shape. */
  situation: string;
  theCall: string;
  theWork: string;
  outcome: string;
  /** The client's own words, verbatim, only if they gave some. */
  quote?: string;
  /** The pattern a stranger can learn from, with nothing that points to the client. */
  pattern: { tension: string; move: string; lesson: string };
  /** The proof record's mode and buyer, as 04_PROOF_RECORDS.md names them. */
  mode: "decide" | "reposition" | "rebuild" | "os";
  icp: "leader" | "enterprise" | "capital" | "sme" | "founder";
}

/* ------------------------------------------------------------------ */
/* The gate.                                                            */
/* ------------------------------------------------------------------ */

export interface GateResult {
  ok: boolean;
  reasons: string[];
}

const SWITCH_FOR: Record<Handoff, StoryLoopSwitch> = {
  idea: "ideaHandoff",
  "use-case": "useCaseHandoff",
  "proof-record": "proofRecordHandoff",
};

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

/** The record's own shape, checked before anything reads it. Pure. */
export function checkRecord(record: StoryRecord): GateResult {
  const reasons: string[] = [];
  if (!STORY_ID_PATTERN.test(record.id ?? "")) reasons.push("id is not S- and two or three digits");
  if (!CONSENT_CHOICES.includes(record.consent?.choice)) reasons.push("consent choice is not named, anonymised or private");
  if (!ISO_DATE.test(record.consent?.givenOn ?? "")) reasons.push("consent has no date");
  if (record.consent?.choice === "named" && !record.named) reasons.push("a named story has no name on record");
  if (record.consent?.choice !== "named" && record.named) reasons.push("only a named story may carry a name");
  if (!Array.isArray(record.identifiers) || record.identifiers.length === 0) {
    reasons.push("no identifiers listed, so no draft can be screened");
  }
  for (const field of ["role", "sector", "situation", "theCall", "theWork", "outcome"] as const) {
    if (typeof record[field] !== "string" || !record[field].trim()) reasons.push(`${field} is empty`);
  }
  if (!record.pattern?.tension || !record.pattern?.move || !record.pattern?.lesson) reasons.push("the pattern is incomplete");
  return { ok: reasons.length === 0, reasons };
}

/**
 * May this story pass to this hand-off? Only when the record is whole, the
 * client chose named or anonymised under approved words and has not withdrawn,
 * Krish said yes to this hand-off for this story, and its switch is on. Pure:
 * the switches and words are passed in so tests can hold each condition.
 */
export function mayHandOff(
  record: StoryRecord,
  handoff: Handoff,
  switches: Record<StoryLoopSwitch, boolean> = STORY_LOOP,
  words: { version: string; approved: boolean } = CONSENT_WORDS,
): GateResult {
  const reasons = [...checkRecord(record).reasons];
  if (!words.approved) reasons.push(`the consent words (${words.version}) are not approved by Krish yet`);
  if (record.consent?.wordsVersion !== words.version) reasons.push("the client saw a different version of the words");
  if (record.consent?.choice === "private") reasons.push("the client chose private");
  if (record.consent?.withdrawnOn) reasons.push("the client withdrew consent");
  const yes = record.krish?.[handoff];
  if (!yes || yes.yes !== true || !ISO_DATE.test(yes.on)) reasons.push(`Krish has not said yes to the ${handoff} hand-off for this story`);
  if (!switches[SWITCH_FOR[handoff]]) reasons.push(`the ${SWITCH_FOR[handoff]} switch is off`);
  return { ok: reasons.length === 0, reasons };
}

/* ------------------------------------------------------------------ */
/* Screens.                                                             */
/* ------------------------------------------------------------------ */

/** Never inside makeyourmindup editorial (content-engine's kill list, product_in_editorial). */
const PRODUCT_NAMES = ["Mindmake", "mind/make", "Mindmaker", "CTRL", "Krish"];

function escapeRe(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** The words in `text` that must not be there. Whole words, any case. Pure. */
export function screen(text: string, banned: readonly string[]): string[] {
  const hits = banned.filter((word) => word.trim() && new RegExp(`(^|[^\\p{L}\\p{N}])${escapeRe(word.trim())}($|[^\\p{L}\\p{N}])`, "iu").test(text));
  if (/[\u2013\u2014]/.test(text)) hits.push("a dash (en or em)");
  return hits;
}

/* ------------------------------------------------------------------ */
/* The three hand-offs. Each returns a draft or the reasons it cannot.  */
/* None publishes, sends or writes anywhere: the caller files it.       */
/* ------------------------------------------------------------------ */

export type Draft<T> = { ok: true; draft: T } | { ok: false; reasons: string[] };

/** content-engine's intake row (POST /api/content-ideas): the sprint_pattern source Krish allowed on 17 December 2026. */
export interface IdeaCandidate {
  raw_text: string;
  source_type: "sprint_pattern";
  /** Opaque: lets content-engine count pieces made from each story, names nobody. */
  source_ref: string;
}

export function ideaCandidate(
  record: StoryRecord,
  switches: Record<StoryLoopSwitch, boolean> = STORY_LOOP,
  words: { version: string; approved: boolean } = CONSENT_WORDS,
): Draft<IdeaCandidate> {
  const gate = mayHandOff(record, "idea", switches, words);
  if (!gate.ok) return { ok: false, reasons: gate.reasons };
  const { tension, move, lesson } = record.pattern;
  const raw_text = [`The tension: ${tension}`, `The move: ${move}`, `The lesson: ${lesson}`].join("\n");
  // The pattern never names the client, whatever they chose: a named client
  // never appears inside makeyourmindup editorial, and nor do the products.
  const banned = [...record.identifiers, record.named?.name ?? "", record.named?.organisation ?? "", ...PRODUCT_NAMES];
  const hits = screen(raw_text, banned);
  if (hits.length) return { ok: false, reasons: hits.map((hit) => `the pattern says "${hit}"`) };
  return { ok: true, draft: { raw_text, source_type: "sprint_pattern", source_ref: `story:${record.id}` } };
}

/** A use case draft for mindmake.co. It is a candidate for the material-review gate, never a page. */
export interface UseCaseDraft {
  storyId: string;
  status: "draft-for-material-review";
  attribution: string;
  heading: string;
  outcome: string;
  startingPoint: string;
  whatWeDid: string;
  quote?: string;
  /** The link every surface carrying this story uses (src=story-<id>). */
  arrival: { from: "mm"; src: string };
}

export function useCaseDraft(
  record: StoryRecord,
  switches: Record<StoryLoopSwitch, boolean> = STORY_LOOP,
  words: { version: string; approved: boolean } = CONSENT_WORDS,
): Draft<UseCaseDraft> {
  const gate = mayHandOff(record, "use-case", switches, words);
  if (!gate.ok) return { ok: false, reasons: gate.reasons };
  const named = record.consent.choice === "named" && record.named;
  const attribution = named ? `${record.named!.name}, ${record.role}, ${record.named!.organisation}` : `${record.role}, ${record.sector}`;
  const draft: UseCaseDraft = {
    storyId: record.id,
    status: "draft-for-material-review",
    attribution,
    heading: record.pattern.lesson,
    outcome: record.outcome,
    startingPoint: record.situation,
    whatWeDid: record.theWork,
    ...(record.quote ? { quote: record.quote } : {}),
    arrival: storyArrival(record.id),
  };
  if (!named) {
    const text = [draft.heading, draft.outcome, draft.startingPoint, draft.whatWeDid, draft.quote ?? ""].join("\n");
    const hits = screen(text, record.identifiers);
    if (hits.length) return { ok: false, reasons: hits.map((hit) => `an anonymised draft says "${hit}"`) };
  }
  return { ok: true, draft };
}

/** A proof record draft, in the 04_PROOF_RECORDS.md field schema, at role and sector only. */
export function proofRecordDraft(
  record: StoryRecord,
  switches: Record<StoryLoopSwitch, boolean> = STORY_LOOP,
  words: { version: string; approved: boolean } = CONSENT_WORDS,
): Draft<string> {
  const gate = mayHandOff(record, "proof-record", switches, words);
  if (!gate.ok) return { ok: false, reasons: gate.reasons };
  const lines = [
    `### ${record.id}`,
    "",
    `- **id:** ${record.id}`,
    `- **mode:** ${record.mode}`,
    `- **icp:** ${record.icp}`,
    `- **industry:** ${record.sector}`,
    `- **situation:** ${record.situation}`,
    `- **the-call:** ${record.theCall}`,
    `- **the-work:** ${record.theWork}`,
    `- **outcome:** ${record.outcome}`,
    ...(record.quote ? [`- **pull-quote:** "${record.quote}"`] : []),
    `- **attribution:** ${record.role}, ${record.sector}`,
  ];
  const text = lines.join("\n");
  // The proof bank keeps role and sector only, even for a named client.
  const banned = [...record.identifiers, record.named?.name ?? "", record.named?.organisation ?? ""];
  const hits = screen(text, banned);
  if (hits.length) return { ok: false, reasons: hits.map((hit) => `the proof record says "${hit}"`) };
  return { ok: true, draft: text };
}

/* ------------------------------------------------------------------ */
/* The measures.                                                        */
/* ------------------------------------------------------------------ */

/** The surface tag a story carries on the from=/src= contract. Matches ARRIVAL_SRC_PATTERN. */
export function storySrc(storyId: string): string {
  if (!STORY_ID_PATTERN.test(storyId)) throw new Error(`not a story id: ${storyId}`);
  return `story-${storyId.toLowerCase().replace("-", "")}`;
}

/** The arrival a brief opened from a story's use case carries. */
export function storyArrival(storyId: string): { from: "mm"; src: string } {
  return { from: "mm", src: storySrc(storyId) };
}

/** The story a surface tag names, or null. Pure. */
export function storyOfSrc(src: string | null | undefined): string | null {
  const match = /^story-s(\d{2,3})$/.exec(src ?? "");
  return match ? `S-${match[1]}` : null;
}

/**
 * Leads per story, from brief rows as Control Center reads them
 * (private.mindmake_brief_requests: from_source, from_surface, and whether its
 * talk_ref was paid). Pure: Krish sees which stories bring leads and which
 * bring money, whatever door the visit came through (mm for the use case,
 * ctrl for a CTRL Brain that saved the story).
 */
export interface BriefRow {
  from_source?: string | null;
  from_surface?: string | null;
  paid?: boolean;
}

export interface StoryTally {
  story: string;
  briefs: number;
  paid: number;
  byDoor: Record<string, number>;
}

export function tallyStoryLeads(rows: readonly BriefRow[]): StoryTally[] {
  const tallies = new Map<string, StoryTally>();
  for (const row of rows) {
    const story = storyOfSrc(row.from_surface);
    if (!story) continue;
    const tally = tallies.get(story) ?? { story, briefs: 0, paid: 0, byDoor: {} };
    tally.briefs += 1;
    if (row.paid) tally.paid += 1;
    const door = row.from_source ?? "brief";
    tally.byDoor[door] = (tally.byDoor[door] ?? 0) + 1;
    tallies.set(story, tally);
  }
  return [...tallies.values()].sort((a, b) => b.paid - a.paid || b.briefs - a.briefs || a.story.localeCompare(b.story));
}
