import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "fs";
import { dirname, resolve } from "path";
import sharp from "sharp";
import { fileURLToPath, pathToFileURL } from "url";
import { loadBlogPosts } from "./lib/blog-posts-loader.mjs";
import { loadAnswers } from "./lib/answers-loader.mjs";
import { builtKits, readyKitPages } from "./lib/kits-build.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(here, "..");
const distDir = resolve(rootDir, "dist");
const site = "https://mindmake.co";
const template = readFileSync(resolve(distDir, "index.html"), "utf8").replace(
  /<div id="root">[\s\S]*?<\/div>\s*<script type="module"/,
  '<div id="root"></div>\n    <script type="module"',
);

/* The four latin faces, preloaded.

   Measured cold on a throttled phone, the page painted at 1.06s in Helvetica
   and Georgia, then Archivo and Source Serif landed at 1.87s and reflowed the
   door copy 22px, then Newsreader landed at 2.02s and rewrapped the hero
   claim. The faces were the last thing the browser asked for, because it only
   learns about them after the 135KB render-blocking stylesheet has arrived and
   been parsed. A preload lets it ask at head-parse time, so the faces travel
   alongside the stylesheet rather than after it.

   Read from the built stylesheet rather than guessed, because Vite hashes the
   file names and the stylesheet is the one honest index of what the browser
   will request. Exactly four, or the build fails: a build that silently
   preloads nothing is the failure mode this exists to remove. `crossorigin` is
   load-bearing, because a font fetch is anonymous CORS and a preload without
   it is a second download of the same file. */
const viteManifestPath = resolve(distDir, ".vite/manifest.json");
if (!existsSync(viteManifestPath)) {
  throw new Error("dist/.vite/manifest.json is missing. `build.manifest` must stay on in vite.config.ts.");
}
const viteManifest = JSON.parse(readFileSync(viteManifestPath, "utf8"));
const entryStylesheets = new Set(viteManifest["index.html"]?.css ?? []);
// A route may also link a small, media-specific public stylesheet. Use the
// Vite entry from the manifest for both the font lookup and insertion order.
const entryStylesheetTag = [...template.matchAll(/<link\b[^>]*rel="stylesheet"[^>]*>/g)]
  .map(([tag]) => tag)
  .find(tag => [...entryStylesheets].some(file => tag.includes('href="/' + file + '"')));
if (!entryStylesheetTag) throw new Error("The Vite entry stylesheet is missing from dist/index.html.");
const stylesheetHref = entryStylesheetTag.match(/href="([^"]+)"/)[1];
const stylesheet = readFileSync(resolve(distDir, `.${stylesheetHref}`), "utf8");
const LATIN_FACE = /url\((["']?)([^)"']*(?:(?:archivo|newsreader|source-serif-4)-latin-wght-normal|ibm-plex-mono-latin-400-normal)[^)"']*\.woff2)\1\)/g;
const fontFiles = [...new Set([...stylesheet.matchAll(LATIN_FACE)].map((match) => match[2]))];
if (fontFiles.length !== 4) {
  throw new Error(`Expected four latin font files to preload and found ${fontFiles.length}: ${fontFiles.join(", ") || "none"}.`);
}
const fontPreloads = fontFiles
  .map((href) => `<link rel="preload" as="font" type="font/woff2" crossorigin href="${href}" />`)
  .join("\n    ");
/* After the inline ground and before the stylesheet link Vite appended. */
const shell = template.replace("</style>", `</style>\n    ${fontPreloads}`);

/* Each route's own stylesheet, in that route's head.

   Every route but `/` is a lazy import, so Vite puts its CSS in a chunk file
   and the runtime appends the link once the chunk loads. That is fine for a
   client-side navigation and wrong for a cold load: this script writes the
   whole page into dist/<route>/index.html, the browser paints it from the
   first byte, and until 24 September the only sheet in that head was the
   entry's. /ai-brain, /ai-gtm, /case-studies and /new-age-leadership were
   therefore served as complete documents carrying none of their own styling
   until the bundle booted, which is the unstyled flash visitors reported.

   Read from the build manifest rather than guessed, for the same reason the
   font preloads above are: Vite hashes these names. The sheets go immediately
   after the entry's, which is the order the runtime would have produced, so a
   rule that wins a tie today still wins it. Anything already in the entry
   sheet is skipped rather than linked twice. */

