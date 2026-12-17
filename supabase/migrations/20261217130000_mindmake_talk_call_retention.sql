-- The note's call is kept 90 days (Ruling, Krish, 2026-12-17).
--
-- Migration 20261210120000 made private.mindmake_purge_talk_calls(p_days),
-- which deletes the words of every call older than p_days and keeps the rest
-- of the row, and said its schedule would arrive with Krish's number. This is
-- that schedule: daily at 02:23 UTC, beside the brief's own retention job
-- (02:17). TALK_CALL_RETENTION_DAYS in src/lib/offer.ts and /privacy carry the
-- same 90; src/test/talk-request.test.tsx holds the three together.
--
-- cron.schedule upserts by job name, so replaying this cannot duplicate it.
select cron.schedule(
  'mindmake-talk-call-retention-daily',
  '23 2 * * *',
  $$select private.mindmake_purge_talk_calls(90);$$
);
