-- Replay of migration 20261210120000_mindmake_talk_requests.sql on a scratch
-- database. Synthetic rows only.
--
--   psql -v ON_ERROR_STOP=1 -d <scratch> -c "create role anon; create role authenticated; create role service_role;"
--   psql -v ON_ERROR_STOP=1 -d <scratch> -f supabase/migrations/20260826123007_mindmake_brief_requests.sql
--   psql -v ON_ERROR_STOP=1 -d <scratch> -f supabase/migrations/20261028120000_mindmake_brief_placement.sql
--   psql -v ON_ERROR_STOP=1 -d <scratch> -f supabase/migrations/20261208120000_mindmake_lead_inbound.sql
--   psql -v ON_ERROR_STOP=1 -d <scratch> -f supabase/migrations/20260828120000_mindmake_follow_up_and_personal_read.sql
--   psql -v ON_ERROR_STOP=1 -d <scratch> -f supabase/migrations/20260828170000_personal_read_name_and_division.sql
--   psql -v ON_ERROR_STOP=1 -d <scratch> -f supabase/migrations/20260829120000_personal_read_handoff.sql
--   psql -v ON_ERROR_STOP=1 -d <scratch> -f supabase/migrations/20261210120000_mindmake_talk_requests.sql
--   psql -v ON_ERROR_STOP=1 -d <scratch> -f supabase/tests/lead_inbound.sql
--   psql -v ON_ERROR_STOP=1 -d <scratch> -f supabase/tests/talk_requests.sql
--
-- Each check raises on failure, so the script stops at the first one wrong.
begin;

do $$
declare
  v_id uuid;
  v_plain uuid;
  v_row record;
  v_count integer;