/* The lazy module behind each indexed route, from the route table in
   src/App.tsx. A route added there and indexed but not named here would lose
   its styling silently, so `moduleFor` throws instead of returning nothing. */
const staticRouteModules = {
  ...Object.fromEntries(readyKitPages.map(page => [page.path, "src/pages/Kits.tsx"])),
  "/brain-modules": "src/pages/Kits.tsx",
  "/brain-modules/download": "src/pages/KitDownload.tsx",
  "/": null,
  "/ai-brain": "src/pages/AiBrainLocked.tsx",
  "/new-age-leadership": "src/pages/NewAgeLeadership.tsx",
  "/blog": "src/pages/Blog.tsx",
  "/2-minute-ai-upgrade-toolkit": "src/pages/Toolkit.tsx",
  "/faq": "src/pages/Library.tsx",
  "/about": "src/pages/About.tsx",
  "/contact": "src/pages/Contact.tsx",
  "/privacy": "src/pages/Privacy.tsx",
  "/terms": "src/pages/Terms.tsx",
  "/feedback/dtd": "src/pages/DtdFeedback.tsx",
  "/alumni": "src/pages/Alumni.tsx",
  "/measure-your-ai-judgement": "src/pages/WhoDecided.tsx",
  "/confirm": "src/pages/Confirm.tsx",
  "/line": "src/pages/Line.tsx",
  "/404": "src/pages/NotFound.tsx",
};
const unmappedStaticRoutes = staticPages.map((page) => page.path).filter((path) => !(path in staticRouteModules));
if (unmappedStaticRoutes.length) {
  throw new Error(
    `scripts/prerender.mjs has no route module for: ${unmappedStaticRoutes.join(", ")}. `
    + "Name the lazy page module there, or stop indexing the route.",
  );
}
const moduleFor = (path) => {
  if (path in staticRouteModules) return staticRouteModules[path];
  if (path.startsWith("/brain-modules/")) return "src/pages/Kits.tsx";
  if (path.startsWith("/blog/")) return "src/pages/BlogPost.tsx";
  if (path.startsWith("/answers/")) return "src/pages/Answer.tsx";
  throw new Error(`scripts/prerender.mjs has no route module for ${path}.`);
};

/* A page's sheets are its chunk's plus every chunk it imports, because a
   stylesheet can come from a shared component rather than the page file. */
const stylesheetsFor = (moduleId) => {
  const sheets = [];
  const seen = new Set();
  const walk = (id) => {
    if (seen.has(id)) return;
    seen.add(id);
    const chunk = viteManifest[id];
    if (!chunk) throw new Error(`dist/.vite/manifest.json has no chunk for ${id}.`);
    for (const href of chunk.css ?? []) {
      if (!entryStylesheets.has(href) && !sheets.includes(href)) sheets.push(href);
    }
    for (const next of chunk.imports ?? []) walk(next);
  };
  walk(moduleId);
  return sheets;
};

/* The indexed pages, shared with the plate painter so the head and the share
   card are written from the same words; and the plates it painted. */
import { mirrorPath, staticPages } from "./lib/pages.mjs";
const plates = JSON.parse(readFileSync(resolve(rootDir, "src/content/socialPlates.json"), "utf8"));

const escapeHtml = (value) => String(value)
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&#39;");

const blogPosts = await loadBlogPosts(rootDir);

const articlePages = blogPosts.map((post) => ({
  path: `/blog/${post.slug}`,
  title: post.title,
  description: post.metaDescription,
  ogType: "article",
  ogImage: post.ogImage,
  jsonLd: {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.metaDescription,
    author: { "@type": "Person", name: post.author },
    publisher: { "@type": "Organization", name: "Mindmake", url: site },
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    mainEntityOfPage: { "@type": "WebPage", "@id": `${site}/blog/${post.slug}` },
  },
}));

/* The answer pages. Their structured data is built by the same function the
   page component passes to `SEO`, so the record in the served head and the one
   a client-side navigation writes cannot disagree: an Article with the liftable
   answer as its abstract, and the front matter's FAQ beside it in one graph. */
const { answers, answerPath, answerJsonLd, feedPath } = await loadAnswers(rootDir);
const answerPages = answers.map((answer) => ({
  path: answerPath(answer.slug),
  title: answer.title,
  description: answer.description,
  ogType: "article",
  jsonLd: answerJsonLd(answer),
}));

