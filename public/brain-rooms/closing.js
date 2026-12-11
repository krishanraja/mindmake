(() => {
  "use strict";
  const game = document.querySelector("[data-brain-food]");
  if (!game) return;
  const canvas = game.querySelector("canvas");
  const ink = canvas.getContext("2d");
  if (!ink) return;

  const play = game.querySelector(".brain-food__play");
  const label = game.querySelector("[data-play-label]");
  const status = game.querySelector(".brain-food__status");
  const buttons = [...game.querySelectorAll("[data-spark]")];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const route = [[43,76],[75,76],[98,100],[125,100],[147,100],[198,49],[205,42],[240,42],
    [263,42],[300,79],[316,96],[350,96],[366,96],[394,68],[435,68]];
  const stops = [3,7,11], length = [0];
  for (let i=1; i<route.length; i++) {
    length.push(length[i-1]+Math.hypot(route[i][0]-route[i-1][0],route[i][1]-route[i-1][1]));
  }
  // The mark parks beside the brain so both silhouettes remain visible.
  const dock = length.at(-1) - 37;
  const caught = new Set(), eaten = new Set(), itinerary = [];
  const biteDuration = 160;
  // Make Your Mind Up's d-face-off.svg, in its original 112-unit frame.
  const creamHalf = new Path2D("M50 17a38 38 0 0 0 0 76z");
  const mintHalf = new Path2D("M62 27a38 38 0 0 1 0 76z");
  const tile = new Path2D("M-17 -26h34a9 9 0 0 1 9 9v34a9 9 0 0 1-9 9h-34a9 9 0 0 1-9-9v-34a9 9 0 0 1 9-9z");
  let mode = "idle", distance = 0, frame = 0, last = 0, lastDirection = 1;
  let dpr = 1, biteUntil = 0, arrivedAt = 0;

  function pointAt(at) {
    const i = length.findIndex((n,index) => index>0 && n>=at);
    if (i<1) return route.at(-1);
    const f = (at-length[i-1])/(length[i]-length[i-1]);
    return route[i-1].map((x,axis)=>x+(route[i][axis]-x)*f);
  }
  function line(points,colour,width=1) {
    ink.strokeStyle=colour; ink.lineWidth=width; ink.beginPath();
    for (const [i,point] of points.entries()) i ? ink.lineTo(...point) : ink.moveTo(...point);
    ink.stroke();
  }
  function shape(path,fill,stroke,width=1) {
    const p=new Path2D(path);
    if(fill){ink.fillStyle=fill;ink.fill(p);}
    if(stroke){ink.strokeStyle=stroke;ink.lineWidth=width;ink.stroke(p);}
  }
  function dot(x,y,r,colour) {
    ink.beginPath();ink.arc(x,y,r,0,Math.PI*2);ink.fillStyle=colour;ink.fill();
  }
  function glow(x,y,r,colour) {
    const gradient=ink.createRadialGradient(x,y,1,x,y,r);
    gradient.addColorStop(0,colour);gradient.addColorStop(1,"rgba(154,231,187,0)");
    ink.fillStyle=gradient;ink.fillRect(x-r,y-r,r*2,r*2);
  }
  function spark(x,y,index) {
    if(eaten.has(index)){dot(x,y,4,"#83b99e");dot(x,y,1.3,"#deffdd");return;}
    glow(x,y,18,"rgba(244,177,84,.38)");
    ink.save();ink.translate(x,y);
    shape("M0 -9 Q1.5 -2 7 0 Q1 2 0 9 Q-1.5 2 -7 0 Q-2 -2 0 -9Z","#f9c270","#fff1cc",.7);
    ink.restore();
  }
  function drawMark(x, y, bite) {
    ink.save();
    ink.translate(x, y);
    ink.scale(52 / 112, 52 / 112);
    ink.translate(-56, -56);
    if (bite > 0) {
      // Cut a mouth into the leading half. The other half keeps its position
      // and colour, even when the player doubles back for a spark.
      const direction = lastDirection;
      const lip = direction > 0 ? 62 : 50;
      const tip = lip + direction * 52;
      ink.beginPath();
      ink.rect(0, 0, 112, 112);
      ink.moveTo(lip, 56);
      ink.lineTo(tip, 56 - 38 * bite);
      ink.lineTo(tip, 56 + 38 * bite);
      ink.closePath();
      ink.clip("evenodd");
    }
    ink.fillStyle = "#F4EFE4";
    ink.fill(creamHalf);
    ink.fillStyle = "#7EF0C0";
    ink.fill(mintHalf);
    ink.restore();
  }
  function brain(fed,flash) {
    ink.save();ink.translate(457,66);
    if(fed)glow(0,0,46,"rgba(137,227,178,.30)");
    const outline=fed?"#dbfad5":"#aa9876";
    shape("M-24 -4 Q-31 -16 -21 -23 Q-21 -31 -11 -30 Q-4 -38 3 -30 Q12 -35 19 -25 Q31 -25 32 -13 Q41 -8 34 3 Q38 14 24 18 Q19 29 9 23 L8 32 L1 34 L-2 22 Q-12 26 -20 17 Q-32 16 -31 7 Q-33 0 -24 -4Z",
      fed?"#365d4d":"#343a2f",outline,1.8);
    const folds=["M-20 -22 Q-13 -21 -15 -14 Q-18 -8 -11 -5 Q-5 -4 -7 4",
      "M-23 0 Q-15 -1 -17 7 Q-17 13 -9 13 Q-3 13 -1 18",
      "M-9 -26 Q-5 -18 0 -20 Q6 -23 6 -15 Q5 -11 1 -10 Q-4 -8 -1 -1",
      "M9 -27 Q8 -21 15 -18 Q20 -16 17 -10 Q13 -6 16 -3",
      "M25 -16 Q22 -10 27 -7 Q33 -2 26 4 Q22 5 20 10",
      "M5 -4 Q8 -13 12 -8 M4 5 Q11 -1 15 5 Q18 11 12 16 Q8 17 7 20"];
    folds.forEach((p,i)=>shape(p,null,fed||i<eaten.size*2?"#a6d9a3":"#8b9271",1.45));
    if(flash>0){ink.globalAlpha=flash;for(let i=0;i<8;i++){const a=i*Math.PI/4;
      line([[Math.cos(a)*37,Math.sin(a)*33],[Math.cos(a)*43,Math.sin(a)*40]],"#ddedb6",1.3);}}
    ink.restore();
  }
  function draw(now=performance.now()) {
    ink.setTransform(canvas.width/520,0,0,canvas.height/150,0,0);
    ink.fillStyle="#191d19";ink.fillRect(0,0,520,150);
    // Slightly uneven, printed registration dots and the two copper trace edges.
    for(let x=9; x<520; x+=11)for(let y=8; y<150; y+=11){
      ink.fillStyle=(x+y)%3===0?"#383c31":"#30352c";ink.fillRect(x,y,.9,.9);}
    line([[8,25],[32,25],[42,15],[117,15]],"#555647");
    line([[310,133],[411,133],[420,124],[505,124]],"#4a5040");
    for (const off of [-3.2,3.2]) line(route.map(([x,y])=>[x,y+off]),"#70765a",.8);
    line(route,"#323f31",3);
    if(distance>0)line([...route.filter((_,i)=>length[i]<distance),pointAt(distance)],"#91c9a0",1.5);
    const flash=arrivedAt && !reduced.matches ? Math.max(0,1-(now-arrivedAt)/650) : 0;
    brain(mode==="fed",flash);
    for (const i of eaten) spark(...route[stops[i]], i);
    const [x, y] = pointAt(distance);
    ink.save();
    ink.translate(x, y);
    ink.fillStyle = "#0C1512";
    ink.fill(tile);
    ink.restore();
    // Put the spark between the tile and the mark so it enters the mouth.
    for (const [i, stop] of stops.entries()) {
      if (!eaten.has(i)) spark(...route[stop], i);
    }
    const target = itinerary[0];
    let bite = 0;
    if (!reduced.matches) {
      if (now < biteUntil) bite = (biteUntil - now) / biteDuration;
      else if (target && target.spark !== undefined) {
        bite = Math.max(0, 1 - Math.abs(target.distance - distance) / 52);
      }
    }
    drawMark(x, y, bite);
  }
  function resize(){
    const size=canvas.getBoundingClientRect();if(!size.width)return;
    dpr=Math.min(devicePixelRatio||1,2);
    canvas.width=Math.round(size.width*dpr);canvas.height=Math.round(size.height*dpr);draw();
  }
  function finish(){
    mode="fed";game.dataset.round="fed";arrivedAt=performance.now();label.textContent="Play again";
    status.textContent="Three sparks. Brain fed.";
  }
  function animate(now){
    frame=0;const dt=Math.min(50,last?now-last:16);last=now;
    if (itinerary.length && (reduced.matches || now >= biteUntil)) {
      const next = itinerary[0];
      const gap = next.distance - distance;
      lastDirection = Math.sign(gap) || lastDirection;
      if (reduced.matches || Math.abs(gap) <= dt * .52) {
        distance = next.distance;
        itinerary.shift();
        if (next.spark !== undefined) {
          eaten.add(next.spark);
          biteUntil = reduced.matches ? 0 : now + biteDuration;
        } else {
          finish();
        }
      } else {
        distance += lastDirection * dt * .52;
      }
    }
    draw(now);
    if (itinerary.length || (!reduced.matches && (now <= biteUntil || (mode === "fed" && now-arrivedAt < 650)))) {
      frame = requestAnimationFrame(animate);
    }
  }
  function start(){
    mode="playing";caught.clear();eaten.clear();itinerary.length=0;distance=0;lastDirection=1;biteUntil=0;arrivedAt=0;last=0;
    buttons.forEach(button=>{button.hidden=false;});
    label.textContent="Catch a spark";status.textContent="Tap the three sparks.";
    game.dataset.round="playing";draw();
  }
  function collect(index){
    if(mode!=="playing"||caught.has(index))return;
    const wasFocused=document.activeElement===buttons[index];
    caught.add(index);buttons[index].hidden=true;
    itinerary.push({ distance: length[stops[index]], spark: index });
    if(caught.size===3){itinerary.push({ distance: dock });label.textContent="Feeding…";status.textContent="Three sparks caught.";}
    else {status.textContent=caught.size+" of 3 caught";}
    if(wasFocused)(buttons.find(button=>!button.hidden)||play).focus({preventScroll:true});
    if(!frame){last=0;frame=requestAnimationFrame(animate);}
  }
  buttons.forEach((button,index)=>button.addEventListener("click",()=>collect(index)));
  play.addEventListener("click",()=>{
    if(mode==="idle"||mode==="fed")start();
    else {const i=buttons.findIndex(button=>!button.hidden);if(i!==-1)collect(i);}
  });
  game.hidden=false;
  if(typeof ResizeObserver==="function")new ResizeObserver(resize).observe(canvas);
  else window.addEventListener("resize",resize);
  window.addEventListener("pageshow",resize);
  resize();
})();
