# Mindmake website

**AI can copy almost anything except your taste.**

Live: [mindmake.co](https://mindmake.co). Mindmake is a small AI and
commercial strategy practice run by Krish Raja. It builds an AI brain for the
people who shape creative work, culture and sport, media first: a working
system that holds their taste, standards, judgement and memory, so the AI they
already use works the way they do. Since the repositioning approved on 25
November 2026 (PRs #337 to #343), the site speaks to the
people who make the calls first and the people who make the work second.
Music is outside v1.

**What this repository has to get:** paying clients. Its North Star number is
cash collected by Mindmake over the trailing four weeks, set in
[00_NORTH_STAR.md](project-documentation/00_NORTH_STAR.md); the latest reading,
the gap and the one next step are in [NOW.md](NOW.md). The site earns its place
when a leader confirms a brief or leaves a note and that becomes a paid
session.

One door, **Build your AI brain** (`/ai-brain`): *Put your taste and judgement
to work on your next call.* Making, sharing and earning from the work is what an
AI brain leads to; the separate business page `/ai-gtm` retired on 28 November
2026. The offers are **AI Immersion** and the **30-day Sprint**; the price is
agreed privately and the only public length is the 30-day shape. CTRL is the
toolkit we use with clients inside the Sprint, with no signup, waitlist or
standalone use. The brain modules at `/brain-modules` are the one public price,
$59 each.

The way in is **Start building your AI brain** (`/?start=1`), a free, private
brief. For readers not ready yet, the publication is **Make Your Mind Up** at
[makeyourmindup.ai](https://makeyourmindup.ai).

## Read first

The whole business in two minutes is "Mindmake in one page" in
[00_NORTH_STAR.md](project-documentation/00_NORTH_STAR.md). Then read
[NOW.md](NOW.md) and the [documentation index](project-documentation/README.md).
[06_CURRENT_STATE.md](project-documentation/06_CURRENT_STATE.md) alone owns live
identities and verification status. Superseded narratives live in the single
[history ledger](project-documentation/history/LOG.md), not current guides.

The owner-approved R3 opening and footer are locked. Since S6 (Krish, 24
October 2026) every page is a few plain sections and nothing on the homepage
pins. Do not reinterpret general
rules to remove accepted labels, sections or scroll builds. Preserve the
immutable source and use its deterministic production adapter.

## Public routes

| Route | Purpose |
|---|---|
| / | The R3 opening (film, six-line headline, one door), then "Every new technology asks us to change how we think." (four eras carousel), "What AI without a brain will do to your judgement." (five curtained cards), "Ways an AI brain can level you up." (tilt cards) and "We build yours with you in 30 days." (its line, the client quotes, the 4000+ count and logo rail, "Explore your AI brain"); every way forward leads to /ai-brain; nothing pins |
| /ai-brain | Build your AI brain: "Teach your AI what experience taught you.", "The questions only you can answer.", the AI brain in 3D beside "Your AI brain knows how you think.", the 30-day Sprint and the stories by wish; it closes on the brief alone; the publication and the toolkit are in the footer |
| /new-age-leadership | The people and AI companion narrative, with its own pinned history, reach and practice chapters and the stories |
| /brain-modules and /brain-modules/:slug | Unlisted, noindex: eleven paid brain modules, $59 each, with a worked example; receipts at /brain-modules/download |
| /measure-your-ai-judgement | Unlisted, noindex: the free AI judgement audit |
| /visionary and /creative | Vision Brain and Creative Brain: two noindex rooms, reached from the homepage artwork or a direct link |
| /2-minute-ai-upgrade-toolkit | Your 2-minute AI upgrade toolkit: the free judgement check and the brain modules |
| /blog | Ideas you can use: every quick tip and longer read, newest first, filtered by kind and subject; indexed, with no link in the masthead or footer |
| /blog/:slug | A longer read |
| /answers/:slug | A quick tip, one page per question; /answers itself redirects to /blog |
| /faq | Questions we get asked |
| /about | About us: who runs the practice and why |
| /confirm | Unlisted, noindex: the visitor confirms the brief from the email link |
| /line | Unlisted, noindex: the private page behind a leader's own line link |
| /contact | General contact |
| /privacy and /terms | Website policies |
| /alumni | Unlisted, noindex surface |
| /feedback/dtd | Unlisted, noindex DoThinkDo staff feedback form; `submit-dtd-feedback` emails each response to the operator |

There is no menu (Krish, 2026-12-16). Every masthead carries the page's next
step and "Toolkit"; the footer carries every page (`FOOTER_ROUTES` in
src/lib/publicLinks.ts). One journey: homepage to `/ai-brain` to the brief
(Krish, 2026-12-02 and 2026-12-30).

`/onboarding` and `/optout/<token>` are rewrites to other projects, and
`/l/<token>` is the noindex page behind a SendLinks link (06 describes all
three). Retired routes, `/ai-gtm` and `/case-studies` among them, keep the
compatibility redirects declared in vercel.json and src/App.tsx. Do not use redirecting aliases as canonical or sitemap URLs.

## Conversion

Every "Start building your AI brain" and "Start your brief" control opens the
same LeadBrief, three screens since 17 December 2026: the work email, a deep
read of the person and their company, then the brief on screen at once. The
visitor can send it to themselves by a confirm link, save it, or leave a note
that Krish answers within two working days. Nothing reaches Mindmake until the
visitor confirms. Payload, delivery, privacy and
failure guarantees belong to [05_LEAD_DELIVERY_SPEC.md](project-documentation/05_LEAD_DELIVERY_SPEC.md).

## Source owners

- src/App.tsx: routes. src/pages/: routed pages, including locked adapters.
- src/components/homepage-release/: generated R3 adapter and native pin controller;
  scripts/qa/build-homepage-release.mjs owns generated output.
- src/components/mindmake/: shared conversion, instruments and retained primitives.
- src/styles/: production styles. Do not modify global rules to fix one component.
- src/assets/films/: approved assets; page imports determine what is live.
- src/data/testimonials.ts and rebuildProof.ts: consented quotation/proof sources.
- src/content/answers/: the quick tips, one markdown file per page.
  src/lib/ideaFormat.ts merges them with src/data/blogPosts.ts into the one
  list /blog shows and llms.txt repeats. scripts/generate-answers-feed.mjs
  writes /answers/feed.xml and scripts/generate-llms.mjs writes llms-full.txt
  beside llms.txt. The weekly brief (.github/workflows/answers-weekly.yml)
  reads project-documentation/answer-backlog.json; cadence and quality bar are
  in 01_CANON.md, "The answer pages".
- scripts/lib/pages.mjs: indexed-page metadata; prerender/sitemap/llms/social
  generators and discoverability tests keep crawler surfaces consistent.
- supabase/functions/: site backend; do not alter unrelated CTRL functions.

## Development and verification

Node 22.x, at least 22.18. Use npm ci, not a lockfile-changing install.

~~~sh
npm ci
npm run dev
npm test
npm run lint
npm run build
~~~

Build includes source/adapter gates, application typecheck, static render,
sitemap and crawler text. Keep private environment values out of git.
Use the exact built candidate for browser checks; a dev page is not release proof.
[CLAUDE.md](CLAUDE.md) lists execution guards and the
[release runbook](project-documentation/07_DEPLOY_RUNBOOK.md) owns release order.
A merge to main auto-publishes. Require exact-head tests first; merging
itself is pre-authorised (CLAUDE.md, "Release and external actions").
