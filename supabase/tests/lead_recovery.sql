-- Replay of migration 20261222110000_mindmake_lead_recovery.sql on a scratch
-- database. Synthetic rows only.
--
--   psql -v ON_ERROR_STOP=1 -d <scratch> -c "create role anon; create role authenticated; create role service_role bypassrls;"
--   then, each with psql -v ON_ERROR_STOP=1 -d <scratch> -f, in this order:
--   20260826123007, 20261028120000, 20260828120000, 20260828170000,
--   20260829120000, 20261208120000, 20261210120000, 20261217120000,
--   20261222110000 from supabase/migrations, then this file.
begin;

do $$
declare
  v_hash text := repeat('a', 64);
  v_code text := repeat('b', 64);
  v_begin jsonb;
  v_env jsonb;
  v_old_token uuid;
  v_id uuid;
  v_count integer;
  v_request jsonb := jsonb_build_object(
    'request_id', 'f7f8ce98-76a3-49a4-bf73-f96735d60589',
    'request_payload_sha256', v_hash, 'email', 'leader@example.com', 'company_domain', 'example.com',
    'pressure_id', 'real-problem-still-unclear', 'returned_time_id', 'grow-this-business', 'entry_route', 'home',
    'publication_requested', false, 'consent_wording_version', 'mindmake-publication-consent-v1',
    'rate_limit_ip_hash', v_hash, 'rate_limit_email_hash', v_hash,
    'verification_nonce', gen_random_uuid(), 'verification_code_hash', v_code);
  v_confirm jsonb := jsonb_build_object(
    'request_id', 'f7f8ce98-76a3-49a4-bf73-f96735d60589', 'email', 'leader@example.com', 'verification_code_hash', v_code);
  v_research jsonb := '{"name":"Example","read":"A read.","evidence":[],"readSource":"fallback"}';
begin
  v_begin := private.mindmake_brief_rpc('begin', v_request);
  v_old_token := (v_begin ->> 'claim_token')::uuid;
  v_id := (v_begin -> 'row' ->> 'id')::uuid;

  -- Research still running: confirm waits, and nothing takes it over.
  if private.mindmake_brief_rpc('confirm', v_confirm) ->> 'outcome' <> 'not_ready' then raise exception 'expected not_ready'; end if;
  if public.mindmake_brief_claim_stalled(v_confirm) ->> 'outcome' <> 'not_claimed' then raise exception 'took over live research'; end if;

  -- The worker stopped part way: the wrong code or address still takes nothing.
  update private.mindmake_brief_requests set assembly_attempted_at = now() - interval '5 minutes' where id = v_id;
  if public.mindmake_brief_claim_stalled(v_confirm || jsonb_build_object('verification_code_hash', v_hash)) ->> 'outcome' <> 'not_claimed' then
    raise exception 'a wrong code took the brief over';
  end if;
  if public.mindmake_brief_claim_stalled(v_confirm || '{"email":"other@example.com"}'::jsonb) ->> 'outcome' <> 'not_claimed' then
    raise exception 'another address took the brief over';
  end if;

  -- The right one does, once, and the brief then confirms.
  v_env := public.mindmake_brief_claim_stalled(v_confirm);
  if v_env ->> 'outcome' <> 'claimed' or v_env -> 'row' ->> 'company_domain' <> 'example.com' then raise exception 'stalled research was not taken over'; end if;
  if public.mindmake_brief_claim_stalled(v_confirm) ->> 'outcome' <> 'not_claimed' then raise exception 'taken over twice'; end if;
  if private.mindmake_brief_rpc('finish_assembly', jsonb_build_object('row_id', v_id, 'claim_token', v_old_token, 'ok', false)) ->> 'outcome' <> 'stale_claim' then
    raise exception 'the old worker could still fail the brief';
  end if;
  perform private.mindmake_brief_rpc('finish_assembly', jsonb_build_object(
    'row_id', v_id, 'claim_token', v_env ->> 'claim_token', 'ok', true, 'company_research', v_research));
  if private.mindmake_brief_rpc('confirm', v_confirm) ->> 'outcome' <> 'verified' then raise exception 'the recovered brief did not confirm'; end if;
  if public.mindmake_brief_claim_stalled(v_confirm) ->> 'outcome' <> 'not_claimed' then raise exception 'a confirmed brief was taken over'; end if;

  -- A brief confirmed this minute belongs to its own request; later, an unsent notice is listed.
  select count(*) into v_count from public.mindmake_brief_operator_unsent(20);
  if v_count <> 0 then raise exception 'a brief being confirmed now was listed'; end if;
  update private.mindmake_brief_requests set verified_at = now() - interval '1 hour', operator_delivery = 'failed', operator_attempts = 1 where id = v_id;
  select count(*) into v_count from public.mindmake_brief_operator_unsent(20) u where u.row_id = v_id and u.attempts = 1 and u.talk_ref like 'tr_%';
  if v_count <> 1 then raise exception 'an unsent operator notice was not listed'; end if;
  update private.mindmake_brief_requests set operator_delivery = 'queued' where id = v_id;
  select count(*) into v_count from public.mindmake_brief_operator_unsent(20);
  if v_count <> 0 then raise exception 'a sent notice was listed'; end if;

  -- Failed research and a failed-out expiry.
  v_begin := private.mindmake_brief_rpc('begin', v_request || '{"request_id":"11111111-1111-4111-8111-111111111111"}'::jsonb);
  v_id := (v_begin -> 'row' ->> 'id')::uuid;
  v_confirm := v_confirm || '{"request_id":"11111111-1111-4111-8111-111111111111"}'::jsonb;
  perform private.mindmake_brief_rpc('finish_assembly', jsonb_build_object('row_id', v_id, 'claim_token', v_begin ->> 'claim_token', 'ok', false));
  update private.mindmake_brief_requests set verification_expires_at = now() - interval '1 minute' where id = v_id;
  if public.mindmake_brief_claim_stalled(v_confirm) ->> 'outcome' <> 'not_claimed' then raise exception 'an expired link took the brief over'; end if;
  update private.mindmake_brief_requests set verification_expires_at = now() + interval '1 hour' where id = v_id;
  if public.mindmake_brief_claim_stalled(v_confirm) ->> 'outcome' <> 'claimed' then raise exception 'failed research was not taken over'; end if;

  if has_function_privilege('anon', 'public.mindmake_brief_claim_stalled(jsonb)', 'execute')
    or has_function_privilege('authenticated', 'private.mindmake_brief_claim_stalled(jsonb)', 'execute')
    or has_function_privilege('anon', 'public.mindmake_brief_operator_unsent(integer)', 'execute')
    or has_function_privilege('authenticated', 'private.mindmake_brief_operator_unsent(integer)', 'execute')
  then raise exception 'a browser role can reach a private routine'; end if;
end $$;

-- As the service role, the way the edge functions call it.
set local role service_role;
select count(*) from public.mindmake_brief_operator_unsent(20);
select public.mindmake_brief_claim_stalled('{"request_id":"none","email":"none","verification_code_hash":"none"}'::jsonb);

rollback;
