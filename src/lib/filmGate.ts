/**
 * Films never compete with the pictures (Krish, 2026-11-04: "Some of the
 * images take up to 10 seconds to load on a user's first visit"). On a slow
 * line a three-megabyte loop started at once took the whole connection for
 * twenty seconds, and the pictures waited behind it.
 *
 * A film may start downloading once the page has loaded (every picture and
 * font the first screen asked for) and the browser has a quiet moment, or
 * at the latest FILM_WAIT_CAP_MS after this is first asked, so a long tail of
 * pictures further down cannot hold the film back for good. On a connection
 * that asks to save data, or reports itself as 2G or slower, it never does:
 * the poster stays, which is what the page shows anyway until a film plays.
 *
 * A "3g" report no longer stops the film (Krish, 2026-12-05: "the video
 * doesn't play", on a phone on LTE). Chrome derives that label from measured
 * round trips, and an ordinary LTE line at 350ms reports "3g", so the gate
 * was keeping the film off most phones.
 */
export const FILM_WAIT_CAP_MS = 3000;
type Connection = { saveData?: boolean; effectiveType?: string };

let gate: Promise<boolean> | null = null;

const slowLine = () => {
  const connection = (navigator as Navigator & { connection?: Connection }).connection;
  return Boolean(connection?.saveData) || /^(slow-2g|2g)$/.test(connection?.effectiveType ?? "");
};

/** Resolves true once films may load, false when they should not load at all. */
export function filmsMayLoad(): Promise<boolean> {
  if (typeof window === "undefined") return Promise.resolve(false);
  gate ??= new Promise<boolean>((resolve) => {
    if (slowLine()) { resolve(false); return; }
    const idle = () => {
      const ric = (window as Window & { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number }).requestIdleCallback;
      if (ric) ric(() => resolve(true), { timeout: 1500 });
      else window.setTimeout(() => resolve(true), 300);
    };
    if (document.readyState === "complete") { idle(); return; }
    window.addEventListener("load", idle, { once: true });
    window.setTimeout(() => resolve(true), FILM_WAIT_CAP_MS);
  });
  return gate;
}

/**
 * Plays a film once films may load. A film marked `preload="none"` has
 * fetched nothing until now; `play()` starts its download.
 */
export function playWhenFilmsMayLoad(video: HTMLVideoElement, stillWanted: () => boolean = () => true): void {
  void filmsMayLoad().then((ok) => {
    if (ok && stillWanted()) video.play().catch(() => {});
  });
}
