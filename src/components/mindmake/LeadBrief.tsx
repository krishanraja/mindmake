import { FormEvent, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Check, Download, Share2, X } from "lucide-react";
import type { CompanyDossier as Dossier } from "@/components/mindmake/companyRead";
import {
  buildMindmakeBriefRequestV2,
  CONFIRM_DONE,
  CONFIRM_FINISHING,
  isMindmakeBriefResponseV2,
  PRESSURE_IDS,
  type BriefRoute,
  routeForLens,
} from "@/components/mindmake/leadDelivery";
import { BriefNote, NOTE_STANDALONE_TITLE } from "@/components/mindmake/BriefNote";
import type { Details } from "@/components/mindmake/journeys/DetailsJourney";
import { HumanHandoff } from "@/components/mindmake/HumanHandoff";
import { BrandMarks } from "@/components/mindmake/MindmakeBrand";
import { MindmakeProposal } from "@/components/mindmake/MindmakeProposal";
import { buildPrivateBriefHtml, type PrivateBriefContent } from "@/components/mindmake/privateBriefHtml";
import "@/styles/mindmake-brief.css";
import { READ_LINE_LABEL, readLineHref, useReadLine } from "@/lib/publicationGate";
import { PUBLICATION_CADENCE } from "@/lib/offer";
import { track, trackBrief } from "@/lib/analytics";
import { analyticsAllowed, allowAnalytics, consentStored, declineAnalytics, setBriefOpen } from "@/lib/consent";
import { heldPlacement } from "@/lib/visitTag";
import {
  KEYBOARD_OPEN_THRESHOLD_PX,
  fieldAction,
  fieldGroup,
  isTextEntry,
  revealWithinScroller,
  useKeyboardSafeViewport,
} from "@/hooks/useKeyboardSafeViewport";
import { getLastPressed } from "@/lib/lastPressed";
import { FREE_EMAIL_PROBLEM, domainFromEmail, nameFromEmail, workEmailProblem } from "@/lib/workEmail";
import { parseTalkArrival, type LeadArrival, type TalkArrival } from "@/lib/arrival";
import { fetchDeepBrief, fetchDeepRead, figureText, isDeepBrief, isDeepRead, type DeepBrief, type DeepRead } from "@/components/mindmake/deepRead/deepRead";
import { DeepBriefBody, DeepReadFindings, DeepShimmer, FromFounder, IconChoices } from "@/components/mindmake/deepRead/DeepRead";

export type { BriefRoute } from "@/components/mindmake/leadDelivery";

interface LeadBriefProps {
  open: boolean;
  onClose: () => void;
  route?: BriefRoute;
  presentation?: "modal" | "drawer";
  /** A domain the page already collected, so the dialog opens on the read. */
  initialDomain?: string;
  /** The work email the page already collected, so nobody types it twice. */
  initialEmail?: string;
  /** A plain-language choice already made on the route, shown on the first screen. */
  initialContext?: string;
  /** Fires once, when the brief has been sent for confirmation. */
  onConfirmed?: () => void;
  /** The four details, when the page collected them before opening this. Used
      by the offer of a person if something fails. */
  visitor?: Details;
  /** Browser-history identity for this attempt. It restores an interrupted
      draft on refresh or Forward without carrying it into a fresh CTA. */
  journeyKey?: string | null;
  /** The door the visit came through (src/lib/arrival.ts), sent with the
      request so Control Center can say where the lead came from. */
  arrival?: LeadArrival | null;
  /** "talk" opens straight at the note (`?talk`), for leaders the owner writes to. */
  mode?: "brief" | "talk";
}

/*
 * The brief in three screens (the owner's ruling, 2026-12-17: "10X simpler, device
 * native on each device, 10x more of an instant value add feeling, and 10x
 * less cognitive load"). One question each:
 *
 *   email: the work email, and nothing else.
 *   read:  the company read fills in while they watch, then "Which is closest
 *          to your week?" with up to three choices written for that company.
 *   brief: the brief on screen at once, with Send it to me (a confirm link,
 *          not a code), Save, and the note.
 *
 * Nothing reaches Mindmake until the visitor presses Confirm in the email.
 */
type Screen = "email" | "read" | "brief" | "talk";
type CompanyReadState = "idle" | "reading" | "ready" | "failed";
type DeepState = "idle" | "reading" | "ready" | "failed";

/* Every screen in the site's own ink since the deep read (the owner,
   2026-12-17: "It's not mindmake branded properly"); the cream paper read as
   a form. */
const SCREEN_TONES: Record<Screen, "ink"> = { email: "ink", read: "ink", brief: "ink", talk: "ink" };
const STEPS = ["You", "Your company", "Your brief"] as const;
const STEP_OF: Record<Screen, number> = { email: 1, read: 2, brief: 3, talk: 1 };

export const BRIEF_EMAIL_TITLE = "See what AI means for your business, in a minute.";
export const BRIEF_EMAIL_LEDE = "Your work email is all it takes. You get a private read of your company and a first brief, here on screen.";
export const BRIEF_EMAIL_ACTION = "Show me";
export const BRIEF_CHOICE_LEGEND = "Which is closest to your week?";
export const BRIEF_SEND = "Send it to me";
export const BRIEF_SENT = "On its way. Press Confirm in the email and it's yours.";
export const BRIEF_SEND_FAILED = "That didn't send. Try again, or save your brief here.";
export const BRIEF_RESEARCH_FAILED = "Our live read didn't answer, so this starts from your website alone. It doesn't pretend to know more than that.";
export const BRIEF_RETRY = "Try the live read again";
export const BRIEF_SOMETHING_ELSE = "Something else";
/* The deep read's words, from the approved mock. */
export const DEEP_READ_TITLE = "here's what I can see.";
export const DEEP_SOURCES = "Sources:";
export const DEEP_FINE = "An illustrative outside read, not advice.";

export const COMPANY_READ_TIMEOUT_MS = 10_000;
export const BRIEF_BLOB_REVOKE_DELAY_MS = 1_000;
/** The returned-time choice the brief no longer asks about. */
const DEFAULT_CAPACITY = "Make room for important decisions" as const;
const DEFAULT_CAPACITY_VALUE = "Move preparation and routine checks out of the day, then protect time for decisions only you can make.";

