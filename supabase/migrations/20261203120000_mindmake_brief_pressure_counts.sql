-- Daily counts of the AI pressure leaders pick in the brief, kept before the
-- retention purge deletes the requests themselves.
--
-- The AI observatory plan (3 December 2026): what leaders say presses on them
-- is evidence about how AI is landing inside businesses, and the purge in
-- 20260826180000_mindmake_brief_retention.sql removes it after 7 days or 12
-- months. This keeps only counts, never the requests: how many picked each
-- pressure on each route on one UTC day. No domain, address, id or free text
-- leaves the private table, and any count under 3 is dropped here before the
-- function ever sees it, so a small day cannot point at anyone.
--
-- The brief-pressure-counts edge function reads this once a day through the
-- service-role wrapper and posts the counts to Control Center's trend store.
-- It writes nothing back and deletes nothing.
--
-- Not applied by the session that wrote it. Before applying, add the Vault
-- secret mindmake_project_url (the project's own https base URL, the part
-- before /functions/v1) so the schedule below can reach the function without
-- a project id living in a migration.

create or replace function private.mindmake_brief_pressure_counts(p_day date)
returns table (pressure_id text, entry_route text, choices integer)
language sql
stable
security definer
set search_path = ''
as $$
  select r.pressure_id, r.entry_route, count(*)::integer as choices
  from private.mindmake_brief_requests r
  where r.created_at >= p_day::timestamp at time zone 'UTC'
    and r.created_at < (p_day + 1)::timestamp at time zone 'UTC'
  group by r.pressure_id, r.entry_route
  having count(*) >= 3
  order by r.pressure_id, r.entry_route;
$$;

revoke all on function private.mindmake_brief_pressure_counts(date)
  from public, anon, authenticated;
-- The public wrapper runs with invoker rights, so the service role needs its
-- own right to run the private function, as every other private routine here.
grant execute on function private.mindmake_brief_pressure_counts(date) to service_role;

-- PostgREST reaches only the public schema, so the edge function calls this
-- thin invoker-rights wrapper, executable by the service role alone, as the
-- other private routines are reached.
create or replace function public.mindmake_brief_pressure_counts(p_day date)
returns table (pressure_id text, entry_route text, choices integer)
language sql
security invoker
set search_path = ''
as $$
  select * from private.mindmake_brief_pressure_counts(p_day);
$$;

revoke all on function public.mindmake_brief_pressure_counts(date)
  from public, anon, authenticated;
grant execute on function public.mindmake_brief_pressure_counts(date) to service_role;

-- 01:47 UTC: count yesterday, half an hour before the 02:17 retention purge.
-- cron.schedule upserts by job name, so replaying this cannot duplicate it.
select cron.schedule(
  'mindmake-brief-pressure-counts-daily',
  '47 1 * * *',
  $$
  select net.http_post(
    url := (
      select decrypted_secret
      from vault.decrypted_secrets
      where name = 'mindmake_project_url'
      order by created_at desc
      limit 1
    ) || '/functions/v1/brief-pressure-counts',
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'x-mindmake-cron-secret', (
        select decrypted_secret
        from vault.decrypted_secrets
        where name = 'mindmake_cron_secret'
        order by created_at desc
        limit 1
      )
    ),
    body := '{}'::jsonb,
    timeout_milliseconds := 60000
  );
  $$
);
