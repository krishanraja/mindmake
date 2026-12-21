> **Historical.** Archived 2026-12-21 by the docs sweep. Not current guidance.
> Replaced by: `NOW.md`
> Reason: closeout note, folded into `NOW.md`.

Status: WebKit on macOS stopped responding when the AI Brain opening film loaded. On the same built candidate, disabling WebGL or allowing 50 seconds still failed. The no-film control remained responsive (Actions run 50639381568). Putting the existing MP4 first restored playback and return navigation at both widths (run 50639749882). The WebM stays available as a fallback. The hosted Mac check now waits for actual playback before measuring the opening.

Next: Confirm both Mac widths and the live film source following deployment. These checks cover Playwright WebKit, not a physical iPhone.

North Star check (2026-12-20): holds.
