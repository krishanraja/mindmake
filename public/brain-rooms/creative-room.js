(() => {
  'use strict';
  const stage = document.querySelector('.studio');
  const source = stage.querySelector('canvas.old-mark');
  const result = stage.querySelector('canvas.new-mark');
  const sourceInk = source.getContext('2d');
  const finalInk = result.getContext('2d');
  const replay = stage.querySelector('.replay');
  const status = document.getElementById('connection-status');
  if (!sourceInk || !finalInk || typeof Path2D !== 'function') return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const stacked = window.matchMedia('(min-width: 768px) and (max-aspect-ratio: 6/5)');
  // Two halves of the same tapered hand gesture. Every impression retains the break.
  const first = new Path2D(document.getElementById('gesture-lead').getAttribute('d'));
  const second = new Path2D(document.getElementById('gesture-tail').getAttribute('d'));
  const beats = [{x:6,w:84,start:230,end:660}, {x:107,w:84,start:805,end:1235},
    {x:252,w:167,start:1760,end:2600}];
  let frame = 0;

  function brush(context,x,y,width,height,color,reveal=1) {
    if (reveal <= 0) return;
    context.save();
    context.translate(x,y);
    context.scale(width/100,height/40);
    context.beginPath();
    context.rect(0,0,100*reveal,40);
    context.clip();
    context.fillStyle = color;
    context.fill(first);
    context.fill(second);
    context.restore();
  }
  function drawSource() {
    sourceInk.clearRect(0,0,source.width,source.height);
    brush(sourceInk,2,3,220,77,stacked.matches ? '#fff1d3' : '#39312a');
  }
  function drawResult(time) {
    const ink = stacked.matches ? '#ffc887' : '#82391f';
    finalInk.setTransform(1,0,0,1,0,0);
    finalInk.clearRect(0,0,result.width,result.height);
    finalInk.scale(result.width/428,result.height/62);
    for (const beat of beats) {
      // The short-short-long rhythm survives in the finished silhouette as well as its timing.
      const strength = Math.min(1,Math.max(0,(time-beat.start)/(beat.end-beat.start)));
      brush(finalInk,beat.x,4,beat.w,53,stacked.matches ? '#fff2d52c' : '#462b1827');
      brush(finalInk,beat.x,4,beat.w,53,ink,strength);
    }
  }
  function showConnection() {
    cancelAnimationFrame(frame);
    drawSource();
    if (reduced.matches) { drawResult(Infinity); return; }
    const began = performance.now();
    function advance(now) {
      const elapsed = now-began;
      drawResult(elapsed);
      if (elapsed<2700) frame=requestAnimationFrame(advance);
    }
    drawResult(0);
    frame=requestAnimationFrame(advance);
  }
  replay.addEventListener('click', () => {
    showConnection();
    status.textContent = 'The sketch returns in the new signature, twice short and once long. Its gap stays open.';
  });
  reduced.addEventListener('change',showConnection);
  stacked.addEventListener('change',showConnection);
  showConnection();
  source.closest('.connection').setAttribute('data-ink-ready','');
  replay.hidden=false;
})();
