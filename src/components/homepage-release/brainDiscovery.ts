/** An entrance in the uncovered part of the opening film. The site menu,
 * hero text, scrolling and primary action keep their usual behaviour. */
export function mountBrainDiscovery(root: HTMLElement) {
  const lifetime = new AbortController();
  const { signal } = lifetime;
  let choice: HTMLDialogElement | undefined;

  function openChoice(event: MouseEvent) {
    if (choice?.open) return;
    // Safari does not focus a button on pointer activation. Give the
    // native dialog a stable place to return focus on every browser.
    (event.currentTarget as HTMLButtonElement).focus({ preventScroll: true });
    const dialog = document.createElement("dialog");
    choice = dialog;
    dialog.className = "mm-discovery";
    dialog.setAttribute("aria-label", "Choose a brain");
    // Only load the two illustrations on discovery. Both destinations are
    // standalone documents and must bypass the site's client-side router.
    dialog.innerHTML = `
      <button type="button" aria-label="Close" autofocus>
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="m3 3 14 14M17 3 3 17"/></svg>
      </button>
      <a data-mm-native rel="nofollow" href="/visionary">
        <img src="/art/start13-eye-1.webp" alt="">
        <span>Vision Brain</span>
      </a>
      <a data-mm-native rel="nofollow" href="/creative">
        <img src="/art/start12-silk.webp" alt="">
        <span>Creative Brain</span>
      </a>`;
    dialog.addEventListener("close", () => {
      dialog.remove();
      if (choice === dialog) choice = undefined;
    }, { once: true });
    dialog.addEventListener("click", (event) => {
      const target = event.target;
      if (target === dialog || (target instanceof Element && target.closest("button"))) dialog.close();
    });
    document.body.append(dialog);
    dialog.showModal();
  }

  const stages = root.querySelectorAll<HTMLElement>(".r3-opening .hero-stage");
  for (const stage of stages) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "mm-film-detail";
    button.setAttribute("aria-label", "Explore the artwork");
    button.setAttribute("aria-haspopup", "dialog");
    button.addEventListener("click", openChoice, { signal });
    stage.append(button);
    const heading = stage.querySelector("h1");
    if (stage.closest(".preview-mobile") && heading) {
      // The heading changes width with the rotation and the reader's font
      // settings. Leave the text itself selectable, even on short screens.
      const fit = () => {
        // Layout offsets ignore the opening animation and its translation.
        const gap = heading.offsetTop - 6;
        button.style.height = `${Math.max(0, Math.floor(gap))}px`;
      };
      fit();
      if (!window.ResizeObserver) {
        window.addEventListener("resize", fit, { signal });
      } else {
        const bounds = new ResizeObserver(fit);
        bounds.observe(stage);
        stage.querySelectorAll(".hero-copy > *").forEach((item) => bounds.observe(item));
        signal.addEventListener("abort", () => bounds.disconnect());
      }
    }
    signal.addEventListener("abort", () => button.remove());
  }
  // A back/forward-cache return should not leave the old modal in front.
  window.addEventListener("pagehide", () => choice?.close(), { signal });
  return () => {
    lifetime.abort();
    choice?.close();
    choice?.remove();
  };
}
