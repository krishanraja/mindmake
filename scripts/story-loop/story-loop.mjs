#!/usr/bin/env node
/**
 * The story loop's one command (src/features/story-loop/storyLoop.ts).
 *
 *   node scripts/story-loop/story-loop.mjs words
 *       prints the exact consent words a client sees at Sprint day 30
 *   node scripts/story-loop/story-loop.mjs check <record.json>
 *       checks a consent record and says, per hand-off, whether it may pass and why not
 *   node scripts/story-loop/story-loop.mjs draft <record.json> <idea|use-case|proof-record>
 *       prints that hand-off's draft, only when the gate passes
 *
 * It reads one private record and prints to the terminal. It never writes a
 * file, posts, sends or publishes: the person running it files the draft by
 * the owner's own route (content-engine's intake, the material-review gate,
 * the proof bank's pull request).
 *
 * WALL: the record names a real client, and this repository is public. A
 * record path inside the repository is refused before it is read.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, "..", "..");
const loop = await import(path.join(repoRoot, "src/features/story-loop/storyLoop.ts"));

function fail(message) {
  console.error(message);
  process.exit(1);
}

export function insideRepo(file, root = repoRoot) {
  const resolved = fs.existsSync(file) ? fs.realpathSync(path.resolve(file)) : path.resolve(file);
  const relative = path.relative(fs.realpathSync(root), resolved);
  return relative === "" || (!relative.startsWith("..") && !path.isAbsolute(relative));
}

function readRecord(file) {
  if (!file) fail("Name the private record: story-loop.mjs check <record.json>");
  if (insideRepo(file)) fail("Refused: a story record names a real client and never sits inside this public repository. Keep it in the private store and pass its path.");
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch (error) {
    fail(`Could not read ${file}: ${error.message}`);
  }
}

const [command, file, handoff] = process.argv.slice(2);

if (command === "words") {
  const w = loop.CONSENT_WORDS;
  console.log(`${w.version} (${w.approved ? "approved" : "not approved by Krish yet"})\n`);
  console.log(w.question + "\n");
  for (const choice of loop.CONSENT_CHOICES) console.log(`${w.choices[choice].label}\n  ${w.choices[choice].words}\n`);
  console.log(w.after);
} else if (command === "check") {
  const record = readRecord(file);
  const shape = loop.checkRecord(record);
  console.log(`${record.id ?? "(no id)"}: record ${shape.ok ? "whole" : "incomplete"}`);
  for (const reason of shape.reasons) console.log(`  - ${reason}`);
  for (const h of loop.HANDOFFS) {
    const gate = loop.mayHandOff(record, h);
    console.log(`${h}: ${gate.ok ? "may pass" : "held"}`);
    for (const reason of gate.reasons) console.log(`  - ${reason}`);
  }
  if (shape.ok) console.log(`measure: links carry src=${loop.storySrc(record.id)}`);
} else if (command === "draft") {
  const record = readRecord(file);
  const make = { idea: loop.ideaCandidate, "use-case": loop.useCaseDraft, "proof-record": loop.proofRecordDraft }[handoff];
  if (!make) fail("Name the hand-off: idea, use-case or proof-record");
  const result = make(record);
  if (!result.ok) fail(`Held:\n${result.reasons.map((r) => `  - ${r}`).join("\n")}`);
  console.log(typeof result.draft === "string" ? result.draft : JSON.stringify(result.draft, null, 2));
} else {
  fail("Usage: story-loop.mjs words | check <record.json> | draft <record.json> <idea|use-case|proof-record>");
}
