/**
 * @file core.ts
 * @description The deep read (Ruling, Krish, 2026-12-17: "Build this for real",
 *   after the Dave Rosner mock). One work email in; out comes who the leader
 *   is, their company in its own words, what is moving, their category, three
 *   choices written for their job, and, once they pick one, a short brief from
 *   Krish. Contract: brief-deep-read v1 (2026-12-17).
 *
 *   Pure where it can be. Every provider, the model and storage arrive as
 *   injected dependencies (DeepReadDeps) so the whole pipeline runs under
 *   vitest with fakes; index.ts wires the real ones.
 *
 *   Facts are only ever copied from a provider or a page. The model may do
 *   four things: shorten a news title into a 2-5 word label, classify the
 *   sector and tags, write the choices, and write the brief from the stored
 *   read. Every model string passes the voice lint and its word limit, is
 *   retried once, and falls back to fixed copy.
 */

import { isCleanTailoredLabel, signTailoredChoice, TAILORED_LENSES, type TailoredLensId } from "../_shared/lead/choiceSignature.ts";
import { passesVoice, voiceIssues, wordCount } from "../_shared/voice/lint.ts";

/* ------------------------------------------------------------------------ */
/* Contract types                                                           */
/* ------------------------------------------------------------------------ */

export const MOVE_ICONS = ["agent", "partner", "paper", "launch", "hire", "funding", "news"] as const;
export type MoveIcon = typeof MOVE_ICONS[number];
export const CHOICE_ICONS = ["data", "layers", "megaphone", "price", "people", "compass", "clock", "spark"] as const;
export type ChoiceIcon = typeof CHOICE_ICONS[number];
export const SECTORS = ["publishing", "adtech", "broadcast", "sport", "agency", "creative", "other"] as const;
export type Sector = typeof SECTORS[number];

export interface Source { label: string; url: string }

export interface DeepPerson {
  firstName?: string;
  initials?: string;
  title?: string;
  titleShort?: string;
  since?: string;
  career?: string[];
}

export interface DeepMove { icon: MoveIcon; what: string; when: string; source: Source }

export interface DeepChoice { id: string; label: string; lensId: TailoredLensId; icon: ChoiceIcon }

export interface DeepRead {
  version: 1;
  readId: string;
  person: DeepPerson | null;
  company: {
    name: string;
    domain: string;
    logoUrl?: string;
    quote: { text: string; source: string } | null;
    moves: DeepMove[];
    tags: string[];
    sector: Sector;
  };
  choices: DeepChoice[];
  sources: Source[];
}

export interface DeepBrief {
  headline: string;
  figure: { from: string[]; to: string } | null;
  caption: string;
  carries: string;
  keep: string;
  days: string;
  blind: string;
  proofId: ProofId;
}

/* ------------------------------------------------------------------------ */
/* Requests                                                                 */
/* ------------------------------------------------------------------------ */

export class DeepReadInputError extends Error {
  constructor(readonly issue: string) {
    super(issue);
  }
}

const EMAIL_RE = /^[^\s@]+@([a-z0-9-]+\.)+[a-z]{2,}$/i;
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const CHOICE_ID_RE = /^[0-9a-f]{64}$/;

export type DeepReadRequest =
  | { version: 1; action: "read"; email: string }
  | { version: 1; action: "brief"; readId: string; choiceId: string };

const exactKeys = (value: Record<string, unknown>, keys: string[]) =>
  Object.keys(value).every((key) => keys.includes(key));

/** Parse either action exactly; anything extra or malformed is refused. */
export function parseDeepReadRequest(body: unknown): DeepReadRequest {
  if (!body || typeof body !== "object" || Array.isArray(body)) throw new DeepReadInputError("body");
  const raw = body as Record<string, unknown>;
  if (raw.version !== 1) throw new DeepReadInputError("version");
  if (raw.action === "read") {
    if (!exactKeys(raw, ["version", "action", "email"])) throw new DeepReadInputError("unexpected");
    if (typeof raw.email !== "string") throw new DeepReadInputError("email");
    const email = raw.email.trim().toLowerCase();
    if (email.length > 254 || !EMAIL_RE.test(email)) throw new DeepReadInputError("email");
    return { version: 1, action: "read", email };
  }
  if (raw.action === "brief") {
    if (!exactKeys(raw, ["version", "action", "readId", "choiceId"])) throw new DeepReadInputError("unexpected");
    if (typeof raw.readId !== "string" || !UUID_RE.test(raw.readId)) throw new DeepReadInputError("readId");
    if (typeof raw.choiceId !== "string" || !CHOICE_ID_RE.test(raw.choiceId)) throw new DeepReadInputError("choiceId");
    return { version: 1, action: "brief", readId: raw.readId.toLowerCase(), choiceId: raw.choiceId };
  }
  throw new DeepReadInputError("action");
}

/* Shared mailboxes say nothing about a person, so they get no person lookup
   (and no paid call). */
const ROLE_MAILBOXES = new Set([
  "hello", "hi", "info", "contact", "team", "admin", "office", "sales", "support", "marketing", "press",
  "media", "careers", "jobs", "hr", "accounts", "billing", "enquiries", "inquiries", "partners", "mail",
  "studio", "general", "help", "news", "ops", "finance", "legal", "privacy", "noreply", "no-reply",
]);

export const isRoleMailbox = (email: string): boolean =>
  ROLE_MAILBOXES.has(email.slice(0, email.indexOf("@")).toLowerCase());

const capitalise = (value: string) => value ? value[0].toUpperCase() + value.slice(1).toLowerCase() : value;

/** A first name from first.last@ or first_last@, as the brief already does. */
export function firstNameFromEmail(email: string): string | undefined {
  const local = email.slice(0, email.indexOf("@"));
  if (isRoleMailbox(email)) return undefined;
  const parts = local.split(/[._]/).filter(Boolean);
  if (parts.length < 2 || !/^[a-z]{2,}$/i.test(parts[0])) return undefined;
  return capitalise(parts[0]);
}

