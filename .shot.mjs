import {chromium} from 'playwright';
const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium'});
for(const w of [1280,390]){const p=await b.newPage({viewport:{width:w,height:900}});await p.goto('http://127.0.0.1:4279/brain-modules/',{waitUntil:'load'});
for(const [t,n] of [['Three steps from checkout','steps'],['What the public signals show','stack']]){const e=p.getByText(t).first();try{await e.scrollIntoViewIfNeeded({timeout:5000});await p.waitForTimeout(900);await p.screenshot({path:`${process.env.S}/shop-${n}-${w}.png`})}catch(x){console.log(w,t,'not seen')}}}
await b.close();
