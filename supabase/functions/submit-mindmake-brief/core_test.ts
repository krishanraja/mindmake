import {
  BriefValidationError,
  CONSENT_WORDING_VERSION,
  confirmedBriefResponse,
  createStoredBrief,
  isLineLink,
  LINE_OFFER_LABEL,
  LINE_OFFER_NOTE,
  deliveryIdempotencyKey,
  isMindmakeBriefResponseV2,
  parseMindmakeBriefRequest,
  renderOperatorEmail,
  confirmLinkUrl,
  renderVerificationEmail,
  renderVisitorEmail,
  safeAttachmentName,
  verificationRequiredResponse,
  type MindmakeBriefRequestActionV2,
} from "./core.ts";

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

const assert = (condition: unknown, message: string) => {
  if (!condition) throw new Error(message);
};

const assertThrowsValidation = (fn: () => unknown) => {
  let caught: unknown;
  try {
    fn();
  } catch (error) {
    caught = error;
  }
  assert(caught instanceof BriefValidationError, "Expected BriefValidationError");
};

const parsedRequest = (): MindmakeBriefRequestActionV2 => {
  const parsed = parseMindmakeBriefRequest(validRequest());
  assert(parsed.action === "request", "Expected request action");
  return parsed as MindmakeBriefRequestActionV2;
};

Deno.test("accepts and normalises the exact V2 choice request", () => {
  const parsed = parseMindmakeBriefRequest({
    ...validRequest(),
    contact: { email: "  LEADER@EXAMPLE.COM " },
    company: { domain: " EXAMPLE.COM " },
  });
  assert(parsed.action === "request", "Expected request action");
  if (parsed.action !== "request") return;
  assert(parsed.contact.email === "leader@example.com", "Email should be normalised");
  assert(parsed.company.domain === "example.com", "Domain should be normalised");
  assert(parsed.consent.publicationRequested === false, "False interest must stay false");
});

Deno.test("accepts only the exact six-digit confirmation action", () => {
  const parsed = parseMindmakeBriefRequest({
    ...validConfirm(),
    contact: { email: " LEADER@EXAMPLE.COM " },
  });
  assert(parsed.action === "confirm", "Expected confirm action");
  if (parsed.action !== "confirm") return;
  assert(parsed.contact.email === "leader@example.com", "Email should be normalised");
  assert(parsed.code === "123456", "Code should be retained");

  assertThrowsValidation(() => parseMindmakeBriefRequest({ ...validConfirm(), code: "12345" }));
  assertThrowsValidation(() => parseMindmakeBriefRequest({ ...validConfirm(), code: "123456 " }));
  assertThrowsValidation(() => parseMindmakeBriefRequest({
    ...validConfirm(),
    company: { domain: "example.com" },
  }));
});

Deno.test("rejects browser narrative, unknown IDs, route mismatches and honeypot values", () => {
  assertThrowsValidation(() => parseMindmakeBriefRequest({
    ...validRequest(),
    company: { domain: "example.com", name: "Injected company" },
  }));
  assertThrowsValidation(() => parseMindmakeBriefRequest({
    ...validRequest(),
    recommendation: { aiCarries: "Trust the browser" },
  }));
  assertThrowsValidation(() => parseMindmakeBriefRequest({
    ...validRequest(),
    choices: { ...validRequest().choices, pressureId: "anything-i-want" },
  }));
  assertThrowsValidation(() => parseMindmakeBriefRequest({
    ...validRequest(),
    choices: {
      ...validRequest().choices,
      pressureId: "important-context-lives-in-my-head",
      entryRoute: "gtm",
    },
  }));
  assertThrowsValidation(() => parseMindmakeBriefRequest({ ...validRequest(), website: "bot" }));
  assertThrowsValidation(() => parseMindmakeBriefRequest({ ...validRequest(), website: " " }));
});

