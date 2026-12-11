# Approved website state

Status: approved-r3-live
Working-copy status: AI Brain decision example on design/brain-decision-story, draft for review
Updated: 1 December 2026.

The current design baseline is the creative repositioning (positioning approved
by Krish on 25 November 2026, PRs #337 to #343, main at `19c81d25` on 26
November 2026), on top of S6 (24 October 2026) and the brief in fewer clicks
(PR #250, 26 October 2026). The accepted R3 opening composition and footer
structure are unchanged; their words follow 00 and 01. Current operational
identity, readback and evidence limits are in 06_CURRENT_STATE.md; do not
relabel old receipts as new verification.

This is the single current accepted-design and change-guard route for the website. [06_CURRENT_STATE.md](../06_CURRENT_STATE.md) owns current production identity and operational truth. The numbered canon owns business, brand and proof authority. [NOW.md](../../NOW.md) is the arrival router, not another authority. Historical decisions and evidence live only in [history/LOG.md](../history/LOG.md#2026-09-24-redesign-documentation-consolidation).

## Mobile homepage and Brain rooms, 1 December 2026

On phones the homepage opens into one private Brain service through Vision
and Creative. A stable toolbar frames the artwork. A rounded sheet follows
the reader's normal scroll, and a button lets them reveal the artwork using a
keyboard or a tap. The same motion carries through both single-page rooms.
Visitors can contact Krish before choosing a door, or leave with the weekly
digest. Links to the existing client stories, examples and legal footer still
resolve on phones. The original desktop compositions begin at 768 pixels.

The two room paths are public by direct link and from the mobile entrance.
They carry robots exclusions and stay out of the public sitemap.

## Creative repositioning, 25 November 2026: the current surface

Krish approved the positioning and copy on 25 November 2026
(`00_NORTH_STAR.md`, `01_CANON.md`), with these rulings recorded in the commit
messages of PR #337: "/ai-brain revisualised"; "/ai-gtm refocused on content
production, distribution and monetisation"; stories overhauled as real records
plus labelled illustrative examples; "music is out of v1". The sections S6 to
S9 further down are dated records. Where they name headings, doors, story
groupings, the homepage orb or the cookie notice's laptop position, this
section supersedes them.

- Audience: the people who shape creative work, culture and sport, media
  first; the people who make the calls first, the people who make the work
  second.
- Homepage opening: the rotation rests on "AI can copy almost anything except
  your taste." and the lede reads "So we build your AI brain out of it, for the
  people who shape creative work, culture and sport." One door, **Build your
  AI brain** ("Put your taste and judgement to work on your next call."),
  filled in mint, is the opening's one way in; the masthead carries "Your AI
  brain →" from the moment it scrolls away until the close's button is on
  screen (3 December 2026), both converted by
  `scripts/qa/build-homepage-release.mjs`. The footer
  statement reads "Keep the final say on your best work."
- Homepage sections (`homepageSections.ts`, 2 December 2026): "Every new
  technology asks us to change how we think." (the four eras); "What AI is
  doing to your judgement." (five curtained cards that lift as each rises
  into view); "Ways an AI brain can level you up." (the tilt cards); "We
  build yours with you in 30 days." (its line, the client quotes one at a
  time, the 4000+ count and the logo rail, "Explore your AI brain →"). The floating Brain
  orb asking "Where do you want to start?" is gone from the homepage.
- Homepage motion (Krish, 5 December 2026): a sheet still below the screen
  rises into its place on a spring as its edge comes into view, and the hero
  headline turns row by row, the new rows rising in under the old ones as
  they lift away, with the pen stroke drawn once its row lands. Translate and
  opacity only; reduced motion and no script see everything in place.
- `/ai-brain` is `src/pages/AiBrainLocked.tsx`: "Teach your AI what experience
  taught you.", "The questions only you can answer.", "Your AI brain knows how
  you think." with the liquid Brain (North Star and five parts), then the
  30-day Sprint (`ProductSprint.tsx`). `src/pages/AiBrain.tsx` is not routed.
- `/ai-gtm` (`src/pages/AiGtm.tsx`), title "Build your AI business": "Make it,
  share it, and get paid for it.", production, distribution and monetisation,
  then the Sprint as "One decision, from brief to return."
- Stories: six wishes in `src/data/useCases.ts` replace the five situations
  everywhere; twelve labelled examples in `src/data/examples.ts`;
  `/case-studies` filters by wish through `?wish=`.
- One motion system across the site (shared easings and reveals), and one next
  step at the end of every page (`JourneyEnd.tsx`).
- Cookie notice: under the masthead on a phone (Krish, 24 October 2026,
  restored in PR #343), after the footer on a desktop (Krish, 25 November
  2026).
- Retired in public copy: "Promote your AI from intern to chief of staff.",
  "Build your AI revenue engine" and "AI chief of staff" as a description of
  what AI or Mindmake does. Since 8 December 2026 "AI Chief of Staff" is the
  name of Mindmake's Talk door (Ruling, Krish, 2026-12-08), written only through
  `DOOR_NAME` in `src/lib/offer.ts` (01_CANON.md, "Current public contract").
- Under review and not yet live: a Vision/Craft discovery concept awaiting Krish's
  approval.

## AI Brain decision example, 21 November 2026

The draft for `/ai-brain` opens with the private record a leader owns. In the existing “Your call” example, keeping the reason for a discount changes the advice at renewal. The homepage’s AI Brain link points to the reader’s next decision. The business page opens its existing stories with C-15, the build-or-partner decision.

## Judgement audit results candidate, 20 November 2026

The results at `/measure-your-ai-judgement` now lead from one finding about the reader’s decision to a rule they can keep in their own file. A worked example then lets them change the weekly improvement and time horizon and see what a sustained habit could change over five years. The example starts from an illustrative catch rate. The six audit answers supply the feedback and rule only. The full answer readout and research are available on request.

The optional brief opens at `/?start=1` in a fresh document. Answers stay in the audit tab and clear when it closes. A reader who chooses Copy gets the general rule. Krish’s approval is pending for this revision.

## Brain module catalogue candidate, 20 November 2026

The current catalogue at `/brain-modules` offers eight modules. This revision brings one paid module and an interactive excerpt from its board-update report into the opening screen. The other modules are available in a compact, filterable list. The longer report, comparison, calculator and founder evidence open on request. The prices and membership rules still come from the existing product and checkout flow. This revision awaits Krish's visual approval.

