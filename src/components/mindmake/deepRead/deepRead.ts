/*
 * The deep read (Krish, 2026-12-17: "Build this for real", from the approved
 * Dave Rosner mock). The brief-deep-read edge function reads the person, their
 * company's own site and its recent moves, then writes a short brief for the
 * choice they pick. This file holds the browser's half of that contract:
 * the shapes, a strict guard for each response, and the two calls.
 *
 * Every visible word on screens 2 and 3 comes from the response, from the
 * approved mock, or from copy already approved; nothing here writes prose.
 */

export const DEEP_READ_VERSION = 1;
/** How long the read may take before screen 2 falls back to the company read. */
export const DEEP_READ_TIMEOUT_MS = 14_000;
/** How long the brief may take before screen 3 falls back to the lens brief. */
export const DEEP_BRIEF_TIMEOUT_MS = 19_000;

export const MOVE_ICONS = ["agent", "partner", "paper", "launch", "hire", "funding", "news"] as const;
export type MoveIcon = typeof MOVE_ICONS[number];
export const CHOICE_ICONS = ["data", "layers", "megaphone", "price", "people", "compass", "clock", "spark"] as const;
export type ChoiceIcon = typeof CHOICE_ICONS[number];

export interface DeepSource { label: string; url: string }

export interface DeepPerson {
  firstName?: string;
  initials?: string;
  title?: string;
  titleShort?: string;
  /** YYYY-MM */
  since?: string;
  career?: string[];
}

export interface DeepMove { icon: MoveIcon; what: string; when: string; source?: DeepSource }

export interface DeepCompany {
  name: string;
  domain: string;
  logoUrl?: string;
  quote: { text: string; source: string } | null;
  moves: DeepMove[];
  tags: string[];
  sector: string;
}

export interface DeepChoice { id: string; label: string; lensId: string; icon: ChoiceIcon }

export interface DeepRead {
  version: 1;
  readId: string;
  person: DeepPerson | null;
  company: DeepCompany;
  choices: DeepChoice[];
  sources: DeepSource[];
}

export interface DeepBrief {
  headline: string;
  figure: { from: string[]; to: string } | null;
  caption: string;
  carries: string;
  keep: string;
  days: string;
  blind: string;
  proofId: string;
}

/** The longest each line of a brief may be: the function's own limits
 *  (BRIEF_MAX_CHARS in supabase/functions/brief-deep-read/core.ts; a test holds them equal). */
export const BRIEF_MAX_CHARS = { headline: 170, caption: 360, carries: 480, keep: 280, days: 440, blind: 320 } as const;

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null && !Array.isArray(value);
const text = (value: unknown, max = 240): value is string => typeof value === "string" && value.trim().length > 0 && value.length <= max;
const optionalText = (value: unknown, max = 240) => value === undefined || text(value, max);
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const SIGNED_ID = /^[0-9a-f]{64}$/;
const httpsUrl = (value: unknown) => {
  if (!text(value, 600)) return false;
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
};
const isSource = (value: unknown): value is DeepSource => isRecord(value) && text(value.label, 80) && httpsUrl(value.url);

/** Strict: anything unexpected sends the browser down the fallback path. */
export function isDeepRead(value: unknown): value is DeepRead {
  if (!isRecord(value) || value.version !== DEEP_READ_VERSION || !text(value.readId, 64) || !UUID.test(value.readId)) return false;
  const person = value.person;
  if (person !== null) {
    if (!isRecord(person)) return false;
    if (!optionalText(person.firstName, 40) || !optionalText(person.initials, 3) || !optionalText(person.title, 80)
      || !optionalText(person.titleShort, 40) || (person.since !== undefined && !(typeof person.since === "string" && /^\d{4}-\d{2}$/.test(person.since)))) return false;
    if (person.career !== undefined && !(Array.isArray(person.career) && person.career.length <= 5 && person.career.every((name) => text(name, 40)))) return false;
  }
  const company = value.company;
  if (!isRecord(company) || !text(company.name, 80) || !text(company.domain, 253)) return false;
  if (company.logoUrl !== undefined && !httpsUrl(company.logoUrl)) return false;
  if (company.quote !== null && !(isRecord(company.quote) && text(company.quote.text, 120) && text(company.quote.source, 80))) return false;
  if (!Array.isArray(company.moves) || company.moves.length > 3 || !company.moves.every((move) => isRecord(move)
    && MOVE_ICONS.includes(move.icon as MoveIcon) && text(move.what, 60) && text(move.when, 20)
    && (move.source === undefined || isSource(move.source)))) return false;
  if (!Array.isArray(company.tags) || company.tags.length < 1 || company.tags.length > 3 || !company.tags.every((tag) => text(tag, 32))) return false;
  if (!text(company.sector, 20)) return false;
  if (!Array.isArray(value.choices) || value.choices.length !== 3 || !value.choices.every((choice) => isRecord(choice)
    && typeof choice.id === "string" && SIGNED_ID.test(choice.id) && text(choice.label, 80) && text(choice.lensId, 60)
    && CHOICE_ICONS.includes(choice.icon as ChoiceIcon))) return false;
  if (!Array.isArray(value.sources) || value.sources.length > 8 || !value.sources.every(isSource)) return false;
  return true;
}

