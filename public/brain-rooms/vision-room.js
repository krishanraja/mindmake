(() => {
  'use strict';
  const quiet = matchMedia('(prefers-reduced-motion: reduce)');
  const hero = document.querySelector('.v-hero');
  const header = document.querySelector('header[data-house]');
  const windowFrame = document.querySelector('.v-window');
  const surface = document.querySelector('.v-frame');
  const lightTable = document.querySelector('.v-shard');
  let pending = false;
  const clamp = x => Math.max(0, Math.min(1, x));
  function draw() {
    pending = false;
    const h = window.innerHeight;
    header.classList.toggle('scrolled', window.scrollY > h * .72);
    const heroBox = hero.getBoundingClientRect();
    const tableBox = windowFrame.getBoundingClientRect();
    const leaving = quiet.matches ? 0 : clamp(-heroBox.top / heroBox.height);
    const opening = quiet.matches ? 1 : clamp((h - tableBox.top) / (h * .92));
    surface.style.setProperty('--leaving', leaving.toFixed(3));
    lightTable.style.setProperty('--closed', (1 - opening).toFixed(3));
  }
  function schedule() {
    if (!pending) { pending = true; requestAnimationFrame(draw); }
  }
  window.addEventListener('scroll', schedule, {passive:true});
  window.addEventListener('resize', schedule, {passive:true});
  quiet.addEventListener('change', schedule);
  draw();
})();
