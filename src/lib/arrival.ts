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

/** Every brief opened on /ai-brain says it came from there (M5, door 3):
 *  another Mindmake page, surface ai-brain, recorded on the brief row. */
export const AI_BRAIN_ARRIVAL: LeadArrival = { from: "mm", src: "ai-brain" };

/** The arrival a page hands the brief, or null when `from` is not a known
 *  door. A ref or a surface of the wrong shape is dropped, never sent. Pure. */
export function parseArrival(from: unknown, ref?: unknown, src?: unknown): LeadArrival | null {
  if (typeof from !== "string" || !(ARRIVAL_SOURCES as readonly string[]).includes(from)) return null;
  const arrival: LeadArrival = { from: from as ArrivalSource };
  if (typeof ref === "string" && ARRIVAL_REF_PATTERN.test(ref)) arrival.ref = ref;
  if (typeof src === "string" && ARRIVAL_SRC_PATTERN.test(src)) arrival.src = src;
  return arrival;
}

/**
 * The arrival a brief opened on /ai-brain carries: the door its own address
 * names when it names one (an ask or CTRL linking to /ai-brain keeps its door
 * and its ref, by the brief's one-ref rule), else AI_BRAIN_ARRIVAL. A Mindmake
 * door with no surface of its own is ai-brain. Pure.
 */
export function aiBrainArrivalOf(search: string | URLSearchParams): LeadArrival {
  const named = briefArrivalOf(parseTalkArrival(search));
  if (!named) return AI_BRAIN_ARRIVAL;
  return named.from === "mm" && !named.src ? { ...named, src: AI_BRAIN_ARRIVAL.src } : named;
}

/**
 * What the Talk page (/talk) reads from its address: the door, its surface,
 * and up to two opaque refs, the ask_ref of Krish's personal ask (`a=`) and
 * the decision ref from CTRL (`decision=`). Anything of the wrong shape is
 * dropped, never sent. Pure.
 */
export interface TalkArrival {
  from: ArrivalSource;
  src?: string;
  askRef?: string;
  decisionRef?: string;
}

export function parseTalkArrival(search: string | URLSearchParams): TalkArrival | null {
  const params = typeof search === "string" ? new URLSearchParams(search) : search;
  const door = parseArrival(params.get("from"), undefined, params.get("src") ?? undefined);
  if (!door) return null;
  const arrival: TalkArrival = { ...door };
  const ask = params.get("a");
  const decision = params.get("decision");
  if (ask && ARRIVAL_REF_PATTERN.test(ask)) arrival.askRef = ask;
  if (decision && ARRIVAL_REF_PATTERN.test(decision)) arrival.decisionRef = decision;
  return arrival;
}

/**
 * The Talk arrival as the brief carries it. The brief's contract holds one
 * ref (M4, submit-mindmake-brief and private.mindmake_brief_requests.from_ref),
 * read back as the ask_ref for an ask and the decision ref for CTRL, so the
 * ref kept is the one that belongs to the door: `a=` from an ask, `decision=`
 * from CTRL, and none from a Mindmake page (whose ref the read back would
 * not name). The direct Talk form keeps both refs. Pure.
 */
export function briefArrivalOf(talk: TalkArrival | null): LeadArrival | null {
  if (!talk) return null;
  const ref = talk.from === "ask" ? talk.askRef : talk.from === "ctrl" ? talk.decisionRef : undefined;
  return {
    from: talk.from,
    ...(ref ? { ref } : {}),
    ...(talk.src ? { src: talk.src } : {}),
  };
}