Deno.test("records a growth placement only in the engine's exact shape", () => {
  const parsed = parseMindmakeBriefRequest({
    ...validRequest(),
    placement: { source: "growth-guest-seat", medium: "referral" },
  });
  assert(parsed.action === "request", "Expected request action");
  if (parsed.action !== "request") return;
  assert(parsed.placement?.source === "growth-guest-seat", "Placement source should be kept");
  assert(parsed.placement?.medium === "referral", "Placement medium should be kept");
  const plain = parseMindmakeBriefRequest(validRequest());
  assert(!("placement" in plain), "No placement should be invented");
  for (const placement of [
    { source: "growth-podcast", medium: "email" },
    { source: "newsletter", medium: "referral" },
    { source: "growth-Podcast", medium: "referral" },
    { source: `growth-${"a".repeat(34)}`, medium: "referral" },
    { source: "growth-podcast", medium: "referral", campaign: "x" },
  ]) {
    assertThrowsValidation(() => parseMindmakeBriefRequest({ ...validRequest(), placement }));
  }
});

Deno.test("reconstructs all recommendation text from the allowlisted IDs", () => {
  const stored = createStoredBrief(parsedRequest(), research());
  assert(stored.choices.pressure === "Our product is moving faster than our message", "Pressure should be server-owned");
  assert(stored.choices.returnedTimeChoice === "Grow this business", "Returned-time label should be server-owned");
  assert(
    stored.choices.returnedTimeValue === "Protect that time for product, buyers and the few decisions that can change growth.",
    "Returned-time value should be server-owned",
  );
  assert(
    stored.recommendation.aiCarries === "Bring product changes, buyer language and live objections into the same view.",
    "AI work should be server-owned",
  );
  assert(
    stored.recommendation.humanKeeps === "Choose the promise you can stand behind and the proof that earns it.",
    "Human judgement should be server-owned",
  );
  assert(
    stored.recommendation.proofForThirtyDays === "Rebuild one offer and put it in front of real buyers before the work ends.",
    "Proof should be server-owned",
  );
});

Deno.test("verification email carries a confirm link, not a code", () => {
  const link = confirmLinkUrl("https://mindmake.co", "f7f8ce98-76a3-49a4-bf73-f96735d60589", "leader@example.com", "123456");
  const email = renderVerificationEmail(link);
  assert(email.subject === "Confirm and get your Mindmake brief", "Subject must be fixed");
  assert(email.html.includes(">Confirm</a>"), "HTML should carry the Confirm button");
  assert(email.text.includes(link), "Text should carry the link");
  assert(email.text.includes("lasts 24 hours"), "Expiry copy must match storage");
  assertThrowsValidation(() => renderVerificationEmail("https://mindmake.co/other#c=123456"));
});

Deno.test("stored-brief templates escape research and set the publication boundary", () => {
  const stored = createStoredBrief(parsedRequest(), research());
  const visitor = renderVisitorEmail(stored);
  const operator = renderOperatorEmail(stored);

  assert(!visitor.html.includes("<useful>"), "Visitor HTML must escape research");
  assert(visitor.html.includes("&lt;useful&gt;"), "Escaped research should remain readable");
  assert(!operator.html.includes("<useful>"), "Operator HTML must escape research");
  assert(!visitor.html.toLowerCase().includes("calendly"), "Visitor email must not contain Calendly");
  assert(!operator.html.toLowerCase().includes("calendly"), "Operator email must not contain Calendly");
  assert(!visitor.attachmentHtml.includes("fonts.googleapis.com"), "Attachment must not load external fonts");
  assert(!visitor.attachmentHtml.includes("@import"), "Attachment must not import styles");
  assert(visitor.text.includes("We will send one follow-up fourteen days from now."), "Visitor boundary must disclose the day-14 follow-up");
  assert(!visitor.text.includes("No sales emails will follow automatically."), "Visitor boundary must not deny the approved follow-up");
  assert(!visitor.text.includes("Krish has the same brief"), "Visitor email must not claim operator delivery");
  assert(visitor.text.includes("It is not advice."), "Visitor email must carry the illustrative honesty line");
  assert(operator.text.includes("Never import this address directly."), "Operator import boundary must be clear");
});

