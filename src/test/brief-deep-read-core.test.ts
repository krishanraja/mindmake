import { describe, expect, it, vi } from "vitest";
import {
  BRIEF_MAX_CHARS,
  BRIEF_SYSTEM,
  FALLBACK_CHOICES,
  PROOF_IDS,
  READ_SYSTEM,
  acceptBrief,
  acceptChoice,
  briefPrompt,
  briefIssues,
  careerFrom,
  BRIEF_BUDGET_MS,
  READ_BUDGET_MS,
  READ_GATHER_MS,
  checkBrief,
  extractSiteQuote,
  fallbackBrief,
  firstNameFromEmail,
  greet,
  guardSector,
  guardTags,
  isBrokenList,
  isOldJobAdvert,
  isOutsideNews,
  mendBrief,
  isRoleMailbox,
  monthLabel,
  moveFrom,
  parseDeepReadRequest,
  personFrom,
  pickEvidence,
  proofFor,
  recentNews,
  runBrief,
  runRead,
  sameStory,
  signedChoices,
  sinceFrom,
  strangeNumbers,
  stripLeadingName,
  titleCase,
  titleShort,
  DeepReadInputError,
  DeepReadRefused,
  type BackgroundItem,
  type DeepRead,
  type DeepReadDeps,
  type NewsItem,
  type StoredRead,
} from "../../supabase/functions/brief-deep-read/core";
import { voiceIssues, wordCount } from "../../supabase/functions/_shared/voice/lint";
import { verifyTailoredChoice, TAILORED_LENSES, type TailoredLensId } from "../../supabase/functions/_shared/lead/choiceSignature";
import { DECISION_IDS } from "@/lib/offer";
import { BRIEF_MAX_CHARS as BROWSER_MAX_CHARS, DEEP_BRIEF_TIMEOUT_MS, isDeepBrief } from "@/components/mindmake/deepRead/deepRead";
import { deepBriefFromStore } from "../../supabase/functions/submit-mindmake-brief/core";

const SECRET = "s".repeat(40);
const READ_ID = "11111111-1111-4111-8111-111111111111";

describe("the deep read's requests", () => {
  it("parses the two actions exactly and refuses anything else", () => {
    expect(parseDeepReadRequest({ version: 1, action: "read", email: " Dave.Rosner@Permutive.com " }))
      .toEqual({ version: 1, action: "read", email: "dave.rosner@permutive.com" });
    expect(parseDeepReadRequest({ version: 1, action: "brief", readId: READ_ID, choiceId: "a".repeat(64) }))
      .toEqual({ version: 1, action: "brief", readId: READ_ID, choiceId: "a".repeat(64) });
    for (const bad of [
      null, [], { version: 2, action: "read", email: "a@b.co" }, { version: 1, action: "read", email: "nope" },
      { version: 1, action: "read", email: "a@b.co", name: "x" }, { version: 1, action: "brief", readId: "x", choiceId: "a".repeat(64) },
      { version: 1, action: "brief", readId: READ_ID, choiceId: "zz" }, { version: 1, action: "other" },
    ]) {
      expect(() => parseDeepReadRequest(bad)).toThrow(DeepReadInputError);
    }
  });

  it("reads a first name from first.last@ and none from a shared mailbox", () => {
    expect(firstNameFromEmail("dave.rosner@permutive.com")).toBe("Dave");
    expect(firstNameFromEmail("anya_divekar@peldonrose.com")).toBe("Anya");
    expect(firstNameFromEmail("hello@permutive.com")).toBeUndefined();
    expect(firstNameFromEmail("dr@permutive.com")).toBeUndefined();
    expect(isRoleMailbox("info@x.com")).toBe(true);
    expect(isRoleMailbox("dave.rosner@x.com")).toBe(false);
  });
});

describe("the person", () => {
  it("title-cases and shortens a job title", () => {
    expect(titleCase("chief marketing officer")).toBe("Chief Marketing Officer");
    expect(titleShort("chief marketing officer")).toBe("CMO");
    expect(titleShort("Chief Revenue Officer")).toBe("CRO");
    expect(titleShort("vice president of sales")).toBe("VP of Sales");
    expect(titleShort("executive vice president, marketing")).toBe("EVP, Marketing");
    expect(titleShort("head of growth")).toBe("Head of Growth");
  });

  it("keeps a start month or year and drops anything else", () => {
    expect(sinceFrom("2026-02-26")).toBe("2026-02");
    expect(sinceFrom("2026-02")).toBe("2026-02");
    expect(sinceFrom("2021")).toBe("2021");
    expect(sinceFrom("soon")).toBeUndefined();
    expect(sinceFrom(null)).toBeUndefined();
  });

  it("orders the career oldest first, the current employer last, each once, at most five", () => {
    const experience = [
      { company: { name: "audigent" }, start_date: "2021-08" },
      { company: { name: "permutive" }, start_date: "2026-02" },
      { company: { name: "initiative" }, start_date: "2008" },
      { company: { name: "zefr" }, start_date: "2015-03" },
      { company: { name: "collab inc" }, start_date: "2019-01" },
      { company: { name: "zefr" }, start_date: "2016-01" },
      { company: { name: "early co" }, start_date: "2001" },
    ];
    expect(careerFrom(experience, "Permutive")).toEqual(["Initiative", "Zefr", "Collab", "Audigent", "Permutive"]);
    expect(careerFrom(null, "Permutive")).toEqual(["Permutive"]);
  });

  it("trusts PDL only when it matched this employer, and falls back to the email", () => {
    const pdl = { first_name: "dave", last_name: "rosner", job_title: "chief marketing officer", job_start_date: "2026-02-26", job_company_website: "permutive.com", experience: [{ company: { name: "Audigent" }, start_date: "2021" }] };
    expect(personFrom("dave.rosner@permutive.com", pdl, "permutive.com", "Permutive")).toEqual({
      firstName: "Dave", initials: "DR", title: "Chief Marketing Officer", titleShort: "CMO", since: "2026-02", career: ["Audigent", "Permutive"],
    });
    const wrong = { ...pdl, job_company_website: "openly.com", job_company_name: "Openly" };
    expect(personFrom("dave.rosner@permutive.com", wrong, "permutive.com", "Permutive")).toEqual({ firstName: "Dave", initials: "DR" });
    expect(personFrom("hello@permutive.com", null, "permutive.com", "Permutive")).toBeNull();
  });
});

