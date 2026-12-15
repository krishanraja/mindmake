/** Types for `markdown-mirror.mjs`, so the test suite runs the same code the build does. */
export function isHidden(element: Element): boolean;
export function htmlToMarkdown(html: string, url: string): string;
export function visibleText(html: string): string;
export function markdownWords(markdown: string): string;
export function wordsNotOnPage(markdown: string, html: string): { sentences: number; missing: string[] };
