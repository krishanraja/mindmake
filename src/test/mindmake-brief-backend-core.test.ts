import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { scrubVoice } from "../../supabase/functions/_shared/enrich/llm";
import {
  signTailoredChoice,
  verifyTailoredChoice,
} from "../../supabase/functions/_shared/lead/choiceSignature";
import {
  BriefValidationError,
  CONSENT_WORDING_VERSION,
  confirmedBriefResponse,
  createStoredBrief,
  deliveryIdempotencyKey,
  isMindmakeBriefResponseV2,
  parseMindmakeBriefRequest,
  payloadHash,
  renderOperatorEmail,
  CONFIRM_LINK_HOURS,
  confirmLinkUrl,
  renderVerificationEmail,
  renderVisitorEmail,
  safeAttachmentName,
  talkRefOf,
  verificationRequiredResponse,
  type MindmakeBriefRequestActionV2,
} from "../../supabase/functions/submit-mindmake-brief/core";

const requestId = "f7f8ce98-76a3-49a4-bf73-f96735d60589";

const validRequest = () => ({
  version: 2,
  action: "request",
  requestId,
  contact: { email: "leader@example.com" },
  company: { domain: "example.com" },
  choices: {
    pressureId: "product-moving-faster-than-message",
    returnedTimeId: "grow-this-business",
    entryRoute: "gtm",
  },
  consent: {
    publicationRequested: false,
    wordingVersion: CONSENT_WORDING_VERSION,
  },
  website: "",
});

const validConfirm = () => ({
  version: 2,
  action: "confirm",
  requestId,
  contact: { email: "leader@example.com" },
  code: "123456",
});

const research = () => ({
  name: "Example & Co",
  read: "A company that makes <useful> products.",
  evidence: ["A visible product", "A recent signal"],
  readSource: "live" as const,
});

const parsedRequest = (): MindmakeBriefRequestActionV2 => {
  const parsed = parseMindmakeBriefRequest(validRequest());
  if (parsed.action !== "request") throw new Error("Expected request action");
  return parsed;
};

