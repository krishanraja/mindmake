---
repo: krishanraja/mindmake
product: Mindmake
as_of: 2026-12-05
head: 43223c82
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

Mindmake is a small AI and commercial strategy practice run by Krish Raja. It
builds an AI brain for the people who shape creative work, culture and sport,
media first: a working system that holds their taste, standards, judgement and
memory. The headline turns through six lines and opens on **AI can copy almost
anything except your taste.** One door, **Build your AI brain** ("Put your
taste and judgement to work on your next call."), leads to the offers, AI
Immersion and the 30-day Sprint, priced privately; making, sharing and earning
from the work are what an AI brain leads to (28 November 2026, `/ai-gtm`
retired). The way in is **Start building your AI brain**. The publication, **Make Your Mind Up** at
https://makeyourmindup.ai, is for readers not ready yet. CTRL is the toolkit we
use with clients inside the Sprint; it has no signup, waitlist or standalone
use. The positioning was approved on 25 November 2026 and is live since PR
#337. The whole account is "Mindmake in one page" in
[00_NORTH_STAR.md](project-documentation/00_NORTH_STAR.md).

This repository is the site at https://mindmake.co and `project-documentation/`,
the numbered canon and the one source of truth for the business. Numbered documents own business truth;
[CLAUDE.md](CLAUDE.md) and [AGENTS.md](AGENTS.md) own how work is done here.

## Who it is for and why it matters for Mindmake

This is Mindmake itself, so the buyer is the canon's buyer: a person who shapes
creative work, culture or sport and can move a decision on their own, such as a
publisher, commissioning editor, creative producer or studio owner. Media comes
first, then entertainment, sport, arts and creative businesses; the people who
make the calls first, the people who make the work second. Music is outside v1.
[00_NORTH_STAR.md](project-documentation/00_NORTH_STAR.md) and
[01_CANON.md](project-documentation/01_CANON.md) own buyers, offers, claims and
approved copy; read them before writing anything public. The site is the front
door to both doors and to the proof, so every public word here is a claim the
business stands behind. Everything in `never_publish` above stays off it.

## Where it is right now (as of 2026-12-05)

<!-- north-star-state {"week_of":"2026-11-30","week_target":"private","current":"private","current_as_of":"2026-12-04","current_source":"Control Center revenue_events (Stripe, account mindmaker_llc), read-only","urgency":5,"urgency_reason":"no movement in 14 days (0% of this week's target)"} --> **North Star number: U5, stalled.** Cash collected by Mindmake, trailing 4 weeks: at 0% of this week's target (figures private). Everything else pauses unless it moves the number.

The approved R3 homepage and companion surfaces are live at https://mindmake.co.
The canonical live deployment, rollback, backend versions and evidence limits
are in [06_CURRENT_STATE.md](project-documentation/06_CURRENT_STATE.md).
Do not repeat deployment journals here. History lives only in
[history/LOG.md](project-documentation/history/LOG.md).

Keep the accepted composition, copy, imagery, controls and responsive choices.
Between the R3 opening and the footer the homepage carries "Every new
technology asks us to change how we think." (the four eras), "Ways an AI
brain can level you up." (nine tilt cards that turn over: one per wish, then
three for the business), "In their words." (the client quotes, the count and
the logo rail) and "We build yours with you in 30 days." (one client voice,
"Start your brief" and "Inside an AI brain →"); nothing on the homepage pins.
Since 2 December 2026 (Krish) the homepage runs the eras, "What AI without a
brain will do to your judgement." (five curtained cards), the ways cards and one closing
section (the 30 days, the quotes and the logo rail), and every way forward
leads to `/ai-brain`, which closes on the brief or the publication: one
journey.
`/ai-brain` has the homepage's sheets, the hero film, headlines that rise as
they arrive, and the AI brain in 3D beside the words, lighting the part each
passage is about. `/case-studies` and `/ai-gtm` retired on 28 November 2026
(redirects to `/#ways` and `/ai-brain`). The menu is Home and Build your AI brain
(2 December 2026). Stories are grouped by six wishes:
eighteen use cases and twelve labelled illustrative examples. One motion system
runs site-wide. `/new-age-leadership` keeps its pinned chapters. Generate the
adapter from the immutable R3 source, never reconstruct it from older
components.

