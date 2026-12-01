// Run after the build: node scripts/qa/room-anchor-history-check.mjs [external origin]
// PLAYWRIGHT_CHROMIUM may point to an installed Chromium executable, as in the homepage release check.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { startServer } from './serve-dist.mjs';

const external = process.argv[2] || process.env.MINDMAKE_RELEASE_URL;
const server = external ? null : await startServer(0);
const origin = external ? new URL(external).origin : `http://127.0.0.1:${server.address().port}`;
let browser;
const sizes = [{ width: 320, height: 568 }, { width: 390, height: 844 }];

async function readingPosition(page) {
  await page.goto(origin + '/visionary');
  await page.evaluate(() => document.fonts.ready);
  const toggle = page.locator('[data-mm-sheet-toggle]');
  if (await page.evaluate(() => scrollY > 8)) {
    await toggle.tap();
    await page.waitForFunction(() => scrollY < 4);
  }
  await toggle.tap();
  await page.waitForFunction(() => {
    const paper = document.querySelector('.mm-ms-paper').getBoundingClientRect();
    const header = document.querySelector('header[data-house]').getBoundingClientRect();
    return Math.abs(paper.top - header.bottom) < 3;
  });
  const y = await page.evaluate(() => scrollY);
  assert(y > 100, 'The reader must leave Vision from the story, away from the top.');
  await page.locator('.house-switch').tap();
  await page.waitForURL(url => url.pathname.replace(/\/$/, '') === '/creative');
  return y;
}

function position() {
  const header = document.querySelector('header[data-house]').getBoundingClientRect();
  const dock = document.querySelector('.mm-ms-dock').getBoundingClientRect();
  const heading = document.querySelector('#next h2').getBoundingClientRect();
  return { hash: location.hash, y: Math.round(scrollY), heading: Math.round(heading.top),
    visible: heading.top >= header.bottom - 2 && heading.bottom <= dock.top + 2 };
}

async function check(viewport, scenario) {
  const context = await browser.newContext({ viewport, isMobile: true, hasTouch: true, serviceWorkers: 'block',
    reducedMotion: viewport.width === 390 ? 'reduce' : 'no-preference' });
  const page = await context.newPage();
  page.setDefaultTimeout(10000);
  let hold = false;
  let release;
  let markPending;
  const pending = new Promise(resolve => { markPending = resolve; });
  const closedGate = new Promise(resolve => { release = resolve; });
  const held = new Set();
  const received = new Set();
  page.on('response', response => {
    if (held.has(response.url()) && response.ok()) received.add(response.url());
  });
  // Keep only the returning room's artwork and fonts pending. The document, CSS,
  // and real navigation script run normally and can receive an early tap.
  await context.route('**/brain-rooms/*', async route => {
    const request = route.request();
    if (hold && ['image', 'font'].includes(request.resourceType())) {
      held.add(request.url());
      markPending();
      await closedGate;
    }
    await route.continue();
  });
  let previousY;
  try {
    if (scenario !== 'direct') previousY = await readingPosition(page);
    hold = true;
    if (scenario === 'direct') await page.goto(origin + '/visionary#next', { waitUntil: 'domcontentloaded' });
    else await page.goBack({ waitUntil: 'domcontentloaded' });
    assert.equal(new URL(page.url()).pathname.replace(/\/$/, ''), '/visionary');
    await Promise.race([pending, page.waitForTimeout(4000)]);
    assert(held.size > 0 && received.size === 0, 'Expected pending room image/font requests before input.');
    const ready = await page.evaluate(() => document.readyState);
    assert.notEqual(ready, 'complete', 'The room must still be loading before the action.');
    if (scenario === 'early tap') {
      assert.equal(new URL(page.url()).hash, '');
      await Promise.all([
        page.waitForURL(url => url.hash === '#next', { waitUntil: 'commit' }).then(release),
        page.locator('.house-book').tap(),
      ]);
    }
    release();
    await page.waitForLoadState('load');
    await page.evaluate(() => document.fonts.ready);
    // An early hash and focused heading can look correct until late browser
    // history restoration wins. Judge the viewport after that load and paint.
    await page.waitForTimeout(1000);
    assert(received.size > 0, 'No delayed room asset successfully arrived.');
    const actual = await page.evaluate(position);
    const receipt = { width: viewport.width, scenario, previousY, ready, deferredResponses: received.size, ...actual };
    console.log(JSON.stringify(receipt));
    if (scenario === 'untouched Back') {
      assert.equal(actual.hash, '');
      assert(Math.abs(actual.y - previousY) <= 5, 'Back should restore the saved reading position.');
    } else {
      assert.equal(actual.hash, '#next');
      assert(actual.visible, 'The private-session heading must remain between the toolbar and dock.');
    }
  } finally {
    release();
    await context.close();
  }
}

try {
  browser = await chromium.launch(process.env.PLAYWRIGHT_CHROMIUM ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM } : {});
  console.log(`Checking Vision room history at ${origin}`);
  for (const size of sizes) {
    for (const scenario of ['early tap', 'untouched Back', 'direct']) {
      try { await check(size, scenario); }
      catch (error) {
        console.error(`FAIL ${size.width}px, ${scenario}: ${error.message}`);
        process.exitCode = 1;
      }
    }
  }
} finally {
  await Promise.all([browser?.close(), server && new Promise(resolve => server.close(resolve))]);
}
