import { describe, expect, it } from "vitest";
import {
  BriefValidationError,
  CONSENT_WORDING_VERSION,
  createStoredBrief,
  deepBriefFromStore,
  figureText,
  parseMindmakeBriefRequest,
  payloadHash,
  renderOperatorEmail,
  renderProposalDocument,
  renderVisitorEmail,
  type MindmakeBriefRequestActionV2,
} from "../../supabase/functions/submit-mindmake-brief/core";

const READ_ID = "11111111-1111-4111-8111-111111111111";

const request = (extra: Record<string, unknown> = {}) => ({
  version: 2,
  action: "request",
  requestId: "f7f8ce98-76a3-49a4-bf73-f96735d60589",
  contact: { email: "dave.rosner@permutive.com" },
  company: { domain: "permutive.com" },
  choices: { pressureId: "need-room-for-important-decisions", returnedTimeId: "make-room-for-important-decisions", entryRoute: "brain" },
  consent: { publicationRequested: false, wordingVersion: CONSENT_WORDING_VERSION },
  website: "",
  ...extra,
});

const research = { name: "Permutive", read: "Puts publishers in control of their revenue.", evidence: [], readSource: "live" as const };

const storedRead = {
  version: 1,
  readId: READ_ID,
  person: { firstName: "Dave", title: "Chief Marketing Officer", titleShort: "CMO", since: "2026-02", career: ["Initiative", "Audigent", "Permutive"] },
  company: { name: "Permutive", domain: "permutive.com", quote: { text: "Puts publishers in control of their revenue.", source: "permutive.com" }, moves: [], tags: ["Publisher ad tech", "Outcomes", "Agentic buying"], sector: "adtech" },
  choices: [],
  sources: [{ label: "permutive.com", url: "https://permutive.com/" }, { label: "ExchangeWire", url: "https://www.exchangewire.com/blog/2026/07/23/x" }],
};
const storedBrief = {
  headline: "Dave, your call is one story for 2027.",
  figure: { from: ["Curation", "Halo", "Identity"], to: "One story" },
  caption: "Pick one and the other two become its evidence.",
  carries: "One live proof file built from Halo results.",
  keep: "The outcome Permutive becomes known for.",
  days: "One pitch, one publisher result, three buyers.",
  blind: "I can't see which story your best seller believes wins.",
  proofId: "C-15",
};

const parsed = (extra: Record<string, unknown> = {}): MindmakeBriefRequestActionV2 => {
  const value = parseMindmakeBriefRequest(request(extra));
  if (value.action !== "request") throw new Error("expected a request");
  return value;
};

describe("the brief request with a deep read", () => {
  it("accepts an optional readId and refuses a malformed one", async () => {
    expect(parsed({ readId: READ_ID.toUpperCase() }).readId).toBe(READ_ID);
    expect(parsed().readId).toBeUndefined();
    expect(() => parseMindmakeBriefRequest(request({ readId: "not-a-read" }))).toThrow(BriefValidationError);
    /* The id is part of the request, so a resend with a different id is a different request. */
    expect(await payloadHash(parsed({ readId: READ_ID }))).not.toBe(await payloadHash(parsed()));
  });
});

describe("the deep brief in the emails", () => {
  const deep = deepBriefFromStore(storedRead, storedBrief)!;

  it("validates the stored read and brief, and refuses anything out of shape", () => {
    expect(deep.headline).toBe(storedBrief.headline);
    expect(deep.person).toEqual({ title: "Chief Marketing Officer", since: "2026-02", career: ["Initiative", "Audigent", "Permutive"] });
    expect(deep.quote).toBe("Puts publishers in control of their revenue.");
    expect(deep.sources).toHaveLength(2);
    expect(deepBriefFromStore(storedRead, { ...storedBrief, caption: "" })).toBeNull();
    expect(deepBriefFromStore(storedRead, { ...storedBrief, carries: "<script>x</script>" })).toBeNull();
    expect(deepBriefFromStore(storedRead, null)).toBeNull();
    const unsafe = deepBriefFromStore({ ...storedRead, sources: [{ label: "x", url: "javascript:alert(1)" }] }, storedBrief)!;
    expect(unsafe.sources).toEqual([]);
    expect(figureText(deep.figure)).toBe("Curation, Halo and Identity, into one story.");
  });

  it("puts the deep brief in the visitor email, the document and the digest", () => {
    const brief = createStoredBrief(parsed({ readId: READ_ID }), research, undefined, deep);
    expect(brief.recommendation).toEqual({ aiCarries: storedBrief.carries, humanKeeps: storedBrief.keep, proofForThirtyDays: storedBrief.days });

    const visitor = renderVisitorEmail(brief);
    expect(visitor.text).toContain("Dave, your call is one story for 2027.");
    expect(visitor.text).toContain("Curation, Halo and Identity, into one story. Pick one and the other two become its evidence.");
    expect(visitor.text).toContain("I can't see which story your best seller believes wins.");
    expect(visitor.text).toContain("ExchangeWire: https://www.exchangewire.com/blog/2026/07/23/x");
    expect(visitor.html).toContain("Dave, your call is one story for 2027.");

    const document = renderProposalDocument(brief);
    expect(document).toContain("Dave, your call is one story for 2027.");
    expect(document).toContain("I can&#039;t see which story your best seller believes wins.");
    expect(document).toContain('href="https://permutive.com/"');

    const operator = renderOperatorEmail(brief);
    expect(operator.text).toContain("WHO THEY ARE");
    expect(operator.text).toContain("Chief Marketing Officer since February 2026");
    expect(operator.text).toContain("Career: Initiative > Audigent > Permutive");
    expect(operator.text).toContain('In their words: "Puts publishers in control of their revenue."');
    expect(operator.html).toContain("Who they are");

    for (const text of [visitor.text, visitor.html, document, operator.text, operator.html]) {
      expect(text).not.toMatch(/[\u2014]|\$\d|£\d/);
    }
  });

  it("leaves a brief without a deep read exactly as it was", () => {
    const plain = createStoredBrief(parsed(), research);
    const withNull = createStoredBrief(parsed(), research, undefined, null);
    expect(withNull).toEqual(plain);
    expect(plain.deep).toBeUndefined();
    expect(renderVisitorEmail(plain).text).not.toContain("SOURCES");
    expect(renderOperatorEmail(plain).text).not.toContain("WHO THEY ARE");
  });
});
