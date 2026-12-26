#!/usr/bin/env node
/**
 * From one approved kit to one answer page at the address the kit names.
 *
 * A kit is the answers engine's private instruction for one buyer question
 * (answers-engine docs/packet.schema.json, $defs.kit). This writes no words of
 * its own. It starts a draft with the kit's question, address and headings,
 * and later puts the finished draft in src/content/answers/, where a merge
 * publishes it. Krish's yes to the kit comes before the first step, and his
 * read of the page comes before the merge (01_CANON.md, "The answer pages").
 *
 *   node scripts/answer-from-kit.mjs start --kit <kit.json> --draft <draft.md>
 *   node scripts/answer-from-kit.mjs place --kit <kit.json> --draft <draft.md>
 *
 * This repository is public, so the kit and the draft must sit outside it, and
 * nothing printed here carries a word of either: a refusal names the field.
 */
import { existsSync, readFileSync, realpathSync, writeFileSync } from "node:fs";
import { basename, dirname, isAbsolute, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { parseAnswerFile } from "../src/lib/answerFormat.ts";

const SITE_HOST = "mindmake.co";
const TO_WRITE = "TO WRITE";
const ANSWERS = "src/content/answers";
const words = (text) => text.split(/\s+/).filter(Boolean).length;
const isText = (value) => typeof value === "string" && value.trim() !== "";

/** Where the kit says the page goes, or the reason it cannot go there. */
export function addressOf(kit) {
  if (!kit || typeof kit !== "object" || kit.v !== 1) throw new Error("the kit is not a version 1 kit");
  if (kit.product_slug !== "mindmake") throw new Error("the kit is for another product");
  if (!isText(kit.question) || /[\r\n]/.test(kit.question)) throw new Error("the kit's question is missing or runs over lines");
  if (!isText(kit.title) || /[\r\n]/.test(kit.title)) throw new Error("the kit's title is missing or runs over lines");
  if (!Array.isArray(kit.h2s) || !kit.h2s.every((h2) => isText(h2) && !/[\r\n]/.test(h2))) throw new Error("the kit's h2s are not a list of headings");
  const target = kit.target ?? {};
  if (target.kind === "off_site_only") throw new Error("the kit asks for no page on our site");
  if (target.kind !== "new_page" && target.kind !== "update_page") throw new Error("the kit's target.kind is not known here");
  let path = target.suggested_path;
  if (target.url !== null && target.url !== undefined) {
    let url;
    try { url = new URL(target.url); } catch { throw new Error("the kit's target.url is not an address"); }
    if (url.origin !== `https://${SITE_HOST}` || url.search || url.hash || url.username || url.password) throw new Error(`the kit's target.url is not a plain https page on ${SITE_HOST}`);
    path = url.pathname;
  } else if (target.host !== SITE_HOST) throw new Error(`the kit's target.host is not ${SITE_HOST}`);
  const slug = /^\/answers\/([a-z0-9]+(?:-[a-z0-9]+)*)$/.exec(path ?? "")?.[1];
  if (!slug) throw new Error("the kit's page is not an answer page: change that page by hand");
  return { slug, isNew: target.kind === "new_page" };
}

const scalar = (value) => `"${value.trim()}"`;

/** A draft holding what the kit decides, with every word still to write marked. */
export function startDraft(kit, today) {
  const { slug, isNew } = addressOf(kit);
  if (!isNew) throw new Error("the kit changes a page that exists: copy that page out as the draft, change it, then place it");
  const h2s = kit.h2s.length ? kit.h2s : [TO_WRITE];
  return `---
title: ${scalar(kit.title)}
slug: ${scalar(slug)}
description: "${TO_WRITE}"
answer: "${TO_WRITE}: 40 to 60 words in two or three sentences, answering the question on their own"
claim: "${TO_WRITE}"
target_query: ${scalar(kit.question)}
published_at: "${today}"
category: "${TO_WRITE}"
first_party:
  - "${TO_WRITE}"
faq:
  - q: "${TO_WRITE}"
    a: "${TO_WRITE}"
  - q: "${TO_WRITE}"
    a: "${TO_WRITE}"
---

${h2s.map((h2) => `## ${h2.trim()}\n\n${TO_WRITE}`).join("\n\n")}
`;
}

/**
 * The finished draft, checked against its kit. `current` is the page now at
 * that address, or null. Returns the slug to file it under.
 */
export function checkDraft(kit, draft, current) {
  const { slug, isNew } = addressOf(kit);
  if (draft.includes(TO_WRITE)) throw new Error(`the draft still has words marked ${TO_WRITE}`);
  let page;
  /* The parser quotes the line it refuses. That line is private until the merge. */
  try { page = parseAnswerFile(draft, `${slug}.md`); } catch { throw new Error("the draft is not a valid answer page, or its slug is not the kit's address (src/lib/answerFormat.ts holds the format)"); }
  if (page.targetQuery !== kit.question.trim()) throw new Error("the draft's target_query is not the kit's question, word for word");
  const length = words(page.answer);
  if (length < 40 || length > 60) throw new Error(`the draft's answer is ${length} words, and a kit's answer is 40 to 60`);
  const sentences = page.answer.split(/(?<=[.!?])\s+/).length;
  if (sentences < 2 || sentences > 3) throw new Error(`the draft's answer has ${sentences} sentence(s), and it needs two or three`);
  if (isNew && current !== null) throw new Error("a page is already at the kit's address");
  if (!isNew) {
    if (current === null) throw new Error("the kit changes a page that is not there");
    const before = parseAnswerFile(current, `${slug}.md`);
    if (page.publishedAt !== before.publishedAt) throw new Error("published_at changed: keep the first date");
    if (!page.updatedAt || page.updatedAt <= (before.updatedAt ?? before.publishedAt)) throw new Error("a changed page needs a later updated_at");
  }
  return slug;
}

/** True when the path, with links followed, is inside the repository. */
export function isInside(root, path) {
  const real = resolve(realpathSync(dirname(resolve(path))), basename(path));
  const from = relative(realpathSync(root), existsSync(real) ? realpathSync(real) : real);
  return !(from === ".." || from.startsWith(`..${sep}`) || isAbsolute(from));
}

function run(args) {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
  const flag = (name) => { const at = args.indexOf(`--${name}`); return at === -1 ? undefined : args[at + 1]; };
  const [step] = args;
  const kitPath = flag("kit");
  const draftPath = flag("draft");
  if (!["start", "place"].includes(step) || !kitPath || !draftPath) throw new Error("say start or place, then --kit <file> and --draft <file>");
  for (const [name, path] of [["kit", kitPath], ["draft", draftPath]]) {
    if (!existsSync(dirname(resolve(path)))) throw new Error(`the ${name}'s folder does not exist`);
    if (isInside(root, path)) throw new Error(`the ${name} is private: keep it outside this public repository`);
  }
  let kit;
  try { kit = JSON.parse(readFileSync(kitPath, "utf8")); } catch { throw new Error("the kit could not be read as JSON"); }

  if (step === "start") {
    if (existsSync(draftPath)) throw new Error("the draft already exists");
    writeFileSync(draftPath, startDraft(kit, new Date().toISOString().slice(0, 10)));
    return "Draft started. Write every part marked TO WRITE from 00, 01 and 04, then place it.";
  }
  const pageOf = (slug) => resolve(root, ANSWERS, `${slug}.md`);
  const file = pageOf(addressOf(kit).slug);
  if (!existsSync(draftPath)) throw new Error("the draft does not exist");
  const draft = readFileSync(draftPath, "utf8").replace(/\r\n/g, "\n");
  writeFileSync(pageOf(checkDraft(kit, draft, existsSync(file) ? readFileSync(file, "utf8") : null)), draft);
  return `Page placed in ${ANSWERS}. Paint its share picture (npm run social-plates -- --route=<its address>), run the build and the gates, and open a pull request labelled keep: Krish reads it before it merges.`;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try { console.log(run(process.argv.slice(2))); } catch (error) { console.error(`Refused: ${error.message}.`); process.exitCode = 1; }
}
