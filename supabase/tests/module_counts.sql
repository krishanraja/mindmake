-- Replay of migration 20261226190000_mindmake_module_counts.sql on a scratch
-- database. Synthetic rows only.
--
--   psql -v ON_ERROR_STOP=1 -d <scratch> -c "create role anon; create role authenticated; create role service_role bypassrls;"
--   psql -v ON_ERROR_STOP=1 -d <scratch> -c "create schema storage; create table storage.buckets (id text primary key, name text, public boolean);"
--   psql -v ON_ERROR_STOP=1 -d <scratch> -c "alter default privileges in schema public grant all on tables to service_role;"  (as Supabase does)
--   for each of supabase/migrations/*_kits_*.sql, then the migration above:
--   psql -v ON_ERROR_STOP=1 -d <scratch> -f <file>
--   psql -v ON_ERROR_STOP=1 -d <scratch> -f supabase/tests/module_counts.sql
begin;

-- Mondays, in UTC, whatever zone the session runs in.
set local time zone 'Pacific/Auckland';

create temporary table expected_weeks on commit drop as
select
  date_trunc('week', now() at time zone 'UTC')::date as this_week,
  date_trunc('week', now() at time zone 'UTC')::date - 7 as last_week,
  date_trunc('week', now() at time zone 'UTC')::date - 14 as week_before,
  date_trunc('week', now() at time zone 'UTC')::date - 21 as empty_week;
grant select on expected_weeks to service_role;

insert into public.kit_members (email_key, tier, unlimited) values ('owner@example.invalid', 'founding', true);

insert into public.kit_purchases (session_id, payment_intent, kit_slug, email, file_path, status, created_at, refunded_at, delivery_payload)
select s.session_id, s.intent, 'lowest-price', s.email, 'lowest-price/v1.mcpb', s.status, s.sold at time zone 'UTC', s.refunded at time zone 'UTC', s.payload
from expected_weeks w, lateral (values
  -- Two sales last week: one at its first second, one at its last.
  ('cs_live_first', 'pi_first', 'a@example.invalid', 'paid', w.last_week::timestamp, null::timestamp, null::jsonb),
  ('cs_live_last', 'pi_last', 'b@example.invalid', 'paid', w.this_week::timestamp - interval '1 second', null, null),
  -- Sold the week before, refunded in last week's last second: a sale there and a
  -- refund here.
  ('cs_live_back', 'pi_back', 'c@example.invalid', 'refunded', w.week_before::timestamp + interval '3 days', w.this_week::timestamp - interval '1 second', null),
  -- Free codes, one of each kind.
  ('cs_live_member', 'member_cs_live_member', 'd@example.invalid', 'paid', w.last_week::timestamp + interval '1 day', null, null),
  ('cs_live_founding', 'founding_cs_live_founding', 'e@example.invalid', 'paid', w.last_week::timestamp + interval '1 day', null, null),
  -- None of these is a sale.
  ('cs_live_repeat', 'member_cs_live_repeat', 'd@example.invalid', 'paid', w.last_week::timestamp + interval '2 days', null, '{"owed":"repeat"}'),
  ('cs_live_owner', 'pi_owner', 'owner@example.invalid', 'paid', w.last_week::timestamp + interval '2 days', null, null),
  ('cs_test_card', 'pi_test', 'f@example.invalid', 'paid', w.last_week::timestamp + interval '2 days', null, null),
  -- Sold this week, which is not finished.
  ('cs_live_now', 'pi_now', 'g@example.invalid', 'paid', w.this_week::timestamp, null, null)
) as s(session_id, intent, email, status, sold, refunded, payload);

-- Read as Control Center would.
set local role service_role;
do $$
declare
  w expected_weeks;
  v_rows integer;
  v_got text;
begin
  select * into w from expected_weeks;
  select count(*), string_agg(format('%s:%s/%s/%s', c.week_of, c.modules_paid, c.modules_free_code, c.modules_refunded), ' ' order by c.week_of)
    into v_rows, v_got from public.mindmake_module_counts(w.empty_week + 2) c;
  if v_got is distinct from format('%s:0/0/0 %s:1/0/0 %s:2/2/1', w.empty_week, w.week_before, w.last_week) then
    raise exception 'wrong counts: %', v_got;
  end if;
  if v_rows <> 3 then raise exception 'expected three finished weeks, got %', v_rows; end if;
  if exists (select 1 from public.mindmake_module_counts(w.this_week)) then
    raise exception 'the week under way was counted';
  end if;
end $$;
reset role;

-- Nobody else may read them.
do $$
declare v_role text;
begin
  foreach v_role in array array['anon', 'authenticated'] loop
    if has_function_privilege(v_role, 'public.mindmake_module_counts(date)', 'execute') then
      raise exception '% can read the counts', v_role;
    end if;
  end loop;
end $$;

rollback;
\echo 'module counts replay: PASS'