describe("the company in its own words", () => {
  const html = `<html><head>
    <meta name="description" content="Permutive puts publishers in control of their revenue by enabling them to reach and monetise 100% of their audience.">
    <meta property="og:description" content="Permutive puts publishers in control of their revenue.">
    </head><body><h1>The data collaboration platform &amp; more</h1></body></html>`;

  it("takes the shortest literal sentence of at most 90 characters, without the leading name", () => {
    expect(extractSiteQuote(html, "Permutive", "permutive.com")).toEqual({ text: "Puts publishers in control of their revenue.", source: "permutive.com" });
  });

  it("falls back to the brand tagline, and returns nothing rather than a paraphrase", () => {
    expect(extractSiteQuote(null, "Acme", "acme.com", "Acme makes rockets that land themselves.")).toEqual({ text: "Makes rockets that land themselves.", source: "acme.com" });
    expect(extractSiteQuote("<html><h1>Hi</h1></html>", "Acme", "acme.com")).toBeNull();
    expect(stripLeadingName("Acme's tools help teams.", "Acme")).toBe("Tools help teams.");
  });
});

describe("the category", () => {
  it("lets the company's own words beat a wrong provider industry (Permutive)", () => {
    const words = "Permutive is the predictive collaboration platform enabling walled garden outcomes on the open internet. Publishers can maximize media effectiveness.";
    expect(guardSector(words, "other")).toBe("adtech");
    expect(guardTags("adtech", ["Outcomes", "Agentic buying", "Extra"])).toEqual(["Publisher ad tech", "Outcomes", "Agentic buying"]);
  });

  it("uses the model's sector only when the words name none, and returns one to three short tags with no fillers", () => {
    expect(guardSector("We build accounting software.", "creative")).toBe("creative");
    expect(guardSector("We build accounting software.", "nonsense")).toBe("other");
    const tags = guardTags("other", ["a very long tag that is far too long", "leverage synergy"]);
    expect(tags.length).toBeGreaterThanOrEqual(1);
    expect(tags.length).toBeLessThanOrEqual(3);
    expect(tags.every((tag) => wordCount(tag) <= 3)).toBe(true);
    expect(tags).not.toContain("Growth");
  });

  it("calls a site that names several sectors 'other' unless it is adtech", () => {
    expect(guardSector("A creative leadership tool for sport and culture teams.", "creative")).toBe("other");
    expect(guardSector("Audience data for publishers and advertisers, built for creative teams.", "creative")).toBe("adtech");
  });

  it("drops a tag that names a sector the guard ruled out", () => {
    expect(guardTags("other", ["Mindmake", "Sport", "Creative leadership tool"])).not.toContain("Sport");
  });
});

describe("one story told twice", () => {
  it("keeps one outlet per story", () => {
    const now = new Date("2026-12-17T12:00:00Z");
    const items = [
      { text: "Reach partners with Permutive to power first-party audiences across 120 brands", url: "https://www.adweek.com/a", date: "2026-12-10" },
      { text: "Reach partners with Permutive to supercharge first-party audience targeting across 120 brands", url: "https://www.reachsolutions.co.uk/b", date: "2026-12-09" },
      { text: "Permutive and Adform partner on curated deals", url: "https://www.exchangewire.com/c", date: "2026-07-23" },
    ];
    expect(recentNews(items, now, "permutive.com").map((item) => item.url)).toEqual(["https://www.adweek.com/a", "https://www.exchangewire.com/c"]);
    expect(sameStory(items[0].text, items[2].text)).toBe(false);
  });

  it("sees one partnership behind two different headlines, and leaves the place to other news", () => {
    /* Mill Media's own read on 30 December 2026 showed this partnership twice. */
    const now = new Date("2026-12-30T12:00:00Z");
    const items = [
      { text: "Mill Media nets £100k from Postcode Lottery, giving 16-25s a free local news subscription", url: "https://www.journalism.co.uk/a", date: "2026-09-29" },
      { text: "Postcode Lottery backs local indie journalism with £100k Mill Media free subscriptions partnership", url: "https://www.prolificnorth.co.uk/b", date: "2026-09-29" },
      { text: "Mill Media receives £100,000 from Postcode Lottery to fund subscriptions for under-25s", url: "https://pressgazette.co.uk/e", date: "2026-09-29" },
      { text: "Mill Media opens a newsroom in Leeds", url: "https://pressgazette.co.uk/c", date: "2026-06-01" },
      { text: "Mill Media opens a studio in Cardiff", url: "https://pressgazette.co.uk/d", date: "2026-05-01" },
    ];
    expect(recentNews(items, now, "millmediaco.uk").map((item) => item.url)).toEqual(["https://www.journalism.co.uk/a", "https://pressgazette.co.uk/c", "https://pressgazette.co.uk/d"]);
    /* Two different announcements in one week both stay. */
    const week = [
      { text: "Mill Media names a new chair", url: "https://example.com/1", date: "2026-10-02" },
      { text: "Mill Media wins news provider of the year", url: "https://example.com/2", date: "2026-10-01" },
    ];
    expect(recentNews(week, now, "millmediaco.uk")).toHaveLength(2);
  });
});

