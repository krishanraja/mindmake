-- Replay of migration 20261209120000_follow_up_brief_ref.sql on a scratch
-- database. Synthetic rows only.
--
--   psql -v ON_ERROR_STOP=1 -d <scratch> -f supabase/migrations/20260826123007_mindmake_brief_requests.sql
--   psql -v ON_ERROR_STOP=1 -d <scratch> -f supabase/migrations/20260828120000_mindmake_follow_up_and_personal_read.sql
--   psql -v ON_ERROR_STOP=1 -d <scratch> -f supabase/migrations/20261209120000_follow_up_brief_ref.sql
--   psql -v ON_ERROR_STOP=1 -d <scratch> -f supabase/tests/follow_up_brief_ref.sql
--
-- Each check raises on failure, so the script stops at the first one wrong.
begin;

do $$
declare
  v_hash text := repeat('a', 64);
  v_brief uuid;
  v_other uuid;
  v_row record;
  v_count integer;
begin
  -- A verified brief with its research, as the brief function stores it.
  insert into private.mindmake_brief_requests (
    request_id, request_payload_sha256, email, company_domain, pressure_id, returned_time_id, entry_route,
    publication_requested, consent_wording_version, company_research, assembly_state,
    rate_limit_ip_hash, rate_limit_email_hash, verification_nonce, verification_code_hash,
    verification_expires_at, verified_at)
  values (
    'f7f8ce98-76a3-49a4-bf73-f96735d60589', v_hash, 'leader@example.com', 'example.com',
    'real-problem-still-unclear', 'grow-this-business', 'home', false, 'mindmake-publication-consent-v1',
    jsonb_build_object('name', 'Example Studio', 'read', 'A synthetic read.', 'evidence', '[]'::jsonb, 'readSource', 'fallback'),
    'ready', v_hash, v_hash, gen_random_uuid(), v_hash, now() + interval '10 minutes', now() - interval '14 days')
  returning id into v_brief;

  -- Another lead's verified brief, used to prove a mismatched pointer names nobody.
  insert into private.mindmake_brief_requests (
    request_id, request_payload_sha256, email, company_domain, pressure_id, returned_time_id, entry_route,
    publication_requested, consent_wording_version, company_research, assembly_state,
    rate_limit_ip_hash, rate_limit_email_hash, verification_nonce, verification_code_hash,
    verification_expires_at, verified_at)
  values (
    '0b6f3c2e-6a8d-4c1e-9f2a-1d2e3f4a5b6c', v_hash, 'someone@example.org', 'example.org',
    'real-problem-still-unclear', 'grow-this-business', 'home', false, 'mindmake-publication-consent-v1',
    jsonb_build_object('name', 'Other Ltd', 'read', 'A synthetic read.', 'evidence', '[]'::jsonb, 'readSource', 'fallback'),
    'ready', v_hash, v_hash, gen_random_uuid(), v_hash, now() + interval '10 minutes', now() - interval '14 days')
  returning id into v_other;

  -- Four due rows and one not yet due.
  insert into public.follow_up_queue (email, source, send_after, brief_request_id)
    values ('leader@example.com', 'brief', now() - interval '1 hour', v_brief);
  insert into public.follow_up_queue (email, source, send_after)
    values ('reader@example.net', 'personal-read', now() - interval '2 hours');
  insert into public.follow_up_queue (email, source, send_after, brief_request_id)
    values ('mismatch@example.com', 'brief', now() - interval '3 hours', v_other);
  insert into public.follow_up_queue (email, source, send_after, attempts)
    values ('tried@example.com', 'brief', now() - interval '4 hours', 3);
  insert into public.follow_up_queue (email, source, send_after)
    values ('later@example.com', 'brief', now() + interval '1 day');

  select count(*) into v_count from public.mindmake_follow_ups_due(50, 3);
  if v_count <> 3 then raise exception 'expected 3 due rows (not the exhausted or the future one), got %', v_count; end if;

  select * into v_row from public.mindmake_follow_ups_due(50, 3) d where d.email = 'leader@example.com';
  if v_row.company_name is distinct from 'Example Studio' or v_row.pressure_id is distinct from 'real-problem-still-unclear' then
    raise exception 'the brief did not join: %', row_to_json(v_row);
  end if;

  select * into v_row from public.mindmake_follow_ups_due(50, 3) d where d.email = 'reader@example.net';
  if v_row.company_name is not null or v_row.pressure_id is not null then
    raise exception 'a personal read was given a brief: %', row_to_json(v_row);
  end if;

  select * into v_row from public.mindmake_follow_ups_due(50, 3) d where d.email = 'mismatch@example.com';
  if v_row.company_name is not null then
    raise exception 'another lead''s company was named: %', row_to_json(v_row);
  end if;

  -- The limit holds.
  select count(*) into v_count from public.mindmake_follow_ups_due(1, 3);
  if v_count <> 1 then raise exception 'the limit did not hold: %', v_count; end if;

  -- Oldest first.
  select email into v_row from public.mindmake_follow_ups_due(1, 3);
  if v_row.email <> 'mismatch@example.com' then raise exception 'not oldest first: %', v_row.email; end if;

  -- Deleting the brief keeps the row and drops the pointer: the generic version follows.
  delete from private.mindmake_brief_requests where id = v_brief;
  select * into v_row from public.mindmake_follow_ups_due(50, 3) d where d.email = 'leader@example.com';
  if v_row.id is null then raise exception 'the follow-up row went with its brief'; end if;
  if v_row.company_name is not null then raise exception 'a deleted brief still named its company'; end if;
  if (select brief_request_id from public.follow_up_queue where email = 'leader@example.com') is not null then
    raise exception 'the pointer outlived its brief';
  end if;

  -- The queue rule is unchanged: one row per address per journey.
  begin
    insert into public.follow_up_queue (email, source, send_after) values ('leader@example.com', 'brief', now());
    raise exception 'a second brief follow-up for the same address was accepted';
  exception when unique_violation then null;
  end;
end;
$$;

-- Only the service role may read the due rows.
do $$
begin
  if has_function_privilege('anon', 'public.mindmake_follow_ups_due(integer, integer)', 'execute')
     or has_function_privilege('authenticated', 'public.mindmake_follow_ups_due(integer, integer)', 'execute')
     or has_function_privilege('anon', 'private.mindmake_follow_ups_due(integer, integer)', 'execute') then
    raise exception 'a browser role can read the due follow-ups';
  end if;
  if not has_function_privilege('service_role', 'public.mindmake_follow_ups_due(integer, integer)', 'execute') then
    raise exception 'the service role cannot read the due follow-ups';
  end if;
end;
$$;

rollback;

select 'follow_up_brief_ref replay: all checks passed' as result;
