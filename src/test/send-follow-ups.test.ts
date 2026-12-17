import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import {
  FOLLOW_UP_ASK,
  FOLLOW_UP_GENERIC_SUBJECT,
  FOLLOW_UP_LAST,
  PRESSURE_DEFINITIONS,
  createStoredBrief,
  pressureLabelOf,
  renderFollowUpEmail,
  renderVisitorEmail,
  type MindmakeBriefRequestActionV2,
} from "../../supabase/functions/submit-mindmake-brief/core";
import { followUpFor, parseDueRows } from "../../supabase/functions/send-follow-ups/core";
import { readLineFor } from "../../supabase/functions/_shared/publication";
import { REPLY_PROMISE, RULINGS } from "@/lib/offer";

/**
 * M7: the day-14 email tells the truth. It names the company and the chosen
 * pressure when the queue row still points at its brief, asks for the one
 * call the leader is weighing, promises no price, scope or offer, and stays
 * the last email. Synthetic data only.
 */

const read = (relative: string) => readFileSync(resolve(process.cwd(), relative), "utf8");
const OPEN = readLineFor("day14", true);

describe("the day-14 email", () => {
  it("names the company and the pressure the leader chose", () => {
    const email = renderFollowUpEmail({ companyName: "Example Studio", pressureId: "real-problem-still-unclear", readLine: null });
    expect(email.personal).toBe(true);
    expect(email.subject).toBe("Example Studio: your read, two weeks on");
    expect(email.text).toContain("Two weeks ago you asked us to read Example Studio.");
    expect(email.text).toContain("The pressure you chose was: The real problem is still unclear.");
    expect(email.html).toContain("Example Studio");
  });

  it("asks for the call they are weighing and stays the last email", () => {
    for (const email of [
      renderFollowUpEmail({ companyName: "Example Studio", pressureId: "real-problem-still-unclear", readLine: null }),
      renderFollowUpEmail({ companyName: null, pressureId: null, readLine: null }),
    ]) {
      expect(FOLLOW_UP_ASK.startsWith("Reply with the call you are weighing.")).toBe(true);
      expect(email.text).toContain(FOLLOW_UP_ASK);
      expect(email.html).toContain(FOLLOW_UP_ASK.replace(/'/g, "&#039;"));
      expect(email.text).toContain(FOLLOW_UP_LAST);
      expect(email.text.trim().endsWith("Mindmake")).toBe(true);
    }
  });

  it("promises no reply until Krish rules on the reply promise", () => {
    for (const email of [
      renderFollowUpEmail({ companyName: "Example Studio", pressureId: "real-problem-still-unclear", readLine: OPEN }),
      renderFollowUpEmail({ companyName: null, pressureId: null, readLine: OPEN }),
    ]) {
      const all = `${email.subject}\n${email.text}\n${email.html}`;
      if (RULINGS.replyPromise === null) {
        expect(REPLY_PROMISE).toBeNull();
        expect(all).not.toMatch(/we will (answer|reply|respond|get back)|we'll (answer|reply|respond|get back)|within \d/i);
      } else {
        /* Once ruled, the promise is the ruled words, from offer.ts. */
        expect(email.text).toContain(REPLY_PROMISE);
        expect(email.html).toContain(REPLY_PROMISE.replace(/'/g, "&#039;"));
      }
    }
  });

  it("promises no price, scope or offer", () => {
    for (const email of [
      renderFollowUpEmail({ companyName: "Example Studio", pressureId: "real-problem-still-unclear", readLine: OPEN }),
      renderFollowUpEmail({ companyName: null, pressureId: null, readLine: OPEN }),
    ]) {
      const all = `${email.subject}\n${email.text}\n${email.html}`;
      expect(all).not.toMatch(/fixed price|agreed up front|scope that grows|better version of our offer|fresh numbers/i);
      expect(all).not.toMatch(/\bprice\b|\bfee\b|\$|£/i);
      expect(all).not.toContain(String.fromCharCode(0x2014));
    }
  });

  it("says only what is true of every lead when there is no brief", () => {
    const generic = renderFollowUpEmail({ companyName: null, pressureId: null, readLine: null });
    expect(generic.personal).toBe(false);
    expect(generic.subject).toBe(FOLLOW_UP_GENERIC_SUBJECT);
    expect(generic.text).toContain("Two weeks ago you asked us for a read, and we sent you what we found.");
    // A company without a pressure the server owns is not enough to personalise.
    const half = renderFollowUpEmail({ companyName: "Example Studio", pressureId: "made-up-pressure", readLine: null });
    expect(half.personal).toBe(false);
    expect(half.text).not.toContain("Example Studio");
    expect(pressureLabelOf("constructor")).toBeNull();
    expect(pressureLabelOf("real-problem-still-unclear")).toBe(PRESSURE_DEFINITIONS["real-problem-still-unclear"].label);
  });

  it("escapes what the company research found", () => {
    const email = renderFollowUpEmail({ companyName: "Evil <script>x</script>\nLtd", pressureId: "real-problem-still-unclear", readLine: null });
    expect(email.html).not.toContain("<script>x</script>");
    expect(email.html).toContain("&lt;script&gt;");
    expect(email.subject).not.toMatch(/[\r\n]/);
  });

  it("carries the Read line only when it is given", () => {
    const without = renderFollowUpEmail({ companyName: null, pressureId: null, readLine: null });
    expect(without.text).not.toContain("Brain Food");
    expect(without.html).not.toContain("makeyourmindup.ai");
    const withLine = renderFollowUpEmail({ companyName: null, pressureId: null, readLine: OPEN });
    expect(withLine.text).toContain("Make Your Mind Up: Brain Food, free");
    expect(withLine.text).toContain("https://makeyourmindup.ai/?subscribe&from=mm&src=day14");
    expect(withLine.html).toContain('href="https://makeyourmindup.ai/?subscribe&amp;from=mm&amp;src=day14"');
  });
});

describe("the sender", () => {
  it("reads due rows with or without their brief", () => {
    expect(parseDueRows([
      { id: "a", email: "lead@example.com", attempts: 0, company_name: "Example Studio", pressure_id: "real-problem-still-unclear" },
      { id: "b", email: "reader@example.net", attempts: 1 },
    ])).toEqual([
      { id: "a", email: "lead@example.com", attempts: 0, company_name: "Example Studio", pressure_id: "real-problem-still-unclear" },
      { id: "b", email: "reader@example.net", attempts: 1, company_name: null, pressure_id: null },
    ]);
    expect(parseDueRows(null)).toBeNull();
    expect(parseDueRows([{ id: 1 }])).toBeNull();
  });

  it("keys each email on its row, so a retry cannot send a second", () => {
    const row = { id: "5d1c9a7e-2b4f-4e6a-8c3d-9e0f1a2b3c4d", email: "lead@example.com", attempts: 0 };
    expect(followUpFor(row, null).idempotencyKey).toBe(`mindmake-follow-up/${row.id}`);
    expect(followUpFor(row, null).idempotencyKey).toBe(followUpFor(row, OPEN).idempotencyKey);
  });

  it("sends one email per due row, reads the brief through the RPC and falls back to the queue", () => {
    const index = read("supabase/functions/send-follow-ups/index.ts");
    expect(index.match(/sendResendEmail\(/g)).toHaveLength(1);
    expect(index).toContain('supabase.rpc("mindmake_follow_ups_due"');
    expect(index).toContain('.from("follow_up_queue")');
    expect(index).toContain('readLineFor("day14"');
    expect(index).not.toMatch(/fixed price|better version of our offer/);
  });

  it("queues a brief's follow-up with its brief, and still queues it before the migration", () => {
    const submit = read("supabase/functions/submit-mindmake-brief/index.ts");
    expect(submit).toContain("brief_request_id: briefId");
    expect(submit).toContain("queueFollowUp(admin, finished.email, finished.id)");
    expect(submit).toMatch(/\/brief_request_id\/\.test\(error\.message\)/);
  });

  it("adds the brief pointer and a service-role read, replayed on a real database", () => {
    const migration = read("supabase/migrations/20261209120000_follow_up_brief_ref.sql");
    expect(migration).toContain("add column if not exists brief_request_id uuid");
    expect(migration).toContain("on delete set null");
    expect(migration).toContain("pg_catalog.lower(r.email) = pg_catalog.lower(q.email)");
    expect(migration).toMatch(/grant execute on function public\.mindmake_follow_ups_due\(integer, integer\) to service_role/);
    expect(migration).not.toMatch(/grant execute[^;]*to (anon|authenticated)/);
    const replay = read("supabase/tests/follow_up_brief_ref.sql");
    expect(replay).toContain("another lead''s company was named");
    expect(replay).toContain("the pointer outlived its brief");
  });
});

describe("the brief email", () => {
  const request = {
    version: 2,
    action: "request",
    requestId: "f7f8ce98-76a3-49a4-bf73-f96735d60589",
    company: { domain: "example.com" },
    contact: { email: "leader@example.com" },
    choices: { pressureId: "real-problem-still-unclear", returnedTimeId: "grow-this-business", entryRoute: "home" },
    consent: { publicationRequested: false, wordingVersion: "mindmake-publication-consent-v1" },
  } as unknown as MindmakeBriefRequestActionV2;
  const brief = createStoredBrief(request, { name: "Example Studio", read: "A synthetic read.", evidence: [], readSource: "fallback" });

  it("carries the Read line only while Brain Food is sending", () => {
    const closed = renderVisitorEmail(brief);
    expect(closed.text).not.toContain("Brain Food");
    const open = renderVisitorEmail(brief, readLineFor("brief-email", true));
    expect(open.text).toContain("Make Your Mind Up: Brain Food, free");
    expect(open.text).toContain("https://makeyourmindup.ai/?subscribe&from=mm&src=brief-email");
    expect(open.html).toContain('href="https://makeyourmindup.ai/?subscribe&amp;from=mm&amp;src=brief-email"');
    // The rest of the brief is unchanged.
    expect(open.subject).toBe(closed.subject);
    expect(open.attachmentHtml).toBe(closed.attachmentHtml);
  });
});
