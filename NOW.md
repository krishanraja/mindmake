---
repo: krishanraja/mindmake
product: Mindmake
as_of: 2026-12-30
head: 15f3ab97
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

## Where it is right now (as of 2026-12-30)

<!-- north-star-state {"week_of":"2026-12-28","week_target":"private","current":"private","current_as_of":"2026-12-28","current_source":"Control Center revenue_events (Stripe, account mindmaker_llc), read-only","urgency":5,"urgency_reason":"under 40% of the week's target two weeks running (0% now)"} --> **North Star number: U5, needs a new plan.** Cash collected by Mindmake, trailing 4 weeks: at 0% of this week's target, 100% to go (figures private). This number needs a new plan. The next step that moves it goes first, every time, and other building carries on.

The approved R3 homepage and companion surfaces are live at https://mindmake.co. The canonical live deployment,
rollback, backend versions and evidence limits are in
[06_CURRENT_STATE.md](project-documentation/06_CURRENT_STATE.md). History lives only in
[history/LOG.md](project-documentation/history/LOG.md).

Keep the accepted composition, copy, imagery, controls and responsive choices. Since 2 December 2026 (Krish) the
homepage between the R3 opening and the footer runs the eras, "What AI without a brain will do to your
judgement.", the ways cards and one closing section; every way forward leads to `/ai-brain`, which closes on the
brief alone: one journey. `/ai-brain` has the homepage's sheets, the hero film and the AI brain in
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
#418 to #421). Every indexed page has a Markdown copy for AI assistants (#395).

`src/lib/offer.ts` is the one home for the offer's words (wave 1, #381), and `/.well-known/offer.json` is built
from it with `buyer_line` null until Krish rules it public. It also holds the offer as it is spoken
(`OFFER_SPOKEN`): an embedded AI chief of staff, trust before price. `REPLY_PROMISE`, `TALK_CALL_RETENTION_DAYS`
(90) and `TALK_PRIMARY_MODE` ("direct") are set; `PAYER_LEAD` is null and `AI_BRAIN_OFFER_ON` and
`AUDIT_READ_LINE_ON` are off; `AUDIT_HANDOFF_ON` is on since 30 December 2026. The wave 1, note and price-count migrations are applied and
their functions deployed (read back 17 December 2026, see 06).

