-- Replay of migration 20261227170000_mindmake_line.sql on a scratch database.
-- Synthetic rows only.
--
--   psql -v ON_ERROR_STOP=1 -d <scratch> -c "create role anon; create role authenticated; create role service_role; create schema private; create schema cron; create function cron.schedule(text, text, text) returns bigint language sql as 'select 1::bigint';"
--   psql -v ON_ERROR_STOP=1 -d <scratch> -f supabase/migrations/20261227170000_mindmake_line.sql
--   psql -v ON_ERROR_STOP=1 -d <scratch> -f supabase/tests/line.sql
--
-- Each check raises on failure, so the script stops at the first one wrong.
begin;

-- Attaching, answering, deleting.
do $$
declare
  v_out jsonb;
  v_email text := repeat('a', 64);
  v_caller text := repeat('b', 64);
  v_invite uuid;
  v_other uuid;
  v_first uuid;
  v_second uuid;
  v_when timestamptz;
  v_lines jsonb := pg_catalog.jsonb_build_array(
    jsonb_build_object('line', 'I say no first.', 'code', repeat('1', 64), 'part', 'judgement'),
    jsonb_build_object('line', 'I read it aloud.', 'code', repeat('2', 64), 'part', 'standards', 'changed', true));
  v_kept jsonb := (select jsonb_agg(value || '{"state":"kept"}') from jsonb_array_elements(v_lines));
