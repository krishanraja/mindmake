import { useEffect, useRef, type MouseEvent } from "react";

declare global {
  interface Window {
    MindmakeMobileSheet?: { mount: (root: HTMLElement) => () => void };
  }
}

interface MobileBrainEntranceProps {
  onStart: (origin: HTMLAnchorElement) => void;
  onMenu: (origin: HTMLAnchorElement) => void;
  menuOpen?: boolean;
}

const roomAssets = "/brain-rooms";

function activate(event: MouseEvent<HTMLAnchorElement>, action: (origin: HTMLAnchorElement) => void) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.altKey || event.ctrlKey || event.shiftKey) return;
  event.preventDefault();
  action(event.currentTarget);
}

export default function MobileBrainEntrance({ onStart, onMenu, menuOpen }: MobileBrainEntranceProps) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let cleanup: (() => void) | undefined;
    const mount = () => {
      if (!cleanup && root.current && window.MindmakeMobileSheet) {
        cleanup = window.MindmakeMobileSheet.mount(root.current);
      }
    };
    window.addEventListener("mindmake:sheet-ready", mount);
    mount();
    return () => {
      window.removeEventListener("mindmake:sheet-ready", mount);
      cleanup?.();
    };
  }, []);

  return (
    <div ref={root} className="mm-ms-home" data-mm-mobile-sheet="" data-mm-sheet-init="peek">
      <header className="mm-ms-mast">
        <a className="mm-ms-brand" href="/" aria-label="mind/make home">
          <img src={roomAssets + "/wordmark.svg"} width="112" height="19" alt="mind/make" />
        </a>
        <a className="mm-ms-menu" data-mm-mobile-menu="" href="/#footer" role="button"
          aria-label="Open navigation" aria-haspopup="dialog" aria-expanded={menuOpen}
          onKeyDown={event => {
            if (event.key === " ") {
              event.preventDefault();
              onMenu(event.currentTarget);
            }
          }}
          onClick={event => activate(event, onMenu)}>Menu <span aria-hidden="true">&#8801;</span></a>
      </header>
      <div className="mm-ms-spacer" id="mindmake-artwork" aria-hidden="true" />
      <div className="mm-ms-stage">
        <div className="mm-ms-gallery">
          <h1 className="mm-ms-art-title">The AI Brain</h1>
          <div className="mm-ms-duet" aria-hidden="true">
            <div className="mm-ms-brain">
              <img src={roomAssets + "/vision-brain.webp"} width="1235" height="945" alt="" />
              <img className="mm-ms-gleam" src={roomAssets + "/vision-brain.webp"} width="1235" height="945" alt="" />
            </div>
            <div className="mm-ms-character">
              <div className="mm-ms-nod" data-mm-home-gaze="">
                <img src={roomAssets + "/scope-head.webp"} width="1000" height="1100" alt="" />
                <i className="mm-ms-pupils" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <main className="mm-ms-paper" id="mindmake-doors">
        <div className="mm-ms-content">
          <div className="mm-ms-grip" aria-hidden="true" />
          <div className="mm-ms-intro">
            <h2>For visionaries<br />and creatives.</h2>
            <p>Krish builds your private AI Brain with you, around your judgement and taste.</p>
            <a className="mm-ms-meet" href="mailto:krish@mindmake.co?subject=A%20private%20AI%20Brain%20session">Meet Krish&nbsp;<span aria-hidden="true">&#8599;</span></a>
          </div>
          <nav className="mm-ms-choices" aria-label="Explore your AI Brain">
            <a className="mm-ms-row" data-mm-native="" href="/visionary" data-route-choice="visionary">
              <span className="mm-ms-thumb mm-ms-thumb-vision"><img src={roomAssets + "/vision-brain.webp"} alt="" width="1235" height="945" /></span>
              <span><strong>Vision Brain</strong><small>See what a changing world means for your next move.</small></span>
              <span className="mm-ms-row-arrow" aria-hidden="true">&#8599;</span>
            </a>
            <a className="mm-ms-row" data-mm-native="" href="/creative" data-route-choice="creative">
              <span className="mm-ms-thumb mm-ms-thumb-creative"><img src={roomAssets + "/scope-head.webp"} alt="" width="1000" height="1100" /></span>
              <span><strong>Creative Brain</strong><small>See what your ideas could become together.</small></span>
              <span className="mm-ms-row-arrow" aria-hidden="true">&#8599;</span>
            </a>
          </nav>
          <footer>
            <a className="mm-ms-journal" data-subscribe-source="homepage_mobile_sheet" href="https://www.makeyourmindup.ai/#subscribe">
              <span><small>From Make Your Mind Up</small><strong>Brain Food: Weekly Digest</strong></span><span className="mm-ms-row-arrow" aria-hidden="true">&#8599;</span>
            </a>
            <div className="mm-ms-footer-links">
              <a className="mm-ms-proof" href="/#words">In their words</a>
              <a className="mm-ms-proof" href="/privacy">Privacy</a>
              <a className="mm-ms-proof" href="/terms">Terms</a>
            </div>
          </footer>
        </div>
      </main>
      <nav className="mm-ms-dock" aria-label="Private practice actions">
        <a data-mm-sheet-toggle="" href="#mindmake-artwork">
          <span data-mm-sheet-arrow="" aria-hidden="true">&#8595;</span><span data-mm-sheet-label="">Reveal artwork</span>
        </a>
        <a className="mm-ms-primary" data-mm-mobile-start="" href="/?start=brain" onClick={event => activate(event, onStart)}>
          Start your brief <span aria-hidden="true">&#8599;</span>
        </a>
      </nav>
    </div>
  );
}
