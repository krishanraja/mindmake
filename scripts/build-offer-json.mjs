#!/usr/bin/env node
// Writes public/.well-known/offer.json from src/lib/offer.ts, so the site, CTRL
// and makeyourmindup read the offer's words from one place. Runs in the build
// before Vite copies public/. Only publicOffer() is written: the private
// first-session terms never leave offer.ts.
//
//   node scripts/build-offer-json.mjs           write the file
//   node scripts/build-offer-json.mjs --check   fail if the committed file is stale
//
// Node reads the TypeScript directly (type stripping, Node 22.18 and later).
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { publicOffer } from "../src/lib/offer.ts";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
export const offerJsonPath = resolve(root, "public/.well-known/offer.json");
export const offerJson = () => `${JSON.stringify(publicOffer(), null, 2)}\n`;

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const next = offerJson();
  if (process.argv.includes("--check")) {
    const current = await readFile(offerJsonPath, "utf8").catch(() => "");
    if (current !== next) {
      console.error("public/.well-known/offer.json is stale: run node scripts/build-offer-json.mjs");
      process.exit(1);
    }
    console.log("offer.json matches src/lib/offer.ts");
  } else {
    await mkdir(dirname(offerJsonPath), { recursive: true });
    await writeFile(offerJsonPath, next);
    console.log("wrote public/.well-known/offer.json");
  }
}