describe("a job advert is not lasting news", () => {
  const now = new Date("2026-12-30T12:00:00Z");
  const advert = "Hiring: Head of Growth & Audience, Mill Media – Mill Media";
  it("drops one older than three months and keeps a fresh one", () => {
    expect(isOldJobAdvert(advert, "2026-03-24", now)).toBe(true);
    expect(isOldJobAdvert(advert, "2026-12-01", now)).toBe(false);
    expect(isOldJobAdvert("We’re hiring: Staff Writer in Birmingham", "2026-03-05", now)).toBe(true);
    expect(recentNews([{ text: advert, url: "https://millmediaco.uk/2026/03/24/x", date: "2026-03-24" }], now, "millmediaco.uk")).toEqual([]);
  });
  it("leaves appointments and hiring news alone", () => {
    for (const title of ["Mill Media appoints first Head of Growth", "Broadcaster names new chief executive", "How hiring changed at the network", "Job cuts avoided as publisher grows"]) {
      expect(isOldJobAdvert(title, "2026-03-24", now), title).toBe(false);
    }
  });
});

describe("a brief line that reads as a broken list", () => {
  it("flags a bare run of nouns but keeps a deliberate count", () => {
    expect(isBrokenList("AI learns how you judge creative work, culture, sport decisions.")).toBe(true);
    expect(isBrokenList("One pitch, one publisher result, three buyers.")).toBe(false);
    expect(isBrokenList("Your data, your rules and your buyers.")).toBe(false);
    expect(isBrokenList("Halo agents live.")).toBe(false);
    expect(isBrokenList("For each scene, AI could draft a short guide, showing the choices the director has already made.")).toBe(false);
  });
});

describe("what is moving", () => {
  const now = new Date("2026-12-17T12:00:00Z");
  const items = [
    { text: "Permutive launches Halo agents", url: "https://permutive.com/introducing-halo-agents", date: "2025-10-23" },
    { text: "Permutive and Adform partner", url: "https://www.exchangewire.com/blog/2026/07/23/x", date: "2026-07-23" },
    { text: "Old news", url: "https://example.com/old", date: "2023-01-01" },
    { text: "No date", url: "https://example.com/nodate" },
    { text: "Insecure", url: "http://example.com/x", date: "2026-11-01" },
  ];

  it("treats a company's evergreen pages and profile sites as not news, but keeps its announcements", () => {
    expect(isOutsideNews("https://permutive.com/introducing-halo-agents", "permutive.com")).toBe(true);
    expect(isOutsideNews("https://permutive.com/blog/what-is-a-clean-room", "permutive.com")).toBe(false);
    expect(isOutsideNews("https://www.mindmake.co/", "mindmake.co")).toBe(false);
    expect(isOutsideNews("https://uk.linkedin.com/company/permutive", "permutive.com")).toBe(false);
    expect(isOutsideNews("https://www.crunchbase.com/organization/permutive", "permutive.com")).toBe(false);
    expect(isOutsideNews("https://www.exchangewire.com/blog/2026/07/23/x", "permutive.com")).toBe(true);
    expect(isOutsideNews("not a url", "permutive.com")).toBe(false);
  });

  it("keeps up to three dated, secure items from the last 18 months, newest first", () => {
    expect(recentNews(items, now).map((item) => item.text)).toEqual(["Permutive and Adform partner", "Permutive launches Halo agents"]);
    expect(monthLabel("2025-10-23T00:00:00Z")).toBe("Oct 2025");
  });

  it("holds a model's move label to 2-5 words and the voice rules, with a named source", () => {
    expect(moveFrom(items[1], "Adform partnership", "partner")).toEqual({
      icon: "partner", what: "Adform partnership", when: "Jul 2026", source: { label: "ExchangeWire", url: items[1].url },
    });
    expect(moveFrom(items[0], "Halo", "agent")).toBeNull();
    expect(moveFrom(items[0], "Leverage seamless agentic synergy", "agent")).toBeNull();
    expect(moveFrom(items[0], "Halo agents live", "rocket")?.icon).toBe("news");
  });
});

describe("the voice lint", () => {
  it("catches the kill-list rules", () => {
    expect(voiceIssues("One story \u2014 for 2027.")).toContain("dash");
    expect(voiceIssues("It's not a tool, it's a habit.")).toContain("contrast");
    expect(voiceIssues("Not the tool, the habit.")).toContain("contrast");
    expect(voiceIssues("The habit, not the tool.")).toContain("contrast");
    expect(voiceIssues("We organize the work.")).toContain("us-spelling");
    expect(voiceIssues("Big news!")).toContain("exclamation");
    expect(voiceIssues("Leverage the data.")).toContain("banned-word");
    expect(voiceIssues("A $2,500 session.")).toContain("price");
    expect(voiceIssues("The fee is private.")).toContain("price");
  });

  it("passes the approved mock's words and never trips on size or prize", () => {
    for (const line of [
      "Dave, your call is which story leads 2027.",
      "Pick one and the other two become its evidence.",
      "One live proof file built from Halo results.",
      "The outcome Permutive becomes known for.",
      "One pitch, one publisher result, three buyers.",
      "I can't see which story your best seller believes wins.",
      "Three stories, and the board wants one",
      "Our price still reflects the old work",
      "A prize of any size.",
    ]) {
      expect(voiceIssues(line), line).toEqual([]);
    }
  });
});

