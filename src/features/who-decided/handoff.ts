import { TALK_PATH } from "@/lib/offer";
import type { LeadArrival } from "@/lib/arrival";

/**
 * M6 of the plan Krish approved on 8 December 2026: the free audit asks which
 * decision the reader is measuring, and its last screen offers to bring that
 * decision to us.
 *
 * On since 30 December 2026 (Krish: "Turn on the audit's hand-off into the
 * brief?", "Yes to all"). He saw the rendered intro, close and brief
 * that day and said "Yes to all" to "Shall I merge pull request #473 and put
 * the audit hand-off live with the words shown in the picture?". The audit's words, questions and layout are locked and
 * change only with Krish's yes on the rendered change (growth-mindmake
 * docs/RULINGS.md, "Who decided?" is locked, 18 November 2026), and the plan
 * holds this change until his material-review approval of the copy. While it
 * is off the page is exactly the locked audit.
 */
export const AUDIT_HANDOFF_ON = true;

/**
 * M7: the audit's last screen also carries the Read line, "Make Your Mind Up:
 * Brain Food, free", linking to makeyourmindup with from=mm&src=audit, and
 * only while Brain Food is sending (src/lib/publicationGate.ts). The audit is
 * locked in the same way as above, so this is off by default too: turning it
 * on is one edit here, in the pull request that records his yes on the
 * rendered line.
 */
export const AUDIT_READ_LINE_ON = false;

/** The words this change adds, in one place for his review. */
export const DECISION_QUESTION = "Which decision are you measuring?";
export const DECISION_HINT = "A few words is enough. It stays on this page.";
export const DECISION_MAX = 160;
/* The decision is shown beside the brief and never sent with it (the brief
   has no field for free text, and sending it waits on Krish's privacy yes),
   so these words claim nothing the brief does with it. */
export const BRING_WITH = "Bring this decision to us. It sits beside your brief as its starting point.";
export const BRING_WITHOUT = "Bring a decision you make often to us, and start your brief with it in mind.";
export const BRING_BUTTON = "Bring this decision to us";
export const ANSWERS_STAY = "Your six answers stay on this page.";

/**
 * Where the visit came from, as the brief records it: the Mindmake door and
 * the audit surface. Never the decision, the answers or anything typed.
 */
export const AUDIT_ARRIVAL: LeadArrival = { from: "mm", src: "audit" };

export type AuditHandoff =
  /** Before the conversion-path ruling: the brief opens on this page, so the
      decision can be its starting point without leaving the page. */
  | { kind: "brief"; arrival: LeadArrival }
  /** After it: the note (TALK_PATH), by a link that carries the door and surface only. */
  | { kind: "link"; href: string };

/**
 * Where "Bring this decision to us" goes. The brief, by default: its words
 * promise the decision "sits beside your brief", and the brief now ends on the
 * note (the owner's ruling, 2026-12-17: one system), so the reader reaches the owner
 * through it with the decision in view. "direct" goes straight to the note.
 * Pure.
 */
export function auditHandoff(mode: "brief" | "direct" = "brief"): AuditHandoff {
  if (mode === "direct") {
    const query = new URLSearchParams({ from: AUDIT_ARRIVAL.from, src: AUDIT_ARRIVAL.src! });
    return { kind: "link", href: `${TALK_PATH}&${query.toString()}` };
  }
  return { kind: "brief", arrival: AUDIT_ARRIVAL };
}

/** The decision as typed, on one line and within the limit, or null. Pure. */
export function cleanDecision(value: string): string | null {
  const line = value.replace(/\s+/g, " ").trim().slice(0, DECISION_MAX);
  return line ? line : null;
}
