import { spawn } from 'node:child_process';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { chromium, firefox, webkit } from 'playwright';

// The homepage in three sections (Ruling, Krish, 2026-10-24: "drastically
// simplify everything here to be probably three sections"): the R3 opening,
// then the problem, how it works and what the reader gets, then the R3 footer.
// Nothing pins any more, so the scroll-build cases this gate used to replay
// (history, reach, practice) are retired with the chapters; git keeps them.
// What it holds now, on the built page and at every size:
//  - the approved headline, and the opening, three sections and footer in order;
//  - nothing pins: each section moves exactly as far as the page scrolls;
//  - one journey (Krish, 2026-12-02): the hero's way in and the closing one
//    lead to /ai-brain, and the homepage carries no subscribe of its own;
//  - each of the five curtains lifts as its card comes into view, a tap
//    lets it fall and lifts it again, and the row never changes size;
//  - a phone reads the same homepage, with no entrance sheet;
//  - each era tile turns in place without changing the size of the four, and
//    the eras' carousel pages through time to the last era;
//  - the opening holds its last line inside its own foot, at every size,
//    including a short phone with its browser bars showing (Krish's 412x741,
//    where the publication line fell off the opening on 24 October 2026);
//  - films stand still for a reader who asks for reduced motion;
//  - nothing runs off the side of the screen, and the page throws nothing.
//
// Pre-merge (Krish, 2026-09-25): Chromium alone gates a branch. Firefox and
// WebKit run only in the post-merge matrix on main, which omits the flag. A
// narrowed run writes its own folder, so it can never replace the
// three-engine receipts in artifacts/homepage-release/.
const root = path.resolve(import.meta.dirname, '../..');
const preMerge = process.argv.includes('--pre-merge');
const engines = preMerge ? ['chromium'] : ['chromium', 'firefox', 'webkit'];
const evidence = path.join(root, preMerge ? 'artifacts/homepage-release/pre-merge' : 'artifacts/homepage-release');
await mkdir(evidence, { recursive: true });
const external = process.env.MINDMAKE_RELEASE_URL;
const origin = external || 'http://127.0.0.1:4342';
const server = external ? null : spawn(process.execPath, [path.join(root, 'node_modules/vite/bin/vite.js'), ...(process.argv.includes('--built') ? ['preview'] : []), '--host', '127.0.0.1', '--port', '4342', '--strictPort'], { cwd: root, windowsHide: true, stdio: 'pipe' });
const failures = [], cases = [], screenshots = [];
const assert = (condition, message) => { if (!condition) failures.push(message); };
const settle = page => page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
const VIEWPORTS = [{ width: 1440, height: 900 }, { width: 1280, height: 800 }, { width: 390, height: 844 }, { width: 360, height: 780 }, { width: 412, height: 741 }];
const launchOptions = name => name === 'chromium' && process.env.PLAYWRIGHT_CHROMIUM ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM } : {};