## AI brain parts candidate, 17 November 2026

The separate purchase-time research implementation for the first part is governed by [Research Pack Contract v1](../research-pack-contract.md). Its local runner, bundle step and verification limits are documented in [parts research](../parts-research.md). It is not connected to checkout, this page, email or fulfilment.

Ruling (Krish, 2026-11-17): Reframe as brain parts. "Those are standalone
software products... This is an AI brain product that magnifies the brain
power of a human leader." This supersedes the standalone-kit framing in the
[original kits rulings](../rulings/2026-11-16-kits.md). The homepage and paid
proof retain their own rules. The current work is local and unapproved.

Krish's subsequent ruling on 17 November 2026: "I'd appreciate anything that
is incredibly clear" and "i dont think ad money is the biggest question when
it comes to what Mindmake exists for". The approved catalogue is now seven
plainly named jobs before a decision, in one card list without group labels.
The exact names and descriptions live in `src/content/kits.ts`. The other
parts have been removed from the catalogue, detail lookup and checkout.

`/parts` and seven `/parts/:slug` pages carry this revision. Every entry is
`ready` by Krish's instruction and goes through the `ai-brain` door. This catalogue status is not evidence of installed
package acceptance or live sales. Commerce remains $59 USD and test-only,
with the existing webhook, private storage, signed downloads and refund rules.
New receipt links use `/parts/download`; `/kits/download` remains supported,
and the host redirects old `/kits` paths to `/parts`.

Krish supplied the page copy and authorised this implementation before rendered
approval. The existing shell, typography and warm-paper styling remain. The
ungrouped cards replace the four group sections; invented output examples remain absent.
The hero explains what an AI brain is before its shortened sub. The audit
part links to the free six-question audit on `/who-decided`.
The privacy FAQ changes only the kit terminology to a part of the AI brain;
its explanation of Claude's processing remains. Quotes and their heading stay
verbatim. All parts routes are noindex and outside the sitemap, llms.txt and
site navigation until Krish approves the rendered page.

Krish supplied all seven report-derived checks and human-judgement sentences
on 17 November 2026, citing `krishanraja/mindmake-kits`. Both fields are required
in `src/content/kits.ts` and appear verbatim under "What it checks" and "What
only you can judge" on each detail page. The one-line fallback is removed.

The `/who-decided` links remain ordinary links. Krish identifies its separate
delivery path as `feat/who-decided`, Mindmake PR #309; that page will exist once
approved. This parts revision does not import or implement it, and its live
availability has not been verified here.

Ruling (Krish, 2026-11-17): "This needs to be a world class lead magnet site in terms of conversion rates, but not tacky looking". The r5 source adapts his supplied drawer, accordion, checklist, loader and chart references using installed dependencies only. The seven answers open on request from the FAQ heading or beside each price. The corrected Anthropic privacy wording is retained. Detail pages open the human-judgement accordion item by default; download ticks stay in page memory. A genuine report excerpt, generated locally from the board-update part's bundled examples, precedes the catalogue prices. Its provenance is in `quality/parts/sample/provenance.json`. The research chart has only the supplied +0.46 and -0.54 bars and its source. Refund terms accompany each price. Duplicate sticky and lower-page buy actions are removed.

Verification and its exact limits are in `quality/parts/verification.json`.
The current production and preview builds hit Vite/esbuild `spawn EPERM`.
Chromium launch also hits `spawn EPERM`. Existing dist and captures predate r5;
the production and capture gates reject that stale build. No rendered r5 or
conversion-rate result is claimed. A human must run the build, real-browser
keyboard checks and capture sequence in `07_DEPLOY_RUNBOOK.md` outside this
sandbox. The in-process test runner covers DOM interaction and report provenance.
The candidate remains in `quality/website-redesign/kits-material-review-candidate.json`,
with identity `parts-integrated-candidate-r5` and evidence under `quality/parts/`.
Its artifact list is empty until fresh capture binds the built bytes. The homepage
`material-review-candidate.json` is untouched. Never present a raw runtime URL
or previous captures as this candidate. Rendered approval, readiness, continuity
and specialist receipts remain outstanding. Changes are uncommitted under the
read-only Git boundary; no publication or external commerce mutation has been performed.

## S9: a more alive site (10 November 2026), then its repair

*Dated record. Where it names headings, doors, story groupings or placements, the creative repositioning of 25 November 2026 (top of this file) supersedes it.*

### Unpublished candidate: Who decided? (17 November 2026)

Krish authorised building `/who-decided` as a free 20-minute judgement audit
for senior leaders. Publication waits for his approval of the rendered
candidate (ledger `WHO-DECIDED-001`). The thesis, unchanged: "AI makes strong
judgement stronger and weak judgement weaker. Mindmake builds the strong kind."
This task does not change the accepted homepage or the North Star. The local
North Star's "Why this exists" lacks the 17 November addition named in the
brief; the explicit task supplies this candidate's thesis and scope.

The page and its six-step model are `src/pages/WhoDecided.tsx` and
`src/features/who-decided/audit.ts`. Answers and notes live only in component
memory. It gives one level per step and one practice from the lowest level,
ties by question order. No score. It excludes analytics tags, session recording
and the consent notice on this route, enters in a fresh document, and clears
work on leaving. It is prerendered with noindex and absent from navigation and
the sitemap. The read's action is "Start your brief", to `/?start=1`.

Verification on 17 November: typecheck and lint pass (four existing lint
warnings); approved-route hashes, plain-language and material-firewall
self-tests pass. `node scripts/qa/who-decided-check.mjs` passes all 4096 answer
combinations and the actual React page's six-step flow in JSDOM, including
facts, revision, notes, clear/cancel and pagehide. This is not browser proof.
The canonical build cannot spawn esbuild (`EPERM`); Vitest also reports
`vite/internal` resolution failure. The restart suite reaches its award-panel
self-test but cannot write its hard-coded scratch directory. The pre-merge
browser gate cannot spawn its server; line-breaks lacks the unbuilt sitemap.
The session has Node 24.19.0; the repo requires Node 22.x.

