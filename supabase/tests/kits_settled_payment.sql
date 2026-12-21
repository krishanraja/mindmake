-- Replay of migration 20261222100000_kits_settled_bank_payment.sql on a
-- scratch database. Synthetic rows only.
--
--   psql -v ON_ERROR_STOP=1 -d <scratch> -c "create role anon; create role authenticated; create role service_role bypassrls;"
--   psql -v ON_ERROR_STOP=1 -d <scratch> -c "create schema storage; create table storage.buckets (id text primary key, name text, public boolean);"
--   psql -v ON_ERROR_STOP=1 -d <scratch> -f supabase/migrations/20261116110417_kits_commerce.sql
--   psql -v ON_ERROR_STOP=1 -d <scratch> -f supabase/migrations/20261222100000_kits_settled_bank_payment.sql
--   psql -v ON_ERROR_STOP=1 -d <scratch> -f supabase/tests/kits_settled_payment.sql
begin;

do $$
declare
  v_purchase jsonb := jsonb_build_object(
    'session_id', 'cs_synthetic_bank', 'payment_intent', 'pi_synthetic_bank', 'kit_slug', 'lowest-price',
    'email', 'buyer@example.invalid', 'file_path', 'lowest-price/v1.mcpb');
  v_id uuid;
  v_again uuid;
begin
  -- A settled bank payment makes a paid purchase, ready to deliver.
  v_id := public.kits_record_event('evt_settled', 'checkout.session.async_payment_succeeded', v_purchase, null);
  if v_id is null then raise exception 'a settled bank payment made no purchase'; end if;
  if (select status from public.kit_purchases where id = v_id) <> 'paid' then raise exception 'the purchase is not paid'; end if;

  -- Stripe's retry of the same event finds the same purchase.
  v_again := public.kits_record_event('evt_settled', 'checkout.session.async_payment_succeeded', v_purchase, null);
  if v_again is distinct from v_id then raise exception 'a retried event did not find its purchase'; end if;
  if (select count(*) from public.kit_purchases) <> 1 then raise exception 'a retry made a second purchase'; end if;

  -- A refund still reaches it, and a refund that lands first still wins.
  perform public.kits_record_event('evt_refund', 'charge.refunded', null, 'pi_synthetic_bank');
  if (select status from public.kit_purchases where id = v_id) <> 'refunded' then raise exception 'the refund missed'; end if;
  perform public.kits_record_event('evt_refund_first', 'charge.refunded', null, 'pi_refund_first');
  v_id := public.kits_record_event('evt_settled_after', 'checkout.session.async_payment_succeeded',
    v_purchase || '{"session_id":"cs_refund_first","payment_intent":"pi_refund_first"}'::jsonb, null);
  if (select status from public.kit_purchases where id = v_id) <> 'refunded' then raise exception 'an earlier refund was forgotten'; end if;

  -- A card purchase is as it was.
  v_id := public.kits_record_event('evt_card', 'checkout.session.completed',
    v_purchase || '{"session_id":"cs_card","payment_intent":"pi_card"}'::jsonb, null);
  if (select status from public.kit_purchases where id = v_id) <> 'paid' then raise exception 'a card purchase broke'; end if;

  -- Anything else is still refused.
  begin
    perform public.kits_record_event('evt_other', 'checkout.session.expired', v_purchase, null);
    raise exception 'an unknown event was recorded';
  exception when others then
    if sqlerrm <> 'Unsupported kit event' then raise; end if;
  end;

  if has_function_privilege('anon', 'public.kits_record_event(text,text,jsonb,text)', 'execute')
    or not has_function_privilege('service_role', 'public.kits_record_event(text,text,jsonb,text)', 'execute')
  then raise exception 'the grants changed'; end if;
end $$;

rollback;
