-- The line: a phone number and a WhatsApp number a leader can talk to, and the
-- short sentences they choose to keep.
--
-- A leader opens a private link (an invite), agrees to how the line works,
-- then rings or messages. Near the end the voice reads back up to three short
-- sentences in the leader's own words. The ones they keep are the start of
-- their private Mindmake profile. supabase/functions/mindmake-line is the only
-- caller, and it is off unless its switch is on. Every ten minutes it reads the
-- finished conversations from the voice provider.
--
-- What is never stored: a raw address, a phone number, a transcript or a
-- summary. email_hash is the same HMAC (MINDMAKE_RATE_LIMIT_SALT) the brief
-- uses; caller_hash is the same HMAC of the phone number the leader says they
-- will use. A conversation that belongs to no open, agreed invite keeps no
-- words at all, only its channel, its time and its length.
--
-- Words exist only while a line is proposed or kept, held by a constraint, so
-- leaving a line out deletes its words in the same statement. What stays is a
-- one-way code of them (line_code), so that a WhatsApp conversation picked up
-- again and reported twice neither repeats a line nor brings one back.
--
-- The voice provider keeps its own written record of each conversation for 30
-- days. That is its setting, not this database's, and /line says so.
--
-- Retention (daily at 02:37 UTC, after the brief's 02:17, the call purge's
-- 02:23 and the deep reads' 02:29): conversations that belong to nobody go
-- after 30 days; a proposed line nobody answered loses its words after 30
-- days; a closed invite, or one past its 60 days, goes with its conversations
-- and lines.
--
-- RLS on, no policies, service role only, through one private RPC and its
-- public invoker wrapper, the pattern private.mindmake_deep_read_rpc already
-- uses.
--
-- Replayed on a scratch database by supabase/tests/line.sql.
-- Applied with Krish's yes of 28 December 2026 ("to go fully live").

create table if not exists private.mindmake_line_invites (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default pg_catalog.now(),
  email_hash text not null check (email_hash ~ '^[0-9a-f]{64}$'),
  caller_hash text check (caller_hash is null or caller_hash ~ '^[0-9a-f]{64}$'),
  first_name text check (first_name is null or char_length(first_name) between 1 and 40),
  consent_version text check (consent_version is null or char_length(consent_version) between 1 and 40),
  consented_at timestamptz,
  closed_at timestamptz,
  expires_at timestamptz not null default pg_catalog.now() + interval '60 days',
  check ((consented_at is null) = (consent_version is null))
);

create index if not exists mindmake_line_invites_caller_idx
  on private.mindmake_line_invites (caller_hash)
  where caller_hash is not null;

create table if not exists private.mindmake_line_conversations (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default pg_catalog.now(),
  provider_conversation_id text not null unique check (char_length(provider_conversation_id) between 1 and 128),
  invite_id uuid references private.mindmake_line_invites (id) on delete cascade,
  channel text not null check (channel in ('phone', 'whatsapp', 'web')),
  started_at timestamptz,
  seconds integer check (seconds is null or seconds >= 0),
  caller_hash text check (caller_hash is null or caller_hash ~ '^[0-9a-f]{64}$'),
  wants_krish boolean,
  -- A conversation that belongs to nobody carries nothing about anybody.
  check (invite_id is not null or (caller_hash is null and wants_krish is null))
);

create index if not exists mindmake_line_conversations_invite_idx
  on private.mindmake_line_conversations (invite_id);

create table if not exists private.mindmake_line_lines (
  id uuid primary key default gen_random_uuid(),
  -- clock_timestamp, so lines saved together keep the order they were said in.
  created_at timestamptz not null default pg_catalog.clock_timestamp(),
  conversation_id uuid not null references private.mindmake_line_conversations (id) on delete cascade,
  line text check (line is null or char_length(line) between 1 and 400),
  line_code text not null check (line_code ~ '^[0-9a-f]{64}$'),
  part text not null check (part in ('north_star', 'vision', 'taste', 'judgement', 'standards', 'hand_over', 'never_hand_over')),
  changed boolean not null default false,
  state text not null default 'proposed' check (state in ('proposed', 'kept', 'left_out', 'expired')),
  answered_on text check (answered_on is null or answered_on in ('phone', 'whatsapp', 'web')),
  answered_at timestamptz,
  carried_to_ctrl_at timestamptz,
  unique (conversation_id, line_code),
  constraint mindmake_line_words_only_while_live
    check ((line is not null) = (state in ('proposed', 'kept')))
);

-- One row: when the finished conversations were last read, and when and why
-- that last failed. Nothing about anybody.
create table if not exists private.mindmake_line_reads (
  only_row boolean primary key default true check (only_row),
  last_good timestamptz,
  last_failed timestamptz,
  why text check (why is null or char_length(why) <= 80)
);

alter table private.mindmake_line_reads enable row level security;
revoke all on table private.mindmake_line_reads from public, anon, authenticated;
alter table private.mindmake_line_invites enable row level security;
alter table private.mindmake_line_conversations enable row level security;
alter table private.mindmake_line_lines enable row level security;
revoke all on table private.mindmake_line_invites from public, anon, authenticated;
revoke all on table private.mindmake_line_conversations from public, anon, authenticated;
revoke all on table private.mindmake_line_lines from public, anon, authenticated;

create or replace function private.mindmake_purge_line()
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_count integer;
  v_total integer := 0;
begin
  delete from private.mindmake_line_invites
  where closed_at is not null or expires_at <= pg_catalog.now();
  get diagnostics v_count = row_count;
  v_total := v_total + v_count;

  delete from private.mindmake_line_conversations
  where invite_id is null and created_at < pg_catalog.now() - interval '30 days';
  get diagnostics v_count = row_count;
  v_total := v_total + v_count;

  update private.mindmake_line_lines
  set state = 'expired', line = null
  where state = 'proposed' and created_at < pg_catalog.now() - interval '30 days';
  get diagnostics v_count = row_count;
  return v_total + v_count;
end;
$$;

create or replace function private.mindmake_line_rpc(
  p_operation text,
  p_payload jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_invite private.mindmake_line_invites%rowtype;
  v_line private.mindmake_line_lines%rowtype;
  v_id uuid;
  v_answer text;
  v_words text;
begin
  -- One open invite for each address, so asking twice gives the same link.
  if p_operation = 'create_invite' then
    perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_payload ->> 'email_hash', 0));
    select * into v_invite
    from private.mindmake_line_invites
    where email_hash = p_payload ->> 'email_hash' and closed_at is null and expires_at > pg_catalog.now()
    order by created_at desc
    limit 1;
    if found then
      return pg_catalog.jsonb_build_object('outcome', 'found', 'id', v_invite.id, 'expires_at', v_invite.expires_at);
    end if;
    insert into private.mindmake_line_invites (email_hash, first_name)
    values (p_payload ->> 'email_hash', p_payload ->> 'first_name')
    returning * into v_invite;
    return pg_catalog.jsonb_build_object('outcome', 'created', 'id', v_invite.id, 'expires_at', v_invite.expires_at);
  end if;

  -- The same press twice changes nothing: the first time and wording stand. A
  -- different number replaces the old one, so a mistyped one can be put right.
  if p_operation = 'accept_invite' then
    update private.mindmake_line_invites
    set consent_version = coalesce(consent_version, p_payload ->> 'consent_version'),
        consented_at = coalesce(consented_at, pg_catalog.now()),
        caller_hash = coalesce(p_payload ->> 'caller_hash', caller_hash)
    where id = (p_payload ->> 'invite_id')::uuid
      and closed_at is null
      and expires_at > pg_catalog.now();
    if not found then return pg_catalog.jsonb_build_object('outcome', 'closed'); end if;
    return pg_catalog.jsonb_build_object('outcome', 'accepted');
  end if;

  -- Belongs to an invite only by the exact caller code, and only when it began
  -- after that leader agreed, so a conversation from before, or from a link they
  -- have since deleted, never comes back. When two different people agreed with
  -- the same number (a shared office line), it belongs to neither.
  if p_operation = 'record_conversation' then
    if p_payload ->> 'caller_hash' is not null then
      select * into v_invite
      from private.mindmake_line_invites as mine
      where mine.caller_hash = p_payload ->> 'caller_hash'
        and mine.consented_at <= coalesce((p_payload ->> 'started_at')::timestamptz, pg_catalog.now())
        and mine.closed_at is null and mine.expires_at > pg_catalog.now()
        and not exists (
          select 1 from private.mindmake_line_invites as other
          where other.caller_hash = mine.caller_hash
            and other.email_hash <> mine.email_hash
            and other.consented_at is not null and other.closed_at is null and other.expires_at > pg_catalog.now()
        )
      order by mine.consented_at desc
      limit 1
      for update of mine;
    end if;

    insert into private.mindmake_line_conversations as mine
      (provider_conversation_id, invite_id, channel, started_at, seconds, caller_hash, wants_krish)
    values (
      p_payload ->> 'provider_conversation_id',
      v_invite.id,
      p_payload ->> 'channel',
      (p_payload ->> 'started_at')::timestamptz,
      (p_payload ->> 'seconds')::integer,
      case when v_invite.id is not null then p_payload ->> 'caller_hash' end,
      case when v_invite.id is not null then coalesce((p_payload ->> 'wants_krish')::boolean, false) end
    )
    -- The same conversation again: only the invite it already belongs to can
    -- add to it, so nobody else's report can touch it.
    on conflict (provider_conversation_id) do update
      set seconds = coalesce(excluded.seconds, mine.seconds),
          wants_krish = mine.wants_krish or excluded.wants_krish
      where mine.invite_id is not null and mine.invite_id = excluded.invite_id
    returning id into v_id;
    if v_id is null then return pg_catalog.jsonb_build_object('outcome', 'already_recorded'); end if;
    if v_invite.id is null then return pg_catalog.jsonb_build_object('outcome', 'recorded', 'matched', false); end if;

    -- A line already here keeps the leader's own answer. The one change a
    -- second report can make is that a line still waiting has now been kept.
    insert into private.mindmake_line_lines as held (conversation_id, line, line_code, part, changed, state, answered_on, answered_at)
    select v_id,
      item.value ->> 'line',
      item.value ->> 'code',
      item.value ->> 'part',
      coalesce((item.value ->> 'changed')::boolean, false),
      case when item.value ->> 'state' = 'kept' then 'kept' else 'proposed' end,
      case when item.value ->> 'state' = 'kept' then p_payload ->> 'channel' end,
      case when item.value ->> 'state' = 'kept' then pg_catalog.now() end
    from pg_catalog.jsonb_array_elements(coalesce(p_payload -> 'lines', '[]'::jsonb)) with ordinality as item(value, place)
    order by item.place
    on conflict (conversation_id, line_code) do update
      set state = 'kept', changed = held.changed or excluded.changed, answered_on = excluded.answered_on, answered_at = excluded.answered_at
      where held.state = 'proposed' and excluded.state = 'kept';
    return pg_catalog.jsonb_build_object('outcome', 'recorded', 'matched', true);
  end if;

  if p_operation = 'record_read' then
    insert into private.mindmake_line_reads as mine (last_good, last_failed, why)
    values (
      case when (p_payload ->> 'good')::boolean then pg_catalog.now() end,
      case when not (p_payload ->> 'good')::boolean then pg_catalog.now() end,
      case when not (p_payload ->> 'good')::boolean then p_payload ->> 'why' end
    )
    on conflict (only_row) do update
      set last_good = coalesce(excluded.last_good, mine.last_good),
          last_failed = coalesce(excluded.last_failed, mine.last_failed),
          why = case when excluded.last_failed is null then mine.why else excluded.why end;
    return pg_catalog.jsonb_build_object('outcome', 'recorded');
  end if;

  -- Reading every ten minutes, so nothing for an hour means it has stopped.
  if p_operation = 'reading' then
    return pg_catalog.jsonb_build_object('outcome', 'found', 'reading', exists (
      select 1 from private.mindmake_line_reads where last_good > pg_catalog.now() - interval '1 hour'
    ));
  end if;

  -- What has been read already and how long it was, so that only a new
  -- conversation, or one that has grown, is read again. The function looks 28
  -- days back, so a month without reading loses nobody's words.
  if p_operation = 'known_conversations' then
    return pg_catalog.jsonb_build_object('outcome', 'found', 'known', coalesce((
      select pg_catalog.jsonb_object_agg(provider_conversation_id, seconds)
      from private.mindmake_line_conversations
      where created_at > pg_catalog.now() - interval '31 days'
    ), '{}'::jsonb));
  end if;

  -- The page asks by the invite in its link; Control Center by the address code.
  if p_operation = 'get_lines' then
    select * into v_invite
    from private.mindmake_line_invites
    where (id = (p_payload ->> 'invite_id')::uuid or email_hash = p_payload ->> 'email_hash')
      and closed_at is null
      and expires_at > pg_catalog.now()
    order by created_at desc
    limit 1;
    if not found then return pg_catalog.jsonb_build_object('outcome', 'closed'); end if;
    return pg_catalog.jsonb_build_object(
      'outcome', 'found',
      'id', v_invite.id,
      'consented', v_invite.consented_at is not null,
      'expires_at', v_invite.expires_at,
      'conversations', (select count(*) from private.mindmake_line_conversations as c where c.invite_id = v_invite.id),
      'wants_krish', exists (select 1 from private.mindmake_line_conversations as c where c.invite_id = v_invite.id and c.wants_krish),
      'reading', exists (select 1 from private.mindmake_line_reads where last_good > pg_catalog.now() - interval '1 hour'),
      'lines', coalesce((
        select pg_catalog.jsonb_agg(pg_catalog.jsonb_build_object(
          'id', l.id, 'line', l.line, 'part', l.part, 'state', l.state, 'changed', l.changed
        ) order by l.created_at, l.id)
        from private.mindmake_line_lines as l
        join private.mindmake_line_conversations as c on c.id = l.conversation_id
        where c.invite_id = v_invite.id and l.state in ('proposed', 'kept')
      ), '[]'::jsonb)
    );
  end if;

  if p_operation = 'answer_line' then
    v_answer := p_payload ->> 'answer';
    v_words := p_payload ->> 'words';
    if v_answer is null or v_answer not in ('keep', 'leave_out', 'change') or (v_answer = 'change' and v_words is null) then
      raise exception 'Unsupported Mindmake line answer' using errcode = '22023';
    end if;
    -- The invite is locked first, so an answer and a deletion cannot cross.
    select * into v_invite
    from private.mindmake_line_invites
    where id = (p_payload ->> 'invite_id')::uuid
      and consented_at is not null
      and closed_at is null
      and expires_at > pg_catalog.now()
    for update;
    if not found then return pg_catalog.jsonb_build_object('outcome', 'closed'); end if;

    select l.* into v_line
    from private.mindmake_line_lines as l
    join private.mindmake_line_conversations as c on c.id = l.conversation_id
    where l.id = (p_payload ->> 'line_id')::uuid and c.invite_id = v_invite.id;
    if not found then return pg_catalog.jsonb_build_object('outcome', 'not_found'); end if;

    if (v_answer = 'keep' and v_line.state = 'kept')
      or (v_answer = 'leave_out' and v_line.state = 'left_out')
      or (v_answer = 'change' and v_line.state = 'kept' and v_line.line = v_words) then
      return pg_catalog.jsonb_build_object('outcome', 'unchanged', 'state', v_line.state);
    end if;
    -- A line that was left out or has expired has no words to keep.
    if v_answer = 'keep' and v_line.line is null then
      return pg_catalog.jsonb_build_object('outcome', 'gone');
    end if;

    update private.mindmake_line_lines
    set state = case when v_answer = 'leave_out' then 'left_out' else 'kept' end,
        line = case v_answer when 'leave_out' then null when 'change' then v_words else line end,
        changed = changed or v_answer = 'change',
        answered_on = p_payload ->> 'answered_on',
        answered_at = pg_catalog.now()
    where id = v_line.id
    returning * into v_line;
    return pg_catalog.jsonb_build_object('outcome', 'saved', 'state', v_line.state);
  end if;

  -- The leader deletes everything: every conversation, every line with its
  -- code, the name and the caller code. The lock comes first, so a call being
  -- saved at that moment is deleted too. The empty invite goes at the next
  -- daily purge.
  if p_operation = 'close_invite' then
    update private.mindmake_line_invites
    set closed_at = coalesce(closed_at, pg_catalog.now()), first_name = null, caller_hash = null
    where id = (p_payload ->> 'invite_id')::uuid;
    delete from private.mindmake_line_conversations
    where invite_id = (p_payload ->> 'invite_id')::uuid;
    return pg_catalog.jsonb_build_object('outcome', 'closed');
  end if;

  if p_operation = 'purge' then
    return pg_catalog.jsonb_build_object('outcome', 'purged', 'rows', private.mindmake_purge_line());
  end if;

  -- For Control Center: totals only, never words.
  if p_operation = 'counts' then
    return pg_catalog.jsonb_build_object(
      'outcome', 'counted',
      'reads', (select pg_catalog.to_jsonb(r) - 'only_row' from private.mindmake_line_reads as r),
      'invites', (
        select pg_catalog.jsonb_build_object(
          'open', count(*) filter (where closed_at is null and expires_at > pg_catalog.now()),
          'agreed', count(*) filter (where consented_at is not null and closed_at is null and expires_at > pg_catalog.now())
        ) from private.mindmake_line_invites
      ),
      'conversations', coalesce((
        select pg_catalog.jsonb_agg(pg_catalog.to_jsonb(t)) from (
          select channel, invite_id is not null as matched, count(*) as total, count(*) filter (where wants_krish) as wants_krish
          from private.mindmake_line_conversations
          group by 1, 2 order by 1, 2
        ) as t
      ), '[]'::jsonb),
      'lines', coalesce((
        select pg_catalog.jsonb_agg(pg_catalog.to_jsonb(t)) from (
          select l.part, c.channel, l.state, count(*) as total
          from private.mindmake_line_lines as l
          join private.mindmake_line_conversations as c on c.id = l.conversation_id
          group by 1, 2, 3 order by 1, 2, 3
        ) as t
      ), '[]'::jsonb)
    );
  end if;

  raise exception 'Unsupported Mindmake line RPC operation' using errcode = '22023';
