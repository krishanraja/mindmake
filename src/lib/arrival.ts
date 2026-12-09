/**
 * The door a visit came through before it reached the brief (M4, the shared
 * from= contract): Krish's personal ask (`ask`), CTRL (`ctrl`) or another
 * Mindmake page (`mm`), with at most one opaque ref (an ask_ref or a decision
 * ref) and at most one surface (`src`: which page of that door sent the visit,
 * such as `audit`). Nothing else travels: never a name, an address or free
 * text.
 *
 * The brief sends it to submit-mindmake-brief, which holds the same rule and
 * stores it beside the request, so Control Center can show where each lead
 * came from and match a payment back to an ask. Absent means the brief itself.
 */

export const ARRIVAL_SOURCES = ["ask", "ctrl", "mm"] as const;
export type ArrivalSource = (typeof ARRIVAL_SOURCES)[number];

/** An opaque id: letters, digits, hyphen and underscore, 4 to 64 of them. */
export const ARRIVAL_REF_PATTERN = /^[A-Za-z0-9_-]{4,64}$/;

/** A surface name (`src=`): a short lowercase slug such as `audit`, never
 *  free text. The table's CHECK constraint holds the same pattern. */
export const ARRIVAL_SRC_PATTERN = /^[a-z][a-z0-9-]{1,31}$/;

export interface LeadArrival {
  from: ArrivalSource;
  ref?: string;
  src?: string;
}

/** The arrival a page hands the brief, or null when `from` is not a known
 *  door. A ref or a surface of the wrong shape is dropped, never sent. Pure. */
export function parseArrival(from: unknown, ref?: unknown, src?: unknown): LeadArrival | null {
  if (typeof from !== "string" || !(ARRIVAL_SOURCES as readonly string[]).includes(from)) return null;
  const arrival: LeadArrival = { from: from as ArrivalSource };
  if (typeof ref === "string" && ARRIVAL_REF_PATTERN.test(ref)) arrival.ref = ref;
  if (typeof src === "string" && ARRIVAL_SRC_PATTERN.test(src)) arrival.src = src;
  return arrival;
}
