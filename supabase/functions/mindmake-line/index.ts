/**
 * @file index.ts
 * @description mindmake-line: where the sentences a leader keeps on the phone
 *   or on WhatsApp go, and what the one-press page at /line talks to. Every
 *   rule is in core.ts; this file reads the settings and reaches the database.
 *
 *   verify_jwt is off (supabase/config.toml): the page carries a signed private
 *   link from an allowed origin, the ten-minute job the shared cron secret, and
 *   Control Center the service bearer. All of it is checked in core.ts, and all
 *   of it answers 404 until MINDMAKE_LINE_ENABLED is "true".
 *
 * @env MINDMAKE_LINE_ENABLED, MINDMAKE_LINE_AGENT_IDS, ELEVENLABS_API_KEY,
 *   MINDMAKE_CRON_SECRET, MINDMAKE_LINE_TOKEN_SECRET, MINDMAKE_LINE_SERVICE_TOKEN, MINDMAKE_LINE_PHONE,
 *   MINDMAKE_LINE_WHATSAPP, MINDMAKE_RATE_LIMIT_SALT, MINDMAKE_ALLOWED_ORIGINS,
 *   SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY
 */

import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { handleLine, ProviderRefused, type ListedConversation } from "./core.ts";

/* Best-effort limits per warm instance, as brief-deep-read does it. */
const RATE_WINDOW_MS = 10 * 60 * 1000;
const hits = new Map<string, number[]>();
function within(key: string, max: number, now: number): boolean {
  const recent = (hits.get(key) ?? []).filter((time) => now - time < RATE_WINDOW_MS);
  const allowed = recent.length < max;
  if (allowed) recent.push(now);
  hits.set(key, recent);
  return allowed;
}

const env = (name: string) => Deno.env.get(name)?.trim() ?? "";
const list = (name: string) => env(name).split(",").map((item) => item.trim()).filter(Boolean);

async function rpc(operation: string, payload: Record<string, unknown>): Promise<Record<string, unknown>> {
  const admin = createClient(env("SUPABASE_URL"), env("SUPABASE_SERVICE_ROLE_KEY"), { auth: { persistSession: false, autoRefreshToken: false } });
  const { data, error } = await admin.rpc("mindmake_line_rpc", { p_operation: operation, p_payload: payload });
  if (error || !data || typeof data !== "object") throw new Error(`line ${operation} failed`);
  return data as Record<string, unknown>;
}

async function provider(path: string): Promise<Record<string, unknown>> {
  const reply = await fetch(`https://api.elevenlabs.io/v1/convai/conversations${path}`, {
    headers: { "xi-api-key": env("ELEVENLABS_API_KEY") },
    signal: AbortSignal.timeout(15_000),
  });
  if (!reply.ok) {
    const detail = (await reply.json().catch(() => null))?.detail;
    throw new ProviderRefused(reply.status, detail?.status ?? detail?.code);
  }
  return await reply.json();
}

serve((request) => handleLine(request, {
  config: {
    enabled: env("MINDMAKE_LINE_ENABLED") === "true",
    tokenSecret: env("MINDMAKE_LINE_TOKEN_SECRET"),
    serviceToken: env("MINDMAKE_LINE_SERVICE_TOKEN"),
    cronSecret: env("MINDMAKE_CRON_SECRET"),
    salt: env("MINDMAKE_RATE_LIMIT_SALT"),
    agentIds: list("MINDMAKE_LINE_AGENT_IDS"),
    origins: list("MINDMAKE_ALLOWED_ORIGINS"),
    phone: env("MINDMAKE_LINE_PHONE"),
    whatsapp: env("MINDMAKE_LINE_WHATSAPP"),
  },
  rpc,
  provider: {
    async list(agentId, since) {
      const found = await provider(`?${new URLSearchParams({ agent_id: agentId, call_start_after_unix: String(since), page_size: "100", summary_mode: "exclude" })}`);
      return Array.isArray(found.conversations) ? found.conversations as ListedConversation[] : [];
    },
    read: (id) => provider(`/${encodeURIComponent(id)}`),
  },
  now: () => Date.now(),
  within,
}));
