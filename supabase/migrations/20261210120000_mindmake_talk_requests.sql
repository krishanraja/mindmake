-- M3 (plan approved by Krish, 8 December 2026): the Talk page's direct form.
--
-- mindmake.co/talk is the AI Chief of Staff door. Until Krish rules on the
-- conversion path its one action opens the brief, which already stores the
-- door a visit came through (migration 20261208120000). After that ruling the
-- action can be the direct form instead (TALK_PRIMARY_MODE in
-- src/lib/offer.ts): first name, last name, work email, the part of the
-- business, the company, the call in one line and when it has to be made.
--
-- A direct request is a person asking for a person, so it lives where the
-- site's other requests for a person already live: public.mindmake_personal_reads,
-- as a handoff row with its own reason, ask-direct. This adds the columns it
-- carries, and nothing else changes for the nine dead ends:
--
--   company_name   the company, as typed, at most 120 characters
--   call_text      the call, in one line, at most 200 characters. The only
--                  free text kept. Deleted after the number of days Krish sets
--                  (private.mindmake_purge_talk_calls below), and /privacy
--                  states that number before the form can be switched on.
--   call_when      when it has to be made: this-week, this-month,
--                  this-quarter or no-date
--   from_source    the door: ask, ctrl or mm. Null means the Talk page itself.
--   from_surface   that door's surface (src=), a short lowercase slug
--   ask_ref        the ask_ref of Krish's personal ask (a=)
--   decision_ref   the decision ref from CTRL (decision=)
--
-- The CHECK constraints hold the same allowlists as the edge function's parser
-- (parseHandoff in supabase/functions/mindmake-personal-read/core.ts), so the
-- database refuses what the parser would have refused, and every talk column
-- is null on every row that is not a direct request.
--
-- mindmake_lead_inbound(since), Control Center's one read of the site's leads,
-- now returns direct requests beside confirmed briefs, as kind 'request' (the
-- kind its reader already accepts). A request's talk_ref is the same rule over
-- its row id; its pressure_id is call-<when>, so the Pipeline names when the
-- call is due without the call itself leaving this database. The brief half
-- of the read is unchanged.
--
-- RLS is unchanged: on, no policies, service role only. Retention is
-- unchanged: a row is deleted 12 months after it was made
-- (private.mindmake_purge_follow_ups).
--
-- Replayed on a scratch database by supabase/tests/talk_requests.sql.
-- Not applied by the session that wrote it. Applying it is Krish's yes.

alter table public.mindmake_personal_reads
  add column if not exists company_name text,
  add column if not exists call_text text,
  add column if not exists call_when text,
  add column if not exists from_source text,
  add column if not exists from_surface text,
  add column if not exists ask_ref text,
  add column if not exists decision_ref text;

alter table public.mindmake_personal_reads
  drop constraint if exists mindmake_personal_reads_handoff_reason_check,
  drop constraint if exists mindmake_personal_reads_talk_shape_check,
  drop constraint if exists mindmake_personal_reads_talk_values_check;

alter table public.mindmake_personal_reads
  add constraint mindmake_personal_reads_handoff_reason_check
    check (handoff_reason is null or handoff_reason in (
      'read-refused', 'read-failed', 'read-rate-limited', 'send-failed',
      'personal-email', 'code-not-sent', 'code-not-accepted',
      'delivery-failed', 'ask-unmatched', 'ask-direct'
    )),
  -- A direct request names its company and when; nothing else carries any
  -- talk column. call_text may be null on a direct request once the purge
  -- below has deleted it.
  add constraint mindmake_personal_reads_talk_shape_check
    check (
      (handoff_reason = 'ask-direct' and company_name is not null and call_when is not null)
      or (
        handoff_reason is distinct from 'ask-direct'
        and company_name is null and call_text is null and call_when is null
        and from_source is null and from_surface is null
        and ask_ref is null and decision_ref is null
      )
    ),
  add constraint mindmake_personal_reads_talk_values_check
    check (
      (company_name is null or char_length(company_name) between 1 and 120)
      and (call_text is null or char_length(call_text) between 1 and 200)
      and (call_when is null or call_when in ('this-week', 'this-month', 'this-quarter', 'no-date'))
      and (from_source is null or from_source in ('ask', 'ctrl', 'mm'))
      and (from_surface is null or (from_source is not null and from_surface ~ '^[a-z][a-z0-9-]{1,31}$'))
      and (ask_ref is null or (from_source is not null and ask_ref ~ '^[A-Za-z0-9_-]{4,64}$'))
      and (decision_ref is null or (from_source is not null and decision_ref ~ '^[A-Za-z0-9_-]{4,64}$'))
    );

