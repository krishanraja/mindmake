---
repo: krishanraja/mindmake
product: Mindmake
as_of: 2026-12-02
head: 26ab430c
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

## Where it is right now (as of 2026-12-02)

<!-- north-star-state {"week_of":"2026-11-02","week_target":"private","current":"private","current_as_of":"2026-11-02","current_source":"Control Center revenue_events (Stripe, account mindmaker_llc), read-only","urgency":4,"urgency_reason":"at 28% of this week's target"} --> **North Star number: U4, far behind.** Cash collected by Mindmake, trailing 4 weeks: at 28% of this week's target (figures private). A bold swing every day; work that does not move the number waits.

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
`/ai-brain` has the homepage's sheets, the hero film, headlines that rise as
they arrive, and the AI brain in 3D beside the words, lighting the part each
passage is about. `/case-studies` and `/ai-gtm` retired on 28 November 2026
(redirects to `/#ways` and `/ai-brain`). The unlisted rooms Vision and Creative
were released on 1 December 2026. The menu is Home, Build your AI brain,
the toolkit, Questions we get asked and About us. Stories are grouped by six wishes:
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

- 2026-12-01: the two unlisted AI Brain rooms (Vision and Creative) were
  released (PR #356) and the mobile homepage, Vision and Creative now share one
  native scrolling sheet with stable actions and the original room artwork
  (PR #358); room URLs stay out of the sitemap. An explicit early tap on "Tell
  me more" beats a cold Back restoration (PR #359); the legacy sheet
  scrolling check waits until the fragment has visibly landed (PR #360).
- 2026-12-01: a sustained desktop mouse departure now offers the toolkit
  without interrupting scrolling, restored positions, the menu or the enquiry
  form; touch devices reach it through the menu; the two exit offers share one
  impression per visit (PR #357). Both Brain Food games use the Make Your Mind
  Up split-circle mark as the playable character (PR #361).
- 2026-11-28: the entrance curtain is switched off ("Page loading is
  important"): its strips had been hidden since 11 November, yet every page but
  `/` held a cover on `<html>` for 1.1s and `first-second-check` flagged it.
  mindmake joined Codex's home-computer lane (content-engine PR 1030).
- 2026-11-28 (merged by #351 and #352): the ways cards and the client words on
  the homepage, `/case-studies` and `/ai-gtm` retired, one door, the trimmed
  menu, and `/ai-brain` rebuilt with its film playing and the 3D brain. Detail
  in [history/LOG.md](project-documentation/history/LOG.md).
- 2026-11-25 to 26: the creative repositioning (PRs #337 to #343, merge
  `19c81d25` on 26 November) is live. New headline, audience, door names and
  copy; stories grouped by six wishes with twelve labelled examples; one motion
  system. Browser verification on main passed in Chromium, Firefox and WebKit
  (run 45755491040 on `19c81d25`). Detail:
  [06_CURRENT_STATE.md](project-documentation/06_CURRENT_STATE.md).

## What is next and what is waiting on Krish

- Brain modules, 20 November: live and on sale at mindmake.co/brain-modules
  ($59 one-off, eight modules, Claude Desktop only). Merged and deployed; not
  yet proven by a real card purchase, a clean-machine install, or the Substack
  welcome emails (Cowork). Held claims for brand-new members need a manual
  `kits-members` recheck. Detail: [history/LOG.md](project-documentation/history/LOG.md), 2026-12-02.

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
- Next: read how visitors move from each phone entrance to the private enquiry
  and the weekly digest, and compare homepage enquiry starts after the exit
  offer with the period before. Then Change 3, the brief names one thing AI
  could carry in the reader's own week
  ([STATE.md](project-documentation/website-redesign/STATE.md), "Open").
- Waiting on Krish (from the 15 to 23 November notes): update `00_NORTH_STAR.md`
  lines 83 to 86 (still says seventeen stories) and decide whether R-07 in
  `04_PROOF_RECORDS.md` stays; review the unpublished `/who-decided` page and
  the `/parts` candidate (unapproved); answer the open decisions in
  `krishs-mission/11-open-decisions.md`; the parts research bench is paused
  (`parts-research-next-steps.md`).
- Waiting on Krish: a rendered mock of the corroborated company read and one
  name for the lead-brief deliverable, before that second release is built
  (`LEAD-BRIEF-INTELLIGENCE-001`, `LEAD-BRIEF-DELIVERABLE-001` in the feedback
  ledger), and one brief started and confirmed on a phone, the end-to-end
  proof of the 26 October deploy. The code of 14:33 UTC that day came from a
  speed test, not a brief, and expired unused. Also: confirm a fresh SendLinks
  link opens at `https://mindmake.co/l/<link>` on his phone.

No new public prices, durations, claims, sections or routes without scope.
Do not ask the owner to reapprove settled selections or quietly choose new ones.
- North Star check (2026-12-01): holds.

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