`/brain-modules` sells eleven modules at $59
with a worked example each, and the two unlisted Brain rooms can be tried (#390).

**Commercial recovery.** A brief can resume in the same tab after an interrupted submission.
The module receipt distinguishes a recorded order from a sent email. The functions behind both were
read back live on 30 December 2026. Check [backend status](project-documentation/06_CURRENT_STATE.md#commercial-recovery)
before promising either outcome. Use the [recovery procedure](project-documentation/07_DEPLOY_RUNBOOK.md#commercial-recovery)
before resending anything. The next proof is one accepted brief and one fulfilled purchase through
the deployed functions. Keep inbox delivery, installation and cash evidence separate.

## What changed recently

- 2026-12-26: three releases, with Krish's yes. Weekly module counts for Control Center (#446, migration
  20261226190000) and the step from an approved kit to an answer page (#447) are live, and the first page from a kit
  (#449) went live with its time recorded (#451). The 36 share pictures are redrawn in Mindmake's own fonts (#450);
  LinkedIn may show old ones for a while. Chromium failed on main once on the Creative Brain page ("Transition was
  skipped"): the script that ignores a declined fade stood below the stylesheet, so the fade could fail first; it now
  stands above it, and the history check holds the stylesheet back five seconds on every run (#452). Krish ruled the
  internal rates and client engagement records out of this public repository; older versions in git still hold them
  and `src/test/private-terms.test.ts` stops their return (#455). The outreach rule in the canon now allows named,
  researched people, one email and at most one follow-up (#454).
- 2026-12-27: Krish said "Yes" on his 35 finished website requests: 18 accepted, 15 closed as replaced, and the last
  two done on his word ("Put both fixes live"): the last section of `/ai-brain` fits one screen and `/brain-modules`
  has no italic text (#459). The hours in a Sprint and the number of clients taken at once left the public files
  (#460). On main, the Safari check now ends as cancelled, "Safari check not run", when no Mac takes the job (ten of
  22 runs had none), and lets the 3D brain finish loading before it leaves the page (#457, #461).
- 2026-12-28: the private line is live (#463, #465). A leader with a private link agrees at `/line`, rings a number
  answered by software, and keeps, changes or leaves out up to three short lines in their own words. Krish approved it
  that day and added the one exception to the North Star's line about chatbots. Finished calls are read from
  ElevenLabs every ten minutes; a daily check fails if that stops, and a stop shorter than 28 days loses nothing. No
  real call has come in yet, and WhatsApp is not offered: it needs Krish's sign-in with Meta inside ElevenLabs.
- 2026-12-28: the brief is written in whole sentences and from how the business is doing (#464, #466 to #469). Ruling
  (Krish, 2026-12-28): briefs are fuller pitches that know the business and its problems. Two more searches per
  read, a stronger model for the brief, and choices built on the same research; code refuses invented numbers and
  painful subjects. Live reads of five companies took about 5 s and each brief 7.5 to 9.6 s. One later brief carried a
  stock paragraph that did not fit; a retry now repairs only the broken line.

- 2026-12-30: the documents, the site and the server functions tell one story. The questions page, four answer pages,
  the brain modules shop, two failure messages, privacy and terms now say what is live (Ruling, Krish: "Yes, all of
  them"), and an unknown address shows the site's own page. The four one-week tests run again 5 to 11 January.

## What is next and what is waiting on Krish

- Brain modules: live and on sale at mindmake.co/brain-modules ($59 one-off, eleven modules, Claude Desktop
  only). Membership is read live from Stripe's Substack subscriptions with `kit_members` as override. Not yet
  proven by a real card purchase, a clean-machine install or the Substack welcome emails. `qa:kits:capture`
  fails its 44px rule on the BuiltBy credit (older than this work).
- Physical iPhone VoiceOver and Android TalkBack have never been run. The owner's exception covered the 24
  September 2026 release only; every release since shipped without them.
- Search-console, indexing, ranking and AI citation outcomes are not established by checks.
- The 4000+ attendance count (`04_PROOF.md`) still needs its section 6 evidence trail compiled before it is used
  beyond the approved brand-grid line.
- Story loop: CTRL's day-30 consent step is live and content-engine's `sprint_pattern` source is merged (both read
  22 December). It waits on a finished Sprint; links that carry a story use `src=story-s<nn>`.
- The docs steward pushed straight to main on 22 December. It leaves a `steward/*` branch when its own checks
  refuse a run or its push to main fails because main moved; six from 14 to 20 December remain, and are deleted on
  Krish's yes.
- Quality manual (24 December): Krish's yes is needed to make the 20 pairs of briefs in `quality/brief-judging/`
  (paid services).
- Krish deletes the Google Analytics rule that makes a `brief_submit` from every page view, checks that the
  `brief_route` and `brief_step` dimensions exist, and says where a retainer is recorded. Growth-mindmake reads the
  first kit page's live time before the research run of 3 January.
- Waiting on Krish, each as its own yes. Wave 1 (#381): Control Center's leads table is already live (applied 9
  December, read back 22 December), so nothing is left to apply there. Whether its two Mindmake settings are set was not
  checked. A Stripe payment link made for a lead must carry that lead's `talk_ref` or `ask_ref` in its payment
  intent metadata. Rule the buyer line (public or null in `offer.json`), buyer groups, payer lead,
  first-session fee, deliverable and Sprint credit, the day-14 and audit words, the privacy sentence on the
  sales row, the Vision and Creative rooms' presses; one synthetic day-14 proof send; one brief confirmed on Krish's
  phone; Brain Food sending.
- Also waiting (2026-12-17): the brief's new words as a material change: the fallback and error lines from #404,
  the deep read's labels and C-17 and C-18 lines, the C-15 line now using the case study's approved heading, and
  the brief's writing rules; `RULINGS.aiBrainOffer`; a heading over the three calls;
  `RULINGS.firstSessionDeliverable`.
- Also waiting (raised 2026-12-14, not rechecked 2026-12-30): `aa-price-snapshot` and `brief-pressure-counts` are deployed and `20261203120000`
  is applied; before the next retrieval, Control Center's trends receiver must be live, any backfill stopped and
  stored snapshots reconciled; verify the granted panel and a same-day replay; then approve the backfill.
- Unresolved in the record (raised 2026-12-10): which named offer the working session is, and
  `RULINGS.sprintCreditPublic` (Krish decides). `01_CANON.md` and `04_PROOF_RECORDS.md` say where the internal rates
  and engagement records went.
- First real visitor's brief: none confirmed is on record. When one arrives Krish replies within two working
  days; the operator digest email is the proof. The comparison of brief starts and notes, week of 17 December
  against the week before, is due from 24 December, by any session that can read Plausible.
- Read the first daily `send-follow-ups` log after 22 December, and the first real bank payment for a module.
- Waiting on Krish (2026-12-28): ring the private line once from his own private link and say where it misunderstood
  him or sounded wrong; read his own live brief on mindmake.co and say whether it is the right depth.
- Next: Krish sends the ten outreach notes already on the actions ledger (three Gmail drafts, seven LinkedIn
  messages), starting with note 1, due 11 and 15 December and still open on 21 December. Done when all ten are
  ticked and the three Gmail sends show. Nothing else here is closer to a first conversation, a paid session and the
  number.

No new public prices, durations, claims, sections or routes without scope. Do not ask the owner to reapprove
settled selections or quietly choose new ones.
- North Star check (2026-12-30): holds.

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
