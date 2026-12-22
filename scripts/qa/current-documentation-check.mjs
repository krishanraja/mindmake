#!/usr/bin/env node
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { resolve, dirname, relative } from 'node:path';

const root = resolve(import.meta.dirname, '../..');
const read = (path) => readFileSync(resolve(root, path), 'utf8').replace(/\r\n/g, '\n');
const core = ['NOW.md', 'README.md', 'CLAUDE.md', 'AGENTS.md', 'project-documentation/website-redesign/STATE.md',
  ...readdirSync(resolve(root, 'project-documentation'))
    .filter((name) => name.endsWith('.md')).map((name) => `project-documentation/${name}`)];
const docs = new Map(core.map((path) => [path, read(path)]));
const failures = [];

export function validateCurrentDocument(path, text) {
  const issues = [];
  const obsolete = [
    /^#{1,4}\s+Historical (?:frontend|visitor|verification|baseline|open-item|background)/mi,
    /^#{1,4}\s+(?:Launch, as it happened|Release, (?:\d+ )?(?:August|September) 2026|Sharpened, 5 September 2026)/mi,
    /latest promotion is the edge rewrite of 5 September/i,
    /single current state route for the unreleased multi-surface redesign/i,
    /never more than a day behind the tree/i,
    // Retired by S6 and the brief in fewer clicks (24 and 26 October 2026) and
    // removed by that day's documentation audit. A current document that says
    // one of these again describes a business that no longer exists.
    /The way in is \*\*Get your free AI brief\*\*/,
    /Verified application release: PR #171/,
    /AI Brain stories \(fifteen/i,
    /Fifteen true client stories/i,
    /The homepage contains the approved history chapter/,
    /headline turns through\s+five lines/,
    /r16\.json`?[^.]*(?:identifies|identity of) what is live/,
    /All 26 public routes and 32 metadata assets passed/,
    /at 1440x900 or 390x844/,
  ];
  for (const pattern of obsolete) if (pattern.test(text)) issues.push(`superseded current guidance: ${pattern}`);
  if (path.endsWith('06_CURRENT_STATE.md')) {
    for (const requirement of ['## Live release', '## Visitor journey', '## Backend', '## Open work and evidence limits', 'history/LOG.md']) {
      if (!text.includes(requirement)) issues.push(`missing current-state owner: ${requirement}`);
    }
    if (/450 (?:tests|across)|21 indexed routes/.test(text)) issues.push('obsolete release baseline returned');
  }
  return issues;
}

for (const [path, text] of docs) {
  failures.push(...validateCurrentDocument(path, text).map((issue) => `${path}: ${issue}`));
  for (const match of text.matchAll(/\[[^\]\n]+\]\(([^)\n]+)\)/g)) {
    const target = match[1].replace(/^<|>$/g, '').split('#')[0];
    if (!target || /^(?:https?:|mailto:|#)/.test(target) || /\s+"/.test(target)) continue;
    const full = resolve(root, dirname(path), decodeURIComponent(target));
    if (!existsSync(full)) failures.push(`${path}: broken local link ${target}`);
  }
}

// 06 owns which database changes are live. The lead delivery spec went on saying
// "not deployed" and "not applied" for two weeks after 06 recorded the change as
// applied, so any other current document that calls an applied one unapplied fails.
export function appliedMigrations(state) {
  const passage = state.match(/^Applied migrations since[\s\S]*?(?=^Merged [^\n]*not applied|^\s*$)/m)?.[0] ?? '';
  return [...passage.matchAll(/`(\d{14})`/g)].map((match) => match[1]);
}
export function contradictsAppliedMigrations(text, applied) {
  return applied.filter((id) => new RegExp(`${id}[^\\n;.]*(?:\\.sql[^\\n;.]*)?\\bnot (?:yet )?applied`).test(text));
}
// NOW.md's own never_publish list keeps credential and secret names out of it.
export function namesCredential(text) {
  return /\b[A-Z][A-Z0-9]*(?:_[A-Z0-9]+)*_(?:SECRET|TOKEN|KEY|PASSWORD)\b/.test(text);
}
const applied = appliedMigrations(docs.get('project-documentation/06_CURRENT_STATE.md'));
if (!applied.length) failures.push('06_CURRENT_STATE.md: the list of applied migrations could not be read');
for (const [path, text] of docs) {
  if (path.endsWith('06_CURRENT_STATE.md')) continue;
  for (const id of contradictsAppliedMigrations(text, applied)) failures.push(`${path}: calls migration ${id} not applied, and 06 lists it as applied`);
}
if (namesCredential(docs.get('NOW.md'))) failures.push('NOW.md: names a credential, which its never_publish list forbids');

const history = read('project-documentation/history/LOG.md');
if (!history.includes('2026-09-24')) failures.push('missing consolidation provenance');
const legacy = readdirSync(resolve(root, 'project-documentation/homepage-redesign')).filter((name) => name.endsWith('.md'));
for (const name of legacy) {
  // This is a byte-bound QA artifact, not an active instruction file. Previous
  // immutable manifests require its exact path and bytes; never rewrite it.
  if (name === 'ROUTE-CONTINUITY-R3.md') continue;
  const text = read(`project-documentation/homepage-redesign/${name}`);
  if (text.length > 2200 || !text.includes('history/LOG.md')) failures.push(`${name}: obsolete prose must remain only in the history ledger`);
}
for (const path of ['NOW.md', 'README.md', 'CLAUDE.md', 'project-documentation/README.md']) {
  if (!docs.get(path).includes('06_CURRENT_STATE.md')) failures.push(`${path}: missing current-state owner pointer`);
}

// Negative controls exercise the same validator. A passing report cannot be
// obtained by forgetting to execute these checks or by accepting old baselines.
const currentPath = 'project-documentation/06_CURRENT_STATE.md';
const current = docs.get(currentPath);
const bad = [
  `${current}\n## Historical frontend baseline\nOld release.`,
  `${current}\nThe latest promotion is the edge rewrite of 5 September.`,
  `${current}\n450 tests`,
  `${current}\nThe way in is **Get your free AI brief** (\`/?start=1\`).`,
  `${current}\nThe proof. Fifteen true client stories on the homepage.`,
  current.replace('## Backend', '## Removed backend owner'),
  current.replaceAll('history/LOG.md', 'somewhere-else.md'),
];
let rejected = 0;
for (const candidate of bad) {
  if (validateCurrentDocument(currentPath, candidate).length) rejected += 1;
  else failures.push('documentation negative control was accepted');
}
if (contradictsAppliedMigrations(`migration \`${applied[0]}_example.sql\`, not applied)`, applied).length) rejected += 1;
else failures.push('an applied migration called not applied was accepted');
if (namesCredential('nobody needs to set `EXAMPLE_READER_TOKEN` again')) rejected += 1;
else failures.push('a credential name in NOW.md was accepted');

console.log(JSON.stringify({
  contract: 'current-guidance-single-history', currentDocuments: docs.size,
  historicalLocators: legacy.length - 1, negativeControlsRejected: rejected,
  scope: relative(root, resolve(root, 'project-documentation')),
  limits: 'Checks known regressions, owners and links; does not prove every business fact without source review.',
  failures,
}, null, 2));
if (failures.length) process.exitCode = 1;
