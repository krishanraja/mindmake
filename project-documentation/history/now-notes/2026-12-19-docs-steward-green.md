> **Historical.** Archived 2026-12-21 by the docs sweep. Not current guidance.
> Replaced by: `NOW.md`
> Reason: closeout note, folded into `NOW.md`.

Status: The docs steward's validator passes on main again. It had failed on every push since 17 December because `NOW.md` was over 200 lines and its North Star check line was not "holds." or "recalibration proposed. <why>"; three old "What changed recently" bullets moved to the history log and the check line now has an allowed form. The nightly steward still cannot land its own work: GitHub refuses Actions-opened pull requests here, so `steward/2026-12-11` to `steward/2026-12-18` sit unmerged.

Next: Krish decides whether GitHub Actions may create pull requests in this repository (Settings, Actions, General, Workflow permissions), or deletes the stale `steward/*` branches once this lands.

North Star check (2026-12-19): holds.
