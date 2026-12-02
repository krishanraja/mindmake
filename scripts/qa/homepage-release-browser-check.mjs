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
//  - each of the five curtains lifts on a tap without resizing the row;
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

const openAndClose = async (page, label, locator) => {
  await locator.scrollIntoViewIfNeeded();
  await locator.click();
  await page.waitForFunction(() => new URL(location.href).searchParams.get('start') === 'brain', null, { timeout: 10000 }).catch(() => {});
  assert(new URL(page.url()).searchParams.get('start') === 'brain', `${label}: opens the brief at the AI brain's door`);
  /* The brief loads on demand, so it is waited for before it is judged. */
  const dialog = page.locator('[role="dialog"]:visible').first();
  await dialog.waitFor({ state: 'visible', timeout: 10000 }).catch(() => {});
  assert(await dialog.isVisible().catch(() => false), `${label}: the brief is on screen`);
  await settle(page);
  await page.keyboard.press('Escape');
  await page.locator('[role="dialog"]:visible').first().waitFor({ state: 'hidden', timeout: 10000 }).catch(() => {});
  await page.waitForFunction(() => !new URL(location.href).searchParams.get('start'), null, { timeout: 10000 }).catch(() => {});
  await settle(page); await settle(page);
  assert(!new URL(page.url()).searchParams.get('start'), `${label}: Escape closes the brief`);
  assert(await locator.evaluate(node => document.activeElement === node), `${label}: focus returns to the button that opened it`);
};

