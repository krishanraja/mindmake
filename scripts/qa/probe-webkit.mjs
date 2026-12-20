import { webkit } from 'playwright';
import { spawn } from 'node:child_process';
const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js','preview','--host','127.0.0.1','--port','4344','--strictPort'],{stdio:'inherit'});
const origin='http://127.0.0.1:4344';
try {
  await new Promise(r=>setTimeout(r,2000));
  for (const mode of ['full','native-media','no-gl','no-film','hold','full']) {
    console.log('BEGIN',mode);
    const browser = await webkit.launch();
    try {
      const page=await browser.newPage({viewport:{width:1440,height:900}});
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
      console.log('PASS',mode);
    } catch(e){console.log('FAIL',mode,e.message.slice(0,120))}
    finally {await browser.close()}
  }
} finally {server.kill()}
