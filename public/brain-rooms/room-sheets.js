(() => {
  'use strict';
  // The desktop composition and the phone sheet use the same headings, art and actions.
  const phone = window.matchMedia('(max-width: 767px)');
  const placements = [];
  function placeOnPhone(element, parent) {
    if (!element || !parent) return;
    const home = document.createComment('room composition');
    element.before(home);
    placements.push({element, parent, home});
  }
  const opening = document.querySelector('.v-sheet-opening');
  if (opening) {
    placeOnPhone(document.getElementById('v-title'), opening);
    placeOnPhone(document.querySelector('.v-lede'), opening);
  }
  const closing = document.getElementById('next');
  if (document.body.classList.contains('room-creative')) {
    placeOnPhone(closing, document.getElementById('creative-story'));
  }
  function arrange() {
    for (const {element, parent, home} of placements) {
      if (phone.matches) parent.append(element);
      else home.after(element);
    }
  }

  // A cold Back can restore its old scroll position after a native link was followed.
  function atClosingAnchor() {
    const root = document.scrollingElement;
    const padding = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
    const margin = parseFloat(getComputedStyle(closing).scrollMarginTop) || 0;
    const start = scrollY + closing.getBoundingClientRect().top - padding - margin;
    const expected = Math.max(0, Math.min(start, root.scrollHeight - root.clientHeight));
    return Math.abs(scrollY - expected) <= 2;
  }
  const arrival = window.navigation?.activation?.entry?.url || performance.getEntriesByType('navigation')[0]?.name;
  // For a tap that preceded this deferred script, check the original layout before moving nodes.
  let requested = Boolean(arrival && !new URL(arrival).hash && location.hash === '#next' &&
    document.activeElement === closing && atClosingAnchor());
  arrange();
  phone.addEventListener('change', arrange);

  const early = new AbortController();
  const options = {capture: true, passive: true, signal: early.signal};
  const cancel = () => { requested = false; };
  for (const type of ['wheel', 'touchstart', 'pointerdown', 'keydown']) {
    window.addEventListener(type, cancel, options);
  }
  document.addEventListener('click', event => {
    requested = Boolean(event.target.closest?.('a[href="#next"]') && !event.defaultPrevented && event.button === 0 &&
      !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey);
  }, {signal: early.signal});
  window.addEventListener('hashchange', () => { if (location.hash !== '#next') cancel(); }, options);
  window.addEventListener('pagehide', () => { cancel(); early.abort(); }, options);
  function correctIfDisplaced() {
    early.abort();
    if (requested && location.hash === '#next' && document.activeElement === closing) {
      closing.scrollIntoView({block: 'start', behavior: 'instant'});
    }
  }
  async function settle() {
    await document.fonts?.ready;
    requestAnimationFrame(() => requestAnimationFrame(correctIfDisplaced));
  }
  if (document.readyState === 'complete') settle();
  else window.addEventListener('pageshow', settle, {once: true, signal: early.signal});
})();
