/**
 * @file index.ts
 * @description brief-deep-read: the deep read behind the brief's second and
 *   third screens (Ruling, Krish, 2026-12-17). Contract v1 in core.ts.
 *
 *   POST { version: 1, action: "read", email } -> the read (person, company in
 *   its own words, what is moving, category, three signed choices).
 *   POST { version: 1, action: "brief", readId, choiceId } -> the brief.
 *
 *   verify_jwt is off (supabase/config.toml), like submit-mindmake-brief: the
 *   browser calls it before anyone is verified, so it checks the origin,
 *   limits by hashed IP and hashed email, and stores no raw address.
 *
 *   Spend per fresh read: one PDL person enrich (none for a shared mailbox),
 *   the company providers enrich-company already calls, three Exa searches (one
 *   for news, two for how the business is doing, with passages), one homepage fetch, one model call; one more model call (two at most) for the
 *   brief. A read is cached by email hash for 24 hours.
 *
 * @env SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, MINDMAKE_RATE_LIMIT_SALT,
 *   MINDMAKE_VERIFICATION_SECRET, MINDMAKE_ALLOWED_ORIGINS, PEOPLEDATALABS_API_KEY
 *   (or PDL_API_KEY), EXA_API_KEY, GOOGLE_AI_API_KEY, ANTHROPIC_API_KEY
 */

import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient, type SupabaseClient } from "https://esm.sh/@supabase/supabase-js@2";
import { assembleDossier } from "../_shared/enrich/orchestrate.ts";
import { fetchExa } from "../_shared/enrich/currency.ts";
import { completeText } from "../_shared/enrich/llm.ts";
import { defaultEnrichRuntime } from "../_shared/enrich/runtime.ts";
import { FREE_EMAIL_DOMAINS } from "../_shared/enrich/types.ts";
import { hmacIdentifier } from "../_shared/security/hmac.ts";
import {
  DeepReadInputError,
  DeepReadRefused,
  parseDeepReadRequest,
  runBrief,
  runRead,
  type BackgroundItem,
  type DeepBrief,
  type DeepRead,
  type DeepReadDeps,
  type NewsItem,
  type PdlPerson,
  type StoredRead,
} from "./core.ts";

const RPC = "mindmake_deep_read_rpc";
const SITE_TIMEOUT_MS = 5_000;
const SITE_MAX_BYTES = 300_000;
const PDL_TIMEOUT_MS = 4_000;
const MODEL_TIMEOUT_MS = 7_000;
/* The brief itself is written by a stronger model than the labels are (Krish,
   28 December 2026: know the business and its problems more deeply). Low effort
   keeps it inside the visitor's wait; the allowance covers its thinking too. */
const WRITER_MODEL = "claude-sonnet-5-6";
const WRITER_MAX_TOKENS = 3_000;
const BACKGROUND_TIMEOUT_MS = 5_500;
/* What the news search never finds: announcements are good news. */
const BACKGROUND_QUERIES = [
  "annual results revenue growth loss strategy pressure",
  "chief executive interview biggest challenge what is hard AI",
];

/* Best-effort limits per warm instance, beside the database's own cache. */
const RATE_WINDOW_MS = 10 * 60 * 1000;
const IP_MAX = 12;
const EMAIL_MAX = 4;
const hits = new Map<string, number[]>();
function within(key: string, max: number, now: number): boolean {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= max) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);
  return true;
}

const env = (name: string) => Deno.env.get(name)?.trim() ?? "";

function allowedOrigins(): Set<string> {
  return new Set(env("MINDMAKE_ALLOWED_ORIGINS").split(",").map((item) => item.trim()).filter(Boolean));
}

function respond(body: unknown, status: number, origin: string | null, extra: Record<string, string> = {}): Response {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    "Cache-Control": "no-store",
    ...extra,
  };
  if (origin) {
    headers["Access-Control-Allow-Origin"] = origin;
    headers["Access-Control-Allow-Headers"] = "authorization, x-client-info, apikey, content-type";
    headers["Access-Control-Allow-Methods"] = "POST, OPTIONS";
    headers.Vary = "Origin";
  }
  return new Response(JSON.stringify(body), { status, headers });
}

async function callRpc(admin: SupabaseClient, operation: string, payload: Record<string, unknown>): Promise<Record<string, unknown>> {
  const { data, error } = await admin.rpc(RPC, { p_operation: operation, p_payload: payload });
  if (error || !data || typeof data !== "object") throw new Error(`deep read ${operation} failed`);
  return data as Record<string, unknown>;
}

