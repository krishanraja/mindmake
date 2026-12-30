import { writeFileSync, existsSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import { readFileSync } from "fs";
import { loadIdeas } from "./lib/ideas-loader.mjs";
import { loadAnswers } from "./lib/answers-loader.mjs";
import { loadBlogPosts } from "./lib/blog-posts-loader.mjs";
import { mirrorPath, site, staticPages } from "./lib/pages.mjs";
import { FIRST_STEP_NAME, SPRINT_NAME } from "../src/lib/offer.ts";

const here = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(here, "..");

/* The ideas, in the one list and the one order /blog shows them: the quick
   tips and the longer reads together, newest first. A tip is listed with the
   question it answers, because the question is what a reader arrives with and
   the title is only our wording of it. */
const { ideas } = await loadIdeas(rootDir);
const { answers, asQuestion, feedPath } = await loadAnswers(rootDir);
const posts = await loadBlogPosts(rootDir);
const home = staticPages.find(page => page.path === "/");
const labels = { "/": "Mindmake" };
/* Each page with its Markdown copy beside it: the same words, written from the
   page's own <main> by scripts/generate-markdown-mirrors.mjs. */
const linked = (label, path) => `[${label}](${site}${path}) ([Markdown](${site}${mirrorPath(path)}))`;
const ideaLines = ideas
  .map((idea) => idea.kind === "tip"
    ? `- ${linked(idea.title, idea.href)}: answers "${idea.query}". ${idea.description}`
    : `- ${linked(idea.title, idea.href)}: ${idea.description}`)
  .join("\n");

/* The plain account and the two ways in, for an agent reading this file
   cold. Every line is already public on the site; the source of truth is
   "Mindmake in one page" in project-documentation/00_NORTH_STAR.md, and the
   two links are START_PATH and PUBLICATION_URL in src/lib/publicLinks.ts.
   The offer names come from src/lib/offer.ts, their one home. */
const about = `Mindmake is a small AI and commercial strategy practice. It builds a leader their own AI brain: a working system that holds their taste, standards, judgement and memory, so the AI they already use works the way they do. It is for the people who shape creative work, culture and sport. The offers are ${FIRST_STEP_NAME} and the ${SPRINT_NAME}. Scope and price are agreed privately.`;
const waysIn = [
  `- [Start building your AI brain](${site}/?start=1): Free and private. Give your work email, read your brief on screen, then a free consultation.`,
  `- [Make Your Mind Up](https://makeyourmindup.ai): Creativity, AI and Money, simplified.`,
].join("\n");

const llms = `# Mindmake

> ${home.title}

${home.description}

## What Mindmake is

${about}

## Ways in

${waysIn}

## Pages

${staticPages.map(page => `- ${linked(labels[page.path] || page.title, page.path)}: ${page.description}`).join("\n")}

## Ideas you can use

${ideaLines}

## Optional

- [Full text](${site}/llms-full.txt): every idea, answer and question above in full, in one file.
- [Answers feed](${site}${feedPath}): the answer pages as an Atom feed, newest first.
`;

/* llms-full.txt: the same directory with every page's words in it, for an
   agent that would rather read one file than fetch thirty. Built only from
   what the site already publishes: the questions on /faq, the answer pages
   and the longer reads, in the order /blog shows them. No new claims, and no
   words that are not on a public page. */
const faqCorpus = JSON.parse(readFileSync(resolve(rootDir, "src/content/answers.json"), "utf8")).entries;
const answerBySlug = new Map(answers.map((answer) => [answer.slug, answer]));
const postBySlug = new Map(posts.map((post) => [post.slug, post]));
const fullIdea = (idea) => {
  if (idea.kind === "tip") {
    const answer = answerBySlug.get(idea.slug);
    return [
      `### ${answer.title}`,
      "",
      `URL: ${site}${idea.href}`,
      `Answers: ${asQuestion(answer.targetQuery)}`,
      `Published: ${answer.publishedAt}${answer.updatedAt ? `, updated ${answer.updatedAt}` : ""}`,
      "",
      answer.answer,
      "",
      answer.body,
      "",
      "Where we stand on this:",
      ...answer.firstParty.map((line) => `- ${line}`),
      "",
      "The questions that follow:",
      ...answer.faq.flatMap((entry) => ["", `Q: ${entry.q}`, `A: ${entry.a}`]),
    ].join("\n");
  }
  const post = postBySlug.get(idea.slug);
  return [
    `### ${post.title}`,
    "",
    `URL: ${site}${idea.href}`,
    `Published: ${post.publishedAt}`,
    "",
    post.content.trim(),
  ].join("\n");
};
/* With --with-mirrors, after the build has written the Markdown copies, the
   full text also carries the words of every page whose words are not already
   in it below, read from its copy. The copies exist only in dist, so this
   runs with --dist-only; the committed public/llms-full.txt is the part that
   can be built without a build. Headings move down three levels to sit under
   this file's own. */
const withMirrors = process.argv.includes("--with-mirrors");
const CARRIED_IN_FULL = new Set(["/blog", "/faq"]);
const pageCopies = withMirrors
  ? staticPages.filter((page) => !CARRIED_IN_FULL.has(page.path)).map((page) => {
    const file = resolve(rootDir, "dist", mirrorPath(page.path).slice(1));
    if (!existsSync(file)) throw new Error(`${mirrorPath(page.path)} is missing from dist. Run scripts/generate-markdown-mirrors.mjs first.`);
    const body = readFileSync(file, "utf8")
      .replace(/^---\n[\s\S]*?\n---\n+/, "")
      .replace(/^(#{1,6}) /gm, (_, marks) => `${"#".repeat(Math.min(6, marks.length + 3))} `)
      .trim();
    return [`### ${labels[page.path] || page.title}`, "", `URL: ${site}${page.path}`, `Markdown: ${site}${mirrorPath(page.path)}`, "", body].join("\n");
  })
  : [];
const pagesSection = pageCopies.length ? `## Pages\n\nEach page's words, from its Markdown copy.\n\n${pageCopies.join("\n\n")}\n\n` : "";

const llmsFull = `# Mindmake: full text

> ${home.title}

${home.description}

This is the long form of ${site}/llms.txt: the same pages, with their words.

## What Mindmake is

${about}

## Ways in

${waysIn}

${pagesSection}## Questions we get asked

Source: ${site}/faq

${faqCorpus.map((entry) => `### ${entry.question}\n\n${entry.answer}`).join("\n\n")}

## Ideas you can use

Source: ${site}/blog

${ideas.map(fullIdea).join("\n\n")}
`;

// Optional directory, not a ranking signal or another commercial claim store.
if (process.argv.includes("--stdout")) process.stdout.write(process.argv.includes("--full") ? llmsFull : llms);
else {
  const distOnly = process.argv.includes("--dist-only");
  for (const [name, text] of [["llms.txt", llms], ["llms-full.txt", llmsFull]]) {
    if (!distOnly) writeFileSync(resolve(rootDir, "public", name), text);
    if (!process.argv.includes("--public-only") && existsSync(resolve(rootDir, "dist"))) writeFileSync(resolve(rootDir, "dist", name), text);
  }
  console.log("Generated llms.txt and llms-full.txt from indexed pages and their approved metadata.");
}
