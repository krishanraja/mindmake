# QA scripts

Browser verification against the built output. Not part of the build, never
deployed, and not run by `npm test`.

The gates required before a merge are listed in `CLAUDE.md`, "Verification",
and put in release order by `project-documentation/07_DEPLOY_RUNBOOK.md`. The
browser ones are `qa:line-breaks` and `qa:homepage-release:pre-merge`, with
`qa:card-contrast`, `qa:lead-keyboard`, `qa:lead-contrast` and
`qa:discoverability` when a change touches what they measure. A script below
that is not on that list is supporting evidence, and some check records older
than the live site.

## Why these exist

`vite preview` applies its SPA fallback first, so it serves `dist/index.html`
for every route and hides the entire point of the prerender step. On Vercel a
request for a prerendered route is answered by the real
`dist/<route>/index.html`, and the rewrite only fires for paths with no
matching file.

`serve-dist.mjs` resolves paths in Vercel's order (exact file, then directory
index, then SPA fallback) so what is tested locally is what production serves.

## Running them

The app's Supabase client throws at import time when its env vars are unset,
which stops React mounting at all. A local build needs placeholders. These are
obviously fake and talk to nothing:

```sh
VITE_SUPABASE_URL="http://127.0.0.1:54321" \
VITE_SUPABASE_PUBLISHABLE_KEY="local-qa-key-not-a-real-credential" \
npm run build

node scripts/qa/redirect-check.mjs
```

It exits non-zero on failure.

## World-class award panel

`quality/award-panel/` contains the versioned blind-judging standard. It keeps
mobile and desktop verdicts separate and requires twelve specialist scorecards
from six independent jurors before aggregation can issue a final verdict.

```sh
npm run qa:award-panel
npm run qa:award-panel:capture -- --url https://mindmake.co --run-id production-YYYY-MM-DD
npm run qa:award-panel:aggregate -- artifacts/award-panel/production-YYYY-MM-DD
```

Generated screenshots, observations, judge submissions and results remain in
the ignored `artifacts/award-panel/` directory. The capture records the exact
rubric hash so a later rubric edit cannot silently change an earlier verdict.

## Approved homepage fidelity

`quality/homepage/approved-vnext-r2.json` records the homepage direction
approved on 13 September 2026, before R3 and S6, and its non-regression rules;
it is not a description of today's homepage and this check is not a merge gate. The production gate exercises the
opening, both routes and the lead drawer at desktop, tablet, phone, short-phone
and landscape sizes. It also checks deliberate line breaks, text zoom, browser
history, focus restoration and the homepage's immediate load.

```sh
npm run qa:homepage-fidelity -- --base http://127.0.0.1:4180
```

## Plain-language controls

`qa:plain-language` reads the words on every page the build wrote, the llms
files, `offer.json` and the strings in the live source. It refuses internal
strategy shorthand, an em dash, and a brief choice that is too short, too long
or repeated. Build first. Until December 2026 it read two retired prototypes.
`src/test/copy-restraint.test.ts` holds other wording rules.

```sh
npm run build && npm run qa:plain-language
```

## Quality manual

`qa:quality-manual` checks that `project-documentation/08_QUALITY_MANUAL.md`
names only commands and files that exist, and that each command runs when the
manual says: on a pull request if it "Blocks the merge", on `main` if it "Runs
after the merge", in neither if it is "Run by hand". It reads each job's and
step's `if:`. It does not check that the words beside a command describe it, or
that GitHub refuses a red merge. `qa:quality-manual:self-test` proves it can
fail.

`qa:fact-check-bench` scores the recorded research packs in
`quality/parts/pilot-tests/`. `qa:brief-judging` scores Krish's marks in
`quality/brief-judging/`. Neither is a merge gate and neither calls a service.

## Locked route visibility

`qa:locked-routes` compares every Brain stage and GTM phase of the September
prototypes with `/ai-brain` and `/ai-gtm`. It is not a gate: `/ai-brain` was
rebuilt and `/ai-gtm` retired on 28 November 2026, so the pages it expects are
gone.

```sh
npm run qa:locked-routes
```

## One left edge per page

`qa:logo-alignment` measures the wordmark in each page's own top bar against
that page's content edges, at five widths, on every indexed route plus one
article and one answer. The site has three edge measures in use (the
container's, the two locked routes' and the R5 surface's) and nothing had ever
compared the chrome's against the body's, so four separate drifts had
accumulated unseen, the largest 260px. `ANCHORS` in the script names the content
edge per surface rather than guessing it, because a deliberately inset block (a
centred closing block, a quote's rule, a hero deck set against its film) is not
a content edge.

```sh
npm run qa:logo-alignment
```

## redirect-check.mjs

Exercises every retired route in a real browser against the built output and
asserts the visitor ends up on the right page. This verifies the client-side
fallback in App.tsx; the edge redirects live in vercel.json and are
checked structurally by `src/test/redirects.test.ts`.