async function pdlPerson(email: string): Promise<PdlPerson | null> {
  const key = env("PEOPLEDATALABS_API_KEY") || env("PDL_API_KEY");
  if (!key) return null;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), PDL_TIMEOUT_MS);
  try {
    const url = new URL("https://api.peopledatalabs.com/v5/person/enrich");
    url.searchParams.set("email", email);
    url.searchParams.set("min_likelihood", "6");
    const response = await fetch(url, { headers: { "X-Api-Key": key }, signal: controller.signal });
    if (!response.ok) {
      /* Status only: never the key, never the person. */
      if (response.status !== 404) console.error("[brief-deep-read] pdl", response.status);
      return null;
    }
    const body = await response.json();
    return body?.data && typeof body.data === "object" ? body.data as PdlPerson : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function writeBrief(system: string, user: string, timeoutMs: number): Promise<string | null> {
  const key = env("ANTHROPIC_API_KEY");
  if (!key) return null;
  const started = Date.now();
  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      signal: AbortSignal.timeout(timeoutMs),
      headers: { "x-api-key": key, "anthropic-version": "2023-06-01", "Content-Type": "application/json" },
      body: JSON.stringify({
        model: WRITER_MODEL,
        max_tokens: WRITER_MAX_TOKENS,
        output_config: { effort: "low" },
        system,
        messages: [{ role: "user", content: user }],
      }),
    });
    if (!response.ok) {
      console.error("[brief-deep-read] writer", response.status);
      return null;
    }
    const body = await response.json();
    const blocks: Array<{ type?: string; text?: string }> = Array.isArray(body?.content) ? body.content : [];
    const text = blocks.filter((block) => block?.type === "text" && block.text).map((block) => block.text).join("").trim();
    console.info("[brief-deep-read] writer", { ms: Date.now() - started, stop: body?.stop_reason });
    return text || null;
  } catch {
    console.error("[brief-deep-read] writer did not answer", { ms: Date.now() - started });
    return null;
  }
}

/** Two searches with passages, interleaved so neither crowds out the other. */
async function businessBackground(company: string, domain: string): Promise<BackgroundItem[]> {
  const key = env("EXA_API_KEY");
  if (!key) return [];
  const from = new Date();
  from.setMonth(from.getMonth() - 24);
  const search = async (topic: string): Promise<BackgroundItem[]> => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), BACKGROUND_TIMEOUT_MS);
    try {
      const response = await fetch("https://api.exa.ai/search", {
        method: "POST",
        signal: controller.signal,
        headers: { "x-api-key": key, "Content-Type": "application/json" },
        body: JSON.stringify({
          query: `${company} (${domain}) ${topic}`,
          type: "auto",
          numResults: 6,
          startPublishedDate: from.toISOString().slice(0, 10),
          contents: { highlights: { query: `${company} ${topic}` } },
        }),
      });
      if (!response.ok) {
        console.error("[brief-deep-read] background", response.status);
        return [];
      }
      const body = await response.json();
      const rows: Array<{ title?: string; url?: string; publishedDate?: string; highlights?: string[] }> = Array.isArray(body?.results) ? body.results : [];
      return rows.filter((row) => row?.title && row.url).map((row) => ({
        title: String(row.title),
        text: Array.isArray(row.highlights) ? row.highlights.join(" ") : "",
        url: String(row.url),
        date: row.publishedDate,
      }));
    } catch {
      return [];
    } finally {
      clearTimeout(timer);
    }
  };
  const [results, voices] = await Promise.all(BACKGROUND_QUERIES.map(search));
  return Array.from({ length: Math.max(results.length, voices.length) }, (_, i) => [results[i], voices[i]]).flat().filter(Boolean);
}

