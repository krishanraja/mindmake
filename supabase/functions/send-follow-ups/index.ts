/**
 * send-follow-ups
 *
 * The second and last email a lead ever receives. Runs daily from pg_cron and
 * sends anything whose fourteen days are up.
 *
 * The two-email cap is a promise on the public pages, so the mechanics keep it
 * honest: one queue row per address per journey, a deterministic idempotency
 * key so a retry cannot duplicate, sent_at written only when the provider
 * accepted, and the row purged a week later.
 *
 * Deploy with verify_jwt false and guard on the cron header, which is how the
 * project's other scheduled functions are called.
 *
 * Due rows come from mindmake_follow_ups_due (migration 20261209120000), which
 * joins each row to its brief for the company and the pressure. Before that
 * migration is applied the RPC is missing, and the plain queue read stands in:
 * every row then gets the generic version.
 *
 * First, and apart from the visitor's emails, it tries again any operator
 * notice for a confirmed brief that was refused (migration 20261222110000).
 */

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { sendResendEmail } from "../_shared/http/resend.ts";
import { readLineFor, readLineOpen, readPublication } from "../_shared/publication.ts";
import { resendOperatorNotices } from "../submit-mindmake-brief/stored.ts";
import { followUpFor, parseDueRows, type DueRow } from "./core.ts";

const BATCH = 50;
const MAX_ATTEMPTS = 3;

/* The words live with the brief's own email builder
   (../submit-mindmake-brief/core.ts, renderFollowUpEmail): the company and
   the pressure when the row still points at a brief, an honest generic
   version when it does not, and the Read line only while Brain Food is
   sending (M7). */

Deno.serve(async (request) => {
  const expected = Deno.env.get("MINDMAKE_CRON_SECRET")?.trim();
  const presented = request.headers.get("x-mindmake-cron-secret")?.trim();
  if (!expected || presented !== expected) {
    return new Response(JSON.stringify({ error: "forbidden" }), {
      status: 403,
      headers: { "Content-Type": "application/json" },
    });
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  const from = Deno.env.get("MINDMAKE_BRIEF_FROM");
  const operatorEmail = Deno.env.get("MINDMAKE_OPERATOR_EMAIL");
  if (!supabaseUrl || !serviceRoleKey || !from || !operatorEmail) {
    return new Response(JSON.stringify({ error: "service_unavailable" }), {
      status: 503,
      headers: { "Content-Type": "application/json" },
    });
  }

  const supabase = createClient(supabaseUrl, serviceRoleKey, { auth: { persistSession: false } });

  /* A lead nobody was told about comes before a follow-up, and never stops one. */
  const operatorNotices = await resendOperatorNotices(supabase, {
    from,
    operatorEmail,
    rateLimitSalt: Deno.env.get("MINDMAKE_RATE_LIMIT_SALT")?.trim(),
  }).catch((error) => {
    console.error("[send-follow-ups] operator notices", (error as Error).message);
    return null;
  });

  let rows: DueRow[] | null = null;
  const due = await supabase.rpc("mindmake_follow_ups_due", { p_limit: BATCH, p_max_attempts: MAX_ATTEMPTS });
  if (!due.error) rows = parseDueRows(due.data);
  if (rows === null) {
    if (due.error) console.error("[send-follow-ups] due rpc", due.error.message);
    const { data, error } = await supabase
      .from("follow_up_queue")
      .select("id, email, attempts")
      .is("sent_at", null)
      .lte("send_after", new Date().toISOString())
      .lt("attempts", MAX_ATTEMPTS)
      .order("send_after", { ascending: true })
      .limit(BATCH);

    if (error) {
      console.error("[send-follow-ups] read queue", error.message);
      return new Response(JSON.stringify({ error: "queue_unavailable" }), {
        status: 503,
        headers: { "Content-Type": "application/json" },
      });
    }
    rows = parseDueRows(data ?? []) ?? [];
  }

  /* One read of publication.json per run: the Read line shows only while
     Brain Food is sending, and a failed read leaves it out. */
  const readLine = rows.length
    ? readLineFor("day14", readLineOpen(await readPublication(), Date.now()))
    : null;

  let sent = 0;
  let failed = 0;
  let personal = 0;

  for (const row of rows) {
    const email = followUpFor(row, readLine);
    const result = await sendResendEmail(
      {
        from,
        to: [row.email],
        reply_to: operatorEmail,
        subject: email.subject,
        html: email.html,
        text: email.text,
      },
      // Keyed on the row, so a retried run can never send twice.
      { label: "mindmake-follow-up", idempotencyKey: email.idempotencyKey },
    );

    if (result.ok) {
      sent += 1;
      if (email.personal) personal += 1;
      await supabase
        .from("follow_up_queue")
        .update({ sent_at: new Date().toISOString(), attempts: row.attempts + 1 })
        .eq("id", row.id);
    } else {
      failed += 1;
      // Counted, so a permanently bad address stops after three tries rather
      // than becoming a recurring send.
      await supabase
        .from("follow_up_queue")
        .update({ attempts: row.attempts + 1 })
        .eq("id", row.id);
    }
  }

  const { error: purgeError } = await supabase.rpc("mindmake_purge_follow_ups");
  if (purgeError) console.error("[send-follow-ups] purge", purgeError.message);

  return new Response(JSON.stringify({ due: rows.length, sent, failed, personal, read_line: Boolean(readLine), operator_notices: operatorNotices }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
});
