/**
 * A page's Markdown copy, made from the page itself.
 *
 * The input is the prerendered HTML a person is served; the output is the
 * <main> of that page as Markdown: the same words in the same order, with
 * headings, lists, links and quotes kept as Markdown. Nothing is written here
 * that is not on the page, and nothing is shown to a machine that a person
 * does not see. What a person does not see is dropped: markup marked
 * `aria-hidden="true"` (decoration), `hidden`, visually hidden screen reader
 * labels, scripts, styles, media and form controls.
 *
 * `visibleText` is the same walk with the structure taken out. The build and
 * src/test/markdown-mirrors.test.ts use it to prove every sentence of a copy
 * is on its page.
 */
import { JSDOM } from "jsdom";

const SKIP = new Set([
  "SCRIPT", "STYLE", "TEMPLATE", "NOSCRIPT", "SVG", "CANVAS", "VIDEO", "AUDIO",
  "IFRAME", "OBJECT", "EMBED", "IMG", "PICTURE", "SOURCE", "TRACK", "INPUT",
  "SELECT", "TEXTAREA", "OPTION", "HEAD", "LINK", "META",
]);
const VISUALLY_HIDDEN = /(?:^|\s)(?:sr-only|visually-hidden)(?:\s|$)/;
const BLOCK = new Set([
  "ADDRESS", "ARTICLE", "ASIDE", "BLOCKQUOTE", "DD", "DETAILS", "DIALOG", "DIV",
  "DL", "DT", "FIELDSET", "FIGCAPTION", "FIGURE", "FOOTER", "FORM", "H1", "H2",
  "H3", "H4", "H5", "H6", "HEADER", "HGROUP", "HR", "LI", "MAIN", "NAV", "OL",
  "P", "PRE", "SECTION", "SUMMARY", "TABLE", "TBODY", "TD", "TFOOT", "TH",
  "THEAD", "TR", "UL", "LEGEND",
]);

/* The homepage release writes its desktop and phone layouts side by side and
   its stylesheet shows one: `.r3-variant{display:none}` with the desktop
   variant shown at desktop widths (src/components/homepage-release/page.css).
   The copy is the desktop reading, so the other variant is not read twice. */
const hiddenByStylesheet = (classes) => /(?:^|\s)r3-variant(?:\s|$)/.test(classes)
  && !/(?:^|\s)(?:preview|device)-desktop(?:\s|$)/.test(classes);

/** Whether a person sees this element at all. */
export function isHidden(element) {
  if (SKIP.has(element.tagName.toUpperCase())) return true;
  if (element.hasAttribute("hidden")) return true;
  if (element.getAttribute("aria-hidden") === "true") return true;
  if (element.tagName === "DIALOG" && !element.hasAttribute("open")) return true;
  const classes = element.getAttribute("class") || "";
  if (VISUALLY_HIDDEN.test(classes) || hiddenByStylesheet(classes)) return true;
  const style = (element.getAttribute("style") || "").replace(/\s+/g, "").toLowerCase();
  return style.includes("display:none") || style.includes("visibility:hidden");
}

const collapse = (text) => text.replace(/\s+/g, " ");

/* Words that end where a capitalised label element begins
   (`live.<small>Result on the record</small>`, set on its own line by the
   stylesheet) are two words on the page, never one. */
const labelGap = (before, part) => /[\p{Ll}.!?:;,)\u201d"]$/u.test(before) && /^\p{Lu}/u.test(part);

/* Two elements written edge to edge (`<b>Build your</b><span>AI brain</span>`)
   are laid out apart by the stylesheet, so their words are kept apart here. */
function joinChildren(node, render) {
  let text = "";
  let previous = null;
  for (const child of node.childNodes) {
    const part = render(child);
    if (previous?.nodeType === 1 && child.nodeType === 1 && part && !/\s$/.test(text) && !/^\s/.test(part)) text += " ";
    else if (previous?.nodeType === 3 && child.nodeType === 1 && labelGap(text, part)) text += " ";
    text += part;
    if (child.nodeType === 1 && !part) continue;
    previous = child;
  }
  return text;
}

/** The words of an inline run, with links kept as Markdown links. */
function inline(node, base) {
  if (node.nodeType === 3) return collapse(node.nodeValue);
  if (node.nodeType !== 1 || isHidden(node)) return "";
  if (node.tagName === "BR") return "\n";
  const inner = joinChildren(node, (child) => inline(child, base));
  const spaced = BLOCK.has(node.tagName) ? ` ${inner} ` : inner;
  if (node.tagName === "A") {
    const href = node.getAttribute("href");
    const text = collapse(inner).trim();
    if (!text || !href || /^javascript:/i.test(href)) return spaced;
    let url;
    try { url = new URL(href, base).href; } catch { return spaced; }
    return ` [${text}](${url}) `;
  }
  return spaced;
}

