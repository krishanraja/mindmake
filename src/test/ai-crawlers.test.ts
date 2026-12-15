import { describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { BOTS, DEFAULT_CRAWLER_URL, classifyBot, crawlerVisit, recordCrawlerVisit } from "@/lib/aiCrawlers";

const ROOT = resolve(__dirname, "../..");

/** Shortened but real-shaped user agents, one per slug. */
const AGENTS: Array<[string, string]> = [
  ["Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; OAI-SearchBot/1.0; +https://openai.com/searchbot)", "oai-searchbot"],
  ["Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; ChatGPT-User/1.0; +https://openai.com/bot", "chatgpt-user"],
  ["Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; GPTBot/1.2; +https://openai.com/gptbot)", "gptbot"],
  ["Mozilla/5.0 (compatible; Claude-SearchBot/1.0; +https://www.anthropic.com)", "claude-searchbot"],
  ["Mozilla/5.0 (compatible; Claude-User/1.0; +Claude-User@anthropic.com)", "claude-user"],
  ["Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; ClaudeBot/1.0; +claudebot@anthropic.com)", "claudebot"],
  ["Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; Perplexity-User/1.0; +https://perplexity.ai/perplexity-user)", "perplexity-user"],
  ["Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; PerplexityBot/1.0; +https://perplexity.ai/perplexitybot)", "perplexitybot"],
  ["Mozilla/5.0 (Linux; Android 5.0) AppleWebKit/537.36 (KHTML, like Gecko) Mobile Safari/537.36 (compatible; Bytespider; spider-feedback@bytedance.com)", "bytespider"],
  ["Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_5) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/13.1.1 Safari/605.1.15 (Applebot/0.1; +http://www.apple.com/go/applebot)", "applebot"],
  ["meta-externalagent/1.1 (+https://developers.facebook.com/docs/sharing/webmasters/crawler)", "meta-externalagent"],
  ["CCBot/2.0 (https://commoncrawl.org/faq/)", "ccbot"],
  ["Mozilla/5.0 (compatible; DeepSeekBot/1.0)", "deepseekbot"],
  ["Mozilla/5.0 (compatible; xAI-Bot/1.0)", "xai"],
  ["Mozilla/5.0 (compatible; GrokBot/1.0)", "xai"],
  ["Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; MistralAI-User/1.0; +https://docs.mistral.ai/robots)", "mistral"],
  ["DuckAssistBot/1.2; (+http://duckduckgo.com/duckassistbot.html)", "duckassist"],
];

describe("classifyBot", () => {
  it("names every bot in the contract's table, case-insensitively", () => {
    for (const [agent, slug] of AGENTS) {
      expect(classifyBot(agent), agent).toBe(slug);
      expect(classifyBot(agent.toUpperCase()), agent).toBe(slug);
    }
    expect(new Set(AGENTS.map(([, slug]) => slug))).toEqual(new Set(BOTS.map(([slug]) => slug)));
  });

  it("checks in the contract's order, first match wins", () => {
    expect(BOTS.map(([slug]) => slug)).toEqual([
      "oai-searchbot", "chatgpt-user", "gptbot", "claude-searchbot", "claude-user", "claudebot",
      "perplexity-user", "perplexitybot", "bytespider", "applebot", "meta-externalagent", "ccbot",
      "deepseekbot", "xai", "mistral", "duckassist",
    ]);
    expect(classifyBot("GPTBot OAI-SearchBot")).toBe("oai-searchbot");
    expect(classifyBot("ClaudeBot Claude-User")).toBe("claude-user");
  });

  it("names nothing for a person's browser, a search engine or no agent", () => {
    for (const agent of [
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 14_5) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Safari/605.1.15",
      "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
      "Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)",
      "Google-Extended",
      "",
    ]) expect(classifyBot(agent), agent).toBeNull();
    expect(classifyBot(null)).toBeNull();
    expect(classifyBot(undefined)).toBeNull();
  });
});