Since 26 October 2026 the brief takes 8 clicks from the homepage hero to
"Check your email." and sends the code before the research behind it. The last
end-to-end delivery proof (verification, visitor and operator INBOX delivery,
persistence, one due follow-up and a downloaded brief) is from 24 September
2026; a code confirmed by a person since the 26 October function deploy is not
yet recorded. That proof is not permission for additional sends.

A live discoverability readback on 26 October 2026 passed on all 36 routes and
42 metadata assets.

## What changed recently

- 2026-12-03: the daily AI price recorder was repaired in code, not deployed. It
  read an endpoint and field names Artificial Analysis no longer documents, took
  only the first page and overwrote the day, so every price and score it stored
  would have been null; why the table is empty is suspected, not proven, because
  this repository's Supabase project was not reachable from the session (#372).
  It now posts four series to Control Center's trend store, and a new
  brief-pressure-counts function plus an unapplied migration keep daily
  AI-pressure counts (3 and over) before the retention purge. A backfill mode
  re-posts stored snapshots, at most 10 days a request, never calling
  Artificial Analysis and never writing a row (#375). Homepage rows now read as
  words to crawlers and `textContent`, which had seen "brainwill" (#374). The
  judgement section is "What AI without a brain / will do to your judgement."
  (#373). Receipts: [history/LOG.md](project-documentation/history/LOG.md).
- 2026-12-03: the homepage hero keeps one way in, its door, filled mint; "Your AI
  brain" joins the masthead once the door scrolls away (#371). Krish: two
  buttons "do exactly the same thing". Curtains lift once their card is
  two-thirds up, 0.14s after the fill begins (it was 1.1s). `/onboarding` is
  served by rewrite from the client onboarding tool, signed link only, noindex
  (#370). Receipts: [history/LOG.md](project-documentation/history/LOG.md).
- 2026-12-02: one journey, homepage to `/ai-brain` to the brief or the
  publication; a new section, "What AI is doing to your judgement."; elastic
  touch on every card; the 30 days and the client words fold into one section
  (#362 to #368). Krish: "There should be literally only one journey possible
  for the user now."
- 2026-12-01: the two unlisted AI Brain rooms (Vision, Creative) are released
  by link only and share one mobile sheet; both Brain Food games use the Make
  Your Mind Up mark; the homepage exit offer fires only on a sustained desktop
  mouse departure (#356 to #361).
- 2026-11-28 (merged): the ways cards and the client words on the homepage, `/case-studies`
  and `/ai-gtm` retired, one door, the trimmed menu, and `/ai-brain` rebuilt
  with its film playing and the 3D brain. Detail in
  [history/LOG.md](project-documentation/history/LOG.md).
- 2026-11-25 to 26: the creative repositioning (PRs #337 to #343, merge
  `19c81d25` on 26 November) is live. New headline, audience, door names and
  copy across `/`, `/ai-brain` and `/ai-gtm`; stories grouped by six wishes
  with twelve labelled examples; one motion system; the cookie notice docks under the masthead on phones again
  (Krish's 24 October ruling). Browser verification on main passed in Chromium,
  Firefox and WebKit (run 45755491040 on `19c81d25`). Detail:
  [06_CURRENT_STATE.md](project-documentation/06_CURRENT_STATE.md).

## What is next and what is waiting on Krish

- Brain modules, 20 November: live and on sale at mindmake.co/brain-modules
  ($59 one-off, eight modules, Claude Desktop only, ticked before buying).
  Checkout takes every payment method; `MAKEMYMINDUP` (one free module) and
  `MAKEMYMINDUP-FOREVER` (every module) are permanent codes for the member's
  own address. Membership is read live from Stripe's Substack subscriptions
  (founding or paid) with `kit_members` as override; Krish's four addresses are
  unlimited. After paying: thank-you page, designed receipt email, one-click
  install page (`/brain-modules/download`, a `.mcpb` the buyer opens in Claude
  Desktop). Lead magnets: "Measure your AI judgement" and the brain modules,
  both on `/2-minute-ai-upgrade-toolkit`. Merged and deployed; not yet proven by
  a real card purchase, a clean-machine install, or the Substack welcome emails
  (Cowork). Held claims for brand-new members need a manual `kits-members`
  recheck until a scheduled one is built. The module code lives in the private
  mindmake-kits repository. Detail: `now-notes/2026-11-20-brain-modules-live.md`.

- Physical iPhone VoiceOver and Android TalkBack have never been run. The
  owner's exception covered the 24 September 2026 release only; every release
  since shipped without them.
- Search-console ownership, indexing, ranking and AI citation outcomes are not
  established by technical checks. Require fresh evidence for those claims.
- Dependency advisories remain upgrade work, not a clean audit.
- The 4000+ attendance count Krish approved on 26 September 2026
  (`04_PROOF.md`) still needs its section 6 evidence trail compiled before the
  figure is used anywhere beyond the approved line above the brand grid on
  `/case-studies`.
- In play: CTRL, now framed as the toolkit used with clients inside the Sprint
  (25 November 2026), and the first outreach drafts (a post, a note to his network, a Make Your Mind Up
  sign-off), each waiting for his yes to that exact send.
- Closeout notes of 15 November to 3 December are folded; earlier detail is in
  git history under `now-notes/`.
- Waiting on Krish, AI trend recording: approve deploying `aa-price-snapshot`
  and `brief-pressure-counts` and applying
  `20261203120000_mindmake_brief_pressure_counts.sql`, after the Vault secret
  and the function secrets are set; then read back the first day's rows. After
  that, approve the backfill for 2026-08-28 to 2026-11-04 in seven requests of
  up to 10 days, a minute apart, all on one UTC day so a repeat is a duplicate.
  Nothing here is deployed or run.
- Next: Change 3, the brief names one thing AI could carry in the reader's
  own week, shown rendered before it is built
  ([STATE.md](project-documentation/website-redesign/STATE.md), "Open").
- Waiting on Krish: a rendered mock of the corroborated company read and one
  name for the lead-brief deliverable, before that second release is built
  (`LEAD-BRIEF-INTELLIGENCE-001`, `LEAD-BRIEF-DELIVERABLE-001` in the feedback
  ledger), and one brief started and confirmed on a phone, the end-to-end
  proof of the 26 October deploy. The code of 14:33 UTC that day came from a
  speed test, not a brief, and expired unused. Also: confirm a fresh SendLinks
  link opens at `https://mindmake.co/l/<link>` on his phone.

No new public prices, durations, claims, sections or routes without scope.
Do not ask the owner to reapprove settled selections or quietly choose new ones.
- North Star check (2026-12-03): holds.

## Read next

0. [North Star](project-documentation/00_NORTH_STAR.md): the Horizon every
   session works toward; only Krish changes it.
1. [Documentation index](project-documentation/README.md): numbered commercial,
   design, proof, lead and deployment owners. Private fields stay private.
2. [Accepted release state](project-documentation/website-redesign/STATE.md):
   exact approved surface and current verification requirements.
3. [AGENTS.md](AGENTS.md) and [CLAUDE.md](CLAUDE.md): repository execution guards.
4. [06_CURRENT_STATE.md](project-documentation/06_CURRENT_STATE.md): verified
   live identity, backend and open limits.

## Do not trust

- [history/ARCHIVE.md](project-documentation/history/ARCHIVE.md) and anything
  quoted from it: superseded originals, kept verbatim as evidence, never
  current guidance.
- The frozen route-lock manifests r1 to r48 and
  `quality/website-redesign/homepage-handoff.v1.json` as a description of
  today's page: they are history and a recovery baseline.
- `project-documentation/homepage-redesign/`: every file there is history.
  `ROUTE-CONTINUITY-R3.md` is a byte-locked snapshot of 17 September 2026 that
  older manifests hash; it says there is no `/about` route and names retired
  labels, and none of that is current.
- The dated evidence files in `project-documentation/website-redesign/`
  (`RELEASE-2026-09-24.md`, `BACKEND-RELEASE-EVIDENCE-2026-09-24.md`) as
  today's state: they are receipts of their date.
- A build, an exit code or a screenshot alone as proof of behaviour, and an
  older receipt relabelled as new verification.
- Prices, durations, dates or availability from memory. The canon and the live
  source own them, and most of them are never published.
