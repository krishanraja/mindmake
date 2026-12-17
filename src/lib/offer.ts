/**
 * The offer, in one place.
 *
 * Every word that names Mindmake's paid offer, who it is for, or how often the
 * publication arrives lives here and nowhere else in code. Surfaces import these
 * constants; scripts/build-offer-json.mjs writes the public ones to
 * public/.well-known/offer.json at build time, which is how CTRL and
 * makeyourmindup read the same words. src/test/one-offer.test.ts fails when one
 * of these strings is written by hand anywhere else, and when a stale one (an
 * old publication name, an old cadence, an untraced figure) comes back.
 *
 * The words themselves are owned by the canon: 00_NORTH_STAR.md ("Who this is
 * for") and 01_CANON.md ("Current public contract"). This file mirrors them for
 * code, and the test holds the two together.
 *
 * Erasable TypeScript only (no enums, no aliases): Node reads this file directly
 * when it writes offer.json.
 */

import { PUBLICATION_CADENCE } from "../../supabase/functions/_shared/publication.ts";

/**
 * The name of Mindmake's Talk door, the place a leader brings the one call they
 * cannot get wrong.
 *
 * Ruling (Krish, 2026-12-08): "AI Chief of Staff" is the name of Mindmake's Talk
 * door, reversing the 25 Nov retirement.
 *
 * It names the door. What a buyer pays for is still one of the offers below.
 */
export const DOOR_NAME = "AI Chief of Staff";

/** The first paid offer, as the canon names it (01_CANON.md, "The offer"). */
export const FIRST_STEP_NAME = "AI Immersion";

/** The Sprint, as the canon names it. Its only public shape is 30 days. */
export const SPRINT_NAME = "30-day Sprint";

/** Both offers, in the order the canon lists them. */
export const OFFER_NAMES = [FIRST_STEP_NAME, SPRINT_NAME] as const;

/**
 * The one buyer, the same on all three doors (read, install, talk).
 *
 * Ruling (Krish, 2026-12-08): one buyer on all three doors, the commercial or
 * operating leader of a media, entertainment, sport or creative business who
 * owes the board an AI position; Brain Food readers may stay broader.
 *
 * It must equal the line under "Who this is for" in 00_NORTH_STAR.md. It keeps
 * the canon's "who can move a decision on their own", which growth-mindmake's
 * canon reader (src/stages/canon.mjs, parseBuyer) reads from that line.
 */
export const BUYER_LINE =
  "A commercial or operating leader who can move a decision on their own and owes the board an AI position, in a media, entertainment, sport or creative business.";

/**
 * How often the publication arrives. Make Your Mind Up sends one email a week,
 * on Saturday. Any surface that states a cadence states this one. Its home is
 * supabase/functions/_shared/publication.ts, so the emails the edge functions
 * send and the site read the same words; it is re-exported here for surfaces.
 */
export { PUBLICATION_CADENCE };

/**
 * The client records a Talk surface may show as decisions, by use-case id in
 * src/data/useCases.ts. Their quotes come from src/data/testimonials.ts.
 */
export const DECISION_IDS = ["C-15", "C-17", "C-18"] as const;

/**
 * The offer in the canon's own sentences, for the Talk page (/talk). Each is
 * copied word for word from 01_CANON.md ("The offer" and "Pricing", the public
 * boundary), and src/test/talk-request.test.ts fails when one stops being
 * there. No fee, no hours and no duration beyond the canon's 30 days.
 */
export const FIRST_STEP_LINE =
  "AI Immersion helps a leader identify where their own taste and standards can guide AI.";
export const SPRINT_LINE = "In the 30-day Sprint, they put those standards to work on a real decision.";
export const FEE_LINE = "Scope and fee are agreed privately in writing before work starts.";

/** "What the client keeps.", the canon's four sentences, in its order. */
export const CLIENT_KEEPS_TITLE = "What the client keeps.";
export const CLIENT_KEEPS = [
  "A useful result they say is working.",
  "The judgement, evidence and reasons behind it.",
  "A working first version in their hands.",
  "A private CTRL-backed system that can keep improving.",
] as const;