const pages = [...staticPages, ...articlePages, ...answerPages];

/* Unlisted pages: reachable by direct link, noindex, and kept out of the
   sitemap, llms.txt and social plates. They are still rendered here so the
   first paint is the page itself. Without this the host served them the
   prerendered homepage, which painted the homepage, hydrated on the wrong
   route and then swapped (reported on /feedback/dtd, 2026-11-02). */
const unlistedPages = [{ path: "/feedback/dtd" }, { path: "/alumni" }, { path: "/measure-your-ai-judgement" }, { path: "/confirm" }, { path: "/line" }, { path: "/brain-modules/download" },
  { path: "/brain-modules" }, ...builtKits.map(kit => ({ path: `/brain-modules/${kit.slug}` })),
];

/* The built server bundle. `npm run build` builds it immediately before this
   script runs; a stale one would silently prerender the previous commit's
   markup, so its absence is a failure rather than a fallback. */
const ssrEntry = resolve(rootDir, "dist-ssr/entry-server.js");
if (!existsSync(ssrEntry)) {
  throw new Error("dist-ssr/entry-server.js is missing. Run `npm run build:ssr` before prerendering.");
}
const { renderWithMetadata } = await import(pathToFileURL(ssrEntry).href);

/* Paths the route table in src/entry-server.tsx does not cover. Collected
   rather than thrown on immediately, so one run names all of them. */
const missingFromSsr = [];

function replaceMeta(html, attribute, key, content) {
  const tag = `<meta ${attribute}="${key}" content="${escapeHtml(content)}" />`;
  const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp(`<meta\\s+${attribute}=["']${escapedKey}["'][^>]*>`, "i");
  return pattern.test(html) ? html.replace(pattern, tag) : html.replace("</head>", `    ${tag}\n  </head>`);
}

