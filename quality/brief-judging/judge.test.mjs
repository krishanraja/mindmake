import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { fallbackBrief, SECTORS } from '../../supabase/functions/brief-deep-read/core';
import { figureText } from '../../supabase/functions/submit-mindmake-brief/core';
import { isFixedCopy, layOut, pair, parseSheet, score, set } from './judge.mjs';

const ids = set.organisations.map(({ id }) => id);
const sheet = (cells) => parseSheet(['id,organisation,preferred,wrong_fact_in_a,wrong_fact_in_b,note', ...ids.map((id, i) => `${id},"Name, Ltd",${cells(i)},`)].join('\r\n'));
const key = (entry = () => ({ mindmake: 'A', fixedCopy: false })) => Object.fromEntries(ids.map((id, i) => [id, entry(i)]));

describe('the brief set', () => {
  it('holds 20 different organisations across every sector the brief knows', () => {
    expect(new Set(ids).size).toBe(20);
    expect(new Set(set.organisations.map(({ domain }) => domain)).size).toBe(20);
    expect([...new Set(set.organisations.map(({ sector }) => sector))].sort()).toEqual(SECTORS.filter((sector) => sector !== 'other').sort());
  });

  it('ships a sheet that names the same 20', () => {
    const rows = parseSheet(readFileSync(join(import.meta.dirname, 'sheet.csv'), 'utf8'));
    expect(rows.map(({ id, organisation }) => [id, organisation])).toEqual(set.organisations.map(({ id, name }) => [id, name]));
  });
});

describe('the score', () => {
  it('never passes an empty or half-marked sheet', () => {
    expect(score(sheet(() => ',,'), null)).toEqual({ status: 'not marked yet', marked: 0, of: 20, made: false });
    expect(score(sheet(() => ',,'), key()).status).toBe('not marked yet');
    expect(score(sheet((i) => (i < 19 ? 'A,no,no' : ',,')), key())).toMatchObject({ status: 'not marked yet', marked: 19 });
    expect(score(sheet(() => 'A,no,no'), null).status).toBe('not marked yet');
  });

  it('passes at the mark and fails one short of it', () => {
    expect(score(sheet((i) => `${i < 16 ? 'A' : 'B'},no,no`), key())).toMatchObject({ status: 'pass', preferred: 16 });
    expect(score(sheet((i) => `${i < 15 ? 'A' : 'neither'},no,no`), key())).toMatchObject({ status: 'fail', preferred: 15 });
  });

  it('fails on one wrong fact in ours, and ignores one in the other brief', () => {
    expect(score(sheet((i) => `A,${i ? 'no' : 'yes'},no`), key())).toMatchObject({ status: 'fail', wrongFacts: 1 });
    expect(score(sheet((i) => `A,no,${i ? 'no' : 'yes'}`), key())).toMatchObject({ status: 'pass', wrongFacts: 0 });
  });

  it('allows two briefs on fixed copy and refuses a third', () => {
    const fixed = (n) => score(sheet(() => 'A,no,no'), key((i) => ({ mindmake: 'A', fixedCopy: i < n }))).status;
    expect([fixed(2), fixed(3)]).toEqual(['pass', 'fail']);
  });

  it('refuses a mark it cannot read and a sheet with a row missing', () => {
    expect(score(sheet(() => 'maybe,no,no'), key()).status).toBe('invalid');
    expect(score(sheet(() => 'A,no,no').slice(1), key()).status).toBe('invalid');
  });
});

describe('the pairs', () => {
  const brief = (headline) => ({ headline, caption: 'c', carries: 'd', keep: 'e', days: 'f', blind: 'g' });

  it('puts ours under either letter, and only the key says which', () => {
    let turn = 0;
    const briefs = Object.fromEntries(ids.map((id) => [id, { mindmake: brief('Ours'), plain: brief('Theirs') }]));
    const { page, key: made } = pair(briefs, set, () => turn++ % 2 === 0);
    expect([made['01'].mindmake, made['02'].mindmake]).toEqual(['A', 'B']);
    expect(page).toMatch(/## 02\. The Atlantic\n\n### A\n\n\*\*Theirs\*\*/);
    expect(page).not.toMatch(/mindmake|chatbot/i);
  });

  it('shows the figure a visitor sees, in the words the email uses, so a wrong fact in it is marked', () => {
    for (const from of [['Sky', 'Netflix'], ['Sky', 'Netflix', 'ITV']]) {
      const figure = { from, to: 'Disney bid' };
      expect(layOut({ ...brief('Ours'), figure })).toContain(`**Ours**\n\n${figureText(figure)}\n\nc`);
    }
    expect(layOut({ ...brief('Ours'), figure: null })).toBe(layOut(brief('Ours')));
  });

  it('knows the fixed brief when it sees one', () => {
    expect(isFixedCopy(fallbackBrief(undefined, 'ITV', 'broadcast', 'price-still-reflects-old-work'))).toBe(true);
    expect(isFixedCopy(brief('ITV has more to sell than airtime.'))).toBe(false);
  });
});
