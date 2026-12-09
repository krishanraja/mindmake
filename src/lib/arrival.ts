/**
 * The door a visit came through before it reached the brief (M4, the shared
 * from= contract): Krish's personal ask (`ask`), CTRL (`ctrl`) or another
 * Mindmake page (`mm`), with at most one opaque ref (an ask_ref or a decision
 * ref). Nothing else travels: never a name, an address or free text.
 *
 * The brief sends it to submit-mindmake-brief, which holds the same rule and
 * stores it beside the request, so Control Center can show where each lead
 * came from and match a payment back to an ask. Absent means the brief itself.
 */

export const ARRIVAL_SOURCES = ["ask", "ctrl", "mm"] as const;
export type ArrivalSource = (typeof ARRIVAL_SOURCES)[number];

/** An opaque id: letters, digits, hyphen and underscore, 4 to 64 of them. */
export const ARRIVAL_REF_PATTERN = /^[A-Za-z0-9_-]{4,64}$/;

export interface LeadArrival {
  from: ArrivalSource;
  ref?: string;
}

/** The arrival a page hands the brief, or null when `from` is not a known
 *  door. A ref of the wrong shape is dropped, never sent. Pure. */
export function parseArrival(from: unknown, ref?: unknown): LeadArrival | null {
  if (typeof from !== "string" || !(ARRIVAL_SOURCES as readonly string[]).includes(from)) return null;
  const door = from as ArrivalSource;
  return typeof ref === "string" && ARRIVAL_REF_PATTERN.test(ref) ? { from: door, ref } : { from: door };
}
