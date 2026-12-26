// Mobile history, deep links and early input on the two standalone Brain pages.
// Run after the build or pass a release origin. Use real assets and native Back.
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
  page.setDefaultTimeout(15000);
  const path = '/' + room;
  const sibling = room === 'visionary' ? '/creative' : '/visionary';
  const meet = page.locator('#meet');
  const dialog = page.locator('#letter');
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));

  // Keep both the poster and its replacement pending so an early tap cannot
  // accidentally be handled by the fully loaded page. Routing disables cache.
  let blocking = false;
  let unblock;
  const gate = new Promise(resolve => { unblock = resolve; });
  const delayed = new Map();
  const loaded = new Set();
  await context.route('**/*', async route => {
    const request = route.request();
    const type = request.resourceType();
    // Chromium gives up on the fade after about four seconds. A script below the
    // stylesheet waits for it, so whatever ignores that must stand above it.
    if (blocking && type === 'stylesheet' && scenario === 'slow stylesheet') {
      await new Promise(resolve => setTimeout(resolve, 5000));
    }
    if (blocking && ['script', 'image', 'font'].includes(type)) {
      delayed.set(request.url(), type);
      await gate;
    }
    await route.continue();
  });
  page.on('response', response => {
    if (delayed.has(response.url()) && response.ok()) loaded.add(delayed.get(response.url()));
  });

  try {
    if (scenario !== 'direct') {
      await page.goto(origin + path);
      await page.locator('#object.live').waitFor();
      assert.equal(await page.locator('#swap').getAttribute('href'), sibling);
      await page.locator('#swap').tap();
      await page.waitForURL(origin + sibling);
      await page.locator('#object.live').waitFor();
      assert.equal(await page.locator('#swap').getAttribute('href'), path);
    }
    blocking = true;
    // Old shared fragments must still reach a usable opening. The new rooms
    // have one screen, so Back should restore the whole scene at the top.
    const fragment = scenario === 'direct' ? '#next' : '';
    if (scenario === 'direct') await page.goto(origin + path + fragment, { waitUntil: 'commit' });
    else await page.goBack({ waitUntil: 'commit' });
    await page.locator('html.starting:not(.assembling) #meet').waitFor();
    for (const kind of ['script', 'image', 'font']) {
      assert([...delayed.values()].includes(kind), 'Missing delayed ' + kind);
    }
    assert.equal(loaded.size, 0);
    if (scenario === 'early tap') {
      await meet.tap();
      assert.equal(await dialog.isVisible(), false, 'Expected the bundle still to be pending');
    }
    unblock();
    await page.waitForLoadState('load');
    await page.evaluate(() => document.fonts.ready);
    await page.locator('html.running:not(.starting) #object.live').waitFor();
    for (const kind of ['script', 'image', 'font']) {
      assert(loaded.has(kind), 'Missing recovered ' + kind);
    }

    assert.equal(page.url(), origin + path + fragment);
    assert.equal(await page.locator('html').getAttribute('data-kind'), room);
    assert.match(await page.locator('meta[name=robots]').getAttribute('content'), /noindex,\s*nofollow/);
    assert.equal(await page.locator('meta[name=referrer]').getAttribute('content'), 'no-referrer');
    if (scenario !== 'early tap') {
      assert.equal(await dialog.isVisible(), false, 'Unexpected dialog on arrival');
      await meet.tap();
    }
    await dialog.locator('#friend.live').waitFor();
    const contact = dialog.locator('a.mail');
    assert.match(await contact.getAttribute('href'), /^mailto:krish@mindmake\.co\?/);
    await dialog.getByRole('button', { name: 'Challenge' }).tap();
    assert.equal(await dialog.locator('#modes [aria-pressed=true]').innerText(), 'Challenge');
    await dialog.getByRole('button', { name: 'Close' }).tap();
    await dialog.waitFor({ state: 'hidden' });
    assert.equal(await page.evaluate(() => scrollY), 0);
    for (const selector of ['#swap', '#object', '#meet']) {
      const box = await page.locator(selector).boundingBox();
      assert(box && box.y >= -1 && box.y + box.height <= height + 1,
        selector + ' left the viewport ' + JSON.stringify(box));
    }
    assert.deepEqual(errors, []);
    console.log(JSON.stringify({ room, width, scenario, loaded: [...loaded] }));
  } finally {
    unblock();
    await context.close();
  }
}
// Chromium may decline the fade between the rooms before any page code can hold
// its promise, which failed this check at random. The rooms ignore those two
// rejections and nothing else, so prove both halves here on every run.
async function checkDeclinedFade(room) {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  try {
    await page.goto(origin + '/' + room);
    await page.evaluate(() => {
      Promise.reject(new DOMException('Transition was skipped', 'AbortError'));
      Promise.reject(new DOMException('Transition was aborted because of invalid state. Page already revealed', 'InvalidStateError'));
      Promise.reject(new DOMException('The operation was aborted', 'AbortError'));
      Promise.reject(new DOMException('Transition was aborted because of invalid state', 'InvalidStateError'));
      Promise.reject(new Error('Transition was skipped'));
    });
    await page.waitForFunction(() => new Promise(resolve => setTimeout(() => resolve(true), 250)));
    assert.deepEqual(errors, ['The operation was aborted', 'Transition was aborted because of invalid state', 'Transition was skipped']);
    console.log(JSON.stringify({ room, scenario: 'declined fade' }));
  } finally {
    await page.close();
  }
}
try {
  browser = await chromium.launch(process.env.PLAYWRIGHT_CHROMIUM ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM } : {});
  for (const room of ['visionary', 'creative']) {
    try { await checkDeclinedFade(room); }
    catch (e) { console.error('FAIL', room, 'declined fade', e.message); process.exitCode = 1; }
  }
  for (const [width, height] of [[320, 568], [390, 844]]) {
    for (const scenario of ['early tap', 'untouched Back', 'slow stylesheet', 'direct']) {
      await Promise.all(['visionary', 'creative'].map(async room => {
        try { await check(width, height, room, scenario); }
        catch (e) { console.error('FAIL', room, width, scenario, e.message); process.exitCode = 1; }
      }));
    }
  }
} finally {
  await Promise.all([browser?.close(), server && new Promise(resolve => server.close(resolve))]);
}
