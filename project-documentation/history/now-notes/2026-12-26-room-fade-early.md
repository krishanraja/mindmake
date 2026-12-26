> **Historical.** Archived 2026-12-26 by the docs steward. Not current guidance.
> Replaced by: `NOW.md`
> Reason: closeout note, folded into `NOW.md`.

Status: the Chromium check on main failed once after #449 on the Creative Brain page ("Transition was skipped"). #449 had not touched it; #434 had left a gap. The script that ignores a declined fade stood below the stylesheet, so it waited for the stylesheet and the fade could fail first. It now stands above it on both Brain rooms. Visitors saw no difference. The history check holds the stylesheet back for five seconds on every run: the old pages fail that, the new ones pass.
Next: nothing. It merged as #452, and Chromium passed on main and on the live site that day.
North Star check (2026-12-26): holds. It keeps the release check trustworthy and moves no money itself.