Deno.test("positive publication choice remains unverified interest", () => {
  const request = parsedRequest();
  const stored = createStoredBrief({
    ...request,
    consent: { ...request.consent, publicationRequested: true },
  }, research());
  const operator = renderOperatorEmail(stored);
  assert(operator.text.includes("Unverified interest only."), "Interest must be labelled unverified");
  assert(operator.text.includes("Never import this address directly."), "Direct import must be forbidden");
});

Deno.test("delivery idempotency keys are stable and independent for all messages", async () => {
  const verificationA = await deliveryIdempotencyKey("verification", requestId);
  const verificationB = await deliveryIdempotencyKey("verification", requestId);
  const visitor = await deliveryIdempotencyKey("visitor", requestId);
  const operator = await deliveryIdempotencyKey("operator", requestId);

  assert(verificationA === verificationB, "Verification key must be stable");
  assert(new Set([verificationA, visitor, operator]).size === 3, "Each message needs an independent key");
  assert([verificationA, visitor, operator].every((key) => key.length <= 256), "Keys must fit Resend's limit");
  assert([verificationA, visitor, operator].every((key) => /^[\x21-\x7e]+$/.test(key)), "Keys must be header-safe");
});

Deno.test("V2 response builders make only conservative claims", () => {
  const pending = verificationRequiredResponse(requestId);
  const confirmed = confirmedBriefResponse({
    id: "lead-id",
    visitor_delivery: "sending",
    operator_delivery: "queued",
    publication_requested: true,
  });

  assert(isMindmakeBriefResponseV2(pending), "Verification response should pass the guard");
  assert(isMindmakeBriefResponseV2(confirmed), "Confirmed response should pass the guard");
  assert(confirmed.visitorDelivery === "failed", "Sending is not a queued delivery claim");
  assert(confirmed.operatorDelivery === "queued", "Queued delivery may be claimed");
  assert(confirmed.publicationInterestRecorded, "Only publication interest is recorded");
  assert(!isMindmakeBriefResponseV2({ ...pending, surprise: true }), "Unknown response fields must fail");
  assert(safeAttachmentName("Example.COM") === "mindmake-example.com-private-brief.html", "Attachment name should be safe");
});

Deno.test("a confirmed brief carries the private line only as our own link, on the page and in the email", () => {
  const row = { id: "lead-id", visitor_delivery: "queued" as const, operator_delivery: "queued" as const, publication_requested: false };
  const link = "https://mindmake.co/line#abc.1798761600.def";
  const withLine = confirmedBriefResponse(row, link);
  assert(withLine.lineLink === link, "The link is handed back");
  assert(isMindmakeBriefResponseV2(withLine), "A response with the link passes the guard");
  for (const other of [null, "", "https://mindmake.co/line#", "https://example.com/line#abc", "http://mindmake.co/line#abc", "javascript:alert(1)"]) {
    assert(!isLineLink(other), `Not a line link: ${other}`);
    assert(!("lineLink" in confirmedBriefResponse(row, other)), "Anything else is left out");
  }
  assert(!isMindmakeBriefResponseV2({ ...withLine, lineLink: "https://example.com/line#abc" }), "A foreign link fails the guard");

  const stored = createStoredBrief(parsedRequest(), research());
  const plain = renderVisitorEmail(stored);
  assert(!plain.html.includes(LINE_OFFER_LABEL) && !plain.text.includes(LINE_OFFER_LABEL), "No link, no offer");
  const offered = renderVisitorEmail(stored, null, link);
  assert(offered.html.includes(`href="${link}"`) && offered.html.includes(LINE_OFFER_LABEL) && offered.html.includes(LINE_OFFER_NOTE), "The email offers the line");
  assert(offered.text.includes(link) && offered.text.includes(LINE_OFFER_LABEL), "So does its plain text");
  assert(!offered.attachmentHtml.includes(link), "The link is never in the document they keep");
  const foreign = renderVisitorEmail(stored, null, "https://example.com/line#abc");
  assert(!foreign.html.includes("example.com/line"), "A foreign link is never rendered");
});
