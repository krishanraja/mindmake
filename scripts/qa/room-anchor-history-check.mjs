// Run after the build, optionally against a supplied origin.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { startServer } from './serve-dist.mjs';

const external = process.argv[2] || process.env.MINDMAKE_RELEASE_URL;
const server = external ? null : await startServer(0);
const origin = external ? new URL(external).origin : 'http://127.0.0.1:' + server.address().port;
let browser;

async function check(width, height, room, scenario) {
  const context = await browser.newContext({ viewport: { width, height }, isMobile: true, hasTouch: true,
    serviceWorkers: 'block', reducedMotion: width === 390 ? 'reduce' : 'no-preference' });
  const page = await context.newPage();
  page.setDefaultTimeout(9000);
  const path = '/' + room;
  const sibling = room === 'visionary' ? '/creative' : '/visionary';
  const story = room === 'visionary' ? '#possibility' : '#opening';
  let blocking = false;
  let unblock, notify;
  const pending = new Promise(resolve => { notify = resolve; });
  const gate = new Promise(resolve => { unblock = resolve; });
  const delayed = new Set();
  const loaded = new Set();
  // Delay only real fonts/artwork on the returning document. Preserve the
  // actual JS, native Back behaviour and reader input throughout the test.
  await context.route('**/brain-rooms/**', async route => {
    const request = route.request();
    if (blocking && ['image', 'font'].includes(request.resourceType())) {
      delayed.add(request.url());
      notify();
      await gate;
    }
    await route.continue();
  });
  page.on('response', r => { if (delayed.has(r.url()) && r.ok()) loaded.add(r.url()); });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  let previousY;
  try {
    if (scenario !== 'direct') {
      await page.goto(origin + path);
      await page.evaluate(() => document.fonts.ready);
      await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
      previousY = await page.evaluate(() => scrollY);
      assert(previousY > 100);
      await page.locator('footer a[href="' + sibling + '"]').tap();
      await page.waitForURL(origin + sibling);
    }
    blocking = true;
    if (scenario === 'direct') await page.goto(origin + path + '#next', { waitUntil: 'domcontentloaded' });
    else await page.goBack({ waitUntil: 'domcontentloaded' });
    await Promise.race([pending, page.waitForTimeout(3000)]);
    assert(delayed.size > 0 && loaded.size === 0, 'Expected a pending font or illustration.');
    if (scenario === 'early tap') {
      // The new header opens email. The story link is now the in-page action.
      await page.locator('.opening a[href="' + story + '"]').tap();
      await page.waitForURL(origin + path + story, { waitUntil: 'commit' });
    }
    unblock();
    await page.waitForLoadState('load');
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(450);
    assert(loaded.size > 0, 'Expected at least one delayed asset to load.');
    assert.deepEqual(errors, []);
    const url = new URL(page.url());
    assert.equal(url.pathname, path);
    const y = await page.evaluate(() => scrollY);
    if (scenario === 'untouched Back') {
      assert.equal(url.hash, '');
      assert(Math.abs(previousY - y) <= 5, 'Back lost the footer reading position.');
    } else {
      const fragment = scenario === 'direct' ? '#next' : story;
      assert.equal(url.hash, fragment);
      const box = await page.locator(fragment + ' h2').first().boundingBox();
      assert(box && box.y >= -2 && box.y + box.height <= height + 2,
        fragment + ' heading left the viewport ' + JSON.stringify(box));
    }
    assert.match(await page.locator('meta[name=robots]').getAttribute('content'), /noindex,\s*nofollow/);
    assert.equal(await page.locator('meta[name=referrer]').getAttribute('content'), 'no-referrer');
    assert.match(await page.locator('#next a').first().getAttribute('href'), /^mailto:krish@mindmake\.co\?/);
    console.log(JSON.stringify({room,width,scenario,previousY,y,loaded:loaded.size}));
  } finally {
    unblock();
    await context.close();
  }
}
try {
  browser = await chromium.launch(process.env.PLAYWRIGHT_CHROMIUM ? {executablePath: process.env.PLAYWRIGHT_CHROMIUM} : {});
  for (const [width,height] of [[320,568],[390,844]]) {
    for (const scenario of ['early tap','untouched Back','direct']) {
      await Promise.all(['visionary','creative'].map(async room => {
        try { await check(width,height,room,scenario); }
        catch (e) { console.error('FAIL',room,width,scenario,e.message); process.exitCode = 1; }
      }));
    }
  }
} finally {
  await Promise.all([browser?.close(), server && new Promise(resolve => server.close(resolve))]);
}
