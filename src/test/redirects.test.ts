import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const ROOT = resolve(__dirname, "../..");
const vercel = JSON.parse(readFileSync(resolve(ROOT, "vercel.json"), "utf8"));
const app = readFileSync(resolve(ROOT, "src/App.tsx"), "utf8");
const retiredToolPaths = [
  "public/test-email-flows.html",
  "public/intake/index.html",
  "public/testimonials/index.html",
];
const bySource = new Map<string, { destination: string; permanent?: boolean }>(
  vercel.redirects.map((route: { source: string; destination: string; permanent?: boolean }) => [route.source, route]),
);

const TO_START = [
  "/teardown",
  "/handover",
  "/capital",
  "/workshops",
  "/enterprise",
  "/immersion",
  "/cohort",
  "/leaders",
  "/leadership-insights",
  "/sprints",
  "/sprint/4-week",
  "/sprint/90-day",
  "/builder-sprint",
  "/war-room",
  "/strategy-day",
  "/fractional-caio",
  "/individual",
  "/team",
  "/builder",
  "/builder-session",
  "/leadership-lab",
  "/portfolio-program",
];

describe("public route contract", () => {
  it("sends every retired buying route to the private starting point", () => {
    for (const source of TO_START) {
      expect(bySource.get(source)?.destination, source).toBe("/?start=1");
      expect(bySource.get(source)?.permanent, source).toBe(true);
    }
    expect(bySource.get("/workshops/:path*")?.destination).toBe("/?start=1");
  });

  it("keeps the client router in step with edge redirects", () => {
    for (const source of TO_START) {
      expect(app, source).toContain(`"${source}"`);
    }
    expect(app).toContain('path="/workshops/:slug"');
  });

  it("opens the private starting point for old start links", () => {
    for (const source of ["/start", "/decision"]) {
      expect(bySource.get(source)?.destination).toBe("/?start=1");
      expect(bySource.get(source)?.permanent).toBe(false);
    }
  });

  it("uses one current Media destination", () => {
    for (const source of ["/signal", "/builder-economy"]) {
      expect(bySource.get(source)?.destination).toBe("https://makeyourmindup.ai");
    }
  });

  it("keeps the old tool route useful", () => {
    expect(bySource.get("/tool")?.destination).toBe("/ai-brain");
    expect(app).toContain('path="/tool" element={<Navigate to="/ai-brain"');
  });

  it("is committed in the exact form Vercel builds from", () => {
    /* Vercel writes vercel.json back as compact JSON with a trailing newline
       before `npm run build` runs, and the build's route-lock gate hashes
       what it finds. A committed file in any other form passes locally and
       in CI and then fails the production build: the #208 merge shipped it
       without the newline, and Vercel refused to deploy (2026-09-25). */
    const source = readFileSync(resolve(ROOT, "vercel.json"), "utf8");
    expect(source).toBe(`${JSON.stringify(JSON.parse(source))}\n`);
  });

  it("sends the retired answers index to the ideas page and keeps the answer pages", () => {
    /* Quick AI tips merged into Ideas you can use (Krish, 2026-09-25). The
       index address is permanent history; each answer keeps its own page. */
    expect(bySource.get("/answers")?.destination).toBe("/blog");
    expect(bySource.get("/answers")?.permanent).toBe(true);
    expect([...bySource.keys()].some((source) => source.startsWith("/answers/"))).toBe(false);
    expect(app).toContain('path="/answers" element={<Navigate to="/blog"');
    expect(app).toContain('path="/answers/:slug"');
  });

  it("keeps retired public forms and article slugs away from stale surfaces", () => {
    expect(bySource.get("/intake")?.destination).toBe("/?start=1");
    expect(bySource.get("/intake/index.html")?.destination).toBe("/?start=1");
    expect(bySource.get("/testimonials")?.destination).toBe("/#words");
    expect(bySource.get("/testimonials/index.html")?.destination).toBe("/#words");
    /* /case-studies retired into the homepage's ways and words (Krish, 2026-11-28). */
    expect(bySource.get("/case-studies")?.destination).toBe("/#ways");
    expect(bySource.get("/case-studies/")?.destination).toBe("/#ways");
    expect(bySource.get("/blog/10-20x-roi-what-real-ai-implementation-looks-like")?.destination)
      .toBe("/blog/measuring-ai-work-that-pays-back");
    expect(bySource.get("/blog/building-ai-systems-in-30-days-sprint-approach")?.destination)
      .toBe("/blog/a-useful-first-30-days-building-with-ai");
    expect(vercel.rewrites).not.toContainEqual({ source: "/intake", destination: "/intake/index.html" });
    expect(vercel.rewrites).not.toContainEqual({ source: "/testimonials", destination: "/testimonials/index.html" });
  });

  it("keeps the unlisted alumni page reachable and hidden from search", () => {
    expect(bySource.has("/alumni")).toBe(false);
    expect(app).toContain('path="/alumni"');
    const noindex = vercel.headers.find((header: { headers: { value: string }[] }) =>
      header.headers.some((value) => value.value.includes("noindex")),
    );
    expect(noindex.source).toContain("alumni");
    /* Served its own prerendered HTML, not the homepage shell, so it never
       paints the homepage first (2026-11-02). */
    expect(vercel.rewrites ?? []).not.toContainEqual({ source: "/alumni", destination: "/index.html" });
    expect(readFileSync(resolve(process.cwd(), "scripts/prerender.mjs"), "utf8")).toContain('{ path: "/alumni" }');
  });

  it("lets the host return real 404 responses for unknown direct routes", async () => {
    const broadSpaRewrite = vercel.rewrites.find((route: { source: string }) => route.source.includes(".*"));
    expect(broadSpaRewrite).toBeUndefined();
    expect(bySource.get("/operator")?.destination).toBe("/ai-brain");
    // The host serves dist/404.html with that status, so the lost reader still meets the site and its ways on.
    expect(readFileSync(resolve(process.cwd(), "scripts/prerender.mjs"), "utf8")).toContain('resolve(distDir, "404.html")');
    const { render } = await import("@/entry-server");
    expect(render("/404")).toContain("There is nothing here.");
  });

  it("forwards the cold email opt-out link to Control Center, token unchanged, never cached or indexed", () => {
    /* Ruling (Krish, 2026-11-15): the opt-out link lives on a mindmake.co path that forwards to Control Center.
       A rewrite, never a redirect: the page and a mail provider's one-click unsubscribe both POST to this path, and a
       301 or 302 would turn that POST into a GET, which deletes nothing. */
    expect(vercel.rewrites).toContainEqual({ source: "/optout/:token", destination: "https://controlcenter.krishraja.com/api/optout?t=:token" });
    expect(bySource.has("/optout/:token")).toBe(false);
    expect(vercel.redirects.some((route: { source: string }) => route.source.startsWith("/optout"))).toBe(false);
    const own = vercel.headers.find((header: { source: string }) => header.source === "/optout/(.*)");
    const values = Object.fromEntries(own.headers.map((h: { key: string; value: string }) => [h.key, h.value]));
    expect(values).toEqual({ "X-Robots-Tag": "noindex, nofollow", "Referrer-Policy": "no-referrer", "Cache-Control": "no-store" });
    // The site-wide "index, follow" rule leaves the opt-out path alone, so it carries one robots rule, the noindex one.
    const indexable = vercel.headers.find((header: { headers: { value: string }[] }) => header.headers.some((h) => h.value === "index, follow"));
    expect(new RegExp(`^${indexable.source}$`).test("/optout/abc.def.ghi")).toBe(false);
    expect(new RegExp(`^${indexable.source}$`).test("/privacy")).toBe(true);
  });

  it("serves Mindmake onboarding at /onboarding from its own project, never cached or indexed", () => {
    /* Krish, 2026-12-03: the client onboarding tool (krishanraja/mindmake-brain-onboarding) lives at
       mindmake.co/onboarding. A rewrite, never a redirect: the page POSTs its answers to
       /onboarding/api/..., and a redirect would turn that POST into a GET. The prefix is kept, because
       the tool serves itself under /onboarding and strips it there. */
    const origin = "https://mindmake-onboarding-krish-rajas-projects.vercel.app";
    expect(vercel.rewrites).toContainEqual({ source: "/onboarding", destination: `${origin}/onboarding` });
    expect(vercel.rewrites).toContainEqual({ source: "/onboarding/:path*", destination: `${origin}/onboarding/:path*` });
    expect(bySource.has("/onboarding")).toBe(false);
    expect(vercel.redirects.some((route: { source: string }) => route.source.startsWith("/onboarding"))).toBe(false);
    const own = vercel.headers.find((header: { source: string }) => header.source === "/onboarding(.*)");
    const values = Object.fromEntries(own.headers.map((h: { key: string; value: string }) => [h.key, h.value]));
    expect(values).toEqual({ "X-Robots-Tag": "noindex, nofollow", "Referrer-Policy": "no-referrer", "Cache-Control": "no-store" });
    const indexable = vercel.headers.find((header: { headers: { value: string }[] }) => header.headers.some((h) => h.value === "index, follow"));
    for (const path of ["/onboarding", "/onboarding/", "/onboarding/api/onboarding/session"]) {
      expect(new RegExp(`^${indexable.source}$`).test(path)).toBe(false);
    }
    expect(new RegExp(`^${indexable.source}$`).test("/onboardings")).toBe(true);
  });

  it("keeps the internal email test harness out of the deployed site", () => {
    expect(bySource.get("/test-email-flows.html")?.destination).toBe("/");
    expect(bySource.get("/test-email-flows.html")?.permanent).toBe(false);
    const noindex = vercel.headers.find((header: { source: string; headers: { value: string }[] }) =>
      header.source.includes("test-email-flows") && header.headers.some((value) => value.value.includes("noindex")),
    );
    expect(noindex).toBeTruthy();
  });

  it("keeps the retired static tools deleted", () => {
    const returned = retiredToolPaths.filter((path) => existsSync(resolve(ROOT, path)));
    expect(returned).toEqual([]);
  });
});
