-- M7: the day-14 email names the lead's company and chosen pressure.
--
-- A brief's follow-up row now points at its brief, so send-follow-ups can
-- read the company name the research found and the pressure the leader
-- chose. A personal read's row has no brief and stays null; so does a row
-- whose brief was deleted (the retention purge, or a verified deletion
-- request), and those leads get the honest generic version. Nothing new is
-- stored about anyone: the email reads what the brief already holds.
--
-- Adds a column and a read. It changes no queue rule: the row is still one
-- per address per journey (unique (email, source)), still sent once, and
-- still purged seven days after it sends.
--
-- Replayed on a scratch database by supabase/tests/follow_up_brief_ref.sql.

alter table public.follow_up_queue
  add column if not exists brief_request_id uuid
    references private.mindmake_brief_requests (id) on delete set null;

comment on column public.follow_up_queue.brief_request_id is
  'The brief this follow-up belongs to (private.mindmake_brief_requests.id), or null for a personal read or a deleted brief. Read only by mindmake_follow_ups_due.';

-- The due rows, joined to their briefs. Security definer, because the briefs
-- are in the private schema; executable by the service role alone.
create or replace function private.mindmake_follow_ups_due(p_limit integer, p_max_attempts integer)
returns table (
  id uuid,
  email text,
  attempts integer,
  company_name text,
  pressure_id text
)
language sql
stable
security definer
set search_path = ''
as $$
  select
    q.id,
    q.email,
    q.attempts::integer,
    pg_catalog.left(r.company_research ->> 'name', 160),
    r.pressure_id
  from public.follow_up_queue q
  left join private.mindmake_brief_requests r
    on r.id = q.brief_request_id
   and r.verified_at is not null
   -- A brief for another address never names this lead's company.
   and pg_catalog.lower(r.email) = pg_catalog.lower(q.email)
  where q.sent_at is null
    and q.send_after <= now()
    and q.attempts < p_max_attempts
  order by q.send_after
  limit greatest(0, least(coalesce(p_limit, 50), 200));
$$;

revoke all on function private.mindmake_follow_ups_due(integer, integer)
  from public, anon, authenticated;
grant execute on function private.mindmake_follow_ups_due(integer, integer) to service_role;

-- PostgREST reaches only the public schema: a thin invoker-rights wrapper,
-- executable by the service role alone, as the other private routines are.
create or replace function public.mindmake_follow_ups_due(p_limit integer, p_max_attempts integer)
returns table (
  id uuid,
  email text,
  attempts integer,
  company_name text,
  pressure_id text
)
language sql
security invoker
set search_path = ''
as $$
  select * from private.mindmake_follow_ups_due(p_limit, p_max_attempts);
$$;

revoke all on function public.mindmake_follow_ups_due(integer, integer)
  from public, anon, authenticated;
grant execute on function public.mindmake_follow_ups_due(integer, integer) to service_role;
