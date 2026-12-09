import { buildMindmakeDocumentHtml, escapeHtml } from "@/components/mindmake/privateBriefHtml";
import type { UseCaseId } from "@/data/useCases";

/**
 * What a call record looks like, for the Talk page's "See what a call record
 * looks like".
 *
 * It is an illustration, and it says so on every part. No client's record is
 * shown here: a real one belongs to the leader it was written with. Its call is
 * one no published story makes, so a reader cannot take it for a real client's
 * record with reasons added: an earlier draft restated C-15's build-or-partner
 * call beside a link to C-15, and read as that client's record.
 *
 * src/test/call-record-sample.test.ts holds the rules: every section either
 * traces to a field of a use case, exactly, or carries the illustrative label,
 * and no illustrative section shares the key words of a published story.
 * Swapping in a real client's call (one that has been cleared under R-02) means
 * a "record" source and its own consent, never relabelling this one.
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

export const CALL_RECORD_SECTIONS: readonly CallRecordSection[] = [
  { title: "The call", body: "Let AI draft the first answer to every customer, or keep people writing them?", source: illustrative },
  {
    title: "Why it cannot wait",
    body: "Answers to customers are falling behind, and the team is split on whether AI drafts would help or hurt.",
    source: illustrative,
  },
  {
    title: "The options",
    body: [
      "Keep people writing every answer.",
      "Let AI draft every answer, with a person checking each one before it goes.",
      "Let AI draft the simple answers only, and keep people on the rest.",
    ],
    source: illustrative,
  },
  {
    title: "What was decided, and why",
    body: "AI drafts the simple answers, and a person checks each one before it goes. The hard answers stay with people, because that is where customers judge the business.",
    source: illustrative,
  },
  { title: "Who owns it", body: "The leader who brought the call, with one named person on their team.", source: illustrative },
  {
    title: "What would change it",
    body: "If customers start to notice the drafts, or the checks stop catching mistakes, the call opens again.",
    source: illustrative,
  },
  {
    title: "When it is looked at again",
    body: "A fixed date, written on the record, so nobody has to remember to reopen it.",
    source: illustrative,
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
