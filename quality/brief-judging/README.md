# Is the brief better than a plain chatbot?

The brief is the free first step on the site. Nobody has yet judged its writing
on a fixed set of companies. This folder holds the set, the marking sheet and
the score.

**Pass:** at least 16 of 20 preferred without knowing which is which, no wrong
fact in ours, and at most 2 of ours on the fixed copy used when the model fails.
The mark is a proposal of 24 December 2026; Krish has not ruled on it.

**State:** no brief has been made for this set and no row is marked.
`npm run qa:brief-judging` says so, and cannot pass until all 20 rows are marked.

## The set

`organisations.json`, frozen on 24 December 2026: 20 well-known organisations
across the six sectors the brief sorts companies into (`SECTORS` in
`supabase/functions/brief-deep-read/core.ts`). The canon names the buyer's world
more broadly: media, entertainment, sport and creative businesses. No person is
named. Each run uses `hello@` and the organisation's address, which the brief
treats as a shared mailbox, so it looks nobody up. That leaves the lines about a
named person unjudged.

## 1. Make the briefs (needs Krish's yes: it calls paid services)

1. Open each web address in `organisations.json` once and correct any that is wrong.
2. For each organisation, ask the live `brief-deep-read` function for a `read`
   with `hello@<domain>`, then a `brief` for the first choice it offers. Never
   ask for it to be emailed. Save the `brief` object as `runs/<id>-mindmake.json`.
   Do at most six organisations every ten minutes: each needs two requests, and
   the function refuses more than twelve from one address in that time.
3. Give `plainPrompt`, with the organisation and the same choice filled in, to a
   plain chatbot with no other instructions. Save its JSON as `runs/<id>-plain.json`.
4. `npm run qa:brief-judging -- --pair` writes `runs/pairs.md` for reading and
   `key.json`, which says which letter was ours. It leaves out one line visitors
   see, the past client result, because it would give the letter away.

`runs/` stays out of git: this repository is public, and the briefs talk about
named organisations.

## 2. Mark them (Krish)

Read `runs/pairs.md` and fill in `sheet.csv`. Leave `key.json` closed until the end.

| Column | Write |
|---|---|
| `preferred` | `A`, `B` or `neither`: the one you would be glad a leader read |
| `wrong_fact_in_a`, `wrong_fact_in_b` | `yes` or `no`: anything untrue about the organisation |
| `note` | Optional: the line that decided it |

## 3. Score it

`npm run qa:brief-judging`. Commit `sheet.csv` and `key.json` with the result.
Turn every wrong fact, and every line that lost a pair, into a case in
`src/test/brief-deep-read-core.test.ts`. Judge a changed brief on a new set of
pairs in a new folder, so old marks are never scored against new writing.
