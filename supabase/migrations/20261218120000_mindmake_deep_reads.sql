-- The deep read (Ruling, Krish, 2026-12-17: "Build this for real").
--
-- brief-deep-read stores each read it makes so that (a) a refresh within 24
-- hours costs nothing, (b) the brief written after a choice is grounded only
-- on what the read found, and (c) submit-mindmake-brief can put that brief in
-- the visitor's email and the operator digest, found by the address's hash
-- and the company domain (latest_brief), without trusting anything the
-- browser sends.
--
-- No raw address is stored: email_hash is the same HMAC
-- (MINDMAKE_RATE_LIMIT_SALT) the brief uses for its rate limits, so the brief
-- function can check that a readId belongs to the address confirming it.
-- payload is the read exactly as the browser received it (contract v1);
-- brief is the brief written for choice_id.
--
-- Retention: seven days after creation (daily at 02:29 UTC, beside the
-- brief's 02:17 and the call purge's 02:23). RLS on, no policies, service role
-- only, through one private RPC and its public invoker wrapper, the pattern
-- private.mindmake_brief_rpc already uses.
--
-- Replayed on a scratch database by supabase/tests/deep_reads.sql.
-- Not applied by the session that wrote it. Applying it is Krish's yes.

create table if not exists private.mindmake_deep_reads (
  id uuid primary key,
  created_at timestamptz not null default pg_catalog.now(),
  email_hash text not null check (email_hash ~ '^[0-9a-f]{64}$'),
  domain text not null check (char_length(domain) between 3 and 253),
  payload jsonb not null check (pg_catalog.jsonb_typeof(payload) = 'object'),
  choice_id text check (choice_id is null or choice_id ~ '^[0-9a-f]{64}$'),
  brief jsonb check (brief is null or pg_catalog.jsonb_typeof(brief) = 'object'),
  briefed_at timestamptz
);

create index if not exists mindmake_deep_reads_email_idx
  on private.mindmake_deep_reads (email_hash, created_at desc);

alter table private.mindmake_deep_reads enable row level security;
revoke all on table private.mindmake_deep_reads from public, anon, authenticated;

create or replace function private.mindmake_deep_read_rpc(
  p_operation text,
  p_payload jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_row private.mindmake_deep_reads%rowtype;
  v_id uuid;
begin
  if p_operation = 'find_recent' then
    select * into v_row
    from private.mindmake_deep_reads
    where email_hash = p_payload ->> 'email_hash'
      and created_at > pg_catalog.now() - interval '24 hours'
    order by created_at desc
    limit 1;
    if not found then return pg_catalog.jsonb_build_object('outcome', 'not_found'); end if;
    return pg_catalog.jsonb_build_object('outcome', 'found', 'read', v_row.payload);
  end if;

  if p_operation = 'save' then
    v_id := (p_payload ->> 'id')::uuid;
    insert into private.mindmake_deep_reads (id, email_hash, domain, payload)
    values (
      v_id,
      p_payload ->> 'email_hash',
      pg_catalog.lower(p_payload ->> 'domain'),
      p_payload -> 'payload'
    )
    on conflict (id) do nothing;
    return pg_catalog.jsonb_build_object('outcome', 'saved', 'id', v_id);
  end if;

  if p_operation = 'get' then
    select * into v_row
    from private.mindmake_deep_reads
    where id = (p_payload ->> 'id')::uuid
      and created_at > pg_catalog.now() - interval '7 days';
    if not found then return pg_catalog.jsonb_build_object('outcome', 'not_found'); end if;
    return pg_catalog.jsonb_build_object(
      'outcome', 'found',
      'read', v_row.payload,
      'email_hash', v_row.email_hash,
      'domain', v_row.domain,
      'choice_id', v_row.choice_id,
      'brief', v_row.brief
    );
  end if;

  -- The brief function's lookup at delivery: the newest read with a brief
  -- for this address (by hash) and this company, from the last seven days.
  if p_operation = 'latest_brief' then
    select * into v_row
    from private.mindmake_deep_reads
    where email_hash = p_payload ->> 'email_hash'
      and domain = pg_catalog.lower(p_payload ->> 'domain')
      and brief is not null
      and created_at > pg_catalog.now() - interval '7 days'
    order by briefed_at desc nulls last, created_at desc
    limit 1;
    if not found then return pg_catalog.jsonb_build_object('outcome', 'not_found'); end if;
    return pg_catalog.jsonb_build_object('outcome', 'found', 'read', v_row.payload, 'brief', v_row.brief);
  end if;

  if p_operation = 'save_brief' then
    update private.mindmake_deep_reads
    set choice_id = p_payload ->> 'choice_id',
        brief = p_payload -> 'brief',
        briefed_at = pg_catalog.now()
    where id = (p_payload ->> 'id')::uuid;
    if not found then return pg_catalog.jsonb_build_object('outcome', 'not_found'); end if;
    return pg_catalog.jsonb_build_object('outcome', 'saved');
  end if;

  raise exception 'Unsupported Mindmake deep read RPC operation' using errcode = '22023';
end;
$$;

create or replace function public.mindmake_deep_read_rpc(
  p_operation text,
  p_payload jsonb
)
returns jsonb
language sql
security invoker
set search_path = ''
as $$
  select private.mindmake_deep_read_rpc(p_operation, p_payload);
$$;

revoke all on function private.mindmake_deep_read_rpc(text, jsonb)
  from public, anon, authenticated, service_role;
revoke all on function public.mindmake_deep_read_rpc(text, jsonb)
  from public, anon, authenticated, service_role;
grant execute on function private.mindmake_deep_read_rpc(text, jsonb) to service_role;
grant execute on function public.mindmake_deep_read_rpc(text, jsonb) to service_role;

create or replace function private.mindmake_purge_deep_reads()
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_deleted integer;
begin
  delete from private.mindmake_deep_reads
  where created_at < pg_catalog.now() - interval '7 days';
  get diagnostics v_deleted = row_count;
  return v_deleted;
end;
$$;

revoke all on function private.mindmake_purge_deep_reads() from public, anon, authenticated;
grant execute on function private.mindmake_purge_deep_reads() to service_role;

-- cron.schedule upserts by job name, so replaying this cannot duplicate it.
select cron.schedule(
  'mindmake-deep-reads-retention-daily',
  '29 2 * * *',
  $$select private.mindmake_purge_deep_reads();$$
);
