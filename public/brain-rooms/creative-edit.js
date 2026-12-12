(() => {
  const scene = document.getElementById('cr-example');
  const one = sel => scene.querySelector(sel);
  const choices = scene.querySelectorAll('[data-take]');
  let seed = 731;
  const rng = () => ((seed = seed * 16807 % 2147483647) - 1) / 2147483646;
  function draw(parent, type, attrs) {
    const tag = document.createElementNS('http://www.w3.org/2000/svg',type);
    for (const [name, value] of Object.entries(attrs)) tag.setAttribute(name,value);
    parent.appendChild(tag);
  }
  for(let x=-6; x<308;) {
    const w = Math.min(324-x, 27 + Math.floor(rng()*28));
    const q = Math.round(22 * rng() - 11);
    draw(one('#cr-pleats'),'path',{d:'M'+x+' -4q'+q+' 113 0 247h'+(w+4)+'q'+q+' -115 0 -247Z',fill:'url(#cr-velvet)'});
    x += w;
  }
  function row(target, width, base, bend, colour) {
    for (let x=-8; x < 655; x+=width) {
      const y = base - bend * ((x-320)/320)**2 + (rng()-.5)*width*.31;
      const s = width / 32 * (rng()*.28+1.12);
      draw(one(target),'use',{href:'#cr-person',color:colour,transform:'translate('+x+' '+y.toFixed(1)+') scale('+s.toFixed(2)+')'});
    }
  }
  row('#cr-upper',16,17,66,'#8e4228');
  row('#cr-upper',20,23,66,'#321915');
  row('#cr-stalls',20,141,46,'#723a27');
  row('#cr-stalls',24,153,42,'#54251e');
  row('#cr-stalls',28,172,36,'#381914');
  row('#cr-stalls',37,190,33,'#2b1512');
  row('#cr-stalls',46,217,27,'#180e0c');
  const reasons = scene.querySelectorAll('[data-reason]');
  const why = {
    breath:['Get inside her head','Make the bell hit harder'],
    crowd:['Let the fans tell it','Keep her thoughts private']
  };
  // Measure both labels once, so changing a reason never bumps the next film.
  reasons.forEach((button, i) => {
    Object.values(why).forEach(pair => {
      const spacer = document.createElement('span');
      spacer.className = 'cr-size';
      spacer.setAttribute('aria-hidden','true');
      spacer.textContent = pair[i];
      button.appendChild(spacer);
    });
  });
  const remembered = {breath:'first',crowd:'first'};
  const answer = one('#cr-script');
  function select(take, reason, control) {
    if (scene.dataset.cut === take && scene.dataset.reason === reason) return;
    remembered[take] = reason;
    scene.dataset.cut = take;
    scene.dataset.reason = reason;
    choices.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.take === take)));
    reasons.forEach((b, i) => {
      const label = b.querySelector('span');
      if (label.textContent !== why[take][i]) label.textContent = why[take][i];
      b.setAttribute('aria-pressed',String(b.dataset.reason === reason));
    });
    answer.textContent = one('.cr-'+take+'-'+reason+' span').textContent;
    // Let a short phone show the edit. Keep the choice in reach for a second pass.
    const target = answer.getBoundingClientRect();
    const doors = one('#cr-why').getBoundingClientRect();
    const need = Math.ceil(Math.max(target.bottom, doors.bottom) + 16 - window.innerHeight);
    const room = Math.floor(control.getBoundingClientRect().top - 10);
    if (need > 0 && room > 0)
      window.scrollBy({top:Math.min(need, room), behavior:'instant'});
  }
  reasons.forEach(b => b.addEventListener('click', () => select(scene.dataset.cut,b.dataset.reason,b)));
  choices.forEach(button => {
    const take = button.dataset.take;
    let d = '';
    for (let x=1; x<125; x+=2.5) {
      const bulge = (pos,k) => Math.exp(-(((x-pos)/k)**2));
      const envelope = take === 'breath' ? bulge(45,15) + .43*bulge(70,17) : .74*bulge(13,11) + bulge(50,11) + bulge(91,13) + .12;
      const h = 1.3 + envelope*(10+17*rng());
      d += 'M'+x+' '+(34-h).toFixed(1)+'v'+(2*h).toFixed(1);
    }
    draw(button.querySelector('svg'),'path',{d,'stroke-width':1.7,'stroke-linecap':'round'});
    button.addEventListener('click',() => select(take,remembered[take],button));
  });
  scene.classList.add('cr-enabled');
  one('.cr-choices').hidden = false;
})();
