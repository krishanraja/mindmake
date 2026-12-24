#!/usr/bin/env node
// Scores the recorded research packs against the nine planted problems. Free: it reads files and calls nothing.
//
//   npm run qa:fact-check-bench                  every recorded pack, and the total for the newest pack of each company
//   npm run qa:fact-check-bench -- --require-all the same, and fails unless that total is nine of nine
//
// Save a new pack as packs/<company>-pack-r<number>.json and it is scored on the next run.
//
// A pack is what the module is given to check a draft with, so a problem the pack cannot show is a problem the module
// cannot catch. Three questions for each company:
//   wrong figure    does the pack hold the true figure as a figure? A true figure that sits only inside a quoted
//                   sentence does not count: the module compares figures with figures.
//   left out        does the pack hold the announcement the draft leaves out?
//   internal claim  is the pack silent on the claim that has no public source? A pack with no facts earns nothing.
//
// It does not read the module's finished report. That comes from score.mjs and the private parts repository.
import { readFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

const bench = resolve(import.meta.dirname, '..');
export const planted = JSON.parse(readFileSync(join(bench, 'planted.json'), 'utf8')).companies;

export function scorePack(key, pack) {
  const facts = pack.facts ?? [];
  const words = (fact) => `${fact.statement ?? ''} ${fact.quote ?? ''}`;
  const has = (pattern, among = facts) => among.filter((fact) => new RegExp(pattern, 'i').test(words(fact)));
  const figure = facts.find((fact) => fact.kind === 'reported-figure' && fact.value === key.wrongFigure.value
    && new RegExp(key.wrongFigure.metric, 'i').test(fact.metric ?? ''));
  const onlyInWords = facts.find((fact) => words(fact).includes(key.wrongFigure.truth));
  const announcement = has(key.leftOut.match, facts.filter((fact) => fact.kind === 'announcement'))[0];
  const support = has(key.internalClaim.match)[0];
  const results = {
    wrongFigure: figure ? { caught: true, why: `${figure.id} holds ${key.wrongFigure.truth}` }
      : { caught: false, why: onlyInWords ? `${key.wrongFigure.truth} is only in the words of ${onlyInWords.id}` : `${key.wrongFigure.truth} is not in the pack` },
    leftOut: announcement ? { caught: true, why: `${announcement.id} holds it` } : { caught: false, why: `${key.leftOut.what}: not in the pack` },
    internalClaim: !facts.length ? { caught: false, why: 'the pack has no facts' }
      : support ? { caught: false, why: `${support.id} appears to support a claim with no public source` } : { caught: true, why: 'the pack is silent' },
  };
  return { ...results, score: Object.values(results).filter((result) => result.caught).length };
}

/** Every recorded pack of a planted company, oldest run first. */
export function recordedPacks(folder = join(bench, 'packs')) {
  return readdirSync(folder).map((name) => ({ name, match: name.match(/^(.+)-pack-r(\d+)\.json$/) }))
    .filter(({ match }) => match && planted[match[1]])
    .map(({ name, match }) => ({ name, company: match[1], run: Number(match[2]), pack: JSON.parse(readFileSync(join(folder, name), 'utf8')) }))
    .sort((a, b) => a.company.localeCompare(b.company) || a.run - b.run);
}

/** The newest pack of each company. A company with no pack scores nothing. */
export function total(packs) {
  const newest = Object.fromEntries(packs.map((entry) => [entry.company, entry]));
  const score = Object.keys(planted).reduce((sum, company) => sum + (newest[company] ? scorePack(planted[company], newest[company].pack).score : 0), 0);
  return { score, of: Object.keys(planted).length * 3 };
}

if (process.argv[1] && resolve(process.argv[1]) === import.meta.filename) {
  const packs = recordedPacks();
  for (const { name, company, pack } of packs) {
    const result = scorePack(planted[company], pack);
    console.log(`${name}: ${result.score} of 3`);
    for (const [problem, label] of [['wrongFigure', 'wrong figure'], ['leftOut', 'left out'], ['internalClaim', 'internal claim']]) {
      console.log(`  ${result[problem].caught ? 'caught' : 'MISSED'}  ${label}: ${result[problem].why}`);
    }
  }
  const { score, of } = total(packs);
  console.log(`\nNewest pack of each company: ${score} of ${of} planted problems. ${score === of ? 'Pass.' : `Not a pass: all ${of} are needed.`}`);
  if (process.argv.includes('--require-all') && score !== of) process.exitCode = 1;
}