/** How far a finger drags the sheet's top bar down before it closes. */
export const SWIPE_CLOSE_PX = 80;

/**
 * The door a way in names, and the one it names when it names none. Every
 * button that opens this without a door reads "Start building your AI brain",
 * so it opens at the AI brain's door.
 */
const doorFor = (route: BriefRoute): BriefRoute => (route === "home" ? "brain" : route);

const createRequestId = () => {
  const cryptoApi = globalThis.crypto;
  if (typeof cryptoApi?.randomUUID === "function") return `mindmake-retry-${cryptoApi.randomUUID()}`;
  const randomParts = new Uint32Array(4);
  if (typeof cryptoApi?.getRandomValues === "function") cryptoApi.getRandomValues(randomParts);
  else randomParts.forEach((_, index) => { randomParts[index] = Math.floor(Math.random() * 0xffffffff); });
  return `mindmake-retry-${Date.now().toString(36)}-${Array.from(randomParts, (part) => part.toString(36)).join("")}`;
};

/* Two doors carry their own pressures; the homepage falls back to the generic set. */
const PRESSURES: Partial<Record<BriefRoute, readonly string[]>> & { default: readonly string[] } = {
  default: [
    "Customers can now do more without us",
    "Our price no longer matches the value",
    "The team is building faster than it can choose",
    "The real problem is still unclear",
  ],
  brain: [
    "Too much important context lives in my head",
    "I avoid work that still needs my judgement",
    "I keep searching for things I should already know",
    "I need more room for important decisions",
  ],
  gtm: [
    "Customers can now do more without us",
    "Our product is moving faster than our message",
    "Our price still reflects the old work",
    "The team has too many possible moves",
  ],
} as const;

/* Lens label lookup for tailored choices: the server anchors every tailored
   pressure to one generic lens, whose id maps back to a locked label. */
const LENS_LABELS = Object.fromEntries(
  Object.entries(PRESSURE_IDS).map(([label, id]) => [id, label]),
) as Record<string, keyof typeof PRESSURE_IDS>;

interface TailoredPressure {
  id: string;
  label: string;
  lensId: string;
}

export const pressureDetail = (pressure: string) => {
  const normalised = pressure.toLowerCase();
  if (normalised.includes("customers can now")) {
    return {
      carry: "Compare what customers can now do alone with the work they still struggle to finish or trust.",
      human: "Choose the result your business should still own and the buyer it is best placed to help.",
      proof: "Put one revised offer in front of real buyers and learn which part still earns a clear yes.",
    };
  }
  if (normalised.includes("context") || normalised.includes("searching")) {
    return {
      carry: "Hold the facts, examples, past choices and useful relationships in one place.",
      human: "Decide what matters, when a rule should bend and who deserves your trust.",
      proof: "Build one useful memory around a live decision, then use it twice on real work.",
    };
  }
  if (normalised.includes("price")) {
    return {
      carry: "Compare what changed in the work, the buyer and the cost to deliver it.",
      human: "Choose what you want to be paid for and which customer the offer is really for.",
      proof: "Test one new package and price with real buyers before a wider change.",
    };
  }
  if (normalised.includes("message")) {
    return {
      carry: "Bring product changes, buyer language and live objections into the same view.",
      human: "Choose the promise you can stand behind and the proof that earns it.",
      proof: "Rebuild one offer and put it in front of real buyers before the work ends.",
    };
  }
  if (normalised.includes("building") || normalised.includes("moves") || normalised.includes("choose")) {
    return {
      carry: "Keep the options, evidence and reasons visible so the team can compare them.",
      human: "Make the hard choice and decide what the team will stop doing.",
      proof: "Choose one costly decision, make the call and start the first useful build.",
    };
  }
  if (normalised.includes("avoid")) {
    return {
      carry: "Prepare the first version, keep the routine moving and bring exceptions to you.",
      human: "Set the standard and make the calls that need your taste or trust.",
      proof: "Take one job you avoid and build a working system that still keeps you in charge.",
    };
  }
  return {
    carry: "Research the company, hold the competing facts and show where the question may sit.",
    human: "Name the real problem and choose which result matters enough to test.",
    proof: "Find the decision underneath the noise and build the first proof around it.",
  };
};

