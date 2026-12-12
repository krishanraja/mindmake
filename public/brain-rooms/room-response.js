(() => {
  const notes = document.querySelectorAll('.mm-room');
  for (const page of notes) {
    // Echo a decision on the original illustration. Nothing is written to storage.
    const needle = deg => {
      page.style.setProperty('--needle', deg+'deg');
      page.dataset.tuned = '';
    };
    page.addEventListener('change', event => {
      if (!event.target.closest('#vb-scene')) return;
      const value = page.querySelector('input[name="vb-ready"]:checked')?.value;
      const lead = page.querySelector('#vb-scene input[type="checkbox"]:checked');
      needle(lead ? 120 : (value === 'early' ? 144 : value === 'late' ? 204 : 180));
    });
    page.addEventListener('click', event => {
      const take = event.target.closest('[data-take]');
      if (take) needle(take.dataset.take === 'breath' ? -107 : 92);
    });
  }
})();
(() => {
 const brain=document.querySelector('.specimen');
 if(!brain)return;
 const dial=brain.closest('.apparatus');
 const calm=matchMedia('(prefers-reduced-motion: reduce)');
 let id;
 const rest=()=>{clearTimeout(id);brain.classList.remove('tracking')};
 const point=e=>{
  if(calm.matches||!e.isPrimary)return;
  const r=dial.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  brain.style.setProperty('--ry',x*29+'deg');
  brain.style.setProperty('--rx',-y*24+'deg');
  brain.classList.add('tracking');
  clearTimeout(id);
  if(e.pointerType!=='mouse')id=setTimeout(rest,800);
 };
 dial.addEventListener('pointermove',point,{passive:true});
 dial.addEventListener('pointerdown',point,{passive:true});
 dial.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')rest()});
 dial.addEventListener('pointercancel',rest);
 window.addEventListener('blur',rest);
 calm.addEventListener('change',rest);
})();
// On a slow Back navigation, the browser may restore the former scroll offset
// after a reader follows the story link. Only honour the new, explicit choice.
(() => {
  let intent;
  const cancel = () => { intent = null; };
  document.addEventListener('click', e => {
    const link = e.target.closest('a[href^="#"]');
    if (document.readyState === 'complete' || !link || e.defaultPrevented ||
        e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || e.button !== 0) return;
    intent = link.hash;
  });
  for (const event of ['wheel','touchmove','keydown','pointerdown']) {
    window.addEventListener(event, cancel, { passive: true });
  }
  window.addEventListener('load', async () => {
    await document.fonts.ready;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (intent && location.hash === intent) {
        document.getElementById(intent.slice(1))?.scrollIntoView({behavior:'instant'});
      }
      cancel();
    }));
  }, {once:true});
})();
