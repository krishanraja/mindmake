-- Replay of migration 20261218120000_mindmake_deep_reads.sql on a scratch
-- database. Synthetic rows only.
--
--   psql -v ON_ERROR_STOP=1 -d <scratch> -c "create role anon; create role authenticated; create role service_role; create schema private; create schema cron; create function cron.schedule(text, text, text) returns bigint language sql as 'select 1::bigint';"
--   psql -v ON_ERROR_STOP=1 -d <scratch> -f supabase/migrations/20261218120000_mindmake_deep_reads.sql
--   psql -v ON_ERROR_STOP=1 -d <scratch> -f supabase/tests/deep_reads.sql
--
-- Each check raises on failure, so the script stops at the first one wrong.
begin;

do $$
declare
  v_out jsonb;
  v_hash text := repeat('a', 64);
  v_choice text := repeat('b', 64);
  v_id uuid := '11111111-1111-4111-8111-111111111111';
  v_old uuid := '22222222-2222-4222-8222-222222222222';
begin
  v_out := public.mindmake_deep_read_rpc('find_recent', jsonb_build_object('email_hash', v_hash));
  if v_out ->> 'outcome' <> 'not_found' then raise exception 'empty cache found something: %', v_out; end if;

  v_out := public.mindmake_deep_read_rpc('save', jsonb_build_object(
    'id', v_id, 'email_hash', v_hash, 'domain', 'Permutive.com',
    'payload', jsonb_build_object('version', 1, 'readId', v_id)));
  if v_out ->> 'outcome' <> 'saved' then raise exception 'save failed: %', v_out; end if;

  v_out := public.mindmake_deep_read_rpc('find_recent', jsonb_build_object('email_hash', v_hash));
  if v_out ->> 'outcome' <> 'found' or v_out -> 'read' ->> 'readId' <> v_id::text then raise exception 'cache missed: %', v_out; end if;

  v_out := public.mindmake_deep_read_rpc('get', jsonb_build_object('id', v_id));
  if v_out ->> 'domain' <> 'permutive.com' or v_out ->> 'email_hash' <> v_hash then raise exception 'get wrong: %', v_out; end if;

  v_out := public.mindmake_deep_read_rpc('save_brief', jsonb_build_object('id', v_id, 'choice_id', v_choice, 'brief', jsonb_build_object('headline', 'Dave, your call is one story.')));
  v_out := public.mindmake_deep_read_rpc('get', jsonb_build_object('id', v_id));
  if v_out ->> 'choice_id' <> v_choice or v_out -> 'brief' ->> 'headline' is null then raise exception 'brief not stored: %', v_out; end if;

  v_out := public.mindmake_deep_read_rpc('latest_brief', jsonb_build_object('email_hash', v_hash, 'domain', 'PERMUTIVE.com'));
  if v_out ->> 'outcome' <> 'found' or v_out -> 'brief' ->> 'headline' is null then raise exception 'latest_brief missed: %', v_out; end if;
  v_out := public.mindmake_deep_read_rpc('latest_brief', jsonb_build_object('email_hash', v_hash, 'domain', 'other.example'));
  if v_out ->> 'outcome' <> 'not_found' then raise exception 'latest_brief crossed companies'; end if;

  -- A read older than 24 hours is no longer a cache hit, and older than 7 days is gone.
  insert into private.mindmake_deep_reads (id, created_at, email_hash, domain, payload)
  values (v_old, now() - interval '8 days', repeat('c', 64), 'old.example', '{"version":1}');
  v_out := public.mindmake_deep_read_rpc('find_recent', jsonb_build_object('email_hash', repeat('c', 64)));
  if v_out ->> 'outcome' <> 'not_found' then raise exception 'stale read served from cache'; end if;
  if private.mindmake_purge_deep_reads() <> 1 then raise exception 'purge did not delete exactly the old read'; end if;
  if (select count(*) from private.mindmake_deep_reads) <> 1 then raise exception 'purge touched the fresh read'; end if;

  -- The table refuses a raw address where the hash belongs.
  begin
    insert into private.mindmake_deep_reads (id, email_hash, domain, payload)
    values (gen_random_uuid(), 'leader@example.com', 'example.com', '{}');
    raise exception 'raw address accepted';
  exception when check_violation then null;
  end;
end;
$$;

rollback;
