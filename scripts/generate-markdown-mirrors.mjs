/**
 * The Markdown copy of every indexed page, written after the prerender.
 *
 * For each page the sitemap indexes, read the prerendered dist/<route>/index.html
 * (the bytes a person is served), take its <main> and write it as Markdown to
 * dist/<route>.md, or dist/index.md for the home page. The copy is made from
 * the page and from nothing else, so it cannot say what the page does not.
 *
 * The build fails if any sentence of a copy is not on its page, in the same
 * order, or if a copy carries a word the canon keeps off every public surface.
 * The copies are linked from each page's head (scripts/prerender.mjs), listed
 * in llms.txt beside each page (scripts/generate-llms.mjs), served as
 * text/markdown with a canonical Link to the page (vercel.json), and kept out
 * of the sitemap.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "fs";
import { dirname, resolve } from "path";
import { fileURLToPath } from "url";
import { mirrorPath, site } from "./lib/pages.mjs";
import { htmlToMarkdown, wordsNotOnPage } from "./lib/markdown-mirror.mjs";
import { privateWords } from "./lib/private-words.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const distDir = resolve(here, "..", "dist");
const sitemapFile = resolve(distDir, "sitemap.xml");
if (!existsSync(sitemapFile)) throw new Error("dist/sitemap.xml is missing. Run the build first.");

const routes = [...readFileSync(sitemapFile, "utf8").matchAll(/<loc>(https:\/\/mindmake\.co[^<]*)<\/loc>/g)]
  .map((match) => new URL(match[1]).pathname);
if (!routes.length) throw new Error("dist/sitemap.xml lists no pages.");

const failures = [];
let sentences = 0;
for (const route of routes) {
  const htmlFile = route === "/" ? resolve(distDir, "index.html") : resolve(distDir, route.slice(1), "index.html");
  if (!existsSync(htmlFile)) { failures.push(`${route}: no prerendered page`); continue; }
  const html = readFileSync(htmlFile, "utf8");
  const markdown = htmlToMarkdown(html, `${site}${route}`);
  const check = wordsNotOnPage(markdown, html);
  sentences += check.sentences;
  if (!check.sentences) failures.push(`${route}: the copy has no words`);
  for (const sentence of check.missing) failures.push(`${route}: not on the page, or out of order: ${sentence.slice(0, 80)}`);
  for (const word of privateWords(markdown)) failures.push(`${route}: carries a private word (${word})`);
  const out = resolve(distDir, mirrorPath(route).slice(1));
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, markdown);
}

if (failures.length) throw new Error(`Markdown copies failed:\n${failures.join("\n")}`);
console.log(`Markdown copies written for ${routes.length} indexed pages (${sentences} sentences, each on its page).`);