try {
  for (let i = 0; i < 100; i++) { try { if ((await fetch(origin)).ok) break; } catch {} await new Promise(r => setTimeout(r, 100)); }
  if (process.argv.includes('--built')) {
    // A late opt-in works from cache but drops the return fade on a cold phone.
    const source = await (await fetch(origin)).text();
    const firstSheet = source.search(/<link\b[^>]*\brel=["']stylesheet["']/i);
    const head = source.slice(0, source.indexOf('</head>'));
    const optIn = head.search(/<style[^>]*>\s*@view-transition\s*\{\s*navigation:\s*auto\b/i);
    assert(optIn >= 0 && optIn < firstSheet, 'Homepage must opt into room transitions before linked styles load');
  }
  for (const [engine, launcher] of Object.entries({ chromium, firefox, webkit }).filter(([name]) => engines.includes(name) && (!process.env.QA_ENGINE || process.env.QA_ENGINE === name))) {
    const browser = await launcher.launch(launchOptions(engine));
    try {
      for (const viewport of VIEWPORTS) {
        for (const reducedMotion of ['no-preference', 'reduce']) {
          const context = await browser.newContext({ viewport, reducedMotion });
          const page = await context.newPage();
          page.setDefaultTimeout(15000);
          const label = `${engine}-${viewport.width}x${viewport.height}${reducedMotion === 'reduce' ? '-reduced' : ''}`;
          const errors = [];
          page.on('pageerror', error => errors.push(error.message));
          const checkUnansweredFooter = viewport.width === 390 && reducedMotion === 'reduce';
          if (!checkUnansweredFooter) await page.addInitScript(() => localStorage.setItem('mindmake_consent', 'accepted'));
          // Sample at the initial mount. DOMContentLoaded and its first animation
          // frame can come after the two-second rotation on a busy WebKit runner.
          await page.addInitScript(() => {
            const opening = new MutationObserver(() => {
              const heading = [...document.querySelectorAll('.mm-home-approved h1[aria-label]')].find(h => h.getClientRects().length);
              if (!heading) return;
              window.__qaOpening = heading.textContent;
              opening.disconnect();
            });
            opening.observe(document, { childList: true, subtree: true, attributes: true, attributeFilter: ['aria-label'] });
          });
          await page.goto(origin, { waitUntil: 'domcontentloaded', timeout: 60000 });
          await page.evaluate(() => document.fonts.ready);
          await page.waitForSelector('.hs-section', { timeout: 60000 });
          await settle(page);
          console.log(`Testing ${label}`);
          const observed = { label, viewport };

          const opening = 'AI can copy almost anything except your taste.';
          const heading = page.locator('.mm-home-approved h1:visible');
          observed.opening = await page.evaluate(() => window.__qaOpening);
          assert(observed.opening === opening, `${label}: approved opening (saw ${observed.opening})`);
          assert(await heading.getAttribute('aria-label') === opening, `${label}: stable accessible headline`);
          if (reducedMotion === 'reduce') {
            assert(await heading.textContent() === opening, `${label}: reduced motion retains opening`);
          }
          // The only entrance is a deliberate activation of the uncovered
          // artwork. It must never replace the primary link or enter a menu.
          const roomLinks = 'a[href="/visionary"], a[href="/creative"]';
          assert(await page.locator(roomLinks).count() === 0, label + ': no ordinary room links');
          const artwork = page.locator('.mm-film-detail:visible');
          if (viewport.width < 701) {
            const area = await artwork.boundingBox();
            const bounds = await heading.boundingBox();
            assert(area.height >= 40 && area.y + area.height <= bounds.y + 1, label + ': text stays clear of artwork trigger');
          }
          await artwork.click();
          const discovery = page.getByRole('dialog', { name: 'Choose a brain' });
          await discovery.waitFor();
          if (process.argv.includes('--built')) {
            const previews = await discovery.locator('img').evaluateAll(images => images.map(image => ({
              embedded: image.src.startsWith('data:image/avif;base64,'),
              loaded: image.complete && image.naturalHeight >= 470,
              length: image.src.length,
            })));
            assert(previews.length === 2 && previews.every(i => i.embedded && i.loaded),
              `${label}: both chooser images ready without a network request`);
            assert(previews.reduce((sum, i) => sum + i.length, 0) < 36 * 1024,
              `${label}: keep both previews under 36 KiB combined in HTML`);
          }
          const animations = await discovery.locator('.mm-discovery-art').evaluateAll(frames =>
            frames.map(frame => getComputedStyle(frame).animationName));
          const expected = reducedMotion === 'reduce' ? ['none', 'none'] : ['mm-eye-orbit', 'mm-silk-lift'];
          assert(animations.length === 2 && animations.every((name, i) => name === expected[i]),
            `${label}: independent artwork motion respects the visitor's preference`);
          if (reducedMotion === 'reduce') {
            assert(await discovery.locator('video').count() === 0, `${label}: no motion clips when reduced`);
          }
          await page.evaluate(() => Promise.all(document.querySelector('.mm-discovery').getAnimations().map(a => a.finished)));
          assert(await page.locator(roomLinks).count() === 2, label + ': exactly two artwork links');
          for (const route of ['/visionary', '/creative']) {
            const link = discovery.locator('a[data-mm-native][rel=nofollow][href="' + route + '"]');
            assert(await link.isVisible(), label + ': reachable through artwork ' + route);
          }
          assert(await page.locator('header, nav, footer').locator(roomLinks).count() === 0, label + ': rooms absent from navigation');
          await page.keyboard.press('Escape');
          // A closed native dialog loses its role before the close event
          // removes its room links. Wait for removal from the DOM itself.
          await page.locator('dialog.mm-discovery').waitFor({ state: 'detached' });
          assert(await artwork.evaluate(el => document.activeElement === el), label + ': focus restored after Escape');
          await page.evaluate(() => document.activeElement?.blur());
          if (viewport.width < 768) {
            assert(await page.locator('.mm-ms-home').count() === 0, label + ': no entrance sheet on the homepage');
            assert(await page.locator('#site').isVisible(), label + ': the homepage itself is on screen');
            assert(await page.locator('a[href="/visionary"], a[href="/creative"]').count() === 0, label + ': the rooms are not linked from the homepage');
            for (const route of ['/visionary', '/creative']) {
              const response = await page.request.get(new URL(route, origin).href);
              assert(response.ok(), label + ': ' + route + ' still answers at its link');
            }
            if (checkUnansweredFooter) {
              await page.evaluate(() => scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
              const notice = page.getByRole('region', { name: 'Privacy notice' });
              await notice.waitFor();
              await notice.getByRole('button', { name: 'Decline' }).click();
              assert(await page.evaluate(() => localStorage.getItem('mindmake_consent')) === 'essential', label + ': privacy choice persisted');
              await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
              await settle(page);
            }
            observed.phoneHomepage = true;
          }

          const order = await page.evaluate(() => ['#opening', '#hs-problem-title', '#traps-title', '#ways-title', '#hs-get-title', '#footer'].map(selector => {
            const node = document.querySelector(selector);
            return node ? node.getBoundingClientRect().top + scrollY : null;
          }));
          observed.order = order;
          assert(order.every((top, i) => top !== null && (i === 0 || top > order[i - 1])), `${label}: opening, four sheets and footer in order (${order.join(', ')})`);

          /* Nothing pins: each section moves exactly as far as the page does. */
          const sticky = await page.evaluate(() => [...document.querySelectorAll('.mm-homepage-release main *')].filter(node => getComputedStyle(node).position === 'sticky').map(node => node.className || node.tagName));
          assert(!sticky.length, `${label}: nothing on the page is sticky (${sticky.slice(0, 3).join(', ')})`);
          for (const selector of ['.hs-problem', '.hs-traps', '.hs-ways', '.hs-build']) {
            const section = page.locator(selector);
            await section.scrollIntoViewIfNeeded();
            await page.evaluate(() => scrollBy({ top: -120, behavior: 'instant' }));
            await settle(page);
            const before = await section.evaluate(node => node.getBoundingClientRect().top);
            await page.evaluate(() => scrollBy({ top: 200, behavior: 'instant' }));
            await settle(page);
            const after = await section.evaluate(node => node.getBoundingClientRect().top);
            assert(Math.abs((before - after) - 200) < 3, `${label}: ${selector} moves with the page, never pinned (${Math.round(before)} to ${Math.round(after)})`);
          }

          /* The opening holds everything it carries: its last line ends
             inside its own foot. */
          const foot = await page.evaluate(() => {
            const stage = [...document.querySelectorAll('.r3-opening .hero-stage')].find((node) => node.offsetParent);
            const last = stage && [...stage.querySelectorAll('.hero-copy > *')].filter((node) => node.offsetParent).at(-1);
            return stage && last ? Math.round(stage.getBoundingClientRect().bottom - last.getBoundingClientRect().bottom) : null;
          });
          observed.openingRoomBelowLastLine = foot;
          assert(foot !== null && foot >= 0, `${label}: the opening's last line sits inside the opening (${foot}px to spare)`);

          /* One journey (Krish, 2026-12-02): the homepage offers no subscribe
             and no brief of its own; its ways forward lead to /ai-brain. */
          assert(await page.locator('#site a[href*="makeyourmindup"]:visible').count() === 0, `${label}: no subscribe on the homepage`);
          assert(await page.locator('#site [data-start-route]').count() === 0, `${label}: nothing on the homepage opens the brief`);
          /* The door, the masthead's way on (Krish, 2026-12-03) and the close. */
          const ways = await page.locator('#site [data-mm-primary], #site .r3-opening .route-doors a, #site .hs-mast-brain').evaluateAll(nodes => nodes.filter(node => node.getClientRects().length).map(node => node.getAttribute('href')));
          assert(ways.length >= 3 && ways.every(href => href === '/ai-brain'), `${label}: every way forward leads to /ai-brain (${ways.join(', ')})`);

          /* The curtains (Krish, 2026-12-02): every card lifts its own curtain as
             it comes into view, swiped to or scrolled to, showing its picture;
             a tap lets it fall and lifts it again; the five never change size. */
          const curtains = page.locator('[data-hs-trap]');
          assert(await curtains.count() === 5, `${label}: five curtained cards`);
          const traps = page.locator('.hs-traps-track');
          await traps.scrollIntoViewIfNeeded();
          const trapsHeight = await traps.evaluate(node => node.offsetHeight);
          /* A lifted curtain clears the card's inner edge: the panel sits inside
             the card's border, so lifted it ends one border-width below the
             outer top. Measured against the outer edge with a 1px allowance it
             sat exactly on the line, and Firefox's fractional positions
             (254.33) tipped it either way (main, 2 December 2026). */
          /* Measured once the spring has settled (no transition still running):
             the lift overshoots the top and dips back a little on its way. */
          const cleared = (i) => curtains.nth(i).evaluate(node => { const inner = node.getBoundingClientRect().top + node.clientTop; const panel = node.querySelector('.hs-trap-panel'); return node.getAttribute('aria-pressed') === 'true' && !panel.getAnimations().length && (panel.getBoundingClientRect().bottom <= inner + .5 || Number(getComputedStyle(panel).opacity) < .05); });
          const covered = (i) => curtains.nth(i).evaluate(node => { const box = node.getBoundingClientRect(); const panel = node.querySelector('.hs-trap-panel'); return !panel.getAnimations().length && Number(getComputedStyle(panel).opacity) > .95 && panel.getBoundingClientRect().bottom >= box.bottom - node.clientTop - .5; });
          for (let i = 0; i < 5; i++) {
            await curtains.nth(i).evaluate(node => node.scrollIntoView({ block: 'nearest', inline: 'nearest' }));
            await page.waitForFunction((index) => { const node = document.querySelectorAll('[data-hs-trap]')[index]; const card = node.getBoundingClientRect(); const panel = node.querySelector('.hs-trap-panel'); return node.getAttribute('aria-pressed') === 'true' && !panel.getAnimations().length && (panel.getBoundingClientRect().bottom <= card.top + node.clientTop + .5 || Number(getComputedStyle(panel).opacity) < .05); }, i, { timeout: 6000 }).catch(() => {});
            assert(await cleared(i), `${label}: curtain ${i + 1} lifts off its picture as the card comes into view`);
            assert(await curtains.nth(i).evaluate(node => node.querySelector('.hs-trap-img')?.complete !== false), `${label}: card ${i + 1} has its picture`);
          }
          const last = curtains.nth(4);
          /* Each state is waited for until the spring settles (up to 4s), not
             for a fixed time: WebKit's frames ran past a fixed 1.2s once on
             main (2 December 2026). */
          const settleTo = (state) => page.waitForFunction(([want]) => {
            const node = document.querySelectorAll('[data-hs-trap]')[4];
            const box = node.getBoundingClientRect(); const panel = node.querySelector('.hs-trap-panel'); const p = panel.getBoundingClientRect(); const op = Number(getComputedStyle(panel).opacity);
            if (panel.getAnimations().length) return false;
            return want === 'covered' ? op > .95 && p.bottom >= box.bottom - node.clientTop - .5 : node.getAttribute('aria-pressed') === 'true' && (p.bottom <= box.top + node.clientTop + .5 || op < .05);
          }, [state], { timeout: 4000 }).catch(() => {});
          await last.click();
          await settleTo('covered');
          assert(await last.getAttribute('aria-pressed') === 'false', `${label}: a tap lets the curtain fall`);
          /* The negative control: the same measurement reads a fallen curtain as covering the card. */
          assert(await covered(4), `${label}: the fallen curtain covers its card again`);
          await last.click();
          await settleTo('cleared');
          assert(await cleared(4), `${label}: a second tap lifts it again`);
          const now = await traps.evaluate(node => node.offsetHeight);
          assert(Math.abs(now - trapsHeight) <= 1, `${label}: the curtains never resize the row (${trapsHeight} to ${now})`);

          /* The eras turn in place, and the four never change size. */
          const tiles = page.locator('[data-hs-era]');
          assert(await tiles.count() === 4, `${label}: four eras`);
          const eras = page.locator('.hs-eras');
          await eras.scrollIntoViewIfNeeded();
          /* Layout height, not painted height: a section easing back as it
             leaves the top (src/lib/sectionSettle.ts) scales its paint by up
             to 3% without changing any component's size. */
          const height = await eras.evaluate(node => node.offsetHeight);
          for (let i = 0; i < 4; i++) {
            await tiles.nth(i).click();
            await settle(page);
            assert(await tiles.nth(i).getAttribute('aria-pressed') === 'true', `${label}: era ${i + 1} turns`);
            const now = await eras.evaluate(node => node.offsetHeight);
            assert(Math.abs(now - height) <= 1, `${label}: era ${i + 1} turns without resizing the four (${Math.round(height)} to ${Math.round(now)})`);
            await tiles.nth(i).click();
          }
          /* The eras' carousel pages through time, oldest to newest. */
          const step = page.locator('.hs-problem [data-hs-rail-step="1"]');
          if (await step.isVisible()) {
            for (let i = 0; i < 6 && await step.isEnabled(); i++) { await step.click(); await page.waitForTimeout(400); }
            assert(!(await step.isEnabled()), `${label}: the eras' carousel reaches its end`);
            assert(await page.locator('.hs-problem [data-hs-rail-go="3"]').getAttribute('aria-current') === 'true', `${label}: the last era is the current stop at the end`);
          }

          /* Films stand still for a reader who asks for reduced motion. */
          if (reducedMotion === 'reduce') {
            const playing = await page.evaluate(() => [...document.querySelectorAll('.mm-homepage-release video')].filter(video => !video.paused).length);
            assert(playing === 0, `${label}: no film plays under reduced motion (${playing} playing)`);
          }

          /* The way in at the top; where to start at the end. */
          await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
          // A scroll schedules a frame, then a CSS fade. Check both the
          // controller and the paint, including the close button's geometry.
          const waitForMast = async (visible, atClose = false) => {
            await page.waitForFunction(({ visible, atClose }) => {
              const links = [...document.querySelectorAll('.r3-opening .hs-mast-brain')].filter(link => link.getClientRects().length);
              const end = document.querySelector('.journey-end a')?.getBoundingClientRect();
              if (atClose && !(end && end.bottom > 0 && end.top < innerHeight)) return false;
              return links.length === 1 && links[0].dataset.hsMast === (visible ? 'on' : 'off')
                && getComputedStyle(links[0]).visibility === (visible ? 'visible' : 'hidden');
            }, { visible, atClose }, { timeout: 4000 });
          };
          await waitForMast(false);
          assert(await page.locator('.r3-opening .route-doors a:visible').count() === 1, `${label}/hero: one way in`);
          assert(await page.locator('.r3-opening .route-doors a:visible').first().getAttribute('href') === '/ai-brain', `${label}/hero: the way in leads to /ai-brain`);
          assert(await page.locator('.r3-opening .hs-mast-brain:visible').count() === 0, `${label}/hero: the masthead's way in waits while the door is on screen`);
          /* The way on stays in the masthead once the door has gone, and
             stands aside while the close's own button is on screen
             (Krish, 2026-12-03). */
          const mastState = () => page.evaluate(() => [...document.querySelectorAll('.r3-opening .hs-mast-brain')].filter(node => node.getClientRects().length).map(node => getComputedStyle(node).visibility).join());
          assert(await mastState() === 'hidden', `${label}/masthead: no way in beside the menu at the top (${await mastState()})`);
          await page.evaluate(() => document.querySelector('#today')?.scrollIntoView({ block: 'start', behavior: 'instant' }));
          await waitForMast(true);
          assert(await mastState() === 'visible', `${label}/masthead: the way to /ai-brain shows once the door has gone (${await mastState()})`);
          await page.evaluate(() => document.querySelector('.journey-end a')?.scrollIntoView({ block: 'center', behavior: 'instant' }));
          await waitForMast(false, true);
          assert(await mastState() === 'hidden', `${label}/masthead: it stands aside beside the close's own button (${await mastState()})`);
          await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
          await page.waitForTimeout(300);
          /* The ways cards (Krish, 2026-11-28): six, each turning over in place
             without changing the rail's size. */
          const cards = page.locator('.hs-ways .vs-tilt-card-toggle');
          assert(await cards.count() === 9, `${label}: nine ways cards`);
          const rail = page.locator('.hs-ways-track');
          const railHeight = await rail.evaluate(node => node.offsetHeight);
          await cards.first().scrollIntoViewIfNeeded();
          await cards.first().click();
          await settle(page);
          assert(await cards.first().getAttribute('aria-pressed') === 'true', `${label}: a ways card turns over`);
          assert(Math.abs(await rail.evaluate(node => node.offsetHeight) - railHeight) <= 1, `${label}: a ways card turns without resizing the rail`);
          await cards.first().click();

          assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${label}: horizontal overflow`);
          assert(!errors.length, `${label}: page errors ${errors.join(' | ')}`);
          if (reducedMotion === 'reduce') {
            await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
            const shot = path.join(evidence, `home-${engine}-${viewport.width}x${viewport.height}.png`);
            await page.screenshot({ path: shot, fullPage: true });
            screenshots.push(path.relative(root, shot).split(path.sep).join('/'));
          }
          cases.push(observed);
          await context.close();
        }
      }
    } finally { await browser.close(); }
  }
} catch (error) { failures.push(error.stack); }
finally { server?.kill(); }

const sourceFiles = ['src/pages/Index.tsx', 'src/components/homepage-release/MobileBrainEntrance.tsx', 'public/brain-rooms/mobile-sheet.js', 'public/brain-rooms/mobile-sheet.css', 'src/components/homepage-release/markup.ts', 'src/components/homepage-release/runtime.js', 'src/components/homepage-release/component-styles.css', 'src/components/homepage-release/page.css', 'src/components/homepage-release/integration.css', 'src/components/homepage-release/homepageSections.ts', 'src/components/homepage-release/homepageSections.css', 'src/components/leadership-chapters/leadershipChapters.ts', 'src/styles/new-age-leadership-r5.css'];
const hashes = {};
for (const file of sourceFiles) hashes[file] = createHash('sha256').update(await readFile(path.join(root, file))).digest('hex');
const candidateDigest = createHash('sha256').update(JSON.stringify(hashes)).digest('hex');
const report = { at: new Date().toISOString(), origin, built: process.argv.includes('--built'), engines, candidateDigest, hashes, cases, screenshots, failures };
await writeFile(path.join(evidence, 'browser-report.json'), JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify({ cases: cases.length, screenshots: screenshots.length, failures }, null, 2));
if (!cases.length && !failures.length) failures.push('no cases ran');
if (failures.length) process.exitCode = 1;
