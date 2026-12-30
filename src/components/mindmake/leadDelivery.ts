import type { BriefPlacement } from "@/lib/visitTag";
import type { Division } from "@/lib/workEmail";
import type { LeadArrival } from "@/lib/arrival";
import { TAILORED_LENSES } from "../../../supabase/functions/_shared/lead/choiceSignature";

export type BriefRoute = "home" | "brain" | "gtm";

/**
 * The entry route to send with a choice the deep read wrote. The server takes
 * each lens only on its own routes (PRESSURE_DEFINITIONS in
 * submit-mindmake-brief, and the table's own check), and the deep read may
 * anchor a choice to any lens. Every door has sent "brain" since /ai-gtm
 * retired, so a choice on another route's lens was refused and the reader saw
 * "That didn't send" (found on the live site, 2026-12-30). The lens's own
 * route goes with it when the door is not one of them.
 */
export const routeForLens = (lensId: string, door: BriefRoute): BriefRoute => {
  const routes = (TAILORED_LENSES as Record<string, readonly BriefRoute[]>)[lensId];
  return !routes || routes.includes(door) ? door : routes[0];
};

export const NEWSLETTER_CONSENT_WORDING_VERSION = "mindmake-publication-consent-v1";

export const NEWSLETTER_CONSENT_WORDING =
  "I would also like an invitation to Mindmake's useful ideas by email.";

export const PRESSURE_IDS = {
  "Customers can now do more without us": "customers-can-do-more-without-us",
  "Our price no longer matches the value": "price-no-longer-matches-value",
  "The team is building faster than it can choose": "team-building-faster-than-it-can-choose",
  "The real problem is still unclear": "real-problem-still-unclear",
  "Too much important context lives in my head": "important-context-lives-in-my-head",
  "I avoid work that still needs my judgement": "avoid-work-that-needs-my-judgement",
  "I keep searching for things I should already know": "searching-for-things-i-should-know",
  "I need more room for important decisions": "need-room-for-important-decisions",
  "Our product is moving faster than our message": "product-moving-faster-than-message",
  "Our price still reflects the old work": "price-still-reflects-old-work",
  "The team has too many possible moves": "team-has-too-many-possible-moves",
} as const;

export const RETURNED_TIME_IDS = {
  "Grow this business": "grow-this-business",
  "Help more companies": "help-more-companies",
  "Build my AI skill": "build-my-ai-skill",
  "Make room for important decisions": "make-room-for-important-decisions",
} as const;

export interface MindmakeBriefRequestV2 {
  version: 2;
  action: "request";
  requestId: string;
  contact: { email: string };
  company: { domain: string };
  choices: {
    pressureId: (typeof PRESSURE_IDS)[keyof typeof PRESSURE_IDS];
    returnedTimeId: (typeof RETURNED_TIME_IDS)[keyof typeof RETURNED_TIME_IDS];
    entryRoute: BriefRoute;
    tailored?: TailoredChoiceRef;
  };
  consent: {
    publicationRequested: boolean;
    wordingVersion: typeof NEWSLETTER_CONSENT_WORDING_VERSION;
  };
  website: "";
  /* The growth placement the visit arrived from, only when one is held in
     page memory (`heldPlacement` in src/lib/visitTag.ts). Omitted otherwise. */
  placement?: BriefPlacement;
  /* Who the brief is for, from step 2. Sent only when all three were given. */
  leader?: BriefLeader;
  /* The door the visit came through when it was not the brief itself, with
     its one opaque ref and its surface (src/lib/arrival.ts). Omitted for the
     brief. */
  arrival?: LeadArrival;
  /* The deep read this brief was written from (brief-deep-read), when there
     was one. The server checks it belongs to this address and domain before
     it writes the emails from it. */
  readId?: string;
}

export interface BriefLeader {
  firstName: string;
  lastName: string;
  division: Division;
}

/* A server-authored tailored pressure the browser carries back unchanged;
   the server verifies its signature before trusting the label. */
export interface TailoredChoiceRef {
  id: string;
  label: string;
}

export interface MindmakeBriefConfirmV2 {
  version: 2;
  action: "confirm";
  requestId: string;
  contact: { email: string };
  code: string;
  tailored?: TailoredChoiceRef;
}

export interface MindmakeVerificationResponseV2 {
  version: 2;
  success: true;
  status: "verification_required";
  requestId: string;
}

export interface MindmakeConfirmedResponseV2 {
  version: 2;
  success: true;
  status: "confirmed";
  leadId: string;
  visitorDelivery: "queued" | "failed";
  operatorDelivery: "queued" | "failed";
  publicationInterestRecorded: boolean;
  /** The leader's private link to the line, when the line is open. */
  lineLink?: string;
}

