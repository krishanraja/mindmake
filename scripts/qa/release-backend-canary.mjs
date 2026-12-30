/**
 * The free brief, walked the way a visitor walks it: work email, the read and
 * its choices, the brief, "send", the confirm link from the email, one press.
 *
 *   npm run qa:brief-canary -- --rehearse
 *     Answers every backend call with invented data. Nothing is researched,
 *     stored or sent, so it needs no permission. It proves the walk itself.
 *
 *   MINDMAKE_RUN_DESIGNATED_CANARY=yes MINDMAKE_CANARY_EMAIL=<authorised inbox> \
 *     npm run qa:brief-canary
 *     The real thing: it researches a company and sends real email. Run it only
 *     when Krish has authorised that inbox. After "send" it waits for the
 *     confirm link on standard input. The link is used in memory, never printed.
 *     Add --read-only to stop at the brief, before anything is sent.
 *
 * QA_BASE_URL points it at another build. That build needs the three VITE_ settings
 * scripts/qa/lead-keyboard-check.mjs names, or the send button is switched off. The output never holds the address,
 * the link, an email body or a provider's reply.
 */
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import readline from 'node:readline';
import { chromium } from 'playwright';

const rehearse = process.argv.includes('--rehearse');
const readOnly = process.argv.includes('--read-only');
const origin = (process.env.QA_BASE_URL || 'https://mindmake.co').replace(/\/$/, '');
const email = rehearse ? 'anya.divekar@peldonrose.com' : process.env.MINDMAKE_CANARY_EMAIL;
if (!rehearse) {
  if (process.env.MINDMAKE_RUN_DESIGNATED_CANARY !== 'yes') throw new Error('Explicit canary opt-in required');
  if (!email) throw new Error('MINDMAKE_CANARY_EMAIL must name the authorised inbox');
}
const emit = value => console.log(JSON.stringify(value));

const executablePath = process.env.PLAYWRIGHT_CHROMIUM ?? (existsSync('/opt/pw-browsers/chromium') ? '/opt/pw-browsers/chromium' : undefined);
const browser = await chromium.launch(executablePath ? { executablePath } : {});
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
/* A canary is not a visitor, so it declines analytics before the page loads. */
await context.addInitScript(() => localStorage.setItem('mindmake_consent', 'declined'));

const calls = [];
let requestId;
if (rehearse) await context.route('**/functions/v1/**', async route => {
  const request = route.request();
  const headers = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization, x-client-info, apikey, content-type', 'access-control-allow-methods': 'POST, OPTIONS' };
  if (request.method() === 'OPTIONS') return route.fulfill({ status: 204, headers, body: '' });
  const json = body => route.fulfill({ status: 200, contentType: 'application/json', headers, body: JSON.stringify(body) });
  const url = request.url();
  if (url.includes('/enrich-company')) return json({ identity: { name: 'Peldon Rose' }, understanding: { descriptor: 'A workplace design and build company.', products: ['Office design'] }, synthesis: 'Peldon Rose designs and builds workplaces.' });
  if (url.includes('/submit-mindmake-brief')) {
    const body = request.postDataJSON();
    calls.push(body.action);
    if (body.action === 'request') { requestId = body.requestId; return json({ version: 2, success: true, status: 'verification_required', requestId }); }
    if (body.action === 'confirm') {
      assert.equal(body.requestId, requestId, 'The confirm press names another request');
      return json({ version: 2, success: true, status: 'confirmed', leadId: 'rehearsal', visitorDelivery: 'queued', operatorDelivery: 'queued', publicationInterestRecorded: false });
    }
  }
  return route.abort('blockedbyclient');
});
context.on('response', async response => {
  if (!response.url().includes('/functions/v1/') || response.request().method() === 'OPTIONS') return;
  const body = await response.json().catch(() => ({}));
  emit({ endpoint: new URL(response.url()).pathname.split('/').pop(), http: response.status(), status: body.status, visitorDelivery: body.visitorDelivery, operatorDelivery: body.operatorDelivery });
});

const nextLine = async () => {
  const input = readline.createInterface({ input: process.stdin, terminal: false });
  try { for await (const line of input) if (line.trim()) return line.trim(); } finally { input.close(); }
  throw new Error('No confirm link was given');
};

try {
  const page = await context.newPage();
  await page.goto(`${origin}/?start=brain`, { waitUntil: 'domcontentloaded' });
  const dialog = page.locator('.mm-brief-panel[role="dialog"]');
  await dialog.getByLabel('Work email', { exact: true }).fill(email);
  await dialog.getByRole('button', { name: /^Show me/ }).click();

  /* Live choices may take the deep read's time; the rehearsal has none. */
  const choice = dialog.locator('[data-deep="choices"] button').first();
  await choice.waitFor({ state: 'visible', timeout: 60000 });
  emit({ stage: 'read', choices: await dialog.locator('[data-deep="choices"] button').count() });
  await choice.click();
  await dialog.getByRole('heading', { name: /^Your brief for/ }).waitFor({ state: 'visible', timeout: 60000 });
  await dialog.locator('.is-brief[aria-busy="true"]').waitFor({ state: 'detached', timeout: 60000 });
  const words = (await dialog.locator('.is-brief').innerText()).split(/\s+/).length;
  assert(words > 60, 'The brief is empty');
  assert(!/undefined|NaN|Lorem ipsum/.test(await dialog.innerText()), 'The brief contains placeholder text');
  emit({ stage: 'brief', words });

  if (!readOnly) {
    await dialog.locator('.mm-brief-actions [data-mm-primary]').click();
    await dialog.locator('.mm-brief-sent').waitFor({ state: 'visible', timeout: 45000 });
    emit({ stage: 'sent', next: rehearse ? 'invented link' : 'paste the confirm link from the inbox' });

    const link = new URL(rehearse ? `${origin}/confirm#r=${requestId}&e=${encodeURIComponent(email)}&c=123456` : await nextLine());
    assert(link.origin === origin && link.pathname.replace(/\/$/, '') === '/confirm' && link.hash.length > 1, 'That is not a confirm link for this site');
    const confirm = await context.newPage();
    await confirm.goto(link.href, { waitUntil: 'domcontentloaded' });
    const press = confirm.locator('.mm-confirm-body [data-mm-primary]');
    await press.waitFor({ state: 'visible', timeout: 15000 });
    await confirm.waitForFunction(() => !location.hash, null, { timeout: 5000 });
    /* Mail scanners open links, so opening one must not send anything. */
    if (rehearse) assert.deepEqual(calls, ['request'], 'Opening the link confirmed the brief without a press');
    await press.click();
    await confirm.getByRole('heading', { name: 'Confirmed.', exact: true }).waitFor({ state: 'visible', timeout: 60000 });
    if (rehearse) assert.deepEqual(calls, ['request', 'confirm']);
    emit({ stage: 'confirmed' });
  }
  /* "Queued" means the mail service accepted it. Only the inbox proves arrival. */
  emit({ result: 'PASS', rehearsal: rehearse, inboxStillToCheck: !rehearse && !readOnly });
} finally { await browser.close(); }