/* ------------------------------------------------------------------------ */
/* The person                                                               */
/* ------------------------------------------------------------------------ */

const SMALL_WORDS = new Set(["of", "and", "the", "for", "to", "in", "at", "&"]);

/** "chief marketing officer" -> "Chief Marketing Officer". */
export function titleCase(value: string): string {
  return value.trim().replace(/\s+/g, " ").split(" ").map((word, index) => {
    const lower = word.toLowerCase();
    if (index > 0 && SMALL_WORDS.has(lower)) return lower;
    if (/^(ceo|cfo|coo|cmo|cto|cro|cpo|cco|cdo|ciso|vp|svp|evp|avp|ai|uk|us|emea|apac)$/i.test(word)) return word.toUpperCase();
    return lower ? lower[0].toUpperCase() + lower.slice(1) : lower;
  }).join(" ");
}

/** Chief X Officer -> CXO, Vice President -> VP; anything else unchanged. */
export function titleShort(title: string): string {
  const clean = titleCase(title);
  const chief = clean.match(/^Chief ([A-Za-z]+)(?: ([A-Za-z]+))? Officer$/);
  if (chief) {
    const words = [chief[1], chief[2]].filter(Boolean) as string[];
    if (words.length === 1) return `C${words[0][0].toUpperCase()}O`;
  }
  return clean
    .replace(/^Executive Vice President\b/, "EVP")
    .replace(/^Senior Vice President\b/, "SVP")
    .replace(/^Vice President\b/, "VP");
}

/** "2026-02-01" or "2026-02" or "2026" -> "2026-02" / "2026"; anything else undefined. */
export function sinceFrom(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const match = value.match(/^(\d{4})(?:-(\d{2}))?/);
  if (!match) return undefined;
  const year = Number(match[1]);
  if (year < 1950 || year > 2100) return undefined;
  return match[2] ? `${match[1]}-${match[2]}` : match[1];
}

interface PdlExperience {
  company?: { name?: string | null } | null;
  start_date?: string | null;
  end_date?: string | null;
  is_primary?: boolean | null;
}

const companyLabel = (name: string) => titleCase(name).replace(/\b(Inc|Ltd|Llc|Plc|Limited|Corp)\b\.?/g, "").trim();

/** Up to five employers, oldest first, the current one last, each once. */
export function careerFrom(experience: unknown, current: string | undefined): string[] {
  const rows = Array.isArray(experience) ? experience as PdlExperience[] : [];
  const dated = rows
    .map((row) => ({ name: row?.company?.name ? companyLabel(String(row.company.name)) : "", start: sinceFrom(row?.start_date) ?? "" }))
    .filter((row) => row.name);
  dated.sort((a, b) => (a.start || "9999").localeCompare(b.start || "9999"));
  const names: string[] = [];
  for (const { name } of dated) {
    const key = name.toLowerCase();
    const at = names.findIndex((existing) => existing.toLowerCase() === key);
    if (at >= 0) names.splice(at, 1);
    names.push(name);
  }
  if (current) {
    const label = companyLabel(current);
    const at = names.findIndex((existing) => existing.toLowerCase() === label.toLowerCase());
    if (at >= 0) names.splice(at, 1);
    names.push(label);
  }
  return names.slice(-5);
}

export interface PdlPerson {
  first_name?: string | null;
  last_name?: string | null;
  full_name?: string | null;
  job_title?: string | null;
  job_start_date?: string | null;
  job_company_name?: string | null;
  job_company_website?: string | null;
  experience?: unknown;
}

/** PDL's company is a signal, not a filter: the match must be this employer. */
export function sameEmployer(person: PdlPerson, domain: string, companyName?: string): boolean {
  const site = String(person.job_company_website ?? "").toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/.*$/, "");
  const matched = String(person.job_company_name ?? "").toLowerCase().replace(/[^a-z0-9]/g, "");
  const asked = domain.toLowerCase().replace(/^www\./, "");
  const root = asked.split(".")[0].replace(/[^a-z0-9]/g, "");
  const named = String(companyName ?? "").toLowerCase().replace(/[^a-z0-9]/g, "");
  return site === asked
    || (root.length > 2 && matched.includes(root))
    || (matched.length > 2 && root.includes(matched))
    || (named.length > 2 && matched === named);
}

/** The person card, from PDL when it matched this employer, else from the email. */
export function personFrom(email: string, pdl: PdlPerson | null, domain: string, companyName?: string): DeepPerson | null {
  const fromEmail = firstNameFromEmail(email);
  const matched = pdl && sameEmployer(pdl, domain, companyName) ? pdl : null;
  const firstName = matched?.first_name ? capitalise(String(matched.first_name)) : fromEmail;
  const lastName = matched?.last_name ? String(matched.last_name) : email.slice(0, email.indexOf("@")).split(/[._]/)[1];
  if (!firstName) return null;
  const person: DeepPerson = { firstName };
  if (lastName && /^[a-z]/i.test(lastName)) person.initials = `${firstName[0]}${lastName[0]}`.toUpperCase();
  else person.initials = firstName[0].toUpperCase();
  if (matched?.job_title) {
    person.title = titleCase(String(matched.job_title));
    person.titleShort = titleShort(person.title);
  }
  const since = sinceFrom(matched?.job_start_date);
  if (since) person.since = since;
  if (matched) {
    const career = careerFrom(matched.experience, companyName ?? (matched.job_company_name ? String(matched.job_company_name) : undefined));
    if (career.length) person.career = career;
  }
  return person;
}

/* ------------------------------------------------------------------------ */
/* The company in its own words                                             */
/* ------------------------------------------------------------------------ */

const decodeEntities = (value: string) => value
  .replace(/&amp;/g, "&").replace(/&quot;/g, "\"").replace(/&#0?39;|&apos;|&#x27;/g, "'")
  .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ")
  .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)));

