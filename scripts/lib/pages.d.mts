/** Types for `pages.mjs`, so the test suite can read the same list the build does. */
export interface IndexedPage {
  path: string;
  title: string;
  description: string;
  headline?: string;
  claim?: string;
  still: string;
  /** ISO date of the revision the page itself shows, for the sitemap. */
  lastmod?: string;
  ogType?: string;
  keywords?: string;
  jsonLd?: Record<string, unknown>;
}
export const site: string;
/** Where an indexed page's Markdown copy is served: `/index.md` or `<path>.md`. */
export function mirrorPath(path: string): string;
export const staticPages: IndexedPage[];
export const stillForCategory: Record<string, string>;
export const answerStill: string;
export function plateWords(page: { title: string; headline?: string; claim?: string }): { headline: string; claim: string };
