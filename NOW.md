---
repo: krishanraja/mindmake
product: Mindmake
as_of: 2026-12-16
head: 8543171b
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

This is Mindmake itself, so the buyer is the canon's buyer, the same on all
three doors (Ruling, Krish, 2026-12-08): the commercial or operating leader of a
media, entertainment, sport or creative business who owes the board an AI
position. Readers of the publication may be broader. Media comes
first, then entertainment, sport, arts and creative businesses; the people who
make the calls first, the people who make the work second. Music is outside v1.
[00_NORTH_STAR.md](project-documentation/00_NORTH_STAR.md) and
[01_CANON.md](project-documentation/01_CANON.md) own buyers, offers, claims and
approved copy; read them before writing anything public. The site is the front
door to both doors and to the proof, so every public word here is a claim the
business stands behind. Everything in `never_publish` above stays off it.

## Where it is right now (as of 2026-12-16)

<!-- north-star-state {"week_of":"2026-11-30","week_target":"private","current":"private","current_as_of":"2026-12-04","current_source":"Control Center revenue_events (Stripe, account mindmaker_llc), read-only","urgency":5,"urgency_reason":"no movement in 14 days (0% of this week's target)"} --> **North Star number: U5, stalled.** Cash collected by Mindmake, trailing 4 weeks: at 0% of this week's target (figures private). Everything else pauses unless it moves the number.

The approved R3 homepage and companion surfaces are live at https://mindmake.co.
The canonical live deployment, rollback, backend versions and evidence limits
are in [06_CURRENT_STATE.md](project-documentation/06_CURRENT_STATE.md).
History lives only in [history/LOG.md](project-documentation/history/LOG.md).

Keep the accepted composition, copy, imagery, controls and responsive choices.
Since 2 December 2026 (Krish) the homepage between the R3 opening and the footer
runs the eras, "What AI without a brain will do to your judgement.", the ways
cards and one closing section; every way forward leads to `/ai-brain`, which
closes on the brief or the publication: one journey.
`/ai-brain` has the homepage's sheets, the hero film and the AI brain in 3D.
`/case-studies` and `/ai-gtm` retired on 28 November 2026 (redirects to `/#ways`
and `/ai-brain`). The menu is Home and Build your AI brain. Stories are grouped
by six wishes: eighteen use cases and twelve labelled illustrative examples.
`/new-age-leadership` keeps its pinned chapters. Generate the adapter from the
immutable R3 source, never reconstruct it from older components.

Since 26 October 2026 the brief takes 8 clicks from the homepage hero to
"Check your email." and sends the code before the research behind it. The last
end-to-end delivery proof is from 24 September 2026; a code confirmed by a person
since the 26 October deploy is not recorded. It is not permission for more sends.

`src/lib/offer.ts` is the one home for the offer's words (wave 1, #381), and
`/.well-known/offer.json` is built from it with `buyer_line` null until Krish
rules it public. Since 10 December it also holds the offer as it is spoken
(`OFFER_SPOKEN`): an embedded AI chief of staff, trust before price; no page
renders it yet. `/talk` is an unlisted page (#382, noindex, in no sitemap or
link) whose one action opens the brief. Every switch is still off
(`TALK_PRIMARY_MODE` "brief", `TALK_DIRECT_ON`, `TALK_LINK_ON`,
`AI_BRAIN_OFFER_ON`, `AUDIT_HANDOFF_ON`, `AUDIT_READ_LINE_ON`); `PAYER_LEAD`,
`REPLY_PROMISE` and `TALK_CALL_RETENTION_DAYS` are null. Unverified here:
whether the migrations are applied and the edge functions deployed (see Waiting).

