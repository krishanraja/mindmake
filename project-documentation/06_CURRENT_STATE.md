# Mindmake current state

Current as of 24 December 2026, read against the source; each live reading
carries its own date. This file owns live identities, what was verified and when, and the known limits. It is current delivery truth, not a
changelog: superseded lines live only in [history/LOG.md](history/LOG.md), and
the whole text this file replaced on 26 October 2026 is kept verbatim in
[history/ARCHIVE.md](history/ARCHIVE.md#archive-2026-10-26-06-current-state-md).
A dated reading below is true on its date, not forever: retrieve the live
deployment before any deployment or rollback.
Commercial authority: 00_NORTH_STAR.md and 01_CANON.md. Design: 03_DESIGN_CONTRACT.md.
Accepted surface and change guards: website-redesign/STATE.md.

## Unlisted Vision Brain and Creative Brain pages

The two public links are https://mindmake.co/visionary and
https://mindmake.co/creative. A tap or click on the exposed opening film
reveals both choices. Keyboard users can focus Explore the artwork and
press Enter. The footer and sitemap omit the rooms. Both retain noindex,
nofollow and no-referrer. Anyone with the link can open the experience.

The homepage includes two compact previews at the end of the HTML.
Opening the chooser reuses the decoded artwork. The two links are
created only when someone activates the entrance. The original WebPs
cover browsers without AVIF and arrivals via the client-side router.
Each picture moves independently while the chooser is open. The silent
loops were rendered from the eye and silk meshes at their opening poses.
They load only on discovery. Reduced motion keeps both pictures still,
and data saving skips the video downloads.

The Vision eye and Creative silk use the approved private studio build
`872968f`. Only the two room documents and their supporting art ship.
The public documents use clean links, a home label, a favicon and separate
share cards. Keep the public opening scripts and their CSP hashes in sync.
They keep the chosen type pair on a quick round trip, handle an interrupted
fade on Back and preserve the next tap after a drag on the artwork.

Check a touch drag, open Meet your AI brain, try Remember, Challenge and
Surprise, close it and switch rooms. The email link still opens a draft.
There is no submission on a tap. Run
`node scripts/qa/room-anchor-history-check.mjs` against a local build or
pass the production origin to check recovery from delayed assets, an
early tap and Back. Physical screen reader behaviour remains unverified.

## Live release

- Public site: https://mindmake.co. Repository krishanraja/mindmake; a merge to
  main promotes production automatically, documentation-only commits included
  (they do not change the application).
- Vercel project: prj_GqamX3psD0cGpGCDXRu0ljET7zap; team: team_iXZBozK4Ss7NHuyNk8L9wmO6.
- Last verified production baseline, 26 December 2026: `63b4f73` (#452), named
  by GitHub's deployment record. Its Chromium checks passed on main, and
  `/creative` and `/visionary` were opened live on desktop and phone with no
  script refused and no page error. If it has to be undone, the frontend
  rollback point is `356c6c4` (#450), the version before it: production served
  it and its whole run on main passed. Going back to it undoes only #452. A
  frontend rollback leaves migrations and edge functions as they are.
- A later merge, documents included, becomes the served commit: read it live in
  GitHub's deployment record and the Vercel production alias.
- Previous browser baseline, 20 December 2026: `2387495` (#429). The AI Brain opening
  film offers its existing MP4 first, which keeps WebKit on macOS responsive.
  #424 to #428 changed checks, tests and internal notes only: the browser verifiers follow today's
  masthead and footer, and WebKit routes run one process each. GitHub's
  deployment record names `2387495` for production, and all four route-lock
  jobs passed on it (run 50640262690: approved routes, Chromium, Firefox and
  WebKit) after five red runs on main that day. Rollback: `44caf42` (#422).
- 18 December 2026: Vision Brain and Creative Brain reached from the homepage
  artwork (#418 to #421). 15 and 16 December: Markdown copies of every indexed
  page and crawler counts (#395, #396), the toolkit back and the menu gone
  (#397 to #400). 17 December: homepage sheets open with the scroll (#402) and
  the story loop, every switch off (#403).
- 26 December 2026: the weekly module counts (#446) and the step from a kit to
  an answer page, with the list of answer pages (#447), merged with Krish's
  yes. Production answers from `ff34bc2`: `/.well-known/answers.json` matches
  main, the sitemap and the answer feed match a build of that commit, and the
  metadata audit passes on 35 pages and 41 images and icons
  (`artifacts/homepage-release/discoverability-mindmake.co-2026-12-26T19-03-53.042Z.json`).
  Rollback: `eebf3b5` (#445).
- 26 December 2026: the first answer page written from a kit (#449,
  `a8801ff`), with Krish's yes to its words: `/answers/slow-down-ai-rollout-until-have-clearer-governance-place`.
  First read live at 19:31:02 UTC, signed out: the page, its Markdown copy and
  its share picture answer 200, and the answer list, sitemap, `llms.txt` and
  feed match main. The site now has 36 indexed pages. Rollback: `ff34bc2` (#447).
- 26 December 2026: all 36 share pictures redrawn in Archivo, Newsreader and
  Plex Mono (#450, `356c6c4`), with Krish's yes. They had been drawn in
  fallback fonts, because the browser refused the script's `file://` fonts; the
  script now embeds them and stops if one does not load. The coordinating
  session compared all 36 on mindmake.co with the merged files: identical.
  LinkedIn and other sites may show their stored copy of an old picture for a
  while. Rollback: `0297247` (#451).
- Read on 21 December 2026 over HTTPS: `/`, `/ai-brain`, `/visionary`,
  `/creative`, `/brain-modules`, `/measure-your-ai-judgement`, `/onboarding`,
  `/ai-brain.md`, `/answers/feed.xml` and `/.well-known/offer.json` answer 200;
  `/ai-gtm`, `/case-studies` and `/answers` redirect (308) and `/talk` (307) to
  the addresses below; the sitemap lists 35 pages.
- Brief release, 17 December 2026: the brief in three screens with a
  confirm link and the note (#404), the deep read of the person and their
  company (#406), then fixes forward from live reads of Mindmake, an outside
  company and a leader there (#408 to #414): sector, tags and news, one
  story per move and one outlet per source, the page accepting one to three
  tags, a mostly good brief kept and mended, the career row fitting a phone,
  plainer wording written from outside the company, a fresh headline, and
  time budgets under the page's limits. Head `d45669d` (#414), each merge read
  back on mindmake.co. Rollback: `6c73320` (#406) for the fixes, `52106f2`
  (#404) for the deep read, `246cef8` (#403) for the whole brief change; the
  functions roll back by redeploying the matching commit. The deep read's own
  code, `supabase/functions/brief-deep-read`, changed on 30 December 2026 (repeated
  stories and old job adverts); #432 and #442 changed the functions that store and deliver the brief (Backend, below).
- Earlier application release: the creative repositioning, PRs #337 to #343,
  merged on 26 November 2026 (merge `19c81d25`, PR #343; GitHub's production
  deployment record for that commit reports success at 04:30 UTC). Positioning
  and copy approved by Krish on 25 November 2026 (`00_NORTH_STAR.md`). #337
  repositioned the site for the people who shape creative work, culture and
  sport: the headline "AI can copy almost anything except your taste.", the
  doors Build your AI brain and Build your AI business, a rebuilt `/ai-brain`
  (the liquid Brain), `/ai-gtm` refocused on making, sharing and earning,
  every story organised by six wishes with twelve labelled examples, and one
  motion system across the site. #338 to #343 were fixes forward: route tests
  given time to render the new `/ai-brain` (#338), the phone media line and
  Safari focus return after the brief (#339 to #341), the fixed header cleared
  on small phones (#340), the core navigation check following the homepage
  menu's real links (#342), and the `/new-age-leadership` gutter with the
  cookie notice back under the masthead on phones (#343, Krish's 24 October
  ruling). Rollback: `2774ead8` (PR #342) for the last fix, `f7439bf1` (PR
  #336) for the whole repositioning. No change under `supabase/`, `api/` or
  `vercel.json` between `f7439bf1` and `19c81d25`. A production
  readback of the live pages after the merge: not read.
- Releases between PR #277 (6 November 2026) and PR #336 (23 November 2026)
  are not itemised in this file; GitHub's merged pull requests are the record.
- PR #277 (merge `9353eba`, 6 November 2026): all 16 attendee brands on the
  `/case-studies` rail and every homepage section fitting below the masthead
  on a desktop. Detail in history/LOG.md, 27 November 2026.
- PR #256 (28 October 2026): the brief's "Keep the private brief"
  at the bottom right, bigger and pulsing with no line beneath it, and the
  analytics question asked inside the brief, merged on 28 October 2026 on
  Krish's approval (his words: "I also want the green button in the bottom
  right, bigger, pulsing and without the accompanying text beneath it." and
  his choice "Ask inside the brief"); GitHub's deployment record for its merge
  commit names the production deployment. Rollback: the preceding
  production, `ec08a0b` (PR #255). No backend change.
- PR #255 (28 October 2026): the brief request records which growth placement
  it came from and `/privacy` says so, on Krish's approval ("Yes do number
  two"), after the migration and `submit-mindmake-brief` v24 (Backend, below).
- PR #254 (28 October 2026): the brief's steps in Google Analytics after
  Allow and a growth placement's tag held in page memory (Analytics, below).
- PR #250 (26 October 2026), the brief in fewer clicks, merge `6b86220` on
  Krish's approval ("Approved. Merge #250, deploy the brief function, and read
  both back."), production deployment
  mindmake-8wmgynped-krish-rajas-projects.vercel.app: from the homepage hero,
  the footer and `/ai-gtm` on a phone the brief reaches "Check your email." in
  8 clicks (11 on desktop and 14 on a phone before), read back that day.
- The releases before it, newest first, each read back in history/LOG.md under
  its date: PR #248 (26 October 2026, Krish's phone review of S6), PR #246
  (24 October 2026, CI runner pin, no site change), PR #245 (24 October 2026,
  S6, three sections on every page), PR #244 (21 October 2026, the answer hub
  and machine-readable discovery) and PRs #242 and #243 (19 October 2026, the
  two legal entities).
- Main's post-merge route lock on `19c81d25` (run 45755491040, "Approved
  route lock") passed all four jobs: approved-routes and browser-verification
  in Chromium and Firefox on `ubuntu-24.04` and in WebKit on `macos-latest`.
  It is the first release recorded here with Firefox and WebKit read as
  passing.

## What the live site is

Read from the source; dates beside each line say when it changed. `website-redesign/STATE.md` owns the accepted
detail and `01_CANON.md` the exact copy.

- `/`: the R3 opening (film, a headline that turns through six lines and rests
  on "AI can copy almost anything except your taste.", the lede "So we build
  your AI brain out of it, for the people who shape creative work, culture and
  sport.", one door (the AI brain's; 28 November 2026), the opening's one way in,
  filled in mint; once it scrolls away "Your AI brain →" sits in the
  masthead until the close's own button is on screen (3 December 2026)),
  then four sheets (2 December 2026): "Every
  new technology asks us to change how we think." with the four eras as a
  carousel on their pictures; "What AI without a brain will do to your
  judgement." (3 December 2026), five
  cards behind ink curtains whose claims fill and lift as each card rises
  into view, the picture faint through the curtain until then, and fall or
  lift again on a tap (the vividsites Counter Curtain, adapted); "Ways an AI
  brain can level you up.", nine tilt cards, each a bright picture and a
  promise under ten words that turns over (`src/data/ways.ts`):
  one per wish, to its anchor story or a labelled example, then production,
  distribution and monetisation; and "We build yours with you in 30 days."
  with its line, the client quotes one at a time, the 4000+ count and the logo
  rail, and "Explore your AI brain →"; then the footer. Nothing on it pins.
- `/ai-brain` (`src/pages/AiBrainLocked.tsx`, title "Build your AI brain";
  rebuilt 28 November 2026): the hero film playing again, "Teach your AI
  what experience taught you." and one sentence; the homepage's sheets; "The
  questions only you can answer." with one question; "Your AI brain knows how
  you think." with its three truths on one trace; the 30-day Sprint, its
  weeks on the same trace ending in what stays with you; and beside the words the
  AI brain in 3D, lighting the part each passage is about as the reader
  scrolls (North Star, Vision, Taste, Judgement, Preferences, Standards).
- `/ai-gtm` retired on 28 November 2026 and redirects to `/ai-brain`; its
  three levers are the last three ways cards on the homepage. Since #381 the app redirects an in-app click too, and
  the Decision Balance on `/new-age-leadership` no longer links to it (a click
  there used to show "There is nothing here.").
- The Read line (M7, live since #381): "Make Your Mind
  Up: Brain Food, free", linking to makeyourmindup with `from=mm` and the
  surface, on the brief email, the brief's success step, the site-wide exit
  sheet and the day-14 email, and on the audit's close once Krish switches it
  on. It shows only while makeyourmindup's publication.json says Brain Food
  sent in the last 7 days; read that file live to know
  whether it shows. `05_LEAD_DELIVERY_SPEC.md` owns the detail.
- On `/ai-brain`, "Prefer to …?" with "See how we compare →" opens the
  comparison set, beside "Explore the stories". It left the homepage on
  2 December 2026. `03_DESIGN_CONTRACT.md` owns the rules.
- Every way in that opens the brief in place keeps a tap made before the page
  has started and opens the brief as the page starts (11 November 2026,
  `src/lib/earlyStart.ts`); before, a tap in those seconds did nothing.
- `/new-age-leadership`: the approved companion. It keeps its own pinned
  history, reach and practice chapters, the story chooser from the same source
  and "The returned hour".
- `/case-studies` retired on 28 November 2026 and redirects to `/#ways`
  (`/testimonials` to `/#words`).
- Shell pages: `/2-minute-ai-upgrade-toolkit`,
  `/blog` with `/blog/:slug` (indexed, not in the footer), the answers at
  `/answers/:slug` (`/answers` redirects to `/blog`), `/faq`, `/about`,
  `/contact`, `/privacy`, `/terms` and the unlisted, noindex `/alumni`.
- Unlisted and noindex, each with its own job: `/brain-modules` with one page
  per module and `/brain-modules/download` (eleven modules on sale,
  `src/content/kits.ts`; `/parts` and `/kits` redirect there),
  `/measure-your-ai-judgement` (the free audit; `/who-decided` redirects there)
  and `/confirm` (the brief's confirm button).
- `/line`: the unlisted, noindex page behind a leader's private link to the line,
  a phone number answered by software. They agree there, ring it, and keep, change
  or leave out up to three short lines in their own words. Live since 28 December
  2026; section 13 of `/privacy` says what is kept. Control Center makes the links, and since
  30 December 2026 (Krish: "Offer the phone line to everyone who confirms a brief") so does a confirmed
  brief: the confirm page and the brief email carry "Rather say it than type it? Open your private line"
  while the line is switched on. One open link for each address, the same one Control Center would get.
  WhatsApp is built and not offered: it needs Krish's sign-in with Meta in
  ElevenLabs. Finished calls are read every ten minutes since 12:42 UTC that day,
  when Krish gave the ElevenLabs key permission. No real call has come in yet.
- `/l/<token>`: the noindex page behind a SendLinks link
  (`public/l/index.html`). It asks the service named in the
  `SENDLINKS_OPEN_BASE` environment variable (`api/sendlinks-config.js`), so
  the address stays out of this repository. Never cached, no referrer, and no
  page links to it.
- `/optout/<token>` (Ruling, Krish, 2026-11-15: the opt-out link lives on a mindmake.co path that forwards to
  Control Center): the one-click opt-out link under every cold email. `vercel.json` rewrites it, token unchanged and
  method kept, to Control Center's `/api/optout`, which owns the page and the deletion; it is noindex, never cached
  and sends no referrer. Nothing links to it until Control Center switches cold email on.
- `/onboarding` (Krish, 2026-12-03): Mindmake onboarding, the client setup tool reached only by a
  personal signed link. `vercel.json` rewrites `/onboarding` and `/onboarding/:path*`, prefix and
  method kept, to the `mindmake-onboarding` Vercel project, built from
  `krishanraja/mindmake-brain-onboarding`, which owns the page, its API and its documentation. It is
  noindex, never cached and sends no referrer, with no menu link and no `pages.mjs` entry.
- `/feedback/dtd` (Krish, 2026-11-02): an unlisted, noindex feedback form for
  DoThinkDo staff, one screen at a time (Krish, 2026-11-02): pick what they
  liked, one screen per pick, then the same for what to do better, then send.
  Each comment screen offers starter sentences with blanks that must be
  finished in the person's own words; the server refuses a leftover blank. The
  `submit-dtd-feedback` edge function emails every response to the address in
  its `DTD_FEEDBACK_TO` secret and stores nothing. It speaks as Krish, first
  person, opening on a note from him, and is prerendered as an unlisted page
  (`unlistedPages` in `scripts/prerender.mjs`) so it never paints the
  homepage first. `/alumni` is prerendered the same way, so neither unlisted
  page is served the homepage shell. Starters are sentence openings with one
  gap at the end; a comment that stops where a starter stops is refused.
  An unticked box beside the name asks permission to quote the response in
  Mindmake's materials (wording version `dtd-quote-consent-v1`); the email
  records yes with name, yes anonymous or no, and the exact sentence agreed.
- No menu (Krish, 16 December 2026). Every page carries the same masthead:
  the logo, the page's next step as one mint button ("Your AI brain", or
  "Start your brief" on `/ai-brain`; on the homepage it shows once the hero
  door has scrolled away), then "Toolkit", in the same words at every size.
  The footer carries every page on desktops (`FOOTER_ROUTES` in
  `src/lib/publicLinks.ts`): Home, Build your AI brain, Your 2-minute AI
  upgrade toolkit, Questions we get asked, About us, and, off the homepage,
  Start building your AI brain (`START_LABEL`) and Our media channel. The
  homepage carries no subscribe in its masthead or footer, and its generated
  markup, styles and runtime carry no menu layer (stripped 16 December 2026).
  On a phone the footer is under half its old height (Krish, 30 December 2026: "this takes up about 3X
  too much space"): about 180px from about 430px. It keeps Home, the questions, about us, the publication,
  the legal pair and the companies; the statement and the three links the fixed masthead already carries
  (the AI brain, the toolkit, the way in) are left to wider screens.
- One journey (Krish, 2 December 2026: "Homepage > Brain page > Media
  Subscription / Lead Capture"): every way forward on the homepage leads to
  `/ai-brain`; `/ai-brain` closes on "Start your brief" alone (Krish, 30 December
  2026); the publication and the toolkit are in the footer beneath it. The exit
  offer is the same two cards everywhere, the audit and the brain modules (Krish,
  30 December 2026). It
  shows once a visit, after 8 seconds, when the reader leaves through the
  top of the window or scrolls back up 600px fast from past half the page; on
  the homepage a flick on a phone counts for 1.5 seconds after the finger lifts.
  The toolkit page is one ladder: the audit as the full card, the brain modules as a row
  under it and the publication as one line; the exit sheet draws its two in the same order. Ruling (Krish, 2026-12-30): "Yes to all and merge to main. Everything.", to "Shall I merge pull request #471 and put the ladder and smaller footer live on mindmake.co?" Ruling (Krish, 2026-12-30): "yes to all", to "Shall I merge pull request #470 and put these changes live on mindmake.co?"
  On the homepage that scroll must come from a wheel, trackpad or finger, so
  the keyboard and in-page links stay quiet (Krish, 11 December 2026).
  A phone reads the same homepage as a desktop. The opening artwork
  reveals the room choices on request (Krish, 18 December 2026). The
  original mobile entrance sheet stays retired.
- Every homepage heading and every curtained card's claim sits in two fixed
  rows on every screen; the heading size scales down on narrow phones so the
  longest row fits (Krish, 2 December 2026).
- Every page load opens on a short splash: the faceted brain swings in on a
  spring and the ink lifts off at 0.82s, gone by about 1.35s (`index.html`,
  `SPLASH`); skipped under reduced motion and without script. Under touch,
  every card on every page squashes, stretches and springs back
  (`src/lib/elasticTouch.ts`); a swiped row scrolls and snaps without a lean.
- `/brain-modules` shows the faceted brain of `/ai-brain` with a module
  sliding into it (`public/media/parts/brain-module-r2-*.webp`).
- www.mindmake.co, themindmaker.ai and www.themindmaker.ai redirect to
  mindmake.co preserving path and query. Canonical non-root routes omit
  trailing slashes.

## Visitor journey

Every way in opens the same LeadBrief, in three screens since 17 December
2026: the work email and **Show me**; the deep read of the person and their
company with "Which is closest to your week?"; then the brief "From Krish",
on screen at once, with **Send it to me** (a confirm link by email; nothing
reaches Mindmake until the visitor presses Confirm on `/confirm`), **Save**
(the phone's share sheet, or a download) and the note ("I'll reply myself
within two working days."). `?talk=1` opens the note on any page that mounts
the brief, and `/talk` redirects there. On a phone the focused field stays
between the header and the keyboard (`npm run qa:lead-keyboard`).
`05_LEAD_DELIVERY_SPEC.md` owns the payloads, the deep read, privacy and
failure paths.

The brief carries no publication choice and subscribes nobody. Where the site offers the
publication is in [02_PUBLICATION.md](02_PUBLICATION.md), "How mindmake.co
connects to it"; every one of those links opens https://makeyourmindup.ai, where
its own Subscribe free button is.

The personal-read API remains deployed, but is not a second form in this
frontend. The retained daily-news API is not evidence that a live board is
rendered anywhere on the site.

Analytics: Plausible (cookieless) counts every visit. Google Analytics
(`G-SMXQH8E4CM`) is consent-gated from `index.html`: nothing is requested from
Google and no cookie is set until the visitor chooses Allow on the privacy
notice, stored as `mindmake_consent=analytics`; Decline stores `essential`. The
older `accepted` answer was given to a Plausible-only notice and never counts
as a yes. On a phone the notice docks under the masthead, full width (Krish, 24
October 2026, restored in PR #343); on a desktop it sits after the footer so it
never covers content (Krish, 25 November 2026). `/privacy` sections 4 and 5 name every tool
and section 5 carries "Change your analytics choice", which also clears
Clarity's `_clck` and `_clsk`.

Since 13 November 2026 Microsoft Clarity (project `zd4m5xlj05`) loads under
the same Allow (owner request: "Copy and paste the Clarity code into the
<head>"). Clarity's own snippet sits unchanged inside `mmLoadClarity` in the
`index.html` head, called for a stored `analytics` answer and from either
Allow (`src/lib/consent.ts`); before that nothing is requested from Microsoft.
Once loaded it is sent `consentv2` with analytics granted and advertising
denied. The brief's panel carries `data-clarity-mask="True"`, so recordings
show its movement and never its words; Clarity's own default masks every
input elsewhere. Because Allow now covers two tools, the page notice asks
"Analytics cookies?" with the Privacy link that names them. QA runs store
`accepted`, `declined` or `essential`, so they never load Clarity or Google.

Since 28 October 2026 (PR #256) a brief asks the same question on its first
screen when no answer is stored ("Can we use analytics cookies on your
visit?", Allow and Decline, inside the panel), because a brief opened
straight away covered the notice. Both answer through `src/lib/consent.ts`
(the same key, Allow loading the tag, Decline dropping a held placement tag);
the page notice stays away while a brief is open; Allow there sends
`brief_open` and the current `brief_step` once; nothing in the brief waits on
the answer.

Since 28 October 2026 Google Analytics also receives the brief's steps, only
once Allow has loaded the tag on that page (`trackBrief` in
`src/lib/analytics.ts`): `brief_open`, `brief_step` with a fixed step name
(`email`, `read`, `brief`, or `talk` for the note on its own) and
`brief_submit` when the server accepts **Send it to me**, each with
`brief_route`, never a name, address, company or typed text. Nothing is
queued before Allow. Which of them count as key events is set in the
Analytics property, not in this repository. Plausible's `scoping_request` is
unchanged. A growth placement's tag (`utm_source=growth-<path>` with
`utm_medium=referral`, the shape growth-mindmake places) is read from the
arrival address by the head script into page memory and queued before the
config, so the first page view after Allow carries it; any other source or
medium is not held, nothing of it is written to the device, and Decline drops
it (`src/lib/visitTag.ts`). `/start` keeps the query string at the edge (a 307
to `/?...&start=1`) and in the client route. Since 28 October 2026 (PR #255)
the brief request records the same held tag beside its entry route:
`placement` in the request, `utm_source` and `utm_medium` on the private
request row, read from page memory only and never from the address, and
`/privacy` section 2 says so. With no tag, or after Decline, both are null;
the function rejects any other shape and the row's CHECK constraints hold the
same rule.

On 26 December 2026 the three brief events were watched in Chromium against a
local copy of this source, with Google, Clarity and the backend stubbed: a
stored Allow, and an Allow given inside the brief, each sent `brief_open`,
`brief_step` for `email`, `read` and `brief`, and `brief_submit`, all with
`brief_route`; a stored Decline sent none; the note sent `brief_open` and
`brief_step` for `email` and `talk`. `brief_step` is never on `brief_submit`,
and sending the note sends no Google event. The coordinating session
read the Analytics property the same day: `brief_submit` is already marked as
a key event, and a rule inside the property also makes one from every page
view. Until Krish deletes that rule, the property's `brief_submit` count is
not a count of briefs sent. The rule is not in this repository, and the
stubbed browser reading above could not have seen it.

## Discovery and machine-readable surfaces

`npm run qa:discoverability -- --base=https://mindmake.co`, bound to `86dcf6d`,
passed on 26 October 2026 at 15:27 UTC: 36 routes, initial and hydrated heads,
and 42 metadata assets, no failures
(`artifacts/homepage-release/discoverability-mindmake.co-2026-10-26T15-27-26.825Z.json`).
Read the same day:

- `/answers/feed.xml` serves an Atom feed of all fourteen answers in full.
- `/.well-known/answers.json` lists every answer page with its question and
  address, for growth-mindmake (live since 26 December 2026, #447). `shipped_at` is the time a page went live, from its
  `live_at`, and is null until someone has read it. A null page is not
  declared as shipped (answers-engine `docs/VENTURE-CONTRACT.md`). Of the
  fourteen, thirteen were not written from a kit and are null. The fourteenth
  (#449) was, and has 2026-12-26T19:31:02Z.
  `llms.txt` carries the plain summary and both ways in; `llms-full.txt`
  carries every answer, read and `/faq` question in full.
- `robots.txt` names fifteen AI crawlers in their own group, with the same
  rules as everyone else. Training-crawler policy was not changed.
- Structured data: answer pages carry Article, FAQPage and BreadcrumbList tied
  to the one `#organization` node; `/faq` carries an FAQPage; `/about` carries
  the practice as a ProfessionalService and its founder as a Person.
- `.github/workflows/answers-weekly.yml` opens the weekly brief issue from
  `answer-backlog.json`, with the weeks missed since the last page, and closes
  the briefs it replaces. Cadence and the quality bar are in `01_CANON.md`,
  "The answer pages".

Technical eligibility is not evidence of indexing, ranking or AI citation.

## Backend

The production Supabase project is the one in `supabase/config.toml`.
Versions read back from the Management API on 30 December 2026. Dates are the last deploy:

| Function | Version | JWT | Scope |
|---|---|---|---|
| brief-deep-read | 18 (30 December) | off | The deep read and the brief written for a choice (`05`, "The deep read") |
| submit-mindmake-brief | 48 (30 December) | off | Verified brief by confirm link, visitor/operator delivery with the deep brief, truthful day-14 disclosure/enqueue, the private line link in the brief email |
| mindmake-personal-read | 46 (30 December) | off | The note (`handoff`, reason `ask-direct`) and the retained personal read |
| mindmake-line | 6 (28 December) | off | The private line |
| enrich-company | 61 (24 September) | on | Domain-bound, corroborated literal company evidence |
| send-follow-ups | 25 (22 December) | off | Cron sender for the day-14 email |
| get-ai-news | 87 (2 September) | off | Retained cache API |
| aa-price-snapshot | 23 (14 December) | off | Daily price recorder |
| brief-pressure-counts | 11 (22 December) | off | Brief pressure counts |
| kits-checkout / kits-webhook | 30 / 35 (30 December) | off | Brain modules payment, receipt and delivery |
| kits-download / kits-members | 22 (11 December) / 14 (30 December) | off | Brain modules download page and members' free codes |
| parts-ai-stack | 12 (19 November) | off | Builds one company's research file by hand |
| submit-dtd-feedback | 21 (2 November) | off | A client feedback form |

The deployed source of `submit-mindmake-brief`, `kits-checkout` and `kits-webhook` was read on
30 December 2026 and carries #442. That day `kits-checkout`, `kits-webhook` and
`mindmake-personal-read` were deployed from `57ae183` with Krish's yes, JWT flags unchanged, and
read back: a module receipt now sets a reply address and says to press Install. The live code of
`kits-download`, `send-follow-ups` and `parts-ai-stack` was compared with this source the same day: nothing they
use has changed. Later that day `kits-members`,
`kits-checkout` and `kits-webhook` were deployed from `4cb5a74` with Krish's yes, JWT flags unchanged, and read
back: all three carry the corrected sentence for "Read a company's AI stack" and refuse an empty request.
[07_DEPLOYMENT.md](07_DEPLOYMENT.md) lists every function and its JWT flag.

Applied migrations since 1 December 2026, read back from
`supabase_migrations.schema_migrations`: `20261203120000`, `20261208120000`,
`20261209120000`, `20261210120000`, `20261217120000` (the confirm link lasts
24 hours), `20261217130000` (the note's call text purged after 90 days, daily
at 02:23 UTC) and `20261218120000` (deep reads, 7-day purge, 24-hour reuse).
Applied on 22 December 2026 with Krish's yes: `20261222100000` (a brain module
paid for by bank transfer is recorded and delivered) and `20261222110000`
(stalled briefs, operator notice retries and the honest hourly limit). The
functions that use them, `submit-mindmake-brief`, `send-follow-ups`,
`mindmake-personal-read` and `brief-pressure-counts`, were then deployed from
`ef50105` with their JWT flags unchanged. Each one's source was read back and
matches the repository, and each refuses an empty or unsigned request. No
operator notice or follow-up was waiting, and nothing was sent. Neither a real
bank payment nor a real stalled brief has gone through yet.
Stripe held no settled or failed bank payment event for the 30 days
to 21 December 2026 (read-only), so no such buyer is known to be waiting.
Applied on 26 December 2026 with Krish's yes: `20261226190000`
(`mindmake_module_counts(since)`), a service-role-only read of brain modules
paid for, taken with a member's free code and refunded, as weekly counts for
Control Center to call the way it calls `mindmake_lead_inbound`. It returns no
name, address or amount and changes nothing. The coordinating session that
applied it read it back that day: recorded in the migration history with the
file's exact text, eight finished weeks returned to the service role, and
refused to the public and signed-in roles. The same session reports that
Control Center has called it since that day and passes on counts only; this
repository cannot show that. No retainer is recorded in this
repository or its migrations, so it returns no count of them.
The operator digest goes to the operator mailbox (a secret, changed on
Krish's instruction on 17 December 2026 and proven by a digest arriving).

On 17 December 2026 the confirm-link brief, the note and the deep brief were
proven end to end on Krish's approved mailbox: the confirm email arrived,
Confirm returned confirmed, the visitor email carried the deep brief and the
operator digest arrived. Live reads of an outside company's general address and
of a named leader there (Krish's go each time, nothing sent) proved the read and
brief for an outside company and a named leader: the last one read in about
5 s and wrote the brief in about 3 s. Every synthetic row was deleted by exact
id and zero read back.

The older end-to-end proof, before the confirm link: on 24 September 2026 a
frontend canary on submit v20 completed research, verification, visitor
results and operator digest in INBOX, one ready brief and exactly one correctly
due follow-up, and a download matching the visible brief; exact synthetic rows
were removed and zero verified
([backend receipt](website-redesign/BACKEND-RELEASE-EVIDENCE-2026-09-24.md),
dated history). The 17 December proof above is the latest recorded here.

The owned themindmaker.ai alias maps to mindmake.co for research and
signatures only, never recipients. Arbitrary redirects and lookalikes are not
trusted. [05_LEAD_DELIVERY_SPEC.md](05_LEAD_DELIVERY_SPEC.md) owns payload,
privacy, retention, email and failure-path contracts.

## Commercial recovery

Since #442 (`be83ff7`, merged 23 December 2026) the site retains a draft and
request identifier for up to two hours in the same tab and history entry.
Completion clears the draft. A retry checks analytics consent again. The first accepted write owns any attribution. The
new server comparison ignores referral fields only for the new retry identifiers.

The module page checks a matching return against the order for up to 24 hours.
A payment redirect proves nothing about delivery. An older checkout function,
blocked storage or a different tab can leave no matching reference. In that
case the buyer sees help without a delivery promise. A provider acknowledgement
cannot establish inbox receipt.

**Deployment boundary.** Main promotes the website only. The three functions this needs
were read back live on 30 December 2026 and carry it. No new database migration or schedule is
required.

Local Chromium and PostgreSQL fixtures showed one accepted brief after a lost
response, one simulated delivery after settlement replay, denied renewal after
a full refund and no new token for a repeat free claim. Physical screen readers,
desktop installation, a real inbox and four-week cash impact remain unverified
for this change. See the [operator procedure](07_DEPLOY_RUNBOOK.md#commercial-recovery).

## Gates for the 17 December brief release

Each of #404 to #414 passed, before merge and in Chromium only, the gates
`CLAUDE.md` requires for what it touched: typecheck, lint, the full unit
suite (1,086 tests at #414), build, `qa:plain-language`, `qa:approved-routes`
and its self-test, `qa:homepage-handoff`, `qa:website-feedback`,
`qa:material-review:self-test`, `qa:line-breaks` and
`qa:homepage-release:pre-merge`, plus `qa:lead-keyboard` and
`qa:lead-contrast` where the brief's page changed, then the pull request's own
checks. The route lock was regenerated in #404, #406 and #411 for intended
edits only.

The active source lock is `quality/route-lock/approved-production.lock.json`,
generated by `npm run qa:approved-routes:update` and checked by
`scripts/qa/approved-route-lock-check.mjs`. It continues r48; the numbered
manifests r1 to r48 are frozen evidence, not a description of today's site.
Preserve the deterministic adapter and accepted source.

## Open work and evidence limits

- A real visitor (not Krish's own mailbox) confirming a brief has not been
  observed. Follow-up enqueue and due time are proven; an actual future
  scheduled delivery is not. Preserve the transactional email cap and truthful
  follow-up disclosure in 05.
- The deep read rests on outside data: the person lookup finds nobody for
  some addresses (it found nobody for Krish's own), news coverage varies by
  company, and the model's wording is checked by rules, not read by a person
  before it shows. The function's logs were not readable from the session on
  17 December 2026, so the cause of one 24 s read was worked out from the
  code's limits; budgets now bound it. The new wording of the C-15 proof line
  and the brief rules wait on Krish's review like any material change.
- Physical iPhone VoiceOver and Android TalkBack have never been run. Krish's
  exception covered the 24 September 2026 release only; every later release,
  #337 to #343 included, shipped without them. Automated WebKit on macOS now
  passes on main; neither it nor emulation is physical proof.
- A phone held sideways with the keyboard up has too little height for the
  brief, and a physical phone keyboard is unproven until Krish repeats the walk
  on a phone.
- Search Console and Bing property ownership and submissions were not verified.
  Indexing, search traffic, ranking and AI citation need external measurement;
  no ranking or citation is claimed. Social platform cache refreshes were not
  externally verified.
- Dependency audit on 22 December 2026: no known advisories, down from 28
  package entries. react-router-dom moved from 6 to 7.18.8, which cleared the
  only two that shipped to visitors, sharp from 0.34 to 0.35.6, and vite from 5
  to 6.4.6, which also brings a fixed esbuild. vite 7 and 8 are not needed for
  security and both drop older browsers by default (Safari 14 and 15 among
  them), so that move is a choice about visitors, not a routine update.
  `src/test/advisory-floors.test.ts` stops a cleared one coming back.
- `main` has no branch protection and no rulesets (read 26 October 2026).
  Checked workflows fail closed; privileged bypass remains possible, so a
  violation is not claimed impossible.
- Three QA scripts assert retired surfaces and are not release gates:
  `scripts/qa/full-route-continuity-check.mjs` (the deleted `#archive-title`
  and the retired Brain chapters),
  `scripts/qa/locked-material-production-check.mjs` (the retired Brain
  chapters) and `scripts/qa/locked-route-regression-audit.mjs` (the September
  prototypes against `/ai-brain` and `/ai-gtm`). The Brain's current proof is
  `src/test/brain-narrative.test.ts` and `qa:line-breaks`.
- The feedback ledger (`website-redesign/feedback-ledger.json`, a record, not a
  merge gate) counted on 27 December 2026: three open rows
  (`LEAD-BRIEF-INTELLIGENCE-001`, `LEAD-BRIEF-DELIVERABLE-001`,
  `S9-AUDIT-001`) and none awaiting Krish's review. On 27 December he answered
  "Yes" to accepting 18, closing 15 as replaced and keeping two open, then
  "Put both fixes live" for those two (#459). The 31 rows before them were accepted on
  26 October 2026 (Krish: "Yes, mark all 31 feedback ledger rows as accepted,
  citing this message.").

Do not promote old DNS/mailbox, CTRL-host or cache observations into fresh facts
without new readback. CONTACT_EMAIL in src/lib/publicLinks.ts is the approved
contact source. Older operational findings remain in the history ledger.
