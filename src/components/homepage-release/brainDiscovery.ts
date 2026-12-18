// Resolve the images before the entrance is interactive. Keep the decoded
// elements across dismissals. Older browsers and client-side arrivals from
// another route can use the original WebPs.
function preview(source: string | undefined, fallback: string) {
  const image = new Image();
  image.alt = "";
  if (source) {
    image.addEventListener("error", () => { image.src = fallback; }, { once: true });
  }
  image.src = source || fallback;
  void image.decode?.().catch(() => {});
  return image;
}

// The stills stay underneath. A slow connection, a blocked play request
// or a change in motion preference must never leave a blank link.
function animateChoice(dialog: HTMLDialogElement) {
  const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  function stop() {
    for (const video of dialog.querySelectorAll("video")) {
      video.pause();
      video.removeAttribute("src");
      video.load();
      video.remove();
    }
  }
  function update() {
    stop();
    if (!dialog.open || !motion.matches || connection?.saveData) return;
    for (const frame of dialog.querySelectorAll<HTMLElement>("[data-loop]")) {
      const clip = document.createElement("video");
      clip.setAttribute("aria-hidden", "true");
      clip.muted = true;
      clip.playsInline = true;
      clip.loop = true;
      clip.src = frame.dataset.loop!;
      frame.append(clip);
      void clip.play().then(() => clip.classList.add("playing"), () => clip.remove());
    }
  }
  motion.addEventListener("change", update);
  dialog.addEventListener("close", () => {
    motion.removeEventListener("change", update);
    stop();
  }, { once: true });
  update();
}

/** An entrance in the uncovered part of the opening film. The site menu,
 * hero text, scrolling and primary action keep their usual behaviour. */
export function mountBrainDiscovery(root: HTMLElement) {
  const lifetime = new AbortController();
  const { signal } = lifetime;
  const art = document.getElementById("mm-chooser-art")?.dataset;
  const eye = preview(art?.eye, "/art/start13-eye-1.webp");
  const silk = preview(art?.silk, "/art/start12-silk.webp");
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
    // Create the links only on discovery. Both pages use native navigation.
    dialog.innerHTML = `
      <button type="button" aria-label="Close" autofocus>
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="m3 3 14 14M17 3 3 17"/></svg>
      </button>
      <a data-mm-native rel="nofollow" href="/visionary">
        <span class="mm-discovery-art" data-loop="/art/chooser-eye.mp4"></span>
        <span>Vision Brain</span>
      </a>
      <a data-mm-native rel="nofollow" href="/creative">
        <span class="mm-discovery-art" data-loop="/art/chooser-silk.mp4"></span>
        <span>Creative Brain</span>
      </a>`;
    const [vision, creative] = dialog.querySelectorAll(".mm-discovery-art");
    vision.append(eye);
    creative.append(silk);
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
    animateChoice(dialog);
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
