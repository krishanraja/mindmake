/* A Permutive-like deep read, from the public sources the approved mock used
   (Permutive press release, 26 Feb 2026; permutive.com; ExchangeWire,
   23 Jul 2026). Test and screenshot fixture only. */
import type { DeepBrief, DeepRead } from "@/components/mindmake/deepRead/deepRead";

const signed = (n: number) => n.toString(16).padStart(64, "0");

export const DEEP_READ_ID = "0b6f7a4e-3c1d-4e8a-9b2f-5d6c7e8f9a01";

export const deepReadFixture: DeepRead = {
  version: 1,
  readId: DEEP_READ_ID,
  person: {
    firstName: "Dave",
    initials: "DR",
    title: "Chief Marketing Officer",
    titleShort: "CMO",
    since: "2026-02",
    career: ["Initiative", "ZEFR", "Collab", "Audigent", "Permutive"],
  },
  company: {
    name: "Permutive",
    domain: "permutive.com",
    quote: { text: "Puts publishers in control of their revenue.", source: "permutive.com" },
    moves: [
      { icon: "agent", what: "Halo agents live", when: "Oct 2025", source: { label: "Permutive", url: "https://permutive.com/introducing-halo-agents" } },
      { icon: "partner", what: "Adform partnership", when: "Jul 2026", source: { label: "ExchangeWire", url: "https://www.exchangewire.com/blog/2026/07/23/permutive-adform-partner-to-give-publishers-identity-flexible-activation-across-dsp-ssp/" } },
      { icon: "paper", what: "AI revenue white paper", when: "2026", source: { label: "permutive.com", url: "https://permutive.com/topics/generative-ai" } },
    ],
    tags: ["Publisher ad tech", "Outcomes", "Agentic buying"],
    sector: "adtech",
  },
  choices: [
    { id: signed(11), label: "Buyers still see a data tool", lensId: "product-moving-faster-than-message", icon: "data" },
    { id: signed(12), label: "Three stories, and the board wants one", lensId: "team-has-too-many-possible-moves", icon: "layers" },
    { id: signed(13), label: "Agentic sounds like everyone else", lensId: "product-moving-faster-than-message", icon: "megaphone" },
  ],
  sources: [
    { label: "Permutive, 26 Feb 2026", url: "https://www.einpresswire.com/article/895758571/permutive-appoints-ad-industry-innovator-dave-rosner-as-cmo" },
  ],
};

export const deepBriefFixture: DeepBrief = {
  headline: "Dave, your call is one story for 2027.",
  figure: { from: ["Curation", "Halo", "Identity"], to: "One story" },
  caption: "Pick one and the other two become its evidence.",
  carries: "One live proof file built from Halo results.",
  keep: "The outcome Permutive becomes known for.",
  days: "One pitch, one publisher result, three buyers.",
  blind: "I can't see which story your best seller believes wins.",
  proofId: "C-15",
};
