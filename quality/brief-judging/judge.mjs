#!/usr/bin/env node
// Scores the marking sheet for the brief. Free: it reads files and calls nothing.
//
//   npm run qa:brief-judging              the score, or "Not marked yet"
//   npm run qa:brief-judging -- --pair    lay out saved briefs in blind pairs, ready to mark
//
// README.md beside this file says how the briefs are made and how to mark them.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { randomInt } from 'node:crypto';
import { join, resolve } from 'node:path';

const here = import.meta.dirname;
const readJson = (path) => JSON.parse(readFileSync(path, 'utf8'));
export const set = readJson(join(here, 'organisations.json'));

/** CSV as a spreadsheet saves it: quoted cells, doubled quotes, either line ending. */
export function parseSheet(text) {
  const rows = [[]];
  for (const [, quoted, plain, end] of text.replace(/^\uFEFF/, '').matchAll(/(?:"((?:[^"]|"")*)"|([^",\r\n]*))(,|\r?\n|$)/g)) {
    rows.at(-1).push((quoted?.replaceAll('""', '"') ?? plain).trim());
    if (end !== ',') rows.push([]);
  }
  const [head, ...body] = rows.filter((row) => row.some(Boolean));
  return (body ?? []).map((row) => Object.fromEntries(head.map((name, i) => [name, row[i] ?? ''])));
}

/** The verdict on a sheet. `key` says which letter was Mindmake's; null until the pairs are made. */
export function score(rows, key, { organisations, passMark } = set) {
  const problems = [];
  const ids = organisations.map(({ id }) => id);
  const byId = new Map(rows.map((row) => [row.id.padStart(2, '0'), row]));
  if (rows.length !== ids.length || ids.some((id) => !byId.has(id))) problems.push(`the sheet must hold each of the ${ids.length} organisations once`);
  const allowed = { preferred: ['a', 'b', 'neither'], wrong_fact_in_a: ['yes', 'no'], wrong_fact_in_b: ['yes', 'no'] };
  let marked = 0;
  for (const [id, row] of byId) {
    const cells = Object.keys(allowed).map((name) => [name, (row[name] ?? '').toLowerCase()]);
    for (const [name, value] of cells) if (value && !allowed[name].includes(value)) problems.push(`row ${id}: ${name} says "${row[name]}"; use ${allowed[name].join(', ')}`);
    if (cells.every(([, value]) => value)) marked += 1;
  }
  if (key) for (const id of ids) if (!['A', 'B'].includes(key[id]?.mindmake) || typeof key[id]?.fixedCopy !== 'boolean') problems.push(`key.json has no usable entry for ${id}`);
  if (problems.length) return { status: 'invalid', problems };
  if (!key || marked < ids.length) return { status: 'not marked yet', marked, of: ids.length, made: Boolean(key) };

  const count = (test) => ids.filter((id) => test(byId.get(id), key[id])).length;
  const preferred = count((row, { mindmake }) => row.preferred.toUpperCase() === mindmake);
  const wrongFacts = count((row, { mindmake }) => row[`wrong_fact_in_${mindmake.toLowerCase()}`].toLowerCase() === 'yes');
  const fixedCopy = count((_, entry) => entry.fixedCopy);
  const pass = preferred >= passMark.preferred && wrongFacts <= passMark.wrongFacts && fixedCopy <= passMark.fixedCopy;
  return { status: pass ? 'pass' : 'fail', preferred, wrongFacts, fixedCopy, of: ids.length };
}

/** True when the whole brief is the fixed one. fallbackBrief in core.ts writes this headline. */
export const isFixedCopy = (brief) => /here's a first read for /i.test(brief.headline);

const LINES = [['caption', ''], ['carries', 'AI carries: '], ['keep', 'You keep: '], ['days', '30 days: '], ['blind', 'Cannot see: ']];
/** The small comparison a visitor sees above the caption, in the words the email uses: figureText in submit-mindmake-brief/core.ts. */
const figureLine = (figure) => (figure ? [`${figure.from.slice(0, -1).join(', ')} and ${figure.from.at(-1)}, into ${figure.to.charAt(0).toLowerCase()}${figure.to.slice(1)}.`] : []);
export const layOut = (brief) => {
  for (const name of ['headline', ...LINES.map(([line]) => line)]) if (typeof brief[name] !== 'string' || !brief[name].trim()) throw new Error(`a saved brief has no ${name}`);
  return [`**${brief.headline}**`, ...figureLine(brief.figure), ...LINES.map(([name, label]) => `${label}${brief[name]}`)].join('\n\n');
};

/** One page of blind pairs, and the key that says which is which. */
export function pair(briefs, { organisations } = set, coin = () => randomInt(2) === 0) {
  const key = {};
  const pages = organisations.map(({ id, name }) => {
    const { mindmake, plain } = briefs[id];
    const first = coin();
    key[id] = { mindmake: first ? 'A' : 'B', fixedCopy: isFixedCopy(mindmake) };
    const [a, b] = first ? [mindmake, plain] : [plain, mindmake];
    return `## ${id}. ${name}\n\n### A\n\n${layOut(a)}\n\n### B\n\n${layOut(b)}\n`;
  });
  return { page: `# Which brief is better?\n\n${pages.join('\n')}`, key };
}

if (process.argv[1] && resolve(process.argv[1]) === import.meta.filename) {
  const keyPath = join(here, 'key.json');
  if (process.argv.includes('--pair')) {
    // A second key would change which letter is which under marks already made.
    if (existsSync(keyPath)) { console.error('key.json exists, so the pairs are already made. Start a new set to make new ones.'); process.exit(1); }
    const saved = (id, kind) => join(here, 'runs', `${id}-${kind}.json`);
    const missing = set.organisations.flatMap(({ id }) => ['mindmake', 'plain'].map((kind) => saved(id, kind)).filter((path) => !existsSync(path)));
    if (missing.length) { console.error(`${missing.length} of ${set.organisations.length * 2} briefs are not saved in runs/ yet. README.md says how to make them.`); process.exit(1); }
    const briefs = Object.fromEntries(set.organisations.map(({ id }) => [id, { mindmake: readJson(saved(id, 'mindmake')), plain: readJson(saved(id, 'plain')) }]));
    const { page, key } = pair(briefs);
    mkdirSync(join(here, 'runs'), { recursive: true });
    writeFileSync(join(here, 'runs/pairs.md'), page);
    writeFileSync(keyPath, `${JSON.stringify(key, null, 2)}\n`);
    console.log('Read runs/pairs.md and mark sheet.csv. Leave key.json closed until every row is marked.');
  } else {
    const result = score(parseSheet(readFileSync(join(here, 'sheet.csv'), 'utf8')), existsSync(keyPath) ? readJson(keyPath) : null);
    if (result.status === 'invalid') console.log(`The sheet cannot be scored:\n${result.problems.join('\n')}`);
    else if (result.status === 'not marked yet') console.log(`Not marked yet: ${result.marked} of ${result.of} marked${result.made ? '' : ', and the briefs have not been made'}.`);
    else console.log(`${result.status === 'pass' ? 'Pass' : 'Not a pass'}: ${result.preferred} of ${result.of} preferred (needs ${set.passMark.preferred}), ${result.wrongFacts} with a wrong fact (needs ${set.passMark.wrongFacts}), ${result.fixedCopy} on fixed copy (at most ${set.passMark.fixedCopy}).`);
    if (result.status !== 'pass') process.exitCode = 1;
  }
}
