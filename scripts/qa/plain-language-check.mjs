#!/usr/bin/env node
/**
 * The words a visitor sees carry no internal shorthand and no em dash.
 *
 *   npm run build && npm run qa:plain-language
 *
 * It reads three places:
 *  - every page the build wrote to dist/, which must include every page named
 *    in scripts/lib/pages.mjs: its text, title, description, alt text and
 *    accessible labels;
 *  - the llms files and offer.json the build wrote for machines;
 *  - the strings in the live source reached from src/main.tsx, because the
 *    brief, the note and the audit are drawn by script after a click and are
 *    in no prerendered page.
 *
 * Until December 2026 it read two retired prototypes and could not see the
 * site. The rules came from there and are unchanged: the shorthand list, no em
 * dash, and a choice a reader picks says what it acts on in at least four
 * words and at most 48 characters, no two alike. The choices are now the
 * brief's own, PRESSURE_IDS in src/components/mindmake/leadDelivery.ts. The
 * rules about the layout of the retired AI Brain graph went with it.
 *
 * What it cannot see: words the server writes (the brief itself and the
 * emails, held by src/test/brief-deep-read-core.test.ts and
 * src/test/brief-deep-in-emails.test.ts) and words inside the two Brain rooms'
 * bundled scripts in public/art/.
 */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { JSDOM } from "jsdom";
import ts from "typescript";
import { staticPages } from "../lib/pages.mjs";

const root = resolve(import.meta.dirname, "../..");
const at = process.argv.indexOf("--dist");
const dist = resolve(root, at === -1 ? "dist" : process.argv[at + 1]);

const FORBIDDEN = [
  "Keep the seat",
  "Meter the work",
  "Price the result",
  "Keep website-first",
  "Syndicate the catalogue",
  "Build for agent buying",
  "Keep the spec gate",
  "Prototype before commitment",
  "Prototype against evidence",
  "Protect the page",
  "License the evidence",
  "Build the intelligence product",
  "Lead with features",
  "Name the completed job",
  "Prove the operating model",
  "Start with either",
  "Three things you know at the end",
  "Inspect the meaning, not just the answer",
];

/* Approved live copy a rule would refuse. The copy wins. An entry that no
   longer matches anything fails, so the list cannot outlive its reason. */
const EXCEPTIONS = [
  {
    rule: "choice-length",
    text: "I keep searching for things I should already know",
    reason: "49 characters, one over. Approved live wording of the brief's choices on /ai-brain; recorded 2026-12-24.",
  },
];

/** What one run of words breaks, as {rule, text, message}. */
function wordProblems(text) {
  const flat = text.replace(/\s+/g, " ");
  const found = FORBIDDEN
    .filter((phrase) => flat.toLowerCase().includes(phrase.toLowerCase()))
    .map((phrase) => ({ rule: "shorthand", text: phrase, message: `unexplained shorthand: ${phrase}` }));
  const dash = flat.indexOf("\u2014");
  if (dash !== -1) {
    const near = flat.slice(Math.max(0, dash - 40), dash + 40).trim();
    found.push({ rule: "em-dash", text: near, message: `em dash: "${near}"` });
  }
  return found;
}

const SILENT = new Set(["SCRIPT", "STYLE", "TEMPLATE"]);
const SPOKEN = ["alt", "aria-label", "placeholder", "title"];

/** Every word a page can show or speak, including what a click uncovers. */
function pageWords(html) {
  const { document } = new JSDOM(html).window;
  const words = [];
  const walk = (node) => {
    if (node.nodeType === 3) { words.push(node.nodeValue); return; }
    if (node.nodeType !== 1 || SILENT.has(node.tagName.toUpperCase())) return;
    for (const name of SPOKEN) if (node.hasAttribute(name)) words.push(` ${node.getAttribute(name)} `);
    if (node.tagName === "META" && /description|title/i.test(node.getAttribute("name") ?? node.getAttribute("property") ?? "")) words.push(` ${node.getAttribute("content") ?? ""} `);
    words.push(" ");
    node.childNodes.forEach(walk);
    words.push(" ");
  };
  walk(document.documentElement);
  return words.join("");
}

/** What a list of choices breaks. */
function choiceProblems(labels) {
  const problems = [];
  for (const label of labels) {
    if (label.trim().split(/\s+/).length < 4) problems.push({ rule: "choice-words", text: label, message: `choice lacks its object or consequence: ${label}` });
    if (label.length > 48) problems.push({ rule: "choice-length", text: label, message: `choice is too long for a control: ${label}` });
  }
  if (new Set(labels.map((label) => label.toLowerCase())).size !== labels.length) problems.push({ rule: "choice-unique", text: labels.join(" | "), message: "two choices read the same" });
  return problems;
}

const parse = (path, source) => ts.createSourceFile(path, source, ts.ScriptTarget.Latest, true, path.endsWith("x") ? ts.ScriptKind.TSX : undefined);

/* JSX keeps an entity as typed: `&mdash;` reaches a visitor as a dash, and the parser hands it over undecoded. */
const drawn = (text) => new JSDOM(`<textarea>${text.replaceAll("<", "&lt;")}</textarea>`).window.document.querySelector("textarea").value;

/** The strings and JSX text of a source file, comments left out, and what it imports. */
function sourceWords(path, source) {
  const file = parse(path, source);
  const words = [], imports = [];
  const visit = (node) => {
    if ((ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) && node.moduleSpecifier) { imports.push(node.moduleSpecifier.text); return; }
    if (ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword && node.arguments[0] && ts.isStringLiteralLike(node.arguments[0])) imports.push(node.arguments[0].text);
    const text = ts.isStringLiteralLike(node) || ts.isJsxText(node) || ts.isTemplateHead(node) || ts.isTemplateMiddleOrTemplateTail(node) ? node.text : "";
    const jsx = ts.isJsxText(node) || (node.parent && ts.isJsxAttribute(node.parent));
    if (/[a-z]/i.test(text)) words.push({ text: jsx && text.includes("&") ? drawn(text) : text, line: file.getLineAndCharacterOfPosition(node.getStart()).line + 1 });
    ts.forEachChild(node, visit);
  };
  visit(file);
  return { words, imports };
}