The current material manifest identifies `who-decided-r1`. Presentation stays
blocked: no current readiness, continuity or independent-specialist receipts,
no rendered approval, and the existing firewall assumes scroll-driven
sections while this audit is answer-driven. That requirement is left intact.
CLAUDE.md prohibits AI review rounds unless Krish asks, so no specialist
submissions were invented or commissioned. The focused Chromium check is
`node scripts/qa/who-decided-browser-check.mjs --base=<self-owned-built-origin>`.
Run the remaining gates in a supported runtime, reconcile the presentation
contract, then use `npm run review:material -- quality/website-redesign/material-review-candidate.json`.
No raw preview is a review candidate. Physical-device and screen-reader
acceptance remain unverified. No commit, merge or deployment in this session.

S9 (ledger `S9-ALIVE-001`) shipped a liquid Brain, a floating way in, sections
that stacked over one another, headings wiped in behind bars and a scroll-pinned
story deck on phones. Krish's phone recording the same day (ledger
`S9-AUDIT-001`) showed it broke the reading: an audit mapped 96 issues, three of
them P0. His decisions (10 November 2026): sections get a gentle settle with
no pinning; the story deck becomes a swipe deck with no pinning; the heading
wipe stays, fixed; the Brain becomes one connected Brain, mocked for approval
before it is built.

Stage 1a (this change) takes the stacking out entirely, so nothing on any page
pins or covers another section again; returns the story rail on phones until
the swipe deck lands; stacks the goals and record panels on every phone (the
sideways swipe depended on stylesheet order, so readers got one or the other by
how they arrived); stops the Brain turning by itself and holds the record until
the reader presses Play; and keeps CTRL off the record (one source line now has
plain words, `src/components/mindmake/locked/brainRecord.ts`). The homepage gate
is back to "nothing pins".