/**
 * The offer as it is spoken, in Krish's approved words, paragraph by paragraph.
 *
 * Ruling (Krish, 2026-12-10): "it needs to be open ended and idea based, I dont
 * want to hard pitch anyone, the outcome needs to be a mutual 'this could be a
 * really interesting partnership' conversation where trust is built first".
 *
 * Copied word for word from 01_CANON.md ("The offer, as it is spoken");
 * src/test/one-offer.test.ts fails when one stops being there. For
 * conversations, notes and emails in his name. No page renders these yet and
 * publicOffer() leaves them out: a public surface needs its own material
 * review, and the sentence on the credit waits on RULINGS.sprintCreditPublic.
 */
export const OFFER_SPOKEN = {
  whoIAm:
    "I work alongside commercial and creative leaders as a kind of AI chief of staff. I look for the ambiguous problem underneath the AI question, usually somewhere in the data, and work on the root cause with you.",
  firstConversation:
    "The first conversation has no pitch and no deck. Bring whatever is on your mind about AI and your business, however half formed. I'll bring a couple of ideas from what I've seen work in media, sport and creative businesses, and we'll pull on whichever thread is most interesting. If at the end we both think there's something worth doing together, we work out what that looks like. If not, you've hopefully walked away with an idea or two.",
  whatItBecame: [
    "A CRO had been refereeing build or partner for two quarters. We worked the logic in one room and it resolved in a day.",
    "A publisher had fourteen AI suppliers on the calendar. We came out with three decisions the board could stand behind.",
    "A head of strategy had AI landed on top of her day job. Eleven of fourteen tools stopped, and the budget stayed.",
    "Some keep me on as their chief of staff, month by month.",
  ],
  howWeStart:
    "If we both want to go on, we usually start with one working session on the thing we found, so you can see how I work on your real problem. If that's useful, we take a first month together, with the session credited, and take one thing all the way into use. After that it's month to month, for as long as it earns its place.",
  whatIWontDo: "What I won't do: sell you tools, hand you a strategy deck, or loiter.",
} as const;

/**
 * Where the note opens on its own: the homepage with `?talk=1`, which opens
 * the brief's panel straight at the note (src/components/mindmake/BriefNote.tsx).
 *
 * Ruling (Krish, 2026-12-17): one system. The note asks for the first
 * conversation from the end of the brief, the day-14 email, the dead ends and
 * links like this one; the separate /talk page retired and redirects here.
 */
export const TALK_PATH = "/?talk=1";

/**
 * How many days the direct Talk form keeps the call a leader typed before it
 * is deleted (call_text in public.mindmake_personal_reads). Krish sets it.
 * Null until he does, and the direct form cannot be switched on while it is
 * null: src/test/talk-request.test.ts holds the two together, and /privacy
 * states the number only once it exists.
 */
export const TALK_CALL_RETENTION_DAYS: number | null = 90;

/**
 * Words still waiting on Krish. Each stays null until he rules, and no surface
 * may render a placeholder in its place.
 *
 * PAYER_LEAD: the one sentence that leads every hand-off to the payer.
 * REPLY_PROMISE: what a leader is promised after they write in, and by when.
 */
export const PAYER_LEAD: string | null = null;
export const REPLY_PROMISE = "I'll reply myself within two working days.";

/**
 * Where the Talk door's primary action goes.
 *
 * "brief" opens the existing LeadBrief, the one form the canon's conversion
 * path allows (01_CANON.md, "The conversion path"). "direct" is the direct Talk
 * form. It stays "brief", which is the switch held off, until Krish rules on the
 * conversion path; the test fails if it flips before that ruling is recorded in
 * RULINGS below.
 */
export const TALK_PRIMARY_MODE: "brief" | "direct" = "direct";

/**
 * Which parts of the ruling pack Krish has made, by date. A null part has not
 * been ruled, and its words above stay null or pre-ruling.
 */
