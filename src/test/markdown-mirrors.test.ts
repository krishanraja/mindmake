import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { htmlToMarkdown, markdownWords, visibleText, wordsNotOnPage } from "../../scripts/lib/markdown-mirror.mjs";
import { privateWords } from "../../scripts/lib/private-words.mjs";
import { mirrorPath } from "../../scripts/lib/pages.mjs";

const ROOT = resolve(__dirname, "../..");

/**
 * The Markdown copies carry the words a person sees on the page, in the same
 * order, and nothing else. Nothing is shown only to a machine.
 */
const PAGE = `<!doctype html><html><head><title>A page | Mindmake</title></head><body>
<header>Not in the main.</header>
<main id="main">
  <div class="r3-variant preview-desktop"><h1>The headline.</h1></div>
  <div class="r3-variant preview-mobile"><h1>The headline.</h1></div>
  <span aria-hidden="true">✦ decoration</span>
  <p>First sentence. <a href="/ai-brain">Second <b>one</b></a>, with a link.</p>
  <p class="sr-only">Only for a screen reader.</p>
  <div hidden>Hidden copy.</div>
  <ul><li><strong>Correct it.</strong><span>A guess stays dotted.</span></li><li>Two</li></ul>
  <blockquote><p>A quote.</p></blockquote>
  <script>var notWords = 1;</script>
  <svg><text>Drawn words.</text></svg>
  <h2>Last heading</h2>
</main></body></html>`;

describe("htmlToMarkdown", () => {
  const markdown = htmlToMarkdown(PAGE, "https://mindmake.co/example");

  it("writes the page's <main> as Markdown, links absolute, titled from the page", () => {
    expect(markdown).toBe([
      "---",
      'title: "A page | Mindmake"',
      "url: https://mindmake.co/example",
      "---",
      "",
      "# The headline.",
      "",
      "First sentence. [Second one](https://mindmake.co/ai-brain), with a link.",
      "",
      "- Correct it. A guess stays dotted.",
      "- Two",
      "",
      "> A quote.",
      "",
      "## Last heading",
      "",
    ].join("\n"));
  });

  it("drops what a person does not see", () => {
    for (const unseen of ["decoration", "screen reader", "Hidden copy", "notWords", "Drawn words", "Not in the main"]) {
      expect(markdown).not.toContain(unseen);
      expect(visibleText(PAGE)).not.toContain(unseen);
    }
    expect(markdown.match(/The headline\./g)).toHaveLength(1);
  });

  it("keeps a label set on its own line apart from the words before it", () => {
    const card = `<main><p>One system went live.<small>Result on the record</small></p><p>An illustration of the work<small>Example</small></p><p>Kits<b>s</b></p></main>`;
    const copy = htmlToMarkdown(card, "https://mindmake.co/example");
    expect(copy).toContain("One system went live. Result on the record");
    expect(copy).toContain("An illustration of the work Example");
    expect(copy).toContain("Kitss");
    expect(wordsNotOnPage(copy, card).missing).toEqual([]);
  });

  it("finds every sentence of the copy on the page, in order", () => {
    expect(wordsNotOnPage(markdown, PAGE).missing).toEqual([]);
    expect(markdownWords(markdown)).not.toMatch(/[#>[\]]/);
  });

  it("fails a copy with a word the page does not show, or out of order", () => {
    const added = markdown.replace("## Last heading", "## Last heading\n\nA sentence written only for machines.");
    expect(wordsNotOnPage(added, PAGE).missing).toEqual(["A sentence written only for machines."]);
    const hiddenWords = markdown.replace("- Two", "- Two Only for a screen reader.");
    expect(wordsNotOnPage(hiddenWords, PAGE).missing).toEqual(["Two Only for a screen reader."]);
    const reordered = markdown.replace("# The headline.", "## Last heading\n\n# The headline.");
    expect(wordsNotOnPage(reordered, PAGE).missing.length).toBeGreaterThan(0);
  });

  it("refuses a page without exactly one <main>", () => {
    expect(() => htmlToMarkdown("<html><body><p>No main</p></body></html>", "https://mindmake.co/")).toThrow(/one <main>/);
  });
});

describe("privateWords", () => {
  it("flags the never_publish words a machine can see, by label only", () => {
    expect(privateWords("Our rate card and cash floor")).toEqual(["rate card", "cash floor"]);
    expect(privateWords("see dpl_AbCdEf123456")).toEqual(["deployment id"]);
    expect(privateWords("AEO_CRAWLER_TOKEN")).toEqual(["secret name"]);
    expect(privateWords("An AI brain keeps your ideas.")).toEqual([]);
  });
});

/* The built copies, when a build is present. The build itself fails on the
   same checks (scripts/generate-markdown-mirrors.mjs), so a deploy cannot ship
   a copy that says what its page does not. */
const dist = resolve(ROOT, "dist");
const built = existsSync(resolve(dist, "sitemap.xml")) && existsSync(resolve(dist, "index.md"));
describe.skipIf(!built)("the built copies", () => {
  const routes = built
    ? [...readFileSync(resolve(dist, "sitemap.xml"), "utf8").matchAll(/<loc>(https:\/\/mindmake\.co[^<]*)<\/loc>/g)].map((match) => new URL(match[1]).pathname)
    : [];

  it("exist for every indexed page and carry only that page's visible words, in order", () => {
    expect(routes.length).toBeGreaterThan(0);
    for (const route of routes) {
      const html = readFileSync(route === "/" ? resolve(dist, "index.html") : resolve(dist, route.slice(1), "index.html"), "utf8");
      const markdown = readFileSync(resolve(dist, mirrorPath(route).slice(1)), "utf8");
      expect(markdown, route).toBe(htmlToMarkdown(html, `https://mindmake.co${route}`));
      expect(wordsNotOnPage(markdown, html).missing, route).toEqual([]);
      expect(privateWords(markdown), route).toEqual([]);
      expect(html, route).toContain(`<link rel="alternate" type="text/markdown" href="https://mindmake.co${mirrorPath(route)}" />`);
    }
  });

  it("are listed in llms.txt beside their page and kept out of the sitemap", () => {
    const llms = readFileSync(resolve(dist, "llms.txt"), "utf8");
    const sitemap = readFileSync(resolve(dist, "sitemap.xml"), "utf8");
    for (const route of routes) {
      expect(llms, route).toContain(`(https://mindmake.co${route}) ([Markdown](https://mindmake.co${mirrorPath(route)}))`);
    }
    expect(sitemap).not.toMatch(/\.md<\/loc>/);
  });
});
