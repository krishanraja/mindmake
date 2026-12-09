import fs from 'node:fs';
import path from 'node:path';

// The Read line, "Make Your Mind Up: Brain Food, free" (M7), shows only while
// Brain Food is sending: while makeyourmindup's /.well-known/publication.json
// says sending and its last_brain_food_sent is 7 days old or less
// (supabase/functions/_shared/publication.ts).
//
// This is the build-time read. It writes the two fields the gate uses to
// src/data/publication.json; the page reads publication.json again at runtime
// (src/lib/publicationGate.ts). The build never fails on it. An answer that
// cannot be read, or says "unknown", keeps the file as it is: the date in it
// is judged against the reader's clock, so a kept answer can only age towards
// hidden, never towards shown.
const SOURCE = 'https://makeyourmindup.ai/.well-known/publication.json';
const target = path.join(process.cwd(), 'src/data/publication.json');

try {
  const response = await fetch(SOURCE, { headers: { accept: 'application/json' }, signal: AbortSignal.timeout(8000) });
  if (!response.ok) throw new Error(`publication.json answered ${response.status}`);
  const body = await response.json();
  if (typeof body?.sending !== 'boolean') throw new Error('publication.json has no sending value');
  if (body.state === 'unknown') throw new Error('publication.json does not know whether Brain Food is sending');
  const last = body.last_brain_food_sent;
  if (last !== null && (typeof last !== 'string' || !Number.isFinite(Date.parse(last)))) throw new Error('last_brain_food_sent is not a date');
  const next = `${JSON.stringify({ sending: body.sending, last_brain_food_sent: last }, null, 2)}\n`;
  if (!fs.existsSync(target) || fs.readFileSync(target, 'utf8') !== next) fs.writeFileSync(target, next);
  console.log(JSON.stringify({ status: 'PASS', publication: JSON.parse(next) }));
} catch (error) {
  console.log(JSON.stringify({ status: 'KEPT', reason: String(error?.message ?? error), publication: JSON.parse(fs.readFileSync(target, 'utf8')) }));
}
