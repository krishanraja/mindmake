/**
 * The never_publish list in NOW.md, as far as words can be checked by a
 * machine: the buyer line until it is ruled public, the private planning
 * words and record names, deployment ids and secret names. A hit is reported by its label, never by the words it matched.
 */
import { BUYER_LINE, RULINGS } from "../../src/lib/offer.ts";

const PATTERNS = [
  ["rate card", /\brate card\b/i],
  ["cash floor", /\bcash floor\b/i],
  ["volume ceiling", /\bvolume ceiling\b/i],
  ["budget anchor", /\bbudget anchors?\b/i],
  ["hour envelope", /\bhour envelope\b/i],
  ["proof records", /PROOF_RECORDS/],
  ["deployment id", /\bdpl_[A-Za-z0-9]{6,}/],
  ["secret name", /\b(?:SUPABASE_SERVICE_ROLE_KEY|AEO_CRAWLER_TOKEN|[A-Z][A-Z0-9_]*_(?:SECRET|TOKEN|API_KEY))\b/],
];

export function privateWords(text) {
  const hits = PATTERNS.filter(([, pattern]) => pattern.test(text)).map(([label]) => label);
  if (RULINGS.buyerLinePublic === null && text.includes(BUYER_LINE)) hits.push("buyer line");
  return hits;
}
