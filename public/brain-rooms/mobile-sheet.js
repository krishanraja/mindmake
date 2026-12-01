/* The paper moves with the document. Wheel, touch, Page Down and a reader's
   own anchors all use the same scroll position, including inside the room. */
(() => {
  'use strict';
  if (window.MindmakeMobileSheet) return;
  const selector = '[data-mm-mobile-sheet]';
  const mobile = matchMedia('(max-width: 767px)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const mounted = new Map();
  const initialized = new WeakSet();
  function mount(root) {
    if (mounted.has(root)) return mounted.get(root);
    const spacer = root.querySelector('.mm-ms-spacer');
    const paper = root.querySelector('.mm-ms-paper');
    const control = root.querySelector('[data-mm-sheet-toggle]');
    if (!spacer || !paper) return () => {};
    const label = control?.querySelector('[data-mm-sheet-label]');
    const arrow = control?.querySelector('[data-mm-sheet-arrow]');
    const stage = root.querySelector('.mm-ms-stage');
    const originalHref = control?.getAttribute('href');
    let frame = 0;
    let revealed;
    let pageTop = 0;
    let travel = 1;
    function measure() {
      if (!mobile.matches) return;
      pageTop = spacer.getBoundingClientRect().top + scrollY;
      const clearance = stage ? parseFloat(getComputedStyle(stage).top) || 0 : 0;
      travel = Math.max(1, spacer.offsetHeight - clearance);
    }
    function draw() {
      frame = 0;
      if (!mobile.matches) return;
      const offset = Math.max(0, scrollY - pageTop);
      const open = Math.max(0, Math.min(1, 1 - offset / travel));
      root.style.setProperty('--mm-sheet-open', open.toFixed(3));
      root.style.setProperty('--mm-sheet-glint', (8 + open * 83).toFixed(1) + '%');
      const next = offset < 10;
      if (next === revealed) return;
      revealed = next;
      if (control && originalHref) control.setAttribute('href', next && paper.id ? '#' + paper.id : originalHref);
      if (label) label.textContent = next ? (control.dataset.mmSheetReadLabel || 'Show the doors') : 'Reveal artwork';
      if (arrow) arrow.textContent = next ? '\u2191' : '\u2193';
    }
    function queue() {
      if (mobile.matches && !frame) frame = requestAnimationFrame(draw);
    }
    function resize() { measure(); queue(); }
    function toggle(event) {
      if (!mobile.matches || event.defaultPrevented || event.button !== 0 || event.metaKey || event.altKey || event.ctrlKey || event.shiftKey) return;
      event.preventDefault();
      measure();
      const top = scrollY <= pageTop + 10 ? pageTop + travel : pageTop;
      scrollTo({top, behavior: reduced.matches ? 'instant' : 'smooth'});
    }
    function enter() {
      if (!mobile.matches) return;
      measure();
      const navigation = performance.getEntriesByType('navigation')[0];
      if (!initialized.has(root) && root.dataset.mmSheetInit === 'peek' && !location.search && !location.hash &&
          scrollY < 2 && (!navigation || navigation.type === 'navigate')) {
        const peek = Math.max(0, Math.min(travel - 40, spacer.offsetHeight - innerHeight * .27));
        scrollTo({top:pageTop + peek,behavior:'instant'});
      }
      initialized.add(root);
      draw();
    }
    const face = root.querySelector('[data-mm-home-gaze]');
    function restEyes() { face?.removeAttribute('data-tracking'); }
    function aim(event) {
      if (!face || !event.isPrimary || !mobile.matches || reduced.matches) return;
      const box = face.getBoundingClientRect();
      if (!box.width || !box.height) return;
      const dx = Math.max(-1,Math.min(1,((event.clientX - box.left) / box.width - .382) * 1.6));
      const dy = Math.max(-1,Math.min(1,((event.clientY - box.top) / box.height - .394) * 1.8));
      face.style.setProperty('--gaze-x', (50 + dx * 20).toFixed(1) + '%');
      face.style.setProperty('--gaze-y', (50 + dy * 19).toFixed(1) + '%');
      face.setAttribute('data-tracking','');
    }
    if (face) {
      root.addEventListener('pointermove',aim,{passive:true});
      root.addEventListener('pointerdown',aim,{passive:true});
      root.addEventListener('pointercancel',restEyes,{passive:true});
      root.addEventListener('pointerleave',restEyes,{passive:true});
      reduced.addEventListener('change',restEyes);
    }
    control?.addEventListener('click', toggle);
    window.addEventListener('scroll', queue, {passive:true});
    window.addEventListener('resize', resize);
    mobile.addEventListener('change', enter);
    const observer = window.ResizeObserver ? new ResizeObserver(resize) : null;
    observer?.observe(spacer);
    function cleanup() {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', resize);
      mobile.removeEventListener('change', enter);
      control?.removeEventListener('click', toggle);
      root.removeEventListener('pointermove',aim);
      root.removeEventListener('pointerdown',aim);
      root.removeEventListener('pointercancel',restEyes);
      root.removeEventListener('pointerleave',restEyes);
      if (face) reduced.removeEventListener('change',restEyes);
      mounted.delete(root);
    }
    mounted.set(root, cleanup);
    enter();
    return cleanup;
  }
  window.MindmakeMobileSheet = {mount};
  window.dispatchEvent(new Event('mindmake:sheet-ready'));
  // React hydrates and mounts the homepage through its component effect.
  // The two static room documents already contain their complete reading flow.
  function boot() { document.querySelectorAll(selector + ':not(.mm-ms-home)').forEach(mount); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, {once:true});
  else boot();
})();
