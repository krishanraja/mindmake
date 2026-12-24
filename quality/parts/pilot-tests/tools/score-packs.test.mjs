import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { planted, recordedPacks, scorePack, total } from './score-packs.mjs';

const inputs = join(import.meta.dirname, '../inputs');
const packs = recordedPacks();
const pack = (name) => packs.find((entry) => entry.name === name);
// The packs marked by hand. A fixed list: a better pack saved later must raise the live total without failing this test.
const marked = ['duolingo-pack-r17.json', 'duolingo-pack-r22.json', 'auto-trader-pack-r21.json', 'monzo-pack-r22.json'].map(pack);
const flags = (name) => {
  const { company, pack: contents } = pack(name);
  const { wrongFigure, leftOut, internalClaim } = scorePack(planted[company], contents);
  return [wrongFigure.caught, leftOut.caught, internalClaim.caught];
};

describe('the fact-check bench', () => {
  it('plants what the drafts say and the answer keys correct', () => {
    for (const [company, key] of Object.entries(planted)) {
      const draft = readFileSync(join(inputs, `${company}-draft.md`), 'utf8');
      const answers = readFileSync(join(inputs, `${company}-answer-key.md`), 'utf8');
      expect(draft).toContain(key.wrongFigure.draft);
      expect(draft).not.toContain(key.wrongFigure.truth);
      expect(draft).toContain(key.internalClaim.draft);
      expect(draft).not.toMatch(new RegExp(key.leftOut.match, 'i'));
      expect(answers).toContain(key.wrongFigure.truth);
      expect(answers).toMatch(new RegExp(key.leftOut.match, 'i'));
      expect(answers).toContain(key.internalClaim.draft);
    }
  });

  // "2026-11-18 Parts research handoff v2.md", section 4: the results marked by hand from the module's reports.
  it('agrees with the marking done by hand on 18 November 2026', () => {
    expect(flags('duolingo-pack-r17.json')).toEqual([true, true, true]);
    expect(flags('duolingo-pack-r22.json')).toEqual([true, false, true]);
    expect(flags('auto-trader-pack-r21.json')).toEqual([false, true, true]);
    expect(flags('monzo-pack-r22.json')).toEqual([false, false, true]);
    expect(total(marked)).toEqual({ score: 5, of: 9 });
  });

  it('scores lower when a planted problem is missed', () => {
    const { pack: full } = pack('duolingo-pack-r17.json');
    const key = planted.duolingo;
    const without = (drop) => scorePack(key, { ...full, facts: full.facts.filter((fact) => !drop(fact)) });
    expect(scorePack(key, full).score).toBe(3);
    expect(without((fact) => fact.value === key.wrongFigure.value).score).toBe(2);
    expect(without((fact) => /Max subscriptions/.test(fact.statement)).score).toBe(2);
    const claimed = { id: 'X', kind: 'announcement', statement: 'Learners who use Video Call renew more often.' };
    expect(scorePack(key, { ...full, facts: [...full.facts, claimed] }).score).toBe(2);
    expect(scorePack(key, { facts: [] }).score).toBe(0);
  });

  it('counts the newest pack of a company, so better research raises the total', () => {
    const better = { ...pack('duolingo-pack-r17.json'), name: 'duolingo-pack-r99.json', run: 99 };
    expect(total([...marked, better])).toEqual({ score: 6, of: 9 });
  });

  it('gives a company with no recorded pack nothing', () => {
    expect(total(marked.filter((entry) => entry.company !== 'monzo'))).toEqual({ score: 4, of: 9 });
  });
});
