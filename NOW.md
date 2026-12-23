---
repo: krishanraja/mindmake
product: Mindmake
as_of: 2026-12-23
head: 0aac7226
lifecycle: live
production_url: https://mindmake.co
state_doc: project-documentation/06_CURRENT_STATE.md
history_log: project-documentation/history/LOG.md
truth_files: []
authority_order: [project-documentation/00_NORTH_STAR.md, project-documentation/01_CANON.md, project-documentation/02_PUBLICATION.md, project-documentation/03_DESIGN_CONTRACT.md, project-documentation/04_PROOF.md, project-documentation/04_PROOF_RECORDS.md, project-documentation/05_LEAD_DELIVERY_SPEC.md, project-documentation/06_CURRENT_STATE.md, project-documentation/07_DEPLOYMENT.md, project-documentation/07_DEPLOY_RUNBOOK.md]
steward: https://github.com/krishanraja/ai-harness/blob/main/docs/steward/RUNBOOK.md
never_publish: [the private price and the internal rate card, the cash floor and the volume ceiling, the internal budget anchors, any proof duration beyond the public 30-day shape, the internal month shape and hour envelope, client names outside the consented proof set, anything in 04_PROOF_RECORDS.md, the buyer archetype and its name, the private routing observation, the internal sales wedge, the method's name, availability or a start date, deployment ids, the Supabase project id, credential and secret names, the operator's mailbox address]
---
# Mindmake: current handoff

## What it is

Mindmake is a small AI and commercial strategy practice run by Krish Raja. It builds an AI brain for the people
who shape creative work, culture and sport, media first: a working system that holds their taste, standards,
judgement and memory. The headline turns through six lines and opens on **AI can copy almost anything except
your taste.** One door, **Build your AI brain** ("Put your taste and judgement to work on your next call."),
leads to the offers, AI Immersion and the 30-day Sprint, priced privately; making, sharing and earning from the
work are what an AI brain leads to (28 November 2026, `/ai-gtm` retired). The way in is **Start building your AI
brain**. The publication, **Make Your Mind Up** at https://makeyourmindup.ai, is for readers not ready yet. CTRL
is the toolkit we use with clients inside the Sprint; it has no signup, waitlist or standalone use. The
positioning was approved on 25 November 2026 and is live since #337. The whole account is "Mindmake in one page" in
[00_NORTH_STAR.md](project-documentation/00_NORTH_STAR.md).

This repository is the site at https://mindmake.co and `project-documentation/`, the numbered canon and the one
source of truth for the business. Numbered documents own business truth; [CLAUDE.md](CLAUDE.md) and
[AGENTS.md](AGENTS.md) own how work is done here.

## Who it is for and why it matters for Mindmake

This is Mindmake itself, so the buyer is the canon's buyer, the same on all three doors (Ruling, Krish,
2026-12-08): the commercial or operating leader of a media, entertainment, sport or creative business who owes
the board an AI position. Readers of the publication may be broader. Media comes first, then entertainment,
sport, arts and creative businesses; the people who make the calls first, the people who make the work second.
Music is outside v1. [00_NORTH_STAR.md](project-documentation/00_NORTH_STAR.md) and
[01_CANON.md](project-documentation/01_CANON.md) own buyers, offers, claims and approved copy; read them before
writing anything public. The site is the front door to the offers and to the proof, so every public word here is
a claim the business stands behind. Everything in `never_publish` above stays off it.

## Where it is right now (as of 2026-12-23)

<!-- north-star-state {"week_of":"2026-12-21","week_target":"private","current":"private","current_as_of":"2026-12-21","current_source":"Control Center revenue_events (Stripe, account mindmaker_llc), read-only","urgency":5,"urgency_reason":"no movement since 2026-12-04, more than 14 days (0% of this week's target)"} --> **North Star number: U5, stalled.** Cash collected by Mindmake, trailing 4 weeks: at 0% of this week's target, so short by all of it (figures private; Control Center's daily refresh of 21 December 2026 found no change since 4 December). Everything else pauses unless it moves the number.

