import { useMastheadHeight } from "@/hooks/useMastheadHeight";
import { type MouseEvent, ReactNode, useEffect, useRef, useState } from "react";
import { MindmakeBrand } from "@/components/mindmake/MindmakeBrand";
import { SiteActionBar } from "@/components/mindmake/SiteActionBar";
import { Link, NavLink, useLocation } from "react-router-dom";
import { FOOTER_ROUTES, START_LABEL, SUBSCRIBE_LABEL, SUBSCRIBE_URL, TOOLKIT_HREF } from "@/lib/publicLinks";
import { revealOnArrival } from "@/hooks/useReveal";
import "@/styles/journey.css";
import { track } from "@/lib/analytics";

interface MindmakeShellProps {
  children: ReactNode;
  onStart: () => void;
  mainClassName?: string;
  siteClassName?: string;
  showMobileActionBar?: boolean;
  /** What every way in on the page says. /ai-gtm passes START_LABEL_GTM; a prop
      rather than a pathname lookup, so the server and client render agree. */
  startLabel?: string;
  /** The masthead's next step: the AI brain (the default), or, on /ai-brain
      itself, the brief. */
  mastheadAction?: "brain" | "start";
}

export function MindmakeShell({
  children,
  onStart,
  mainClassName = "",
  siteClassName = "",
  showMobileActionBar = true,
  startLabel = START_LABEL,
  mastheadAction = "brain",
}: MindmakeShellProps) {
  const siteRef = useRef<HTMLDivElement>(null);
  useMastheadHeight(siteRef, ".mm-header");
  const mainRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLElement>(null);
  const location = useLocation();

  useEffect(() => {
    const headings = mainRef.current?.querySelectorAll<HTMLElement>(
      "section.journey-room > h2, .product-section > h2, section.mm-block > .mm-container > h2, .brain-inside > div > h2, .journey-end"
    );
    const release = Array.from(headings ?? [], (node, i) => revealOnArrival(node, i % 3));
    return () => release.forEach(stop => stop());
  }, [location.pathname]);

  const startFromMasthead = () => {
    track("scoping_request", { source: "masthead" });
    onStart();
  };

  const startFromFooter = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    track("scoping_request", { source: "footer" });
    onStart();
  };

  return (
    <div ref={siteRef} className={`mm-site ${siteClassName}`.trim()}>
      <a className="mm-skip" href="#main">Skip to content</a>
      <header className="mm-header">
        <div className="mm-container mm-nav">
          <MindmakeBrand />
          {/* No menu (the owner, 2026-12-16): the masthead carries the page's
              next step and the toolkit, in the same words at every size.
              The footer carries every other page. */}
          <div className="mm-nav-actions">
            {mastheadAction === "start"
              ? <button className="mm-nav-next" type="button" onClick={startFromMasthead}>Start your brief <span aria-hidden="true">→</span></button>
              : <Link className="mm-nav-next" to="/ai-brain" data-journey-source="masthead">Your AI brain <span aria-hidden="true">→</span></Link>}
            <NavLink className="mm-nav-toolkit" to={TOOLKIT_HREF}>Toolkit</NavLink>
          </div>
        </div>
      </header>

      <main id="main" ref={mainRef} className={mainClassName} tabIndex={-1}>{children}</main>

      {/* The homepage's footer, on every page (owner ruling, 2026-09-26: "The bottom
          nav bar is super inconsistent across pages"). The same words in the
          same order as R3's: the brand, the statement, Subscribe, the route
          rail, the legal pair, the copyright. With no menu (the owner, 2026-12-16)
          the rail carries every page, on a phone too. Contact is not in it,
          as it is not on the homepage: the address is on /about, /privacy and
          /terms, and the brief is the way in. */}
      <footer className="mm-footer" ref={footerRef}>
        <div className="mm-footer-grid">
          <div className="mm-footer-brand">
            <MindmakeBrand compact />
            <p className="mm-footer-statement">Keep the final say<br />on your best work.</p>
            {/* The footer's one quiet way to stay close. The brief stays the
                way in; this is for the reader not ready yet. */}
            <a
              className="mm-subscribe-cta"
              href={SUBSCRIBE_URL}
              target="_blank"
              rel="noreferrer"
              onClick={() => track("substack_click", { source: "footer" })}
            >
              {SUBSCRIBE_LABEL} <span aria-hidden="true">↗</span>
            </a>
          </div>
          <nav className="mm-footer-routes" aria-label="Footer navigation">
            {FOOTER_ROUTES.map(({ label, href, external }) => external
              ? <a key={href} href={href} target="_blank" rel="noreferrer" onClick={() => track("substack_click", { source: "footer" })}>{label}</a>
              : <Link key={href} to={href}>{label}</Link>)}
            {/* R3 links /start. Here it opens the brief in place, as the
                menu's start action does; without script it follows the link. */}
            <a href="/start" onClick={startFromFooter}>{startLabel}</a>
          </nav>
          <nav className="mm-footer-legal" aria-label="Legal navigation">
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
          </nav>
          {/* The registered companies, named once on every page beside the
              copyright (owner ruling, 2026-10-19). Each sentence holds together, so a
              narrow screen breaks between them and never inside one. */}
          <small>© {new Date().getFullYear()} Mindmake.{" "}
            <span className="mm-entity-note"><span>Mindmake is a Mindmaker LLC company.</span> <span>Mindmaker Ltd in the UK.</span></span>
          </small>
        </div>
      </footer>

      {/* The one way in, pinned to the bottom of the screen once the reader
          has left the first screen, and standing down whenever the page's own
          primary action is on screen. */}
      {showMobileActionBar && <SiteActionBar onStart={onStart} label={startLabel} />}
    </div>
  );
}