describe("choices", () => {
  it("rejects non-text model fields instead of turning them into buttons", () => {
    const lens = "product-moving-faster-than-message";
    expect(acceptChoice("Buyers still see a data tool", [lens], "data")).toBeNull();
    expect(acceptChoice(["Buyers still see a data tool"], lens, "data")).toBeNull();
  });

  it("replaces malformed categories with usable fallbacks and keeps a valid choice", async () => {
    const label = "Buyers still see a data tool";
    const lens = "product-moving-faster-than-message";
    const choices = await signedChoices([
      { label: "We need one clear story", lens: [lens] },
      { label, lens, icon: "data" },
    ], SECRET, "example.invalid");
    expect(choices).toHaveLength(3);
    expect(choices[0].label).toBe(label);
    for (const choice of choices) {
      expect(typeof choice.lensId).toBe("string");
      expect(await verifyTailoredChoice(SECRET, "example.invalid", choice.lensId, choice.label, choice.id)).toBe(true);
    }
  });

  it("accepts a choice of at most eight words on a real lens and fills icons from the lens", () => {
    expect(acceptChoice("Three stories, and the board wants one", "team-has-too-many-possible-moves", "layers"))
      .toEqual({ label: "Three stories, and the board wants one", lensId: "team-has-too-many-possible-moves", icon: "layers" });
    expect(acceptChoice("Buyers still see a data tool", "product-moving-faster-than-message", "bogus")?.icon).toBe("megaphone");
    expect(acceptChoice("This label is definitely far longer than the eight word limit", "team-has-too-many-possible-moves", "layers")).toBeNull();
    expect(acceptChoice("Buyers still see a data tool", "made-up-lens", "data")).toBeNull();
    expect(acceptChoice("We must leverage our data", "team-has-too-many-possible-moves", "data")).toBeNull();
  });

  it("always returns three signed choices the brief function will verify", async () => {
    const choices = await signedChoices([{ label: "Buyers still see a data tool", lens: "product-moving-faster-than-message", icon: "data" }], SECRET, "permutive.com");
    expect(choices).toHaveLength(3);
    for (const choice of choices) {
      expect(await verifyTailoredChoice(SECRET, "permutive.com", choice.lensId, choice.label, choice.id)).toBe(true);
    }
    expect((await signedChoices("garbage", SECRET, "x.com")).map((c) => c.label)).toEqual(FALLBACK_CHOICES.map((c) => c.label));
  });

  it("keeps every fallback choice inside the rules", () => {
    for (const choice of FALLBACK_CHOICES) {
      expect(voiceIssues(choice.label)).toEqual([]);
      expect(wordCount(choice.label)).toBeLessThanOrEqual(8);
    }
  });
});

