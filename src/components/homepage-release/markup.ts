// Generated from the immutable accepted R3. Run node scripts/qa/build-homepage-release.mjs.
import asset0 from "../../assets/mindmake-mark.svg";
import asset1 from "../../assets/mindmake-wordmark.svg";
import asset2 from "../../assets/films/sep2026/archive-engine-hero-poster-r07-w1280.webp";
import asset3 from "../../assets/films/sep2026/archive-engine-hero-loop-r07-16s-1080p-review-sealed.mp4";
import asset4 from "../../assets/films/sep2026/archive-engine-hero-loop-r07-16s-720p-phone.mp4";
import { homepageSectionsMarkup, mastheadBrainMarkup, mastheadToolkitMarkup } from "@/components/homepage-release/homepageSections";
export const homepageMarkup = `<a class="skip-link" href="#history">Skip to the story</a>
    <main id="site" data-release="homepage-integrated-candidate-r3" aria-label="Mindmake homepage">
      <section id="opening" class="r3-section r3-opening" data-component="opening"><div class="r3-variant preview-desktop"><div class="site-frame" data-composition-desktop="editorial" data-title-desktop="balanced" data-measure-desktop="balanced" data-position-desktop="middle" data-crop-desktop="center" data-contrast="cinema" data-lede="show" data-doors="paired" data-proof="show" data-reveal="staged">
              <header class="site-masthead">
                <a class="brand" href="/" aria-label="Mindmake home">
                  <img class="mark" src="${asset0}" alt="">
                  <img class="wordmark" src="${asset1}" alt="Mindmake">
                </a>
                ${mastheadBrainMarkup()}${mastheadToolkitMarkup()}
              </header>
              <section class="hero-stage">
                <video data-mm-poster="true" muted="" loop="" playsinline="" preload="none" poster="${asset2}" aria-hidden="true">
                  <source src="${asset3}" type="video/mp4" media="(min-width: 701px)">
                </video>
                <div class="film-wash" aria-hidden="true"></div>
                <div class="hero-copy">
                  <h1><span class="mm-hero-line"><span class="mm-hero-row">AI can copy almost</span> <span class="mm-hero-row">anything except</span> <span class="mm-hero-row"><span class="mm-hero-your">your</span> taste.</span></span></h1>
                  <p class="hero-lede">So we build your AI brain out of it, for the people who shape creative work, culture and sport.</p>
                  <div class="route-doors" role="group" aria-label="Choose a Mindmake route">
                    <a href="/ai-brain" data-route-choice="brain"><span>Build your</span><strong>AI brain</strong><small>Put your taste and judgement to work on your next call.</small><i>↗</i></a>
                    
                  </div>
                </div>
              </section>
            </div></div><div class="r3-variant preview-mobile"><div class="site-frame" data-composition-mobile="overlay" data-title-mobile="balanced" data-measure-mobile="balanced" data-position-mobile="high" data-crop-mobile="right" data-contrast="cinema" data-lede="show" data-doors="paired" data-proof="show" data-reveal="staged">
              <header class="site-masthead">
                <a class="brand" href="/" aria-label="Mindmake home">
                  <img class="mark" src="${asset0}" alt="">
                  <img class="wordmark" src="${asset1}" alt="Mindmake">
                </a>
                ${mastheadBrainMarkup()}${mastheadToolkitMarkup()}
              </header>
              <section class="hero-stage">
                <video data-mm-poster="true" muted="" loop="" playsinline="" preload="none" poster="${asset2}" aria-hidden="true">
                  <source src="${asset4}" type="video/mp4" media="(max-width: 700px)">
                </video>
                <div class="film-wash" aria-hidden="true"></div>
                <div class="hero-copy">
                  <h1><span class="mm-hero-line"><span class="mm-hero-row">AI can copy almost</span> <span class="mm-hero-row">anything except</span> <span class="mm-hero-row"><span class="mm-hero-your">your</span> taste.</span></span></h1>
                  <p class="hero-lede">So we build your AI brain out of it, for the people who shape creative work, culture and sport.</p>
                  <div class="route-doors" role="group" aria-label="Choose a Mindmake route">
                    <a href="/ai-brain" data-route-choice="brain"><span>Build your</span><strong>AI brain</strong><small>Put your taste and judgement to work on your next call.</small><i>↗</i></a>
                    
                  </div>
                </div>
              </section>
            </div></div></section>
      ${homepageSectionsMarkup()}<section id="footer" class="r3-footer r3-reveal" data-component="footer"><div class="r3-variant preview-desktop"><footer class="site-footer" data-structure-desktop="rail" data-density-desktop="compact" data-brand="full" data-statement="short" data-routes="single" data-legal="bottom" data-copyright="short" data-ground="dark" data-rule="accent" data-reveal="scroll"><div class="brand-block"><a class="brand" href="/" aria-label="Mindmake home"><img class="mark" src="${asset0}" alt=""><img class="wordmark" src="${asset1}" alt="Mindmake"></a><p class="footer-statement">Keep the final say<br>on your best work.</p></div><nav class="footer-routes" aria-label="Footer navigation"><a href="/">Home</a><a href="/ai-brain">Build your AI brain</a><a href="/2-minute-ai-upgrade-toolkit">Your 2-minute AI upgrade toolkit</a><a href="/faq">Questions we get asked</a><a href="/about">About us</a></nav><nav class="legal" aria-label="Legal navigation"><a href="/privacy">Privacy</a><a href="/terms">Terms</a></nav><small>© 2026 Mindmake. <span class="mm-entity-note"><span>Mindmake is a Mindmaker LLC company.</span> <span>Mindmaker Ltd in the UK.</span></span></small></footer></div><div class="r3-variant preview-mobile"><footer class="site-footer" data-structure-mobile="compact" data-density-mobile="compact" data-brand="full" data-statement="short" data-routes="single" data-legal="bottom" data-copyright="short" data-ground="dark" data-rule="accent" data-reveal="scroll"><div class="brand-block"><a class="brand" href="/" aria-label="Mindmake home"><img class="mark" src="${asset0}" alt=""><img class="wordmark" src="${asset1}" alt="Mindmake"></a><p class="footer-statement">Keep the final say<br>on your best work.</p></div><nav class="footer-routes" aria-label="Footer navigation"><a href="/">Home</a><a href="/ai-brain">Build your AI brain</a><a href="/2-minute-ai-upgrade-toolkit">Your 2-minute AI upgrade toolkit</a><a href="/faq">Questions we get asked</a><a href="/about">About us</a></nav><nav class="legal" aria-label="Legal navigation"><a href="/privacy">Privacy</a><a href="/terms">Terms</a></nav><small>© 2026 Mindmake. <span class="mm-entity-note"><span>Mindmake is a Mindmaker LLC company.</span> <span>Mindmaker Ltd in the UK.</span></span></small></footer></div></section>
    </main>`;