comment on column public.mindmake_personal_reads.company_name is
  'Direct Talk request only: the company, as typed.';
comment on column public.mindmake_personal_reads.call_text is
  'Direct Talk request only: the call, in one line. Deleted by private.mindmake_purge_talk_calls after the days Krish sets.';
comment on column public.mindmake_personal_reads.call_when is
  'Direct Talk request only: when the call has to be made (this-week, this-month, this-quarter, no-date).';
comment on column public.mindmake_personal_reads.from_source is
  'Direct Talk request only: the door, ask, ctrl or mm. Null means the Talk page itself.';
comment on column public.mindmake_personal_reads.from_surface is
  'Direct Talk request only: the surface of that door (src=). Never free text.';
comment on column public.mindmake_personal_reads.ask_ref is
  'Direct Talk request only: the opaque ask_ref of a personal ask. Never a name or address.';
comment on column public.mindmake_personal_reads.decision_ref is
  'Direct Talk request only: the opaque decision ref from CTRL. Never a name or address.';

create index if not exists mindmake_personal_reads_talk_idx
  on public.mindmake_personal_reads (created_at)
  where handoff_reason = 'ask-direct';

-- The call's own retention. It deletes the words of every call older than
-- p_days and keeps the rest of the row, which the 12-month schedule already
-- covers. It refuses a missing or non-positive number rather than guessing
-- one. The schedule that calls it is added in the same change that records
-- Krish's number (TALK_CALL_RETENTION_DAYS in src/lib/offer.ts); the direct
-- form cannot be switched on before that change.
create or replace function private.mindmake_purge_talk_calls(p_days integer)
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_deleted integer;
begin
  if p_days is null or p_days < 1 then
    raise exception 'A retention period of at least one day is required' using errcode = '22023';
  end if;
  update public.mindmake_personal_reads
  set call_text = null
  where handoff_reason = 'ask-direct'
    and call_text is not null
    and created_at < pg_catalog.now() - pg_catalog.make_interval(days => p_days);
  get diagnostics v_deleted = row_count;
  return v_deleted;
end;
$$;

revoke all on function private.mindmake_purge_talk_calls(integer) from public, anon, authenticated;
grant execute on function private.mindmake_purge_talk_calls(integer) to service_role;

-- Control Center's read: confirmed briefs as before, and direct requests
-- beside them. Oldest first, at most 500 a call.
create or replace function private.mindmake_lead_inbound(p_since timestamptz)
returns table (
  kind text,
  talk_ref text,
  from_source text,
  ask_ref text,
  decision_ref text,
  first_name text,
  last_name text,
  division text,
  email text,
  company_domain text,
  company_name text,
  pressure_id text,
  entry_route text,
  confirmed_at timestamptz,
  operator_delivery text,
  from_surface text
)
language sql
stable
security definer
set search_path = ''
as $$
  select * from (
    select
      'brief'::text as kind,
      coalesce(r.talk_ref, private.mindmake_talk_ref(r.request_id)) as talk_ref,
      coalesce(r.from_source, 'brief') as from_source,
      case when r.from_source = 'ask' then r.from_ref end as ask_ref,
      case when r.from_source = 'ctrl' then r.from_ref end as decision_ref,
      r.first_name,
      r.last_name,
      r.division,
      r.email,
      r.company_domain,
      pg_catalog.left(r.company_research ->> 'name', 160) as company_name,
      r.pressure_id,
      r.entry_route,
      r.verified_at as confirmed_at,
      r.operator_delivery,
      r.from_surface
    from private.mindmake_brief_requests r
    where r.verified_at is not null
      and r.verified_at >= coalesce(p_since, '-infinity'::timestamptz)
    union all
    -- A direct request with no door came from the Talk page itself, which is
    -- a Mindmake page: 'mm' is the nearest door Control Center's reader knows.
    select
      'request'::text,
      private.mindmake_talk_ref(p.id::text),
      coalesce(p.from_source, 'mm'),
      p.ask_ref,
      p.decision_ref,
      p.first_name,
      p.last_name,
      p.division,
      p.email,
      pg_catalog.split_part(p.email, '@', 2),
      pg_catalog.left(p.company_name, 160),
      'call-' || p.call_when,
      'talk'::text,
      p.created_at,
      null::text,
      p.from_surface
    from public.mindmake_personal_reads p
    where p.handoff_reason = 'ask-direct'
      and p.created_at >= coalesce(p_since, '-infinity'::timestamptz)
  ) leads
  order by leads.confirmed_at, leads.talk_ref
  limit 500;
$$;

revoke all on function private.mindmake_lead_inbound(timestamptz)
  from public, anon, authenticated;
grant execute on function private.mindmake_lead_inbound(timestamptz) to service_role;