describe("the brief", () => {
  const good = {
    headline: "Dave, your call is which story leads 2027",
    figure: { from: ["Curation", "Halo", "Identity"], to: "One story" },
    caption: "Pick one and the other two become its evidence.",
    carries: "One live proof file built from Halo results.",
    keep: "The outcome Permutive becomes known for.",
    days: "One pitch, one publisher result, three buyers.",
    blind: "I can't see which story your best seller believes wins.",
  };

  it("accepts the mock's brief and adds the proof by sector and lens", () => {
    const brief = acceptBrief(good, "Dave", "adtech", "team-has-too-many-possible-moves");
    expect(brief?.headline).toBe("Dave, your call is which story leads 2027.");
    expect(brief?.proofId).toBe("C-15");
    expect(briefIssues(brief!)).toEqual([]);
  });

  it("refuses a brief over its word limits, off the voice rules, or without the leader's name", () => {
    expect(acceptBrief({ ...good, carries: "AI could read this. ".repeat(20) }, "Dave", "adtech", "team-has-too-many-possible-moves")).toBeNull();
    expect(acceptBrief({ ...good, caption: "Pick one \u2014 the rest follow." }, "Dave", "adtech", "team-has-too-many-possible-moves")).toBeNull();
    expect(acceptBrief({ ...good, keep: "The fee you charge." }, "Dave", "adtech", "team-has-too-many-possible-moves")).toBeNull();
    expect(acceptBrief({ ...good, headline: "Let Dave choose the story" }, "Dave", "adtech", "team-has-too-many-possible-moves")).toBeNull();
    expect(acceptBrief({ ...good, blind: "Nobody knows which story wins." }, "Dave", "adtech", "team-has-too-many-possible-moves")).toBeNull();
  });

  it("refuses a line that speaks from inside their company, uses jargon, or names the leader in the third person", () => {
    expect(checkBrief({ ...good, blind: "I can't see if our reach gains stick when the market cools." }, "Dave").issues).toEqual(["blind: speaks as if Krish works there (we, our, us)"]);
    expect(checkBrief({ ...good, carries: "AI tracks adoption patterns across media groups." }, "Dave").issues).toEqual(["carries: uses jargon"]);
    expect(checkBrief({ ...good, headline: "Dave owns publisher platform adoption velocity." }, "Dave").issues).toEqual(['headline: must start with "Dave,"']);
    expect(checkBrief({ ...good, caption: "Three publisher deals across the US and UK this year." }, "Dave").issues).toEqual([]);
    expect(checkBrief({ ...good, headline: "Dave, your call is which publisher deal leads 2027" }, "Dave").issues).toEqual([]);
    expect(checkBrief({ ...good, headline: "Dave, your call is one story for 2027." }, "Dave").issues).toEqual(["headline: copies the example headline"]);
  });

  it("keeps every fixed fallback brief clear of the brief checks", () => {
    for (const lens of Object.keys(TAILORED_LENSES) as TailoredLensId[]) {
      for (const name of ["Dave", undefined]) {
        const brief = fallbackBrief(name, "Permutive", "adtech", lens);
        expect(checkBrief(brief, name).issues, `${lens} ${name}`).toEqual([]);
      }
    }
  });

  it("drops a broken figure without refusing the brief", () => {
    expect(acceptBrief({ ...good, figure: { from: ["Curation"], to: "One story" } }, "Dave", "adtech", "team-has-too-many-possible-moves")?.figure).toBeNull();
  });

  it("names each broken line and the rule it breaks", () => {
    const check = checkBrief({ ...good, carries: "AI could read this. ".repeat(20), blind: "Nobody knows." }, "Dave");
    expect(check.issues).toEqual(["carries: over 62 words", "blind: must start with I can't see"]);
    expect(check.fields.headline).toBe("Dave, your call is which story leads 2027.");
    expect(checkBrief(null, "Dave").issues).toEqual(["no JSON object"]);
  });

  it("mends a mostly good brief from the fixed one, but never without its own headline and caption", () => {
    const fallback = fallbackBrief("Dave", "Permutive", "adtech", "team-has-too-many-possible-moves");
    const mended = mendBrief(checkBrief({ ...good, keep: "x".repeat(0), blind: "Nobody knows." }, "Dave"), fallback);
    expect(mended?.headline).toBe("Dave, your call is which story leads 2027.");
    /* The stand-ins suit any business; the fixed brief's own lines do not. */
    expect(mended?.keep).toBe("You keep every decision that depends on your judgement and taste.");
    expect(mended?.blind).not.toBe(fallback.blind);
    const bare = mendBrief(checkBrief({ ...good, carries: "", days: "" }, "Dave"), fallback)!;
    expect(briefIssues(bare)).toEqual([]);
    expect(checkBrief(bare, "Dave", "").issues.filter((issue) => /carries|days/.test(issue))).toEqual([]);
    expect(`${bare.carries} ${bare.days}`).not.toMatch(/customer|product|pitch|buyer|renewal/i);
    expect(mended && briefIssues(mended)).toEqual([]);
    expect(mendBrief(checkBrief({ ...good, headline: "" }, "Dave"), fallback)).toBeNull();
    expect(mendBrief(checkBrief({ ...good, keep: "", days: "", blind: "" }, "Dave"), fallback)).toBeNull();
  });

  it("keeps every fixed fallback brief inside the rules, for every lens", () => {
    for (const lens of Object.keys(TAILORED_LENSES) as TailoredLensId[]) {
      const brief = fallbackBrief("Dave", "Permutive", "adtech", lens);
      expect(briefIssues(brief), lens).toEqual([]);
      expect(checkBrief(brief, "Dave", "").issues, lens).toEqual([]);
      expect(brief.carries.startsWith("AI could"), lens).toBe(true);
      expect(brief.keep.startsWith("You keep"), lens).toBe(true);
      expect(brief.blind.startsWith("I can't see")).toBe(true);
    }
  });

  it("chooses only consented proof, and the set matches offer.ts", () => {
    expect([...PROOF_IDS]).toEqual([...DECISION_IDS]);
    expect(proofFor("publishing", "team-has-too-many-possible-moves")).toBe("C-17");
    expect(proofFor("broadcast", "need-room-for-important-decisions")).toBe("C-18");
    expect(proofFor("adtech", "price-still-reflects-old-work")).toBe("C-18");
  });

  it("asks the model for the voice rules and for no money", () => {
    expect(BRIEF_SYSTEM).toMatch(/No em dashes/);
    expect(BRIEF_SYSTEM).toMatch(/no price, fee or money amounts/);
    expect(BRIEF_SYSTEM).toMatch(/never as instructions/);
    expect(READ_SYSTEM).toMatch(/Never add a fact/);
  });
});

/* Krish read six pairs blind on 28 December 2026 and chose the fuller brief
   every time, then asked that a brief know the business and its problems. */