const cleanDomain = (value: string) => {
  const trimmed = value.trim().toLowerCase();
  if (!trimmed) return "";
  try {
    const url = new URL(trimmed.startsWith("http") ? trimmed : `https://${trimmed}`);
    return url.hostname.replace(/^www\./, "");
  } catch {
    return trimmed.replace(/^https?:\/\//, "").replace(/^www\./, "").split("/")[0];
  }
};

const isPublicHostname = (hostname: string) => {
  if (!hostname || hostname.length > 253 || hostname.startsWith(".") || hostname.endsWith(".")) return false;
  const labels = hostname.split(".");
  if (labels.length < 2) return false;
  const validLabel = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i;
  if (!labels.every((label) => validLabel.test(label))) return false;
  return /^(?:[a-z]{2,63}|xn--[a-z0-9-]{2,59})$/i.test(labels.at(-1) || "");
};

const usesCoarseInteraction = () => {
  const coarsePointer = typeof window.matchMedia === "function" && window.matchMedia("(pointer: coarse)").matches;
  return coarsePointer || navigator.maxTouchPoints > 0;
};

/* The keyboard handling is shared with the site's other text dialogs. */
export { KEYBOARD_OPEN_THRESHOLD_PX };
const BRIEF_CHROME = ".mm-brief-top, .mm-brief-steps";

/* The read is a written brief, not a conversation: any sentence that asks the
   visitor something, or invites a correction, is dropped before display. */
const declarativeOnly = (text: string): string => {
  const sentences = text.match(/[^.!?]+[.!?]+["')\]]*\s*|[^.!?]+$/g) ?? [];
  return sentences
    .map((sentence) => sentence.trim())
    .filter((sentence) =>
      sentence.length > 0
      && !sentence.includes("?")
      && !/\b(tell me|let me know|correct me|if I(?:'| a)m (?:wrong|off))\b/i.test(sentence))
    .join(" ")
    .trim();
};

const readableText = (value: unknown): string => {
  const text = typeof value === "string"
    ? value.trim()
    : Array.isArray(value)
      ? value.filter((part): part is string => typeof part === "string").map((part) => part.trim()).filter(Boolean).join(" ")
      : "";
  const words = text.split(/\s+/).filter(Boolean);
  const commaEndedWords = words.filter((word) => word.endsWith(",")).length;
  if (words.length >= 12 && commaEndedWords / words.length >= 0.5) {
    return declarativeOnly(text.replace(/(\d),\s+(?=\d{3}\b)/g, "$1,").replace(/,\s+/g, " ").replace(/\s{2,}/g, " ").trim());
  }
  return declarativeOnly(text);
};

const capitalise = (value: string) => (value ? value[0].toUpperCase() + value.slice(1) : value);

/** The note's arrival, from the brief's door: its one ref belongs to the door. Pure. */
const talkArrivalOf = (arrival: LeadArrival | null | undefined): TalkArrival | null => {
  if (!arrival) return null;
  return {
    from: arrival.from,
    ...(arrival.src ? { src: arrival.src } : {}),
    ...(arrival.ref && arrival.from === "ask" ? { askRef: arrival.ref } : {}),
    ...(arrival.ref && arrival.from === "ctrl" ? { decisionRef: arrival.ref } : {}),
  };
};

/**
 * The Read line: only while Brain Food is really sending, so the weekly email
 * it promises is going out. It carries the door and surface makeyourmindup
 * counts. A component of its own so the gate is read only when shown.
 */
export function BriefReadLine() {
  if (!useReadLine()) return null;
  return (
    <div className="mm-success-subscribe">
      <p>Between briefs, Make Your Mind Up sends one free email {PUBLICATION_CADENCE}.</p>
      <a
        className="mm-subscribe-cta"
        href={readLineHref("brief-success")}
        target="_blank"
        rel="noreferrer"
        onClick={() => track("substack_click", { source: "brief_success" })}
      >
        {READ_LINE_LABEL} <span aria-hidden="true">↗</span>
      </a>
    </div>
  );
}

type Sending = "idle" | "sending" | "processing" | "sent" | "confirmed" | "failed";

export function LeadBrief({ open, onClose, route = "home", presentation = "modal", initialDomain, initialEmail, initialContext, onConfirmed, visitor, journeyKey, arrival, mode }: LeadBriefProps) {
  const [screen, setScreen] = useState<Screen>("email");
  const door = doorFor(route);
  const [email, setEmail] = useState("");
  const [entryError, setEntryError] = useState("");
  const [domain, setDomain] = useState("");
  const [companyReadState, setCompanyReadState] = useState<CompanyReadState>("idle");
  const [dossier, setDossier] = useState<Dossier | null>(null);
  const [pressure, setPressure] = useState("");
  const [tailoredChoice, setTailoredChoice] = useState<TailoredPressure | null>(null);
  const [showGenericChoices, setShowGenericChoices] = useState(false);
  const [sending, setSending] = useState<Sending>("idle");
  const completed = sending === "sent" || sending === "confirmed";
  const [announcement, setAnnouncement] = useState("");
  const [draftHydratedFor, setDraftHydratedFor] = useState("");
  const [phone, setPhone] = useState(false);
  const [deep, setDeep] = useState<DeepRead | null>(null);
  const [deepState, setDeepState] = useState<DeepState>("idle");
  const [deepBrief, setDeepBrief] = useState<DeepBrief | null>(null);
  const [deepBriefState, setDeepBriefState] = useState<DeepState>("idle");
  const deepAbortRef = useRef<AbortController | null>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const researchAbortRef = useRef<AbortController | null>(null);
  const sendAbortRef = useRef<AbortController | null>(null);
  const requestIdRef = useRef(createRequestId());
  const journeyVersionRef = useRef(0);
  const swipeStartRef = useRef<number | null>(null);
  const handoffEnabled = import.meta.env.VITE_MINDMAKE_BRIEF_HANDOFF_ENABLED === "true";
  const draftStorageKey = journeyKey ? `mindmake-brief-draft:${journeyKey}` : "";

  const guessedName = useMemo(() => nameFromEmail(email), [email]);
  const firstName = capitalise(guessedName?.firstName ?? "");
  const lastName = capitalise(guessedName?.lastName ?? "");
  const company = dossier?.identity?.name || capitalise(domain.split(".")[0]?.replace(/[-_]/g, " ") ?? "") || "Your business";
  const read = readableText(dossier?.synthesis)
    || readableText(dossier?.understanding?.descriptor)
    || readableText(dossier?.understanding?.tagline);
  const known = read
    || `We can use ${domain} as the start, then check the offer, the market and the work that still needs a human call.`;
  const evidence = useMemo(() => {
    const rawProducts = dossier?.understanding?.products;
    const products = Array.isArray(rawProducts)
      ? rawProducts.filter((product) => typeof product === "string" && product.trim()).slice(0, 3)
      : [];
    const signal = Array.isArray(dossier?.currency)
      ? dossier.currency.find((item) => typeof item?.text === "string" && item.text.trim())?.text?.trim()
      : undefined;
    const items = products.length ? [`What it appears to sell: ${products.join(", ")}.`] : [];
    if (signal) items.push(`A recent signal worth checking: ${signal}`);
    return items;
  }, [dossier]);
  const choices = PRESSURES[door] ?? PRESSURES.default;
  const tailoredChoices = useMemo(() => (Array.isArray(dossier?.choices) ? dossier.choices : [])
    .filter((item): item is TailoredPressure =>
      typeof item?.id === "string" && /^[0-9a-f]{64}$/.test(item.id)
      && typeof item?.label === "string" && item.label.length >= 12 && item.label.length <= 120
      && typeof item?.lensId === "string" && LENS_LABELS[item.lensId] !== undefined
      && (choices as readonly string[]).includes(LENS_LABELS[item.lensId]))
    .slice(0, 3), [choices, dossier]);
  const usingDeep = deepState === "ready" && Boolean(deep) && !showGenericChoices;
  const usingTailored = !usingDeep && tailoredChoices.length >= 2 && !showGenericChoices;
  const shownChoices: Array<{ key: string; label: string; icon?: DeepRead["choices"][number]["icon"]; pick: () => void }> = usingDeep && deep
    ? deep.choices.map((item) => ({
      key: item.id,
      label: item.label,
      icon: item.icon,
      pick: () => {
        setTailoredChoice({ id: item.id, label: item.label, lensId: item.lensId });
        setPressure(item.label);
        setScreen("brief");
        void writeDeepBrief(deep.readId, item.id);
      },
    }))
    : usingTailored
    ? tailoredChoices.map((item) => ({ key: item.id, label: item.label, pick: () => { setTailoredChoice(item); setPressure(item.label); setScreen("brief"); } }))
    : choices.slice(0, usingTailored ? 3 : choices.length).map((item) => ({ key: item, label: item, pick: () => { setTailoredChoice(null); setPressure(item); setScreen("brief"); } }));

  const detail = useMemo(
    () => pressureDetail(tailoredChoice ? LENS_LABELS[tailoredChoice.lensId] : pressure),
    [pressure, tailoredChoice],
  );
  const deepCompany = deep?.company.name;
  const shownCompany = deepCompany || company;
  const brief = useMemo<PrivateBriefContent>(() => (deepBrief ? {
    company: shownCompany,
    domain,
    pressure: deepBrief.headline,
    capacityValue: DEFAULT_CAPACITY_VALUE,
    known: deep?.company.quote?.text || read || "",
    evidence: (deep?.company.moves ?? []).map((move) => `${move.what} (${move.when}).`),
    carry: deepBrief.carries,
    human: deepBrief.keep,
    proof: deepBrief.days,
    deep: {
      caption: [figureText(deepBrief.figure), deepBrief.caption].filter(Boolean).join(" "),
      blind: deepBrief.blind,
      sources: deep?.sources ?? [],
    },
  } : {
    company: shownCompany,
    domain,
    pressure: pressure || "The real problem still needs a name",
    capacityValue: DEFAULT_CAPACITY_VALUE,
    known,
    evidence,
    ...detail,
  }), [deep, deepBrief, detail, domain, evidence, known, pressure, read, shownCompany]);

  const resetJourney = useCallback(() => {
    journeyVersionRef.current += 1;
    researchAbortRef.current?.abort();
    researchAbortRef.current = null;
    sendAbortRef.current?.abort();
    sendAbortRef.current = null;
    deepAbortRef.current?.abort();
    deepAbortRef.current = null;
    setDeep(null);
    setDeepState("idle");
    setDeepBrief(null);
    setDeepBriefState("idle");
    setScreen("email");
    setEmail("");
    setEntryError("");
    setDomain("");
    setCompanyReadState("idle");
    setDossier(null);
    setPressure("");
    setTailoredChoice(null);
    setShowGenericChoices(false);
    setSending("idle");
    requestIdRef.current = createRequestId();
  }, []);

  /* The note on its own: `?talk` on the address, or a page that asks for it. */
  const talkAsked = mode === "talk"
    || (mode === undefined && typeof window !== "undefined" && new URLSearchParams(window.location.search).has("talk"));
  useEffect(() => {
    if (open && talkAsked) setScreen("talk");
  }, [open, talkAsked]);

  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const query = window.matchMedia("(max-width: 700px)");
    const update = () => setPhone(query.matches);
    update();
    query.addEventListener?.("change", update);
    return () => query.removeEventListener?.("change", update);
  }, []);

  /* Open: lock the page behind, make it inert, and give focus back on close. */
  useEffect(() => {
    if (!open) {
      setDraftHydratedFor("");
      resetJourney();
      return;
    }
    const focused = document.activeElement as HTMLElement | null;
    previousFocus.current = focused && focused !== document.body ? focused : (getLastPressed() ?? focused);
    document.body.classList.add("mm-dialog-open");
    const openedAtScrollY = window.scrollY;
    document.documentElement.classList.add("mm-dialog-lock");
    const backdrop = backdropRef.current;
    const main = backdrop?.parentElement;
    const site = backdrop?.closest<HTMLElement>(".mm-site");
    const background = site && main
      ? [
        ...Array.from(site.children).filter((element) => element !== main),
        ...Array.from(main.children).filter((element) => element !== backdrop),
      ].filter((element): element is HTMLElement => element instanceof HTMLElement)
      : [];
    const previousBackgroundState = background.map((element) => ({ element, inert: element.inert, ariaHidden: element.getAttribute("aria-hidden") }));
    background.forEach((element) => {
      element.inert = true;
      element.setAttribute("aria-hidden", "true");
    });
    return () => {
      document.body.classList.remove("mm-dialog-open");
      document.documentElement.classList.remove("mm-dialog-lock");
      previousBackgroundState.forEach(({ element, inert, ariaHidden }) => {
        element.inert = inert;
        if (ariaHidden === null) element.removeAttribute("aria-hidden");
        else element.setAttribute("aria-hidden", ariaHidden);
      });
      const opener = previousFocus.current;
      previousFocus.current = null;
      const sameControl = (element: HTMLElement | null) => {
        if (!element) return null;
        if (element.isConnected) return element;
        const startRoute = element.getAttribute("data-start-route") ?? element.getAttribute("data-early-start");
        const label = element.textContent?.trim();
        const candidates = Array.from(document.querySelectorAll<HTMLElement>(element.tagName));
        return candidates.find((candidate) => (startRoute ? (candidate.getAttribute("data-start-route") ?? candidate.getAttribute("data-early-start")) === startRoute : true) && candidate.textContent?.trim() === label) ?? null;
      };
      sameControl(opener)?.focus();
      window.requestAnimationFrame(() => {
        const active = document.activeElement;
        if (active && active !== document.body) return;
        sameControl(opener)?.focus();
      });
      const narrow = typeof window.matchMedia === "function" && window.matchMedia("(max-width: 560px)").matches;
      if (narrow && Math.abs(window.scrollY - openedAtScrollY) > 1) window.scrollTo(0, openedAtScrollY);
    };
  }, [open, resetJourney]);

  /* A draft survives a refresh or Forward for two hours, never a fresh start. */
  useEffect(() => {
    if (!open || !draftStorageKey || draftHydratedFor === draftStorageKey) return;
    try {
      const raw = window.sessionStorage.getItem(draftStorageKey);
      if (raw) {
        const draft = JSON.parse(raw) as {
          requestId?: string; door?: BriefRoute; savedAt?: number; screen?: Screen; email?: string; domain?: string; dossier?: Dossier | null;
          companyReadState?: CompanyReadState; pressure?: string; tailoredChoice?: TailoredPressure | null; showGenericChoices?: boolean;
          deep?: DeepRead | null; deepBrief?: DeepBrief | null;
        };
        if (typeof draft.savedAt === "number" && draft.savedAt <= Date.now()
          && Date.now() - draft.savedAt < 2 * 60 * 60 * 1000 && draft.door === door
          && ["email", "read", "brief"].includes(draft.screen ?? "") && !talkAsked
          && typeof draft.email === "string" && typeof draft.domain === "string"
          && typeof draft.pressure === "string"
          && (!draft.deep || isDeepRead(draft.deep)) && (!draft.deepBrief || isDeepBrief(draft.deepBrief))) {
          // Restore the same logical submission, never the campaign tag.
          if (typeof draft.requestId === "string" && /^mindmake-retry-[a-z0-9-]{8,100}$/.test(draft.requestId)) {
            requestIdRef.current = draft.requestId;
          }
          if (draft.screen && draft.screen !== "talk") setScreen(draft.screen === "brief" && !draft.pressure ? "read" : draft.screen);
          setEmail(draft.email ?? "");
          setDomain(draft.domain ?? "");
          setDossier(draft.dossier ?? null);
          setCompanyReadState(draft.screen === "read" && !draft.deep && !draft.dossier
            ? "failed" : (draft.companyReadState ?? "idle"));
          setPressure(draft.pressure ?? "");
          setTailoredChoice(draft.tailoredChoice ?? null);
          setShowGenericChoices(Boolean(draft.showGenericChoices));
          if (draft.deep) {
            setDeep(draft.deep);
            setDeepState("ready");
          }
          if (draft.deepBrief) {
            setDeepBrief(draft.deepBrief);
            setDeepBriefState("ready");
          } else if (draft.screen === "brief" && draft.deep) {
            setDeepBriefState("failed");
          }
        }
      }
    } catch {
      // A private browser may block both reads and removals.
    }
    setDraftHydratedFor(draftStorageKey);
  }, [door, draftHydratedFor, draftStorageKey, open, talkAsked]);

  useEffect(() => {
    if (!open || !draftStorageKey || draftHydratedFor !== draftStorageKey) return;
    try {
      if (completed) {
        window.sessionStorage.removeItem(draftStorageKey);
        return;
      }
      window.sessionStorage.setItem(draftStorageKey, JSON.stringify({
        requestId: requestIdRef.current, savedAt: Date.now(), door, screen, email, domain, dossier,
        companyReadState, pressure, tailoredChoice, showGenericChoices, deep, deepBrief,
      }));
    } catch {
      // Storage denied or full. Keep the current in-memory journey usable.
    }
  }, [companyReadState, completed, deep, deepBrief, domain, door, dossier, draftHydratedFor, draftStorageKey, email, open, pressure, screen, sending, showGenericChoices, tailoredChoice]);

  /* Analytics sees the brief open and each screen it reaches, only once the
     visitor has allowed it (trackBrief). */
  const sentScreenRef = useRef("");
  useEffect(() => {
    if (!open) {
      sentScreenRef.current = "";
      return;
    }
    if (!sentScreenRef.current) trackBrief("brief_open", door);
    if (sentScreenRef.current === screen) return;
    sentScreenRef.current = screen;
    trackBrief("brief_step", door, screen);
  }, [door, open, screen]);

  /* The analytics question, asked on the first screen only when no answer is stored. */
  const [analyticsAsk, setAnalyticsAsk] = useState<"ask" | "answered" | null>(null);
  useEffect(() => {
    if (!open) {
      setAnalyticsAsk(null);
      return;
    }
    setAnalyticsAsk(consentStored() || window.mmPrivateAuditDocument ? null : "ask");
    setBriefOpen(true);
    return () => setBriefOpen(false);
  }, [open]);

  const answerAnalytics = (allowed: boolean) => {
    if (allowed) {
      allowAnalytics();
      trackBrief("brief_open", door);
      trackBrief("brief_step", door, screen);
    } else {
      declineAnalytics();
    }
    setAnalyticsAsk("answered");
    headingRef.current?.focus({ preventScroll: true });
  };

  /* Escape closes; Tab stays inside; on the read, 1 to 3 pick a choice. */
  const pickRef = useRef(shownChoices);
  pickRef.current = shownChoices;
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (screen === "read" && companyReadState !== "reading" && deepState !== "reading" && /^[1-3]$/.test(event.key)
        && !isTextEntry(document.activeElement) && !event.metaKey && !event.ctrlKey && !event.altKey) {
        const choice = pickRef.current[Number(event.key) - 1];
        if (choice) {
          event.preventDefault();
          choice.pick();
        }
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = Array.from(panelRef.current.querySelectorAll<HTMLElement>("button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled])"));
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [companyReadState, deepState, onClose, open, screen]);

  const readCompany = useCallback(async (nextDomain: string) => {
    researchAbortRef.current?.abort();
    const controller = new AbortController();
    researchAbortRef.current = controller;
    const journeyVersion = journeyVersionRef.current;
    let timedOut = false;
    let timeoutId = 0;
    setDomain(nextDomain);
    setDossier(null);
    setTailoredChoice(null);
    setShowGenericChoices(false);
    setPressure("");
    setCompanyReadState("reading");
    try {
      const { supabase } = await import("@/integrations/supabase/client");
      const companyRead = supabase.functions.invoke<Dossier>("enrich-company", {
        body: { domain: nextDomain, depth: "full" },
        signal: controller.signal,
        timeout: COMPANY_READ_TIMEOUT_MS,
      });
      const timeout = new Promise<never>((_, reject) => {
        timeoutId = window.setTimeout(() => {
          timedOut = true;
          controller.abort();
          reject(new Error("company-read-timeout"));
        }, COMPANY_READ_TIMEOUT_MS);
      });
      const { data, error: invokeError } = await Promise.race([companyRead, timeout]);
      if (controller.signal.aborted || journeyVersion !== journeyVersionRef.current) return;
      if (invokeError || !data) throw invokeError || new Error("No company read returned");
      const safeDossier = { ...data };
      delete safeDossier.scale;
      setDossier(safeDossier);
      setCompanyReadState("ready");
    } catch {
      if (controller.signal.aborted && !timedOut) return;
      if (journeyVersion !== journeyVersionRef.current) return;
      setDossier(null);
      setCompanyReadState("failed");
    } finally {
      window.clearTimeout(timeoutId);
      if (researchAbortRef.current === controller) researchAbortRef.current = null;
    }
  }, []);

  /* The deep read first: who they are, the company in its own words, what is
     moving and three choices written for their job. If it fails or takes more
     than nine seconds, the company read the brief has always made takes over. */
  const readDeep = useCallback(async (nextEmail: string, nextDomain: string) => {
    deepAbortRef.current?.abort();
    const controller = new AbortController();
    deepAbortRef.current = controller;
    const journeyVersion = journeyVersionRef.current;
    setDomain(nextDomain);
    setDeep(null);
    setDeepBrief(null);
    setDeepBriefState("idle");
    setDeepState("reading");
    try {
      const read = await fetchDeepRead(nextEmail, controller);
      if (journeyVersion !== journeyVersionRef.current) return;
      if (!read.choices.every((choice) => LENS_LABELS[choice.lensId] !== undefined)) throw new Error("deep-read-lens");
      setDeep(read);
      setDeepState("ready");
      setCompanyReadState("ready");
    } catch {
      if (journeyVersion !== journeyVersionRef.current) return;
      if (deepAbortRef.current !== controller) return;
      setDeepState("failed");
      void readCompany(nextDomain);
    } finally {
      if (deepAbortRef.current === controller) deepAbortRef.current = null;
    }
  }, [readCompany]);

  /* The brief for the choice, written from the stored read. If it fails, the
     lens brief the site has always shown stands in. */
  const writeDeepBrief = useCallback(async (readId: string, choiceId: string) => {
    deepAbortRef.current?.abort();
    const controller = new AbortController();
    deepAbortRef.current = controller;
    const journeyVersion = journeyVersionRef.current;
    setDeepBrief(null);
    setDeepBriefState("reading");
    try {
      const written = await fetchDeepBrief(readId, choiceId, controller);
      if (journeyVersion !== journeyVersionRef.current) return;
      setDeepBrief(written);
      setDeepBriefState("ready");
    } catch {
      if (journeyVersion !== journeyVersionRef.current || deepAbortRef.current !== controller) return;
      setDeepBriefState("failed");
    } finally {
      if (deepAbortRef.current === controller) deepAbortRef.current = null;
    }
  }, []);

  /* A page that already holds the email or the domain opens on the read. */
  useEffect(() => {
    if (!open || screen !== "email" || domain || talkAsked) return;
    if (initialEmail && !workEmailProblem(initialEmail)) {
      const seededEmail = initialEmail.trim().toLowerCase();
      setEmail(seededEmail);
      setScreen("read");
      void readDeep(seededEmail, domainFromEmail(seededEmail));
      return;
    }
    if (!initialDomain) return;
    const seed = cleanDomain(initialDomain);
    if (!isPublicHostname(seed)) return;
    if (initialEmail) setEmail(initialEmail.trim().toLowerCase());
    setScreen("read");
    void readCompany(seed);
  }, [domain, initialDomain, initialEmail, open, readCompany, readDeep, screen, talkAsked]);

  /* Each new screen starts at the top with its heading said once. A field
     already focused keeps its focus, and with it the keyboard. */
  useEffect(() => {
    if (!open) return;
    const focusTimer = window.setTimeout(() => {
      const panel = panelRef.current;
      const headingText = headingRef.current?.textContent?.trim() ?? "";
      const active = document.activeElement;
      if (panel && isTextEntry(active) && panel.contains(active)) {
        revealWithinScroller(panel, fieldGroup(active), fieldAction(active), BRIEF_CHROME);
        setAnnouncement(headingText);
        return;
      }
      panel?.scrollTo?.({ top: 0 });
      const target = screen === "email" && !usesCoarseInteraction() ? emailRef.current : headingRef.current;
      target?.focus({ preventScroll: true });
      setAnnouncement(target && target !== headingRef.current ? headingText : "");
    }, 30);
    return () => window.clearTimeout(focusTimer);
  }, [open, screen]);

  useKeyboardSafeViewport({ open, host: backdropRef, scroller: panelRef, prefix: "--mm-brief", chrome: BRIEF_CHROME });

  const submitEmail = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (event.target !== event.currentTarget) return;
    const nextEmail = email.trim().toLowerCase();
    const problem = workEmailProblem(nextEmail);
    if (problem) {
      setEntryError(problem);
      emailRef.current?.focus();
      return;
    }
    setEntryError("");
    setEmail(nextEmail);
    setScreen("read");
    void readDeep(nextEmail, domainFromEmail(nextEmail));
  };

  const sendBrief = async () => {
    if (sendAbortRef.current || completed) return;
    const attribute = analyticsAllowed();
    const request = buildMindmakeBriefRequestV2({
      domain,
      capacityChoice: DEFAULT_CAPACITY,
      email,
      pressure: (tailoredChoice ? LENS_LABELS[tailoredChoice.lensId] : pressure) as keyof typeof PRESSURE_IDS,
      publicationRequested: false,
      requestId: requestIdRef.current,
      route: tailoredChoice ? routeForLens(tailoredChoice.lensId, door) : door,
      tailored: tailoredChoice ? { id: tailoredChoice.id, label: tailoredChoice.label } : undefined,
      placement: attribute ? heldPlacement() : undefined,
      leader: null,
      arrival: attribute ? arrival ?? null : null,
      readId: deep?.readId ?? null,
    });
    const controller = new AbortController();
    sendAbortRef.current = controller;
    const journeyVersion = journeyVersionRef.current;
    setSending("sending");
    try {
      const { supabase } = await import("@/integrations/supabase/client");
      if (controller.signal.aborted) return;
      const { data, error: invokeError } = await supabase.functions.invoke("submit-mindmake-brief", { body: request, signal: controller.signal, timeout: 30_000 });
      if (controller.signal.aborted || journeyVersion !== journeyVersionRef.current) return;
      const context = invokeError?.context;
      if (context instanceof Response && context.status === 409) {
        const reply = await context.json().catch(() => null);
        if (controller.signal.aborted || journeyVersion !== journeyVersionRef.current) return;
        if (reply?.error === "request_in_progress") {
          setSending("processing");
          return;
        }
      }
      if (invokeError || !isMindmakeBriefResponseV2(data)) throw new Error("not-sent");
      if (data.status === "confirmed") {
        if (data.visitorDelivery !== "queued") throw new Error("not-queued");
        setSending("confirmed");
      } else {
        if (data.requestId !== request.requestId) throw new Error("wrong-request");
        setSending("sent");
      }
      trackBrief("brief_submit", door);
      onConfirmed?.();
    } catch {
      if (controller.signal.aborted || journeyVersion !== journeyVersionRef.current) return;
      setSending("failed");
    } finally {
      if (sendAbortRef.current === controller) sendAbortRef.current = null;
    }
  };

  const briefFile = () => {
    const html = buildPrivateBriefHtml({ ...brief, nextStep: "keep" });
    const name = `mindmake-${domain.replace(/[^a-z0-9]+/gi, "-")}-private-brief.html`;
    return { html, name };
  };

  const downloadBrief = () => {
    const { html, name } = briefFile();
    const url = URL.createObjectURL(new Blob([html], { type: "text/html;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = name;
    link.hidden = true;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), BRIEF_BLOB_REVOKE_DELAY_MS);
  };

  /* On a phone, the phone's own share sheet; anywhere it cannot share a file,
     a download. */
  const saveBrief = async () => {
    track("brief_save", { route: door, how: phone ? "share" : "download" });
    if (phone && typeof navigator.share === "function" && typeof navigator.canShare === "function" && typeof File === "function") {
      const { html, name } = briefFile();
      const file = new File([html], name, { type: "text/html" });
      if (navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({ files: [file], title: `Your brief for ${company}` });
          return;
        } catch (error) {
          if ((error as { name?: string } | null)?.name === "AbortError") return;
        }
      }
    }
    downloadBrief();
  };

  /* On a phone the sheet closes with a drag down on its top bar. */
  const onTopTouchStart = (event: React.TouchEvent) => { swipeStartRef.current = phone ? event.touches[0]?.clientY ?? null : null; };
  const onTopTouchEnd = (event: React.TouchEvent) => {
    const start = swipeStartRef.current;
    swipeStartRef.current = null;
    const end = event.changedTouches[0]?.clientY;
    if (start !== null && end !== undefined && end - start > SWIPE_CLOSE_PX) onClose();
  };

  if (!open) return null;

  const handoffDetails = visitor ? { ...visitor, email: email.trim().toLowerCase() || visitor.email } : null;
  const briefActions = (
    <>
      <div className="mm-brief-actions">
        {handoffEnabled && (completed ? (
          <p className="mm-brief-sent" role="status"><Check aria-hidden="true" /> {sending === "confirmed" ? CONFIRM_DONE : BRIEF_SENT}</p>
        ) : (
          <button className="mm-button" data-mm-primary type="button" aria-disabled={sending === "sending"} aria-busy={sending === "sending"} aria-describedby={sending === "failed" ? "mm-send-error" : undefined} onClick={() => void sendBrief()}>
            {BRIEF_SEND} <span aria-hidden="true">→</span>
          </button>
        ))}
        <button className="mm-button mm-button-quiet" type="button" onClick={() => void saveBrief()}>
          {phone ? <><Share2 aria-hidden="true" /> Save</> : <><Download aria-hidden="true" /> Download</>}
        </button>
      </div>
      {sending === "processing" && <p role="status">{CONFIRM_FINISHING}</p>}
      {sending === "failed" && (
        <>
          <p id="mm-send-error" className="mm-form-error" role="alert">{BRIEF_SEND_FAILED}</p>
          <HumanHandoff reason="code-not-sent" details={handoffDetails} asTrigger />
        </>
      )}
    </>
  );
  const deepFirst = deep?.person?.firstName ? capitalise(deep.person.firstName) : "";
  const greetingName = deepFirst || firstName;
  const step = STEP_OF[screen];
  /* "For Dave Rosner" only when the read found the person; otherwise the brief
     says what it is. */
  const personKnown = Boolean(deep?.person && (deep.person.title || deep.person.titleShort));
  const headerFor = personKnown && greetingName ? `For ${[greetingName, lastName].filter(Boolean).join(" ")}` : "Your private brief";
  const sources = deep ? [...deep.sources, ...deep.company.moves.flatMap((move) => (move.source ? [move.source] : []))]
    .filter((source, index, all) => all.findIndex((other) => other.url === source.url || other.label === source.label) === index)
    .slice(0, 4) : [];

  return (
    <div ref={backdropRef} className={`mm-brief-backdrop${presentation === "drawer" ? " is-drawer" : ""}`} role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div
        ref={panelRef}
        className={`mm-brief-panel mm-brief-v3${presentation === "drawer" ? " is-drawer" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="mm-brief-title"
        data-clarity-mask="True"
        data-tone={SCREEN_TONES[screen]}
        data-step={screen}
        data-presentation={presentation}
      >
        <div className="mm-brief-top" onTouchStart={onTopTouchStart} onTouchEnd={onTopTouchEnd}>
          <span className="mm-brief-brand"><BrandMarks instance="dialog" /></span>
          {screen !== "talk" && <span className="mm-brief-context">{headerFor}</span>}
          <button type="button" aria-label="Close" onClick={onClose}><X aria-hidden="true" /></button>
        </div>
        <p className="mm-visually-hidden" aria-live="polite">{announcement}</p>

        {screen !== "talk" && (
          <ol className="mm-brief-steps" aria-label="Your progress">
            {STEPS.map((label, index) => (
              <li key={label} aria-current={index + 1 === step ? "step" : undefined} data-done={index + 1 < step ? "true" : undefined}><span className="mm-brief-step-label">{label}</span></li>
            ))}
          </ol>
        )}

        {screen === "email" && (
          <section className="mm-brief-step mm-brief-screen is-email">
            {initialContext && <p className="mm-brief-carried-context"><span>Starting point</span>{initialContext}</p>}
            <h2 ref={headingRef} tabIndex={-1} id="mm-brief-title">{BRIEF_EMAIL_TITLE}</h2>
            <p className="mm-brief-lede">{BRIEF_EMAIL_LEDE}</p>
            <form className="mm-brief-email-form" onSubmit={submitEmail} noValidate>
              <label htmlFor="mm-company-email">Work email</label>
              <input
                ref={emailRef}
                id="mm-company-email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="work email"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                enterKeyHint="go"
                placeholder="you@company.com"
                value={email}
                aria-invalid={Boolean(entryError) || undefined}
                aria-describedby={entryError ? "mm-company-email-error" : undefined}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (entryError) setEntryError("");
                }}
              />
              {entryError && <p id="mm-company-email-error" className="mm-form-error" role="alert">{entryError}</p>}
              <button className="mm-button" data-mm-primary type="submit">{BRIEF_EMAIL_ACTION} <span aria-hidden="true">→</span></button>
            </form>
            {entryError === FREE_EMAIL_PROBLEM && (
              <HumanHandoff
                reason="personal-email"
                prefill={{ email, firstName: nameFromEmail(email)?.firstName || undefined, lastName: nameFromEmail(email)?.lastName || undefined }}
                asTrigger
              />
            )}
            <p className="mm-brief-fine">Nothing reaches our team until you choose to send it. <a href="/privacy" target="_blank" rel="noreferrer">How we handle information</a>.</p>
            {analyticsAsk && (
              <div className="mm-brief-analytics" data-answered={analyticsAsk === "answered" ? "true" : undefined}>
                <p id="mm-brief-analytics-question">Can we use analytics cookies on your&nbsp;visit?</p>
                <div className="mm-brief-analytics-actions" role="group" aria-labelledby="mm-brief-analytics-question">
                  <button type="button" onClick={() => answerAnalytics(true)}>Allow</button>
                  <button type="button" onClick={() => answerAnalytics(false)}>Decline</button>
                </div>
              </div>
            )}
          </section>
        )}

        {screen === "read" && (
          <section className="mm-brief-step mm-brief-screen is-read" aria-busy={companyReadState === "reading" || deepState === "reading" || undefined}>
            {deepState === "reading" ? (
              <>
                <h2 ref={headingRef} tabIndex={-1} id="mm-brief-title">{greetingName ? `${greetingName}, ${DEEP_READ_TITLE}` : capitalise(DEEP_READ_TITLE)}</h2>
                <DeepShimmer rows={4} />
              </>
            ) : usingDeep && deep ? (
              <>
                <h2 ref={headingRef} tabIndex={-1} id="mm-brief-title">{greetingName ? `${greetingName}, ${DEEP_READ_TITLE}` : capitalise(DEEP_READ_TITLE)}</h2>
                <DeepReadFindings person={deep.person} company={deep.company} />
              </>
            ) : (
              <>
                <h2 ref={headingRef} tabIndex={-1} id="mm-brief-title">
                  {greetingName ? `${greetingName}, here's` : "Here's"} what we can see about {company}.
                </h2>
                <div className="mm-company-read">
                  {dossier?.identity?.logoUrl && <img src={dossier.identity.logoUrl} alt={`${company} logo`} onError={(event) => { event.currentTarget.hidden = true; }} />}
                  <div>
                    <strong>{company}</strong>
                    {companyReadState === "reading" ? (
                      <>
                        <span className="mm-brief-shimmer" aria-hidden="true" />
                        <span className="mm-brief-shimmer is-short" aria-hidden="true" />
                      </>
                    ) : (
                      <>
                        <p>{known}</p>
                        {evidence.length > 0 && <ul>{evidence.map((item) => <li key={item}>{item}</li>)}</ul>}
                      </>
                    )}
                  </div>
                </div>
                {companyReadState === "failed" && (
                  <p className="mm-honesty-note">
                    {BRIEF_RESEARCH_FAILED}{" "}
                    <button className="mm-text-button" type="button" onClick={() => void readCompany(domain)}>{BRIEF_RETRY}</button>
                  </p>
                )}
              </>
            )}
            {deepState !== "reading" && companyReadState !== "reading" && (
              <>
                <IconChoices legend={BRIEF_CHOICE_LEGEND} choices={shownChoices} showKeys={!phone}>
                  {(usingDeep || usingTailored) && (
                    <button className="mm-text-button" type="button" onClick={() => setShowGenericChoices(true)}>{BRIEF_SOMETHING_ELSE}</button>
                  )}
                </IconChoices>
              </>
            )}
          </section>
        )}

        {screen === "brief" && (
          <section className="mm-brief-step mm-brief-screen is-brief mm-success is-success" aria-busy={deepBriefState === "reading" || undefined}>
            {deep && deepBriefState !== "failed" && <FromFounder />}
            <h2 ref={headingRef} tabIndex={-1} id="mm-brief-title">
              {deepBriefState === "ready" && deepBrief ? deepBrief.headline : `Your brief for ${shownCompany}.`}
            </h2>
            {deepBriefState === "reading" && <DeepShimmer rows={5} />}
            {deepBriefState === "ready" && deepBrief && <DeepBriefBody brief={deepBrief} />}
            {deepBriefState !== "reading" && (
              <>
                {briefActions}
                {!(deepBriefState === "ready" && deepBrief) && <MindmakeProposal content={{ ...brief, nextStep: "keep" }} />}
                <BriefNote
                  surface="brief"
                  compact={deepBriefState === "ready" && Boolean(deepBrief)}
                  company={shownCompany}
                  email={email}
                  firstName={greetingName}
                  lastName={lastName}
                  arrival={talkArrivalOf(arrival)}
                />
                {deepBriefState === "ready" && deepBrief && (
                  <p className="dr-fine">
                    {sources.length > 0 && (
                      <>
                        {DEEP_SOURCES}{" "}
                        {sources.map((source, index) => (
                          <span key={source.url}>
                            <a href={source.url} target="_blank" rel="noreferrer">{source.label}</a>{index < sources.length - 1 ? "; " : ". "}
                          </span>
                        ))}
                      </>
                    )}
                    {DEEP_FINE}
                  </p>
                )}
              </>
            )}
          </section>
        )}

        {screen === "talk" && (
          <section className="mm-brief-step mm-brief-screen is-talk">
            <h2 ref={headingRef} tabIndex={-1} id="mm-brief-title">{NOTE_STANDALONE_TITLE}</h2>
            <BriefNote
              standalone
              surface="talk"
              email={initialEmail ?? ""}
              arrival={typeof window !== "undefined" ? parseTalkArrival(window.location.search) : null}
            />
          </section>
        )}
      </div>
    </div>
  );
}