The approved R3 homepage and companion surfaces are live at https://mindmake.co. The canonical live deployment,
rollback, backend versions and evidence limits are in
[06_CURRENT_STATE.md](project-documentation/06_CURRENT_STATE.md). History lives only in
[history/LOG.md](project-documentation/history/LOG.md).

Keep the accepted composition, copy, imagery, controls and responsive choices. Since 2 December 2026 (Krish) the
homepage between the R3 opening and the footer runs the eras, "What AI without a brain will do to your
judgement.", the ways cards and one closing section; every way forward leads to `/ai-brain`, which closes on the
brief or the publication: one journey. `/ai-brain` has the homepage's sheets, the hero film and the AI brain in
3D. `/case-studies` and `/ai-gtm` retired on 28 November 2026 (redirects to `/#ways` and `/ai-brain`). There is
no menu: every masthead carries the next step and "Toolkit" (16 December). Stories are grouped by six wishes:
eighteen use cases and twelve labelled illustrative examples. `/new-age-leadership` keeps its pinned chapters.
Generate the adapter from the immutable R3 source, never reconstruct it from older components.

Since 17 December 2026 the brief is three screens: the work email, a deep read of the person and their company
with three choices written for them, then a brief "From Krish" on screen at once, with Send it to me (a confirm
link; nothing reaches Mindmake until the visitor presses Confirm), Save and the note ("I'll reply myself within
two working days."). `/talk` redirects to `/?talk=1`, which opens the note. Price stays out until the buyer
raises it (Ruling, Krish, 2026-12-17). Proven end to end on Krish's own mailbox and by live reads of an outside
company and a named leader there (read about 5 s, brief about 3 s); a real visitor's confirmed brief is not yet
recorded. How it works is in [05_LEAD_DELIVERY_SPEC.md](project-documentation/05_LEAD_DELIVERY_SPEC.md), "The
deep read"; versions and limits in 06.

Vision Brain and Creative Brain open from the homepage artwork (18 December,
#418 to #421). Every indexed page has a Markdown copy for AI assistants (#395;
`/ai-brain.md` read back 21 December). The AI Brain film plays on macOS WebKit
again (#429), and all four browser jobs passed on main on 20 December.

`src/lib/offer.ts` is the one home for the offer's words (wave 1, #381), and `/.well-known/offer.json` is built
from it with `buyer_line` null until Krish rules it public. It also holds the offer as it is spoken
(`OFFER_SPOKEN`): an embedded AI chief of staff, trust before price. `REPLY_PROMISE`, `TALK_CALL_RETENTION_DAYS`
(90) and `TALK_PRIMARY_MODE` ("direct") are set; `PAYER_LEAD` is null and `AI_BRAIN_OFFER_ON`,
`AUDIT_HANDOFF_ON` and `AUDIT_READ_LINE_ON` are off. The wave 1, note and price-count migrations are applied and
their functions deployed (read back 17 December 2026, see 06).

The homepage "Before you go" sheet (the judgement audit and the brain modules) also shows when a reader who has
read past half the page scrolls back up, on a phone too (#388). `/brain-modules` sells eleven modules at $59
with a worked example each, and the two unlisted Brain rooms can be tried (#390). The price snapshot work
(Imaginarium, #393) is merged; its edge functions are deployed by hand and the note below says what is gated.

## What changed recently

- 2026-12-21: buyers and leads were being lost in silence, and #432 closed the gaps. A brain module paid for by
  bank transfer failed in the database function, which knew only card payments, so the buyer would have been
  charged and given nothing; a brief whose research stalled answered "in progress" until purged; a refused
  operator email was never retried; the confirm page said a refused brief was on its way. Each now recovers or
  answers honestly. Live since 22 December, both migrations and four functions, with Krish's yes (06). The same
  change cleared 21 dependency advisories, 28 down to 7; on 22 December vitest 4.1.12 took it to 5 and
  react-router-dom 7.18.8 to 3, sharp 0.35.6 to 2 and vite 6.4.6 to none (#438, #440, #441); `npm audit` now finds nothing. Vite 8 waits on a decision to drop older Safari and Chrome.
- 2026-12-22: the Chromium check on main failed after #433 on the two Brain rooms ("Transition was skipped"). The
  merge had changed only the test runner; the fault was older and came and went: Chromium can decline the fade
  between rooms before `pagereveal`, so it surfaced as an uncaught page error. Visitors saw no difference. Both
  rooms now ignore exactly those two messages, and `scripts/qa/room-anchor-history-check.mjs` proves both halves
  (#434).
- 2026-12-21: every document checked against the code and the live site. The README still sold a second door
  that retired on 28 November, and three documents still described a menu that went on 16 December. Ten closeout
  notes folded here, kept in `project-documentation/history/now-notes/`.
- 2026-12-20: the route checks had no green run on main from 14 December until that afternoon (five red runs that
  day); they now test the masthead and footer people see (#424 to #428). WebKit on macOS stopped responding when the opening film
  loaded; offering the existing MP4 first fixed it (#429).
- 2026-12-17: the story loop, a finished Sprint back to content, is merged with every switch off (#403). Krish
  approved the day-30 consent words that day.
- 2026-12-17: the brief in three screens with a confirm link and the note (#404), then the deep read of the
  person and their company (#406), and fixes forward from live reads (#408 to #414): sharper sector, tags and
  news, the brief mended line by line, the career row fitting a phone, plainer wording written from outside the
  company, and time budgets under the page's limits. Rulings (Krish, 2026-12-17): the note as the conversion
  path, the two-working-day reply, 90 days for a call's text, and price kept out until asked. The operator
  mailbox moved to the new address on Krish's instruction.

## What is next and what is waiting on Krish

- Brain modules: live and on sale at mindmake.co/brain-modules ($59 one-off, eleven modules, Claude Desktop
  only). Membership is read live from Stripe's Substack subscriptions with `kit_members` as override. Not yet
  proven by a real card purchase, a clean-machine install or the Substack welcome emails. `qa:kits:capture`
  fails its 44px rule on the BuiltBy credit (older than this work).
- Physical iPhone VoiceOver and Android TalkBack have never been run. The owner's exception covered the 24
  September 2026 release only; every release since shipped without them.
- Search-console, indexing, ranking and AI citation outcomes are not established by technical checks.
- The 4000+ attendance count (`04_PROOF.md`) still needs its section 6 evidence trail compiled before it is used
  beyond the approved brand-grid line.
- Missed: ten outreach notes were due from Krish by 11 December (1 to 5) and 15 December (6 to 10). All ten were
  still open on the actions ledger on 21 December. Recovery is the Next line below.
- Story loop: CTRL's day-30 consent step is live and content-engine's `sprint_pattern` source is merged (both read
  22 December). It waits on a finished Sprint; links that carry a story use `src=story-s<nn>`.
- Read the log of the first daily `send-follow-ups` run after 22 December, and the first real bank payment for a
  module when one arrives; neither has happened yet.
- Crawler counts are on: Control Center holds mindmake.co visits for every day from 15 December (read
  there on 22 December), so that setup is done. They count visits, not citations.
- The docs steward pushed straight to main on 22 December. It leaves a `steward/*` branch when its own checks
  refuse a run or its push to main fails because main moved; six from 14 to 20 December remain, and are deleted on
  Krish's yes. Opening those as pull requests would need Krish to allow it in Settings, Actions, General.
- Private advisory discovery prompts are drafted (#424); each waits for one private evidence reference to be
  reviewed by its decision owner.
- 38 feedback-ledger rows wait on Krish, 35 of them built (06, "Open work"); one message accepting them clears
  those 35.
- Waiting on Krish, each as its own yes. Wave 1 (#381): Control Center's leads table is already live (applied 9
  December, read back 22 December), so nothing is left to apply there. Whether its two Mindmake settings are set was not
  checked. A Stripe payment link made for a lead must carry that lead's `talk_ref` or `ask_ref` in its payment
  intent metadata. Rule the buyer line (public or null in `offer.json`), buyer groups, payer lead,
  first-session fee, deliverable and Sprint credit, the day-14 and audit words, the privacy sentence on the
  sales row, the Vision and Creative rooms' presses; one synthetic day-14 proof send; one brief confirmed on Krish's
  phone; Brain Food sending.
- Control Center's lead sweep may have read the 17 December test briefs and note before they were deleted; clear
  them there if they show.
- Also waiting (2026-12-17): the brief's new words as a material change: the fallback and error lines from #404,
  the deep read's labels and C-17 and C-18 lines, the C-15 line now using the case study's approved heading, and
  the brief's writing rules; `RULINGS.aiBrainOffer`; a heading over the three calls;
  `RULINGS.firstSessionDeliverable`.
- Also waiting (2026-12-14): `aa-price-snapshot` and `brief-pressure-counts` are deployed and `20261203120000`
  is applied; before the next retrieval, Control Center's trends receiver must be live, any backfill stopped and
  stored snapshots reconciled; verify the granted panel and a same-day replay; then approve the backfill.
- Also waiting (2026-12-10): which named offer the working session is, `RULINGS.sprintCreditPublic`, and the
  private rate card that has sat in `01_CANON.md` in this public repository since 20 November (Krish decides).
- First real visitor's brief: none confirmed is on record. When one arrives Krish replies within two working
  days; the operator digest email is the proof. The comparison of brief starts and notes, week of 17 December
  against the week before, is due from 24 December, by any session that can read Plausible.
- Next: Krish sends the ten outreach notes already on the actions ledger (three Gmail drafts, seven LinkedIn
  messages), starting with note 1. Done when all ten are ticked and the three Gmail sends show. Nothing else on
  this page is closer to a first conversation, a paid session and the number.

No new public prices, durations, claims, sections or routes without scope. Do not ask the owner to reapprove
settled selections or quietly choose new ones.
- North Star check (2026-12-21): holds.

## Read next

0. [North Star](project-documentation/00_NORTH_STAR.md): the Horizon every session works toward; only Krish
   changes it.
1. [Documentation index](project-documentation/README.md): numbered commercial, design, proof, lead and
   deployment owners. Private fields stay private.
2. [Accepted release state](project-documentation/website-redesign/STATE.md): exact approved surface and current
   verification requirements.
3. [AGENTS.md](AGENTS.md) and [CLAUDE.md](CLAUDE.md): repository execution guards.
4. [06_CURRENT_STATE.md](project-documentation/06_CURRENT_STATE.md): verified live identity, backend and open
   limits.

## Do not trust

- [history/ARCHIVE.md](project-documentation/history/ARCHIVE.md) and anything quoted from it: superseded
  originals, kept verbatim as evidence, never current guidance.
- The frozen route-lock manifests r1 to r48 and `quality/website-redesign/homepage-handoff.v1.json` as a
  description of today's page: they are history and a recovery baseline.
- `project-documentation/homepage-redesign/`: every file there is history. `ROUTE-CONTINUITY-R3.md` is a
  byte-locked snapshot of 17 September 2026 that older manifests hash; it says there is no `/about` route and
  names retired labels, and none of that is current.
- The dated evidence files in `project-documentation/website-redesign/` (`RELEASE-2026-09-24.md`,
  `BACKEND-RELEASE-EVIDENCE-2026-09-24.md`) as today's state: they are receipts of their date.
- A build, an exit code or a screenshot alone as proof of behaviour, and an older receipt relabelled as new
  verification.
- Prices, durations, dates or availability from memory. The canon and the live source own them, and most of them
  are never published.