begin
  -- /talk?from=ctrl&src=call&decision=dec_abcd&a=ask_x1y2, sent from the direct form.
  insert into public.mindmake_personal_reads (
    email, first_name, last_name, division, handoff_reason,
    company_name, call_text, call_when, from_source, from_surface, ask_ref, decision_ref)
  values (
    'leader@example.com', 'Ana', 'Rossi', 'operations', 'ask-direct',
    'Example Studio', 'Build our own model, or partner?', 'this-quarter', 'ctrl', 'call', 'ask_x1y2', 'dec_abcd')
  returning id into v_id;

  -- A direct request from the Talk page itself: no door, no refs.
  insert into public.mindmake_personal_reads (
    email, first_name, last_name, division, handoff_reason, company_name, call_text, call_when)
  values ('plain@example.org', 'Ben', 'Okafor', 'sales', 'ask-direct', 'Example Sport', 'Which three vendors?', 'this-week')
  returning id into v_plain;

  -- A dead-end handoff is unchanged: none of the talk columns, and it is never a lead.
  insert into public.mindmake_personal_reads (email, first_name, last_name, division, handoff_reason)
  values ('lost@example.net', 'Cy', 'Ng', 'product', 'read-failed');

  select count(*) into v_count from public.mindmake_lead_inbound(now() - interval '1 day') where kind = 'request';
  if v_count <> 2 then raise exception 'expected 2 talk requests, read %', v_count; end if;

  select * into v_row from public.mindmake_lead_inbound(null) where talk_ref = private.mindmake_talk_ref(v_id::text);
  if v_row.kind <> 'request' or v_row.from_source <> 'ctrl' or v_row.decision_ref <> 'dec_abcd' or v_row.ask_ref <> 'ask_x1y2'
    or v_row.from_surface <> 'call' or v_row.company_name <> 'Example Studio' or v_row.company_domain <> 'example.com'
    or v_row.pressure_id <> 'call-this-quarter' or v_row.entry_route <> 'talk' or v_row.first_name <> 'Ana' then
    raise exception 'the talk request read back wrong: %', to_jsonb(v_row);
  end if;
  if v_row.talk_ref !~ '^tr_[0-9a-f]{20}$' then raise exception 'talk_ref has the wrong shape: %', v_row.talk_ref; end if;

  select * into v_row from public.mindmake_lead_inbound(null) where talk_ref = private.mindmake_talk_ref(v_plain::text);
  if v_row.from_source <> 'mm' or v_row.ask_ref is not null or v_row.decision_ref is not null or v_row.pressure_id <> 'call-this-week' then
    raise exception 'a plain talk request read back wrong: %', to_jsonb(v_row);
  end if;

  -- The call itself never leaves through the read.
  if exists (
    select 1 from public.mindmake_lead_inbound(null) l
    where to_jsonb(l)::text like '%Build our own model%'
  ) then
    raise exception 'the call text left through the lead read';
  end if;

  -- The allowlists hold in the table.
  begin
    insert into public.mindmake_personal_reads (email, first_name, last_name, division, handoff_reason, company_name, call_when)
    values ('x@example.com', 'X', 'Y', 'sales', 'ask-direct', 'Co', 'someday');
    raise exception 'an unknown call_when was accepted';
  exception when check_violation then null;
  end;
  begin
    insert into public.mindmake_personal_reads (email, first_name, last_name, division, handoff_reason, company_name, call_when, from_source)
    values ('x@example.com', 'X', 'Y', 'sales', 'ask-direct', 'Co', 'no-date', 'linkedin');
    raise exception 'an unknown door was accepted';
  exception when check_violation then null;
  end;
  begin
    insert into public.mindmake_personal_reads (email, first_name, last_name, division, handoff_reason, company_name, call_when, ask_ref)
    values ('x@example.com', 'X', 'Y', 'sales', 'ask-direct', 'Co', 'no-date', 'ask_x1y2');
    raise exception 'a ref without its door was accepted';
  exception when check_violation then null;
  end;
  begin
    insert into public.mindmake_personal_reads (email, first_name, last_name, division, handoff_reason, company_name, call_when, from_source, decision_ref)
    values ('x@example.com', 'X', 'Y', 'sales', 'ask-direct', 'Co', 'no-date', 'ctrl', 'has spaces in it');
    raise exception 'a ref of the wrong shape was accepted';
  exception when check_violation then null;
  end;
  begin
    insert into public.mindmake_personal_reads (email, first_name, last_name, division, handoff_reason, call_text)
    values ('x@example.com', 'X', 'Y', 'sales', 'read-failed', 'A call on a dead end');
    raise exception 'a dead-end handoff carried a call';
  exception when check_violation then null;
  end;
  begin
    insert into public.mindmake_personal_reads (email, first_name, last_name, division, handoff_reason, call_text, call_when)
    values ('x@example.com', 'X', 'Y', 'sales', 'ask-direct', 'No company', 'no-date');
    raise exception 'a talk request without its company was accepted';
  exception when check_violation then null;
  end;

  -- The call's retention: refuses no number, deletes only old calls, keeps the row.
  begin
    perform private.mindmake_purge_talk_calls(null);
    raise exception 'the purge ran with no retention period';
  exception when invalid_parameter_value then null;
  end;
  update public.mindmake_personal_reads set created_at = now() - interval '40 days' where id = v_id;
  select private.mindmake_purge_talk_calls(30) into v_count;
  if v_count <> 1 then raise exception 'expected 1 call deleted, deleted %', v_count; end if;
  if (select call_text from public.mindmake_personal_reads where id = v_id) is not null then
    raise exception 'the old call was kept';
  end if;
  if (select call_text from public.mindmake_personal_reads where id = v_plain) is null then
    raise exception 'a recent call was deleted';
  end if;
  if (select company_name from public.mindmake_personal_reads where id = v_id) <> 'Example Studio' then
    raise exception 'the purge took more than the call';
  end if;

  -- The service role alone may run the purge.
  if has_function_privilege('anon', 'private.mindmake_purge_talk_calls(integer)', 'execute') then
    raise exception 'anon can run the purge';
  end if;

  raise notice 'talk_requests: all checks passed';
end $$;

rollback;
