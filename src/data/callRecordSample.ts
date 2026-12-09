import { buildMindmakeDocumentHtml, escapeHtml } from "@/components/mindmake/privateBriefHtml";
import { getUseCase, type UseCaseId } from "@/data/useCases";

/**
 * What a call record looks like, for the Talk page's "See what a call record
 * looks like".
 *
 * It is an illustration, and it says so on every part. No client's record is
 * shown here: a real one belongs to the leader it was written with. The one
 * part that is not illustrative is a published story from src/data/useCases.ts,
 * quoted word for word and named as such, so a reader can see a real call of
 * the same kind without it being dressed up as a record it never was.
 *
 * src/test/call-record-sample.test.ts holds the rule: every section either
 * traces to a field of a use case, exactly, or carries the illustrative label.
 * Swapping in a real client's call (one that has been cleared) means a new source
 * kind and its own consent, never relabelling this one.
 */

export const CALL_RECORD_HEADING = "Illustrative example, not a client";
export const CALL_RECORD_ACTION = "See what a call record looks like";
export const ILLUSTRATIVE_LABEL = "Illustrative";

/** The fields of a use case a section may quote. */
export type TracedField = "heading" | "startingPoint" | "whatWeDid" | "outcome";

export type CallRecordSource =
  | { kind: "illustrative" }
  | { kind: "record"; useCase: UseCaseId; field: TracedField };

export interface CallRecordSection {
  title: string;
  /** One paragraph, or a short list. */
  body: string | readonly string[];
  source: CallRecordSource;
}

const illustrative: CallRecordSource = { kind: "illustrative" };

/** The published story the record points at: the build-or-partner call. */
const ON_RECORD: UseCaseId = "C-15";

export const CALL_RECORD_SECTIONS: readonly CallRecordSection[] = [
  { title: "The call", body: "Build it ourselves, or partner?", source: illustrative },
  {
    title: "Why it cannot wait",
    body: "The board wants a position this quarter, and the team has argued both sides for months.",
    source: illustrative,
  },
  {
    title: "The options",
    body: ["Build it in-house.", "Partner now.", "Partner now, and set a date to look at building again."],
    source: illustrative,
  },
  {
    title: "What was decided, and why",
    body: "Partner now. The data is not yet strong enough to build on, and waiting costs more than the partner does.",
    source: illustrative,
  },
  { title: "Who owns it", body: "The leader who brought the call, with one named person on their team.", source: illustrative },
  {
    title: "What would change it",
    body: "If the partner cannot work with the business's data on the business's terms, the call opens again.",
    source: illustrative,
  },
  {
    title: "When it is looked at again",
    body: "A fixed date, written on the record, so nobody has to remember to reopen it.",
    source: illustrative,
  },
  {
    title: "A real call like this, on the record",
    body: getUseCase(ON_RECORD).heading,
    source: { kind: "record", useCase: ON_RECORD, field: "heading" },
  },
];

export const CALL_RECORD_FOOT = [
  "This is an illustrative example of how a Mindmake call record is laid out. It is not a client's record and it is not advice.",
  "A real record is written with the leader, about their own call.",
] as const;

/** The label a section wears: its title, and "Illustrative" unless it is quoted from the record. */
export const sectionLabel = (section: CallRecordSection) =>
  section.source.kind === "illustrative" ? `${section.title} · ${ILLUSTRATIVE_LABEL}` : `${section.title} · Published story`;

/** The sample as one self-contained page, in the private brief's own document. */
export const buildCallRecordHtml = () => {
  const esc = escapeHtml;
  const card = (section: CallRecordSection) => {
    const body = typeof section.body === "string"
      ? `<p>${esc(section.body)}</p>`
      : `<ul>${section.body.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>`;
    return `<div class="card"><p class="label">${esc(sectionLabel(section))}</p>${body}</div>`;
  };
  return buildMindmakeDocumentHtml({
    title: `${CALL_RECORD_HEADING} | Mindmake call record`,
    coverHtml: "<b>Mindmake</b> &#215; An example company",
    metaHtml: `Call record &#183; ${esc(ILLUSTRATIVE_LABEL)}`,
    headline: CALL_RECORD_HEADING,
    bodyHtml: CALL_RECORD_SECTIONS.map(card).join("\n"),
    footHtml: CALL_RECORD_FOOT.map((line) => `<p>${esc(line)}</p>`).join(""),
  });
};
