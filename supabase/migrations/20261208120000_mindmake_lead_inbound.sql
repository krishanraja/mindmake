-- M4 (plan approved by Krish, 8 December 2026): every confirmed brief becomes
-- a Pipeline row and one item on his list in Control Center, and "paid" is
-- read from Stripe by a ref.
--
-- Three parts, all on the existing private table and its one RPC:
--
-- 1. Who the brief is for and the door it came through. The brief has asked
--    for a first name, a last name and the part of the business since August,
--    and /privacy section 2 says it stores them, but they never reached the
--    server. Now they do, beside the door (from_source: ask, ctrl or mm; null
--    means the brief itself) and one opaque ref the door carried (from_ref:
--    the ask_ref of Krish's personal ask, or the decision ref from CTRL),
--    and the surface of that door (from_surface: the src= slug, such as
--    audit for the free judgement audit; M6, added 9 December 2026 before
--    this file was applied anywhere).
--    The CHECK constraints hold the same allowlists as submit-mindmake-brief's
--    parser. Existing rows predate all six and stay null, never a guess.
--
-- 2. talk_ref: the ref a payment link carries in its metadata, so Control
--    Center can read "paid" from revenue_events. It is tr_ followed by the
--    first 20 hex characters of sha256('talk:' || request_id), the same rule
--    as talkRefOf in core.ts, so it names nobody. Existing rows are filled by
--    that rule here.
--
-- 3. mindmake_lead_inbound(since): the service-role-only read Control Center's
--    api/_mindmakeInbound.ts makes inside its done-check sweep, the way
--    20261116090000_brief_takers_read.sql serves brief takers. Confirmed
--    briefs only. It returns the leader's name, part of the business,
--    company, the pressure they chose, the door, its surface and refs, and
--    the work email, which Control Center keeps only to see when Krish has
--    replied. /privacy sections 3 and 7 say so in the same change.
--
-- The RPC is redefined only to insert the seven new values; every other line
-- is byte-for-byte the definition of 20261028120000. Retention is unchanged:
-- the columns live and are deleted with their row.
--
-- Not applied by the session that wrote it. Applying it is Krish's yes.

alter table private.mindmake_brief_requests
  add column if not exists first_name text,
  add column if not exists last_name text,
  add column if not exists division text,
  add column if not exists from_source text,
  add column if not exists from_ref text,
  add column if not exists from_surface text,
  add column if not exists talk_ref text;

alter table private.mindmake_brief_requests
  drop constraint if exists mindmake_brief_requests_leader_name_check,
  drop constraint if exists mindmake_brief_requests_division_check,
  drop constraint if exists mindmake_brief_requests_from_source_check,
  drop constraint if exists mindmake_brief_requests_from_ref_check,
  drop constraint if exists mindmake_brief_requests_from_surface_check,
  drop constraint if exists mindmake_brief_requests_talk_ref_check;

alter table private.mindmake_brief_requests
  add constraint mindmake_brief_requests_leader_name_check
    check (
      (first_name is null or char_length(first_name) between 1 and 80)
      and (last_name is null or char_length(last_name) between 1 and 80)
    ),
  add constraint mindmake_brief_requests_division_check
    check (division is null or division in (
      'leadership', 'sales', 'marketing', 'product',
      'engineering', 'operations', 'finance', 'people'
    )),
  add constraint mindmake_brief_requests_from_source_check
    check (from_source is null or from_source in ('ask', 'ctrl', 'mm')),
  add constraint mindmake_brief_requests_from_ref_check
    check (
      from_ref is null
      or (from_source is not null and from_ref ~ '^[A-Za-z0-9_-]{4,64}$')
    ),
  add constraint mindmake_brief_requests_from_surface_check
    check (
      from_surface is null
      or (from_source is not null and from_surface ~ '^[a-z][a-z0-9-]{1,31}$')
    ),
  add constraint mindmake_brief_requests_talk_ref_check
    check (talk_ref is null or talk_ref ~ '^tr_[0-9a-f]{20}$');

comment on column private.mindmake_brief_requests.first_name is
  'Given name, as typed on the brief. Null on rows made before 20261208120000.';
comment on column private.mindmake_brief_requests.last_name is
  'Family name, as typed on the brief.';
comment on column private.mindmake_brief_requests.division is
  'Allowlisted part of the business the leader works in.';
comment on column private.mindmake_brief_requests.from_source is
  'The door the visit came through: ask, ctrl or mm. Null means the brief itself.';
comment on column private.mindmake_brief_requests.from_ref is
  'The one opaque ref that door carried (an ask_ref or a decision ref). Never a name or address.';
comment on column private.mindmake_brief_requests.from_surface is
  'The surface of that door (src=), a short lowercase slug such as audit. Never free text.';
comment on column private.mindmake_brief_requests.talk_ref is
  'tr_ plus 20 hex of sha256(''talk:'' || request_id): the payment-link metadata that marks this brief paid.';

-- The talk ref rule, once, for the RPC, the backfill and the read below.
create or replace function private.mindmake_talk_ref(p_request_id text)
returns text
language sql
immutable
strict
set search_path = ''
as $$
  select 'tr_' || pg_catalog.left(
    pg_catalog.encode(pg_catalog.sha256(pg_catalog.convert_to('talk:' || p_request_id, 'UTF8')), 'hex'),
    20
  );
$$;

revoke all on function private.mindmake_talk_ref(text) from public, anon, authenticated;
grant execute on function private.mindmake_talk_ref(text) to service_role;

update private.mindmake_brief_requests
set talk_ref = private.mindmake_talk_ref(request_id)
where talk_ref is null;

create unique index if not exists mindmake_brief_requests_talk_ref_idx
  on private.mindmake_brief_requests (talk_ref)
  where talk_ref is not null;
create index if not exists mindmake_brief_requests_verified_idx
  on private.mindmake_brief_requests (verified_at)
  where verified_at is not null;

create or replace function private.mindmake_brief_rpc(
  p_operation text,
  p_payload jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_now timestamptz := pg_catalog.clock_timestamp();
  v_row private.mindmake_brief_requests%rowtype;
  v_token uuid;
  v_kind text;
  v_state text;
  v_attempts integer;
  v_attempted_at timestamptz;
  v_current_token uuid;
  v_ok boolean;
  v_stale_seconds integer;
  v_existing_outcome text := 'existing';
begin
  if p_payload is null or pg_catalog.jsonb_typeof(p_payload) <> 'object' then
    raise exception 'RPC payload must be an object' using errcode = '22023';
  end if;

  if p_operation = 'begin' then
    if (p_payload ->> 'request_payload_sha256') !~ '^[0-9a-f]{64}$'
      or (p_payload ->> 'verification_code_hash') !~ '^[0-9a-f]{64}$'
      or (p_payload ->> 'rate_limit_ip_hash') !~ '^[0-9a-f]{64}$'
      or (p_payload ->> 'rate_limit_email_hash') !~ '^[0-9a-f]{64}$'
      or (
        p_payload ->> 'user_agent_hash' is not null
        and (p_payload ->> 'user_agent_hash') !~ '^[0-9a-f]{64}$'
      )
    then
      raise exception 'Invalid hashed identifier' using errcode = '22023';
    end if;

    perform pg_catalog.pg_advisory_xact_lock(
      pg_catalog.hashtextextended('mindmake:request:' || (p_payload ->> 'request_id'), 0)
    );
    select * into v_row
    from private.mindmake_brief_requests as request
    where request.request_id = p_payload ->> 'request_id'
    for update;

    if found then
      if v_row.request_payload_sha256 <> p_payload ->> 'request_payload_sha256' then
        return pg_catalog.jsonb_build_object('outcome', 'conflict');
      end if;
      if v_row.verified_at is not null then
        return pg_catalog.jsonb_build_object(
          'outcome', 'already_confirmed',
          'row', pg_catalog.to_jsonb(v_row)
        );
      end if;

      if v_row.verification_expires_at <= v_now then
        if not private.mindmake_consume_brief_rate(
          p_payload ->> 'rate_limit_ip_hash',
          p_payload ->> 'rate_limit_email_hash',
          v_now
        ) then
          return pg_catalog.jsonb_build_object('outcome', 'rate_limited');
        end if;

        update private.mindmake_brief_requests
        set verification_nonce = (p_payload ->> 'verification_nonce')::uuid,
            verification_code_hash = p_payload ->> 'verification_code_hash',
            verification_expires_at = v_now + interval '10 minutes',
            verification_failed_attempts = 0,
            verification_delivery = 'pending',
            verification_delivery_id = null,
            verification_attempts = 0,
            verification_attempted_at = null,
            verification_claim_token = null,
            rate_limit_ip_hash = p_payload ->> 'rate_limit_ip_hash',
            rate_limit_email_hash = p_payload ->> 'rate_limit_email_hash',
            user_agent_hash = p_payload ->> 'user_agent_hash',
            updated_at = v_now
        where id = v_row.id
        returning * into v_row;
        v_existing_outcome := 'renewed';
      end if;

      if v_row.assembly_state = 'ready' and v_row.company_research is not null then
        return pg_catalog.jsonb_build_object(
          'outcome', v_existing_outcome,
          'row', pg_catalog.to_jsonb(v_row)
        );
      end if;

      v_stale_seconds := greatest(
        30,
        least(600, coalesce((p_payload ->> 'stale_seconds')::integer, 120))
      );
      if v_row.assembly_state = 'sending'
        and v_row.assembly_attempted_at > v_now - pg_catalog.make_interval(secs => v_stale_seconds)
      then
        return pg_catalog.jsonb_build_object(
          'outcome', 'processing',
          'row', pg_catalog.to_jsonb(v_row)
        );
      end if;
      if v_row.assembly_attempts >= 3 then
        return pg_catalog.jsonb_build_object(
          'outcome', 'assembly_failed',
          'row', pg_catalog.to_jsonb(v_row)
        );
      end if;

      v_token := pg_catalog.gen_random_uuid();
      update private.mindmake_brief_requests
      set assembly_state = 'sending',
          assembly_attempts = assembly_attempts + 1,
          assembly_attempted_at = v_now,
          assembly_claim_token = v_token,
          updated_at = v_now
      where id = v_row.id
      returning * into v_row;
      return pg_catalog.jsonb_build_object(
        'outcome', 'assemble',
        'claim_token', v_token,
        'row', pg_catalog.to_jsonb(v_row)
      );
    end if;

    if not private.mindmake_consume_brief_rate(
      p_payload ->> 'rate_limit_ip_hash',
      p_payload ->> 'rate_limit_email_hash',
      v_now
    ) then
      return pg_catalog.jsonb_build_object('outcome', 'rate_limited');
    end if;

    v_token := pg_catalog.gen_random_uuid();
    insert into private.mindmake_brief_requests (
      version,
      request_id,
      request_payload_sha256,
      email,
      company_domain,
      pressure_id,
      returned_time_id,
      entry_route,
      utm_source,
      utm_medium,
      first_name,
      last_name,
      division,
      from_source,
      from_ref,
      from_surface,
      talk_ref,
      publication_requested,
      consent_wording_version,
      consent_recorded_at,
      assembly_state,
      assembly_attempts,
      assembly_attempted_at,
      assembly_claim_token,
      rate_limit_ip_hash,
      rate_limit_email_hash,
      user_agent_hash,
      verification_nonce,
      verification_code_hash,
      verification_expires_at
    ) values (
      2,
      p_payload ->> 'request_id',
      p_payload ->> 'request_payload_sha256',
      p_payload ->> 'email',
      p_payload ->> 'company_domain',
      p_payload ->> 'pressure_id',
      p_payload ->> 'returned_time_id',
      p_payload ->> 'entry_route',
      p_payload ->> 'utm_source',
      p_payload ->> 'utm_medium',
      nullif(pg_catalog.btrim(p_payload ->> 'first_name'), ''),
      nullif(pg_catalog.btrim(p_payload ->> 'last_name'), ''),
      p_payload ->> 'division',
      p_payload ->> 'from_source',
      p_payload ->> 'from_ref',
      p_payload ->> 'from_surface',
      coalesce(
        p_payload ->> 'talk_ref',
        private.mindmake_talk_ref(p_payload ->> 'request_id')
      ),
      (p_payload ->> 'publication_requested')::boolean,
      p_payload ->> 'consent_wording_version',
      v_now,
      'sending',
      1,
      v_now,
      v_token,
      p_payload ->> 'rate_limit_ip_hash',
      p_payload ->> 'rate_limit_email_hash',
      p_payload ->> 'user_agent_hash',
      (p_payload ->> 'verification_nonce')::uuid,
      p_payload ->> 'verification_code_hash',
      v_now + interval '10 minutes'
    )
    returning * into v_row;
    return pg_catalog.jsonb_build_object(
      'outcome', 'assemble',
      'claim_token', v_token,
      'row', pg_catalog.to_jsonb(v_row)
    );

  elsif p_operation = 'finish_assembly' then
    select * into v_row
    from private.mindmake_brief_requests as request
    where request.id = (p_payload ->> 'row_id')::uuid
    for update;
    if not found then return pg_catalog.jsonb_build_object('outcome', 'not_found'); end if;

    v_token := (p_payload ->> 'claim_token')::uuid;
    if v_row.assembly_state <> 'sending' or v_row.assembly_claim_token is distinct from v_token then
      return pg_catalog.jsonb_build_object(
        'outcome', 'stale_claim',
        'row', pg_catalog.to_jsonb(v_row)
      );
    end if;
    v_ok := (p_payload ->> 'ok')::boolean;
    if v_ok then
      if pg_catalog.jsonb_typeof(p_payload -> 'company_research') <> 'object' then
        raise exception 'Company research must be an object' using errcode = '22023';
      end if;
      update private.mindmake_brief_requests
      set company_research = p_payload -> 'company_research',
          assembly_state = 'ready',
          assembly_claim_token = null,
          updated_at = v_now
      where id = v_row.id
      returning * into v_row;
    else
      update private.mindmake_brief_requests
      set assembly_state = 'failed',
          assembly_claim_token = null,
          updated_at = v_now
      where id = v_row.id
      returning * into v_row;
    end if;
    return pg_catalog.jsonb_build_object('outcome', 'finished', 'row', pg_catalog.to_jsonb(v_row));

  elsif p_operation = 'confirm' then
    perform pg_catalog.pg_advisory_xact_lock(
      pg_catalog.hashtextextended('mindmake:request:' || (p_payload ->> 'request_id'), 0)
    );
    select * into v_row
    from private.mindmake_brief_requests as request
    where request.request_id = p_payload ->> 'request_id'
      and request.email = p_payload ->> 'email'
    for update;
    if not found then return pg_catalog.jsonb_build_object('outcome', 'invalid'); end if;

    if v_row.verified_at is null and v_row.verification_failed_attempts >= 5 then
      return pg_catalog.jsonb_build_object('outcome', 'locked');
    end if;
    if v_row.verification_code_hash <> p_payload ->> 'verification_code_hash' then
      if v_row.verified_at is null then
        update private.mindmake_brief_requests
        set verification_failed_attempts = least(5, verification_failed_attempts + 1),
            updated_at = v_now
        where id = v_row.id
        returning * into v_row;
      end if;
      return pg_catalog.jsonb_build_object('outcome', 'invalid');
    end if;
    if v_row.verified_at is not null then
      return pg_catalog.jsonb_build_object(
        'outcome', 'already_confirmed',
        'row', pg_catalog.to_jsonb(v_row)
      );
    end if;
    if v_row.verification_expires_at <= v_now then
      return pg_catalog.jsonb_build_object('outcome', 'expired');
    end if;
    if v_row.assembly_state <> 'ready' or v_row.company_research is null then
      return pg_catalog.jsonb_build_object('outcome', 'not_ready');
    end if;

    update private.mindmake_brief_requests
    set verified_at = v_now,
        updated_at = v_now
    where id = v_row.id
    returning * into v_row;
    return pg_catalog.jsonb_build_object('outcome', 'verified', 'row', pg_catalog.to_jsonb(v_row));

  elsif p_operation = 'claim_delivery' then
    select * into v_row
    from private.mindmake_brief_requests as request
    where request.id = (p_payload ->> 'row_id')::uuid
    for update;
    if not found then return pg_catalog.jsonb_build_object('outcome', 'not_found'); end if;

    v_kind := p_payload ->> 'delivery_kind';
    v_stale_seconds := greatest(
      30,
      least(600, coalesce((p_payload ->> 'stale_seconds')::integer, 120))
    );
    if v_kind = 'verification' then
      if v_row.verified_at is not null then
        return pg_catalog.jsonb_build_object('outcome', 'not_claimed', 'row', pg_catalog.to_jsonb(v_row));
      end if;
      if v_row.verification_expires_at <= v_now then
        return pg_catalog.jsonb_build_object('outcome', 'expired', 'row', pg_catalog.to_jsonb(v_row));
      end if;
      v_state := v_row.verification_delivery;
      v_attempts := v_row.verification_attempts;
      v_attempted_at := v_row.verification_attempted_at;
      v_current_token := v_row.verification_claim_token;
    elsif v_kind = 'visitor' then
      if v_row.verified_at is null or v_row.assembly_state <> 'ready' then
        return pg_catalog.jsonb_build_object('outcome', 'not_verified', 'row', pg_catalog.to_jsonb(v_row));
      end if;
      v_state := v_row.visitor_delivery;
      v_attempts := v_row.visitor_attempts;
      v_attempted_at := v_row.visitor_attempted_at;
      v_current_token := v_row.visitor_claim_token;
    elsif v_kind = 'operator' then
      if v_row.verified_at is null or v_row.assembly_state <> 'ready' then
        return pg_catalog.jsonb_build_object('outcome', 'not_verified', 'row', pg_catalog.to_jsonb(v_row));
      end if;
      v_state := v_row.operator_delivery;
      v_attempts := v_row.operator_attempts;
      v_attempted_at := v_row.operator_attempted_at;
      v_current_token := v_row.operator_claim_token;
    else
      raise exception 'Unsupported delivery kind' using errcode = '22023';
    end if;

    if v_state = 'queued' then
      return pg_catalog.jsonb_build_object('outcome', 'not_claimed', 'row', pg_catalog.to_jsonb(v_row));
    end if;
    if v_attempts >= 3 then
      return pg_catalog.jsonb_build_object('outcome', 'exhausted', 'row', pg_catalog.to_jsonb(v_row));
    end if;
    if v_state = 'sending'
      and v_attempted_at > v_now - pg_catalog.make_interval(secs => v_stale_seconds)
    then
      return pg_catalog.jsonb_build_object('outcome', 'not_claimed', 'row', pg_catalog.to_jsonb(v_row));
    end if;

    v_token := pg_catalog.gen_random_uuid();
    if v_kind = 'verification' then
      update private.mindmake_brief_requests
      set verification_delivery = 'sending',
          verification_attempts = verification_attempts + 1,
          verification_attempted_at = v_now,
          verification_claim_token = v_token,
          updated_at = v_now
      where id = v_row.id returning * into v_row;
    elsif v_kind = 'visitor' then
      update private.mindmake_brief_requests
      set visitor_delivery = 'sending',
          visitor_attempts = visitor_attempts + 1,
          visitor_attempted_at = v_now,
          visitor_claim_token = v_token,
          updated_at = v_now
      where id = v_row.id returning * into v_row;
    else
      update private.mindmake_brief_requests
      set operator_delivery = 'sending',
          operator_attempts = operator_attempts + 1,
          operator_attempted_at = v_now,
          operator_claim_token = v_token,
          updated_at = v_now
      where id = v_row.id returning * into v_row;
    end if;
    return pg_catalog.jsonb_build_object(
      'outcome', 'claimed',
      'claim_token', v_token,
      'row', pg_catalog.to_jsonb(v_row)
    );

  elsif p_operation = 'finish_delivery' then
    select * into v_row
    from private.mindmake_brief_requests as request
    where request.id = (p_payload ->> 'row_id')::uuid
    for update;
    if not found then return pg_catalog.jsonb_build_object('outcome', 'not_found'); end if;

    v_kind := p_payload ->> 'delivery_kind';
    v_token := (p_payload ->> 'claim_token')::uuid;
    v_ok := (p_payload ->> 'ok')::boolean;
    if v_kind = 'verification' then
      v_state := v_row.verification_delivery;
      v_current_token := v_row.verification_claim_token;
    elsif v_kind = 'visitor' then
      v_state := v_row.visitor_delivery;
      v_current_token := v_row.visitor_claim_token;
    elsif v_kind = 'operator' then
      v_state := v_row.operator_delivery;
      v_current_token := v_row.operator_claim_token;
    else
      raise exception 'Unsupported delivery kind' using errcode = '22023';
    end if;

    if v_state <> 'sending' or v_current_token is distinct from v_token then
      return pg_catalog.jsonb_build_object(
        'outcome', 'stale_claim',
        'row', pg_catalog.to_jsonb(v_row)
      );
    end if;

    if v_kind = 'verification' then
      update private.mindmake_brief_requests
      set verification_delivery = case when v_ok then 'queued' else 'failed' end,
          verification_delivery_id = case when v_ok then p_payload ->> 'delivery_id' else null end,
          verification_claim_token = null,
          updated_at = v_now
      where id = v_row.id returning * into v_row;
    elsif v_kind = 'visitor' then
      update private.mindmake_brief_requests
      set visitor_delivery = case when v_ok then 'queued' else 'failed' end,
          visitor_delivery_id = case when v_ok then p_payload ->> 'delivery_id' else null end,
          visitor_claim_token = null,
          updated_at = v_now
      where id = v_row.id returning * into v_row;
    else
      update private.mindmake_brief_requests
      set operator_delivery = case when v_ok then 'queued' else 'failed' end,
          operator_delivery_id = case when v_ok then p_payload ->> 'delivery_id' else null end,
          operator_claim_token = null,
          updated_at = v_now
      where id = v_row.id returning * into v_row;
    end if;
    return pg_catalog.jsonb_build_object('outcome', 'finished', 'row', pg_catalog.to_jsonb(v_row));

  elsif p_operation = 'get' then
    select * into v_row
    from private.mindmake_brief_requests as request
    where request.id = (p_payload ->> 'row_id')::uuid;
    if not found then return pg_catalog.jsonb_build_object('outcome', 'not_found'); end if;
    return pg_catalog.jsonb_build_object('outcome', 'found', 'row', pg_catalog.to_jsonb(v_row));
  end if;

  raise exception 'Unsupported Mindmake brief RPC operation' using errcode = '22023';
end;
$$;

revoke all on function private.mindmake_brief_rpc(text, jsonb)
  from public, anon, authenticated, service_role;
grant execute on function private.mindmake_brief_rpc(text, jsonb) to service_role;

-- The read Control Center makes. Confirmed briefs since p_since, oldest
-- first, at most 500 a call (the sweep reads again from the newest it kept).
-- kind is 'brief' today; a talk request store (M3) joins here as 'request'.
create or replace function private.mindmake_lead_inbound(p_since timestamptz)
returns table (
  kind text,
  talk_ref text,
  from_source text,
  ask_ref text,
  decision_ref text,
  first_name text,
  last_name text,
  division text,
  email text,
  company_domain text,
  company_name text,
  pressure_id text,
  entry_route text,
  confirmed_at timestamptz,
  operator_delivery text,
  from_surface text
)
language sql
stable
security definer
set search_path = ''
as $$
  select
    'brief'::text,
    coalesce(r.talk_ref, private.mindmake_talk_ref(r.request_id)),
    coalesce(r.from_source, 'brief'),
    case when r.from_source = 'ask' then r.from_ref end,
    case when r.from_source = 'ctrl' then r.from_ref end,
    r.first_name,
    r.last_name,
    r.division,
    r.email,
    r.company_domain,
    pg_catalog.left(r.company_research ->> 'name', 160),
    r.pressure_id,
    r.entry_route,
    r.verified_at,
    r.operator_delivery,
    r.from_surface
  from private.mindmake_brief_requests r
  where r.verified_at is not null
    and r.verified_at >= coalesce(p_since, '-infinity'::timestamptz)
  order by r.verified_at, r.request_id
  limit 500;
$$;

revoke all on function private.mindmake_lead_inbound(timestamptz)
  from public, anon, authenticated;
grant execute on function private.mindmake_lead_inbound(timestamptz) to service_role;

-- PostgREST reaches only the public schema: a thin invoker-rights wrapper,
-- executable by the service role alone, as the other private routines are.
create or replace function public.mindmake_lead_inbound(p_since timestamptz)
returns table (
  kind text,
  talk_ref text,
  from_source text,
  ask_ref text,
  decision_ref text,
  first_name text,
  last_name text,
  division text,
  email text,
  company_domain text,
  company_name text,
  pressure_id text,
  entry_route text,
  confirmed_at timestamptz,
  operator_delivery text,
  from_surface text
)
language sql
security invoker
set search_path = ''
as $$
  select * from private.mindmake_lead_inbound(p_since);
$$;

revoke all on function public.mindmake_lead_inbound(timestamptz)
  from public, anon, authenticated;
grant execute on function public.mindmake_lead_inbound(timestamptz) to service_role;