export function isDeepBrief(value: unknown): value is DeepBrief {
  if (!isRecord(value)) return false;
  const figure = value.figure;
  if (figure !== null && !(isRecord(figure) && Array.isArray(figure.from) && figure.from.length >= 2 && figure.from.length <= 3
    && figure.from.every((item) => text(item, 24)) && text(figure.to, 32))) return false;
  return (Object.keys(BRIEF_MAX_CHARS) as Array<keyof typeof BRIEF_MAX_CHARS>).every((key) => text(value[key], BRIEF_MAX_CHARS[key]))
    && text(value.proofId, 12);
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** "2026-02" reads "Feb 2026". Pure. */
export const monthYear = (since: string): string => {
  const [year, month] = since.split("-").map(Number);
  return MONTHS[month - 1] ? `${MONTHS[month - 1]} ${year}` : String(year);
};

type Invoke = (name: string, options: { body: unknown; signal?: AbortSignal; timeout?: number }) => Promise<{ data: unknown; error: unknown }>;

const withTimeout = async <T,>(work: Promise<T>, ms: number, controller: AbortController): Promise<T> => {
  let timer = 0;
  const timeout = new Promise<never>((_, reject) => {
    timer = window.setTimeout(() => {
      controller.abort();
      reject(new Error("deep-read-timeout"));
    }, ms);
  });
  try {
    return await Promise.race([work, timeout]);
  } finally {
    window.clearTimeout(timer);
  }
};

const invoker = async (): Promise<Invoke> => {
  const { supabase } = await import("@/integrations/supabase/client");
  return supabase.functions.invoke.bind(supabase.functions) as unknown as Invoke;
};

/** The read: who they are, the company in its own words, its moves, and three choices. */
export async function fetchDeepRead(email: string, controller: AbortController): Promise<DeepRead> {
  const invoke = await invoker();
  const { data, error } = await withTimeout(
    invoke("brief-deep-read", { body: { version: DEEP_READ_VERSION, action: "read", email }, signal: controller.signal, timeout: DEEP_READ_TIMEOUT_MS }),
    DEEP_READ_TIMEOUT_MS,
    controller,
  );
  if (error || !isDeepRead(data)) throw error || new Error("deep-read-invalid");
  return data;
}

/** The brief for one choice, written from the stored read. */
export async function fetchDeepBrief(readId: string, choiceId: string, controller: AbortController): Promise<DeepBrief> {
  const invoke = await invoker();
  const { data, error } = await withTimeout(
    invoke("brief-deep-read", { body: { version: DEEP_READ_VERSION, action: "brief", readId, choiceId }, signal: controller.signal, timeout: DEEP_BRIEF_TIMEOUT_MS }),
    DEEP_BRIEF_TIMEOUT_MS,
    controller,
  );
  const brief = isRecord(data) && data.version === DEEP_READ_VERSION && data.readId === readId ? data.brief : undefined;
  if (error || !isDeepBrief(brief)) throw error || new Error("deep-brief-invalid");
  return brief;
}

/** The figure as a sentence, for the document. The emails say it the same way
 *  (figureText in submit-mindmake-brief/core.ts; a test holds them equal). */
export const figureText = (figure: DeepBrief["figure"]): string | null => {
  if (!figure) return null;
  const items = figure.from.length === 2 ? figure.from.join(" and ") : `${figure.from.slice(0, -1).join(", ")} and ${figure.from[figure.from.length - 1]}`;
  return `${items}, into ${figure.to.charAt(0).toLowerCase()}${figure.to.slice(1)}.`;
};