const metaContent = (html: string, attr: "name" | "property", key: string): string | undefined => {
  const re = new RegExp(`<meta[^>]+${attr}=["']${key}["'][^>]*>`, "i");
  const tag = html.match(re)?.[0];
  const content = tag?.match(/content=["']([^"']*)["']/i)?.[1];
  return content ? decodeEntities(content).trim() : undefined;
};

/** Split prose into sentences, keeping each sentence's own words. */
const sentencesOf = (text: string): string[] =>
  text.replace(/\s+/g, " ").split(/(?<=[.!?])\s+(?=[A-Z0-9])/).map((part) => part.trim()).filter(Boolean);

/** "Permutive puts publishers in control" -> "Puts publishers in control". */
export function stripLeadingName(sentence: string, companyName: string): string {
  const name = companyName.trim();
  if (!name) return sentence;
  const re = new RegExp(`^${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?:'s)?\\s+(?:is\\s+)?`, "i");
  const rest = sentence.replace(re, "");
  if (rest === sentence || !rest) return sentence;
  return rest[0].toUpperCase() + rest.slice(1);
}

/**
 * The company's own line: a literal sentence of at most 90 characters, with a
 * leading company name removed, never paraphrased. Sources in order, the
 * shortest usable sentence of the first source that has one: the meta and
 * og descriptions (what the company says it does), then the brand tagline,
 * then the first h1 (often a slogan, so last).
 */
export function extractSiteQuote(
  html: string | null,
  companyName: string,
  domain: string,
  tagline?: string,
): { text: string; source: string } | null {
  const groups: string[][] = [];
  if (html) {
    groups.push([metaContent(html, "name", "description"), metaContent(html, "property", "og:description")]
      .filter((value): value is string => Boolean(value)).flatMap((value) => sentencesOf(decodeEntities(value))));
  }
  if (tagline) groups.push(sentencesOf(tagline));
  const h1 = html?.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1]?.replace(/<[^>]+>/g, " ");
  if (h1) groups.push(sentencesOf(decodeEntities(h1)));
  for (const group of groups) {
    const cleaned = group
      .map((sentence) => stripLeadingName(sentence.replace(/\s+/g, " ").trim(), companyName))
      .map((sentence) => /[.!?]$/.test(sentence) ? sentence : `${sentence}.`)
      .filter((sentence) => sentence.length >= 16 && sentence.length <= 90 && /[a-z]/.test(sentence) && !/[<>{}]|https?:/i.test(sentence) && sentence !== sentence.toLowerCase());
    if (cleaned.length) {
      cleaned.sort((a, b) => a.length - b.length);
      return { text: cleaned[0], source: domain };
    }
  }
  return null;
}

/* ------------------------------------------------------------------------ */
/* The category                                                             */
/* ------------------------------------------------------------------------ */

const SECTOR_SIGNALS: Array<{ sector: Sector; re: RegExp }> = [
  { sector: "adtech", re: /\b(programmatic|ad ?tech|advertis\w*|audience (?:data|platform)|curation|ssp|dsp|monetis\w*|monetiz\w*|first-party data|cookieless|walled garden)/i },
  { sector: "publishing", re: /\b(publisher|publishing|newsroom|magazine|newspaper|editorial|subscriptions? business|digital media)\b/i },
  { sector: "broadcast", re: /\b(broadcast\w*|television|tv network|radio|streaming service|channel)\b/i },
  { sector: "sport", re: /\b(sport|sports|football|club|league|athlet\w*|fan engagement|stadium)\b/i },
  { sector: "agency", re: /\b(agency|agencies|holding company|media buying|creative agency)\b/i },
  { sector: "creative", re: /\b(studio|production company|design studio|creative|animation|film|games?)\b/i },
];

/**
 * The deterministic guard on the category: provider industry strings are
 * often wrong (PDL calls Permutive "Programming and Developer Software"), so
 * the company's own words decide when they name the sector. Publisher-facing
 * advertising words make it adtech even when the text also says publishers.
 */
export function guardSector(text: string, modelSector: unknown): Sector {
  const matched = SECTOR_SIGNALS.filter(({ re }) => re.test(text)).map(({ sector }) => sector);
  /* Advertising words decide it even beside "publishers" (Permutive). */
  if (matched.includes("adtech")) return "adtech";
  if (matched.length === 1) return matched[0];
  /* Two or more sectors in the company's own words is usually a list of who
     it serves ("creative work, culture and sport"), which names its customers
     rather than what it is: the model's reading stands only when it is one of
     them, and "other" otherwise, whose first tag the model then names. */
  if (matched.length > 1) return "other";
  return SECTORS.includes(modelSector as Sector) ? modelSector as Sector : "other";
}

const SECTOR_FIRST_TAG: Record<Sector, string> = {
  adtech: "Publisher ad tech",
  publishing: "Publishing",
  broadcast: "Broadcast",
  sport: "Sport",
  agency: "Agency",
  creative: "Creative studio",
  other: "Business",
};

/** Exactly three tags of at most three words; the first names the category. */
export function guardTags(sector: Sector, modelTags: unknown): string[] {
  const clean = (Array.isArray(modelTags) ? modelTags : [])
    .map((tag) => String(tag ?? "").trim().replace(/\s+/g, " "))
    .filter((tag) => tag && wordCount(tag) <= 3 && tag.length <= 24 && passesVoice(tag))
    .map((tag) => tag[0].toUpperCase() + tag.slice(1));
  /* A named sector leads with its own label; "other" leads with the model's
     own first tag, so a business outside the six reads as what it is. */
  const first = sector === "other" ? (clean[0] ?? SECTOR_FIRST_TAG.other) : SECTOR_FIRST_TAG[sector];
  /* A tag naming a sector the guard ruled out (Mindmake's "Sport") goes. */
  const otherSectorLabels = Object.entries(SECTOR_FIRST_TAG).filter(([key]) => key !== sector).map(([, label]) => label.toLowerCase());
  const unique: string[] = [];
  for (const tag of clean) {
    const lower = tag.toLowerCase();
    if (lower === first.toLowerCase() || otherSectorLabels.includes(lower)) continue;
    if (!unique.some((t) => t.toLowerCase() === lower)) unique.push(tag);
  }
  /* No generic fillers: fewer tags beat empty ones. */
  return [first, ...unique.slice(0, 2)];
}

