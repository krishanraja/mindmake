/** Parts of a leader's AI brain. Internal commerce identifiers stay stable. */
export interface Kit {
  slug: string;
  name: string;
  problem: string;
  strengthens: string;
  does: [string, string, string];
  firstFiveMinutes: [string, string, string];
  requirements: string[];
  /** Krish's report wording, 17 November 2026; three modules follow what version 2 does since 30 December 2026. */
  checks: string;
  whoDecided: string;
  door: "ai-brain";
  status: "ready" | "sample";
  /** Set when a purchase must name one company: checkout asks for it and delivery builds its research file. */
  asksFor?: "company";
}

export const kits: Kit[] = [
  {
    "name": "Fact-check my board update",
    "slug": "fact-check-board-update",
    "problem": "Every claim traced to a source before it goes to the board.",
    "strengthens": "Your ability to tell what the evidence supports before you put your name to it.",
    "does": [
      "A trace from each claim to the source you supplied.",
      "Missing or conflicting evidence brought into view.",
      "Claims that need your judgement before you speak."
    ],
    "firstFiveMinutes": [
      "Open this brain module in Claude Desktop.",
      "Choose what you are about to say and the files behind it.",
      "Read the result and decide which claims you can stand behind."
    ],
    "requirements": [
      "Claude Desktop on Mac or Windows."
    ],
    "door": "ai-brain",
    "status": "ready",
    "checks": "the claims in your update for matching wording, conflicting numbers and explicit negation in your evidence.",
    "whoDecided": "whether the evidence is trustworthy and the update gives the board a fair account of the business."
  },
  {
    "name": "Fact-check an email before I send it",
    "slug": "fact-check-email",
    "problem": "Every name, figure and quote checked before it leaves your outbox.",
    "strengthens": "Your judgement about which details in a draft are fit to send.",
    "does": [
      "Names, figures and quotations traced to your source files.",
      "Details that disagree with the source or have no trace.",
      "Checks to resolve before the draft goes out."
    ],
    "firstFiveMinutes": [
      "Open this brain module in Claude Desktop.",
      "Choose your draft and its source files.",
      "Read the result and decide what to correct or leave out."
    ],
    "requirements": [
      "Claude Desktop on Mac or Windows."
    ],
    "door": "ai-brain",
    "status": "ready",
    "checks": "the names, figures and quotations in your draft against your notes.",
    "whoDecided": "whether each claim is true in context, correctly attributed and right to send."
  },
  {
    "name": "Check a number before I rely on it",
    "slug": "check-a-number",
    "problem": "Whether a figure is sound enough to decide on or report.",
    "strengthens": "Your judgement about whether a figure can carry the conclusion you want to draw.",
    "does": [
      "A check of the number against the records behind it.",
      "Its definition, comparison and gaps brought into view.",
      "Unresolved questions to settle before reporting."
    ],
    "firstFiveMinutes": [
      "Open this brain module in Claude Desktop.",
      "Choose the figures you plan to report and their supporting records.",
      "Read the result and decide what is fit to report."
    ],
    "requirements": [
      "Claude Desktop on Mac or Windows."
    ],
    "door": "ai-brain",
    "status": "ready",
    "checks": "the ratio arithmetic, reporting dates, cohort details, repeated measurements and missing sources behind your metrics.",
    "whoDecided": "whether the underlying measurements are reliable and answer the question you need to decide."
  },
  {
    "name": "Brief me before a meeting",
    "slug": "meeting-brief",
    "problem": "What your own files already say about the person, and what is missing.",
    "strengthens": "Your ability to enter a conversation knowing what is established and what you still need to ask.",
    "does": [
      "Relevant context from your own notes.",
      "A distinction between what was said and what was inferred.",
      "Named gaps to consider before the conversation."
    ],
    "firstFiveMinutes": [
      "Open this brain module in Claude Desktop.",
      "Choose your notes about the person you are meeting.",
      "Read the result and decide which questions matter."
    ],
    "requirements": [
      "Claude Desktop on Mac or Windows."
    ],
    "door": "ai-brain",
    "status": "ready",
    "checks": "your own files for who they are, what was last said, open questions and gaps in the record.",
    "whoDecided": "which questions matter for this conversation and how to respond to what the other person says."
  },
  {
    "name": "Work out my lowest price",
    "slug": "lowest-price",
    "problem": "Your price floor for a one-off project quote, from your own costs and margin.",
    "strengthens": "Your ability to hold a price against the costs and standards you have chosen.",
    "does": [
      "A price floor grounded in your own inputs.",
      "The costs and standards behind that floor.",
      "Assumptions you need to settle before quoting. It covers one job with one fee, not retainers or season deals."
    ],
    "firstFiveMinutes": [
      "Open this brain module in Claude Desktop.",
      "Choose your costs, proposed scope and pricing standards.",
      "Read the result and decide whether the work meets your standards."
    ],
    "requirements": [
      "Claude Desktop on Mac or Windows."
    ],
    "door": "ai-brain",
    "status": "ready",
    "checks": "the price below which a one-off project loses money, and the price that keeps your margin, from your own team costs.",
    "whoDecided": "whether customers will pay that price and whether your costs and assumptions reflect your business."
  },
  {
    "name": "Test a discount before I agree to it",
    "slug": "test-a-discount",
    "problem": "What a client's discount on a retainer or season fee really costs you, and the most you can give.",
    "strengthens": "Your ability to judge a concession against your own commercial standards.",
    "does": [
      "The discount a client asks for, measured against your own delivery costs.",
      "What it gives away in cash and unpaid days, and your walk-away.",
      "What to ask for in return, each trade priced."
    ],
    "firstFiveMinutes": [
      "Open this brain module in Claude Desktop.",
      "Choose the client's email, the contract and your delivery cost sheet.",
      "Read the result and decide whether the concession is worth making."
    ],
    "requirements": [
      "Claude Desktop on Mac or Windows."
    ],
    "door": "ai-brain",
    "status": "ready",
    "checks": "what the discount costs you in cash and unpaid time over the term, from the client's email, the contract and your cost sheet.",
    "whoDecided": "whether keeping this client is worth what the discount costs, and which trade to ask for in return."
  },
  {
    "name": "Audit a decision I made with AI",
    "slug": "audit-a-decision",
    "problem": "Where your judgement held and where you handed it over, kept as a running record.",
    "strengthens": "Your ability to recognise where AI helped your judgement and where you stopped making the call.",
    "does": [
      "The figures in your paper that came straight from the AI, and the ones your own files contradict.",
      "A record of where your judgement held and where you handed it over.",
      "A running record you can return to before your next decision."
    ],
    "firstFiveMinutes": [
      "Open this brain module in Claude Desktop.",
      "Choose one decision you made with AI and the files behind it.",
      "Fix the figures it flags, answer the six questions and keep the record for your next decision."
    ],
    "requirements": [
      "Claude Desktop on Mac or Windows."
    ],
    "door": "ai-brain",
    "status": "ready",
    "checks": "your paper against the AI chat behind it and your own files, then your own account of the decision, against six questions.",
    "whoDecided": "whether your account is honest, and what you will do differently next time."
  },
  {
    "name": "Read a company's AI stack",
    "slug": "read-ai-stack",
    "problem": "The AI tools one company shows signs of using, each with its evidence, and a register of the AI tools your own business pays for.",
    "strengthens": "Your ability to tell what a company has actually adopted from what it says it is exploring.",
    "does": [
      "For the company you name: every AI tool we can find in its public signals, with the evidence and source.",
      "Each rating capped at what its kind of evidence can prove, with the gaps to ask them about.",
      "For your own business: every AI tool in the files you choose, what each costs a year, its notice date and your decision on it."
    ],
    "firstFiveMinutes": [
      "Name the company and its website when you buy.",
      "Open this brain module in Claude Desktop and give it the research file from your download page.",
      "Read the result and decide what to ask the company directly."
    ],
    "requirements": [
      "Claude Desktop on Mac or Windows.",
      "One company per purchase."
    ],
    "door": "ai-brain",
    "status": "ready",
    "asksFor": "company",
    "checks": "each tool in the research against its evidence, capped at what that kind of evidence can prove, and against your own notes.",
    "whoDecided": "what the tools tell you about how this company works, and what to ask them about it."
  },
  {
    "name": "Check a deck is on brand",
    "slug": "deck-on-brand",
    "problem": "Where a deck breaks your brand guide and master template, slide by slide, before it goes out.",
    "strengthens": "Your ability to hold every deck to the brand standards you have set.",
    "does": [
      "Each colour, font and rule read from your own brand guide, in its own words.",
      "Every slide checked against those rules and your master template.",
      "The slides to fix before you send, and the call on whether it is ready."
    ],
    "firstFiveMinutes": [
      "Open this brain module in Claude Desktop.",
      "Choose the deck, your brand guide and your master template if you have one.",
      "Read the result and decide whether to send the deck or fix those slides first."
    ],
    "requirements": [
      "Claude Desktop on Mac or Windows."
    ],
    "door": "ai-brain",
    "status": "ready",
    "checks": "the colours, fonts, wording, spelling and layouts in your deck against the rules your brand guide states, word for word, and against your master template.",
    "whoDecided": "whether a slide that breaks the template reads better for this audience, whether a flagged word is right in context, and whether the deck is ready to go."
  },
  {
    "name": "Test a pitch against what I said yes to",
    "slug": "pitch-fit",
    "problem": "How this week's pitches score against the ones you have said yes and no to before.",
    "strengthens": "Your judgement on a busy inbox, built on the verdicts you have already given.",
    "does": [
      "Each new pitch scored out of 10 against your own past yeses and noes.",
      "The things your yeses share, weighed from your own log.",
      "Your yes rate month by month, so you can see when it drifts."
    ],
    "firstFiveMinutes": [
      "Open this brain module in Claude Desktop.",
      "Choose your log of past pitches and this week's new ones.",
      "Read the result and decide which pitches to take forward."
    ],
    "requirements": [
      "Claude Desktop on Mac or Windows.",
      "A log of about 20 past pitches, each marked yes or no."
    ],
    "door": "ai-brain",
    "status": "ready",
    "checks": "each new pitch against the parts your past yeses share, weighed on your own log, and your yes rate by month.",
    "whoDecided": "which pitches to take forward, what your yes should mean, and whether a change in your yes rate is the pitches or your bar."
  },
  {
    "name": "Check my KPI pack is honest",
    "slug": "kpi-pack-honest",
    "problem": "Which inputs behind your headline number have stopped moving, gone stale or gone missing.",
    "strengthens": "Your ability to stand behind the one number the board will remember.",
    "does": [
      "Each input behind the headline checked for movement, freshness and gaps.",
      "The headline worked out again from the inputs that still count, with its band.",
      "The call on whether to present it as it stands, present the new figure or hold it."
    ],
    "firstFiveMinutes": [
      "Open this brain module in Claude Desktop.",
      "Choose your KPI tracker export and the page that states the headline.",
      "Read the result and decide which figure the board should see."
    ],
    "requirements": [
      "Claude Desktop on Mac or Windows."
    ],
    "door": "ai-brain",
    "status": "ready",
    "checks": "each input behind your headline for readings that never move, are out of date, are missing or jump, and the headline's own arithmetic.",
    "whoDecided": "whether an input that never moves still belongs in the number, whether to hold the headline for a missing reading, and what the board should hear about the business behind it."
  }
];

export function visibleKits(catalogue: readonly Kit[], environment: "production" | "preview" | "local"): Kit[] {
  return catalogue.filter(kit => kit.status === "ready" || environment !== "production");
}
export const KIT_PRICE_CENTS = 5900;
export const KIT_CURRENCY = "usd";