describe("Mindmake brief V2 backend core", () => {
  it("preserves ordinary prose while normalising dashes and spelling", () => {
    expect(scrubVoice("You're the BBC, the world's public service broadcaster.")).toBe(
      "You're the BBC, the world's public service broadcaster.",
    );
    expect(scrubVoice("One choice \u2014 one clear next step.")).toBe(
      "One choice, one clear next step.",
    );
    expect(scrubVoice("Evidence \u2013 then judgement.")).toBe(
      "Evidence, then judgement.",
    );
    expect(scrubVoice("Sound judgment builds trust. Judgments compound.")).toBe(
      "Sound judgement builds trust. Judgements compound.",
    );
  });

  it("accepts and normalises only the exact choice request", () => {
    const request = validRequest();
    const parsed = parseMindmakeBriefRequest({
      ...request,
      contact: { email: "  LEADER@EXAMPLE.COM " },
      company: { domain: " EXAMPLE.COM " },
    });

    expect(parsed.action).toBe("request");
    expect(parsed.contact.email).toBe("leader@example.com");
    if (parsed.action !== "request") return;
    expect(parsed.company.domain).toBe("example.com");
    expect(parsed.consent.publicationRequested).toBe(false);
    expect(parsed).not.toHaveProperty("recommendation");
  });

  it("accepts only the exact six-digit confirmation action", () => {
    const parsed = parseMindmakeBriefRequest({
      ...validConfirm(),
      contact: { email: " LEADER@EXAMPLE.COM " },
    });
    expect(parsed).toEqual({
      ...validConfirm(),
      contact: { email: "leader@example.com" },
    });
    expect(() => parseMindmakeBriefRequest({ ...validConfirm(), code: "12345" })).toThrow(BriefValidationError);
    expect(() => parseMindmakeBriefRequest({ ...validConfirm(), code: "123456 " })).toThrow(BriefValidationError);
    expect(() => parseMindmakeBriefRequest({
      ...validConfirm(),
      company: { domain: "example.com" },
    })).toThrow(BriefValidationError);
  });

  it("rejects arbitrary narrative, unknown IDs, route mismatches and honeypot values", () => {
    expect(() => parseMindmakeBriefRequest({
      ...validRequest(),
      company: { domain: "example.com", name: "Injected company" },
    })).toThrow(BriefValidationError);
    expect(() => parseMindmakeBriefRequest({
      ...validRequest(),
      recommendation: { aiCarries: "Trust the browser" },
    })).toThrow(BriefValidationError);
    expect(() => parseMindmakeBriefRequest({
      ...validRequest(),
      choices: { ...validRequest().choices, pressureId: "anything-i-want" },
    })).toThrow(BriefValidationError);
    expect(() => parseMindmakeBriefRequest({
      ...validRequest(),
      choices: {
        ...validRequest().choices,
        pressureId: "important-context-lives-in-my-head",
        entryRoute: "gtm",
      },
    })).toThrow(BriefValidationError);
    expect(() => parseMindmakeBriefRequest({ ...validRequest(), website: "bot" })).toThrow(BriefValidationError);
    expect(() => parseMindmakeBriefRequest({ ...validRequest(), website: " " })).toThrow(BriefValidationError);
  });

  it("records a growth placement only in the engine's exact shape, and rejects anything else", () => {
    const plain = parseMindmakeBriefRequest(validRequest());
    expect(plain.action === "request" && "placement" in plain).toBe(false);

    for (const source of ["growth-podcast", "growth-guest-seat", `growth-${"a".repeat(33)}`]) {
      const parsed = parseMindmakeBriefRequest({ ...validRequest(), placement: { source, medium: "referral" } });
      expect(parsed.action === "request" ? parsed.placement : null).toEqual({ source, medium: "referral" });
    }

    for (const placement of [
      { source: "growth-podcast", medium: "email" },
      { source: "growth-podcast" },
      { source: "growth-podcast", medium: "referral", campaign: "x" },
      { source: "newsletter", medium: "referral" },
      { source: "growth-", medium: "referral" },
      { source: "growth-Podcast", medium: "referral" },
      { source: "growth-pod_cast", medium: "referral" },
      { source: " growth-podcast", medium: "referral" },
      { source: "growth-ada@example.com", medium: "referral" },
      { source: `growth-${"a".repeat(34)}`, medium: "referral" },
      { source: 7, medium: "referral" },
      "growth-podcast",
      null,
    ]) {
      expect(() => parseMindmakeBriefRequest({ ...validRequest(), placement }), JSON.stringify(placement))
        .toThrow(BriefValidationError);
    }
    expect(() => parseMindmakeBriefRequest({ ...validConfirm(), placement: { source: "growth-podcast", medium: "referral" } }))
      .toThrow(BriefValidationError);
  });

  it("rebuilds visitor-facing recommendations from authoritative IDs", () => {
    const stored = createStoredBrief(parsedRequest(), research());
    expect(stored.choices).toMatchObject({
      pressure: "Our product is moving faster than our message",
      returnedTimeChoice: "Grow this business",
      returnedTimeValue: "Protect that time for product, buyers and the few decisions that can change growth.",
    });
    expect(stored.recommendation).toEqual({
      aiCarries: "Bring product changes, buyer language and live objections into the same view.",
      humanKeeps: "Choose the promise you can stand behind and the proof that earns it.",
      proofForThirtyDays: "Rebuild one offer and put it in front of real buyers before the work ends.",
    });
  });

  it("renders a fixed verification message with only the server code changing", () => {
    const link = confirmLinkUrl("https://mindmake.co/anything", requestId, "leader@example.com", "123456");
    expect(link).toBe(`https://mindmake.co/confirm#r=${requestId}&e=leader%40example.com&c=123456`);
    const tailoredLink = confirmLinkUrl("https://mindmake.co", requestId, "leader@example.com", "123456", { id: "a".repeat(64), label: "Fees & time" });
    expect(tailoredLink).toContain(`&ti=${"a".repeat(64)}&tl=Fees%20%26%20time`);
    expect(() => confirmLinkUrl("https://mindmake.co", requestId, "leader@example.com", "12 456")).toThrow(BriefValidationError);
    expect(() => confirmLinkUrl("https://mindmake.co", "not a request", "leader@example.com", "123456")).toThrow(BriefValidationError);
    const verification = renderVerificationEmail(link);
    expect(verification.subject).toBe("Confirm and get your Mindmake brief");
    expect(verification.html).toContain('href="https://mindmake.co/confirm#r=');
    expect(verification.html).toContain(">Confirm</a>");
    expect(verification.text).toContain(link);
    expect(verification.text).toContain(`lasts ${CONFIRM_LINK_HOURS} hours`);
    expect(CONFIRM_LINK_HOURS).toBe(24);
    /* No code to type, and nothing about the company in the message. */
    expect(verification.text).not.toMatch(/^\d{6}$/m);
    expect(verification.html).not.toContain("example.com<");
    expect(() => renderVerificationEmail("https://mindmake.co/other#c=123456")).toThrow(BriefValidationError);
    expect(() => renderVerificationEmail("http://evil.example/confirm#c=123456")).toThrow(BriefValidationError);
    expect(() => renderVerificationEmail("https://mindmake.co/confirm#c=12345")).toThrow(BriefValidationError);
    /* The database gives a link the same 24 hours the email promises. */
    const migration = readFileSync(resolve(process.cwd(), "supabase/migrations/20261217120000_mindmake_brief_confirm_link.sql"), "utf8");
    expect(migration.match(/interval '24 hours'/g)).toHaveLength(2);
    expect(migration).not.toMatch(/v_now \+ interval '10 minutes'/);
  });

  it("renders escaped stored briefs without external attachment dependencies", () => {
    const stored = createStoredBrief(parsedRequest(), research());
    const visitor = renderVisitorEmail(stored);
    const operator = renderOperatorEmail(stored);

    expect(visitor.html).not.toContain("<useful>");
    expect(visitor.html).toContain("&lt;useful&gt;");
    expect(operator.html).not.toContain("<useful>");
    expect(visitor.html.toLowerCase()).not.toContain("calendly");
    expect(operator.html.toLowerCase()).not.toContain("calendly");
    expect(visitor.attachmentHtml).not.toContain("fonts.googleapis.com");
    expect(visitor.attachmentHtml).not.toContain("@import");
    expect(visitor.text).toContain("We will send one follow-up fourteen days from now.");
    expect(visitor.text).not.toContain("Krish has the same brief");
    expect(visitor.text).toContain("It is not advice.");
    expect(operator.text).toContain("Never import this address directly.");
    expect(operator.text).not.toContain("read through the lens");
  });

  it("discloses the single day-14 follow-up consistently in visitor text and HTML", () => {
    const visitor = renderVisitorEmail(createStoredBrief(parsedRequest(), research()));
    const disclosure = "We will send one follow-up fourteen days from now. There is no ongoing email sequence. If you hear from Krish separately, it will be because he has a useful next move, a strong fit or something worth questioning.";

    for (const body of [visitor.text, visitor.html]) {
      expect(body).toContain(disclosure);
      expect(body).not.toContain("No sales emails will follow automatically");
    }
    expect(visitor.subject).toBe("Your Mindmake brief for Example & Co");
  });

  it("keeps a positive publication choice as unverified interest", () => {
    const request = parsedRequest();
    const stored = createStoredBrief({
      ...request,
      consent: { ...request.consent, publicationRequested: true },
    }, research());
    const operator = renderOperatorEmail(stored);
    expect(operator.text).toContain("Unverified interest only.");
    expect(operator.text).toContain("Never import this address directly.");
  });

  it("uses stable, independent and header-safe idempotency keys", async () => {
    const verificationA = await deliveryIdempotencyKey("verification", requestId);
    const verificationB = await deliveryIdempotencyKey("verification", requestId);
    const visitor = await deliveryIdempotencyKey("visitor", requestId);
    const operator = await deliveryIdempotencyKey("operator", requestId);

    expect(verificationA).toBe(verificationB);
    expect(new Set([verificationA, visitor, operator])).toHaveLength(3);
    for (const key of [verificationA, visitor, operator]) {
      expect(key.length).toBeLessThanOrEqual(256);
      expect(key).toMatch(/^[\x21-\x7e]+$/);
    }
  });

  it("returns conservative V2 responses and safe attachment names", () => {
    const pending = verificationRequiredResponse(requestId);
    const confirmed = confirmedBriefResponse({
      id: "lead-id",
      visitor_delivery: "sending",
      operator_delivery: "queued",
      publication_requested: true,
    });

    expect(isMindmakeBriefResponseV2(pending)).toBe(true);
    expect(isMindmakeBriefResponseV2(confirmed)).toBe(true);
    expect(confirmed).toMatchObject({
      visitorDelivery: "failed",
      operatorDelivery: "queued",
      publicationInterestRecorded: true,
    });
    expect(isMindmakeBriefResponseV2({ ...pending, surprise: true })).toBe(false);
    expect(safeAttachmentName("Example.COM")).toBe("mindmake-example.com-private-brief.html");
  });

  it("carries a tailored pressure only with a valid server signature", async () => {
    const secret = "test-secret";
    const label = "AI search may weaken the traffic that feeds our current model";
    const id = await signTailoredChoice(secret, "example.com", "product-moving-faster-than-message", label);

    expect(await verifyTailoredChoice(secret, "example.com", "product-moving-faster-than-message", label, id)).toBe(true);
    expect(await verifyTailoredChoice(secret, "another.com", "product-moving-faster-than-message", label, id)).toBe(false);
    expect(await verifyTailoredChoice(secret, "example.com", "price-still-reflects-old-work", label, id)).toBe(false);
    expect(await verifyTailoredChoice(secret, "example.com", "product-moving-faster-than-message", label + "!", id)).toBe(false);

    const withTailored = {
      ...validRequest(),
      choices: { ...validRequest().choices, tailored: { id, label } },
    };
    const parsed = parseMindmakeBriefRequest(withTailored);
    if (parsed.action !== "request") throw new Error("expected request action");
    expect(parsed.choices.tailored).toEqual({ id, label });

    expect(() => parseMindmakeBriefRequest({
      ...validRequest(),
      choices: { ...validRequest().choices, tailored: { id: "short", label } },
    })).toThrow(BriefValidationError);
    expect(() => parseMindmakeBriefRequest({
      ...validRequest(),
      choices: { ...validRequest().choices, tailored: { id, label: "too short" } },
    })).toThrow(BriefValidationError);

    const confirmWithTailored = parseMindmakeBriefRequest({
      ...validConfirm(),
      tailored: { id, label },
    });
    if (confirmWithTailored.action !== "confirm") throw new Error("expected confirm action");
    expect(confirmWithTailored.tailored).toEqual({ id, label });

    const brief = createStoredBrief(parsed, {
      name: "Example",
      read: "A short read.",
      evidence: [],
      readSource: "fallback",
    }, label);
    expect(brief.choices.pressure).toBe(label);
    expect(brief.recommendation.aiCarries.length).toBeGreaterThan(0);
    const visitor = renderVisitorEmail(brief);
    expect(visitor.subject).toContain("Example");
    expect(visitor.attachmentHtml).toContain(label);
    expect(visitor.attachmentHtml).toContain("It is not advice.");

    const operator = renderOperatorEmail(brief);
    expect(operator.text).toContain(
      "A tailored choice, read through the lens: Our product is moving faster than our message.",
    );
  });

  it('preserves signed choices across the documented business alias only', async () => {
    const label = 'Important context still lives in my head';
    const lens = 'important-context-lives-in-my-head';
    const id = await signTailoredChoice('test-secret', 'mindmake.co', lens, label);
    expect(await verifyTailoredChoice('test-secret', 'themindmaker.ai', lens, label, id)).toBe(true);
    expect(await verifyTailoredChoice('test-secret', 'other.example', lens, label, id)).toBe(false);
  });
});

