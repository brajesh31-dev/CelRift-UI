// node tools/test.mjs [URL]   drives controls in the gallery with real touch, pointer and key events at phone width. Exits 1 on a failure.
// Needs Node 22 or later and Chrome or Chromium (set CHROME if it is somewhere unusual), and the folder served over http.
import { spawn } from 'node:child_process';
import { rmSync, mkdtempSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { NAMES as ALL_TAGS } from './project.mjs';
const URL_ = process.argv[2] || 'http://localhost:8000/gallery/';
const CHROME = process.env.CHROME || ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'].find(existsSync) || 'chromium';
const PORT = 9800 + Math.floor(Math.random() * 150), PROFILE = mkdtempSync(join(tmpdir(), 'celrift-'));
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${PROFILE}`, '--no-first-run', '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let targets;
for (let i = 0; i < 150; i++) { try { targets = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json(); if (Array.isArray(targets) && targets.some((t) => t.type === 'page')) break; } catch {} await sleep(200); }
if (!Array.isArray(targets) || !targets.some(t => t.type === 'page')) throw new Error('Chromium startup failed: no DevTools page');
const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r, { once: true }));
let id = 0; const pending = new Map(), logs = [];
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } if (m.method === 'Runtime.exceptionThrown') logs.push('EXC ' + (m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text)); });
const send = (method, params = {}) => new Promise((res, rej) => { const i = ++id; pending.set(i, (m) => (m.error ? rej(new Error(`${method}: ${m.error.message}`)) : res(m.result))); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (expr) => (await send('Runtime.evaluate', { expression: expr, returnByValue: true })).result.value;
await send('Runtime.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 900, deviceScaleFactor: 2, mobile: true });
await send('Emulation.setTouchEmulationEnabled', { enabled: true });
await send('Page.enable'); await send('Page.navigate', { url: URL_ }); await sleep(2200);

const documentId = (await send('Runtime.evaluate', { expression: 'document' })).result.objectId;
const elementAction = async (selector, operation, first, second) => {
  const result=await send('Runtime.callFunctionOn',{
    objectId:documentId,
    functionDeclaration:`function(selector,operation,first,second) {
      const [host,inner]=selector.split(' >>> ');
      const root=this.querySelector(host);
      const el=inner ? root.shadowRoot.querySelector(inner) : root;
      if(!el) throw new Error('Missing tested element');
      switch(operation){
        case 'point': {
          el.scrollIntoView({block:'center'});
          const b=el.getBoundingClientRect();
          return [b.left+b.width*first,b.top+b.height*second];
        }
        case 'style': return el.style.getPropertyValue(first);
        case 'attribute': return el.getAttribute(first);
        case 'focus': el.focus(); return true;
        case 'text': return el.textContent;
        default: throw new Error('Unsupported test operation');
      }
    }`,
    arguments:[selector,operation,first??null,second??null].map(value=>({value})),
    returnByValue:true
  });
  if(result.exceptionDetails)throw new Error(result.exceptionDetails.text);
  return result.result.value;
};
const at = (s, fx = 0.5, fy = 0.5) => elementAction(s,'point',fx,fy);
const touch = (type, x, y) => send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
const tap = async (s, fx, fy) => { const [x, y] = await at(s, fx, fy); await sleep(150); await touch('touchStart', x, y); await touch('touchEnd', x, y); };
const key = async (k, code) => { await send('Input.dispatchKeyEvent', { type: 'keyDown', key: k, code: k, windowsVirtualKeyCode: code }); await send('Input.dispatchKeyEvent', { type: 'keyUp', key: k, code: k, windowsVirtualKeyCode: code }); };
const type = async (text) => { for (const ch of text) { await send('Input.dispatchKeyEvent', { type: 'keyDown', key: ch, text: ch }); await send('Input.dispatchKeyEvent', { type: 'keyUp', key: ch }); await sleep(40); } };
let fails = 0;
const check = (name, ok, got) => { if (!ok) fails++; console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${got !== undefined ? `  ->  ${got}` : ''}`); };