function build(page, { unlisted = false } = {}) {
  const { body, metadata } = renderWithMetadata(page.path);
  if (unlisted) {
    if (!metadata || !metadata.noindex || metadata.canonical !== page.path) {
      throw new Error(`Unlisted route ${page.path} must render one matching, noindex SEO owner.`);
    }
  } else {
    if (!metadata || metadata.noindex || metadata.canonical !== page.path) {
      throw new Error(`Indexed route ${page.path} must render one matching, indexable SEO owner.`);
    }
    // The component owns the head. The page list owns inclusion and social art.
    // A stale list must fail rather than silently diverge from llms/social output.
    if (page.title !== metadata.title || page.description !== metadata.description) {
      throw new Error(`Metadata manifest is stale for ${page.path}; reconcile it with the approved component metadata.`);
    }
  }
  page = { ...page, ...metadata };
  const fullTitle = `${page.title} | Mindmake`;
  const canonicalUrl = `${site}${page.path}`;
  let html = shell.replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(fullTitle)}</title>`);
  html = replaceMeta(html, "name", "title", fullTitle);
  html = replaceMeta(html, "name", "description", page.description);
  html = replaceMeta(html, "property", "og:type", page.ogType || "website");
  html = replaceMeta(html, "property", "og:title", fullTitle);
  html = replaceMeta(html, "property", "og:description", page.description);
  html = replaceMeta(html, "property", "og:url", canonicalUrl);
  html = replaceMeta(html, "name", "twitter:title", fullTitle);
  html = replaceMeta(html, "name", "twitter:description", page.description);
  html = replaceMeta(html, "name", "twitter:url", canonicalUrl);
  if (page.keywords) html = replaceMeta(html, "name", "keywords", page.keywords);
  if (unlisted) html = replaceMeta(html, "name", "robots", "noindex, nofollow");
  /* The page's own social plate, painted from these same words by
     scripts/social-plates.mjs; the version in the URL changes when the words
     do, so a network that caches by URL fetches the repainted plate. */
  const plate = plates[page.path] ?? plates["/"];
  const plateUrl = page.ogImage ?? `${site}${plate.file}?v=${plate.version}`;
  const plateAlt = page.ogImage ? page.title : [plate.headline, plate.claim].filter(Boolean).join(" ");
  html = replaceMeta(html, "property", "og:image", plateUrl);
  html = replaceMeta(html, "property", "og:image:secure_url", plateUrl);
  html = replaceMeta(html, "property", "og:image:alt", plateAlt);
  html = replaceMeta(html, "name", "twitter:image", plateUrl);
  html = replaceMeta(html, "name", "twitter:image:alt", plateAlt);
  html = html.replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`);
  /* The answer feed, announced where the answers are listed and read, so a
     feed reader or crawler on those pages finds it without guessing. */
  if (page.path === "/blog" || page.path.startsWith("/answers/")) {
    html = html.replace("</head>", `    <link rel="alternate" type="application/atom+xml" title="Mindmake answers" href="${site}${feedPath}" />\n  </head>`);
  }
  /* The page's Markdown copy, written from this page's own <main> after the
     prerender by scripts/generate-markdown-mirrors.mjs. Indexed pages only:
     an unlisted page has no copy and is announced nowhere. */
  if (!unlisted) {
    html = html.replace("</head>", `    <link rel="alternate" type="text/markdown" href="${escapeHtml(`${site}${mirrorPath(page.path)}`)}" />\n  </head>`);
  }
  if (page.jsonLd) {
    html = html.replace("</head>", `    <script id="mindmake-page-jsonld" type="application/ld+json">${JSON.stringify(page.jsonLd).replaceAll("<", "\\u003c")}</script>\n  </head>`);
  }
  /* The page itself, rendered from the components at build time.

     This used to be a hand-written shell: every heading and paragraph as plain
     markup, styled to look like the first screen it was about to become. It did
     its job and it was a likeness, and three bugs came from it being a likeness
     rather than the thing. The last was a strip below the hero where the real
     page starts its next section on a raised ground and the shell had plain
     ink, which the entrance gate read as the page settling a second after it
     painted.

     Metadata was captured from this same render above. The collector changes
     no body markup; the browser still hydrates the original component tree.

     A route the server bundle does not cover leaves #root empty and loads as a
     single-page app, exactly as every retired route already does. */
  if (!body) missingFromSsr.push(page.path);

  /* The hero poster, preloaded from what this page renders.

     It is `fetchpriority="high"` on its own tag and still landed 650ms after
     the plate, because the tag is only discovered once the document is parsed
     and the stylesheet is in. It is read from the rendered body rather than
     named here, so a renamed asset or a page with no priority plate cannot
     leave a stale preload behind. Only the first priority plate is taken,
     which is the hero on every page that has one; a webp preload carries its
     type so a browser without webp ignores it and takes the jpg from the
     picture element as it does today. The wordmark and the mark used to be
     preloaded here as well; they are vectors written into the page now, and
     there is nothing to fetch.

     Case-insensitive, because React writes the attribute as `srcSet` in the
     server render and this pattern was written for `srcset`: from 3 to
     4 September 2026 it matched nothing, no page carried the preload, and
     the record said every page did. `src/test/first-screen.test.ts` now runs
     the same pattern over the real render of the homepage. */
  const preloads = [];
  const poster = body.match(/<source srcset="([^"]+)" type="image\/webp"[^>]*>\s*<img(?=[^>]*class="mm-plate-media")(?=[^>]*fetchpriority="high")[^>]*>|<video(?=[^>]*data-mm-poster="true")[^>]*poster="([^"]+)"[^>]*>/i);
  if (poster) preloads.push(`<link rel="preload" as="image" type="image/webp" fetchpriority="high" href="${poster[1] || poster[2]}" />`);
  if (preloads.length) {
    html = html.replace('<link rel="stylesheet"', `${preloads.join("\n    ")}\n    <link rel="stylesheet"`);
  }

  /* The homepage ground, before React.

     src/pages/Index.tsx puts `mm-homepage-active` on <html> and <body> in an
     effect, and src/components/homepage-release/page.css hangs the ink ground
     and `margin: 0` off it. On a cold load that class did not exist until React
     mounted, so the approved homepage ground arrived a frame or two after the
     markup it belongs to. The prerendered document already knows which page it
     is, so it can carry the class from the first byte; the effect then adds a
     class that is already there, which is a no-op, and a client-side
     navigation away still removes it. */
  if (page.path === "/") {
    // On a cold return from a Brain room Chromium decides whether to
    // animate before blocking stylesheets finish. Declare the same opt-in
    // as Index.tsx here too, ahead of the first linked sheet on / only.
    const grounded = html
      .replace('<html lang="en-GB">', '<html lang="en-GB" class="mm-homepage-active">')
      .replace("<body>", '<body class="mm-homepage-active">');
    if (grounded === html) {
      throw new Error("dist/index.html no longer carries the html and body tags the homepage ground is written onto.");
    }
    html = grounded.replace("<head>", "<head>\n    <style>@view-transition { navigation: auto; }</style>");
  }

  const routeModule = moduleFor(page.path);
  const routeStylesheets = routeModule ? stylesheetsFor(routeModule) : [];
  if (routeStylesheets.length) {
    const links = routeStylesheets.map((href) => `<link rel="stylesheet" crossorigin href="/${href}" />`);
    const linked = html.replace(entryStylesheetTag, `${entryStylesheetTag}\n    ${links.join("\n    ")}`);
    if (linked === html) {
      throw new Error(`Could not place the route stylesheets for ${page.path}: the entry stylesheet link was not found.`);
    }
    html = linked;
  }

  return html.replace('<div id="root"></div>', `<div id="root">${body}</div>`);

}

