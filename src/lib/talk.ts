/**
 * The Talk door's rules, kept out of its components so a test can hold them
 * (src/test/talk-request.test.ts) and Fast Refresh keeps working.
 */

import type { Details } from "@/components/mindmake/journeys/DetailsJourney";
import { TALK_DIRECT_REASON, type TalkWhenId } from "@/content/handoff";
import { quoteById } from "@/data/testimonials";
import { getUseCase, situationOf } from "@/data/useCases";
import type { TalkArrival } from "@/lib/arrival";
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

/** The company and the call: one line each, at the edge function's limits. */
export const TALK_COMPANY_MAX = 120;
export const TALK_CALL_MAX = 200;

/** The body the direct form sends: the four details, the company, the call,
 *  when, and the door with its refs. Nothing else, and never a guess. Pure. */
export function talkRequestBody(person: Details, talk: { company: string; call: string; when: TalkWhenId }, arrival: TalkArrival | null) {
  return {
    action: "handoff" as const,
    reason: TALK_DIRECT_REASON,
    first_name: person.firstName,
    last_name: person.lastName,
    division: person.division,
    email: person.email,
    company: talk.company.trim().replace(/\s+/g, " ").slice(0, TALK_COMPANY_MAX),
    call_text: talk.call.trim().replace(/\s+/g, " ").slice(0, TALK_CALL_MAX),
    call_when: talk.when,
    ...(arrival ? { from_source: arrival.from } : {}),
    ...(arrival?.src ? { from_surface: arrival.src } : {}),
    ...(arrival?.askRef ? { ask_ref: arrival.askRef } : {}),
    ...(arrival?.decisionRef ? { decision_ref: arrival.decisionRef } : {}),
  };
}

/* The Talk page's direct form, described only once it exists: while the Talk
   door still opens the brief (TALK_PRIMARY_MODE "brief") this renders nothing,
   and it cannot render without the ruled number of days the call is kept. */
export const talkDirectPrivacy = (mode: string = TALK_PRIMARY_MODE, days: number | null = TALK_CALL_RETENTION_DAYS) =>
  mode === "direct" && days !== null
    ? `To talk one call through with us directly: your first and last name, your work email, the part of the business you work in, your company, the call in one line, when it has to be made and, if you arrived from CTRL or one of our pages, which one. The call itself is deleted ${days} days after you send it. The rest is kept for 12 months.`
    : null;