async function homepage(domain: string): Promise<string | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), SITE_TIMEOUT_MS);
  try {
    const response = await fetch(`https://${domain}/`, {
      redirect: "follow",
      signal: controller.signal,
      headers: { "User-Agent": "Mozilla/5.0 (compatible; MindmakeBrief/1.0)", Accept: "text/html" },
    });
    if (!response.ok || !(response.headers.get("content-type") ?? "").includes("text/html") || !response.body) return null;
    const reader = response.body.getReader();
    const chunks: Uint8Array[] = [];
    let size = 0;
    while (size < SITE_MAX_BYTES) {
      const { value, done } = await reader.read();
      if (done || !value) break;
      chunks.push(value);
      size += value.length;
    }
    await reader.cancel().catch(() => undefined);
    const bytes = new Uint8Array(Math.min(size, SITE_MAX_BYTES));
    let offset = 0;
    for (const chunk of chunks) {
      const room = bytes.length - offset;
      if (room <= 0) break;
      bytes.set(chunk.subarray(0, room), offset);
      offset += Math.min(chunk.length, room);
    }
    return new TextDecoder().decode(bytes);
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function depsFor(admin: SupabaseClient, salt: string, secret: string): DeepReadDeps {
  const runtime = defaultEnrichRuntime("brief-deep-read");
  return {
    now: () => new Date(),
    newId: () => crypto.randomUUID(),
    emailHash: (email) => hmacIdentifier(salt, email),
    secret,
    async company(domain, email) {
      const result = await assembleDossier({ email, domain, depth: "full" });
      const dossier = result.dossier;
      if (!dossier) return null;
      return {
        name: dossier.identity?.name,
        logoUrl: dossier.identity?.logoUrl,
        tagline: dossier.understanding?.tagline,
        descriptor: dossier.understanding?.descriptor,
        industry: dossier.understanding?.industry,
      };
    },
    person: (email) => pdlPerson(email),
    site: (domain) => homepage(domain),
    async news(company, domain): Promise<NewsItem[]> {
      const from = new Date();
      from.setMonth(from.getMonth() - 18);
      const items = await fetchExa(company, domain, {
        coverage: true,
        from: from.toISOString().slice(0, 10),
        query: "news announcement partnership launch appointment",
      }, runtime);
      return items.map((item) => ({ text: item.text, url: item.sourceUrl, date: item.date, source: item.source }));
    },
    background: (company, domain) => businessBackground(company, domain),
    write: writeBrief,
    /* The first model gets most of what is left and the fallback model the rest;
       core.ts stops waiting once the budget is spent either way. */
    complete: (system, user, timeoutMs = MODEL_TIMEOUT_MS) =>
      completeText({ system, user, format: "json", maxTokens: 1_000, temperature: 0.4, timeoutMs: Math.min(MODEL_TIMEOUT_MS, Math.round(timeoutMs * 0.7)) }, runtime),
    async findRecent(emailHash) {
      const out = await callRpc(admin, "find_recent", { email_hash: emailHash });
      return out.outcome === "found" ? out.read as DeepRead : null;
    },
    async save(record: StoredRead) {
      await callRpc(admin, "save", {
        id: record.read.readId,
        email_hash: record.emailHash,
        domain: record.domain,
        payload: record.read,
      });
    },
    async load(readId) {
      const out = await callRpc(admin, "get", { id: readId });
      if (out.outcome !== "found") return null;
      return {
        read: out.read as DeepRead,
        emailHash: String(out.email_hash ?? ""),
        domain: String(out.domain ?? ""),
        brief: (out.brief ?? null) as DeepBrief | null,
        choiceId: (out.choice_id ?? null) as string | null,
      };
    },
    async saveBrief(readId, choiceId, brief) {
      await callRpc(admin, "save_brief", { id: readId, choice_id: choiceId, brief });
    },
  };
}

export async function handleDeepRead(request: Request): Promise<Response> {
  const origin = request.headers.get("origin")?.trim() ?? "";
  const origins = allowedOrigins();
  if (!origins.has(origin)) return respond({ success: false, error: "origin_not_allowed" }, 403, null);
  if (request.method === "OPTIONS") return respond({ success: true }, 200, origin);
  if (request.method !== "POST") return respond({ success: false, error: "method_not_allowed" }, 405, origin, { Allow: "POST, OPTIONS" });

  const salt = env("MINDMAKE_RATE_LIMIT_SALT");
  const secret = env("MINDMAKE_VERIFICATION_SECRET");
  const url = env("SUPABASE_URL");
  const key = env("SUPABASE_SERVICE_ROLE_KEY");
  if (salt.length < 32 || secret.length < 32 || !url || !key) {
    console.error("[brief-deep-read] configuration is missing");
    return respond({ success: false, error: "service_unavailable" }, 503, origin);
  }

  let parsed;
  try {
    const text = await request.text();
    if (text.length > 4_000) return respond({ success: false, error: "payload_too_large" }, 413, origin);
    parsed = parseDeepReadRequest(JSON.parse(text));
  } catch (error) {
    const issue = error instanceof DeepReadInputError ? error.issue : "invalid_json";
    return respond({ success: false, error: "invalid_input", issue }, 400, origin);
  }

  const now = Date.now();
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!within(`ip:${await hmacIdentifier(salt, ip)}`, IP_MAX, now)) {
    return respond({ success: false, error: "too_many_requests" }, 429, origin, { "Retry-After": "600" });
  }
  if (parsed.action === "read" && !within(`email:${await hmacIdentifier(salt, parsed.email)}`, EMAIL_MAX, now)) {
    return respond({ success: false, error: "too_many_requests" }, 429, origin, { "Retry-After": "600" });
  }

  const admin = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  const deps = depsFor(admin, salt, secret);
  try {
    if (parsed.action === "read") {
      const read = await runRead(parsed.email, deps, FREE_EMAIL_DOMAINS);
      return respond(read, 200, origin);
    }
    const brief = await runBrief(parsed.readId, parsed.choiceId, deps);
    return respond({ version: 1, ...brief }, 200, origin);
  } catch (error) {
    if (error instanceof DeepReadRefused) {
      const status = error.reason === "personal_email" ? 422 : 404;
      return respond({ success: false, error: error.reason }, status, origin);
    }
    console.error("[brief-deep-read] failed", error instanceof Error ? error.message : "unknown");
    return respond({ success: false, error: "service_unavailable" }, 503, origin);
  }
}

serve(handleDeepRead);