check('all sixty elements are defined', await ev(`${JSON.stringify(ALL_TAGS)}.every((n) => customElements.get('celrift-' + n))`));
check('homepage labels use the branded namespace', await ev("[...document.querySelectorAll('.card h3 .tag')].length === 61 && [...document.querySelectorAll('.card h3 .tag')].every(x => x.textContent.startsWith('<celrift-'))"));
check('all 61 download buttons contain the correct public standalone URL', await ev("[...document.querySelectorAll('.card')].length === 61 && [...document.querySelectorAll('.card')].every(card => { const b=card.querySelector('[data-copy=cmd]'); const tag=card.querySelector('h3 .tag').textContent; return b.textContent.trim()==='Copy download' && b.dataset.command==='curl -fL https://brajesh31-dev.github.io/CelRift-UI/'+tag.slice(9,-1)+'/'+tag.slice(9,-1)+'.js -o '+tag.slice(9,-1)+'.js'; })"));
check('public CSS token is defined', await ev("getComputedStyle(document.documentElement).getPropertyValue('--celrift-ink').trim().length > 0"));
check('component CSS token override works', await ev("(() => { const el=document.querySelector('celrift-button'); el.style.setProperty('--celrift-card','#123456'); const ok=getComputedStyle(el.shadowRoot.querySelector('.btn')).backgroundColor==='rgb(18, 52, 86)'; el.style.removeProperty('--celrift-card'); return ok; })()"));
check('one shared v2 core', (await ev('window.CelRiftFX.version')) === 2);
check('all 38 katakana words registered', (await ev('Object.keys(window.CelRiftFX.words).length')) === 38, await ev('Object.keys(window.CelRiftFX.words).length'));

// Classic v1 tests
{ await tap('celrift-button[data-demo=primary] >>> .btn'); await sleep(1200); check('button: tap fires click and done() lands the check', +(await elementAction('celrift-button[data-demo=primary] >>> .btn','style','--ok')) > 0.5); }
{ await tap('celrift-toggle >>> .tog'); await sleep(500); check('toggle: tap turns it on', await ev(`document.querySelector('celrift-toggle').checked`));
  check('toggle: aria-checked follows', (await elementAction('celrift-toggle >>> .tog','attribute','aria-checked')) === 'true'); }
{ const [x, y] = await at('celrift-slider >>> .sld', 0.2); const [x1] = await at('celrift-slider >>> .sld', 0.9); await sleep(200); await touch('touchStart', x, y);
  for (let i = 1; i <= 10; i++) { await touch('touchMove', x + (x1 - x) * i / 10, y); await sleep(25); } await touch('touchEnd', x1, y); await sleep(400);
  const v = +(await ev(`document.querySelector('celrift-slider').value`)); check('slider: a drag moves it', v > 70, v);
  await elementAction('celrift-slider >>> input','focus'); await key('ArrowLeft', 37); await sleep(200); check('slider: arrow key steps it', +(await ev(`document.querySelector('celrift-slider').value`)) === v - 1); }
{ await tap('celrift-checkbox >>> .box'); await sleep(400); check('checkbox: tap ticks it', await ev(`document.querySelector('celrift-checkbox').checked`)); }
{ await tap('celrift-radio >>> label:nth-child(2) .dot'); await sleep(400); check('radio: tap selects B', (await ev(`document.querySelector('celrift-radio').value`)) === 'b'); }
{ await tap('celrift-input >>> input'); await sleep(200); await type('hey'); await sleep(300); check('input: typing sets the value', (await ev(`document.querySelector('celrift-input').value`)) === 'hey'); }
{ await tap('celrift-tabs >>> button:nth-of-type(3)'); await sleep(500); check('tabs: tap selects the third', (await ev(`document.querySelector('celrift-tabs').selected`)) === 2);
  await elementAction('celrift-tabs >>> button:nth-of-type(3)','focus'); await key('ArrowLeft', 37); await sleep(300); check('tabs: arrow key moves back', (await ev(`document.querySelector('celrift-tabs').selected`)) === 1); }
{ await tap('celrift-rating >>> button:nth-child(4)'); await sleep(700); check('rating: tap sets four', (await ev(`document.querySelector('celrift-rating').value`)) === 4); }
{ await at('celrift-progress'); let done = false; for (let i = 0; i < 24 && !done; i++) { await sleep(500); done = await ev(`document.querySelector('celrift-progress').done`); }
  check('progress: the demo load completes', done, await elementAction('celrift-progress >>> .pct','text')); }
{ await tap('[data-demo=save] >>> .btn'); await sleep(900); check('toast: it arrives', await ev(`document.querySelector('celrift-toast').open`)); }
{ await tap('celrift-tooltip >>> .help'); await sleep(600); check('tooltip: tap opens it', await ev(`document.querySelector('celrift-tooltip').open`)); await key('Escape', 27); await sleep(300); check('tooltip: Escape closes it', !(await ev(`document.querySelector('celrift-tooltip').open`))); }

