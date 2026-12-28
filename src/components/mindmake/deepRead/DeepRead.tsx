/*
 * The deep read's pieces, as the approved Dave Rosner mock drew them
 * (Krish, 2026-12-17: "needs to be 2X less text, and iconography/visuals doing
 * some of the heavy lifting"). Each piece renders what the read or the brief
 * returned and nothing it did not; an empty field draws nothing.
 */
import {
  ArrowRight,
  Banknote,
  Bot,
  Clock,
  Compass,
  Database,
  FileText,
  Handshake,
  Layers,
  Megaphone,
  Newspaper,
  Quote,
  Rocket,
  Sparkles,
  Tag,
  Target,
  UserPlus,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react";
import type React from "react";
import portrait from "@/assets/founder/krish-portrait.webp";
import type { ChoiceIcon, DeepBrief, DeepCompany, DeepMove, DeepPerson, MoveIcon } from "./deepRead";
import { monthYear } from "./deepRead";

const MOVE_ICON: Record<MoveIcon, LucideIcon> = {
  agent: Bot,
  partner: Handshake,
  paper: FileText,
  launch: Rocket,
  hire: UserPlus,
  funding: Banknote,
  news: Newspaper,
};

export const CHOICE_ICON: Record<ChoiceIcon, LucideIcon> = {
  data: Database,
  layers: Layers,
  megaphone: Megaphone,
  price: Tag,
  people: Users,
  compass: Compass,
  clock: Clock,
  spark: Sparkles,
};

/* What each part of the brief is, in the words of the briefs Krish chose
   (28 December 2026). */
export const TILE_CARRIES = "What AI could do";
export const TILE_KEEP = "What stays with you";
export const TILE_DAYS = "What to try in the next 30 days";
export const FROM_FOUNDER = "From Krish";

/**
 * Where Krish has seen the call before: one short line per consented story,
 * in DECISION_IDS order. C-15's line is the case study's own approved heading
 * (src/data/useCases.ts); the other two are the same story as
 * OFFER_SPOKEN.whatItBecame, cut to the mock's length.
 */
export const SEEN_LINES: Record<string, string> = {
  "C-15": "Two quarters of argument over build or partner ended in one day.",
  "C-17": "A publisher had fourteen AI suppliers. Three decisions the board could back.",
  "C-18": "Eleven of fourteen tools stopped, and the budget stayed.",
};
export const SEEN_FALLBACK = "C-15";

export function PersonBadge({ person, company }: { person: DeepPerson; company: string }) {
  const role = person.titleShort || person.title;
  if (!role) return null;
  return (
    <div className="dr-person" data-deep="person">
      <span className="dr-avatar" aria-hidden="true">{person.initials || role.slice(0, 2).toUpperCase()}</span>
      <div>
        <strong>{role}, {company}</strong>
        {person.since && <span>since {monthYear(person.since)}</span>}
      </div>
    </div>
  );
}

/** Oldest first, the current employer last and lit. It scrolls sideways on a
 *  narrow phone rather than wrapping, so no two names ever collide. */
export function CareerLine({ career }: { career: string[] }) {
  /* The three most recent, ending on now, so the row fits a phone without scrolling. */
  career = career.slice(-3);
  if (career.length < 2) return null;
  return (
    <ol className="dr-career" aria-label="Career" data-deep="career">
      {career.map((name, index) => (
        <li key={`${name}-${index}`} data-now={index === career.length - 1 || undefined}>{name}</li>
      ))}
    </ol>
  );
}

export function SaidLine({ quote }: { quote: NonNullable<DeepCompany["quote"]> }) {
  return (
    <p className="dr-said" data-deep="said">
      <Quote aria-hidden="true" />
      <span>{quote.text}</span>
      <small>{quote.source}</small>
    </p>
  );
}

export function MovesTiles({ moves }: { moves: DeepMove[] }) {
  if (!moves.length) return null;
  return (
    <ul className="dr-moves" data-deep="moves">
      {moves.map((move) => {
        const Icon = MOVE_ICON[move.icon];
        return (
          <li key={`${move.what}-${move.when}`}>
            <Icon aria-hidden="true" />
            <span>{move.what}</span>
            <small>{move.when}</small>
          </li>
        );
      })}
    </ul>
  );
}

export function CategoryTags({ tags }: { tags: string[] }) {
  if (!tags.length) return null;
  return (
    <p className="dr-tags" aria-label="Category" data-deep="tags">
      {tags.map((tag) => <span key={tag}>{tag}</span>)}
    </p>
  );
}

export interface IconChoice { key: string; label: string; icon?: ChoiceIcon; pick: () => void }

export function IconChoices({ legend, choices, showKeys, children }: { legend: string; choices: IconChoice[]; showKeys: boolean; children?: React.ReactNode }) {
  return (
    <fieldset className="dr-choices" data-deep="choices">
      <legend>{legend}</legend>
      {choices.map((choice, index) => {
        const Icon = choice.icon ? CHOICE_ICON[choice.icon] : null;
        return (
          <button key={choice.key} type="button" onClick={choice.pick} aria-keyshortcuts={index < 3 ? String(index + 1) : undefined}>
            {Icon && <Icon aria-hidden="true" />}
            <span>{choice.label}</span>
            {showKeys && index < 3 && <kbd aria-hidden="true">{index + 1}</kbd>}
          </button>
        );
      })}
      {children}
    </fieldset>
  );
}

export function FromFounder() {
  return (
    <div className="dr-from" data-deep="from">
      <img src={portrait} alt="" width={40} height={40} />
      <span>{FROM_FOUNDER}</span>
    </div>
  );
}

export function CallFigure({ figure, caption }: { figure: DeepBrief["figure"]; caption: string }) {
  if (!figure) return <p className="dr-caption" data-deep="caption">{caption}</p>;
  return (
    <figure className="dr-converge" data-deep="figure" aria-label={`${figure.from.join(", ")} become ${figure.to.toLowerCase()}`}>
      <div className="dr-three">{figure.from.map((item) => <span key={item}>{item}</span>)}</div>
      <ArrowRight aria-hidden="true" />
      <span className="dr-one">{figure.to}</span>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export function BriefTiles({ brief }: { brief: Pick<DeepBrief, "carries" | "keep" | "days"> }) {
  return (
    <ul className="dr-tiles" data-deep="tiles">
      <li><Bot aria-hidden="true" /><b>{TILE_CARRIES}</b><span>{brief.carries}</span></li>
      <li><UserRound aria-hidden="true" /><b>{TILE_KEEP}</b><span>{brief.keep}</span></li>
      <li><Target aria-hidden="true" /><b>{TILE_DAYS}</b><span>{brief.days}</span></li>
    </ul>
  );
}

export function BlindLine({ text }: { text: string }) {
  return <p className="dr-blind" data-deep="blind">{text}</p>;
}

export function SeenLine({ proofId }: { proofId: string }) {
  const line = SEEN_LINES[proofId] ?? SEEN_LINES[SEEN_FALLBACK];
  return (
    <p className="dr-seen" data-deep="seen" data-proof={SEEN_LINES[proofId] ? proofId : SEEN_FALLBACK}>
      <Quote aria-hidden="true" />
      <span>{line}</span>
    </p>
  );
}

/** Screen 2's body: everything the read found, before the choice. */
export function DeepReadFindings({ person, company }: { person: DeepPerson | null; company: DeepCompany }) {
  return (
    <div className="dr-findings">
      {person && <PersonBadge person={person} company={company.name} />}
      {person?.career && <CareerLine career={person.career} />}
      {company.quote && <SaidLine quote={company.quote} />}
      <MovesTiles moves={company.moves} />
      <CategoryTags tags={company.tags} />
    </div>
  );
}

/** Screen 3's body above the actions: the call, the three tiles, the blind spot and the proof. */
export function DeepBriefBody({ brief }: { brief: DeepBrief }) {
  return (
    <div className="dr-brief">
      <CallFigure figure={brief.figure} caption={brief.caption} />
      <BriefTiles brief={brief} />
      <BlindLine text={brief.blind} />
      <SeenLine proofId={brief.proofId} />
    </div>
  );
}

/** The waiting state, the same shape as what it waits for. */
export function DeepShimmer({ rows = 3 }: { rows?: number }) {
  return (
    <div className="dr-shimmer" aria-hidden="true">
      {Array.from({ length: rows }, (_, index) => <span key={index} className={`mm-brief-shimmer${index === rows - 1 ? " is-short" : ""}`} />)}
    </div>
  );
}
