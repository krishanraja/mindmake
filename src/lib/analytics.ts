/**
 * Site analytics.
 *
 * Plausible is already loaded site-wide (see index.html) and skips localhost,
 * so this is a thin, fail-quiet wrapper over its custom-event API. Every call
 * is best effort: analytics must never block or break an interaction.
 *
 * The event list is the one the rebuild brief specifies. scoping_request is the
 * north star; everything else is diagnostic.
 */

export type MindmakeEvent =
  | "door_click"
  | "fork_pick"
  | "objection_open"
  | "ask_submit"
  | "journey_gtm_start"
  | "journey_gtm_complete"
  | "journey_brain_read"
  | "journey_brain_email"
  | "board_item_click"
  | "scoping_request"
  | "testimonial_expand"
  | "substack_click"
  /* A dead end that offered a person, and one that a person was asked for. */
  | "handoff_offer"
  | "handoff_request"
  /* The "Instead of…" comparison on the two offer pages. */
  | "compare_pick"
  | "compare_board_open"
  | "compare_nudge_open"
  /* The note (BriefNote): a request for a conversation sent from it, with
     its door only. Never a ref, a name or anything typed. */
  | "talk_request"
  /* The brief saved on screen: shared from a phone or downloaded. */
  | "brief_save"
  /* The confirm page: the visitor pressed Confirm. */
  | "brief_confirm"
  /* The quick ways in (the audit, the brain modules, the publication): which
     one was pressed and on which surface, and the exit sheet being shown. */
  | "quick_way_click"
  | "exit_offer_shown"
  /* The private line offered after a confirmed brief, pressed. */
  | "line_offer_click"
  /* A brain module's checkout opened: the module's slug only. */
  | "module_checkout_start";

type EventProps = Record<string, string | number | boolean>;

declare global {
  interface Window {
    plausible?: (event: string, options?: { props?: EventProps }) => void;
  }
}

export function track(event: MindmakeEvent, props?: EventProps): void {
  if (typeof window === "undefined") return;
  if (window.mmPrivateAuditDocument) return;
  try {
    window.plausible?.(event, props ? { props } : undefined);
  } catch {
    // Analytics is never allowed to surface an error to a visitor.
  }
}

/**
 * The brief's steps, for Google Analytics.
 *
 * Sent only once the visitor has allowed Google Analytics on this page:
 * `mmGoogleTagLoaded` is set by `mmLoadGoogleTag` in `index.html`, which runs
 * for a stored "analytics" choice or from the notice's Allow, and never
 * otherwise. Nothing is queued before that, so a step taken before Allow is
 * never sent later. Every value comes from the fixed lists below: never a
 * name, an address, a company or anything typed. Which of these count as key
 * events is set in the Analytics property, not here.
 */
export type BriefEvent = "brief_open" | "brief_step" | "brief_submit";
export const BRIEF_ROUTES = ["home", "brain", "gtm"] as const;
/* The three screens of the brief, and the note on its own (`?talk`). */
export const BRIEF_STEPS = ["email", "read", "brief", "talk"] as const;
export type BriefStepId = (typeof BRIEF_STEPS)[number];

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    mmGoogleTagLoaded?: boolean;
  }
}

export function trackBrief(event: BriefEvent, route: string, step?: string): void {
  if (typeof window === "undefined" || window.mmGoogleTagLoaded !== true || typeof window.gtag !== "function") return;
  if (!(BRIEF_ROUTES as readonly string[]).includes(route)) return;
  if (event === "brief_step" && !(BRIEF_STEPS as readonly string[]).includes(step ?? "")) return;
  try {
    window.gtag("event", event, event === "brief_step" ? { brief_route: route, brief_step: step } : { brief_route: route });
  } catch {
    // Analytics is never allowed to surface an error to a visitor.
  }
}