begin
  v_out := public.mindmake_line_rpc('create_invite', jsonb_build_object('email_hash', v_email, 'first_name', 'Test'));
  v_invite := (v_out ->> 'id')::uuid;
  if v_out ->> 'outcome' <> 'created' or v_invite is null then raise exception 'create_invite failed: %', v_out; end if;
  v_out := public.mindmake_line_rpc('create_invite', jsonb_build_object('email_hash', v_email));
  if v_out ->> 'outcome' <> 'found' or (v_out ->> 'id')::uuid <> v_invite then raise exception 'a second link was made for one address: %', v_out; end if;
  if (select expires_at - created_at from private.mindmake_line_invites where id = v_invite) <> interval '60 days' then raise exception 'an invite does not last 60 days'; end if;

  -- Before the leader agrees, nothing attaches, by code or by id.
  update private.mindmake_line_invites set caller_hash = v_caller where id = v_invite;
  v_out := public.mindmake_line_rpc('record_conversation', jsonb_build_object('provider_conversation_id', 'early-1', 'channel', 'phone', 'caller_hash', v_caller, 'lines', v_kept));
  if v_out ->> 'matched' <> 'false' then raise exception 'attached before consent, by caller: %', v_out; end if;
  if (select count(*) from private.mindmake_line_lines) <> 0 then raise exception 'words kept before consent'; end if;
  update private.mindmake_line_invites set caller_hash = null where id = v_invite;

  -- Agreeing twice changes nothing; a corrected number replaces the old one.
  v_out := public.mindmake_line_rpc('accept_invite', jsonb_build_object('invite_id', v_invite, 'consent_version', 'v1'));
  if v_out ->> 'outcome' <> 'accepted' then raise exception 'accept failed: %', v_out; end if;
  select consented_at into v_when from private.mindmake_line_invites where id = v_invite;
  update private.mindmake_line_invites set consented_at = v_when - interval '1 hour' where id = v_invite;
  v_out := public.mindmake_line_rpc('accept_invite', jsonb_build_object('invite_id', v_invite, 'consent_version', 'v2', 'caller_hash', v_caller));
  if (select consented_at = v_when - interval '1 hour' and consent_version = 'v1' and caller_hash = v_caller from private.mindmake_line_invites where id = v_invite) is not true then
    raise exception 'agreeing twice was not idempotent';
  end if;

  -- The wrong caller code attaches to nobody and keeps no words, no code and no flag.
  v_out := public.mindmake_line_rpc('record_conversation', jsonb_build_object('provider_conversation_id', 'stranger', 'channel', 'phone', 'seconds', 90, 'started_at', '2026-12-27T10:00:00Z', 'caller_hash', repeat('c', 64), 'wants_krish', true, 'lines', v_kept));
  if v_out ->> 'matched' <> 'false' then raise exception 'a stranger was attached: %', v_out; end if;
  if (select invite_id is null and caller_hash is null and wants_krish is null and seconds = 90 and started_at is not null and channel = 'phone' from private.mindmake_line_conversations where provider_conversation_id = 'stranger') is not true then
    raise exception 'an unmatched conversation kept more than its channel, time and length';
  end if;
  if (select count(*) from private.mindmake_line_lines) <> 0 then raise exception 'an unmatched conversation kept words'; end if;

  -- An address is no way in: a conversation carrying only one belongs to nobody.
  v_out := public.mindmake_line_rpc('record_conversation', jsonb_build_object('provider_conversation_id', 'by-email', 'channel', 'phone', 'email_hash', v_email, 'first_name', 'Test', 'lines', v_lines));
  if v_out ->> 'matched' <> 'false' then raise exception 'attached by address or name: %', v_out; end if;

  -- A call that began before the leader agreed is not theirs to find later.
  v_out := public.mindmake_line_rpc('record_conversation', jsonb_build_object('provider_conversation_id', 'before', 'channel', 'phone', 'started_at', v_when - interval '2 hours', 'caller_hash', v_caller, 'lines', v_kept));
  if v_out ->> 'matched' <> 'false' or (select count(*) from private.mindmake_line_lines) <> 0 then raise exception 'a call from before agreeing was attached: %', v_out; end if;

  -- The exact caller code attaches, once.
  v_out := public.mindmake_line_rpc('record_conversation', jsonb_build_object('provider_conversation_id', 'call-1', 'channel', 'phone', 'caller_hash', v_caller, 'wants_krish', true, 'lines', v_kept));
  if v_out ->> 'matched' <> 'true' then raise exception 'the exact caller was not attached: %', v_out; end if;
  v_out := public.mindmake_line_rpc('record_conversation', jsonb_build_object('provider_conversation_id', 'call-1', 'channel', 'phone', 'caller_hash', v_caller, 'lines', v_kept));
  if v_out ->> 'matched' <> 'true' or (select count(*) from private.mindmake_line_conversations where provider_conversation_id = 'call-1') <> 1 then raise exception 'recorded twice: %', v_out; end if;
  if (select count(*) from private.mindmake_line_lines) <> 2 then raise exception 'a replay added lines'; end if;
  if (select count(*) from private.mindmake_line_lines where state = 'kept' and answered_on = 'phone' and answered_at is not null) <> 2 then raise exception 'phone answers not recorded as phone answers'; end if;

  -- Reading: nothing yet, then a failure, then a good read, then a failure that does not hide it.
  if public.mindmake_line_rpc('reading', '{}') ->> 'reading' <> 'false' then raise exception 'reading before any read'; end if;
  perform public.mindmake_line_rpc('record_read', '{"good": false, "why": "401 missing_permissions"}');
  if public.mindmake_line_rpc('reading', '{}') ->> 'reading' <> 'false' then raise exception 'a failed read counts as reading'; end if;
  perform public.mindmake_line_rpc('record_read', '{"good": true}');
  perform public.mindmake_line_rpc('record_read', '{"good": false, "why": "unreachable"}');
  if public.mindmake_line_rpc('reading', '{}') ->> 'reading' <> 'true' or (select count(*) from private.mindmake_line_reads) <> 1 then raise exception 'the last good read was lost'; end if;
  if public.mindmake_line_rpc('counts', '{}') -> 'reads' ->> 'why' <> 'unreachable' then raise exception 'why it failed is not told'; end if;
  update private.mindmake_line_reads set last_good = now() - interval '61 minutes';
  if public.mindmake_line_rpc('reading', '{}') ->> 'reading' <> 'false' then raise exception 'an hour without a read still counts'; end if;
  v_out := public.mindmake_line_rpc('get_lines', jsonb_build_object('email_hash', v_email));
  if v_out ->> 'reading' <> 'false' then raise exception 'get_lines does not say reading stopped'; end if;
  if (v_out ->> 'id')::uuid is distinct from v_invite then raise exception 'not found by address: %', v_out; end if;
  if public.mindmake_line_rpc('get_lines', jsonb_build_object('email_hash', repeat('9', 64))) ->> 'outcome' <> 'closed' then raise exception 'an unknown address was found'; end if;
  if public.mindmake_line_rpc('get_lines', '{}'::jsonb) ->> 'outcome' <> 'closed' then raise exception 'asking for nobody found somebody'; end if;
  v_out := public.mindmake_line_rpc('get_lines', jsonb_build_object('invite_id', v_invite));
  if v_out ->> 'consented' <> 'true' or v_out ->> 'conversations' <> '1' or v_out ->> 'wants_krish' <> 'true' or jsonb_array_length(v_out -> 'lines') <> 2 or v_out -> 'lines' -> 0 ->> 'line' <> 'I say no first.' then raise exception 'get_lines wrong: %', v_out; end if;

  -- A second call, cut short, waits for its answers.
  v_out := public.mindmake_line_rpc('record_conversation', jsonb_build_object('provider_conversation_id', 'call-2', 'channel', 'phone', 'seconds', 41, 'caller_hash', v_caller, 'lines', v_lines));
  if v_out ->> 'matched' <> 'true' then raise exception 'the second call was not attached: %', v_out; end if;
  select l.id into v_first from private.mindmake_line_lines l join private.mindmake_line_conversations c on c.id = l.conversation_id where c.provider_conversation_id = 'call-2' and l.line = 'I say no first.';
  select l.id into v_second from private.mindmake_line_lines l join private.mindmake_line_conversations c on c.id = l.conversation_id where c.provider_conversation_id = 'call-2' and l.line = 'I read it aloud.';
  if (select state from private.mindmake_line_lines where id = v_first) <> 'proposed' then raise exception 'an unanswered line did not wait for an answer'; end if;

  -- Keep, and the same answer again.
  v_out := public.mindmake_line_rpc('answer_line', jsonb_build_object('invite_id', v_invite, 'line_id', v_first, 'answer', 'keep', 'answered_on', 'web'));
  if v_out ->> 'outcome' <> 'saved' or v_out ->> 'state' <> 'kept' then raise exception 'keep failed: %', v_out; end if;
  v_out := public.mindmake_line_rpc('answer_line', jsonb_build_object('invite_id', v_invite, 'line_id', v_first, 'answer', 'keep', 'answered_on', 'web'));
  if v_out ->> 'outcome' <> 'unchanged' then raise exception 'the same answer was not a no-op: %', v_out; end if;

  -- Change, then the newest answer wins.
  v_out := public.mindmake_line_rpc('answer_line', jsonb_build_object('invite_id', v_invite, 'line_id', v_first, 'answer', 'change', 'words', 'I say no before I say yes.', 'answered_on', 'web'));
  if (select line = 'I say no before I say yes.' and changed and state = 'kept' from private.mindmake_line_lines where id = v_first) is not true then raise exception 'change failed: %', v_out; end if;
  v_out := public.mindmake_line_rpc('answer_line', jsonb_build_object('invite_id', v_invite, 'line_id', v_first, 'answer', 'change', 'words', 'I say no before I say yes.', 'answered_on', 'web'));
  if v_out ->> 'outcome' <> 'unchanged' then raise exception 'the same change was not a no-op: %', v_out; end if;
  v_out := public.mindmake_line_rpc('answer_line', jsonb_build_object('invite_id', v_invite, 'line_id', v_first, 'answer', 'leave_out', 'answered_on', 'web'));
  if (select line is null and state = 'left_out' from private.mindmake_line_lines where id = v_first) is not true then raise exception 'leaving a line out kept its words'; end if;
  v_out := public.mindmake_line_rpc('answer_line', jsonb_build_object('invite_id', v_invite, 'line_id', v_first, 'answer', 'keep', 'answered_on', 'web'));
  if v_out ->> 'outcome' <> 'gone' then raise exception 'kept a line with no words: %', v_out; end if;

  -- Another person's invite cannot touch this line.
  v_other := (public.mindmake_line_rpc('create_invite', jsonb_build_object('email_hash', repeat('d', 64))) ->> 'id')::uuid;
  v_out := public.mindmake_line_rpc('answer_line', jsonb_build_object('invite_id', v_other, 'line_id', v_second, 'answer', 'keep', 'answered_on', 'web'));
  if v_out ->> 'outcome' <> 'closed' then raise exception 'answered before agreeing: %', v_out; end if;
  v_out := public.mindmake_line_rpc('accept_invite', jsonb_build_object('invite_id', v_other, 'consent_version', 'v1', 'caller_hash', v_caller));
  v_out := public.mindmake_line_rpc('answer_line', jsonb_build_object('invite_id', v_other, 'line_id', v_second, 'answer', 'keep', 'answered_on', 'web'));
  if v_out ->> 'outcome' <> 'not_found' then raise exception 'answered a line on another invite: %', v_out; end if;

  -- Two people on one number: the code belongs to neither.
  v_out := public.mindmake_line_rpc('record_conversation', jsonb_build_object('provider_conversation_id', 'shared', 'channel', 'phone', 'caller_hash', v_caller, 'lines', v_kept));
  if v_out ->> 'matched' <> 'false' then raise exception 'a shared number was given to one of two people: %', v_out; end if;

  -- A WhatsApp conversation picked up again is reported whole. New lines are
  -- added, one still waiting becomes kept, and a line left out stays gone.
  update private.mindmake_line_invites set caller_hash = repeat('9', 64) where id = v_other;
  v_out := public.mindmake_line_rpc('record_conversation', jsonb_build_object('provider_conversation_id', 'chat-1', 'channel', 'whatsapp', 'seconds', 60, 'caller_hash', v_caller, 'lines', jsonb_build_array(v_kept -> 0, v_lines -> 1)));
  select l.id into v_first from private.mindmake_line_lines l join private.mindmake_line_conversations c on c.id = l.conversation_id where c.provider_conversation_id = 'chat-1' and l.state = 'kept';
  if (select count(*) from private.mindmake_line_lines l join private.mindmake_line_conversations c on c.id = l.conversation_id where c.provider_conversation_id = 'chat-1' and l.state = 'proposed' and l.answered_at is null) <> 1 then raise exception 'an unanswered line did not wait'; end if;
  v_out := public.mindmake_line_rpc('answer_line', jsonb_build_object('invite_id', v_invite, 'line_id', v_first, 'answer', 'leave_out', 'answered_on', 'web'));
  v_out := public.mindmake_line_rpc('record_conversation', jsonb_build_object('provider_conversation_id', 'chat-1', 'channel', 'whatsapp', 'seconds', 900, 'wants_krish', true, 'caller_hash', v_caller, 'lines', v_kept || jsonb_build_object('line', 'I pay late payers last.', 'code', repeat('3', 64), 'part', 'taste', 'state', 'kept')));
  if v_out ->> 'matched' <> 'true' then raise exception 'a conversation picked up again was refused: %', v_out; end if;
  if (select array_agg(coalesce(l.line, '-') || ' ' || l.state || ' ' || coalesce(l.answered_on, '-') order by l.line_code) from private.mindmake_line_lines l join private.mindmake_line_conversations c on c.id = l.conversation_id where c.provider_conversation_id = 'chat-1')
    <> array['- left_out web', 'I read it aloud. kept whatsapp', 'I pay late payers last. kept whatsapp'] then raise exception 'the second report was not merged'; end if;
  if (select seconds = 900 and wants_krish from private.mindmake_line_conversations where provider_conversation_id = 'chat-1') is not true then raise exception 'the second report did not update the conversation'; end if;
  -- Somebody else's report of the same conversation touches nothing.
  v_out := public.mindmake_line_rpc('record_conversation', jsonb_build_object('provider_conversation_id', 'chat-1', 'channel', 'whatsapp', 'seconds', 1, 'caller_hash', repeat('9', 64), 'lines', jsonb_build_array(jsonb_build_object('line', 'Not theirs.', 'code', repeat('4', 64), 'part', 'taste'))));
  if v_out ->> 'outcome' <> 'already_recorded' or exists (select 1 from private.mindmake_line_lines where line = 'Not theirs.') then raise exception 'another invite added to this conversation: %', v_out; end if;
  update private.mindmake_line_invites set caller_hash = v_caller where id = v_other;

  -- What is known is an id and a length, and nothing that says who.
  v_out := public.mindmake_line_rpc('known_conversations', '{}');
  if v_out -> 'known' ->> 'call-2' <> '41' or v_out::text ~ 'say no|aloud|Test' or v_out::text like '%' || v_caller || '%' then raise exception 'known conversations wrong: %', v_out; end if;

  -- Counts carry totals and never a word.
  v_out := public.mindmake_line_rpc('counts', '{}');
  if v_out::text ~ 'say no|aloud|Test' or v_out::text like '%' || v_email || '%' or v_out::text like '%' || v_caller || '%' then raise exception 'counts carried words: %', v_out; end if;
  if not (v_out -> 'lines' @> '[{"part":"judgement","channel":"phone","state":"kept","total":1},{"part":"judgement","channel":"phone","state":"left_out","total":1}]') then raise exception 'counts wrong: %', v_out; end if;
  if (v_out -> 'invites' ->> 'open')::int <> 2 or (v_out -> 'invites' ->> 'agreed')::int <> 2 then raise exception 'invite counts wrong: %', v_out; end if;

  -- Deleting everything: words, name and codes go at once, and nothing works after.
  v_out := public.mindmake_line_rpc('close_invite', jsonb_build_object('invite_id', v_invite));
  if v_out ->> 'outcome' <> 'closed' then raise exception 'close failed: %', v_out; end if;
  if exists (select 1 from private.mindmake_line_lines l join private.mindmake_line_conversations c on c.id = l.conversation_id where c.invite_id = v_invite) or exists (select 1 from private.mindmake_line_lines where line is not null) then raise exception 'deleting everything left words'; end if;
  if (select first_name is null and caller_hash is null and closed_at is not null from private.mindmake_line_invites where id = v_invite) is not true then raise exception 'deleting everything left a name or a code'; end if;
  if exists (select 1 from private.mindmake_line_conversations where invite_id = v_invite or caller_hash = v_caller) then raise exception 'deleting everything left a conversation'; end if;
  if public.mindmake_line_rpc('get_lines', jsonb_build_object('invite_id', v_invite)) ->> 'outcome' <> 'closed' then raise exception 'a closed invite still opens'; end if;
  if public.mindmake_line_rpc('get_lines', jsonb_build_object('email_hash', v_email)) ->> 'outcome' <> 'closed' then raise exception 'a closed invite still opens by address'; end if;
  if public.mindmake_line_rpc('accept_invite', jsonb_build_object('invite_id', v_invite, 'consent_version', 'v1', 'caller_hash', v_caller)) ->> 'outcome' <> 'closed' then raise exception 'a closed invite was accepted'; end if;
  if public.mindmake_line_rpc('answer_line', jsonb_build_object('invite_id', v_invite, 'line_id', v_second, 'answer', 'change', 'words', 'Back again.', 'answered_on', 'web')) ->> 'outcome' <> 'closed' then raise exception 'a closed invite took an answer'; end if;
  if public.mindmake_line_rpc('record_conversation', jsonb_build_object('provider_conversation_id', 'late', 'channel', 'phone', 'caller_hash', repeat('7', 64), 'lines', v_kept)) ->> 'matched' <> 'false' then raise exception 'a closed invite took a conversation'; end if;

  -- After deleting everything, a new link with the same number starts empty:
  -- the old call, read again, does not attach to it.
  declare v_new uuid := (public.mindmake_line_rpc('create_invite', jsonb_build_object('email_hash', v_email)) ->> 'id')::uuid;
  begin
    update private.mindmake_line_invites set caller_hash = repeat('9', 64) where id = v_other;
    perform public.mindmake_line_rpc('accept_invite', jsonb_build_object('invite_id', v_new, 'consent_version', 'v1', 'caller_hash', v_caller));
    v_out := public.mindmake_line_rpc('record_conversation', jsonb_build_object('provider_conversation_id', 'call-1', 'channel', 'phone', 'started_at', now() - interval '1 minute', 'caller_hash', v_caller, 'lines', v_kept));
    if v_out ->> 'matched' <> 'false' or jsonb_array_length(public.mindmake_line_rpc('get_lines', jsonb_build_object('invite_id', v_new)) -> 'lines') <> 0 then raise exception 'deleted lines came back on a new link: %', v_out; end if;
    delete from private.mindmake_line_invites where id = v_new;
    update private.mindmake_line_invites set caller_hash = v_caller where id = v_other;
  end;

  -- The same once an invite has expired.
  update private.mindmake_line_invites set expires_at = now() - interval '1 minute' where id = v_other;
  if public.mindmake_line_rpc('get_lines', jsonb_build_object('invite_id', v_other)) ->> 'outcome' <> 'closed'
    or public.mindmake_line_rpc('accept_invite', jsonb_build_object('invite_id', v_other, 'consent_version', 'v1')) ->> 'outcome' <> 'closed'
    or public.mindmake_line_rpc('answer_line', jsonb_build_object('invite_id', v_other, 'line_id', v_second, 'answer', 'keep', 'answered_on', 'web')) ->> 'outcome' <> 'closed'
    or public.mindmake_line_rpc('record_conversation', jsonb_build_object('provider_conversation_id', 'late-2', 'channel', 'phone', 'caller_hash', v_caller, 'lines', v_kept)) ->> 'matched' <> 'false' then
    raise exception 'an expired invite still works';
  end if;
