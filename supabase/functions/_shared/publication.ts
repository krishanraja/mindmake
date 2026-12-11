/**
 * The Read line: "Make Your Mind Up: Brain Food, free".
 *
 * M7 of the plan Krish approved on 8 December 2026. Mindmake hands a leader
 * who is not ready to talk down to the Read door, makeyourmindup.ai, with one
 * measured link: ?subscribe&from=mm&src=<surface>. makeyourmindup's subscribe
 * route counts the arrival by from and src, and only on Substack's welcome.
 *
 * The line shows only while Brain Food is really sending: while the one
 * public "Brain Food sent" value, makeyourmindup's
 * /.well-known/publication.json, says sending and its last_brain_food_sent is
 * 7 days old or less. A promise of a weekly email that is not going out is
 * worse than no line at all, so anything unread, unknown, malformed or older
 * than that hides it.
 *
 * Pure and shared: the site reads it through src/lib/publicationGate.ts, and
 * the brief email and the day-14 email read it in the edge functions. No Deno
 * or browser dependency beyond fetch.
 */

/** The Read door's own site. */
export const READ_SITE = "https://makeyourmindup.ai";

/** The one public "Brain Food sent" value (makeyourmindup apps/cover, lib/sending.ts). */
export const PUBLICATION_JSON_URL = `${READ_SITE}/.well-known/publication.json`;

/**
 * How often the publication arrives: Make Your Mind Up sends one email a week,
 * on Saturday. The one home of the cadence; src/lib/offer.ts re-exports it for
 * the site and offer.json.
 */
export const PUBLICATION_CADENCE = "every Saturday";

/** The words of the line, the same on every surface. */
export const READ_LINE_LABEL = "Make Your Mind Up: Brain Food, free";

/** How old the last Brain Food may be while the line still shows. */
export const READ_LINE_MAX_AGE_DAYS = 7;

/** The door this site is, on makeyourmindup's shared from= allowlist. */
export const READ_FROM = "mm";

/**
 * Every Mindmake surface that carries the line, as the src= makeyourmindup
 * counts. A surface is a lowercase slug, never free text.
 */
export const READ_SURFACES = ["brief-email", "brief-success", "audit", "exit", "day14"] as const;
export type ReadSurface = (typeof READ_SURFACES)[number];

/** The link the line carries from one surface. */
export const readLineHref = (src: ReadSurface): string =>
  `${READ_SITE}/?subscribe&from=${READ_FROM}&src=${src}`;

/** What the gate keeps of publication.json. Nothing else is read. */
export interface PublicationState {
  sending: boolean;
  last_brain_food_sent: string | null;
}

const DAY = 86_400_000;

/** A clock a day ahead of Substack's is not a reason to hide a real send. */
const FUTURE_SLACK = DAY;

/**
 * The publication.json fields the gate needs, or null when the answer is not
 * the shape makeyourmindup publishes. Pure.
 */
export function parsePublication(raw: unknown): PublicationState | null {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const record = raw as Record<string, unknown>;
  if (typeof record.sending !== "boolean") return null;
  const last = record.last_brain_food_sent;
  if (last !== null && typeof last !== "string") return null;
  return { sending: record.sending, last_brain_food_sent: last };
}

/**
 * Whether the Read line shows now: publication.json says sending, and the
 * last Brain Food is 7 days old or less by this clock. Missing evidence never
 * opens it. Pure.
 */
export function readLineOpen(state: PublicationState | null | undefined, now: number): boolean {
  if (!state || state.sending !== true || !state.last_brain_food_sent) return false;
  const sent = Date.parse(state.last_brain_food_sent);
  if (!Number.isFinite(sent)) return false;
  const age = now - sent;
  return age >= -FUTURE_SLACK && age <= READ_LINE_MAX_AGE_DAYS * DAY;
}

/**
 * Reads publication.json once, or null when it cannot be read in time or
 * answers with anything else. Never throws.
 */
export async function readPublication(
  fetcher: typeof fetch = fetch,
  timeoutMs = 2500,
): Promise<PublicationState | null> {
  try {
    const response = await fetcher(PUBLICATION_JSON_URL, {
      headers: { accept: "application/json" },
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (!response.ok) return null;
    return parsePublication(await response.json());
  } catch {
    return null;
  }
}

/** The line for an email, or null when it does not show. */
export interface ReadLine {
  label: string;
  href: string;
}

export const readLineFor = (src: ReadSurface, open: boolean): ReadLine | null =>
  open ? { label: READ_LINE_LABEL, href: readLineHref(src) } : null;
