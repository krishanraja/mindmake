> **Historical.** Archived 2026-12-21 by the docs sweep. Not current guidance.
> Replaced by: `NOW.md`
> Reason: closeout note, folded into `NOW.md`.

Status: WebKit on macOS stopped after the homepage observation in four hosted runs across 18 to 20 December. The route verifier now launches a fresh WebKit process per case, logs each start and fails if a case stops responding for 90 seconds. Navigation still visits all three destinations on one page. The site, route coverage and existing assertion deadlines are unchanged.

Next: Check both viewport totals on the hosted macOS job and retain its evidence. A local Linux WebKit run alone cannot certify Safari behaviour.

North Star check (2026-12-20): holds.
