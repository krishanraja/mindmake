import { describe, expect, it } from "vitest";
import { buildPrivateBriefHtml } from "@/components/mindmake/privateBriefHtml";
import {
  CALL_RECORD_FOOT,
  CALL_RECORD_HEADING,
  CALL_RECORD_SECTIONS,
  ILLUSTRATIVE_LABEL,
  buildCallRecordHtml,
  sectionLabel,
} from "@/data/callRecordSample";
import { getUseCase, useCases } from "@/data/useCases";

/**
 * The Talk page's "See what a call record looks like".
 *
 * The canon asks for real records and clearly labelled illustrative examples,
 * and an attack on the plan named the failure exactly: a thin client story
 * dressed up as a call record. So the one rule here is that every section
 * either is a use case's field, word for word, or says it is illustrative.
 */

const text = (body: string | readonly string[]) => (typeof body === "string" ? [body] : [...body]);

/* The words that carry a story's call: five letters or more, with the plain
   connecting words left out. Two of them shared with one published story is
   enough to make a reader take the illustration for that client's record. */
const COMMON = new Set([
  "about", "after", "again", "being", "before", "their", "there", "these", "those", "through", "which", "while",
  "where", "would", "could", "should", "every", "other", "people", "person", "leader", "record", "written",
  "looked", "nobody", "remember", "cannot", "named", "brought", "first", "theirs", "itself", "until",
]);
const keyWords = (line: string) =>
  new Set((line.toLowerCase().match(/[a-z]+/g) ?? []).filter((word) => word.length >= 5 && !COMMON.has(word)));

describe("the call record sample", () => {
  it("traces every section to a use case's field, or labels it illustrative", () => {
    for (const section of CALL_RECORD_SECTIONS) {
      if (section.source.kind === "record") {
        expect(section.body, section.title).toBe(getUseCase(section.source.useCase)[section.source.field]);
      } else {
        expect(sectionLabel(section), section.title).toContain(ILLUSTRATIVE_LABEL);
      }
    }
  });

  it("makes a call no published story makes, so it cannot be read as a client's record", () => {
    const illustration = CALL_RECORD_SECTIONS.filter((section) => section.source.kind === "illustrative")
      .flatMap((section) => text(section.body));
    for (const story of useCases) {
      const told = keyWords([story.heading, story.startingPoint, story.whatWeDid, story.outcome].join(" "));
      for (const line of illustration) {
        const shared = [...keyWords(line)].filter((word) => told.has(word));
        expect(shared.length, `${story.id}: ${line} shares ${shared.join(", ")}`).toBeLessThan(2);
      }
    }
    /* The check can fail: C-15's own call, restated, trips it. */
    const c15 = getUseCase("C-15");
    const restated = keyWords("Build it ourselves, or partner? Partner now, and look at building again once the data is stronger.");
    const told = keyWords([c15.heading, c15.whatWeDid].join(" "));
    expect([...restated].filter((word) => told.has(word)).length).toBeGreaterThan(1);
  });

  it("is headed as an illustration, never as a client's record", () => {
    expect(CALL_RECORD_HEADING).toBe("Illustrative example, not a client");
    const html = buildCallRecordHtml();
    expect(html).toContain(`<h1>${CALL_RECORD_HEADING}</h1>`);
    expect(CALL_RECORD_FOOT.join(" ")).toMatch(/not a client's record/);
  });

  it("invents no figure: an illustrative section carries no number", () => {
    for (const section of CALL_RECORD_SECTIONS.filter((entry) => entry.source.kind === "illustrative")) {
      for (const line of text(section.body)) expect(line, section.title).not.toMatch(/\d/);
    }
  });

  it("is mostly illustration, with the record kept to what it published", () => {
    const record = CALL_RECORD_SECTIONS.filter((section) => section.source.kind === "record");
    expect(record.length).toBeLessThanOrEqual(1);
    expect(record.every((section) => section.title.includes("on the record"))).toBe(true);
  });

  it("prints every section, labelled, in the private brief's own document", () => {
    const html = buildCallRecordHtml();
    for (const section of CALL_RECORD_SECTIONS) {
      expect(html).toContain(sectionLabel(section));
      for (const line of text(section.body)) expect(html).toContain(line);
    }
    const style = (doc: string) => doc.slice(doc.indexOf("<style>"), doc.indexOf("</style>"));
    const brief = buildPrivateBriefHtml({
      company: "Example", domain: "example.com", pressure: "Make room for important decisions", capacityValue: "c",
      known: "k", evidence: [], carry: "a", human: "h", proof: "p",
    });
    expect(style(html)).toBe(style(brief));
  });

  it("runs nothing and fetches nothing", () => {
    const html = buildCallRecordHtml();
    expect(html).not.toMatch(/<script|<link|<img|https?:\/\//i);
    expect(html).not.toContain("—");
  });
});
