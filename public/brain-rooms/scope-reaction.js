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
  document.addEventListener('pointerout',event=>{ if(event.pointerType==='mouse' && !event.relatedTarget)rest(); },{passive:true});
  window.addEventListener('blur',rest);
  motion.addEventListener('change',rest);
})();
(()=>{
const calm=matchMedia('(prefers-reduced-motion: reduce)');
document.querySelectorAll('[data-mm-scope]').forEach(face=>{
const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
svg.setAttribute('viewBox','0 0 1000 1100');svg.setAttribute('aria-hidden','true');svg.classList.add('mm-bliss');
svg.innerHTML='<path d="M313 437 Q326 410 339 437 M427 437 Q440 410 453 437"/>';
face.append(svg);
const zone=face.closest('.apparatus')||face;
let timer;
function rest(){face.removeAttribute('data-smile');clearTimeout(timer)}
function smile(e){
 if(calm.matches||!e.isPrimary)return;
 const r=zone.getBoundingClientRect(),x=(e.clientX-r.left)/r.width;
 face.style.setProperty('--lean',((x-.5)*5).toFixed(2)+'deg');
 face.setAttribute('data-smile','');clearTimeout(timer);
 timer=setTimeout(rest,e.pointerType==='touch'?850:1200);
}
zone.addEventListener('pointermove',smile,{passive:true});
zone.addEventListener('pointerdown',smile,{passive:true});
zone.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')rest()});
zone.addEventListener('pointercancel',rest);
calm.addEventListener('change',rest);
window.addEventListener('blur',rest);
});
})();