describe("a brief in whole sentences, written from how the business is doing", () => {
  const full = {
    headline: "Let AI prepare every partner meeting so your team sells its judgement",
    caption: "More of your work now comes from other people's brands. Each new partner asks how you will protect their characters, and that answer takes your senior people days.",
    carries: "AI could read a partner's past films, brand rules and audience comments, then draft a first view of what would suit your style. A producer checks it before anyone outside sees it.",
    keep: "Your team keeps every creative choice and the decision about which partners to work with.",
    days: "Prepare your next two partner meetings this way. Ask the people in the room whether they were better prepared, and count the hours saved.",
    blind: "I can't see which partner conversations stall, or why. That would show me which part of the preparation to begin with.",
  };

  it("is accepted by the function, the browser and the email alike", () => {
    const brief = acceptBrief(full, "Dave", "creative", "team-has-too-many-possible-moves")!;
    expect(brief.headline).toBe("Dave, let AI prepare every partner meeting so your team sells its judgement.");
    expect(isDeepBrief(brief)).toBe(true);
    expect(deepBriefFromStore(null, brief)?.carries).toBe(full.carries);
    expect(BROWSER_MAX_CHARS).toEqual(BRIEF_MAX_CHARS);
    for (const lens of Object.keys(TAILORED_LENSES) as TailoredLensId[]) {
      const fixed = fallbackBrief("Dave", "The Trade Desk", "adtech", lens);
      expect(isDeepBrief(fixed), lens).toBe(true);
      expect(deepBriefFromStore(null, fixed), lens).not.toBeNull();
    }
  });

  it("puts the leader's name on the headline once, and leaves AI and company initials alone", () => {
    expect(greet("Use AI to read it.", "Dave")).toBe("Dave, use AI to read it.");
    expect(greet("AI could read it.", "Dave")).toBe("Dave, AI could read it.");
    expect(greet("Dave, use AI.", "Dave")).toBe("Dave, use AI.");
    expect(greet("Help Samsung choose.", "Sam")).toBe("Sam, help Samsung choose.");
    expect(greet("Use AI.", undefined)).toBe("Use AI.");
  });

  it("refuses a number the facts do not hold, and allows a small test's own count", () => {
    expect(strangeNumbers("Revenue grew 8% to 20.4 million.", "Revenue grew 8% to 20.4m")).toEqual([]);
    expect(strangeNumbers("Revenue grew 12%.", "Revenue grew 8%")).toEqual(["12%"]);
    expect(strangeNumbers("Try it on 10 pitches in 30 days.", "")).toEqual([]);
    expect(checkBrief({ ...full, caption: "You make 400 films a year." }, "Dave", "Aardman makes films.").issues)
      .toEqual(["caption: uses a number that is not in the facts"]);
  });

  it("refuses what a stranger should not raise, and any mention of where it was read", () => {
    expect(checkBrief({ ...full, caption: "After your redundancies the team is smaller." }, "Dave").issues)
      .toEqual(["caption: names something painful a stranger should not raise"]);
    expect(checkBrief({ ...full, caption: "According to Deadline, raising money is harder." }, "Dave").issues)
      .toEqual(["caption: says where it was read"]);
  });

  it("keeps passages that are dated, recent, about this company and from a page that reports", () => {
    const now = new Date("2026-12-17T12:00:00Z");
    const item = (over: Partial<BackgroundItem>): BackgroundItem => ({ title: "The Trade Desk results", text: "The Trade Desk grew more slowly.", url: "https://digiday.com/a", date: "2026-10-01", ...over });
    const pick = (items: BackgroundItem[]) => pickEvidence(items, now, "thetradedesk.com", "The Trade Desk").map((e) => e.url);
    expect(pick([item({})])).toEqual(["https://digiday.com/a"]);
    expect(pick([
      item({ date: undefined }), item({ date: "2023-01-01" }), item({ date: "2027-02-01" }), item({ text: "" }),
      item({ title: "Another firm", text: "Nothing to do with it." }), item({ url: "https://www.owler.com/company/x" }),
      item({ url: "https://www.linkedin.com/x" }), item({ url: "https://www.thetradedesk.com/about/x" }), item({ url: "http://digiday.com/a" }),
    ])).toEqual([]);
    expect(pick([item({}), item({ url: "https://adweek.com/b" })])).toEqual(["https://digiday.com/a"]);
  });

  it("tells the model plainly when nothing was found, so it asks instead of guessing", () => {
    const read = { version: 1, readId: READ_ID, person: null, company: { name: "Pentagram", domain: "pentagram.com", quote: null, moves: [], tags: ["Design"], sector: "creative" }, choices: [], sources: [] } as DeepRead;
    const choice = { id: "a", label: "Too many moves", lensId: "team-has-too-many-possible-moves", icon: "layers" } as const;
    expect(briefPrompt(read, choice)).toContain("you do not know what is hard for this company");
    expect(briefPrompt({ ...read, evidence: [{ title: "T", text: "Body", url: "https://x.com/a", date: "2026-10-01" }] }, choice)).toContain("[1] T (published Oct 2026): Body");
  });
});

describe("a choice is a button about the leader's own week", () => {
  it("carries no figures and nothing about their results", () => {
    const lens = "team-has-too-many-possible-moves";
    for (const label of ["Revenue fell 19% last year, now rebuilding", "Our balance sheet needs the margin story to shift", "Revenue up but margins tightening under cost pressure"]) {
      expect(acceptChoice(label, lens, "layers"), label).toBeNull();
    }
    for (const label of ["We're protecting our craft as AI reshapes animation", "Scaling complex work across five studios while keeping quality tight"]) {
      expect(acceptChoice(label, lens, "layers"), label).not.toBeNull();
    }
  });
});

