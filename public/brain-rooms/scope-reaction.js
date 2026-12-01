(() => {
  'use strict';
  const scopes = [...document.querySelectorAll('[data-mm-scope]')];
  if (!scopes.length) return;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let lastPoint = null, frame = 0, resting = 0;
  const clamp = (value, low, high) => Math.max(low, Math.min(high, value));
  function paint() {
    frame = 0;
    scopes.forEach(scope => {
      const rect = scope.getBoundingClientRect();
      const active = lastPoint && !motion.matches && rect.width > 0 && rect.height > 0;
      if (!active) { scope.removeAttribute('data-tracking'); return; }
      const dx = clamp(((lastPoint.x - rect.left) / rect.width - .382) * 1.6, -1, 1);
      const dy = clamp(((lastPoint.y - rect.top) / rect.height - .394) * 1.8, -1, 1);
      scope.style.setProperty('--scope-x', (50 + dx * 20).toFixed(1) + '%');
      scope.style.setProperty('--scope-y', (50 + dy * 19).toFixed(1) + '%');
      scope.setAttribute('data-tracking', '');
    });
  }
  function draw() { if (!frame) frame = requestAnimationFrame(paint); }
  function follow(event) {
    if (!event.isPrimary || motion.matches) return;
    clearTimeout(resting); lastPoint = {x:event.clientX, y:event.clientY}; draw();
  }
  function rest() { lastPoint = null; draw(); }
  document.addEventListener('pointermove',follow,{passive:true});
  document.addEventListener('pointerdown',follow,{passive:true});
  document.addEventListener('pointerup',event=>{ if(event.pointerType!=='mouse')resting=setTimeout(rest,350); },{passive:true});
  document.addEventListener('pointercancel',rest,{passive:true});
  document.addEventListener('pointerout',event=>{ if(!event.relatedTarget)rest(); },{passive:true});
  window.addEventListener('blur',rest);
  motion.addEventListener('change',rest);
})();
