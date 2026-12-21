-- A brain module paid for by bank transfer.
--
-- A US bank payment completes the checkout unpaid and settles days later, as
-- checkout.session.async_payment_succeeded. kits-webhook forwards that event
-- (_shared/kits/core.ts, RECORDED_EVENTS), but this function knew only
-- checkout.session.completed and charge.refunded and raised 'Unsupported kit
-- event' on it, so the webhook answered 503 on every retry: the buyer was
-- charged, and no purchase, module or operator note was ever made.
--
-- A settled payment is a paid purchase, so it now takes the same branch as a
-- completed one. Nothing else changes: the replay guard, the lock against a
-- racing refund, the grants (kept by create or replace) and the refusal of any
-- event type not named here are as 20261116110417 left them.
--
-- Replayed on a scratch database by supabase/tests/kits_settled_payment.sql.
-- Not applied by the session that wrote it. Applying it is Krish's yes.

create or replace function public.kits_record_event(p_event_id text, p_event_type text, p_purchase jsonb, p_refund_intent text)
returns uuid language plpgsql security invoker set search_path = public as $$
declare v_id uuid; v_intent text; v_inserted text;
begin
  v_intent := coalesce(p_refund_intent, p_purchase->>'payment_intent');
  -- Serialise purchase/refund races, even before a purchase row exists.
  perform pg_advisory_xact_lock(hashtextextended(v_intent, 0));
  insert into kit_stripe_events(event_id, event_type) values (p_event_id, p_event_type)
    on conflict do nothing returning event_id into v_inserted;
  if v_inserted is null then
    select purchase_id into v_id from kit_stripe_events where event_id = p_event_id;
    return v_id;
  end if;
  if p_event_type = 'charge.refunded' then
    insert into kit_refunds(payment_intent) values (p_refund_intent) on conflict do nothing;
    update kit_purchases set status = 'refunded', refunded_at = now()
      where payment_intent = p_refund_intent returning id into v_id;
  elsif p_event_type in ('checkout.session.completed', 'checkout.session.async_payment_succeeded') then
    insert into kit_purchases(session_id, payment_intent, kit_slug, email, file_path, status, refunded_at)
      values (p_purchase->>'session_id', v_intent, p_purchase->>'kit_slug', p_purchase->>'email', p_purchase->>'file_path',
        case when exists(select 1 from kit_refunds where payment_intent = v_intent) then 'refunded' else 'paid' end,
        (select refunded_at from kit_refunds where payment_intent = v_intent))
      on conflict (session_id) do nothing;
    select id into v_id from kit_purchases where session_id = p_purchase->>'session_id';
  else raise exception 'Unsupported kit event';
  end if;
  update kit_stripe_events set purchase_id = v_id where event_id = p_event_id;
  return v_id;
end $$;
