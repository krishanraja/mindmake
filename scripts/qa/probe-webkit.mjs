import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const file='dist/assets/'+readdirSync('dist/assets').find(v=>v.startsWith('AiBrainLocked-')&&v.endsWith('.js'));
const before=readFileSync(file,'utf8');
const after=before.replace(/(\w+\.jsx\("source",\{src:\w+,type:"video\/webm"\}\)),(\w+\.jsx\("source",\{src:\w+,type:"video\/mp4"\}\))/, '$2,$1');
if (before===after) throw Error('no source change');
writeFileSync(file,after);
import { webkit } from 'playwright';
import { spawn } from 'node:child_process';
const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js','preview','--host','127.0.0.1','--port','4344','--strictPort'],{stdio:'inherit'});
const origin='http://127.0.0.1:4344';
try {
  await new Promise(r=>setTimeout(r,2000));
  for (const mode of ['mp4','mp4-phone']) {
    console.log('BEGIN',mode);
    const browser = await webkit.launch();
    try {
      const page=await browser.newPage({viewport:{width:mode==='mp4'?1440:390,height:mode==='mp4'?900:844}});
      page.setDefaultTimeout(12000);
      await page.addInitScript(m=>{
        localStorage.setItem('mindmake_consent','accepted');
        if(m==='no-gl') {
          const get=HTMLCanvasElement.prototype.getContext;
          HTMLCanvasElement.prototype.getContext=function(name,...args){return /webgl/.test(name)?null:get.call(this,name,...args)};
        }
        if(m==='no-film') Object.defineProperty(navigator,'connection',{value:{saveData:true}});
        let last=performance.now();
        setInterval(()=>{
          const tick=performance.now(), video=document.querySelector('video');
          console.log('pulse',Math.round(tick),Math.round(tick-last),document.querySelectorAll('canvas').length,video?.readyState,video?.currentTime);last=tick;
        },1000);
      },mode);
      page.on('console',m=>console.log(mode,m.text().slice(0,120)));
      page.on('pageerror',e=>console.log(e.message.slice(0,120)));
      page.on('request',r=>{if(/\.(webm|mp4)/.test(r.url()))console.log('media requested',r.url().slice(0,90))});
      await page.route(u=>!(mode==='native-media'&& u.origin===origin && /\.(webm|mp4)$/.test(u.pathname)),r=>new URL(r.request().url()).origin===origin && ['HEAD','GET'].includes(r.request().method())?r.continue():r.abort());
      await page.goto(origin+'/ai-brain/',{waitUntil:'domcontentloaded'});
      await page.waitForFunction(()=>!document.documentElement.classList.contains('mm-covered')&&document.querySelector('main h1'));
      for(let i=0;i<9;i++) {
        await page.waitForTimeout(800);
        const start=Date.now();
        await page.locator('h1:visible').first().boundingBox({timeout:mode==='hold'?50000:12000});
        console.log('measured ms',Date.now()-start);
      }
      const played = await page.evaluate(()=>{const video=document.querySelector('video');return {src:video?.currentSrc,time:video?.currentTime,paused:video?.paused};});
      if(!played.src?.endsWith('.mp4')||!played.time||played.paused) throw Error(JSON.stringify(played));
      await page.goto(origin+'/',{waitUntil:'domcontentloaded'});
      console.log('PASS',mode,played);
    } catch(e){console.log('FAIL',mode,e.message.slice(0,120));process.exitCode=1}
    finally {await browser.close()}
  }
} finally {server.kill()}