// The chooser is up to 235 CSS pixels tall per illustration. Include a
// double-density print of each at the end of / only, outside the React tree.
// No extra first-tap requests or image bytes in the shared site JS.
async function chooserArt(file, background) {
  const bytes = await sharp(resolve(distDir, "art", file))
    .resize({ height: 480 })
    .flatten({ background })
    // sharp 0.35 changed the default tuning to "iq", which at the same quality
    // number throws away more of the fine detail. "ssim" is what it was before.
    .avif({ quality: 54, chromaSubsampling: "4:4:4", effort: 6, tune: "ssim" })
    .toBuffer();
  return "data:image/avif;base64," + bytes.toString("base64");
}
const [eye, silk] = await Promise.all([
  chooserArt("start13-eye-1.webp", "#090d10"),
  chooserArt("start12-silk.webp", "#f7efdf"),
]);
const chooser = `<template id="mm-chooser-art" data-eye="${eye}" data-silk="${silk}"></template>`;

const renderedPaths = new Set();
for (const page of pages) {
  if (renderedPaths.has(page.path)) throw new Error(`Duplicate prerender path: ${page.path}`);
  renderedPaths.add(page.path);
  const html = build(page);
  if (page.path === "/") {
    writeFileSync(resolve(distDir, "index.html"), html.replace("</body>", chooser + "\n</body>"));
  } else {
    const out = resolve(distDir, page.path.slice(1));
    if (!existsSync(out)) mkdirSync(out, { recursive: true });
    writeFileSync(resolve(out, "index.html"), html);
  }
}

for (const page of unlistedPages) {
  if (renderedPaths.has(page.path)) throw new Error(`Unlisted path is also indexed: ${page.path}`);
  const out = resolve(distDir, page.path.slice(1));
  if (!existsSync(out)) mkdirSync(out, { recursive: true });
  writeFileSync(resolve(out, "index.html"), build(page, { unlisted: true }));
}

/* The host answers an address with no page from dist/404.html, status 404.
   Without that file it showed its own bare error (found 30 December 2026). */
writeFileSync(resolve(distDir, "404.html"), build({ path: "/404" }, { unlisted: true }));

/* A route the sitemap indexes and the server bundle does not render would ship
   an empty #root: the page would still work, as a single-page app, and would
   have quietly lost everything the prerender is for. The build fails on it for
   the same reason it fails when the prerender and sitemap route sets disagree. */
if (missingFromSsr.length) {
  throw new Error(
    `src/entry-server.tsx has no route for: ${missingFromSsr.join(", ")}. `
    + "Add them there, or stop indexing them.",
  );
}

const sitemap = readFileSync(resolve(distDir, "sitemap.xml"), "utf8");
const indexedPaths = [...sitemap.matchAll(/<loc>(https:\/\/mindmake\.co[^<]*)<\/loc>/g)]
  .map((match) => new URL(match[1]).pathname);
const missing = indexedPaths.filter((path) => !renderedPaths.has(path));
const unexpected = [...renderedPaths].filter((path) => !indexedPaths.includes(path));
if (missing.length || unexpected.length) {
  throw new Error(`Prerender and sitemap differ. Missing: ${missing.join(", ") || "none"}. Unexpected: ${unexpected.join(", ") || "none"}.`);
}

console.log(`Prerendered ${unlistedPages.length} unlisted page(s): ${unlistedPages.map((page) => page.path).join(", ")}`);
console.log(`Prerendered ${pages.length} indexed pages (${staticPages.length} pages + ${articlePages.length} articles + ${answerPages.length} answers)`);