/* ------------------------------------------------------------------------ */
/* What is moving                                                           */
/* ------------------------------------------------------------------------ */

export interface NewsItem { text: string; url?: string; date?: string; source?: string }

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2025-10-23T..." -> "Oct 2025". */
export function monthLabel(date: string | undefined): string | undefined {
  const match = date?.match(/^(\d{4})-(\d{2})/);
  if (!match) return undefined;
  const month = Number(match[2]);
  return month >= 1 && month <= 12 ? `${MONTHS[month - 1]} ${match[1]}` : undefined;
}

const sourceLabel = (url: string): string => {
  try {
    const host = new URL(url).hostname.replace(/^www\./, "");
    const known: Record<string, string> = {
      "exchangewire.com": "ExchangeWire", "adweek.com": "Adweek", "digiday.com": "Digiday", "adage.com": "Ad Age",
      "businesswire.com": "Business Wire", "prnewswire.com": "PR Newswire", "einpresswire.com": "EIN Presswire",
      "techcrunch.com": "TechCrunch", "theguardian.com": "The Guardian", "ft.com": "Financial Times", "reuters.com": "Reuters",
    };
    return known[host] ?? host;
  } catch {
    return "source";
  }
};

/** Up to three dated items from the last 18 months, newest first, deduped by URL. */
/* Pages that are the company talking about itself, or a person's profile,
   are not news about it. */
const PROFILE_HOSTS = /(^|\.)(linkedin\.com|x\.com|twitter\.com|facebook\.com|instagram\.com|tiktok\.com|youtube\.com|crunchbase\.com|wikipedia\.org|glassdoor\.[a-z.]+)$/i;
/* The company's own announcements count; its evergreen pages (blog posts,
   answers, guides, topic hubs) are it talking about itself, not news. */
const OWN_EVERGREEN = /^\/(blog|answers|insights|resources|topics|learn|guides?|glossary|faq|about|careers|jobs|docs|help|case-stud(?:y|ies)|customers|pricing|product|features)(\/|$)/i;
export function isOutsideNews(url: string, domain: string): boolean {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.toLowerCase().replace(/^www\./, "");
    const own = domain.toLowerCase().replace(/^www\./, "");
    if (host === own || host.endsWith(`.${own}`)) return !OWN_EVERGREEN.test(parsed.pathname) && parsed.pathname !== "/";
    return !PROFILE_HOSTS.test(host);
  } catch {
    return false;
  }
}

