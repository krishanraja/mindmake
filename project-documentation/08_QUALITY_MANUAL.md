# Quality manual

This repository makes mindmake.co: its pages, the free brief written for each visitor, the brain modules on sale, and the plain copies AI assistants read.
11 out of 10 means two things. Krish, marking blind, prefers our brief to a plain chatbot's for 16 of 20 companies and finds no wrong fact in ours. And four of five media leaders, shown the homepage or the AI Brain page on a phone for ten seconds, can say what is sold and what to do next. Both marks were proposed on 24 December 2026; Krish has not ruled on them.
On 24 December 2026 every required check passes and neither test has been taken. Two checks outside the required list fail, one on [the AI Brain page](#the-ai-brain-page) and one under [Open](#open). No real visitor's confirmed brief and no real card purchase is on record.

## How to use this

Pick one part, from the top unless you have a reason. Read its entry. Follow [The loop](#the-loop). Change one thing, prove it with the part's check, then write the new result and its date back into the entry. If something got through, add a row to the misses table.

"Blocks the merge" means the check runs on every pull request and nobody merges a red one. GitHub would still allow it: `main` had no branch protection when last read, on 26 October 2026.

## The parts

### The brief

- **Bar.** A leader gives a work email and gets a brief about their own company that they would keep. At least 16 of 20 preferred blind to a plain chatbot, no wrong fact, and at most 2 of 20 on the fixed copy. Proposed 24 December 2026.
- **Good.** The fuller example held in `src/test/brief-deep-read-core.test.ts`: whole sentences, one recommendation built on how the business makes its money, a small test, and one question only the leader can answer.
- **Bad.** Until 28 December 2026 the lines were ten words long and written from announcements alone. Krish, marking blind, chose the fuller brief in all six pairs he named. Also, 17 December 2026: on a live read the brief repeated the prompt's own example headline word for word (6c58a44). A leader would have been told their call in someone else's words.
- **Check.** Blocks the merge: `npm test` runs `src/test/brief-deep-read-core.test.ts`, which refuses lines that are too long, off the voice rules, written from inside the company or copied from the example, and since 28 December numbers the facts do not hold and painful subjects. It cannot tell a dull brief from a sharp one, or find a wrong fact written in words. Run by hand: `npm run qa:brief-judging`.
- **Judge.** Krish, marking pairs without knowing which is ours. He wrote neither.
- **Last result.** 28 December 2026: the short style lost its set, and the brief was rewritten in the style that won. The new one has not been marked blind; live reads of five companies that day were each written from their own published results and interviews. On 17 December 2026 live reads took about 5 seconds and the brief about 3 ([06_CURRENT_STATE.md](06_CURRENT_STATE.md)).
- **Raise it.** Make and mark 20 new pairs with the rewritten brief, as in [quality/brief-judging](../quality/brief-judging/README.md). Then turn each lost pair into a refused example in the test above.
- **Stop when.** A set passes. Leave the prompt alone until a real visitor's brief falls short.

### Sending the brief and the note

- **Bar.** Nothing reaches Mindmake until the visitor presses Confirm. Then the brief reaches them and the notice reaches Krish. No page says an email is on its way when it was refused, and every failure leaves a way to reach a person ([05_LEAD_DELIVERY_SPEC.md](05_LEAD_DELIVERY_SPEC.md)). Krish answers a note himself within two working days, the promise he ruled on 17 December 2026.
- **Good.** `/confirm` sends nothing when it opens, only on a press, so a mail scanner that follows the link cannot send anybody's brief (`src/pages/Confirm.tsx`).
- **Bad.** Found 21 December 2026: a brief whose research stopped could never be confirmed, a refused notice to Krish was never sent again, and the page said a refused brief was on its way (9025dbd). A lead could be lost and nobody would know.
- **Check.** Blocks the merge: `npm test` runs `src/test/confirm-page.test.tsx`, `src/test/lead-recovery.test.ts`, `src/test/talk-request.test.tsx` (the note, at `/?talk=1`) and `src/test/human-handoff.test.tsx`. They fake the database and the mail service, and none opens an inbox. Run by hand: `npm run qa:lead-keyboard` and `npm run qa:lead-contrast`, when the brief's screens change.
- **Judge.** An inbox the maker does not control. "Queued" only means the mail service accepted the email.
- **Last result.** 17 December 2026: the confirm email, the brief, the notice and a note all arrived in Krish's own mailbox ([LOG.md](history/LOG.md)). The repairs of 22 December are live and have not met a real stalled brief. On 24 December all six checks above pass.
- **Raise it.** Correct two messages in `src/content/handoff.ts` that still speak of a typed code: one for a confirm email that did not leave, one for a refused link ("Sorry, six digits should not be this hard."). Nobody has typed a code since 17 December. Then rewrite `scripts/qa/release-backend-canary.mjs`, which still walks the old journey.
- **Stop when.** One real visitor's brief and one real note have each arrived and been answered in time.

### Brain modules: page, checkout and delivery

- **Bar.** Everyone who pays gets a working module, whichever way they pay, and the page never says it has arrived before the order says so.
- **Good.** Since 23 December 2026 the thank-you page checks the order before it confirms anything, and offers help when it cannot match one (be83ff7).
- **Bad.** Found 21 December 2026: the database function knew only card payments. A buyer paying by bank transfer would have been charged and sent nothing. The tests passed because they faked the database (9025dbd).
- **Check.** Blocks the merge: `npm test` runs `src/test/kits.test.ts`, which now reads the database function's own SQL for every event the webhook sends it. It does not take a payment, open an inbox or install a module. Run by hand: `npm run qa:kits:production`, after a build. It checks the built pages of all eleven, and it rewrites the date in `quality/parts/production-rule.json`: commit that with the result, or restore it.
- **Judge.** A buyer on a computer that has never had a module. The maker's computer already works.
- **Last result.** 24 December 2026: eleven modules and thirteen pages pass on the built site. No real card purchase or clean install is on record ([NOW.md](../NOW.md)). 26 December 2026: the weekly count of modules sold passes its replay on a scratch database (`supabase/tests/module_counts.sql`), which caught each of eight deliberate mistakes. It was applied to the live database that day, and the coordinating session reports that Control Center now calls it.
- **Raise it.** One real card purchase, installed on a clean computer, with the receipt email seen to arrive. Then one by bank transfer.
- **Stop when.** Both have worked end to end. Do not add a twelfth module before then.

### The homepage

- **Bar.** Within ten seconds on a phone a media leader can say what is sold and what to do next. No word alone on a line, nothing cut off, no section taller than a desktop screen (Krish, 6 and 11 November 2026).
- **Good.** One way in, "Build your AI brain". Once it scrolls away, "Your AI brain" appears in the masthead (`mastheadBrainMarkup` in `src/components/homepage-release/homepageSections.ts`).
- **Bad.** 11 November 2026, Krish: "Each section just blends into the next and looks like one endless section." The sections became separate sheets.
- **Check.** Blocks the merge: `npm run qa:line-breaks` and `npm run qa:homepage-release:pre-merge`, in Chromium on the built page. They measure fit, movement and what shows without script. They do not know whether anyone understands it. Run by hand: `npm run qa:section-heights`.
- **Judge.** Five media leaders who have not seen the site. Krish approves every visible change.
- **Last result.** 24 December 2026: all three pass here. Comprehension has never been measured. The last blind panel on record for the whole site gave 8.3 on desktop and 8.1 on a phone, "Not award-ready" ([ARCHIVE.md](history/ARCHIVE.md)); the page has been rebuilt since.
- **Raise it.** Show it to five leaders for ten seconds at 390 pixels wide and write down their words. Then change the one line most of them missed.
- **Stop when.** Four of five pass. It had 33 commits from 12 November to 24 December 2026 and no reading of whether any of them helped.

### The AI Brain page

- **Bar.** The same ten-second test. Each section makes its point in a headline and one sentence, and none is taller than a desktop screen ([03_DESIGN_CONTRACT.md](03_DESIGN_CONTRACT.md)).
- **Good.** The rebuild of 28 November 2026: the 3D brain lights the part each passage is about, and a still version stands in where 3D cannot run (9f31939, `src/pages/AiBrainLocked.tsx`).
- **Bad.** 25 September 2026, Krish: "I find the AI brain page a little boring and uninspiring."
- **Check.** Blocks the merge: `npm run qa:line-breaks` clicks every tab, step and carousel on it, and `npm test` runs `src/test/brain-narrative.test.ts`, which holds the order of the story. Neither sees whether the 3D brain looks right. Run by hand: `npm run qa:section-heights`, after a build.
- **Judge.** The same five leaders. Krish for how it looks.
- **Last result.** 24 December 2026: the two that block a merge pass. `npm run qa:section-heights` fails: the 30-day Sprint section is 851 pixels tall on a 1280 by 800 screen (`src/components/mindmake/ProductSprint.tsx`). Comprehension has never been measured.
- **Raise it.** Bring that section under 800 pixels and show Krish. Then run the ten-second test and cut the section nobody mentions.
- **Stop when.** Every section fits and four of five pass.

### Stories, use cases and client words

- **Bar.** Every quote is the client's exact words, every named client has recorded consent, and every result belongs to the client beside it.
- **Good.** Thirty-three voices in one file, `src/data/testimonials.ts`, each short version cut word for word from the whole.
- **Bad.** 7 September 2026: after Krish revised the quotes, ten short versions no longer matched them. Eight had been rewritten to say what the quote meant (ad345f4).
- **Check.** Blocks the merge: `npm test` runs `src/test/testimonials.test.ts`, `src/test/use-case-parity.test.ts` and `src/test/leadership-stories.test.ts`. They compare the site with its own record. They cannot tell that the record is wrong: on 11 November 2026 Krish corrected an "insurance leader" with "This is actually a fintech leader".
- **Judge.** Krish, against [04_PROOF.md](04_PROOF.md). He knows the clients.
- **Last result.** 24 December 2026: all pass.
- **Raise it.** Have Krish read the eighteen use cases once against memory. Then replace the weakest of the twelve invented, labelled examples with a real story.
- **Stop when.** Every story has a result on the record. Do not regroup them again: that was done on 15 October and 25 November 2026.

### The offer's words

- **Bar.** The offer's name and the publication's schedule are each written in one place, and no page claims a number the record does not hold.
- **Good.** `src/lib/offer.ts` feeds the pages, the emails and the file other sites read.
- **Bad.** 9 December 2026: the module page claimed "289 automated tests" where the release record shows 146, and the brief named two retired publications (0d2d382).
- **Check.** Blocks the merge: `npm test` runs `src/test/one-offer.test.ts`, and `npm run qa:plain-language` reads the built pages for internal shorthand and em dashes. Neither can tell that a new claim is untrue.
- **Judge.** Krish. Only he can rule on what is offered.
- **Last result.** 24 December 2026: both pass, over 55 built pages. One approved choice in the brief is a character over the length rule and is listed in the script.
- **Raise it.** When a new number goes on a page, add its source to the test in the same commit.
- **Stop when.** It passes. Reword only after a ruling.

### Answers, ideas and the plain pages

- **Bar.** Each answer page answers one buyer's question in its first two or three sentences and says something the other answers do not. One new page a week, or a deliberate skip ([01_CANON.md](01_CANON.md), "The answer pages").
- **Good.** `src/content/answers/how-to-know-an-ai-project-is-working-before-you-spend-more.md`.
- **Bad.** Read 24 December 2026: two live answers on `/faq` describe the brief as it was before 17 December. One asks for "four details", the other promises "a six-digit code" (`src/content/answers.json`). It now takes one work email and sends a confirm link.
- **Check.** Blocks the merge: `npm test` runs `src/test/answer-hub.test.ts`, which holds length, dates and one question per page, and `npm run qa:line-breaks` reads all 35 listed pages. Neither knows whether an answer is true, useful or quoted. `src/test/answer-from-kit.test.ts` holds the step from a kit to a page, on an invented kit.
- **Judge.** Krish reads each new page before it merges, because it is a new public claim.
- **Last result.** 24 December 2026: both pass, with those two answers wrong. The weekly rhythm has stopped: thirteen answers, the newest dated 21 October. No reading of who quotes them is recorded here. 26 December 2026: the step from a kit to a page passes, and the first page written from a real kit went live that day, the fourteenth answer.
- **Raise it.** Correct the two answers, with Krish's yes because they are public words. Write the next one from a question a buyer has asked. Then record whether an assistant quotes it.
- **Stop when.** Four new pages bring no reader. Then stop the weekly page and say so in 01.

### Copies for AI assistants

- **Bar.** What a machine reads is what a person sees, in the same order, with nothing private.
- **Good.** `scripts/generate-markdown-mirrors.mjs` writes a plain-text copy of every listed page and stops the build if a sentence is not on the page.
- **Bad.** 3 December 2026: the homepage's two-line headings had no space between the lines, so a machine read "brainwill" (ccb0e82). It looked right on screen.
- **Check.** Blocks the merge: `npm run build` makes and compares the copies, and `npm test` runs `src/test/markdown-mirrors.test.ts`. They do not show that any assistant fetches them.
- **Judge.** An assistant with no other knowledge of Mindmake, asked what it sells and for whom.
- **Last result.** 24 December 2026: 35 pages copied and matched in the build. `/ai-brain.md` was read on the live site on 21 December.
- **Raise it.** Read the crawler counts after a month. Then fix the page they fetch most and quote least.
- **Stop when.** It passes. This needs no polish.

### The judgement audit

- **Bar.** A reader finishes with one rule they could use on their next decision, never a score. Nothing they type leaves the page.
- **Good.** Since 21 November 2026 it goes from one decision to one rule, which the reader can copy (cf43beb, `src/features/who-decided/audit.ts`).
- **Bad.** The version of 18 November 2026 ended on a dashboard: a profile, six scorecards and a benchmark (d5f8904). It was replaced three days later.
- **Check.** Blocks the merge: `npm test` runs `src/test/who-decided.test.tsx`, which covers every combination of answers and proves nothing is sent or stored. It does not know whether the rule is any good.
- **Judge.** A leader using a real decision, asked a week later whether they used the rule.
- **Last result.** 24 December 2026: passes. Nobody has been asked.
- **Raise it.** Ask three leaders to finish it aloud. Then rewrite the question they stop at.
- **Stop when.** All three can repeat their rule.

### Vision Brain and Creative Brain

- **Bar.** Artwork that moves under a finger, never loses a tap, and works with Back and with reduced motion. Unlisted: anyone with the link can open it.
- **Good.** `/visionary` and `/creative`, opened by tapping the homepage artwork. Krish approved both for sharing ([STATE.md](website-redesign/STATE.md)).
- **Bad.** 18 December 2026: after a finger drag on the artwork, the next tap was lost (82956cf).
- **Check.** Runs after the merge: `node scripts/qa/room-anchor-history-check.mjs`, in Chromium, for delayed pictures, an early tap and Back. It does not judge the picture, and no check reads the words inside the rooms' own scripts.
- **Judge.** Krish, on a phone.
- **Last result.** 20 December 2026: the last recorded pass of the browser jobs on main ([NOW.md](../NOW.md)). Never tried with a physical screen reader.
- **Raise it.** One pass with VoiceOver on an iPhone. Then make the email link start the brief, so a visit can lead somewhere.
- **Stop when.** Now, apart from that pass. Nothing shows they bring anyone to the brief.

### New-age leadership

- **Bar.** The story builds as the reader scrolls, with no button to press and no empty stretch.
- **Good.** `src/pages/NewAgeLeadership.tsx`: the only page whose chapters still hold in place while they build.
- **Bad.** 24 September 2026: one style rule stopped the chapters holding, so readers scrolled through 1,800 to 1,980 pixels of blank page after each (088f0df).
- **Check.** Runs after the merge: `npm run qa:new-age-r5-production`, on Linux. Blocks the merge: `npm run qa:line-breaks` clicks its controls. Neither says whether the story is worth its length.
- **Judge.** Krish. It is his argument.
- **Last result.** 24 December 2026: line breaks pass. The last recorded pass of the scroll check is 20 December, on main.
- **Raise it.** Ask one reader where they stopped, and cut from there. Then nothing.
- **Stop when.** Now. It sells nothing directly.

### Masthead, footer and the "Before you go" sheet

- **Bar.** Every page shows one next step and the toolkit, at every size. The sheet appears once a visit, when someone is leaving, and never while they read.
- **Good.** Since 16 December 2026 there is no menu: the next step stands in every masthead (23512b8).
- **Bad.** From 1 to 11 December 2026 the sheet never showed on the homepage on a phone. A fix that kept it out of ordinary navigation also removed the only way a phone could trigger it (5cfe62e, mended in 04ed2e0).
- **Check.** Blocks the merge: `npm test` runs `src/test/homepage-exit-navigation.test.tsx` and `src/test/primary-routes-parity.test.ts`. They do not measure whether the sheet helps. Runs after the merge: `npm run qa:logo-alignment`, one left edge on every page.
- **Judge.** Krish, on a phone.
- **Last result.** 24 December 2026: all three pass here.
- **Raise it.** Count how many who see the sheet take either offer. Then cut it if nobody does.
- **Stop when.** The count is known.

### The follow-up email

- **Bar.** One email, fourteen days after a brief, about the company and the choice that person made. It promises nothing unruled and is the last one.
- **Good.** `renderFollowUpEmail` in `supabase/functions/submit-mindmake-brief/core.ts` asks for one thing: the call they are weighing.
- **Bad.** Until 9 December 2026 it promised "a fixed price agreed up front", which nobody had ruled (0d2d382).
- **Check.** Blocks the merge: `npm test` runs `src/test/send-follow-ups.test.ts` and `src/test/brief2-email-cap.test.ts`, which hold the promises, the timing and the limit of one. They fake the database and the mail service.
- **Judge.** The person who gets it, by replying or not.
- **Last result.** 24 December 2026: both tests pass. No scheduled email has been seen to arrive.
- **Raise it.** Watch the first real one land. Then compare replies with sends once ten have gone.
- **Stop when.** It lands. Never add a second.

## The loop

1. Say which part you are raising and which line of its bar you are missing.
2. For anything a visitor sees, read [STATE.md](website-redesign/STATE.md) first and work on one surface at a time.
3. Run the part's check before you change anything, and keep the result.
4. Change one thing. Run the check again. If it did not help, undo it.
5. If a visitor would see the change, show Krish the rendered page through the review route in [AGENTS.md](../AGENTS.md).
6. Run the required gates in [CLAUDE.md](../CLAUDE.md), under Verification. A pull request runs them too. The two browser checks add about eight minutes to it (six measured on a busy computer, the rest set-up, estimated).
7. Do not add AI review panels to settle an argument. Krish asks for those (25 September 2026).
8. Write the result here with its date. A failure stays recorded as a failure.

## Focus on

- One real visitor's confirmed brief and one real purchase, end to end. Neither is on record, and cash collected has not moved since 4 December 2026 ([NOW.md](../NOW.md)).
- Judging the brief on many companies. On 17 December 2026 it was released once and then changed seven times (6c73320 to d45669d), from reads of a handful.
- Asking five leaders what the pages say. Every measure of the pages here is mechanical.
- Words that stopped being true. The brief changed on 17 December 2026, and two `/faq` answers and two failure messages still describe the old one.
- Finishing the feedback record: three of Krish's 119 notes are open, and none waits for his yes (27 December 2026).

## Avoid

- Reading a green `npm run qa:approved-routes` as quality. It proves files match a list, and 87 of the 158 changes from 12 November to 24 December 2026 rewrote that list.
- Polishing a page before asking whether it stays. `/case-studies` was finished on 15 November and retired on 28 November (4581999, 4351a76). `/ai-gtm` was reworked on 25 November and retired the same day as the other (0f7a074, 9f31939).
- Faking the database in a test about money. That is how the bank payment fault passed (9025dbd).
- Explaining the page on the page. Krish on one such line, 11 November 2026: "it adds too much page complexity" ([03_DESIGN_CONTRACT.md](03_DESIGN_CONTRACT.md)).
- Checks that read retired pages. The scripts named after prototypes in `scripts/qa` say nothing about the live site.

## Misses that became checks

| Date | What got through | What stops it now |
|---|---|---|
| 7 September 2026 | Short quotes no longer matched the full ones | `src/test/testimonials.test.ts` |
| 3 December 2026 | Headings ran together for a machine | `src/test/homepage-leadership-chapters.test.ts` |
| 9 December 2026 | A made-up test count and retired names on the site | `src/test/one-offer.test.ts` |
| 11 December 2026 | "Before you go" never showed on the homepage on a phone | `src/test/homepage-exit-navigation.test.tsx` |
| 17 December 2026 | The brief copied its own example | `src/test/brief-deep-read-core.test.ts` |
| 18 December 2026 | A tap lost after a drag in the two rooms | `scripts/qa/room-anchor-history-check.mjs`, after the merge |
| 21 December 2026 | A bank payment that would have been charged and not delivered | `src/test/kits.test.ts` |
| 21 December 2026 | A stalled brief, or a refused notice to Krish, lost in silence | `src/test/lead-recovery.test.ts` |
| 23 December 2026 | A pull request could add a font Krish banned | the `font-rule` job in `.github/workflows/approved-route-lock.yml` |
| 24 December 2026 | The plain-language check read two retired prototypes | `npm run qa:plain-language` reads the built pages |
| 24 December 2026 | Two required browser checks ran only when someone remembered | the `chromium-gate` job in the same workflow |
| 24 December 2026 | Recorded research was scored by eye | `npm run qa:fact-check-bench` |
| 11 November 2026 | A client described by the wrong industry | no check yet: only Krish knows |
| 21 December 2026 | The SQL tests in `supabase/tests` run only by hand | no check yet |
| 24 December 2026 | Two `/faq` answers and two failure messages described the old brief | no check yet: no test compares the words with the journey |
| 24 December 2026 | A section on the AI Brain page taller than a 1280 by 800 screen | no check yet: `npm run qa:section-heights` finds it and runs only by hand |

## Not live yet

**The line at `/line`.** A leader rings a number answered by software, and keeps up to three short lines in their own words. On 28 December 2026 the page, the function and the tables went live, and an invented leader opened a link and agreed on the live site; `src/test/mindmake-line-core.test.ts`, `src/test/line-page.test.tsx` and `supabase/tests/line.sql` pass, the last on a scratch database, where it caught each of 14 deliberate mistakes. The live job has read ElevenLabs without a fault since 12:42 UTC that day, but no real call has reached it. The field names it reads come from ElevenLabs' own published library (2.86.0). First fix: ring the line once, and compare what arrives with what `readConversation` expects.

**Company research for the fact-check module.** No buyer receives it: the module is sold without it, and it is not connected to checkout ([parts-research-next-steps.md](parts-research-next-steps.md)). Its test is a board update with three planted problems for each of three companies. The newest recorded runs, all from 18 November 2026, hold what is needed to catch 5 of 9: Duolingo 2, Auto Trader 2, Monzo 1. `npm run qa:fact-check-bench` gives that score, free. Do not connect it before nine of nine on two runs in a row, a mark proposed on 24 December 2026. First fix: keep reported figures as figures. Auto Trader's 13.9k forecourts sits only inside a sentence, so the module cannot compare it.

## Open

- **Krish:** say yes to making the 20 pairs, which calls paid services, then mark them. Rule on the two marks at the top of this page.
- **Krish:** approve one real card purchase and one by bank transfer.
- **Krish:** find five media leaders for the ten-second test.
- **Krish:** approve new words for the two `/faq` answers and the two failure messages, and a shorter Sprint section on the AI Brain page. A visitor would see all of them.
- **Krish:** decide whether GitHub should refuse a merge while a required check is red. That is a setting on `main`.
- **Next session, once Krish agrees the cost:** run the research again for the three companies.
- **Next session:** run the SQL tests on pull requests, on a throwaway database.
- **Next session:** `npm run qa:kits:capture` fails on a credit link smaller than 44 pixels ([NOW.md](../NOW.md)). Fixing it changes a page, so it needs Krish's eye.
- **Whoever has the iPhone and Android phone:** VoiceOver and TalkBack have never been run on this site.
