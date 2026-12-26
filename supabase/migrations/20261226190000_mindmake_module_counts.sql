-- Brain module sales, as weekly counts, for Control Center to read.
--
-- mindmake_module_counts(since) is the service-role-only read Control Center
-- can make the way it already makes mindmake_lead_inbound(since). It returns
-- one row for every finished week (Monday to Sunday, UTC) from the week that
-- holds p_since, a week with nothing in it included, so a zero is a counted
-- zero and never a missing reading. The week under way is left out: half a
-- week beside whole ones would read as a fall.
--
--   week_of            the Monday the week starts on
--   modules_paid       modules bought with money that week, one per checkout,
--                      whatever happened to the money later
--   modules_free_code  modules a makeyourmindup member took with a free code.
--                      Stripe makes no payment for these, so this table is
--                      the only record of them
--   modules_refunded   paid modules refunded that week, whenever bought
--
-- Counts only: no name, address, amount, module or id is returned. Left out:
-- Stripe test checkouts, the operator's own addresses (kit_members.unlimited)
-- and a second claim on a one-module code, which sends no module. A free
-- claim still waiting for its membership to be found is in
-- kit_member_requests, not here, until it is released.
--
-- It changes nothing and stores nothing. There is no count of retainers: this
-- database holds no record of one.
--
-- Replayed on a scratch database by supabase/tests/module_counts.sql.
-- Not applied by the session that wrote it. Applying it is Krish's yes.

create or replace function public.mindmake_module_counts(p_since date)
returns table (week_of date, modules_paid integer, modules_free_code integer, modules_refunded integer)
language sql
stable
security invoker
set search_path = ''
as $$
  with weeks as (
    select w::date as week_of
    from pg_catalog.generate_series(
      pg_catalog.date_trunc('week', p_since::timestamp),
      pg_catalog.date_trunc('week', pg_catalog.now() at time zone 'UTC') - interval '1 week',
      interval '1 week'
    ) as w
  ),
  counted as (
    select
      pg_catalog.date_trunc('week', p.created_at at time zone 'UTC')::date as sold_week,
      pg_catalog.date_trunc('week', p.refunded_at at time zone 'UTC')::date as refunded_week,
      -- kits-webhook writes a Stripe PaymentIntent for money, and
      -- member_<session> or founding_<session> for a free code.
      p.payment_intent like 'pi\_%' as paid
    from public.kit_purchases p
    where p.session_id like 'cs\_live\_%'
      and p.delivery_payload ->> 'owed' is distinct from 'repeat'
      and not exists (
        select 1 from public.kit_members m where m.email_key = p.email_key and m.unlimited
      )
  )
  select
    weeks.week_of,
    (select count(*) from counted c where c.paid and c.sold_week = weeks.week_of)::integer,
    (select count(*) from counted c where not c.paid and c.sold_week = weeks.week_of)::integer,
    (select count(*) from counted c where c.paid and c.refunded_week = weeks.week_of)::integer
  from weeks
  order by weeks.week_of;
$$;

revoke all on function public.mindmake_module_counts(date)
  from public, anon, authenticated;
grant execute on function public.mindmake_module_counts(date) to service_role;