export const RULINGS = {
  doorName: "2026-12-08",
  buyer: "2026-12-08",
  /* The offer as it is spoken (OFFER_SPOKEN), approved by Krish. */
  offerSpoken: "2026-12-10",
  /* Ruling (Krish, 2026-12-17): a leader asks for the first meeting with a
     short note, and Krish replies himself (option B). */
  conversionPath: "2026-12-17",
  /* Ruling (Krish, 2026-12-17): "I'll reply myself within two working days." */
  replyPromise: "2026-12-17",
  payerLead: null,
  firstSessionFee: null,
  firstSessionDeliverable: null,
  sprintCreditPublic: null,
  /* Whether the buyer line may stand in the public offer.json. The canon keeps
     the buyer archetype off every published surface (NOW.md, never_publish), so
     the line stays out of publicOffer() until Krish says it may be public. */
  buyerLinePublic: null,
  /* How long the direct Talk form keeps the call a leader typed
     (TALK_CALL_RETENTION_DAYS). */
  /* Ruling (Krish, 2026-12-17): the call a leader types is deleted after 90 days. */
  callTextRetention: "2026-12-17",
  /* Ruling (Krish, 2026-12-17): price stays out of conversations and pages
     until the buyer raises it; lead with capability and the first meeting. */
  priceUntilAsked: "2026-12-17",
  /* Krish's material review of the rendered /ai-brain with the first step
     before day 1 of the Sprint and the three calls (M5). Only Krish approves a
     material surface (website-redesign/STATE.md); until he does, /ai-brain
     shows neither (AI_BRAIN_OFFER_ON). */
  aiBrainOffer: null,
} as const satisfies Record<string, string | null>;

/**
 * Whether /ai-brain shows the offer (M5): the first step as the first node of
 * the Sprint's trace, in the canon's own sentence (FIRST_STEP_LINE), and the
 * three calls by DECISION_IDS with their quotes. Off until Krish's material
 * review (RULINGS.aiBrainOffer); src/test/ai-brain-offer.test.ts holds both
 * states. The first session's deliverable stays out either way until
 * RULINGS.firstSessionDeliverable is ruled.
 */
export const AI_BRAIN_OFFER_ON: boolean = RULINGS.aiBrainOffer !== null;

/*
 * The paid first session's terms (its fee, what it delivers, and whether the fee
 * is credited to the Sprint) are private and are not kept in this public
 * repository. They live with Krish until he rules; RULINGS records only whether
 * each has been decided.
 */

/**
 * The public offer, exactly as /.well-known/offer.json carries it. Only words
 * already public, or ruled to be, go in here. Prices never do.
 */
export function publicOffer() {
  return {
    schema: "mindmake-offer/1",
    source: "mindmake src/lib/offer.ts",
    door_name: DOOR_NAME,
    offers: [...OFFER_NAMES],
    first_step_name: FIRST_STEP_NAME,
    sprint_name: SPRINT_NAME,
    /* Null, never the line, until Krish rules it may be public. Kept as a key so
       readers (CTRL's pinned copy) keep the same shape and read null. */
    buyer_line: RULINGS.buyerLinePublic === null ? null : BUYER_LINE,
    publication_cadence: PUBLICATION_CADENCE,
    decision_ids: [...DECISION_IDS],
    payer_lead: PAYER_LEAD,
    reply_promise: REPLY_PROMISE,
    talk_primary_mode: TALK_PRIMARY_MODE,
    price: "private",
    rulings: {
      door_name: RULINGS.doorName,
      buyer: RULINGS.buyer,
      conversion_path: RULINGS.conversionPath,
      reply_promise: RULINGS.replyPromise,
      payer_lead: RULINGS.payerLead,
      first_session_fee: RULINGS.firstSessionFee,
      first_session_deliverable: RULINGS.firstSessionDeliverable,
      sprint_credit_public: RULINGS.sprintCreditPublic,
      buyer_line_public: RULINGS.buyerLinePublic,
    },
  };
}