Stage 1b puts the chosen replacements in. Sections on all three pages ease back
a little as they leave the top (`src/lib/sectionSettle.ts`: a 3% scale from the
foot and a dimmer light, nothing pinned, nothing overlapping, still under the
page's motion pause and reduced motion). The phone story deck is a swipe deck
(`mountDeck` in `storyFinder.ts`, `mindmake-deck.css`): solid cards, the ones
already read peeking above, one story per swipe or arrow, the page scrolling
normally, one height for every situation. Headings are written in a line at a
time behind a thin nib, before their body, never when hidden and never twice
(`scrollBuild.ts`). The floating button steps aside wherever it would sit on a
link, a picture, a heading or the Brain's reading, and cannot be reached while
hidden (`src/lib/actionBarOverlap.ts`). The Brain runs at a steady speed with
no per-frame pair pass and no touch splash, pauses with the tab, and carries
"An example Brain" with a key for Agreed and The Brain's reading; the record
counts "Entry N of 51", wraps its titles, and says what each connection does.
`npm run qa:reading-flow` (`scripts/qa/reading-flow-check.mjs`) scrolls /,
/ai-brain and /ai-gtm down and back up at phone, small phone, landscape and
laptop sizes and fails on any of these defects returning. The connected Brain
is next, as a mock for Krish's approval.

Stages 2 and 3 are the connected Brain, approved by Krish on 10 November 2026
after three rounds of mocks (ledger `S9-BRAIN-001`). The twenty ideas sit in
seven named clusters on the liquid mass (`src/components/mindmake/locked/connectedBrain.ts`):
Who you are becoming, Your taste, Where it leads, How you judge, Where you are
growing, How you use AI, How the work gets done. The reading beside or under
the Brain says Agreed or The Brain's reading, the cluster, the plain sentence
and the idea's name. Picking an idea floats a card over the Brain from that
idea: what it connects to (each connection a way to the other idea, said in
plain words from this side), the source it comes from and any change the
leader made, so the section stays one screen. On a phone the card is
compressed and its connections sit in one row the reader swipes along; every
word of the source and change is shown. A slow tour holds each idea seven
seconds while the Brain is on screen, stops when the reader picks one and
plays again on request; reduced motion has no tour. On a small Brain the ideas
are spread at least 28px apart so a fingertip can choose between them, and
each cluster's name takes the free spot nearest its cluster inside the Brain.
The record's reel is gone (the reading shows the same record once); its
totals stay. Without scripting the Brain lists its ideas by cluster.
`qa:line-breaks` now taps all twenty ideas at every size, and
`qa:reading-flow` checks the tour is slow and stops on a pick.

Stage 4 (Krish, 10 November 2026: "Why don't you just fix all the small
issues?", ledger `S9-POLISH-001`) re-checked every issue left from the audit
against the live build and fixed the ones that still happened. Every link and
button to /ai-gtm now says "Build your AI business" (Krish's choice; the page
keeps its own title and headline). /ai-gtm: no dot under a heading before its
mark draws, the way in on the first screen of a phone on its side, arrows and
dots under the four places on a phone, team captions broken only between
phrases, the Day 30 builds as a list rather than buttons. /ai-brain: explaining
words at least 12px, labels that switch with the highlight, no orbit dot over
the hero's words on a phone, every record total ruled, the month's days under
their steps, a hanging separator gone from the closing labels, and a story card
reached by Tab brought into view. The homepage's results swipe with the eras'
arrows and stops on a phone; the logo goes to the top of the homepage; a
finger's last tap no longer leaves an era card looking chosen; the menu marks
the page the reader is on and no longer freezes over the next page. On
/case-studies the testimonials rest on a whole card before moving on, the
comparison's before bar is visible with each label under its bar, the closing
heading stays readable while it fills, and the blank band under the pager is
gone on phones. On /blog dates never break, a tip titled as a question shows
its description, and the chip rows fade where they run past the screen. Left
as ruled: the 4000+ count-up (04_PROOF.md), beats 2 and 3 shown on a tap (S6),
the menu's ↗ on every route (the approved design), and no page-wide motion
pause on /ai-brain yet (a new control, for Krish to decide).

Stage 5 (Krish, 10 November 2026: "We weren't able to have the horizontal
card animation? On this and the success story pages", then "Phones, both
places, but make the cards the same style and momentum" and "Same style and
movement on desktop", ledger `S9-DECK-001`): the swipe deck runs on every
screen, not only phones, wherever it is used. The stories on /ai-brain,
/ai-gtm and now /case-studies, and the homepage's three results, are one
deck: the current card on top, whole and solid, the ones already read peeking
above it a step smaller and darker, one card per swipe or arrow, the page
scrolling normally and the deck one height whatever is chosen. On a laptop
the deck is one card wide (520px). The homepage's results take the story
card's face: the scene in a band at the top, a brass rule, the story large
and the outcome in mint after an arrow (`mountProofDeck` in
`homepageSections.ts`). Without script the results stay a row and the
stories a rail. `qa:reading-flow` checks every deck at every size, and
`qa:line-breaks` presses through the homepage's and /case-studies' decks.

The Brain's tour has no button (Krish, 11 November 2026: "Get rid of the
'Play the Tour' button", ledger `S9-TOUR-001`). It keeps going while the Brain
is on screen, holds while an idea's card is open, and carries on from that
idea once the card closes; reduced motion has no tour. On a phone the key's
freed row went to the Brain.

On a laptop the story decks fan out (Krish, 11 November 2026: "more spread out
and visible throughout the section", ledger `S9-FAN-001`): the current card in
front, up to three of the next fanned to its right across the column, each a
step smaller and darker, never past its edge (`fanStep`, `paintDeckCards` in
`storyFinder.ts`); pressing a fanned card brings it to the front, and the ones
read slide away left. All four decks: /ai-brain, /ai-gtm, /case-studies and the
homepage results. Phones keep the upward stack. "Private to you" is its own
section filling one laptop screen, its totals larger.
On the homepage only, the results' fan spans the section's full width on a
laptop (Krish, 11 November 2026: "use the full width of the section on
desktop. just on the homepage", ledger `S9-FAN-002`): bigger cards (44% of the
section, 360 to 680px) and a step that brings the last card to the far edge
(`fanStep` with `fill`).

## S8: one idea per section on the product pages (4 November 2026)

*Dated record. Where it names headings, doors, story groupings or placements, the creative repositioning of 25 November 2026 (top of this file) supersedes it.*

`/ai-gtm` and `/ai-brain` (and the homepage's chief of staff section) carry
one idea per section, approved by Krish from now-and-planned mocks: each
section opens on a full-width picture with its heading (`Plate`), or on its
own ground, and shows one big thing (the four swaps, today beside the
AI-native team, the month, the questions, the ideas, the record's counts);
lists are icons, flows and tiles from one set (`src/lib/icons.ts`); the
detail is one tap away ("Why now", "How we test", "See every role", "See the
live record"), never removed. Phones keep the content with shorter plates,
swipes and two-up tiles. The other pages are unchanged by Krish's choice.
Styles: `src/styles/mindmake-calm-s8.css`. Ledger row `S8-CALM-001`.

## S7: one screen per section, plain words, upright type (4 November 2026)

*Dated record. Where it names headings, doors, story groupings or placements, the creative repositioning of 25 November 2026 (top of this file) supersedes it.*

Krish's review of the live site on 4 November 2026 (feedback ledger rows
`S7-PICTURES-001` to `S7-WRAP-001`). Every story card in "Where would you
start?" lies on its own picture (three new generated stills: the fintech
leader, the investor and the broadcaster). The homepage's "When built right"
carousel is gone; its three pictures are still tiles (Notices, Connects,
Prepares) under the AI carries line. Every section on `/` and `/ai-brain`, and
every `/ai-gtm` section on a desktop, fits one screen below the masthead at
1440x900, 1280x800, 390x844 and 360x780; on phones the results, the four
places, the plan steps and the two Brain panels swipe. Still open: the
`/ai-gtm` plan section on phones (885px at 390x844, 947px at 360x780) and its
team section at 360x780 (786px). Copy is rewritten in plain words from
Krish's 3 November v0 edits, with the Brain framed around what the leader wants
to be good at, improve and catch up on, and no company data needed. Nothing is
set in italic. From that date the one library across both products was `/case-studies`, "What
you can do with it." (menu: "What you can do"), and each product page showed only its own situations
(approved by Krish, 4 November 2026; grouped by wish since 25 November 2026). Since 15 November 2026 (Krish, on the
rendered preview: "Happy With your recommendations") `/case-studies` narrows the
eighteen use cases by type, situation, role, result and search in one box,
opens each whole in the sheet with its result and the client's words, and ends
in the eighteen client quotes; the results field is retired. Every heading sits on the logo's left
edge, enforced by `qa:alignment`. The homepage builds as it is read (approved by Krish from a phone
recording, 4 November 2026): each heading arrives and, a second later, a quick
pen draws two strokes under its closing words, only ever under the heading's
last line so no mark crosses other words ("how we think", "how you think",
"30 days"); the lede follows a sentence at a time, then the cards; everything
stays readable if no animation runs. `/ai-brain` and `/ai-gtm` build the same
way through `src/lib/scrollBuild.ts` (/ai-brain keeps its own scrub), and the
hero's underline under "your" is hand-drawn and revealed along its shape
(approved 4 November 2026).

## S6: three sections on every page (24 October 2026)

*Dated record. Where it names headings, doors, story groupings or placements, the creative repositioning of 25 November 2026 (top of this file) supersedes it.*

Krish reviewed the live site in a walkthrough on 24 October 2026 (22 feedback
cards, `H01` to `R07`, in his Drive handoff "mindmake-visual-feedback") and
set the direction: "the visual impact should be higher, and the simplicity
should be higher", every page in three sections that answer what problem it
solves, how it solves it, and what the reader gets and how they know it works.
He chose the spine (today's AI is an intern; promote it to chief of staff),
the tone (bold and visionary), the way in ("Start building your AI brain";
"Start building your AI revenue engine" on `/ai-gtm`) and the home of the
stories (`/ai-brain`), then approved rendered mocks of all three pages in turn,
including two corrections he asked for on the way: outcome lines that start on
one line across a row of cards, and "What stays with you" as a receipt. His
rule from the same review is now a gate: no word alone on a line, and no
component that changes size when a reader makes a choice.

- `/`: the R3 opening (film, rotation, doors) gains the way in, a line under
  it and the publication line; then "Right now, your AI is an intern." with the
  four eras as tiles that turn in place; then "A chief of staff knows how you
  think." with the organisation and the three practice scenes, still; then
  "Built on your real work. Yours to keep." with three results and the way in.
  The history pin, the reach and practice chapters, the stories, the returned
  hour, the route chapter and its receipt leave the homepage
  (`src/components/homepage-release/homepageSections.ts`, injected by the
  generator).
- `/ai-brain` (S6): "An AI that thinks like you." and the way in; one panel in
  three beats (the questions only you can answer, your next call gets sharper,
  your business rises with you); what a Brain holds beside private to you;
  the month, then the story finder, "What stays with you" as a receipt, the
  way in and one line to the revenue engine. The rail and chapter numbers are
  retired (`src/styles/mindmake-brain-s6.css`).
- `/ai-gtm`: "Make your pricing, positioning and team AI-native." as the h1,
  the urgency in its lede, the starting point, the four places as still
  cards; the team with a Today and AI-native switch; one move in 30 days,
  what stays with you, the result in the client's words, the way in and one
  line to the AI brain. "You could add an AI tool" and the standalone
  testimonial are gone; nothing pins.
- Shared: the action bar is one button (no door), shown once the page's own
  first way in has scrolled away; the analytics notice sits apart from it (a
  card on the left of a laptop, under the masthead on a phone) with equal
  Allow and Decline; `PairingBridge` is the page's way in and one line to the
  other page.

The two new stories (the fintech leader and the investor, from his own
account, in `leadershipChapters.ts`) are approved as written (Krish, 24
October 2026: "Both story wordings approved as written."); the first was
written up as an insurance leader until Krish corrected it on 11 November
2026 ("This is actually a fintech leader"). Krish gave the go to merge on 24 October 2026 ("Go: merge S6 to main and read production back."); `06_CURRENT_STATE.md` owns the release readback. The line under the button names
no time; inside the brief the first step says it "takes only a few minutes"
(Krish's own words, 2026-10-24), a time that is not measured. The publication line names one issue read from the publication's
feed at build time (`scripts/fetch-latest-issue.mjs`) and calls it "From Make
Your Mind Up", never "latest".

### Krish's review on a phone, after the release (24 October 2026)

Feedback ledger rows `S6P-01` to `S6P-07`. Krish approved the rendered pages on 26
October 2026 ("Approved. Merge #248 and read production back.").

- The opening is at least one screen tall and grows when its words need more:
  R3's frame was exactly one screen and hid what did not fit, so on a short
  phone the way in's line and the publication line fell off its foot.
- The four eras are a carousel swiped through time, oldest first, each era on
  its picture from the old history chapter; under the row, arrows and a
  timeline of the four dates that fills as the row moves. A tile still turns
  in place. The three practice scenes are a carousel of their own, its
  timeline Notice, Connect and Prepare. Where every card fits, the controls
  go but keep their room.
- The three results sit on their stories' own pictures. A picture shows in
  the band at the top of its card, and wherever text can fall the card's ink
  is never thinner than 90%; `npm run qa:card-contrast` reads every line on
  those cards pixel by pixel at 412x741, 360x780 and 1440x900 (worst 5.26:1
  against 4.5:1), with a negative control.
- Subscribe sits beside the menu in every masthead, the homepage's and the
  shell's.
- On `/ai-gtm` the way in's words sit on the left, its arrow on the right.
- The brief's first step reads "Let’s get started.", "This takes only a few
  minutes, and helps us scope out where you are and what you need.", and
  "Get building", with "Not ready yet? Subscribe to Make Your Mind Up, free"
  beneath it.

### The brief in fewer clicks (26 October 2026)

From Krish's live test of every call to action on 26 October 2026 (feedback
ledger row `BRIEF-CLICKS-001`). Krish approved it on 26 October 2026
("Approved. Merge #250, deploy the brief function, and read both back.").

- A button that names no door opens the brief at the AI brain's door, because
  every such button reads "Start building your AI brain"; the door question is
  gone.
- A problem card and a time card each move on with one tap.
- **Keep the private brief**, on every leaf, goes straight to the address. The
  "Email verification is next" pop-up is gone; the address step already says a
  code comes first. On a phone the leaves turn with two arrows beside "1 of 4"
  in the brief's header, so the footer holds one full-width action (Krish, on
  the first version with an arrow beside the button: "That green button and the
  button on the left of it look like a terrible UX").
- The code is sent at once and the company research behind the brief finishes
  after the response (`submit-mindmake-brief` v23). A right code entered before
  the brief is ready waits, asking again every two seconds for up to a minute,
  then offers a person.
- From the homepage hero to "Check your email." is 8 clicks on a desktop or a
  phone (11 and 14 before).

### The keep button and the analytics question (28 October 2026)

Two changes Krish approved on 28 October 2026 (ledger rows `BRIEF-KEEP-001`
and `BRIEF-CONSENT-001`, implemented and awaiting his review of the result).

- **Keep the private brief** sits at the bottom right of the preview card, a
  full-width bar at its foot on a phone, bigger, with a slow glow that never
  changes its size and stops under reduced motion, and no line beneath it
  (Krish: "I also want the green button in the bottom right, bigger, pulsing
  and without the accompanying text beneath it.").
- The brief's first screen asks "Can we count your visit with Google
  Analytics?" with Allow and Decline when no answer is stored, quieter than
  Get building and inside the panel; it is the page notice's own choice, the
  notice stays away while a brief is open, nothing waits on the answer, and
  once answered the line keeps its room unseen (Krish's choice: "Ask inside
  the brief"; implied consent was ruled out).

## Open: the brief names one thing AI could carry (Change 3)

Krish agreed three changes on 11 October 2026 and asked for them one at a time,
each shown rendered at 1440x900 and 390x844 and approved before the next starts.
The first, the AI Brain stories, is done and now lives on `/ai-brain` (S6). The
second, a hero lede for every leader, was settled by S6. The third is open: the
brief names one thing AI could carry in the reader's own week, shown rendered
before it is built. Two related rows also wait on Krish: a rendered mock of the
corroborated company read and one name for the brief's deliverable
(`LEAD-BRIEF-INTELLIGENCE-001`, `LEAD-BRIEF-DELIVERABLE-001`). Krish's reactions are
recorded word for word in [feedback-ledger.json](feedback-ledger.json); the
request itself lives in private planning documents and is not copied here.

Sources that serve the stories (27 November 2026): `src/data/useCases.ts`
holds the eighteen use cases and the six wishes, `src/data/examples.ts` the
twelve labelled examples, `storyFinder.ts` the wish chooser for
`/new-age-leadership`, `StoryLibrary.tsx` the stories on `/ai-brain` and
`/ai-gtm`, and `UseCaseFinder.tsx` the `/case-studies` finder. Proof rules are
in `04_PROOF.md`. The front door's 15 October approval
(`POSITIONING-DOORS-NARRATIVE-001`) was superseded on 25 November 2026: the
rotation now leads with "AI can copy almost anything except your taste." and
the second door is "Build your AI business".

## Approved source and scope

Krish approved R3 on 24 September 2026 and authorised publication after end-to-end verification. The R3 opening and footer are live at `https://mindmake.co` and remain locked in imagery, composition and controls, with their words updated through the generator to the copy approved on 25 November 2026; the three sections between them are `homepageSections.ts`, and nothing on the homepage pins. R3's pinned history and leadership-dividend progression are retired from `/`.

- Immutable homepage reference: `prototypes/website-redesign-recovery/homepage-production-synthesis-r3/`.
- Accepted R3 material provenance: `quality/route-lock/approved-production-r14.json`. The active checker reads `quality/route-lock/approved-production.lock.json`, a generated lock that continues `quality/route-lock/approved-production-r48.json` (BRAIN-NARRATIVE-S4 on `/ai-brain`, the last numbered manifest). Every intended edit since r48, S6 included, regenerates that lock in the commit that makes it; with `06_CURRENT_STATE.md` it identifies what is live. The numbered manifests r1 to r48 are frozen history and never describe today's site: several say on their own face that owner approval was outstanding (r17 to r21, r23), r44 records the Archive Engine r06 opening Krish rejected and r45 its removal, and r35, r39 and r41 record homepage chapters S6 retired. The ones still cited as provenance: r14 (R3), r25 (the earlier GTM-PLAIN-R2 `/ai-gtm`), r47 (the `/ai-gtm` rebuild S6 builds on) and r48 (the `/ai-brain` S4 source S6 edits in place). Never rewrite any of them or any earlier immutable approval or candidate manifest.
- Delivery: `src/pages/Index.tsx` and `src/components/homepage-release/`, compiled by `scripts/qa/build-homepage-release.mjs`, which since S6 cuts everything between the R3 opening and footer by named anchors and inserts `src/components/homepage-release/homepageSections.ts`. `src/components/leadership-chapters/leadershipChapters.ts` remains the one source for the reach, practice and story chapters on `/new-age-leadership`, and for the organisation the homepage shows. Change the canonical generator when generated output needs an authorised correction; do not reconstruct the approved page from prose or screenshots.
- /ai-gtm's GTM-PLAIN-R2 surface is retired by r47, which rebuilt the page on the house system (`AI-GTM-R47-OWNER-REVIEW-001`, accepted); S6 restructured that rebuild into three sections. `/ai-brain` has been `src/pages/AiBrainLocked.tsx` since 25 November 2026; the S6 page edited in place in the S4 source (`src/pages/AiBrain.tsx`, not routed), BRAIN-NARRATIVE-S5 (26 September 2026, receipt `quality/ai-brain/approved-narrative-s5.json`) and S4 (r48) are its provenance. The approved records for the other companion surfaces (START-HERE-INTERACTION-S4, CASE-PROOF-FIELD-S2, COMMERCIAL-READINESS-S4-R3 and TIME-LENS-S3-R5) remain their provenance. The active lock binds the actual delivered sources.
- `quality/website-redesign/homepage-handoff.v1.json` preserves the earlier recovery baseline. It is subordinate to this accepted R3 state, not permission to restore an obsolete homepage.
- The historical r1 source-parity findings are not the current production-source verdict. Do not substitute a candidate manifest to bypass an approved-source failure.

## Visitor flow and page changes

Krish set these on 25 September 2026; `quality/route-lock/approved-production-r38.json` records them.

- Three intents, three names, one of each on every CTA. **Start building your AI brain** (`START_LABEL`; **Start building your AI business**, `START_LABEL_GTM`, on `/ai-gtm`; S6, Krish, 2026-10-24, replacing "Get your free AI brief", and renamed for `/ai-gtm` on 10 November 2026) is for a reader who is ready and opens the brief. **Build your AI brain** and **Build your AI business** are for a reader who is exploring and go to `/ai-brain` and `/ai-gtm`. **Subscribe for free** (`SUBSCRIBE_LABEL`) is for a reader who is not ready and opens the publication's subscribe form.
- The homepage hero doors are links to their pages. The generator converts them in `scripts/qa/build-homepage-release.mjs`; the R3 source is unchanged. Since 25 November 2026 the brain door reads "Put your taste and judgement to work on your next call." and the AI business door "Make, share and earn from your work with AI."; since S6 the closing route chapter is gone: its button is the hero's way in and its headline joins the rotation.
- The opening hero plays the Archive Engine r07 loop (`src/assets/films/sep2026/archive-engine-hero-loop-r07-16s-1080p-review-sealed.mp4`, poster `archive-engine-hero-poster-r07.webp`, its own first frame), substituted by the same generator (Krish, 2026-09-25). The r04 package stays in the repository as the recoverable fallback. On a phone the film is cropped at 55% across (`integration.css`, Krish, 2026-09-26) so the mint circuit shows; the desktop frame is unchanged. The closing chapter that also played it left with S6. The rejected r06 local Blender render and its derivatives are absent from the repository and must not be restored as a production candidate.
- The homepage copy and fit rulings of 26 September 2026 (the history questions, the reach headings, the returned hour and the closing chapter) went with the chapters S6 retired; they are kept verbatim in `history/LOG.md`, 26 October 2026.
- Both offer pages end with the 30-day Sprint (`ProductSprint.tsx`, since 25 November 2026): one trace from the Sprint's name through four weeks to "What stays with you" (since 3 December 2026), "Explore the stories", "Prefer to …?" and `JourneyEnd`, "Start your brief" with one onward link. The button is `data-mm-primary`, so one way in holds. S6's `PairingBridge` and `Receipt.tsx` close are no longer what these pages render.
- Surfaces explain nothing about themselves and hold still under interaction (r43, Krish, 2026-09-25). `/ai-brain` carries no caveats, status lines or source labels; its hero orbit is the decorative ground behind the whole opening; its ideas keep one size, its titles one line, and its panels one height. Since r48 its stepped instruments (questions, decision, levers and, since S5, the month) light by colour and opacity only, forward and back with scroll, and show whole without script or motion. `/ai-brain` corrections live in `src/styles/mindmake-brain-refinements.css` and the S4 and S5 chapters in `src/styles/mindmake-brain-narrative.css`, both loaded after the generated locked stylesheet, which stays reproducible from its prototype sources.
- `/blog`, Ideas you can use, lists every quick tip and every longer read in one list, newest first, in the tips' entry form, under a kind filter (All, Quick tips, Longer reads) and a subject filter (Krish, 2026-09-25; `/answers` redirects there and the tips keep their pages under `/answers/:slug`). It never opens on an idea marked `lead: false` (the adtech answer); the newest idea allowed to lead goes first and the rest keep date order (`orderIdeas` in `src/lib/ideaFormat.ts`). Tip titles are in sentence case, and each tip entry shows the question it answers as a sentence-case question.
- Every Media link, and the old `/signal` and `/builder-economy` redirects, land on the publication's own site, https://makeyourmindup.ai (Krish, 2026-09-26; `PUBLICATION_URL`). Subscribing appears in six places: a hairline badge beside Media in both menus, a Subscribe button beside the menu in every masthead (Krish, 2026-10-24), a footer button, the brief's first step (for a reader not ready to build) and its success step, and since S6 one line at the foot of the homepage hero naming an issue; every "Subscribe for free" link goes to https://makeyourmindup.ai too (Krish, 2026-09-26: "Every single subscribe link should go to makeyourmindup.ai"; `SUBSCRIBE_URL` is `PUBLICATION_URL`). There is no band, pop-up or modal. It never outweighs the brief's filled mint.
- No word or link sits alone on a new line at 1440x900, 1280x800, 390x844 or 360x780 on any page, and no swapping component changes size when a reader makes a choice (`qa:line-breaks`, which clicks every tab, toggle, step, seat and carousel on `/`, `/ai-brain`, `/ai-gtm` and `/new-age-leadership`, and since 24 October 2026 also fails text cut off at the top or bottom of a box that hides overflow; Krish, 2026-10-24: "we don't ever get one word sprawl over to a second line and change the entire component size"; the rule is in `03_DESIGN_CONTRACT.md`).
- Every page carries the homepage's masthead and footer, identical within 1px at 360, 390, 412, 768, 1024 and 1440 (Krish, 2026-09-26: "The logo in the top left nav bar changes size depending on what page you're on, which is unacceptable"; "the bottom nav bar is super inconsistent across pages"). The footer is the brand, "Keep the final say on your best work." (since 25 November 2026), Subscribe, the route rail on wider screens, Privacy and Terms as two separate 44px links, and "© 2026 Mindmake." on the left edge. On phones it fills the width on the masthead's gutter; there is no Contact link (the address is on /about, /privacy and /terms).
- The homepage hero turns its headline once through six lines and rests on the first (Krish, 2026-09-27; reordered 2026-10-15, "the most impactful first"; the closing chapter's headline joined second with S6; reset on 25 November 2026): "AI can copy almost anything except your taste.", "Own your judgement, and amplify it.", "High standards deserve an AI that knows yours.", "Keep the final say on your best work.", "Amplify your judgement, and the business follows." and "Build the human + AI business that augments your vision." A unit test holds the first to the generated h1 (`src/test/hero-rotation.test.ts`). The second and third screen for standards and taste early in the turn ("the headlines need to filter out people that don't self-identify with this"). Each is set in the same three fixed lines at every width ("every headline takes exactly the same amount of lines on mobile and desktop"), underlines its "you" or "your" as it arrives, and the h1 keeps the approved headline as its accessible name; reduced motion, no script and crawlers see only that one (`heroRotation.ts`). On a phone the headline and lede sit just above the doors ("close the gap on mobile"). Since 25 November 2026 the lede reads "So we build your AI brain out of it, for the people who shape creative work, culture and sport."
- The analytics notice never stacks on the action bar (S6, Krish, 2026-10-24: "the bottom panel is horrible"). On a phone it docks under the masthead (Krish, 2026-10-24, restored in PR #343); on a desktop it sits after the footer so it never covers content (Krish, 2026-11-25). Allow and Decline stay equal.
- No page carries caveat or disclaimer labels: no "Illustrative machinery", "Illustrative team", "Illustrative sequence. Not evidence." or "illustrative example" lines (Krish, 2026-09-26: "Get rid of all the annoying asterisk commentary, like illustrative machinery, from the whole"). Generated films and example teams remain what they are; the page simply does not narrate it. The private brief document and its email keep their one "not advice" line.
- Page changes use the ruled line (`src/components/RouteTransitions.tsx`). Same-origin links stay in the app, the next page's code is fetched before the swap, and the two pages cross over about 720ms (Krish, 2026-09-27: the transitions were "so blunt, needs to be much smoother"): the old page fades out, the new one fades in and rises 10px into place, the masthead holds still under its own view-transition name, and the ruled line remains as a fainter sweep. Only the page's own masthead carries the name, not the menu's, because a duplicate name on screen makes Chromium refuse the transition. Media that has not painted when a page mounts fades up instead of cutting in (`MediaArrival.tsx`), most visibly the `/ai-brain` film, and nothing waits more than 2.5s. Back and Forward restore the reader's scroll position. Reduced motion and browsers without view transitions get the same navigation with no animation. Both components render nothing, so hydration is unchanged.

## Non-regression contract

1. Between the opening and the footer the homepage carries three sections (25 November 2026): "Every new technology asks us to change how we think.", with the four eras as a carousel of tiles on their pictures that turn in place; "We build yours with you in 30 days.", with "A rule worth keeping" and the six-wish chooser "What would you do more of?"; and "What the work made possible.", with three results on their stories' pictures, two client voices and the way to explore and start. The opening is at least one screen tall and grows to hold everything it carries. Nothing on the homepage pins. The stories are eighteen use cases and twelve labelled examples grouped by six wishes, and never pin; `/new-age-leadership` keeps its own reach, practice and story chapters from the shared source. R3's history pin, authority, leadership-dividend and route chapters are retired from `/`. The two-section homepage and the five situations it replaced are recorded in `../history/LOG.md` (27 November 2026).
2. No wheel/touch cancellation anywhere. No swapping component changes size when a reader makes a choice: every panel that swaps holds all its states in one place. Without scripts every state reads in flow (the eras show question and answer, the beats one after another, the team as a document). Every state stays reachable from its direct controls on reduced-motion and short screens. `/new-age-leadership` keeps its pinned chapters and their r46 phone sweep.
3. Proof of a swapping state observes visible text after each actual control and the height of the component around it. A screenshot, state attribute or entrance reveal alone is not proof.
4. Preserve the selected masthead/content alignment: every section takes the fixed masthead's gutter, and `/new-age-leadership`'s chapters pin under its masthead. Device-specific compositions remain distinct. No clipping, collisions, hidden actions, blank substitute panels or fixed-nav/cookie overlap.
5. Menu and LeadBrief retain visible focus entry, Escape/Back recovery, a visible restored opener and no stale inert background. Route transitions retain hydration and lifecycle cleanup. Hidden states must not remain keyboard-reachable or falsely current.
6. Keep the existing company-first LeadBrief, route history, validation, data and sending boundaries. A useful preview is not a sent email; actual delivery and persistence require their own evidence.
7. Keep all public route families, editorial/detail routes, answers, FAQ, contact, legal destinations and Media reachable. `/new-age-leadership` remains a companion route; the R3 homepage does not authorise its deletion or redirect.
8. Preserve accepted labels: Home, Build your AI brain, Build your AI business, What you can do, Your 2-minute AI upgrade toolkit, Questions we get asked, About us, Media and Start building your AI brain (`PRIMARY_ROUTES`; Krish renamed the four content routes and added Home and About us on 25 September 2026, r47; the toolkit joined and Ideas you can use left the menu on 19 November 2026, with `/blog` still indexed; the earlier labels are preserved in `history/LOG.md`). On a phone the footers carry no route list; the menu does. Each page's title matches its label. Keep exact R3 wording, selected supporting labels and evidence boundaries rather than applying superseded blanket rules as a redesign instruction.
9. Proof families remain separate. Generated imagery is not client evidence. Brain fixture meaning and GTM evidence freshness/recovery must remain truthful. No invented claims, public price/duration, new product or public diary route.
10. Rejected surfaces remain evidence, never implementation foundations. Preserve the rejection and supersession chain rather than asking Krish to repeat settled choices.

## Feedback, review and authority

[feedback-ledger.json](feedback-ledger.json) is the feedback reconciliation register, governed by [FEEDBACK-WORKFLOW.md](FEEDBACK-WORKFLOW.md). Capture feedback and decision notes verbatim, bind them to the exact surface and retain observable acceptance evidence. Submission is not approval. Unresolved blocking feedback prevents advancement.

`quality/website-redesign/continuity-contract.v1.json` retains MMR/MMF requirements and their original recovery context. Apply the accepted rulings with their recorded supersessions; old candidate status and old next-session commands are historical, not today's execution plan. The current `quality/website-redesign/experience-quality.profile.json` and `quality/award-panel/rubric.v3.json` govern applicable review.

Only Krish may approve a material surface or accept an MMF exception. A change is material when it changes first notice, next understanding, the interaction model or signature visual language. Show the exact rendered desktop/mobile change before material approval; judge consensus cannot grant that approval. Keep judge definitions separate from completed independent submissions and evidence-bound verdicts. A failed or inconclusive hard gate cannot be averaged away.

Local implementation, commit, merge, preview, production promotion and publication remain distinct authorities. The completed publication does not preauthorise future releases or material reinterpretation.

## Checks before changing a public surface

- Read `AGENTS.md`, `NOW.md`, `CLAUDE.md`, `06_CURRENT_STATE.md`, this state and the continuity contract; inspect Git status and preserve unrelated work.
- Run `npm run qa:website-restart` and the applicable source-lock/adapter checks. Use `npm run qa:website-approved-visuals` when verifying the preserved Brain/GTM recovery references; use a fresh self-owned runtime, not an ambient server.
- Material presentation uses `npm run review:material -- quality/website-redesign/material-review-candidate.json`; the current candidate and evidence must match. Older review receipts do not certify a new source.
- Before merging: the current canonical build, unit/lint/type checks, `npm run qa:homepage-release:pre-merge` (Chromium only), feedback-ledger release check and applicable interaction/backend proof. After the merge, CI runs `npm run qa:homepage-release` and `npm run qa:release-routes` on main across Chromium, Firefox and WebKit; agents read only the Chromium result and never run or wait on Firefox or WebKit unless the task needs them (Krish, 2026-09-26). Keep assertions, expected case counts, screenshots, source hashes and failures.
- The release route matrix uses Chromium/Firefox on Linux and WebKit on macOS against one shared built artifact. No browser assertions or timeouts are waived. Linux WPE video compatibility is not certified.
- Report built, committed, merged, deployed, live and verified separately. Do not claim a blind `world_class_winner` result from schema checks, screenshots or another candidate's verdict.

## Outstanding limits

Physical iPhone Safari with VoiceOver and Android Chrome with TalkBack remain not run. Krish's explicit exception applies to the 24 September release only, not future releases. Browser emulation is not a physical-device pass. The exact authority is retained in [the release pointer](RELEASE-2026-09-24.md#release-only-accessibility-exception).

The dependency audit's package entries (25 on 26 October 2026; see `06_CURRENT_STATE.md`) remain upgrade work; the bounded applicability review found no confirmed visitor-reachable blocker, not a vulnerability-free certification. Future follow-up sending and other-client harness installation are not certified by website browser checks.

## Decision provenance

The [full pre-consolidation state](../history/ARCHIVE.md#archive-2026-09-24-website-redesign-state-md) preserves all atomic selections, exact owner wording, corrections, rejected candidates, hashes and failed evidence. In particular, retain SHELL-CONTENT-EDGE-01, SHELL-SHARED-LANGUAGE-01, HOME-MESSAGE-COMBINATION-01, HOME-HISTORICAL-STORY-COMBINATION-01, HOME-AUTHORITY-CHAPTER-COMBINATION-01 and its corrected mobile acceptance, HOME-HISTORY-BRIDGE-HIERARCHY-01, HOME-LEADERSHIP-DIVIDEND-COMBINATION-01 and HOMEPAGE-SCROLL-BUILD-001 with their scope and supersession links.

The [release archive](../history/ARCHIVE.md#archive-2026-09-24-website-redesign-release-2026-09-24-md) retains exact CI, deployment, public readback, platform-diagnosis and rollback receipts. Earlier homepage concept decisions remain discoverable through the unchanged historical document paths. Do not create a competing state or decision-history document.