end;
$$;

-- The purge, on rows of its own.
do $$
declare
  v_live uuid;
  v_conversation uuid;
begin
  delete from private.mindmake_line_invites;
  delete from private.mindmake_line_conversations;

  insert into private.mindmake_line_invites (email_hash, consent_version, consented_at) values (repeat('e', 64), 'v1', now()) returning id into v_live;
  insert into private.mindmake_line_conversations (provider_conversation_id, invite_id, channel, wants_krish) values ('live', v_live, 'web', false) returning id into v_conversation;
  insert into private.mindmake_line_lines (conversation_id, line, line_code, part, state, created_at) values
    (v_conversation, 'Old and unanswered.', repeat('1', 64), 'taste', 'proposed', now() - interval '31 days'),
    (v_conversation, 'New and unanswered.', repeat('2', 64), 'taste', 'proposed', now() - interval '29 days'),
    (v_conversation, 'Old and kept.', repeat('3', 64), 'taste', 'kept', now() - interval '31 days');
  insert into private.mindmake_line_conversations (provider_conversation_id, channel, created_at) values
    ('nobody-old', 'phone', now() - interval '31 days'), ('nobody-new', 'phone', now() - interval '29 days');
  with gone as (
    insert into private.mindmake_line_invites (email_hash, closed_at, expires_at) values
      (repeat('f', 64), now(), now() + interval '1 day'), (repeat('f', 64), null, now() - interval '1 second') returning id
  ), talked as (
    insert into private.mindmake_line_conversations (provider_conversation_id, invite_id, channel) select 'gone-' || id, id, 'web' from gone returning id
  )
  insert into private.mindmake_line_lines (conversation_id, line, line_code, part, state) select id, 'Kept until then.', repeat('1', 64), 'vision', 'kept' from talked;

  if (public.mindmake_line_rpc('purge', '{}') ->> 'rows')::int <> 4 then raise exception 'purge touched the wrong number of rows'; end if;
  if (select count(*) from private.mindmake_line_invites) <> 1 then raise exception 'purge kept a closed or expired invite'; end if;
  if (select array_agg(provider_conversation_id order by provider_conversation_id) from private.mindmake_line_conversations) <> array['live', 'nobody-new'] then raise exception 'purge kept the wrong conversations'; end if;
  if (select array_agg(line order by line) from private.mindmake_line_lines where line is not null) <> array['New and unanswered.', 'Old and kept.'] then raise exception 'purge kept the wrong words'; end if;
  if (select count(*) from private.mindmake_line_lines where state = 'expired' and line is null) <> 1 then raise exception 'an unanswered line did not expire'; end if;