try {
  for (let i = 0; i < 100; i++) { try { if ((await fetch(origin)).ok) break; } catch {} await new Promise(r => setTimeout(r, 100)); }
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
          await page.goto(origin, { waitUntil: 'domcontentloaded', timeout: 60000 });
          await page.evaluate(() => document.fonts.ready);
          await page.waitForSelector(viewport.width < 768 ? '.mm-ms-home' : '.hs-section', { timeout: 60000 });
          await settle(page);
          console.log(`Testing ${label}`);
          const observed = { label, viewport };

          if (viewport.width < 768) {
            const sheet = page.locator('.mm-ms-home');
            const menu = sheet.locator('[data-mm-mobile-menu]');
            const paper = sheet.locator('.mm-ms-paper');
            const dock = sheet.locator('.mm-ms-dock');
            assert(await sheet.isVisible(), label + ': mobile entrance is on screen');
            for (const route of ['/visionary', '/creative']) {
              assert(await sheet.locator('a[href="' + route + '"]').isVisible(), label + ': door ' + route);
            }
            assert(await sheet.getByRole('link', { name: /Brain Food: Weekly Digest/i }).getAttribute('href') === 'https://www.makeyourmindup.ai/#subscribe', label + ': the digest goes directly to signup');
            await page.evaluate(() => scrollTo({top: 0, behavior: 'instant'}));
            await settle(page);
            const before = await Promise.all([menu.boundingBox(), paper.boundingBox(), dock.boundingBox()]);
            await page.evaluate(() => scrollBy({top: 180, behavior: 'instant'}));
            await settle(page);
            const after = await Promise.all([menu.boundingBox(), paper.boundingBox(), dock.boundingBox()]);
            assert(before.every(Boolean) && after.every(Boolean) && Math.abs(before[0].y-after[0].y) < 2 &&
              before[1].y-after[1].y > 100 && Math.abs(before[2].y-after[2].y) < 2, label + ': toolbar and actions stay put as the paper moves');
            if (checkUnansweredFooter) {
              // Opening/closing the menu and the brief must still work when
              // an unanswered analytics choice is on screen above the dock.
              const reachEnd = () => page.evaluate(() => scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
              await reachEnd();
              await page.getByRole('region', { name: 'Privacy notice' }).waitFor();
              await reachEnd();
              await settle(page);
            }
            await menu.click();
            await page.locator('.r3-navigation.is-open').waitFor();
            await page.keyboard.press('Escape');
            await page.waitForFunction(() => document.activeElement?.hasAttribute('data-mm-mobile-menu'));
            await openAndClose(page, label + '/mobile brief', sheet.locator('[data-mm-mobile-start]'));
            if (checkUnansweredFooter) {
              const notice = page.getByRole('region', { name: 'Privacy notice' });
              assert(await notice.evaluate(node => getComputedStyle(node).position === 'static'), label + ': choice follows the footer');
              await notice.getByRole('button', { name: 'Decline' }).click();
              assert(await page.evaluate(() => localStorage.getItem('mindmake_consent')) === 'essential', label + ': privacy choice persisted');
            }
            assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), label + ': mobile sheet fits');
            if (reducedMotion === 'reduce') {
              const shot = path.join(evidence, 'sheet-' + label + '.png');
              await page.screenshot({ path: shot });
              screenshots.push(path.relative(root, shot).split(path.sep).join('/'));
            }
            observed.mobileSheet = true;
            // Direct links to the existing evidence still expose the full original
            // page. Exercise the inherited mobile contract through that entry.
            await page.goto(new URL('/#ways', origin).href);
            await page.locator('#ways').waitFor();
            // Focus moves immediately, even when the fragment scroll is
            // still animating. Start the next measurement at its real landing.
            await page.waitForFunction(() => {
              const target = document.getElementById('ways');
              if (!target || document.activeElement !== target) return false;
              const inset = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
              return Math.abs(target.getBoundingClientRect().top - inset) < 2;
            });
            await settle(page);
          }

          assert(await page.locator('.mm-home-approved h1:visible').textContent() === 'AI can copy almost anything except your taste.', `${label}: approved opening`);
          const order = await page.evaluate(() => ['#opening', '#hs-problem-title', '#ways-title', '#hs-get-title', '#footer'].map(selector => {
            const node = document.querySelector(selector);
            return node ? node.getBoundingClientRect().top + scrollY : null;
          }));
          observed.order = order;
          assert(order.every((top, i) => top !== null && (i === 0 || top > order[i - 1])), `${label}: opening, three sheets and footer in order (${order.join(', ')})`);

          /* Nothing pins: each section moves exactly as far as the page does. */
          const sticky = await page.evaluate(() => [...document.querySelectorAll('.mm-homepage-release main *')].filter(node => getComputedStyle(node).position === 'sticky').map(node => node.className || node.tagName));
          assert(!sticky.length, `${label}: nothing on the page is sticky (${sticky.slice(0, 3).join(', ')})`);
          for (const selector of ['.hs-problem', '.hs-ways', '.hs-build']) {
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
          const ways = await page.locator('#site [data-mm-primary]').evaluateAll(nodes => nodes.map(node => node.getAttribute('href')));
          assert(ways.length >= 2 && ways.every(href => href === '/ai-brain'), `${label}: every way forward leads to /ai-brain (${ways.join(', ')})`);

          /* The curtains (Krish, 2026-12-02): each lifts on a tap, and the five never change size. */
          const curtains = page.locator('[data-hs-trap]');
          assert(await curtains.count() === 5, `${label}: five curtained cards`);
          const traps = page.locator('.hs-traps-track');
          await traps.scrollIntoViewIfNeeded();
          const trapsHeight = await traps.evaluate(node => node.offsetHeight);
          for (let i = 1; i < 5; i++) {
            if (!(await curtains.nth(i).isVisible())) continue;
            await curtains.nth(i).scrollIntoViewIfNeeded();
            await curtains.nth(i).click();
            await page.waitForTimeout(reducedMotion === 'reduce' ? 400 : 1200);
            assert(await curtains.nth(i).getAttribute('aria-pressed') === 'true', `${label}: curtain ${i + 1} lifts`);
            const panel = await curtains.nth(i).evaluate(node => { const card = node.getBoundingClientRect(); const curtain = node.querySelector('.hs-trap-panel').getBoundingClientRect(); return { opacity: getComputedStyle(node.querySelector('.hs-trap-panel')).opacity, clear: curtain.bottom <= card.top + 1 }; });
            assert(panel.clear || Number(panel.opacity) < .05, `${label}: curtain ${i + 1} clears its card`);
            const now = await traps.evaluate(node => node.offsetHeight);
            assert(Math.abs(now - trapsHeight) <= 1, `${label}: curtain ${i + 1} lifts without resizing the row (${trapsHeight} to ${now})`);
          }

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
          assert(await page.locator('.r3-opening .hs-start-button:visible').first().getAttribute('href') === '/ai-brain', `${label}/hero: the way in leads to /ai-brain`);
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