describe("crawlerVisit", () => {
  it("keeps the host, the path and the bot, and nothing else", () => {
    const request = new Request("https://www.mindmake.co:443/ai-brain.md?utm_source=x&token=y", {
      headers: { "user-agent": AGENTS[2][0], host: "WWW.MindMake.co:443", cookie: "session=abc", "x-forwarded-for": "203.0.113.9" },
    });
    expect(crawlerVisit(request)).toEqual({ host: "www.mindmake.co", path: "/ai-brain.md", bot: "gptbot" });
  });

  it("cuts the path at 300 characters and reads no person's visit", () => {
    const long = `/${"a".repeat(400)}`;
    const visit = crawlerVisit(new Request(`https://mindmake.co${long}`, { headers: { "user-agent": "ClaudeBot/1.0" } }));
    expect(visit?.path.length).toBe(300);
    expect(crawlerVisit(new Request("https://mindmake.co/", { headers: { "user-agent": "Mozilla/5.0 Safari" } }))).toBeNull();
  });
});

describe("recordCrawlerVisit", () => {
  const botRequest = () => new Request("https://mindmake.co/faq?q=1", { headers: { "user-agent": "PerplexityBot/1.0" } });

  it("does nothing without a token", () => {
    const send = vi.fn();
    expect(recordCrawlerVisit(botRequest(), {}, send)).toBeNull();
    expect(send).not.toHaveBeenCalled();
  });

  it("does nothing for a person", () => {
    const send = vi.fn();
    expect(recordCrawlerVisit(new Request("https://mindmake.co/", { headers: { "user-agent": "Mozilla/5.0" } }), { AEO_CRAWLER_TOKEN: "t" }, send)).toBeNull();
    expect(send).not.toHaveBeenCalled();
  });

  it("posts the count with the bearer token to the default or the configured ingest", async () => {
    const send = vi.fn().mockResolvedValue(new Response(null, { status: 204 }));
    await recordCrawlerVisit(botRequest(), { AEO_CRAWLER_TOKEN: "test-token" }, send);
    expect(send).toHaveBeenCalledTimes(1);
    const [url, init] = send.mock.calls[0];
    expect(url).toBe(DEFAULT_CRAWLER_URL);
    expect(init.method).toBe("POST");
    expect(init.headers.authorization).toBe("Bearer test-token");
    expect(JSON.parse(init.body)).toEqual({ host: "mindmake.co", path: "/faq", bot: "perplexitybot" });
    await recordCrawlerVisit(botRequest(), { AEO_CRAWLER_TOKEN: "t", AEO_CRAWLER_URL: "https://example.test/in" }, send);
    expect(send.mock.calls[1][0]).toBe("https://example.test/in");
  });

  it("swallows every error, thrown or rejected", async () => {
    const rejects = vi.fn().mockRejectedValue(new Error("down"));
    await expect(recordCrawlerVisit(botRequest(), { AEO_CRAWLER_TOKEN: "t" }, rejects)).resolves.toBeUndefined();
    const throws = vi.fn(() => { throw new Error("boom"); });
    expect(recordCrawlerVisit(botRequest(), { AEO_CRAWLER_TOKEN: "t" }, throws as unknown as typeof fetch)).toBeNull();
  });
});

describe("the middleware", () => {
  const source = readFileSync(resolve(ROOT, "middleware.ts"), "utf8");

  it("returns nothing, so the response is the one the page would have had", () => {
    expect(source).toContain("): void {");
    expect(source).not.toMatch(/return\s+(?:new\s+Response|Response\.|NextResponse|rewrite|redirect)/);
    expect(source).toContain("context?.waitUntil?.(pending)");
  });

  it("runs on pages and on .md and .txt files only", () => {
    expect(source).toContain('"/((?!api(?:/|$)|assets/|fonts/|l/|optout/|onboarding)[^.]*)"');
    expect(source).toContain('"/:path*.md"');
    expect(source).toContain('"/:path*.txt"');
  });
});