end;
$$;

-- The tables refuse what must never be in them.
do $$
declare
  v_conversation uuid;
  v_sql text;
begin
  select id into v_conversation from private.mindmake_line_conversations where provider_conversation_id = 'live';
  foreach v_sql in array array[
    'insert into private.mindmake_line_invites (email_hash) values (''leader@example.com'')',
    'insert into private.mindmake_line_invites (email_hash, caller_hash) values (repeat(''a'', 64), ''not a code'')',
    'insert into private.mindmake_line_conversations (provider_conversation_id, channel) values (''x'', ''letter'')',
    'insert into private.mindmake_line_conversations (provider_conversation_id, channel, caller_hash) values (''y'', ''phone'', repeat(''a'', 64))',
    format('insert into private.mindmake_line_lines (conversation_id, line, line_code, part, state) values (%L, ''Words.'', repeat(''5'', 64), ''taste'', ''left_out'')', v_conversation),
    format('insert into private.mindmake_line_lines (conversation_id, line, line_code, part, state) values (%L, ''Words.'', repeat(''5'', 64), ''taste'', ''expired'')', v_conversation),
    format('insert into private.mindmake_line_lines (conversation_id, line, line_code, part) values (%L, repeat(''x'', 401), repeat(''5'', 64), ''taste'')', v_conversation),
    format('insert into private.mindmake_line_lines (conversation_id, line, line_code, part) values (%L, ''Words.'', repeat(''5'', 64), ''salary'')', v_conversation),
    format('insert into private.mindmake_line_lines (conversation_id, line, line_code, part) values (%L, ''Words.'', ''not a code'', ''taste'')', v_conversation)
  ] loop
    begin
      execute v_sql;
      raise exception 'accepted: %', v_sql;
    exception when check_violation then null;
    end;
  end loop;
