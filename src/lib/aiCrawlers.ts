/**
 * AI crawler visit counts, for the fleet's AI answers work.
 *
 * `classifyBot` names the AI crawler a user agent belongs to, or null. The
 * table is the fleet contract's, checked in its order, first match wins, each
 * a case-insensitive substring of the user agent. Google-Extended is a
 * robots.txt token only and never appears in a user agent, so it is not here.
 *
 * `crawlerVisit` builds the one record the ingest accepts: the host, the path
 * and the bot slug. Counts only: never the address, the full user agent, the
 * query string or a cookie. `recordCrawlerVisit` sends it and swallows every
 * error, so a visit is never slowed, changed or blocked by the count.
 */

export const BOTS: ReadonlyArray<readonly [slug: string, needles: readonly string[]]> = [
  ["oai-searchbot", ["OAI-SearchBot"]],
  ["chatgpt-user", ["ChatGPT-User"]],
  ["gptbot", ["GPTBot"]],
  ["claude-searchbot", ["Claude-SearchBot"]],
  ["claude-user", ["Claude-User"]],
  ["claudebot", ["ClaudeBot"]],
  ["perplexity-user", ["Perplexity-User"]],
  ["perplexitybot", ["PerplexityBot"]],
  ["bytespider", ["Bytespider"]],
  ["applebot", ["Applebot"]],
  ["meta-externalagent", ["meta-externalagent"]],
  ["ccbot", ["CCBot"]],
  ["deepseekbot", ["DeepSeek"]],
  ["xai", ["xAI", "Grok"]],
  ["mistral", ["MistralAI-User"]],
  ["duckassist", ["DuckAssistBot"]],
];

const LOWERED = BOTS.map(([slug, needles]) => [slug, needles.map((needle) => needle.toLowerCase())] as const);

export function classifyBot(userAgent: string | null | undefined): string | null {
  if (!userAgent) return null;
  const agent = userAgent.toLowerCase();
  for (const [slug, needles] of LOWERED) {
    if (needles.some((needle) => agent.includes(needle))) return slug;
  }
  return null;
}

export const DEFAULT_CRAWLER_URL = "https://controlcenter.krishraja.com/api/growth/crawler-visits";

export type CrawlerVisit = { host: string; path: string; bot: string };

/** The record for a request, or null when it is not an AI crawler's. */
export function crawlerVisit(request: Request): CrawlerVisit | null {
  const bot = classifyBot(request.headers.get("user-agent"));
  if (!bot) return null;
  const url = new URL(request.url);
  const host = (request.headers.get("host") || url.host).toLowerCase().replace(/:\d+$/, "");
  return { host, path: url.pathname.slice(0, 300), bot };
}

type Env = Record<string, string | undefined>;

/**
 * Send the count for a request, if it is a crawler's and a token is set.
 * Returns the pending send, already guarded, for `waitUntil`; or null.
 */
export function recordCrawlerVisit(
  request: Request,
  env: Env,
  send: typeof fetch = fetch,
): Promise<void> | null {
  try {
    const token = env.AEO_CRAWLER_TOKEN;
    if (!token) return null;
    const visit = crawlerVisit(request);
    if (!visit) return null;
    return send(env.AEO_CRAWLER_URL || DEFAULT_CRAWLER_URL, {
      method: "POST",
      headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
      body: JSON.stringify(visit),
    }).then(() => undefined, () => undefined);
  } catch {
    return null;
  }
}
