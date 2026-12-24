> **Historical.** Archived 2026-12-24 by the docs steward. Not current guidance.
> Replaced by: `NOW.md`
> Reason: closeout note, folded into `NOW.md`.

Status: Leads and buyers could be lost in silence in five places, and the code for all five is merged. A brain module paid for by bank transfer was charged and never delivered; a brief whose research stopped could never be confirmed; a refused operator email was never tried again; a request for a person could be lost while the page said it was received; and the confirm page said a refused brief was on its way. The confirm page fix is live with the site. The other four wait on two migrations and four functions deployed by hand. Dependency advisories went from 28 to 7, then to 5 on 22 December when vitest moved to 4.1.12, with no major version; the five left all need one. The weekly answer brief now counts the weeks missed and closes the briefs it replaces.

Next: Krish applies `supabase/migrations/20261222100000_kits_settled_bank_payment.sql`, so a buyer who pays by bank transfer gets the module. After it, `20261222110000_mindmake_lead_recovery.sql`, then deploy `submit-mindmake-brief`, `send-follow-ups`, `mindmake-personal-read` and `brief-pressure-counts`.

Changed: the database function behind the webhook knew only card payments, and its tests faked the database, so they passed. A test now reads the function's own SQL, and both migrations were replayed on a scratch Postgres (`supabase/tests/`).

Corrected 2026-12-22: Control Center's leads table and the crawler counts were listed as waiting on Krish. Both were already live, so both steps came off `NOW.md`.

North Star check (2026-12-21): holds.