end;
$$;

-- anon and authenticated can do nothing, even with the private schema open to
-- them; the service role reaches the function and nothing tells it more.
grant usage on schema private to anon, authenticated, service_role;
do $$
declare
  v_role text;
  v_sql text;
begin
  foreach v_role in array array['anon', 'authenticated'] loop
    if has_function_privilege(v_role, 'public.mindmake_line_rpc(text, jsonb)', 'execute') then raise exception '% may call the public wrapper', v_role; end if;
    foreach v_sql in array array[
      'select public.mindmake_line_rpc(''counts'', ''{}'')',
      'select private.mindmake_line_rpc(''counts'', ''{}'')',
      'select private.mindmake_purge_line()',
      'select 1 from private.mindmake_line_invites',
      'select 1 from private.mindmake_line_conversations',
      'select 1 from private.mindmake_line_lines',
      'insert into private.mindmake_line_invites (email_hash) values (repeat(''a'', 64))',
      'update private.mindmake_line_lines set line = ''x''',
      'delete from private.mindmake_line_conversations'
    ] loop
      begin
        execute format('set local role %I', v_role);
        execute v_sql;
        reset role;
        raise exception '% could run: %', v_role, v_sql;
      exception when insufficient_privilege then null;
      end;
      reset role;
    end loop;
  end loop;
  if (select count(*) from pg_class where oid in ('private.mindmake_line_invites'::regclass, 'private.mindmake_line_conversations'::regclass, 'private.mindmake_line_lines'::regclass) and relrowsecurity) <> 3 then raise exception 'row security is off'; end if;
  if exists (select 1 from pg_policies where tablename like 'mindmake_line_%') then raise exception 'a policy exists'; end if;
  set local role service_role;
  if public.mindmake_line_rpc('counts', '{}') ->> 'outcome' <> 'counted' then raise exception 'the service role cannot call it'; end if;
  reset role;
end;
$$;

rollback;
