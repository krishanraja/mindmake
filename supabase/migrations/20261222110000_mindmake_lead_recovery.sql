-- Three ways a real lead could be lost without anyone being told.
--
-- 1. A brief whose company research failed, or whose worker stopped part way,
--    stayed in 'failed' or 'sending' for good. Confirm answered not_ready
--    every time, so the visitor could never confirm it. The confirm path may
--    now claim such a row (mindmake_brief_claim_stalled) and finish it through
--    the existing finish_assembly with the no-research brief, which is what a
--    company we cannot read already gets. It checks exactly what confirm
--    checks (the address, the code's hash, the lock and the expiry) and hands
--    nothing out before all four hold. A worker that wakes up late holds the
--    old claim token, so finish_assembly answers stale_claim and changes
--    nothing.
-- 2. A confirmed brief whose operator email was refused was tried again only
--    if the visitor pressed Confirm again. mindmake_brief_operator_unsent
--    lists those rows for the daily send-follow-ups run, which sends the
--    notice through the same claim_delivery, with its limit of three tries.
-- 3. The hourly limit on the operator's notice counted the requests stored,
--    not the notices that left, so one refused email silenced the next hour.
--    notice_sent_at records a notice the email service accepted.
--
-- Additive: no row changes, no existing function changes. The edge functions
-- work before this is applied, as they did, and use it once it is.
-- The two functions are the service role's alone, through thin public
-- wrappers, as the other private routines are.
--
-- Replayed on a scratch database by supabase/tests/lead_recovery.sql.
-- Not applied by the session that wrote it. Applying it is Krish's yes.

alter table public.mindmake_personal_reads
  add column if not exists notice_sent_at timestamptz;

comment on column public.mindmake_personal_reads.notice_sent_at is
  'Handoff only: when the email service accepted the operator''s notice for this request. Null when it was refused or skipped.';

create or replace function private.mindmake_brief_claim_stalled(p_payload jsonb)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_now timestamptz := pg_catalog.clock_timestamp();
  v_row private.mindmake_brief_requests%rowtype;
  v_token uuid := pg_catalog.gen_random_uuid();
  v_stale_seconds integer := greatest(
    30,
    least(600, coalesce((p_payload ->> 'stale_seconds')::integer, 120))
  );
begin
  -- The same lock begin and confirm take, so the three never cross.
  perform pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended('mindmake:request:' || (p_payload ->> 'request_id'), 0)
  );
  select * into v_row
  from private.mindmake_brief_requests as request
  where request.request_id = p_payload ->> 'request_id'
    and request.email = p_payload ->> 'email'
    and request.verification_code_hash = p_payload ->> 'verification_code_hash'
    and request.verified_at is null
    and request.verification_failed_attempts < 5
    and request.verification_expires_at > v_now
  for update;
  if not found then return pg_catalog.jsonb_build_object('outcome', 'not_claimed'); end if;

  if v_row.assembly_state = 'ready'
    or (
      v_row.assembly_state = 'sending'
      and v_row.assembly_attempted_at > v_now - pg_catalog.make_interval(secs => v_stale_seconds)
    )
  then
    return pg_catalog.jsonb_build_object('outcome', 'not_claimed');
  end if;

  update private.mindmake_brief_requests
  set assembly_state = 'sending',
      assembly_attempted_at = v_now,
      assembly_claim_token = v_token,
      updated_at = v_now
  where id = v_row.id
  returning * into v_row;
  return pg_catalog.jsonb_build_object(
    'outcome', 'claimed',
    'claim_token', v_token,
    'row', pg_catalog.to_jsonb(v_row)
  );
end;
$$;

revoke all on function private.mindmake_brief_claim_stalled(jsonb)
  from public, anon, authenticated;
grant execute on function private.mindmake_brief_claim_stalled(jsonb) to service_role;

create or replace function public.mindmake_brief_claim_stalled(p_payload jsonb)
returns jsonb
language sql
security invoker
set search_path = ''
as $$
  select private.mindmake_brief_claim_stalled(p_payload);
$$;

revoke all on function public.mindmake_brief_claim_stalled(jsonb)
  from public, anon, authenticated;
grant execute on function public.mindmake_brief_claim_stalled(jsonb) to service_role;

-- Confirmed briefs whose operator notice has not left: ids, the ref that names
-- nobody and the tries so far. No address, name or company. Rows that can
-- still be tried come first, so three spent rows never hide a new one. The
-- five minutes leave a brief being confirmed right now to its own request.
create or replace function private.mindmake_brief_operator_unsent(p_limit integer)
returns table (row_id uuid, talk_ref text, attempts integer)
language sql
stable
security definer
set search_path = ''
as $$
  select
    r.id,
    coalesce(r.talk_ref, private.mindmake_talk_ref(r.request_id)),
    r.operator_attempts::integer
  from private.mindmake_brief_requests r
  where r.verified_at is not null
    and r.verified_at < pg_catalog.now() - interval '5 minutes'
    and r.assembly_state = 'ready'
    and r.operator_delivery <> 'queued'
  order by (r.operator_attempts >= 3), r.verified_at
  limit greatest(1, least(coalesce(p_limit, 20), 100));
$$;

revoke all on function private.mindmake_brief_operator_unsent(integer)
  from public, anon, authenticated;
grant execute on function private.mindmake_brief_operator_unsent(integer) to service_role;

create or replace function public.mindmake_brief_operator_unsent(p_limit integer)
returns table (row_id uuid, talk_ref text, attempts integer)
language sql
stable
security invoker
set search_path = ''
as $$
  select * from private.mindmake_brief_operator_unsent(p_limit);
$$;

revoke all on function public.mindmake_brief_operator_unsent(integer)
  from public, anon, authenticated;
grant execute on function public.mindmake_brief_operator_unsent(integer) to service_role;