export function recentNews(items: NewsItem[], now: Date, domain = ""): NewsItem[] {
  const floor = new Date(now);
  floor.setMonth(floor.getMonth() - 18);
  const seen = new Set<string>();
  return items
    .filter((item) => item.url && /^https:\/\//.test(item.url) && item.date && !Number.isNaN(Date.parse(item.date)))
    .filter((item) => new Date(item.date!) >= floor && new Date(item.date!) <= now)
    .filter((item) => !domain || isOutsideNews(item.url!, domain))
    .sort((a, b) => Date.parse(b.date!) - Date.parse(a.date!))
    .filter((item) => (seen.has(item.url!) ? false : (seen.add(item.url!), true)))
    .filter((item, index, kept) => !kept.slice(0, index).some((earlier) => sameStory(earlier.text, item.text)))
    .slice(0, 3);
}

const storyWords = (text: string): Set<string> =>
  new Set(text.toLowerCase().match(/[a-z0-9]+/g)?.filter((word) => word.length >= 4) ?? []);

/** Two outlets on one story ("REACH partners with Permutive to power
 *  first-party audiences" and "...to supercharge first-party audience
 *  targeting") share most of their longer words. */
export function sameStory(a: string, b: string): boolean {
  const left = storyWords(a);
  const right = storyWords(b);
  if (!left.size || !right.size) return false;
  const shared = [...left].filter((word) => right.has(word)).length;
  return shared / Math.min(left.size, right.size) >= 0.6;
}

/** A model label for one news item, held to 2-5 words and the voice rules. */
export function moveFrom(item: NewsItem, label: unknown, icon: unknown): DeepMove | null {
  const what = String(label ?? "").trim().replace(/\s+/g, " ").replace(/[.]$/, "");
  const when = monthLabel(item.date);
  if (!when || !item.url) return null;
  const words = wordCount(what);
  if (words < 2 || words > 5 || !passesVoice(what)) return null;
  return {
    icon: MOVE_ICONS.includes(icon as MoveIcon) ? icon as MoveIcon : "news",
    what: what[0].toUpperCase() + what.slice(1),
    when,
    source: { label: sourceLabel(item.url), url: item.url },
  };
}

/* ------------------------------------------------------------------------ */
/* Choices                                                                  */
/* ------------------------------------------------------------------------ */

const LENS_ICON: Record<TailoredLensId, ChoiceIcon> = {
  "customers-can-do-more-without-us": "people",
  "product-moving-faster-than-message": "megaphone",
  "price-still-reflects-old-work": "price",
  "team-has-too-many-possible-moves": "layers",
  "important-context-lives-in-my-head": "data",
  "avoid-work-that-needs-my-judgement": "compass",
  "searching-for-things-i-should-know": "spark",
  "need-room-for-important-decisions": "clock",
};

/** Fixed choices when the model's fail: short, generic, already voice-checked. */
export const FALLBACK_CHOICES: Array<{ label: string; lensId: TailoredLensId }> = [
  { label: "Our product moves faster than our story", lensId: "product-moving-faster-than-message" },
  { label: "Too many possible moves to choose from", lensId: "team-has-too-many-possible-moves" },
  { label: "Customers can do more without us now", lensId: "customers-can-do-more-without-us" },
];

/** Hold one model choice to the contract: <= 8 words, a real lens, the voice rules. */
export function acceptChoice(label: unknown, lens: unknown, icon: unknown): { label: string; lensId: TailoredLensId; icon: ChoiceIcon } | null {
  const text = String(label ?? "").trim().replace(/\s+/g, " ").replace(/[.]$/, "");
  if (!(String(lens) in TAILORED_LENSES)) return null;
  if (!text || wordCount(text) > 8 || !isCleanTailoredLabel(text) || !passesVoice(text)) return null;
  const lensId = lens as TailoredLensId;
  return { label: text, lensId, icon: CHOICE_ICONS.includes(icon as ChoiceIcon) ? icon as ChoiceIcon : LENS_ICON[lensId] };
}

/** Exactly three signed choices: the model's that pass, topped up from the fallback. */
export async function signedChoices(
  modelChoices: unknown,
  secret: string,
  domain: string,
): Promise<DeepChoice[]> {
  const picked: Array<{ label: string; lensId: TailoredLensId; icon: ChoiceIcon }> = [];
  for (const item of Array.isArray(modelChoices) ? modelChoices : []) {
    const row = item as Record<string, unknown> | null;
    const accepted = row ? acceptChoice(row.label, row.lens, row.icon) : null;
    if (accepted && !picked.some((p) => p.label.toLowerCase() === accepted.label.toLowerCase())) picked.push(accepted);
    if (picked.length === 3) break;
  }
  for (const fallback of FALLBACK_CHOICES) {
    if (picked.length === 3) break;
    if (!picked.some((p) => p.lensId === fallback.lensId)) picked.push({ ...fallback, icon: LENS_ICON[fallback.lensId] });
  }
  return Promise.all(picked.slice(0, 3).map(async (choice) => ({
    id: await signTailoredChoice(secret, domain, choice.lensId, choice.label),
    ...choice,
  })));
}

/* ------------------------------------------------------------------------ */
/* Proof                                                                    */
/* ------------------------------------------------------------------------ */

/** The consented proof set (DECISION_IDS in src/lib/offer.ts; a test holds them equal). */
export const PROOF_IDS = ["C-15", "C-17", "C-18"] as const;
export type ProofId = typeof PROOF_IDS[number];

/* C-15: a media CRO's build-or-partner call. C-17: a publisher's fourteen
   suppliers to three decisions. C-18: a broadcaster that stopped eleven of
   fourteen tools and kept its budget. */
const SECTOR_PROOF: Record<Sector, ProofId> = {
  publishing: "C-17",
  adtech: "C-15",
  broadcast: "C-18",
  sport: "C-18",
  agency: "C-15",
  creative: "C-15",
  other: "C-15",
};

export function proofFor(sector: Sector, lensId: TailoredLensId): ProofId {
  if (lensId === "price-still-reflects-old-work") return "C-18";
  if (lensId === "searching-for-things-i-should-know" && sector !== "broadcast") return "C-17";
  return SECTOR_PROOF[sector];
}

/* ------------------------------------------------------------------------ */
/* The brief                                                                */
/* ------------------------------------------------------------------------ */

const LIMITS = { headline: 10, caption: 12, carries: 10, keep: 10, days: 10, blind: 14 } as const;

/** A run of three or more comma-separated items with no "and" or "or" reads
 *  as a broken list ("creative work, culture, sport decisions"). */
export function isBrokenList(text: string): boolean {
  const parts = text.replace(/[.?]$/, "").split(",").map((part) => part.trim());
  if (parts.length < 3 || /\b(and|or)\b/i.test(text)) return false;
  /* "One pitch, one publisher result, three buyers." is a deliberate count,
     each part opening on a number or determiner; a bare run of nouns is not. */
  const counted = /^(one|two|three|four|five|a|an|the|your|our|each|every|\d+)\b/i;
  return !parts.every((part) => counted.test(part));
}

const sentence = (value: unknown): string => {
  const text = String(value ?? "").trim().replace(/\s+/g, " ");
  if (!text) return "";
  return /[.?]$/.test(text) ? text : `${text}.`;
};

/* Krish writes from outside the leader's company, in words they would say aloud. */
const INSIDER = /\b(?:[Ww]e|[Ww]e're|[Oo]urs?|us)\b/;
const BRIEF_JARGON = /\b(velocity|at scale|leverag\w*|unlock\w*|ecosystems?|synerg\w*|holistic|robust|seamless\w*|addressable|adoption patterns?)\b/i;

type BriefField = keyof typeof LIMITS;
const BRIEF_FIELDS: BriefField[] = ["headline", "caption", "carries", "keep", "days", "blind"];

/** Why one line of a model brief breaks the contract, or null when it holds. */
function fieldIssue(key: BriefField, text: string, firstName: string | undefined): string | null {
  if (!text) return "missing";
  if (wordCount(text) > LIMITS[key]) return `over ${LIMITS[key]} words`;
  if (!passesVoice(text)) return "breaks the voice rules";
  if (isBrokenList(text)) return "reads as a bare list";
  if (key === "headline" && firstName && !text.startsWith(`${firstName},`)) return `must start with "${firstName},"`;
  if (key === "headline" && /\bone story for 2027\b/i.test(text)) return "copies the example headline";
  if (INSIDER.test(text)) return "speaks as if Krish works there (we, our, us)";
  if (BRIEF_JARGON.test(text)) return "uses jargon";
  if (key === "blind" && !/^I can['’]t see\b/.test(text)) return "must start with I can't see";
  return null;
}

export interface BriefCheck {
  fields: Partial<Record<BriefField, string>>;
  figure: DeepBrief["figure"];
  issues: string[];
}

/** Check every line of a model brief: the good lines, and why the others fail. */
export function checkBrief(raw: unknown, firstName: string | undefined): BriefCheck {
  if (!raw || typeof raw !== "object") return { fields: {}, figure: null, issues: ["no JSON object"] };
  const value = raw as Record<string, unknown>;
  const fields: BriefCheck["fields"] = {};
  const issues: string[] = [];
  for (const key of BRIEF_FIELDS) {
    const text = sentence(value[key]);
    const issue = fieldIssue(key, text, firstName);
    if (issue) issues.push(`${key}: ${issue}`);
    else fields[key] = text;
  }
  let figure: DeepBrief["figure"] = null;
  const rawFigure = value.figure as Record<string, unknown> | null | undefined;
  if (rawFigure && typeof rawFigure === "object") {
    const from = Array.isArray(rawFigure.from) ? rawFigure.from.map((item) => String(item ?? "").trim()) : [];
    const to = String(rawFigure.to ?? "").trim();
    const ok = from.length >= 2 && from.length <= 3
      && from.every((item) => item && wordCount(item) <= 2 && passesVoice(item))
      && to && wordCount(to) <= 3 && passesVoice(to);
    /* A broken figure is dropped, never a reason to refuse the brief. */
    if (ok) figure = { from, to };
  }
  return { fields, figure, issues };
}

/** Hold a model brief to the contract. Null when any line breaks a rule. */
export function acceptBrief(raw: unknown, firstName: string | undefined, sector: Sector, lensId: TailoredLensId): DeepBrief | null {
  const check = checkBrief(raw, firstName);
  if (check.issues.length) return null;
  return { ...(check.fields as Record<BriefField, string>), figure: check.figure, proofId: proofFor(sector, lensId) };
}

/** A brief that is mostly good keeps its own lines and borrows only the broken
 *  ones from the fixed brief for that lens. It needs its own headline, its own
 *  caption and at least four good lines in all; otherwise null. */
export function mendBrief(check: BriefCheck, fallback: DeepBrief): DeepBrief | null {
  const good = BRIEF_FIELDS.filter((key) => check.fields[key]);
  if (!check.fields.headline || !check.fields.caption || good.length < 4) return null;
  const lines = Object.fromEntries(BRIEF_FIELDS.map((key) => [key, check.fields[key] ?? fallback[key]])) as Record<BriefField, string>;
  return { ...lines, figure: check.figure, proofId: fallback.proofId };
}

/** The fixed brief per lens, already voice-checked, for when the model fails twice. */
export function fallbackBrief(firstName: string | undefined, company: string, sector: Sector, lensId: TailoredLensId): DeepBrief {
  const name = firstName ? `${firstName}, ` : "";
  const copy: Record<TailoredLensId, Omit<DeepBrief, "headline" | "proofId" | "figure">> = {
    "customers-can-do-more-without-us": {
      caption: "Find the part of the work only you can still do.",
      carries: "A map of what customers now do alone.",
      keep: "The result your business still owns.",
      days: "One offer rebuilt and tested with real buyers.",
      blind: "I can't see what your best customers still ask you for.",
    },
    "product-moving-faster-than-message": {
      caption: "Pick the one thing the market should repeat back.",
      carries: "Every proof point gathered in one place.",
      keep: "The one claim you will defend in any room.",
      days: "One pitch rewritten and run with three buyers.",
      blind: "I can't see which promise your sellers already make.",
    },
    "price-still-reflects-old-work": {
      caption: "Price the result, and let the hours follow.",
      carries: "Every renewal argument in one readable file.",
      keep: "Which result you are willing to stand behind.",
      days: "One renewal rebuilt around the result.",
      blind: "I can't see what your last three renewals argued about.",
    },
    "team-has-too-many-possible-moves": {
      caption: "Pick one move and let the others become evidence.",
      carries: "The options laid out with what each would need.",
      keep: "The move your company becomes known for.",
      days: "One move tested with real buyers.",
      blind: "I can't see which option your team privately believes in.",
    },
    "important-context-lives-in-my-head": {
      caption: "Get what you know out of your head and into use.",
      carries: "The facts, examples and past choices in one place.",
      keep: "What matters, and when a rule should bend.",
      days: "One decision your team makes without you.",
      blind: "I can't see how much your team can already reach without you.",
    },
    "avoid-work-that-needs-my-judgement": {
      caption: "Hand over the time, and keep the taste.",
      carries: "The preparation before your judgement is needed.",
      keep: "The calls only your taste can make.",
      days: "One piece of avoided work finished.",
      blind: "I can't see which avoided work is about taste.",
    },
    "searching-for-things-i-should-know": {
      caption: "Put what you already know where you can find it.",
      carries: "One place that answers what you keep searching for.",
      keep: "What counts as true for your business.",
      days: "One week without searching for the same thing twice.",
      blind: "I can't see where your team's answers live today.",
    },
    "need-room-for-important-decisions": {
      caption: "Clear the week so the big call gets your best hours.",
      carries: "The preparation and routine checks.",
      keep: "The decisions only you can make.",
      days: "One decision made in half the time.",
      blind: "I can't see which decision is waiting on you right now.",
    },
  };
  return {
    headline: `${name}here's a first read for ${company}.`.replace(/^./, (c) => c.toUpperCase()),
    figure: null,
    ...copy[lensId],
    proofId: proofFor(sector, lensId),
  };
}

/* ------------------------------------------------------------------------ */
/* Prompts                                                                  */
/* ------------------------------------------------------------------------ */

export const READ_SYSTEM = [
  "You help Krish Raja at Mindmake, who works with commercial and creative leaders, read a company before a first conversation.",
  "British English. Plain words. No em dashes, no exclamation marks, no 'not X, Y' contrasts, no hype words.",
  "Use only the facts given. Never add a fact, number, name or date that is not in the input.",
  "Return STRICT JSON only with keys: sector, tags, moves, choices.",
  `sector: one of ${SECTORS.join(", ")}, judged from what the company does for its customers (ignore a provider industry label if the company's own words disagree).`,
  "tags: 3 short tags of at most 3 words each, the first naming the category as a buyer would (for example 'Publisher ad tech').",
  `moves: for each numbered news item, {"index": n, "what": a 2 to 5 word label using only words from that item's title, "icon": one of ${MOVE_ICONS.join(", ")}}.`,
  `choices: exactly 3 objects {"label", "lens", "icon"}. label: at most 8 words, first person plural as this leader would say it about their week, specific to this company and this person's job, claiming no private knowledge. lens: one of ${Object.keys(TAILORED_LENSES).join(", ")}. icon: one of ${CHOICE_ICONS.join(", ")}.`,
].join("\n");

export function readPrompt(input: {
  company: string;
  domain: string;
  descriptor?: string;
  quote?: string;
  industry?: string;
  title?: string;
  news: NewsItem[];
}): string {
  return [
    `Company: ${input.company} (${input.domain}).`,
    input.descriptor ? `What it says it does: ${input.descriptor}` : "",
    input.quote ? `Its own line: ${input.quote}` : "",
    input.industry ? `Provider industry label (often wrong): ${input.industry}` : "",
    input.title ? `The leader's job: ${input.title}.` : "The leader's job is unknown.",
    input.news.length ? "News items:" : "No news items.",
    ...input.news.map((item, index) => `${index}. ${item.text} (${monthLabel(item.date) ?? "undated"})`),
  ].filter(Boolean).join("\n");
}

export const BRIEF_SYSTEM = [
  "You write a first read from Krish Raja at Mindmake to one leader. Krish speaks in the first person and sits outside their company.",
  "Call the leader and their company 'you' and 'your'. Never 'we', 'our' or 'us' for their company: Krish does not work there.",
  "British English. Short, plain words a leader would say out loud to a colleague. Active voice. One idea per line.",
  "No jargon: no 'velocity', 'at scale', 'leverage', 'unlock', 'ecosystem', 'synergy', 'holistic', 'robust', 'seamless', 'addressable', 'adoption patterns'.",
  "No em dashes, no exclamation marks, no 'not X, Y' contrasts, no lists of three, no hype words, no price, fee or money amounts.",
  "Use only the facts given. Never invent a fact, number, client or date. Name a real move from the facts where it makes a line specific.",
  "Return STRICT JSON only: {headline, figure, caption, carries, keep, days, blind}.",
  "headline: at most 10 words. When a first name is given, start with it and a comma, then name the one call that is theirs to make, using their own company and moves. The shape is \"<Name>, your call is <the call>.\"; write the call fresh from the facts every time. Without a name, start with 'Your call'.",
  "figure: when the call is a choice between 2 or 3 named options from the facts, {\"from\": [2 or 3 items of at most 2 words], \"to\": at most 3 words}; otherwise null.",
  "caption: at most 12 words. carries: at most 10 words, what AI can carry for them. keep: at most 10 words, what stays theirs. days: at most 10 words, a first proof in 30 days.",
  "blind: at most 14 words, starting 'I can't see', the one private thing a public read cannot know.",
].join("\n");

export function briefPrompt(read: DeepRead, choice: DeepChoice): string {
  const p = read.person;
  return [
    p?.firstName ? `Leader's first name: ${p.firstName}.` : "Leader's name is unknown.",
    p?.title ? `Their job: ${p.title} at ${read.company.name}${p.since ? ` since ${p.since}` : ""}.` : `Company: ${read.company.name}.`,
    read.company.quote ? `${read.company.name} in its own words: ${read.company.quote.text}` : "",
    `Category: ${read.company.tags.join(", ")}.`,
    read.company.moves.length ? `What is moving: ${read.company.moves.map((m) => `${m.what} (${m.when})`).join("; ")}.` : "",
    `The pressure they picked: ${choice.label}.`,
  ].filter(Boolean).join("\n");
}

/** Parse a model's JSON object, tolerating fences. Null on anything else. */
export function parseJsonObject(raw: string | null): Record<string, unknown> | null {
  if (!raw) return null;
  const start = raw.indexOf("{");
  const end = raw.lastIndexOf("}");
  if (start < 0 || end <= start) return null;
  try {
    const value = JSON.parse(raw.slice(start, end + 1));
    return value && typeof value === "object" && !Array.isArray(value) ? value as Record<string, unknown> : null;
  } catch {
    return null;
  }
}

/* ------------------------------------------------------------------------ */
/* The pipeline                                                             */
/* ------------------------------------------------------------------------ */

export interface CompanyFacts {
  name?: string;
  logoUrl?: string;
  tagline?: string;
  descriptor?: string;
  industry?: string;
}

export interface StoredRead { read: DeepRead; emailHash: string; domain: string; brief?: DeepBrief | null; choiceId?: string | null }

export interface DeepReadDeps {
  now(): Date;
  newId(): string;
  emailHash(email: string): Promise<string>;
  secret: string;
  company(domain: string, email: string): Promise<CompanyFacts | null>;
  person(email: string, domain: string): Promise<PdlPerson | null>;
  site(domain: string): Promise<string | null>;
  news(company: string, domain: string): Promise<NewsItem[]>;
  complete(system: string, user: string, timeoutMs?: number): Promise<string | null>;
  findRecent(emailHash: string): Promise<DeepRead | null>;
  save(record: StoredRead): Promise<void>;
  load(readId: string): Promise<StoredRead | null>;
  saveBrief(readId: string, choiceId: string, brief: DeepBrief): Promise<void>;
}

export class DeepReadRefused extends Error {
  constructor(readonly reason: "personal_email" | "not_found" | "no_read" | "no_choice") {
    super(reason);
  }
}

const domainOf = (email: string) => email.slice(email.indexOf("@") + 1).toLowerCase();

/** The read: one email to who, what, what is moving, the category and three choices. */
/* Time budgets, under the page's own limits (14 s for the read, 12 s for the
   brief) so the visitor sees the real read and never the fallback for want of
   a second. The gathering step and each model call get only what is left. */
export const READ_GATHER_MS = 6_000;
export const READ_BUDGET_MS = 12_000;
export const BRIEF_BUDGET_MS = 10_500;
const MIN_MODEL_MS = 2_500;

/** Settle with `fallback` when `work` takes longer than `ms`. Never rejects. */
export function within<T>(work: Promise<T>, ms: number, fallback: T): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const late = new Promise<T>((resolve) => { timer = setTimeout(() => resolve(fallback), Math.max(0, ms)); });
  return Promise.race([work.catch(() => fallback), late]).finally(() => clearTimeout(timer));
}

export async function runRead(
  email: string,
  deps: DeepReadDeps,
  freeDomains: ReadonlySet<string>,
): Promise<DeepRead> {
  const domain = domainOf(email);
  if (freeDomains.has(domain)) throw new DeepReadRefused("personal_email");
  const emailHash = await deps.emailHash(email);
  const cached = await deps.findRecent(emailHash);
  if (cached) return cached;

  /* Everything that does not need another answer starts at once. The news
     search uses the domain's own name, which is the brand for nearly every
     company, so it no longer waits on the company lookup. */
  const guessedName = domain.split(".")[0].replace(/^./, (c) => c.toUpperCase());
  const started = Date.now();
  const [company, pdl, html, rawNews] = await Promise.all([
    within(deps.company(domain, email), READ_GATHER_MS, null),
    isRoleMailbox(email) ? Promise.resolve(null) : within(deps.person(email, domain), READ_GATHER_MS, null),
    within(deps.site(domain), READ_GATHER_MS, null),
    within(deps.news(guessedName, domain), READ_GATHER_MS, [] as NewsItem[]),
  ]);
  if (!company?.name && !html) throw new DeepReadRefused("not_found");
  const name = company?.name ?? guessedName;
  const news = recentNews(rawNews, deps.now(), domain);
  const quote = extractSiteQuote(html, name, domain, company?.tagline);
  const person = personFrom(email, pdl, domain, name);

  const modelMs = Math.max(MIN_MODEL_MS, READ_BUDGET_MS - (Date.now() - started));
  const modelRaw = await within(deps.complete(READ_SYSTEM, readPrompt({
    company: name,
    domain,
    descriptor: company?.descriptor,
    quote: quote?.text,
    industry: company?.industry,
    title: person?.title,
    news,
  }), modelMs), modelMs, null);
  const model = parseJsonObject(modelRaw) ?? {};
  const ownWords = [company?.descriptor, company?.tagline, quote?.text].filter(Boolean).join(" ");
  const sector = guardSector(ownWords, model.sector);
  const tags = guardTags(sector, model.tags);
  const moves: DeepMove[] = [];
  for (const row of Array.isArray(model.moves) ? model.moves as Array<Record<string, unknown>> : []) {
    const item = typeof row?.index === "number" ? news[row.index] : undefined;
    const move = item ? moveFrom(item, row.what, row.icon) : null;
    if (move && !moves.some((m) => m.source.url === move.source.url)) moves.push(move);
  }
  const choices = await signedChoices(model.choices, deps.secret, domain);

  const sources: Source[] = [];
  if (quote || html) sources.push({ label: domain, url: `https://${domain}/` });
  /* One line per outlet: two Adweek stories read "Adweek", not "Adweek; Adweek". */
  for (const move of moves) if (!sources.some((s) => s.url === move.source.url || s.label === move.source.label)) sources.push(move.source);

  const read: DeepRead = {
    version: 1,
    readId: deps.newId(),
    person,
    company: { name, domain, ...(company?.logoUrl ? { logoUrl: company.logoUrl } : {}), quote, moves, tags, sector },
    choices,
    sources,
  };
  await deps.save({ read, emailHash, domain });
  return read;
}

/** The brief: the stored read plus one choice, written once, retried once, then fixed copy. */
export async function runBrief(readId: string, choiceId: string, deps: DeepReadDeps): Promise<{ readId: string; brief: DeepBrief }> {
  const stored = await deps.load(readId);
  if (!stored) throw new DeepReadRefused("no_read");
  const choice = stored.read.choices.find((item) => item.id === choiceId);
  if (!choice) throw new DeepReadRefused("no_choice");
  if (stored.brief && stored.choiceId === choiceId) return { readId, brief: stored.brief };

  const firstName = stored.read.person?.firstName;
  const { sector, name } = stored.read.company;
  const fallback = fallbackBrief(firstName, name, sector, choice.lensId);
  let brief: DeepBrief | null = null;
  let best: BriefCheck | null = null;
  let issues: string[] = [];
  const started = Date.now();
  for (let attempt = 0; attempt < 2 && !brief; attempt += 1) {
    /* A second try only when there is still time for one. */
    const left = BRIEF_BUDGET_MS - (Date.now() - started);
    if (left < MIN_MODEL_MS) break;
    const prompt = briefPrompt(stored.read, choice)
      + (issues.length ? `\nYour last draft broke these rules, so fix each one: ${issues.join("; ")}.` : "");
    const check = checkBrief(parseJsonObject(await within(deps.complete(BRIEF_SYSTEM, prompt, left), left, null)), firstName);
    if (!check.issues.length) brief = { ...(check.fields as Record<BriefField, string>), figure: check.figure, proofId: fallback.proofId };
    else {
      /* Rules only, never the visitor's details. */
      console.warn("brief-deep-read: draft refused", { attempt, issues: check.issues });
      issues = check.issues;
      if (!best || Object.keys(check.fields).length > Object.keys(best.fields).length) best = check;
    }
  }
  brief ??= (best && mendBrief(best, fallback)) ?? fallback;
  await deps.saveBrief(readId, choiceId, brief);
  return { readId, brief };
}

/** Every voice rule a whole brief breaks, for logs and tests. */
export const briefIssues = (brief: DeepBrief): string[] =>
  [brief.headline, brief.caption, brief.carries, brief.keep, brief.days, brief.blind, ...(brief.figure ? [...brief.figure.from, brief.figure.to] : [])]
    .flatMap((text) => voiceIssues(text).map((issue) => `${issue}: ${text}`));