end;
$$;

create or replace function public.mindmake_line_rpc(
  p_operation text,
  p_payload jsonb
)
returns jsonb
language sql
security invoker
set search_path = ''
as $$
  select private.mindmake_line_rpc(p_operation, p_payload);
$$;

revoke all on function private.mindmake_line_rpc(text, jsonb)
  from public, anon, authenticated, service_role;
revoke all on function public.mindmake_line_rpc(text, jsonb)
  from public, anon, authenticated, service_role;
revoke all on function private.mindmake_purge_line() from public, anon, authenticated;
grant execute on function private.mindmake_line_rpc(text, jsonb) to service_role;
grant execute on function public.mindmake_line_rpc(text, jsonb) to service_role;
grant execute on function private.mindmake_purge_line() to service_role;

-- cron.schedule upserts by job name, so replaying this cannot duplicate it.
select cron.schedule(
  'mindmake-line-retention-daily',
  '37 2 * * *',
  $$select private.mindmake_purge_line();$$
);

-- Every ten minutes, on the same two Vault secrets the other jobs use.
select cron.schedule(
  'mindmake-line-collect',
  '4-59/10 * * * *',
  $$
  select net.http_post(
    url := (
      select decrypted_secret
      from vault.decrypted_secrets
      where name = 'mindmake_project_url'
      order by created_at desc
      limit 1
    ) || '/functions/v1/mindmake-line?action=collect',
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