/* M4: the leader and the door reach the server, the digest names the leader,
   and the talk ref a payment link carries is derived from the request id. */
describe("the leader, the door and the talk ref", () => {
  const withLeader = (extra: Record<string, unknown> = {}) => ({
    ...validRequest(),
    choices: { ...validRequest().choices, entryRoute: "home", pressureId: "real-problem-still-unclear" },
    leader: { firstName: " Ana ", lastName: "Rossi", division: "product" },
    arrival: { from: "ask", ref: "ask_x1y2" },
    ...extra,
  });

  it("keeps the leader and the door in their exact shapes", () => {
    const parsed = parseMindmakeBriefRequest(withLeader());
    if (parsed.action !== "request") throw new Error("Expected request action");
    expect(parsed.leader).toEqual({ firstName: "Ana", lastName: "Rossi", division: "product" });
    expect(parsed.arrival).toEqual({ from: "ask", ref: "ask_x1y2" });
    const plain = parseMindmakeBriefRequest(validRequest());
    expect("leader" in plain).toBe(false);
    expect("arrival" in plain).toBe(false);
    const door = parseMindmakeBriefRequest(withLeader({ arrival: { from: "ctrl" } }));
    if (door.action !== "request") throw new Error("Expected request action");
    expect(door.arrival).toEqual({ from: "ctrl" });
  });

  it("refuses a leader or a door outside the allowlists", () => {
    for (const leader of [
      { firstName: "Ana", lastName: "Rossi" },
      { firstName: "Ana", lastName: "Rossi", division: "astrology" },
      { firstName: "", lastName: "Rossi", division: "product" },
      { firstName: "<b>Ana</b>", lastName: "Rossi", division: "product" },
      { firstName: "A".repeat(81), lastName: "Rossi", division: "product" },
      { firstName: "Ana", lastName: "Rossi", division: "product", email: "x@example.com" },
    ]) {
      expect(() => parseMindmakeBriefRequest(withLeader({ leader }))).toThrow(BriefValidationError);
    }
    for (const arrival of [
      { from: "linkedin" },
      { from: "ask", ref: "a b" },
      { from: "ask", ref: "ana@example.com" },
      { from: "ask", ref: "abc" },
      { from: "ctrl", ref: "ok_ref_1", name: "Ana" },
    ]) {
      expect(() => parseMindmakeBriefRequest(withLeader({ arrival }))).toThrow(BriefValidationError);
    }
  });

  it("derives the talk ref the migration derives, from the request id only", async () => {
    // The same vector supabase/tests/lead_inbound.sql checks against private.mindmake_talk_ref.
    expect(await talkRefOf("f7f8ce98-76a3-49a4-bf73-f96735d60589")).toBe("tr_a8e9970d921bcd19a1be");
    expect(await talkRefOf("0b6f3c2e-6a8d-4c1e-9f2a-1d2e3f4a5b6c")).toBe("tr_351e7711e7881e6ab4b6");
  });

  it("names the leader in the digest and says what a payment link carries", () => {
    const parsed = parseMindmakeBriefRequest(withLeader());
    if (parsed.action !== "request") throw new Error("Expected request action");
    const operator = renderOperatorEmail(createStoredBrief(parsed, research()), "tr_a8e9970d921bcd19a1be");
    expect(operator.subject).toBe("Mindmake brief: Ana Rossi, Product at Example & Co | The real problem is still unclear");
    for (const body of [operator.text, operator.html]) {
      expect(body).toContain("Ana Rossi, Product at Example");
      expect(body).toContain("Your personal ask. Ref ask_x1y2.");
      expect(body).toContain("talk_ref tr_a8e9970d921bcd19a1be and ask_ref ask_x1y2");
    }
  });

  it("keeps the old digest for a brief with no leader, and drops the retired go-to-market route", () => {
    const operator = renderOperatorEmail(createStoredBrief(parsedRequest(), research()));
    expect(operator.subject).toBe("Mindmake brief: Example & Co | Our product is moving faster than our message");
    expect(operator.text).not.toContain("Build Your AI GTM");
    expect(operator.html).not.toContain("Build Your AI GTM");
    expect(operator.text).toContain("They came from an older Mindmake page.");
    expect(operator.text).toContain("Arrived from: The brief on mindmake.co.");
    expect(operator.text).not.toContain("IF THEY PAY");
  });
});

it("keeps first-write attribution separate from retry identity for new drafts only", async () => {
  const legacy = parsedRequest();
  const current = { ...legacy, requestId: `mindmake-retry-${legacy.requestId}` };
  const placement = { source: "growth-podcast", medium: "referral" as const };
  const hash = await payloadHash(current);
  expect(await payloadHash({ ...current, placement, arrival: { from: "mm" } })).toBe(hash);
  expect(await payloadHash({ ...legacy, placement })).not.toBe(await payloadHash(legacy));
  expect(await payloadHash({ ...current, contact: { email: "other@example.com" } })).not.toBe(hash);
  expect(await payloadHash({ ...current, choices: { ...current.choices, entryRoute: "brain" } })).not.toBe(hash);
});
