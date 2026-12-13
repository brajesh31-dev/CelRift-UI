#!/usr/bin/env node
// look.mjs: see a reaction the way a reviewer should, as frames you can read one at a time.
//
//   node look.mjs "http://localhost:8000/checkbox/" --select "celrift-checkbox" --act "0:celrift-checkbox >>> input" --times 0,0.1,0.2,0.35,0.6,0.9
//
// Opens the page in headless Chrome, stops the CelRift clock (CelRiftFX.paused), steps it to each time with CelRiftFX.advance, and photographs
// the element with room around it (the effects fly outside it). Saves one sheet with every frame side by side. Then open the sheet and look.
// Node 22 or later and Chrome. No installs. Options:
//   --times 0,0.1,0.3   moments to capture, in seconds from the start
//   --select css        what to frame. "host >>> inner" reaches into a shadow root. Default: the first celrift-* element
//   --pad 140           pixels of room around it
//   --act "0.2:selector"  click a CSS selector at 0.2 s. Use >>> for open shadow roots. Repeat if needed.
//   --zoom, --cols, --width, --height, and --out for the sheet's file name. Set CHROME if Chrome is somewhere unusual.
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const args = process.argv.slice(2), url = args.find((a) => !a.startsWith('--') && !args[args.indexOf(a) - 1]?.startsWith('--'));
const opt = (name, fallback) => { const i = args.indexOf('--' + name); return i >= 0 ? args[i + 1] : fallback; };
if (!url) { console.error('usage: node look.mjs URL --times 0,0.1,0.3 [--select css] [--act "0:selector"] [--out sheet.png]'); process.exit(2); }
if (args.includes('--do')) throw new Error('--do no longer runs arbitrary JavaScript; use --act with a selector');
const target = new URL(url);
if (!['http:', 'https:'].includes(target.protocol)) throw new Error('Expected an HTTP(S) page');
const acts = args.flatMap((a,i)=>a==='--act'?[args[i+1]]:[]).map(value=>{
  const match=/^(\d+(?:\.\d+)?):(.+)$/.exec(value??'');
  if(!match||!match[2].trim()) throw new Error('Expected --act "seconds:selector"');
  return [Number(match[1]),match[2].trim()];
}).sort((a,b)=>a[0]-b[0]);
const times = opt('times', '0,0.1,0.2,0.4').split(',').map(Number), out = opt('out', 'sheet.png'), pad = +opt('pad', 140), zoom = +opt('zoom', 1);
const cols = +opt('cols', Math.min(4, times.length)), width = +opt('width', 900), height = +opt('height', 800), select = opt('select', '');
if(times.some((t,i)=>!Number.isFinite(t)||t<0||(i>0&&t<times[i-1])) ||
   !Number.isInteger(cols)||cols<1||![pad,zoom,width,height].every(Number.isFinite)||pad<0||zoom<=0||width<=0||height<=0) {
  throw new Error('Invalid frame times or dimensions');
}
const CHROME = process.env.CHROME || ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', 'C:/Program Files/Google/Chrome/Application/chrome.exe'].find(existsSync);
if (!CHROME) { console.error('Chrome not found. Set CHROME to its path.'); process.exit(2); }

const port = 9400 + Math.floor(Math.random() * 400);
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${mkdtempSync(join(tmpdir(), 'look-'))}`, '--no-first-run', '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let targets; for (let i = 0; i < 60 && !targets?.some?.((t) => t.type === 'page'); i++) { try { targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); } catch {} await sleep(200); }
if (!Array.isArray(targets)||!targets.some(t=>t.type==='page')) { chrome.kill(); throw new Error('Chromium startup failed: no DevTools page'); }
const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl); await new Promise((r) => ws.addEventListener('open', r, { once: true }));
let id = 0; const pending = new Map(), errors = [];
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text); });
const send = (method, params = {}) => new Promise((res) => { const i = ++id; pending.set(i, (m) => res(m.result)); ws.send(JSON.stringify({ id: i, method, params })); });
const run = async (expression) => (await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })).result?.value;

await send('Runtime.enable'); await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url }); await sleep(1500);
if (!(await run('!!window.CelRiftFX'))) { console.error('No CelRiftFX on that page.'); process.exit(1); }
const documentId=(await send('Runtime.evaluate',{expression:'document'})).result.objectId;
const documentAction=async (functionDeclaration,...args)=>{
  const result=await send('Runtime.callFunctionOn',{
    objectId:documentId,functionDeclaration,arguments:args.map(value=>({value})),returnByValue:true,awaitPromise:true
  });
  if(result.exceptionDetails)throw new Error(result.exceptionDetails.text);
  return result.result.value;
};
const box=await documentAction(`function(selector){
  const el=selector ? selector.split(' >>> ').reduce((r,q,i)=>(i?r?.shadowRoot:r)?.querySelector(q),this)
    : [...this.querySelectorAll('*')].find(e=>e.localName.startsWith('celrift-'));
  if(!el)throw new Error('nothing to frame');
  el.scrollIntoView({block:'center'});
  const b=el.getBoundingClientRect();
  return {x:b.left,y:b.top,w:b.width,h:b.height};
}`,select);
const clip = { x: Math.max(0, box.x - pad), y: Math.max(0, box.y - pad), width: box.w + pad * 2, height: box.h + pad * 2, scale: 1 };
await run('CelRiftFX.paused = true');
let clock = 0; const shots = [];
const go=async t=>{
  await documentAction('function(frames){ for(let i=0;i<frames;i++) this.defaultView.CelRiftFX.advance(1/60); }',Math.round((t-clock)*60));
  clock=t;
};
for (const t of times) {
  while (acts.length && acts[0][0] <= t) {
    const [at,selector]=acts.shift(); await go(at);
    await documentAction(`function(selector){
      const el=selector.split(' >>> ').reduce((r,q,i)=>(i?r?.shadowRoot:r)?.querySelector(q),this);
      if(!el)throw new Error('No element matched the action selector');
      el.click();
    }`,selector);
  }
  await go(t); await sleep(60);
  shots.push([t, (await send('Page.captureScreenshot', { format: 'png', clip })).data]);
}
const data=await documentAction(`async function(shots,zoom,cols){
  const imgs=await Promise.all(shots.map(([,d])=>new Promise((resolve,reject)=>{
    const image=this.createElement('img');image.onload=()=>resolve(image);image.onerror=reject;
    image.src='data:image/png;base64,'+d;
  })));
  const w=imgs[0].width*zoom,h=imgs[0].height*zoom,rows=Math.ceil(imgs.length/cols),o=this.createElement('canvas');
  o.width=(w+8)*cols+8;o.height=(h+26)*rows+8;
  const x=o.getContext('2d');x.fillStyle='#2b2b30';x.fillRect(0,0,o.width,o.height);x.font='13px monospace';
  imgs.forEach((im,i)=>{
    const px=8+(i%cols)*(w+8),py=8+Math.floor(i/cols)*(h+26);
    x.fillStyle='#d0c0d8';x.fillText(shots[i][0].toFixed(2)+' s',px,py+12);
    x.drawImage(im,px,py+18,w,h);
  });
  return o.toDataURL('image/png');
}`,shots,zoom,cols);
writeFileSync(out, Buffer.from(data.split(',')[1], 'base64'));
console.log(`${times.length} frames, saved ${out}`);
console.log(errors.length ? 'script errors:\n  ' + errors.join('\n  ') : 'no script errors');
ws.close(); chrome.kill(); process.exit(errors.length ? 1 : 0);
