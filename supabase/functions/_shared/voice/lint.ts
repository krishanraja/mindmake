/**
 * @file lint.ts
 * @description The krish-voice rules that model-written words must pass before
 *   a visitor reads them in Krish's name (brief-deep-read's choices and brief).
 *
 *   Written from the rules in the deep-read contract (2026-12-17) and the
 *   krish-voice kill list, copied into ./kill-list.ts from krishanraja/ai-harness
 *   at the commit that file records (its words, phrases, US spellings, em dash
 *   characters and the ten "not X, Y" patterns). The local lists below add the
 *   site's own stricter extras on top of it.
 *
 *   Pure: no I/O. Returns the list of rules a string breaks; empty means pass.
 */

import { KILL_LIST } from "./kill-list.ts";

/** Words the kill list bans as AI tells: the kill list's words and phrases,
 *  plus the site's own extras. */
const LOCAL_BANNED = [
  "delve", "delves", "delving", "leverage", "leverages", "leveraging", "unlock", "unlocks", "unlocking",
  "seamless", "seamlessly", "game-changer", "game changer", "revolutionise", "revolutionize", "robust",
  "synergy", "synergies", "empower", "empowers", "empowering", "elevate", "elevates", "harness",
  "harnessing", "landscape", "cutting-edge", "transformative", "holistic", "paradigm", "tapestry",
  "realm", "supercharge", "supercharged", "streamline", "streamlined", "in today's", "ever-evolving",
  "navigate the", "journey", "testament", "pivotal", "crucial", "embark", "foster", "bespoke solution",
] as const;
export const BANNED_WORDS: readonly string[] = [...new Set([...KILL_LIST.words, ...KILL_LIST.phrases, ...LOCAL_BANNED])];

/** US spellings the house style rewrites (British English). Explicit, so
 *  words like "size" or "prize" never trip it. */
const LOCAL_US = [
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
export const US_SPELLINGS: readonly string[] = [...new Set([...KILL_LIST.us_spellings, ...LOCAL_US])];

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
  ...KILL_LIST.not_x_y.patterns.map((pattern) => new RegExp(pattern, KILL_LIST.not_x_y.flags)),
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
  if (/[\u2013\u2014]/.test(value) || KILL_LIST.em_dash_chars.some((c) => value.includes(c)) || /\s--\s/.test(value)) issues.push("dash");
  if (CONTRAST_RES.some((re) => re.test(value))) issues.push("contrast");
  if (US_RE.test(value)) issues.push("us-spelling");
  if (value.includes("!")) issues.push("exclamation");
  const unexempt = KILL_LIST.exempt_phrases.reduce((text, phrase) => text.replace(new RegExp(escapeRe(phrase), "gi"), " "), value);
  if (BANNED_RE.test(unexempt)) issues.push("banned-word");
  if (PRICE_RE.test(value)) issues.push("price");
  return issues;
}

export const passesVoice = (text: string): boolean => voiceIssues(text).length === 0;

/** Word count as a reader counts: whitespace-separated tokens. */
export const wordCount = (text: string): number => String(text ?? "").trim().split(/\s+/).filter(Boolean).length;