The homepage "Before you go" sheet (the judgement audit and the brain modules)
also shows when a reader who has read past half the page scrolls back up, on a
phone too (#388). `/brain-modules` sells eleven modules at $59 with a worked
example each, and the two unlisted Brain rooms can be tried (#390). The price
snapshot work (Imaginarium, #393) is merged; its edge functions are deployed by
hand and the note below says what is gated.

## What changed recently

- 2026-12-15: AI answers (#395, #396). Every indexed page now has a Markdown
  copy (`/index.md`, `<path>.md`) written at build time from its own prerendered
  `<main>`; the build fails if a sentence is not on the page in order or a copy
  carries a machine-checkable never_publish word. llms.txt links each copy, and
  a root `middleware.ts` counts AI crawler visits (host, path and bot slug only)
  to Control Center, inert until `AEO_CRAWLER_TOKEN` is set in Vercel. The first
  version set the Node.js runtime and "made every request fail with
  MIDDLEWARE_INVOCATION_FAILED in production", so mindmake.co served 500s until
  production was rolled back; #396 moved it to Vercel's default runtime. Ruling
  (Krish, 2026-12-15): build them all and merge to main.

- 2026-12-14: Imaginarium (#393, #394). The Artificial Analysis price snapshot
  now keeps retrieval, recording and source times apart and reconciles trend
  acknowledgements. `aa-price-snapshot` (v18) and `brief-pressure-counts` (v5)
  are deployed by hand from main with JWT off; no retrieval was started. Rechecked:
  59 tests across the three affected files pass.
- 2026-12-11: the exit offer returns on scroll-back (#388). #357 had limited it
  to a desktop mouse leaving through the top, so "a phone never saw it". Ruling
  (Krish, 2026-12-11). The same day CI was red: the route smoke still expected
  `/ai-gtm` to go to `/?start=1` after its 28 November retirement (#389).
- 2026-12-10 to 12-11: `/brain-modules` rebuilt from the mock Krish approved,
  then three modules added beside the eight (#385, #386). Krish: "I dont like
  it being called a "Check" that does not seem worth $59", so actions say brain
  module. CTRL went into the privacy policy and terms (#387). The offer as it is
  spoken reached the canon and `offer.ts` (#384): "open ended and idea based, I
  dont want to hard pitch anyone".

## What is next and what is waiting on Krish

- Brain modules: live and on sale at mindmake.co/brain-modules ($59 one-off,
  eleven modules, Claude Desktop only). Membership is read live from Stripe's
  Substack subscriptions with `kit_members` as override. Not yet proven by a
  real card purchase, a clean-machine install or the Substack welcome emails.
  `qa:kits:capture` fails its 44px rule on the BuiltBy credit (older than this work).
- Physical iPhone VoiceOver and Android TalkBack have never been run. The
  owner's exception covered the 24 September 2026 release only; every release
  since shipped without them.
- Search-console, indexing, ranking and AI citation outcomes are not established
  by technical checks. Dependency advisories remain upgrade work.
- The 4000+ attendance count (`04_PROOF.md`) still needs its section 6 evidence
  trail compiled before it is used beyond the approved brand-grid line.
- In play: CTRL, now framed as the toolkit used with clients inside the Sprint
  (25 November 2026), and ten outreach notes (3 Gmail drafts, 7 LinkedIn) that
  Krish sends himself, 1 to 5 by 11 December and 6 to 10 by 15 December.
- Waiting on Krish (2026-12-10), each as his own yes. Wave 1 (#381): apply
  migrations `20261208120000_mindmake_lead_inbound.sql` and
  `20261209120000_follow_up_brief_ref.sql`; deploy `submit-mindmake-brief` first
  (the live one rejects fields it does not know), `send-follow-ups`,
  `kits-webhook` and `kits-members`; apply
  Control Center migration `20261231243000_mindmake_leads.sql` and set its two
  Mindmake settings; Stripe payment links set `talk_ref` or `ask_ref` metadata;
  rule the buyer line (public or null in `offer.json`), buyer groups, reply
  promise, payer lead, first-session fee, deliverable and Sprint credit, the
  day-14 and audit words, the privacy sentence on the sales row, the Vision and
  Creative rooms' presses; one synthetic day-14 proof send; one brief confirmed
  on his phone; Brain Food sending.
- Also waiting, from `/talk` and the `/ai-brain` offer: their words and the
  illustrative call record as a material change; `RULINGS.aiBrainOffer`; how
  many days a typed call is kept (`TALK_CALL_RETENTION_DAYS`, needs a purge job
  calling `private.mindmake_purge_talk_calls`); apply
  `20261210120000_mindmake_talk_requests.sql` and deploy `mindmake-personal-read`;
  whether a direct request confirms its email first; whether old buying routes
  redirect to `/talk` (turns on the three `TALK_*` switches together); a
  heading over the three calls; `RULINGS.firstSessionDeliverable`.
- Also waiting (2026-12-14): `aa-price-snapshot` and `brief-pressure-counts` are
  deployed; before the next retrieval, Control Center's trends receiver must be
  live, any backfill stopped and stored snapshots reconciled; verify the granted
  panel and a same-day replay. Still to apply:
  `20261203120000_mindmake_brief_pressure_counts.sql`, then approve the backfill.
- Also waiting (2026-12-10): which named offer the working session is,
  `RULINGS.sprintCreditPublic`, and the private rate card that has sat in
  `01_CANON.md` in this public repository since 20 November (Krish decides).
- Waiting (2026-12-15): set `AEO_CRAWLER_TOKEN` on the Vercel project, then read
  back `https://mindmake.co/ai-brain.md` for its `Content-Type` and `Link`
  headers. Unverified here: that production now runs the #396 fix.
- Next: compare audit and brain-module starts from the exit sheet in the week
  after release with the week before. Then Krish says yes or no to `/talk`'s
  words and the illustrative call record; then Change 3, the brief names one
  thing AI could carry in the reader's own week, shown rendered before it is
  built ([STATE.md](project-documentation/website-redesign/STATE.md), "Open").

No new public prices, durations, claims, sections or routes without scope.
Do not ask the owner to reapprove settled selections or quietly choose new ones.
- North Star check (2026-12-15): holds. Cash collected stays the number; the Markdown copies only move it through buyers who arrive from AI answers.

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
