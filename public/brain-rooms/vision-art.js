(() => {
  'use strict';
  const asset = name => '/brain-rooms/' + name;
  const clamp = (n, low = 0, high = 1) => Math.max(low, Math.min(high, n));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const instances = new WeakMap();
  let sourcePromise;
  function loadPlate() {
    function read(name) {
      return new Promise((resolve, reject) => {
        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = reject;
        image.src = asset(name);
      });
    }
    if (!sourcePromise) sourcePromise = Promise.all([read('vision-brain.webp'), read('vision-relief.webp')]);
    return sourcePromise;
  }

  // Each vertex is displaced using a height field taken from the original sculpture.
  // The light is calculated in screen space so it stays under the finger as the mesh moves.
  const vertex = [
    'precision highp float;',
    'attribute vec2 a_point;',
    'uniform sampler2D u_depth;',
    'uniform vec2 u_fit, u_turn;',
    'varying vec2 uv, screen;',
    'void main(){',
    '  uv=a_point;',
    '  float z=texture2D(u_depth,uv).r;',
    '  vec2 plane=(a_point-.5)*u_fit;',
    '  plane += (z-.11)*u_turn*u_fit;',
    '  screen=plane+.5;',
    '  gl_Position=vec4(plane.x*2.,-plane.y*2.,0.,1.);',
    '}'
  ].join('\n');
  const fragment = [
    'precision mediump float;',
    'uniform sampler2D u_plate, u_depth;',
    'uniform vec2 u_contact;',
    'uniform float u_aspect, u_energy, u_clock, u_growth;',
    'varying vec2 uv, screen;',
    'void main(){',
    '  vec4 plate=texture2D(u_plate,uv);',
    '  vec4 depth=texture2D(u_depth,uv);',
    '  float ridge=depth.g;',
    '  vec2 delta=screen-u_contact;',
    '  delta.x*=u_aspect;',
    '  float d=length(delta);',
    '  float core=exp(-d*d*750.)*u_energy;',
    '  float glow=exp(-d*d*59.)*u_energy;',
    '  float after=exp(-pow((d-.125)*15.,2.))*u_energy*.12;',
    '  float front=uv.x*.7+(1.-uv.y)*.30;',
    '  float growing=1.-smoothstep(u_growth-.22,u_growth+.12,front);',
    '  float rim=exp(-pow((front-u_growth)*12.,2.));',
    '  float orbit=exp(-pow((sin(u_clock*.30+uv.y*3.4+uv.x*2.)-.32)*4.5,2.));',
    '  vec3 hue=mix(vec3(.25,1.,.82),vec3(.95,.87,1.),core*.76);',
    '  float screenLight=.12*orbit*ridge+glow*.66+core*.52+after+rim*.5;',
    '  vec3 c=plate.rgb*(.91+.12*ridge+screenLight*.55);',
    '  c=mix(c,hue,clamp(screenLight*.47,0.,.74));',
    '  float alpha=clamp(plate.a*(.68+.32*growing)*(1.+screenLight*.8)+depth.a*(glow*.09+core*.07)*ridge,0.,1.);',
    '  gl_FragColor=vec4(c*alpha,alpha);',
    '}'
  ].join('\n');

  function makeMesh(gl, images) {
    const sh = (type, code) => {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, code);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader));
      return shader;
    };
    const prog = gl.createProgram();
    const shaders = [sh(gl.VERTEX_SHADER, vertex), sh(gl.FRAGMENT_SHADER, fragment)];
    for (const shader of shaders) gl.attachShader(prog, shader);
    gl.linkProgram(prog);
    for (const shader of shaders) gl.deleteShader(shader);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(prog));
    gl.useProgram(prog);
    const loc = {};
    for (const n of ['fit','turn','contact','aspect','energy','clock','growth','plate','depth']) loc[n] = gl.getUniformLocation(prog, 'u_'+n);
    const cols=84, rows=64, vertices=[], triangles=[];
    for (let y=0;y<=rows;y++) {
      for (let x=0;x<=cols;x++) {
        vertices.push(x/cols,y/rows);
        if (x===cols || y===rows) continue;
        const a=y*(cols+1)+x, b=a+cols+1;
        triangles.push(a,b,a+1,a+1,b,b+1);
      }
    }
    const mesh = gl.createBuffer(), indices=gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER,mesh);
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vertices),gl.STATIC_DRAW);
    const pos=gl.getAttribLocation(prog,'a_point');
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,indices);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(triangles),gl.STATIC_DRAW);
    const textures = images.map((image,index) => {
      const tex=gl.createTexture();
      gl.activeTexture(gl.TEXTURE0+index);
      gl.bindTexture(gl.TEXTURE_2D,tex);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);
      return tex;
    });
    gl.uniform1i(loc.plate,0); gl.uniform1i(loc.depth,1);
    gl.clearColor(0,0,0,0);
    return {
      render(p) {
        gl.viewport(0,0,p.w,p.h); gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform2f(loc.fit,p.fw,p.fh);
        gl.uniform2f(loc.turn,p.tiltX,p.tiltY);
        gl.uniform2f(loc.contact,p.x,p.y);
        gl.uniform1f(loc.aspect,p.w/p.h);
        gl.uniform1f(loc.energy,p.energy);
        gl.uniform1f(loc.clock,p.time);
        gl.uniform1f(loc.growth,p.growth);
        gl.drawElements(gl.TRIANGLES,triangles.length,gl.UNSIGNED_SHORT,0);
      },
      dispose() {
        textures.forEach(texture=>gl.deleteTexture(texture));
        gl.deleteBuffer(mesh);gl.deleteBuffer(indices);gl.deleteProgram(prog);
      }
    };
  }

  // On devices without programmable vertex textures the same threads still
  // illuminate at the contact point, using a masked second exposure.
  function makePlate(canvas,image) {
    const ctx=canvas.getContext('2d');
    const spot=document.createElement('canvas'), ink=spot.getContext('2d');
    if (!ctx || !ink) return null;
    return {
      render(p) {
        const sw=p.w*p.fw, sh=p.h*p.fh, ox=(p.w-sw)/2, oy=(p.h-sh)/2;
        ctx.clearRect(0,0,p.w,p.h);
        ctx.drawImage(image,ox,oy,sw,sh);
        if (p.energy<.005) return;
        if (spot.width!==p.w || spot.height!==p.h) {spot.width=p.w;spot.height=p.h;}
        ink.clearRect(0,0,p.w,p.h);
        ink.globalCompositeOperation='source-over';
        ink.drawImage(image,ox,oy,sw,sh);
        ink.globalCompositeOperation='source-atop';
        ink.fillStyle='#a1ffe7';ink.fillRect(0,0,p.w,p.h);
        const px=p.x*p.w, py=p.y*p.h, radius=Math.max(35,p.h*.24);
        const grad=ink.createRadialGradient(px,py,0,px,py,radius);
        grad.addColorStop(0,'rgba(255,255,255,1)');grad.addColorStop(.28,'rgba(255,255,255,.89)');grad.addColorStop(1,'transparent');
        ink.globalCompositeOperation='destination-in';ink.fillStyle=grad;ink.fillRect(0,0,p.w,p.h);
        ctx.save();ctx.globalCompositeOperation='screen';ctx.globalAlpha=p.energy;ctx.drawImage(spot,0,0);ctx.restore();
      }, dispose() {}
    };
  }

  function mount(canvas) {
    if (instances.has(canvas)) return instances.get(canvas);
    const host=canvas.parentElement;
    const listeners=new AbortController(), options={signal:listeners.signal};
    let painter=null, frame=0, visible=true, dead=false, onCanvas=canvas;
    let old=0, elapsed=0, w=0, h=0, x=.5, y=.5, turnX=0, turnY=0;
    let energy=0, target=0, down=false, release=0;
    const sizeObserver=new ResizeObserver(resize);
    const inView=new IntersectionObserver(e=>{visible=e[0].isIntersecting;if(visible){old=0;queue();}});
    function queue() {
      if(!frame && !dead && painter && visible && !document.hidden && w && h) frame=requestAnimationFrame(draw);
    }
    function resize() {
      const quality=Math.min(devicePixelRatio||1,1.8,1500/Math.max(1,canvas.clientWidth,canvas.clientHeight));
      w=Math.max(1,Math.round(canvas.clientWidth*quality));h=Math.max(1,Math.round(canvas.clientHeight*quality));
      if(onCanvas.width!==w || onCanvas.height!==h) {onCanvas.width=w;onCanvas.height=h;}
      queue();
    }
    function draw(now) {
      frame=0;if(dead || !visible || document.hidden)return;
      const dt=old?Math.min(60,now-old):17;old=now;elapsed+=dt/1000;
      if(release && now>=release) {target=0;release=0;}
      const blend=reduced.matches?1:1-Math.exp(-dt/100);
      energy+=(target-energy)*blend;
      const aimX=reduced.matches?0:((x-.5)*.26*energy + Math.sin(elapsed*.41)*.026);
      const aimY=reduced.matches?0:((y-.5)*.19*energy + Math.cos(elapsed*.31)*.012);
      turnX+=(aimX-turnX)*blend;turnY+=(aimY-turnY)*blend;
      const aspect=1235/945, box=w/h;
      painter.render({w,h,fw:Math.min(1,aspect/box),fh:Math.min(1,box/aspect),
        tiltX:turnX,tiltY:turnY,x,y,energy,time:reduced.matches?0:elapsed,
        growth:reduced.matches?1.30:Math.min(1.3,.20+elapsed*.62)});
      if(!reduced.matches || release || Math.abs(energy-target)>.003)queue();
    }
    function point(e) {
      // offset coordinates undo the CSS tilt for us when the pointer hits the canvas.
      if (e.target===canvas || e.target===onCanvas || e.target===host && host.clientWidth===canvas.clientWidth) {
        x=clamp(e.offsetX/Math.max(1,canvas.clientWidth));y=clamp(e.offsetY/Math.max(1,canvas.clientHeight));
      } else {
        const r=canvas.getBoundingClientRect();
        x=clamp((e.clientX-r.left)/r.width);y=clamp((e.clientY-r.top)/r.height);
      }
      release=0;target=down?1.25:1;queue();
    }
    host.addEventListener('pointermove',e=>{if (e.pointerType!=='touch' || down)point(e);},options);
    host.addEventListener('pointerdown',e=>{if(!e.isPrimary)return;down=true;point(e);},options);
    host.addEventListener('pointerup',e=>{down=false;if(e.pointerType==='touch'){release=performance.now()+380;queue();}else target=.82;},options);
    function leave(){down=false;target=0;release=0;queue();}
    host.addEventListener('pointerleave',e=>{if(e.pointerType!=='touch' || down)leave();},options);
    host.addEventListener('pointercancel',leave,options);
    reduced.addEventListener('change',queue,options);
    document.addEventListener('visibilitychange',()=>{old=0;queue();},options);
    sizeObserver.observe(canvas);inView.observe(canvas);
    const api={illuminate(u,v){
      const box=w/h, aspect=1235/945;
      x=.5+(u-.5)*Math.min(1,aspect/box);y=.5+(v-.5)*Math.min(1,box/aspect);
      release=performance.now()+1700;target=1;queue();return {x,y};
    },destroy(){dead=true;listeners.abort();sizeObserver.disconnect();inView.disconnect();cancelAnimationFrame(frame);painter?.dispose();instances.delete(canvas);}};
    instances.set(canvas,api);
    loadPlate().then(images=>{
      if(dead)return;
      let gl;
      // file:// previews use the 2D renderer; local files are opaque WebGL origins.
      if(location.protocol!=='file:') gl=canvas.getContext('webgl',{alpha:true,antialias:false,premultipliedAlpha:true,depth:false,stencil:false});
      if(gl && gl.getParameter(gl.MAX_VERTEX_TEXTURE_IMAGE_UNITS)>0) {
        try {painter=makeMesh(gl,images);} catch { /* keep the tangible fallback */ }
      }
      if(!painter && gl) {
        onCanvas=document.createElement('canvas');
        onCanvas.setAttribute('aria-hidden','true');
        Object.assign(onCanvas.style,{position:'absolute',inset:'0',width:'100%',height:'100%',pointerEvents:'none',background:'none'});
        canvas.insertAdjacentElement('afterend',onCanvas);
      }
      if(!painter)painter=makePlate(onCanvas,images[0]);
      if(!painter)return;
      if (gl && onCanvas===canvas) {
        // On a mobile GPU reset revert to the illustrated first frame.
        const poster=()=> {
          dead=true;
          cancelAnimationFrame(frame);
          listeners.abort();
          sizeObserver.disconnect();
          inView.disconnect();
          canvas.style.visibility='hidden';
          host.style.background='url("'+images[0].src+'") center / contain no-repeat';
          canvas.dataset.visionReady='poster';
        };
        canvas.addEventListener('webglcontextlost',poster,{once:true});
        if(gl.isContextLost()){poster();return;}
      }
      canvas.style.backgroundImage='none';
      canvas.dataset.visionReady=gl && canvas===onCanvas?'mesh':'threads';resize();
    }).catch(()=>{ /* The illustrated CSS poster is the immediate, permanent fallback. */ });
    return api;
  }
  window.MindmakeVisionArt={mount};
  document.querySelectorAll('canvas[data-vision-art]').forEach(mount);
})();