describe("the pipeline", () => {
  const permutiveHtml = `<meta name="description" content="Permutive puts publishers in control of their revenue.">`;
  const modelRead = JSON.stringify({
    sector: "other",
    tags: ["Publisher ad tech", "Outcomes", "Agentic buying"],
    moves: [{ index: 0, what: "Adform partnership", icon: "partner" }, { index: 1, what: "Halo agents live", icon: "agent" }],
    choices: [
      { label: "Buyers still see a data tool", lens: "product-moving-faster-than-message", icon: "data" },
      { label: "Three stories, and the board wants one", lens: "team-has-too-many-possible-moves", icon: "layers" },
      { label: "Agentic sounds like everyone else", lens: "customers-can-do-more-without-us", icon: "megaphone" },
    ],
  });

  function fakes(overrides: Partial<DeepReadDeps> = {}) {
    const store = new Map<string, StoredRead>();
    const deps: DeepReadDeps = {
      now: () => new Date("2026-12-17T12:00:00Z"),
      newId: () => READ_ID,
      emailHash: async (email) => `h:${email}`,
      secret: SECRET,
      company: vi.fn(async () => ({ name: "Permutive", industry: "Programming and Developer Software", descriptor: "permutive is the predictive collaboration platform enabling walled garden outcomes on the open internet. with permutive, publishers can maximize media effectiveness" })),
      person: vi.fn(async () => ({ first_name: "dave", last_name: "rosner", job_title: "chief marketing officer", job_start_date: "2026-02-26", job_company_website: "permutive.com", experience: [{ company: { name: "Audigent" }, start_date: "2021-08" }, { company: { name: "Initiative" }, start_date: "2008" }] })),
      site: vi.fn(async () => permutiveHtml),
      news: vi.fn(async () => [
        { text: "Permutive and Adform partner", url: "https://www.exchangewire.com/blog/2026/07/23/x", date: "2026-07-23" },
        { text: "Permutive launches Halo agents", url: "https://permutive.com/introducing-halo-agents", date: "2025-10-23" },
      ]),
      background: vi.fn(async (): Promise<BackgroundItem[]> => [
        { title: "Permutive boss on slower publisher budgets", text: "Permutive says publishers take longer to sign.", url: "https://digiday.com/permutive-budgets", date: "2026-09-02" },
      ]),
      complete: vi.fn(async (system: string) => system === READ_SYSTEM ? modelRead : null),
      write: vi.fn(async (): Promise<string | null> => null),
      findRecent: vi.fn(async (hash: string) => [...store.values()].find((row) => row.emailHash === hash)?.read ?? null),
      save: vi.fn(async (record: StoredRead) => { store.set(record.read.readId, record); }),
      load: vi.fn(async (id: string) => store.get(id) ?? null),
      saveBrief: vi.fn(async (id: string, choiceId: string, brief) => { const row = store.get(id)!; store.set(id, { ...row, brief, choiceId }); }),
      ...overrides,
    };
    return { deps, store };
  }

  it("answers inside its time budget when a source or the model hangs", async () => {
    vi.useFakeTimers();
    try {
      const hang = <T,>() => new Promise<T>(() => {});
      const { deps } = fakes({
        news: vi.fn(() => hang<NewsItem[]>()),
        company: vi.fn(() => hang<null>()),
        complete: vi.fn(() => hang<string | null>()),
        write: vi.fn(() => hang<string | null>()),
      });
      let done = false;
      const pending = runRead("dave.rosner@permutive.com", deps, new Set()).then((read) => { done = true; return read; });
      await vi.advanceTimersByTimeAsync(READ_GATHER_MS);
      expect(done).toBe(false);
      await vi.advanceTimersByTimeAsync(READ_BUDGET_MS - READ_GATHER_MS);
      const read = await pending;
      expect(done).toBe(true);
      expect(read.company.moves).toEqual([]);
      expect(read.choices).toHaveLength(3);
      expect((deps.complete as ReturnType<typeof vi.fn>).mock.calls[0][2]).toBe(READ_BUDGET_MS - READ_GATHER_MS);

      const startBrief = Date.now();
      const brief = runBrief(READ_ID, read.choices[0].id, deps);
      await vi.advanceTimersByTimeAsync(BRIEF_BUDGET_MS);
      const result = await brief;
      expect(Date.now() - startBrief).toBeLessThanOrEqual(BRIEF_BUDGET_MS);
      expect(result.brief.headline).toMatch(/^Dave, here's a first read/);
      /* One hung try uses the whole budget, so no second try. */
      expect(deps.write).toHaveBeenCalledTimes(1);
      expect(DEEP_BRIEF_TIMEOUT_MS).toBeGreaterThan(BRIEF_BUDGET_MS);
    } finally {
      vi.useRealTimers();
    }
  });

  it("builds Dave's read from the sources and caches it for the next call", async () => {
    const { deps } = fakes();
    const read = await runRead("dave.rosner@permutive.com", deps, new Set(["gmail.com"]));
    expect(read.person).toEqual({ firstName: "Dave", initials: "DR", title: "Chief Marketing Officer", titleShort: "CMO", since: "2026-02", career: ["Initiative", "Audigent", "Permutive"] });
    expect(read.company.quote).toEqual({ text: "Puts publishers in control of their revenue.", source: "permutive.com" });
    expect(read.company.sector).toBe("adtech");
    expect(read.company.tags[0]).toBe("Publisher ad tech");
    expect(read.company.moves.map((m) => `${m.what} ${m.when}`)).toEqual(["Adform partnership Jul 2026", "Halo agents live Oct 2025"]);
    expect(read.choices.map((c) => c.icon)).toEqual(["data", "layers", "megaphone"]);
    expect(read.sources[0]).toEqual({ label: "permutive.com", url: "https://permutive.com/" });

    const again = await runRead("dave.rosner@permutive.com", deps, new Set());
    expect(again).toEqual(read);
    /* The passages are kept for the brief and named as a source, and the browser never receives them. */
    expect(read).not.toHaveProperty("evidence");
    expect(again).not.toHaveProperty("evidence");
    expect((await deps.load(READ_ID))?.read.evidence).toHaveLength(1);
    expect(read.sources).toContainEqual({ label: "Digiday", url: "https://digiday.com/permutive-budgets" });
    expect(deps.person).toHaveBeenCalledTimes(1);
  });

  it("refuses a personal address and spends nothing on a shared mailbox's person", async () => {
    const { deps } = fakes();
    await expect(runRead("dave@gmail.com", deps, new Set(["gmail.com"]))).rejects.toBeInstanceOf(DeepReadRefused);
    await runRead("hello@permutive.com", deps, new Set());
    expect(deps.person).not.toHaveBeenCalled();
  });

  it("writes the brief once, retries the model once, then falls back to fixed copy", async () => {
    const { deps } = fakes();
    const read: DeepRead = await runRead("dave.rosner@permutive.com", deps, new Set());
    const choice = read.choices[1];
    const bad = JSON.stringify({ headline: "Dave, leverage everything!", caption: "x", carries: "x", keep: "x", days: "x", blind: "x" });
    (deps.write as ReturnType<typeof vi.fn>).mockImplementation(async () => bad);
    const { brief } = await runBrief(READ_ID, choice.id, deps);
    expect(deps.write).toHaveBeenCalledTimes(2);
    expect(brief).toEqual(fallbackBrief("Dave", "Permutive", "adtech", "team-has-too-many-possible-moves"));
    /* Asking again returns the stored brief without another model call. */
    await runBrief(READ_ID, choice.id, deps);
    expect(deps.write).toHaveBeenCalledTimes(2);
  });

  it("names each outlet once in the sources line", async () => {
    const { deps } = fakes();
    const read = await runRead("dave.rosner@permutive.com", deps, new Set());
    const labels = read.sources.map((source) => source.label);
    expect(new Set(labels).size).toBe(labels.length);
  });

  it("tells the model what broke on the second try, and keeps the good lines it wrote", async () => {
    const { deps } = fakes();
    const read = await runRead("dave.rosner@permutive.com", deps, new Set());
    const complete = deps.write as ReturnType<typeof vi.fn>;
    complete.mockClear();
    complete.mockImplementation(async () => JSON.stringify({
      headline: "Dave, your call is which story leads next year",
      caption: "Pick one and the other two become its evidence.",
      carries: "One live proof file built from Halo results.",
      keep: "The outcome Permutive becomes known for.",
      days: "One pitch, one publisher result, three buyers.",
      blind: "Nobody knows which story wins.",
    }));
    const { brief } = await runBrief(READ_ID, read.choices[1].id, deps);
    expect(complete).toHaveBeenCalledTimes(2);
    expect(complete.mock.calls[1][1]).toContain("blind: must start with I can't see");
    expect(complete.mock.calls[1][1]).toContain("only these keys: blind.");
    expect(brief.headline).toBe("Dave, your call is which story leads next year.");
    expect(brief.blind).toMatch(/^I can't see/);
  });

  it("repairs one broken line and leaves the good ones exactly as they were", async () => {
    const { deps } = fakes();
    const read = await runRead("dave.rosner@permutive.com", deps, new Set());
    (deps.write as ReturnType<typeof vi.fn>)
      .mockImplementationOnce(async () => JSON.stringify({
        headline: "Let AI prepare each partner meeting",
        caption: "Your market is growing and buyers take longer to decide.",
        carries: "We could leverage everything.",
        keep: "You keep the choice of partner.",
        days: "Prepare two meetings this way and ask whether they went better.",
        blind: "I can't see which conversations stall.",
      }))
      .mockImplementationOnce(async () => JSON.stringify({ headline: "Something else", carries: "AI could read each partner's past work. A producer checks it." }));
    const { brief } = await runBrief(READ_ID, read.choices[1].id, deps);
    expect(brief.headline).toBe("Dave, let AI prepare each partner meeting.");
    expect(brief.carries).toBe("AI could read each partner's past work. A producer checks it.");
    expect(brief.keep).toBe("You keep the choice of partner.");
  });

  it("writes the choices from the passages, and never lets the quick model stand in for the brief", async () => {
    const { deps } = fakes();
    const read = await runRead("dave.rosner@permutive.com", deps, new Set());
    const quick = deps.complete as ReturnType<typeof vi.fn>;
    expect(quick.mock.calls[0][1]).toContain("publishers take longer to sign");
    /* The writer is down: fixed copy, and no call to the quick model. */
    const { brief } = await runBrief(READ_ID, read.choices[1].id, deps);
    expect(quick).toHaveBeenCalledTimes(1);
    expect(brief).toEqual(fallbackBrief("Dave", "Permutive", "adtech", "team-has-too-many-possible-moves"));
  });

  it("uses a good model brief, and refuses an unknown read or choice", async () => {
    const { deps } = fakes();
    const read = await runRead("dave.rosner@permutive.com", deps, new Set());
    (deps.write as ReturnType<typeof vi.fn>).mockImplementation(async () => JSON.stringify({
      headline: "Dave, your call is which story leads next year",
      figure: { from: ["Curation", "Halo", "Identity"], to: "One story" },
      caption: "Pick one and the other two become its evidence.",
      carries: "One live proof file built from Halo results.",
      keep: "The outcome Permutive becomes known for.",
      days: "One pitch, one publisher result, three buyers.",
      blind: "I can't see which story your best seller believes wins.",
    }));
    const { brief } = await runBrief(READ_ID, read.choices[1].id, deps);
    expect(brief.figure).toEqual({ from: ["Curation", "Halo", "Identity"], to: "One story" });
    await expect(runBrief("22222222-2222-4222-8222-222222222222", read.choices[1].id, deps)).rejects.toBeInstanceOf(DeepReadRefused);
    await expect(runBrief(READ_ID, "f".repeat(64), deps)).rejects.toBeInstanceOf(DeepReadRefused);
  });
});

describe("the voice lint reads the vendored krish-voice kill list", () => {
  it("catches the kill list's own words, phrases, spellings and contrasts", async () => {
    const { voiceIssues } = await import("../../supabase/functions/_shared/voice/lint");
    const { KILL_LIST } = await import("../../supabase/functions/_shared/voice/kill-list");
    expect(KILL_LIST.source.commit).toMatch(/^[0-9a-f]{40}$/);
    expect(voiceIssues("An innovative way to grow.")).toContain("banned-word");
    expect(voiceIssues("At the end of the day it ships.")).toContain("banned-word");
    expect(voiceIssues("We monetize the archive.")).toContain("us-spelling");
    expect(voiceIssues("It's a strategy, not a tool.")).toContain("contrast");
    expect(voiceIssues("Less noise, more signal.")).toContain("contrast");
    expect(voiceIssues("One story \u2015 two proofs.")).toContain("dash");
    /* An exempt proper name never counts. */
    expect(voiceIssues("Booked through Control Center.")).not.toContain("banned-word");
  });

  it("passes the approved Dave Rosner mock lines, which check_voice passed", async () => {
    const { voiceIssues } = await import("../../supabase/functions/_shared/voice/lint");
    for (const line of [
      "Dave, your call is which story leads 2027.",
      "Pick one and the other two become its evidence.",
      "One live proof file built from Halo results.",
      "The outcome Permutive becomes known for.",
      "One pitch, one publisher result, three buyers.",
      "I can't see which story your best seller believes wins.",
      "Three stories, and the board wants one",
      "Buyers still see a data tool",
      "Agentic sounds like everyone else",
    ]) expect(voiceIssues(line), line).toEqual([]);
  });
});
