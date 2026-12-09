/**
 * Pure parts of send-follow-ups, tested from the app's suite
 * (src/test/send-follow-ups.test.ts). No Deno or database dependency.
 */

import { renderFollowUpEmail, type ServerEmail } from "../submit-mindmake-brief/core.ts";
import type { ReadLine } from "../_shared/publication.ts";

/** One due row, as mindmake_follow_ups_due returns it (migration
 *  20261209120000), or as the plain queue read returns it before that
 *  migration is applied, when the brief columns are absent. */
export interface DueRow {
  id: string;
  email: string;
  attempts: number;
  company_name?: string | null;
  pressure_id?: string | null;
}

/** The rows the RPC answered, or null when the answer is not a list of rows. */
export function parseDueRows(data: unknown): DueRow[] | null {
  if (!Array.isArray(data)) return null;
  const rows: DueRow[] = [];
  for (const item of data) {
    if (!item || typeof item !== "object") return null;
    const row = item as Record<string, unknown>;
    if (typeof row.id !== "string" || typeof row.email !== "string" || typeof row.attempts !== "number") return null;
    rows.push({
      id: row.id,
      email: row.email,
      attempts: row.attempts,
      company_name: typeof row.company_name === "string" ? row.company_name : null,
      pressure_id: typeof row.pressure_id === "string" ? row.pressure_id : null,
    });
  }
  return rows;
}

/** The one email a due row receives, keyed on the row so a retry cannot send twice. */
export function followUpFor(row: DueRow, readLine: ReadLine | null): ServerEmail & { idempotencyKey: string; personal: boolean } {
  const email = renderFollowUpEmail({
    companyName: row.company_name ?? null,
    pressureId: row.pressure_id ?? null,
    readLine,
  });
  return { ...email, idempotencyKey: `mindmake-follow-up/${row.id}` };
}