/** Tidy an inline run into one paragraph, and keep a marker-looking start literal. */
function paragraph(text) {
  const lines = text.split("\n").map((line) => collapse(line).trim()).filter(Boolean);
  return lines
    .map((line) => line.replace(/^(#{1,6}\s|[-+*]\s|>|\d+[.)]\s)/, "\\$1"))
    .join("\n")
    .replace(/\s+([.,;:!?])(?=\s|$)/g, "$1");
}

/** The blocks of a container, as Markdown blocks in document order. */
function blocks(container, base, depth = 0) {
  const out = [];
  let buffer = "";
  const flush = () => {
    const text = paragraph(buffer);
    if (text) out.push(text);
    buffer = "";
  };
  let afterElement = false;
  for (const node of container.childNodes) {
    if (node.nodeType === 3) { buffer += node.nodeValue; afterElement = false; continue; }
    if (node.nodeType !== 1 || isHidden(node)) continue;
    const tag = node.tagName;
    if (!BLOCK.has(tag)) {
      // An inline element that wraps blocks (a card that is one link) is
      // still one run of words; its blocks are separated by a space.
      const part = inline(node, base);
      if (!part) continue;
      if (afterElement && !/\s$/.test(buffer) && !/^\s/.test(part)) buffer += " ";
      else if (!afterElement && labelGap(buffer, part)) buffer += " ";
      buffer += part;
      afterElement = true;
      continue;
    }
    afterElement = false;
    flush();
    if (/^H[1-6]$/.test(tag)) {
      const text = paragraph(inline(node, base)).replace(/\n/g, " ");
      if (text) out.push(`${"#".repeat(Number(tag[1]))} ${text.replace(/^\\/, "")}`);
    } else if (tag === "UL" || tag === "OL") {
      const items = [];
      let n = 1;
      for (const item of node.children) {
        if (item.tagName !== "LI" || isHidden(item)) continue;
        const marker = tag === "OL" ? `${n++}.` : "-";
        const body = blocks(item, base, depth + 1);
        if (!body.length) continue;
        const pad = " ".repeat(marker.length + 1);
        const [first, ...rest] = body.join("\n\n").split("\n");
        items.push([`${marker} ${first}`, ...rest.map((line) => (line ? pad + line : line))].join("\n"));
      }
      if (items.length) out.push(items.join("\n"));
    } else if (tag === "BLOCKQUOTE") {
      const body = blocks(node, base, depth + 1);
      if (body.length) out.push(body.join("\n\n").split("\n").map((line) => (line ? `> ${line}` : ">")).join("\n"));
    } else if (tag === "PRE") {
      const text = node.textContent.replace(/\n+$/, "");
      if (text.trim()) out.push(`\`\`\`\n${text}\n\`\`\``);
    } else if (tag === "TR") {
      const cells = [...node.children].filter((cell) => !isHidden(cell)).map((cell) => paragraph(inline(cell, base)).replace(/\n/g, " ")).filter(Boolean);
      if (cells.length) out.push(cells.join(" | "));
    } else if (tag === "HR") {
      continue;
    } else {
      out.push(...blocks(node, base, depth + 1));
    }
  }
  flush();
  return out;
}

/** The page's <main>, from a full HTML document. Throws if there is not exactly one. */
function mainOf(html) {
  const { document } = new JSDOM(html).window;
  const mains = document.querySelectorAll("main");
  if (mains.length !== 1) throw new Error(`Expected one <main>, found ${mains.length}.`);
  return { document, main: mains[0] };
}

/**
 * The Markdown copy of a page. `url` is the page's canonical URL, used to make
 * links absolute and named in the front matter with the page's own <title>.
 */
export function htmlToMarkdown(html, url) {
  const { document, main } = mainOf(html);
  const body = blocks(main, url).join("\n\n");
  const title = collapse(document.title || "").trim();
  return `---\ntitle: ${JSON.stringify(title)}\nurl: ${url}\n---\n\n${body}\n`;
}

/** The words a person sees in the page's <main>, with no structure. */
export function visibleText(html) {
  const { main } = mainOf(html);
  const walk = (node) => {
    if (node.nodeType === 3) return node.nodeValue;
    if (node.nodeType !== 1 || isHidden(node)) return "";
    const inner = joinChildren(node, walk);
    return BLOCK.has(node.tagName) || node.tagName === "BR" ? ` ${inner} ` : inner;
  };
  return collapse(walk(main)).trim();
}

/** A copy's words, with the Markdown and the front matter taken out. */
export function markdownWords(markdown) {
  return markdown
    .replace(/^---\n[\s\S]*?\n---\n/, "")
    .replace(/^```.*$/gm, "")
    .replace(/\[([^\]]*)\]\((?:[^()\s]|\([^()\s]*\))*\)/g, "$1")
    .replace(/^(?:\s*(?:>\s?|-\s|\d+\.\s|#{1,6}\s))*/gm, "")
    .replace(/\\(.)/g, "$1");
}

/**
 * The sentences of a copy that are not on its page, comparing with all
 * whitespace removed, since Markdown and HTML space blocks differently.
 * Also fails when the sentences are on the page in a different order.
 */
export function wordsNotOnPage(markdown, html) {
  const squash = (text) => text.replace(/\s+/g, "");
  const page = squash(visibleText(html));
  const sentences = markdownWords(markdown)
    .split(/\n+|(?<=[.!?])\s+/)
    .map((sentence) => sentence.trim())
    .filter(Boolean);
  const missing = [];
  let from = 0;
  for (const sentence of sentences) {
    const at = page.indexOf(squash(sentence), from);
    if (at === -1) missing.push(sentence);
    else from = at;
  }
  return { sentences: sentences.length, missing };
}
