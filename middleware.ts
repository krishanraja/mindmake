/**
 * Vercel Routing Middleware: counts AI crawler visits, and nothing else.
 *
 * It runs only on page paths and on .md and .txt files (the matcher below
 * leaves out /api, /assets, fonts, images, scripts and styles, and the private
 * link routes). For a request from a named AI crawler, with AEO_CRAWLER_TOKEN
 * set, it hands one count (host, path, bot) to Control Center after the
 * response, through `waitUntil`. It returns nothing, so every request, a
 * crawler's or a person's, gets exactly the response it would have had
 * without it. With the token unset it does nothing. The bot table and the
 * record are in src/lib/aiCrawlers.ts, tested in src/test/ai-crawlers.test.ts.
 */
import { recordCrawlerVisit } from "./src/lib/aiCrawlers";

export const config = {
  runtime: "nodejs",
  matcher: [
    "/",
    "/((?!api(?:/|$)|assets/|fonts/|l/|optout/|onboarding)[^.]*)",
    "/:path*.md",
    "/:path*.txt",
  ],
};

type Context = { waitUntil?: (promise: Promise<unknown>) => void };

export default function middleware(request: Request, context?: Context): void {
  try {
    const pending = recordCrawlerVisit(request, process.env);
    if (pending) context?.waitUntil?.(pending);
  } catch {
    // A count is never worth a failed page.
  }
}
