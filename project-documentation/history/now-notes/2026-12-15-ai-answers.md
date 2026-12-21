> **Historical.** Archived 2026-12-21 by the docs sweep. Not current guidance.
> Replaced by: `NOW.md`
> Reason: closeout note, folded into `NOW.md`.

# 2026-12-15: AI answers, Markdown copies and crawler counts

Status: Built on branch claude/gallant-heisenberg-dki52y, not merged. Every indexed page now has a Markdown copy written at build time from its own prerendered `<main>` (`/index.md`, `<path>.md`), with the build failing if any sentence of a copy is not on its page in the same order or carries a machine-checkable never_publish word. Indexed pages link the copy as `rel="alternate" type="text/markdown"`; llms.txt lists each copy beside its page; the built llms-full.txt also carries the static pages' words from their copies; vercel.json serves `.md` as `text/markdown; charset=utf-8` with a canonical `Link` to the page; the sitemap and robots.txt are unchanged. A root `middleware.ts` counts AI crawler visits (host, path, bot slug only) to Control Center after the response, and does nothing until `AEO_CRAWLER_TOKEN` is set in Vercel. Gates run: build, full unit suite, typecheck, lint, qa:approved-routes (lock regenerated for the intended edits), qa:homepage-handoff, qa:website-feedback, qa:material-review:self-test, qa:plain-language, qa:line-breaks, qa:homepage-release:pre-merge and qa:discoverability against a local preview.

Next: After the merge, set `AEO_CRAWLER_TOKEN` on the Vercel project and read back `https://mindmake.co/ai-brain.md` for its `Content-Type` and `Link` headers.

North Star check (2026-12-15): holds. Cash collected stays the number; this work makes the site easier for AI assistants to read and cite, which only moves the number through buyers who arrive from those answers.