function resolveImport(from, name) {
  const base = name.startsWith("@/") ? join(root, "src", name.slice(2)) : name.startsWith(".") ? resolve(dirname(from), name) : null;
  if (!base) return null;
  return ["", ".ts", ".tsx", ".js", ".mjs", "/index.ts", "/index.tsx"].map((end) => base + end).find((path) => /\.(?:[mc]?js|tsx?)$/.test(path) && existsSync(path)) ?? null;
}

function liveSources() {
  const seen = new Map(), queue = [join(root, "src/main.tsx")];
  while (queue.length) {
    const path = queue.pop();
    if (seen.has(path)) continue;
    const { words, imports } = sourceWords(path, readFileSync(path, "utf8"));
    seen.set(path, words);
    for (const name of imports) { const next = resolveImport(path, name); if (next) queue.push(next); }
  }
  return seen;
}

function briefChoices() {
  const path = join(root, "src/components/mindmake/leadDelivery.ts");
  const labels = [];
  const visit = (node) => {
    if (ts.isVariableDeclaration(node) && node.name.getText() === "PRESSURE_IDS") {
      const value = ts.isAsExpression(node.initializer) ? node.initializer.expression : node.initializer;
      for (const property of value.properties) labels.push(property.name.text);
    }
    ts.forEachChild(node, visit);
  };
  visit(parse(path, readFileSync(path, "utf8")));
  return labels;
}

function run() {
  const failures = [], used = new Set();
  const report = (where, problems) => {
    for (const problem of problems) {
      const exception = EXCEPTIONS.find((item) => item.rule === problem.rule && item.text === problem.text);
      if (exception) used.add(exception);
      else failures.push(`${where}: ${problem.message}`);
    }
  };

  if (!existsSync(dist)) { console.error(`${relative(root, dist) || dist} does not exist. Run npm run build first: this check reads the built pages.`); process.exit(1); }
  const files = readdirSync(dist, { recursive: true }).map(String);
  const pages = files.filter((name) => name.endsWith(".html"));
  for (const { path } of staticPages) {
    const file = path === "/" ? "index.html" : `${path.slice(1)}/index.html`;
    if (!pages.includes(file)) failures.push(`${path}: indexed in scripts/lib/pages.mjs and not in the build`);
  }
  let characters = 0;
  for (const name of pages) {
    const words = pageWords(readFileSync(join(dist, name), "utf8"));
    characters += words.length;
    report(name, wordProblems(words));
  }
  const machine = ["llms.txt", "llms-full.txt", ".well-known/offer.json"];
  for (const name of machine) {
    if (!files.includes(name)) failures.push(`${name}: not in the build`);
    else report(name, wordProblems(readFileSync(join(dist, name), "utf8")));
  }

  const sources = liveSources();
  for (const [path, words] of sources) for (const { text, line } of words) report(`${relative(root, path)}:${line}`, wordProblems(text));

  const choices = briefChoices();
  if (!choices.length) failures.push("the brief's choices were not found in leadDelivery.ts");
  report("the brief's choices", choiceProblems(choices));

  for (const exception of EXCEPTIONS) if (!used.has(exception)) failures.push(`exception no longer needed, remove it: ${exception.rule}, "${exception.text}"`);

  /* Negative controls: the same functions must refuse a planted page, a
     planted component and planted choices, and must pass a clean page. */
  const planted = pageWords('<title>x</title><main><p>First <b>price</b> the result.</p><img alt="A page \u2014 with a dash"><script>"Keep the seat"</script></main>');
  const controls = [
    ["a shorthand phrase split across tags", wordProblems(planted).some((p) => p.text === "Price the result")],
    ["an em dash in alt text", wordProblems(planted).some((p) => p.rule === "em-dash")],
    ["a script is not page text", !wordProblems(planted).some((p) => p.text === "Keep the seat")],
    ["a clean page", !wordProblems(pageWords("<main><p>Build your AI brain.</p></main>")).length],
    ["a planted component", sourceWords("a.tsx", "// Keep the seat\nexport const A = () => <p>Meter the work</p>;").words.flatMap((w) => wordProblems(w.text)).map((p) => p.text).join() === "Meter the work"],
    ["an em dash typed as an entity", ["&mdash;", "&#8212;", "&#x2014;"].every((dash) => [`<p>Yes ${dash} no</p>`, `<img alt="Yes ${dash} no" />`]
      .every((jsx) => sourceWords("a.tsx", `export const A = () => ${jsx};`).words.some((w) => wordProblems(w.text).some((p) => p.rule === "em-dash"))))],
    ["planted choices", choiceProblems(["Protect it", "Protect it", "A choice that runs on for much longer than any button should"]).length === 4],
  ];
  for (const [name, held] of controls) if (!held) failures.push(`negative control did not hold: ${name}`);

  console.log(JSON.stringify({
    artifact: "plain-language-contract",
    pages: pages.length,
    indexedPages: staticPages.length,
    characters,
    machineFiles: machine,
    liveSourceFiles: sources.size,
    briefChoices: choices.length,
    exceptions: EXCEPTIONS,
    negativeControls: controls.length,
    failures,
  }, null, 2));
  if (failures.length) process.exitCode = 1;
}

run();
