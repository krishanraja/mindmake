/**
 * The Talk door's rules, kept out of its components so a test can hold them
 * (src/test/talk-request.test.ts) and Fast Refresh keeps working.
 */

import { quoteById } from "@/data/testimonials";
import { getUseCase, situationOf } from "@/data/useCases";
import { DECISION_IDS, TALK_CALL_RETENTION_DAYS, TALK_PRIMARY_MODE } from "@/lib/offer";

/** The three calls the paying buyers actually brought, in DECISION_IDS order. */
export const talkRows = () => DECISION_IDS.map((id) => {
  const entry = getUseCase(id);
  const quoteId = entry.result?.quoteId ?? entry.quoteId;
  if (!quoteId) throw new Error(`${id} has no quote on the record`);
  const quote = quoteById(quoteId);
  return { id, entry, quote: { text: quote.excerpt, role: quote.role, name: quote.name } };
});

/**
 * The heading over the three calls: a situation's own label, but only when all
 * three calls sit in it. They do not today (C-18 is in "back", the other two
 * in the big-call situation), so no ruled words cover all three and the
 * calls stand without a heading until one is ruled. Pure.
 */
export const callsHeading = (): string | null => {
  const labels = new Set(DECISION_IDS.map((id) => situationOf(id).label));
  return labels.size === 1 ? [...labels][0] : null;
};

/* The note, described once it is on (TALK_PRIMARY_MODE "direct") and only
   with the ruled number of days the call is kept. */
export const talkDirectPrivacy = (mode: string = TALK_PRIMARY_MODE, days: number | null = TALK_CALL_RETENTION_DAYS) =>
  mode === "direct" && days !== null
    ? `To ask for a conversation: your name if you give it, your work email, your company, the call in a line or two and, if you arrived from CTRL or one of our pages, which one. The call itself is deleted ${days} days after you send it. The rest is kept for 12 months.`
    : null;
