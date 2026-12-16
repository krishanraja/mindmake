import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { homepageMarkup } from "@/components/homepage-release/markup";
import { PRIMARY_ROUTES, PUBLICATION_URL, START_LABEL, SUBSCRIBE_LABEL, SUBSCRIBE_URL, FOOTER_ROUTES } from "@/lib/publicLinks";

const read = (path: string) => readFileSync(resolve(process.cwd(), path), "utf8");

/* No menu since 2026-12-16 (Krish). The homepage footer is generated R3
   markup; every other page's footer reads FOOTER_ROUTES. These two must
   never drift: a reader at the foot of /blog sees what they see on /. */
describe("primary routes parity", () => {
  it("matches the R3 homepage footer route for route, in order, with no menu layer", () => {
    const tree = new DOMParser().parseFromString(homepageMarkup, "text/html");
    expect(tree.querySelectorAll(".r3-navigation, .menu-control, .primary-routes")).toHaveLength(0);
    const footers = tree.querySelectorAll(".footer-routes");
    expect(footers).toHaveLength(2);
    for (const footer of footers) {
      const links = Array.from(footer.querySelectorAll("a"), link => ({ href: link.getAttribute("href"), label: link.textContent }));
      expect(links).toEqual(FOOTER_ROUTES.map(({ href, label }) => ({ href, label })));
    }
  });

  /* Krish, 2026-12-02 ("There should be literally only one journey possible
     for the user now"): the menus carry the landing page and the AI brain.
     /ai-gtm retired and Media left the menus on 2026-11-28. */
  /* Krish, 2026-12-16 ("add it back to the menu and exit"): the toolkit
     joins them. */
  it("carries exactly the one journey and the toolkit on both menus", () => {
    expect(PRIMARY_ROUTES.map(({ href }) => href)).toEqual(["/", "/ai-brain", "/2-minute-ai-upgrade-toolkit"]);
    const markup = read("src/components/homepage-release/markup.ts");
    expect(markup).not.toContain('href="/ai-gtm"');
    for (const [, nav] of markup.matchAll(/<nav class="primary-routes"[^>]*>(.*?)<\/nav>/gs)) expect(nav).not.toContain(">Media</a>");
    expect(PUBLICATION_URL).toBe("https://makeyourmindup.ai");
    expect(SUBSCRIBE_URL).toBe("https://makeyourmindup.ai");
    expect(SUBSCRIBE_LABEL).toBeTruthy();
  });

  it("sends the hero doors to their pages, as real links", () => {
    const markup = read("src/components/homepage-release/markup.ts");
    expect(markup).not.toMatch(/<button[^>]*data-route-choice/);
    /* One door since 2026-11-28. */
    expect([...markup.matchAll(/<a href="(\/ai-(?:brain|gtm))" data-route-choice="(brain|gtm)"/g)].map(([, href, route]) => `${route}:${href}`))
      .toEqual(["brain:/ai-brain", "brain:/ai-brain"]);
  });

  it("uses the approved shared language", () => {
    const handoff = JSON.parse(read("quality/website-redesign/homepage-handoff.v1.json"));
    const selection = handoff.handoff?.sharedLanguage?.selection ?? findSelection(handoff);
    const byHref = Object.fromEntries(PRIMARY_ROUTES.map(({ href, label }) => [href, label]));
    /* /case-studies retired into the homepage (Krish, 2026-11-28). */
    expect(byHref["/case-studies"]).toBeUndefined();
    /* The toolkit, the questions and about us keep their pages with no menu
       link (one journey, Krish, 2026-12-02), as the blog does. */
    for (const href of ["/faq", "/about"]) expect(byHref[href]).toBeUndefined();
    /* The toolkit came back to the menus (Krish, 2026-12-16). */
    expect(byHref["/2-minute-ai-upgrade-toolkit"]).toBe(selection.toolkit);
    /* The blog stays for search engines with no menu link (Krish, 2026-11-19). */
    expect(byHref["/blog"]).toBeUndefined();
    /* Quick AI tips merged into Ideas you can use (Krish, 2026-09-25): no
       menu carries /answers, and the handoff no longer names a label for it. */
    expect(byHref["/answers"]).toBeUndefined();
    expect(selection.answers).toBeUndefined();
    /* Home leads and the toolkit closes the list. */
    expect(PRIMARY_ROUTES[0]).toEqual({ label: "Home", href: "/" });
    expect(PRIMARY_ROUTES.at(-1)?.href).toBe("/2-minute-ai-upgrade-toolkit");
    /* The way in was renamed on 24 October 2026 ("Start building your AI
       brain"), after the handoff froze "Get your free AI brief". The handoff is
       an immutable recovery record, so the homepage the generator writes is
       held to the shell's label instead: the same words in both menus and the
       footer. */
    expect(selection.start).toBe("Get your free AI brief");
    /* Since 2026-12-02 the homepage menus lead to /ai-brain, never to the
       brief; the brief waits on /ai-brain, under START_LABEL. */
    expect(homepageMarkup).not.toContain('href="/start"');
    /* The menu's "Explore your AI brain" left with the menu layer (2026-12-16);
       the masthead and the hero door carry the way to /ai-brain. */
    expect(homepageMarkup).not.toContain('href="/ai-brain">Explore your AI brain');
    expect(homepageMarkup.split('class="hs-mast-brain" href="/ai-brain"').length - 1).toBe(2);
    expect(START_LABEL).toBe("Start building your AI brain");
  });
});

function findSelection(node: unknown): Record<string, string> {
  if (node && typeof node === "object") {
    const record = node as Record<string, unknown>;
    const shared = record.sharedLanguage as { selection?: Record<string, string> } | undefined;
    if (shared?.selection) return shared.selection;
    for (const value of Object.values(record)) {
      const found = findSelection(value);
      if (found) return found;
    }
  }
  return undefined as unknown as Record<string, string>;
}