// Key v2 interaction checks
{ await tap('celrift-stepper >>> button.inc'); await sleep(350); check('stepper: + increments value', +(await ev(`document.querySelector('celrift-stepper').value`)) === 5); }
{ await tap('celrift-star-rating >>> button:nth-child(5)'); await sleep(500); check('star-rating: tap sets 5 stars', +(await ev(`document.querySelector('celrift-star-rating').value`)) === 5); }
{ await tap('celrift-popover >>> .trig'); await sleep(420); check('popover: tap unfurls open', await ev(`document.querySelector('celrift-popover')._open`));
  await tap('celrift-popover >>> .trig'); await sleep(480); check('popover: second tap rolls shut', !(await ev(`document.querySelector('celrift-popover')._open`))); }
{ const [x, y] = await at('celrift-sortable >>> .item'); await sleep(150);
  await touch('touchStart', x, y);
  for (let i = 1; i <= 8; i++) { await touch('touchMove', x, y + i * 14); await sleep(30); }
  await touch('touchEnd', x, y + 112); await sleep(450);
  const first = await ev(`document.querySelector('celrift-sortable').items[0]`);
  check('sortable: real touch drag reorders list', first.startsWith('02'), first); }
{ await tap('celrift-dial >>> [data-demo]'); await sleep(650); check('dial: Overdrive reaches 2.0 MAX', +(await ev(`document.querySelector('celrift-dial').value`)) >= 1.95); }
{ await tap('celrift-notify-stack >>> .clear'); await sleep(650); check('notify-stack: clearAll empties list', (await ev(`document.querySelector('celrift-notify-stack').items.length`)) === 0); }

// Form association check
{ await ev(`(() => { const f = document.createElement('form'); f.id = 'tf'; f.innerHTML = '<celrift-checkbox name="c" checked></celrift-checkbox><celrift-slider name="s" value="42"></celrift-slider><celrift-rating name="r" value="3"></celrift-rating><celrift-toggle name="t" checked></celrift-toggle>'; document.body.append(f); })()`); await sleep(300);
  check('forms: values are sent with a form', (await ev(`new URLSearchParams(new FormData(document.getElementById('tf'))).toString()`)) === 'c=on&s=42&r=3&t=on', await ev(`new URLSearchParams(new FormData(document.getElementById('tf'))).toString()`)); }

check('no horizontal scroll at 390', (await ev('document.documentElement.scrollWidth')) <= 390, await ev('document.documentElement.scrollWidth'));
if (logs.length) { console.log(logs.join('\n')); fails++; }
ws.close(); chrome.kill(); await sleep(300); try { rmSync(PROFILE, { recursive: true, force: true }); } catch {} process.exit(fails ? 1 : 0);
