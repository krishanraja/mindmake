/**
 * @file lint.ts
 * @description The krish-voice rules that model-written words must pass before
 *   a visitor reads them in Krish's name (brief-deep-read's choices and brief).
 *
 *   Written from the rules in the deep-read contract (2026-12-17) and the
 *   krish-voice kill list as this repository knows it: the canonical list lives
 *   in krishanraja/ai-harness skills/krish-voice/references/kill-list.json, which
 *   this build session could not read (GitHub access to ai-harness was not
 *   enabled), so the banned vocabulary below is a local subset. Replace it with
 *   the vendored JSON once that repository is attached, and record its commit.
 *
 *   Pure: no I/O. Returns the list of rules a string breaks; empty means pass.
 */

/** Words the kill list bans as AI tells (local subset, see header). */
export const BANNED_WORDS = [
  "delve", "delves", "delving", "leverage", "leverages", "leveraging", "unlock", "unlocks", "unlocking",
  "seamless", "seamlessly", "game-changer", "game changer", "revolutionise", "revolutionize", "robust",
  "synergy", "synergies", "empower", "empowers", "empowering", "elevate", "elevates", "harness",
  "harnessing", "landscape", "cutting-edge", "transformative", "holistic", "paradigm", "tapestry",
  "realm", "supercharge", "supercharged", "streamline", "streamlined", "in today's", "ever-evolving",
  "navigate the", "journey", "testament", "pivotal", "crucial", "embark", "foster", "bespoke solution",
] as const;

/** US spellings the house style rewrites (British English). Explicit, so
 *  words like "size" or "prize" never trip it. */
export const US_SPELLINGS = [
  "organize", "organizes", "organized", "organizing", "organization", "organizations",
  "optimize", "optimizes", "optimized", "optimizing", "optimization",
  "prioritize", "prioritizes", "prioritized", "prioritizing",
  "realize", "realizes", "realized", "realizing",
  "recognize", "recognizes", "recognized", "recognizing",
  "analyze", "analyzes", "analyzed", "analyzing",
  "monetize", "monetizes", "monetized", "monetizing", "monetization",
  "personalize", "personalized", "personalization", "standardize", "standardized",
  "center", "centers", "centered", "color", "colors", "favorite", "behavior", "behaviors",
  "judgment", "judgments", "catalog", "catalogs", "labor", "modeling", "traveled",
] as const;

export type VoiceIssue =
  | "dash"
  | "contrast"
  | "us-spelling"
  | "exclamation"
  | "banned-word"
  | "price"
  | "empty";

const escapeRe = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const wordsRe = (list: readonly string[]) => new RegExp(`(?:^|[^a-z'-])(?:${list.map(escapeRe).join("|")})(?=$|[^a-z'-])`, "i");
const BANNED_RE = wordsRe(BANNED_WORDS);
const US_RE = wordsRe(US_SPELLINGS);

/* "Not X, Y" in any order (Ruling, Krish, 2026-12-03), and "Y, never X". */
const CONTRAST_RES = [
  /\bnot\s+[^,.;:!?]{1,48},\s+(?:but\s+)?[a-z]/i, // not X, Y
  /,\s*(?:and\s+)?not\s+[a-z]/i, // X, not Y
  /\b(?:it|that|this)(?:'s|’s| is| was)\s+not\b[^.]*\b(?:it|that|this)(?:'s|’s| is| was)\b/i, // it's not X, it's Y
  /\b(?:isn't|isn’t|wasn't|wasn’t)\b[^.]*\b(?:it|that|this)(?:'s|’s| is| was)\b/i, // it isn't X, it's Y
  /,\s*never\s+[a-z]/i, // Y, never X
];

/* Mindmake's own price stays out until the buyer raises it (Ruling, Krish,
   2026-12-17). A visitor's own pricing pressure may be named; a currency
   amount or a fee may not. */
const PRICE_RE = /[$£€]|\b(?:fee|fees|retainer|day rate)\b/i;

/** Every rule one string breaks. Empty means it passes. */
export function voiceIssues(text: string): VoiceIssue[] {
  const issues: VoiceIssue[] = [];
  const value = String(text ?? "");
  if (!value.trim()) return ["empty"];
  if (/[\u2013\u2014]/.test(value) || /\s--\s/.test(value)) issues.push("dash");
  if (CONTRAST_RES.some((re) => re.test(value))) issues.push("contrast");
  if (US_RE.test(value)) issues.push("us-spelling");
  if (value.includes("!")) issues.push("exclamation");
  if (BANNED_RE.test(value)) issues.push("banned-word");
  if (PRICE_RE.test(value)) issues.push("price");
  return issues;
}

export const passesVoice = (text: string): boolean => voiceIssues(text).length === 0;

/** Word count as a reader counts: whitespace-separated tokens. */
export const wordCount = (text: string): number => String(text ?? "").trim().split(/\s+/).filter(Boolean).length;
