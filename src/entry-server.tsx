import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Suspense } from "react";
import { renderToString } from "react-dom/server";
import { Route, Routes, StaticRouter } from "react-router-dom";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { SEOCollector, type SEOProps } from "@/lib/seoCollector";
import { PageLoading, RouteConsent, ScrollToLocation } from "@/App";
import { RouteTransitions } from "@/components/RouteTransitions";
import { LineBreaks } from "@/components/LineBreaks";

/* Eagerly, and this is the whole reason this file exists rather than reusing
   App.tsx directly. `App` loads every page but the homepage through
   `React.lazy`, and `renderToString` cannot render a boundary that suspends: it
   throws rather than waiting. The client keeps `lazy` and `BrowserRouter`
   exactly as they are, so nothing about the shipped bundle changes shape. */
import Index from "./pages/Index";
import AiBrain from "./pages/AiBrainLocked";
import NewAgeLeadership from "./pages/NewAgeLeadership";
import Blog from "./pages/Blog";
import Toolkit from "./pages/Toolkit";
import BlogPost from "./pages/BlogPost";
import Questions from "./pages/Library";
import About from "./pages/About";
import Answer from "./pages/Answer";
import Contact from "./pages/Contact";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import Alumni from "./pages/Alumni";
import DtdFeedback from "./pages/DtdFeedback";
import Kits from "./pages/Kits";
import KitDownload from "./pages/KitDownload";
import WhoDecided from "./pages/WhoDecided";
import Confirm from "./pages/Confirm";
import Line from "./pages/Line";
import NotFound from "./pages/NotFound";

/**
 * The pages, rendered to HTML at build time.
 *
 * The site used to ship a hand-written shell: every heading and paragraph as
 * plain markup, styled to look like the first screen it was about to become. It
 * did its job, and it was a likeness. Three separate bugs came from it being a
 * likeness rather than the thing, the last of which was a strip below the hero
 * where the real page starts its next section on a raised ground and the shell
 * had plain ink, measured as the page settling a second after it painted.
 *
 * This renders the components instead, so first paint is the page. What the
 * shell was for is unchanged and better served: a crawler that runs nothing
 * still gets every word, and now in the real layout.
 *
 * The build captures the page's own SEO props during this same render. The
 * prerender writes them into the head, so initial HTML and client navigation
 * cannot maintain competing titles, descriptions or structured data.
 */

/* Routes rather than a component per path, because `/blog/:slug` reads
   `useParams`, and a page rendered outside a matching Route gets an empty
   params object and renders the wrong post. The set matches the paths
   `scripts/prerender.mjs` emits; `src/test/ssg-routes.test.ts` holds the two
   together, in the same shape as the existing prerender-and-sitemap check. */
function SiteRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/ai-brain" element={<AiBrain />} />
      <Route path="/measure-your-ai-judgement" element={<WhoDecided />} />
      <Route path="/brain-modules" element={<Kits />} />
      <Route path="/brain-modules/download" element={<KitDownload />} />
      <Route path="/kits/download" element={<KitDownload />} />
      <Route path="/brain-modules/:slug" element={<Kits />} />
      <Route path="/new-age-leadership" element={<NewAgeLeadership />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/2-minute-ai-upgrade-toolkit" element={<Toolkit />} />
      <Route path="/blog/:slug" element={<BlogPost />} />
      <Route path="/faq" element={<Questions />} />
      <Route path="/about" element={<About />} />
      {/* `/answers/:slug` reads `useParams` for the same reason `/blog/:slug`
          does, so it is a route here rather than a component per path. */}
      <Route path="/answers/:slug" element={<Answer />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/terms" element={<Terms />} />
      <Route path="/alumni" element={<Alumni />} />
      <Route path="/feedback/dtd" element={<DtdFeedback />} />
      <Route path="/confirm" element={<Confirm />} />
      <Route path="/line" element={<Line />} />
      {/* Written to dist/404.html, which the host serves, with a real 404
          status, for every address that has no page. */}
      <Route path="/404" element={<NotFound />} />
    </Routes>
  );
}

/**
 * One route's markup, or an empty string if this build does not cover it.
 *
 * An empty string is a real answer rather than a failure: the caller leaves
 * `#root` empty and the page loads exactly as a single-page app, which is what
 * every un-prerendered route already does.
 *
 * A fresh QueryClient per render, so no cache leaks from one page into the
 * next during a build that renders twenty-one of them in a row.
 */
export function render(path: string): string {
  return renderWithMetadata(path).body;
}

export function renderWithMetadata(path: string): { body: string; metadata: SEOProps | null } {
  let metadata: SEOProps | null = null;
  let metadataCount = 0;
  const body = renderToString(
    <SEOCollector.Provider value={value => { metadata = value; metadataCount += 1; }}>
    <QueryClientProvider client={new QueryClient()}>
      <StaticRouter location={path}>
        {/* Every wrapper `App` has, in `App`'s order, and this is the part that
            has to stay in step rather than merely look similar. React writes a
            pair of comment nodes around a Suspense boundary and looks for them
            again at hydration; the first version of this file had no
            `<Suspense>`, so the client's tree opened with a marker the server
            had never written and every prerendered page failed to hydrate on
            its first node, switching the whole root to client rendering. That
            is the glitch this work exists to remove, and it was invisible
            because React's production errors are numbered rather than named.

            `src/test/ssg-hydration.test.ts` renders both sides and compares
            them, so a wrapper added to one and not the other fails a test
            rather than a page. */}
        <ScrollToLocation />
        <RouteTransitions />
        <ErrorBoundary>
          <Suspense fallback={<PageLoading />}>
            <SiteRoutes />
            {/* Inside the boundary, as in src/App.tsx (2026-11-28). */}
            <LineBreaks />
          </Suspense>
        </ErrorBoundary>
        <RouteConsent />
      </StaticRouter>
    </QueryClientProvider>
    </SEOCollector.Provider>,
  );
  if (metadataCount > 1) throw new Error(`More than one SEO owner rendered for ${path}`);
  return { body, metadata };
}
