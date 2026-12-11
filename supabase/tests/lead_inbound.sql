-- Replay of migration 20261208120000_mindmake_lead_inbound.sql on a scratch
-- database, after 20260826123007 and 20261028120000. Synthetic rows only.
--
--   psql -v ON_ERROR_STOP=1 -d <scratch> -f supabase/migrations/20260826123007_mindmake_brief_requests.sql
--   psql -v ON_ERROR_STOP=1 -d <scratch> -f supabase/migrations/20261028120000_mindmake_brief_placement.sql
--   psql -v ON_ERROR_STOP=1 -d <scratch> -f supabase/migrations/20261208120000_mindmake_lead_inbound.sql
--   psql -v ON_ERROR_STOP=1 -d <scratch> -f supabase/tests/lead_inbound.sql
--
-- Each check raises on failure, so the script stops at the first one wrong.
begin;

do $$
declare
  v_env jsonb;
  v_hash text := repeat('a', 64);
  v_row record;
  v_count integer;
begin
  -- The SQL rule and talkRefOf in core.ts agree (vector computed with node's sha256).
  if private.mindmake_talk_ref('f7f8ce98-76a3-49a4-bf73-f96735d60589') <> 'tr_a8e9970d921bcd19a1be' then
    raise exception 'talk_ref rule differs from core.ts talkRefOf';
  end if;

  -- A brief with its leader and an ask's ref, through the one RPC.
  v_env := private.mindmake_brief_rpc('begin', jsonb_build_object(
    'request_id', 'f7f8ce98-76a3-49a4-bf73-f96735d60589',
    'request_payload_sha256', v_hash, 'email', 'leader@example.com', 'company_domain', 'example.com',
    'pressure_id', 'real-problem-still-unclear', 'returned_time_id', 'grow-this-business', 'entry_route', 'home',
    'utm_source', null, 'utm_medium', null,
    'first_name', ' Ana ', 'last_name', 'Rossi', 'division', 'product', 'from_source', 'ask', 'from_ref', 'ask_x1y2',
    'talk_ref', 'tr_a8e9970d921bcd19a1be',
    'publication_requested', false, 'consent_wording_version', 'mindmake-publication-consent-v1',
    'rate_limit_ip_hash', v_hash, 'rate_limit_email_hash', v_hash, 'user_agent_hash', null,
    'verification_nonce', gen_random_uuid(), 'verification_code_hash', v_hash, 'stale_seconds', 120));
  if v_env ->> 'outcome' <> 'assemble' then raise exception 'begin did not assemble: %', v_env; end if;
  if v_env -> 'row' ->> 'first_name' <> 'Ana' or v_env -> 'row' ->> 'division' <> 'product' then
    raise exception 'the leader was not stored: %', v_env -> 'row';
  end if;

  -- An older browser's brief: no leader, no door, no talk_ref sent; the RPC derives it.
  v_env := private.mindmake_brief_rpc('begin', jsonb_build_object(
    'request_id', '0b6f3c2e-6a8d-4c1e-9f2a-1d2e3f4a5b6c',
    'request_payload_sha256', v_hash, 'email', 'other@example.org', 'company_domain', 'example.org',
    'pressure_id', 'real-problem-still-unclear', 'returned_time_id', 'grow-this-business', 'entry_route', 'home',
    'publication_requested', false, 'consent_wording_version', 'mindmake-publication-consent-v1',
    'rate_limit_ip_hash', repeat('b', 64), 'rate_limit_email_hash', repeat('b', 64),
    'verification_nonce', gen_random_uuid(), 'verification_code_hash', v_hash, 'stale_seconds', 120));
  if v_env -> 'row' ->> 'talk_ref' <> 'tr_351e7711e7881e6ab4b6' then raise exception 'talk_ref not derived: %', v_env -> 'row' ->> 'talk_ref'; end if;
  if v_env -> 'row' ->> 'first_name' is not null then raise exception 'a name was invented'; end if;

  -- M6: a brief from the free audit, from=mm and src=audit, keeps its surface.
  v_env := private.mindmake_brief_rpc('begin', jsonb_build_object(
    'request_id', '5d1c9a7e-2b4f-4e6a-8c3d-9e0f1a2b3c4d',
    'request_payload_sha256', v_hash, 'email', 'audit@example.com', 'company_domain', 'example.com',
    'pressure_id', 'real-problem-still-unclear', 'returned_time_id', 'grow-this-business', 'entry_route', 'home',
    'from_source', 'mm', 'from_surface', 'audit',
    'publication_requested', false, 'consent_wording_version', 'mindmake-publication-consent-v1',
    'rate_limit_ip_hash', repeat('d', 64), 'rate_limit_email_hash', repeat('d', 64),
    'verification_nonce', gen_random_uuid(), 'verification_code_hash', v_hash, 'stale_seconds', 120));
  if v_env -> 'row' ->> 'from_surface' <> 'audit' or v_env -> 'row' ->> 'from_source' <> 'mm' then
    raise exception 'the audit surface was not stored: %', v_env -> 'row';
  end if;

  -- A third request never confirmed: never read.
  perform private.mindmake_brief_rpc('begin', jsonb_build_object(
    'request_id', 'mindmake-unconfirmed-0001',
    'request_payload_sha256', v_hash, 'email', 'nobody@example.net', 'company_domain', 'example.net',
    'pressure_id', 'real-problem-still-unclear', 'returned_time_id', 'grow-this-business', 'entry_route', 'home',
    'publication_requested', false, 'consent_wording_version', 'mindmake-publication-consent-v1',
    'rate_limit_ip_hash', repeat('c', 64), 'rate_limit_email_hash', repeat('c', 64),
    'verification_nonce', gen_random_uuid(), 'verification_code_hash', v_hash, 'stale_seconds', 120));

  update private.mindmake_brief_requests
  set verified_at = now() - interval '1 hour', company_research = '{"name":"Example & Co","read":"r","evidence":[],"readSource":"live"}'
  where request_id in ('f7f8ce98-76a3-49a4-bf73-f96735d60589', '0b6f3c2e-6a8d-4c1e-9f2a-1d2e3f4a5b6c', '5d1c9a7e-2b4f-4e6a-8c3d-9e0f1a2b3c4d');

  select count(*) into v_count from public.mindmake_lead_inbound(now() - interval '1 day');
  if v_count <> 3 then raise exception 'expected 3 confirmed briefs, read %', v_count; end if;
  select count(*) into v_count from public.mindmake_lead_inbound(now());
  if v_count <> 0 then raise exception 'since was not honoured: %', v_count; end if;

  select * into v_row from public.mindmake_lead_inbound(null) where talk_ref = 'tr_a8e9970d921bcd19a1be';
  if v_row.kind <> 'brief' or v_row.from_source <> 'ask' or v_row.ask_ref <> 'ask_x1y2' or v_row.decision_ref is not null
    or v_row.first_name <> 'Ana' or v_row.last_name <> 'Rossi' or v_row.division <> 'product'
    or v_row.company_name <> 'Example & Co' or v_row.email <> 'leader@example.com' then
    raise exception 'the brief read back wrong: %', to_jsonb(v_row);
  end if;
  select * into v_row from public.mindmake_lead_inbound(null) where talk_ref = 'tr_351e7711e7881e6ab4b6';
  if v_row.from_source <> 'brief' or v_row.ask_ref is not null or v_row.from_surface is not null then
    raise exception 'a plain brief read back wrong: %', to_jsonb(v_row);
  end if;
  select * into v_row from public.mindmake_lead_inbound(null) where email = 'audit@example.com';
  if v_row.from_source <> 'mm' or v_row.from_surface <> 'audit' or v_row.ask_ref is not null or v_row.decision_ref is not null then
    raise exception 'the audit brief read back wrong: %', to_jsonb(v_row);
  end if;

  -- The allowlists hold in the table, whatever the RPC is sent.
  begin
    update private.mindmake_brief_requests set division = 'astrology' where request_id = '0b6f3c2e-6a8d-4c1e-9f2a-1d2e3f4a5b6c';
    raise exception 'an unknown division was stored';
  exception when check_violation then null;
  end;
  begin
    update private.mindmake_brief_requests set from_source = 'ask', from_ref = 'a b@c' where request_id = '0b6f3c2e-6a8d-4c1e-9f2a-1d2e3f4a5b6c';
    raise exception 'a ref that is not opaque was stored';
  exception when check_violation then null;
  end;
  begin
    update private.mindmake_brief_requests set from_ref = 'ask_x1y2' where request_id = '0b6f3c2e-6a8d-4c1e-9f2a-1d2e3f4a5b6c';
    raise exception 'a ref with no door was stored';
  exception when check_violation then null;
  end;

  begin
    update private.mindmake_brief_requests set from_surface = 'My big decision' where request_id = '5d1c9a7e-2b4f-4e6a-8c3d-9e0f1a2b3c4d';
    raise exception 'a surface that is free text was stored';
  exception when check_violation then null;
  end;
  begin
    update private.mindmake_brief_requests set from_surface = 'audit' where request_id = '0b6f3c2e-6a8d-4c1e-9f2a-1d2e3f4a5b6c';
    raise exception 'a surface with no door was stored';
  exception when check_violation then null;
  end;

  -- Only the service role may read leads.
  if has_function_privilege('anon', 'public.mindmake_lead_inbound(timestamptz)', 'execute')
    or has_function_privilege('authenticated', 'public.mindmake_lead_inbound(timestamptz)', 'execute')
    or not has_function_privilege('service_role', 'public.mindmake_lead_inbound(timestamptz)', 'execute') then
    raise exception 'mindmake_lead_inbound is open to the wrong roles';
  end if;
end $$;

rollback;
\echo lead_inbound: all checks passed
