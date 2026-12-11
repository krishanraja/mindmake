import { useSyncExternalStore } from "react";
import buildSnapshot from "@/data/publication.json";
import {
  READ_LINE_LABEL,
  parsePublication,
  readLineHref,
  readLineOpen,
  readPublication,
  type PublicationState,
  type ReadSurface,
} from "../../supabase/functions/_shared/publication";

/**
 * Whether the site shows the Read line, "Make Your Mind Up: Brain Food, free"
 * (M7, supabase/functions/_shared/publication.ts holds the rule).
 *
 * makeyourmindup's publication.json is read twice. At build time
 * scripts/fetch-publication.mjs writes it to src/data/publication.json, so a
 * page opened offline still knows the last send; its date is judged against
 * the reader's clock, so a build that is a week old hides the line by itself.
 * At runtime the page asks publication.json again, once, the first time a
 * surface that carries the line appears, and that answer wins. A runtime read
 * that fails leaves the build's answer, which can only age towards hidden.
 *
 * A server render never shows the line: none of the surfaces that carry it
 * exist before a reader acts, and the server snapshot keeps hydration exact.
 */

export { READ_LINE_LABEL, readLineHref };
export type { ReadSurface };

const BUILD: PublicationState | null = parsePublication(buildSnapshot);

let state: PublicationState | null = BUILD;
let open = readLineOpen(state, Date.now());
let asked = false;
const listeners = new Set<() => void>();

function publish(next: PublicationState | null, now: number) {
  state = next;
  const nextOpen = readLineOpen(state, now);
  if (nextOpen === open) return;
  open = nextOpen;
  listeners.forEach((listener) => listener());
}

/**
 * Asks publication.json now. A failed read keeps what is known, judged again
 * against the clock. Exported for tests, which pass their own fetcher.
 */
export async function refreshReadLine(fetcher: typeof fetch = fetch, now: () => number = Date.now): Promise<boolean> {
  const live = await readPublication(fetcher);
  publish(live ?? state, now());
  return open;
}

/** Puts the gate back to the build's answer. For tests. */
export function resetReadLine(next: PublicationState | null = BUILD, now = Date.now()) {
  asked = false;
  state = next;
  open = readLineOpen(state, now);
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  /* One runtime read per page load. The test suite never reaches the network:
     it drives the gate with refreshReadLine and its own fetcher. */
  if (!asked && import.meta.env.MODE !== "test") {
    asked = true;
    void refreshReadLine();
  }
  return () => listeners.delete(listener);
}

/* A surface whose line is switched off listens to nothing and asks nothing. */
const subscribeQuietly = () => () => undefined;

/**
 * True while the Read line shows. `enabled` false (a surface whose own switch
 * is off, such as the private audit) never reads makeyourmindup.ai and always
 * answers false, so a page that promises nothing leaves it sends nothing.
 */
export function useReadLine(enabled = true): boolean {
  return useSyncExternalStore(enabled ? subscribe : subscribeQuietly, () => enabled && open, () => false);
}