/** The line offered after a confirmed brief (the owner, 2026-12-30). The same
    words as the brief email carries (submit-mindmake-brief/core.ts);
    src/test/confirm-page.test.tsx holds the two together. */
export const LINE_OFFER_LABEL = "Rather say it than type it? Open your private line";
export const LINE_OFFER_NOTE = "A phone number answered by software. You choose which of your own words we keep.";
const LINE_LINK_PREFIX = "https://mindmake.co/line#";
/** Only our own page, with a key after the #. Anything else is not shown. */
export const lineLinkOf = (value: unknown): string | null =>
  typeof value === "string" && value.startsWith(LINE_LINK_PREFIX) && value.length > LINE_LINK_PREFIX.length && value.length < 400 ? value : null;

export type MindmakeBriefResponseV2 = MindmakeVerificationResponseV2 | MindmakeConfirmedResponseV2;

interface MindmakeBriefRequestInputV2 {
  domain: string;
  email: string;
  pressure: keyof typeof PRESSURE_IDS;
  capacityChoice: keyof typeof RETURNED_TIME_IDS;
  publicationRequested: boolean;
  requestId: string;
  route: BriefRoute;
  tailored?: TailoredChoiceRef;
  placement?: BriefPlacement;
  leader?: Partial<BriefLeader> | null;
  arrival?: LeadArrival | null;
  readId?: string | null;
}

interface MindmakeBriefConfirmInputV2 {
  code: string;
  email: string;
  requestId: string;
  tailored?: TailoredChoiceRef;
}

export const buildMindmakeBriefRequestV2 = ({
  domain,
  capacityChoice,
  email,
  pressure,
  publicationRequested,
  requestId,
  route,
  tailored,
  placement,
  leader,
  arrival,
  readId,
}: MindmakeBriefRequestInputV2): MindmakeBriefRequestV2 => ({
  version: 2,
  action: "request",
  requestId,
  contact: { email },
  company: { domain },
  choices: {
    pressureId: PRESSURE_IDS[pressure],
    returnedTimeId: RETURNED_TIME_IDS[capacityChoice],
    entryRoute: route,
    ...(tailored ? { tailored } : {}),
  },
  consent: {
    publicationRequested,
    wordingVersion: NEWSLETTER_CONSENT_WORDING_VERSION,
  },
  website: "",
  ...(placement ? { placement: { source: placement.source, medium: placement.medium } } : {}),
  ...(completeLeader(leader) ? { leader: completeLeader(leader)! } : {}),
  ...(arrival ? { arrival: {
    from: arrival.from,
    ...(arrival.ref ? { ref: arrival.ref } : {}),
    ...(arrival.src ? { src: arrival.src } : {}),
  } } : {}),
  ...(readId && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(readId) ? { readId } : {}),
});

/* The leader as the server accepts it: both names trimmed to 80 characters
   and a division, or nothing at all. A half-filled step sends nothing. */
const completeLeader = (leader: Partial<BriefLeader> | null | undefined): BriefLeader | null => {
  const firstName = leader?.firstName?.trim().slice(0, 80) ?? "";
  const lastName = leader?.lastName?.trim().slice(0, 80) ?? "";
  if (!firstName || !lastName || !leader?.division) return null;
  return { firstName, lastName, division: leader.division };
};

export const buildMindmakeBriefConfirmV2 = ({
  code,
  email,
  requestId,
  tailored,
}: MindmakeBriefConfirmInputV2): MindmakeBriefConfirmV2 => ({
  version: 2,
  action: "confirm",
  requestId,
  contact: { email },
  code: code.trim(),
  ...(tailored ? { tailored } : {}),
});

export const isMindmakeBriefResponseV2 = (value: unknown): value is MindmakeBriefResponseV2 => {
  if (!value || typeof value !== "object") return false;
  const response = value as Record<string, unknown>;
  if (response.version !== 2 || response.success !== true) return false;
  if (response.status === "verification_required") return typeof response.requestId === "string";
  if (response.status !== "confirmed") return false;
  const validDelivery = (delivery: unknown) => delivery === "queued" || delivery === "failed";
  return typeof response.leadId === "string" && response.leadId.length > 0
    && validDelivery(response.visitorDelivery)
    && validDelivery(response.operatorDelivery)
    && typeof response.publicationInterestRecorded === "boolean";
};

export const CONFIRM_FINISHING = "Finishing your brief";

export const CONFIRM_DONE = "Done. Your brief is on its way to your inbox.";
