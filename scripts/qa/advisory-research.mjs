// Run locally against mission_research.py's private JSON. No client data, posting or outbound.
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const decisions = new Map([
  ["heartside", ["creative director", "which commissions deserve another revision", "rework cost per accepted piece"]],
  ["full-time", ["sports producer", "which match claims require a second source", "corrections per published episode"]],
  ["legibility", ["studio owner", "which proof a prospective buyer should see first", "qualified enquiries per referred visitor"]],
  ["ctrl", ["creative director", "which creative decisions can travel with the team", "first-pass acceptance rate"]],
  ["fractionl-pulse", ["finance lead", "when a production forecast needs a human override", "variance from agreed budget"]],
  ["mindmake", ["managing director", "which trade-offs need the founder’s judgement", "days from a qualified request to a decision"]],
  ["makeyourmindup", ["publisher", "which acquisition channels deserve another commission", "confirmed subscribers per referred visit"]],
]);

export function advisoryBriefs(pool) {
  if (!Array.isArray(pool?.leads)) throw new Error("Expected a private mission research file");
  return pool.leads.map(({ repo, mission, evidence_count: count }) => {
    if (!decisions.has(repo) || typeof mission !== "string" || !/^[a-zA-Z0-9_.:-]{1,150}$/.test(mission)
        || !Number.isSafeInteger(count) || count < 1) throw new Error("Incomplete research reference");
    const [buyer, decision, measure] = decisions.get(repo);
    return {
      repo, mission, buyer, measure,
      status: "Private discovery draft. Verify the original evidence before use.",
      question: `How do you currently decide ${decision}?`,
      demonstration: "Ask for two anonymised decisions with different outcomes. Extract the criteria from one and replay the other blind. Record where the leader disagrees.",
      test: `Record ${measure} over comparable periods. Document what else changed before drawing any conclusion.`,
      qualification: "Identify a named decision owner, a recurring consequential choice and permission to use the examples. Hold if any is missing.",
    };
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log(JSON.stringify(advisoryBriefs(JSON.parse(readFileSync(process.argv[2], "utf8"))), null, 2));
}
