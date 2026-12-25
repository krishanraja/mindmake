> **Historical.** Archived 2026-12-25 by the docs steward. Not current guidance.
> Replaced by: `NOW.md`
> Reason: closeout note, folded into `NOW.md`.

Status: the site has a quality manual, `project-documentation/08_QUALITY_MANUAL.md`: what good means for each live part, its check, its last result and the next change to make. A pull request fails if the manual names a file that is gone or says wrongly when a check runs. The two required browser checks now run on every pull request, in Chromium, and add about eight minutes by estimate. The language check reads the built pages; before, it read two retired prototypes. `npm run qa:fact-check-bench` scores the recorded company research, free: 5 of 9. `quality/brief-judging/` holds 20 organisations for judging the brief against a plain chatbot, and no brief has been made for it yet. Every current document was read against the source and corrected: the brief sends a confirm link, and `/brain-modules` and `/measure-your-ai-judgement` are described as live, with their November candidate records moved to `history/ARCHIVE.md`. No page, function or setting changed.

Next: read live in Supabase whether `submit-mindmake-brief`, `kits-checkout` and `kits-webhook` carry #442, and record the versions in `06_CURRENT_STATE.md`. Then show Krish new words for two `/faq` answers and two failure messages, which still describe the brief as it was before 17 December, and a Sprint section on `/ai-brain` that fits a 1280 by 800 screen (it is 851 pixels tall).

Not done: waiting on Krish are a yes to making the 20 pairs of briefs, which calls paid services, and then his marks; the two marks proposed for 11 out of 10; whether GitHub should refuse a red merge; and the North Star, which still says the brief takes a name and role and confirms by code, and names two doors where one remains. Only he changes it.

North Star check (2026-12-24): holds.
