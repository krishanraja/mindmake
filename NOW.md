---
repo: krishanraja/mindmake
product: Mindmake
as_of: 2026-12-14
head: 7a44d6d5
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

## Where it is right now (as of 2026-12-14)

<!-- north-star-state {"week_of":"2026-11-30","week_target":"private","current":"private","current_as_of":"2026-12-04","current_source":"Control Center revenue_events (Stripe, account mindmaker_llc), read-only","urgency":5,"urgency_reason":"no movement in 14 days (0% of this week's target)"} --> **North Star number: U5, stalled.** Cash collected by Mindmake, trailing 4 weeks: at 0% of this week's target (figures private). Everything else pauses unless it moves the number.

The approved R3 homepage and companion surfaces are live at https://mindmake.co.
The canonical live deployment, rollback, backend versions and evidence limits
are in [06_CURRENT_STATE.md](project-documentation/06_CURRENT_STATE.md).
History lives only in [history/LOG.md](project-documentation/history/LOG.md).

Keep the accepted composition, copy, imagery, controls and responsive choices.
Since 2 December 2026 (Krish) the homepage between the R3 opening and the footer runs the eras, "What AI without a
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

Wave 1 of the 8 December ecosystem plan is merged (#381, `0d2d382b`):
`src/lib/offer.ts` is the one home for the offer's words, and `/.well-known/offer.json`
is built from it with `buyer_line` null until Krish rules it public. Unverified
here: whether the migrations are applied and the edge functions deployed (see Waiting).

M3 and M5 are merged (#382, `72f3d564`). `/talk` is an unlisted page (noindex,
out of the sitemap, linked from no page) with the free first step, the Sprint,
three calls with their stories and an illustrative call record; its one action
opens the brief. Briefs opened on `/ai-brain` record `from=mm`, `src=ai-brain`.
Every switch is still off (`TALK_PRIMARY_MODE` "brief", `TALK_DIRECT_ON`,
`TALK_LINK_ON`, `AI_BRAIN_OFFER_ON`, `AUDIT_HANDOFF_ON`, `AUDIT_READ_LINE_ON`);
`PAYER_LEAD`, `REPLY_PROMISE` and `TALK_CALL_RETENTION_DAYS` are null. Migration
`20261210120000_mindmake_talk_requests.sql` is written, not applied.

## What changed recently

- 2026-12-10 to 12-12: the offer as Krish speaks it, and the brain modules. The
  canon now says what a buyer hires: Krish as an embedded AI chief of staff, a
  first conversation that is open ended with trust before price, a credited
  working session, the 30-day Sprint as month one, then month to month (#384,
  `src/lib/offer.ts` `OFFER_SPOKEN`; no page renders the words, no fee is
  public). `/brain-modules` was rebuilt with plain copy and an invented, labelled
  worked example for each module (#385); Krish: "I dont like it being called a
  "Check" that does not seem worth $59", so every action says "brain module".
  Three more went on sale at $59 beside the eight, eleven in all, under a fourth
  job, "Hold your own standard." (#386). The two unlisted Brain rooms became
  tryable by visitors (#390). Preview only until each merged; the buying path is
  not yet proven by a real card purchase.
- 2026-12-11: the homepage "Before you go" offer (judgement audit and brain
  modules) shows again when a reader scrolls back up 600px inside half a second
  after reading past half the page, by wheel, trackpad or finger, phone
  included. #357 had limited it to a desktop mouse leaving through the top, so
  a phone never saw it (#388). Ruling (Krish, 2026-12-11): the exit offer shows
  when the reader scrolls back up or leaves the page. Privacy policy and terms
  now cover CTRL (#387, "yes, add those").
- 2026-12-11: route smoke was red on main since at least #385 on one line,
  "Router pattern /ai-gtm expected /?start=1, observed /ai-brain": the page
  retired on 28 November and the check never moved with it (#389).
- 2026-12-10: CLAUDE.md points sessions to krish-voice for words in Krish's
  name, because this repository is outside the canon rollout (#383).
- 2026-12-09 to 12-10: the unlisted `/talk` page and the `/ai-brain` offer behind
  its switch (#382). A review proved seven defects, all fixed, each with a test
  that fails without its fix; the illustrative call record "makes a call no
  published story makes". The strategist's Talk card is graded C.
- 2026-12-08 to 12-09: wave 1 of the ecosystem plan (#381). `one-offer.test.ts`
  "was red on main (10 of 21)" over a stale "289 automated tests and 355
  simulated edge cases" claim no release record shows (it shows 146 tests). The
  day-14 email dropped "a fixed price agreed up front". A review found nine
  defects, all fixed. "AI Chief of Staff" returns as the Talk door's name
  (Ruling, Krish, 2026-12-08); one buyer now serves all three doors.
- 2026-12-05: the hero film never started on most phones: the gate refused any
  connection Chrome labels "3g", which an LTE line reports. Krish, on his phone:
  "The hero text doesn't change within 3 sec of page load, and the video doesn't
  play." It now refuses only data saver and 2G (#376, #377).

## What is next and what is waiting on Krish

- Brain modules, 20 November: live and on sale at mindmake.co/brain-modules
  ($59 one-off, eight modules, Claude Desktop only). Membership is read live
  from Stripe's Substack subscriptions with `kit_members` as override. Merged
  and deployed; not yet proven by a real card purchase, a clean-machine install
  or the Substack welcome emails. Held claims for new members need a manual
  `kits-members` recheck (note in git history under `now-notes/`).
- Physical iPhone VoiceOver and Android TalkBack have never been run. The
  owner's exception covered the 24 September 2026 release only; every release
  since shipped without them.
- Search-console ownership, indexing, ranking and AI citation outcomes are not
  established by technical checks. Require fresh evidence for those claims.
- Dependency advisories remain upgrade work, not a clean audit.
- The 4000+ attendance count (`04_PROOF.md`) still needs its section 6 evidence
  trail compiled before it is used beyond the approved brand-grid line.
- In play: CTRL, now framed as the toolkit used with clients inside the Sprint
  (25 November 2026), and the first outreach drafts (a post, a note to his network, a Make Your Mind Up
  sign-off), each waiting for his yes to that exact send.
- Waiting on Krish, from 10 December: the force-multiplier notes (3 Gmail drafts,
  7 LinkedIn) are ready for him to send himself, 1 to 5 by 11 December and 6 to
  10 by 15 December; nothing was sent. Open: which named offer the working
  session is, `RULINGS.sprintCreditPublic`, the four `/talk` rulings and the
  Stripe payment link spec. The private rate card has sat in `01_CANON.md` in
  this public repository since 20 November; how to handle it is his decision.
  Known, not new: `qa:kits:capture` fails the 44px target rule on the
  "krishraja.com" credit in BuiltBy.
- Waiting on Krish (2026-12-10), each as his own yes. Wave 1 (#381): apply
  migrations `20261208120000_mindmake_lead_inbound.sql` and
  `20261209120000_follow_up_brief_ref.sql`; deploy `submit-mindmake-brief`,
  `send-follow-ups`, `kits-webhook` and `kits-members` (the live brief function
  rejects fields it does not know, so `submit-mindmake-brief` goes first); apply
  Control Center migration `20261231243000_mindmake_leads.sql` and set its two
  Mindmake settings; Stripe payment links set `talk_ref` or `ask_ref` metadata;
  rule the buyer line (public or null in `offer.json`), buyer groups, reply
  promise, payer lead, first-session fee, deliverable and Sprint credit, the
  day-14 and audit words, the privacy sentence on the sales row, the Vision and
  Creative rooms' presses; one synthetic day-14 proof send; one brief confirmed
  on his phone; Brain Food sending.
- Also waiting, from M3 and M5: `/talk`'s words and the illustrative call record
  as a material change; the `/ai-brain` first step and three calls
  (`RULINGS.aiBrainOffer`); how many days a typed call is kept
  (`TALK_CALL_RETENTION_DAYS`, needs a purge job calling
  `private.mindmake_purge_talk_calls`); apply
  `20261210120000_mindmake_talk_requests.sql` and deploy `mindmake-personal-read`
  (safe before the rulings, it refuses direct requests while off); whether a
  direct request must confirm its email with a code first; the conversion path
  and whether the old buying routes redirect to `/talk` (turns on
  `TALK_PRIMARY_MODE`, `TALK_DIRECT_ON`, `TALK_LINK_ON` together, needs the
  retention, migration and email-code answers first); a heading over the three
  calls; the first node's deliverable (`RULINGS.firstSessionDeliverable`).
- Also waiting (2026-12-05): deploy `aa-price-snapshot` and
  `brief-pressure-counts`, apply `20261203120000_mindmake_brief_pressure_counts.sql`
  once its secrets are set, then approve the 2026-08-28 to 2026-11-04 backfill.
- Next: Krish says yes or no to `/talk`'s words and the illustrative call record; then Change 3, the brief names one
  thing AI could carry in the reader's own week, shown rendered before it is
  built ([STATE.md](project-documentation/website-redesign/STATE.md), "Open").

No new public prices, durations, claims, sections or routes without scope.
Do not ask the owner to reapprove settled selections or quietly choose new ones.
- North Star check (2026-12-11): the brain modules and the exit offer move it (cash collected is the number, at U5 and unmeasured here); a paid session in Stripe by 23 December is the test.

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
