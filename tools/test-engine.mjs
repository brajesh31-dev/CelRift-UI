import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext, Script } from 'node:vm';

const read = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8').replaceAll('\r\n', '\n');
const source = read('core.js');
assert.equal(read('skills/celrift-ui/core.js'), source);
const wordsRe = /(\/\/ >>> words[^\n]*\nconst WORDS = )(\{[\s\S]*?\})(;\n\/\/ <<< words)/;
const words = JSON.parse(source.match(wordsRe)[2]);
for (const {name} of JSON.parse(read('registry.json')).items) {
  const text = read(name + '/' + name + '.js');
  const marker = /(\/\/ >>> celrift core[^\n]*\n)([\s\S]*?)(\/\/ <<< celrift core)/;
  const match = text.match(marker);
  assert.ok(match, name + ' core marker');
  const outside = text.replace(marker, '');
  const used = Object.fromEntries(Object.keys(words).filter(k => new RegExp("['\"]" + k + "['\"]").test(outside)).map(k => [k, words[k]]));
  assert.equal(match[2], source.trim().replace(wordsRe, (_, a, b, c) => a + JSON.stringify(used) + c) + '\n', name + ' core consistency');
  new Script(text, {filename: name + '.js'});
}
console.log('PASS: 30 embedded engines, skill core and standalone syntax');

function harness(initialCalm=false, contextAvailable=true, device=1, width=800, height=600) {
  let front, change, clears=0, clock=0;
  const scheduled=[], reported=[];
  const noop=()=>{};
  const ctx=new Proxy({}, {get:(o,k)=>k in o?o[k]:k==='clearRect'?()=>clears++:noop});
  const canvas=()=>({width:0,height:0,isConnected:false,setAttribute:noop,getContext:()=>contextAvailable?ctx:null,getBoundingClientRect:()=>({left:0,top:0,width:200,height:100})});
  const document={head:{append:noop},documentElement:{style:{setProperty:noop}},body:{append(c){c.parentNode=this;c.isConnected=true;front=c;}},querySelector:()=>front?.isConnected?front:null,createElement:t=>t==='canvas'?canvas():{}};
  const scope={window:{},document,HTMLElement:class{},customElements:{get:noop,define:noop},Path2D:class{},matchMedia:()=>({matches:initialCalm,addEventListener:(_,f)=>change=f}),addEventListener:noop,requestAnimationFrame:f=>{scheduled.push(f);},performance:{now:()=>clock},reportError:error=>reported.push(error),devicePixelRatio:device,innerWidth:width,innerHeight:height,scrollX:0,scrollY:0};
  runInNewContext(source,scope);
  return {reported,fx:scope.window.CelRiftFX,setMotion:matches=>change({matches}),front:()=>front,clears:()=>clears,
    pending:()=>scheduled.length, frame:ms=>{clock=ms;const cb=scheduled.shift();assert.ok(cb,'expected scheduled frame');cb(clock);}};
}
{
  const {fx}=harness(),s=new fx.Spring(0);s.to=1;
  assert.equal(s.step(Infinity),0);assert.equal(s.step(NaN),0);
  fx.tune.stiffness=-2;
  for(let i=0;i<180;i++)s.step(1/60);
  assert.ok(Number.isFinite(s.x)&&Math.abs(s.x-1)<.001);
  fx.tune.stiffness=1e20;assert.ok(Number.isFinite(s.step(100)));
  const before=fx.now;fx.advance(NaN);fx.advance(-1);assert.equal(fx.now,before);
  let calls=0;fx.later(NaN,()=>calls++);fx.later(-1,()=>calls++);fx.advance(0);assert.equal(calls,1);
}
{
  const {fx}=harness(true);let arrival=0,opened=0,closed=0,last=-1;
  fx.celriftContrail(u=>[u,0],{onArrive:()=>arrival++});
  fx.scrollUnfurl(0,0,1,1,{onStep:p=>last=p,onDone:()=>opened++});
  fx.advance(0);assert.equal(arrival,1);assert.equal(opened,1);assert.equal(last,1);
  fx.scrollRollShut(0,0,1,1,{onStep:p=>last=p,onDone:()=>closed++});
  fx.scrollUnfurl(0,0,1,1,{isAlive:()=>false,onDone:()=>opened++});
  fx.advance(0);fx.advance(1);assert.equal(closed,1);assert.equal(last,0);assert.equal(opened,1);assert.equal(arrival,1);
}
{
  const {fx}=harness(false,false);let arrival=0,done=0;
  fx.celriftContrail(u=>[u,0],{life:.01,onArrive:()=>arrival++});
  fx.scrollUnfurl(0,0,1,1,{life:.01,onDone:()=>done++});
  fx.advance(.1);fx.advance(1);assert.equal(arrival,1);assert.equal(done,1);
}
{
  const h=harness(),{fx}=h;let draws=0,persistent=0;
  fx.add(1,()=>draws++);fx.persist(()=>persistent++);fx.advance(.01);assert.equal(draws,1);assert.equal(persistent,1);
  h.setMotion(true);fx.advance(.01);assert.equal(draws,1);assert.equal(persistent,1);assert.ok(h.clears()>0);
  h.setMotion(false);fx.advance(.01);assert.equal(draws,1);assert.equal(persistent,2);
  const old=h.front();old.isConnected=false;fx.add(1,()=>draws++);fx.advance(.01);assert.notEqual(h.front(),old);assert.equal(draws,2);
  const owner={root:{prepend(c){c.isConnected=true;}}};const layer=fx.Base.prototype.backLayer.call(owner);
  fx.add(1,()=>draws++,layer);fx.advance(.01);assert.equal(draws,4);
  fx.Base.prototype.disconnectedCallback.call(owner);assert.equal(layer.live.length,0);
  fx.add(1,()=>draws++,layer);fx.advance(.01);assert.equal(draws,6);
  assert.equal(fx.paint('__proto__'),false);
  fx.registerWords(JSON.parse('{"__proto__":[1,1,"M0 0"],"invalid":[0,0,""]}'));
  assert.equal(Object.prototype.hasOwnProperty.call(fx.words,'__proto__'),false);
  assert.equal(Object.prototype.hasOwnProperty.call(fx.words,'invalid'),false);
}
console.log('PASS: spring and timer guards, motion completion, missing canvas, motion preference changes, persistent effects, canvas recreation and back-layer cleanup');

 
// Deterministic scheduling, expiry and refresh-rate coverage.
{
  const h=harness(),{fx}=h, order=[];
  fx.later(250,()=>order.push('last'));
  fx.later(125,()=>{order.push('first');fx.later(0,()=>order.push('nested'));});
  fx.later(125,()=>order.push('second'));
  assert.equal(h.pending(),1,'single scheduled RAF despite multiple timers');
  fx.advance(.125);
  assert.deepEqual(order,['first','second'],'due timer order; nested timers deferred');
  fx.advance(0);
  assert.deepEqual(order,['first','second','nested']);
  fx.advance(.125);
  assert.deepEqual(order,['first','second','nested','last']);
  h.frame(1000);
  assert.equal(h.pending(),0,'idle loop stops after timers complete');
}
{
  const h=harness(),{fx}=h;let fired=0;
  fx.later(30,()=>fired++);
  fx.paused=true;h.frame(1000);
  assert.equal(fx.now,0);assert.equal(fired,0);
  fx.paused=false;h.frame(2000);
  assert.ok(Math.abs(fx.now-.034)<1e-9,'long frame gap clamped');
  assert.equal(fired,1);assert.equal(h.pending(),0,'completed timer does not keep RAF alive');
}
{
  const h=harness(),{fx}=h;let drawn=0;
  const p=fx.add(.125,()=>drawn++);
  fx.advance(.0625);assert.equal(drawn,1);
  fx.advance(.0625);assert.equal(drawn,1,'expired effect not drawn');
  const cleared=h.clears();fx.advance(.0625);assert.equal(h.clears(),cleared,'clean idle canvas not repainted');
  const persistent=fx.persist(()=>drawn++);
  fx.advance(.0625);assert.equal(drawn,2);
  persistent.dead=true;fx.advance(.0625);assert.equal(drawn,2);
  h.frame(16);assert.equal(h.pending(),0,'dead persistent effect releases idle RAF');
  assert.equal(p.t,.125);
}
{
  for(const hz of [30,60,120,144]){
    const {fx}=harness(),spring=new fx.Spring(0);spring.to=1;
    for(let i=0;i<hz*3;i++) assert.ok(Number.isFinite(spring.step(1/hz)),hz+' Hz finite spring');
    assert.ok(Math.abs(spring.x-1)<.001,hz+' Hz converges');
  }
}
console.log('PASS: deterministic timer order, nested timer deferral, single RAF, pause/resume, frame-gap clamp, effect expiry, idle cleanup and spring convergence at 30/60/120/144 Hz');

{
  const h=harness(), {fx}=h, order=[];
  const cancel=fx.later(200,()=>order.push('cancelled'));
  assert.equal(fx.diagnostics().pendingTimers,1);
  cancel(); cancel();
  assert.equal(fx.diagnostics().pendingTimers,0);
  fx.later(100,()=>{order.push('first');cancelDue();});
  const cancelDue=fx.later(100,()=>order.push('cancelled-due'));
  fx.later(100,()=>order.push('last'));
  fx.advance(.1);
  assert.deepEqual(order,['first','last']);
  assert.equal(fx.diagnostics().pendingTimers,0);
  assert.ok(Object.isFrozen(fx.diagnostics()));
  fx.later(NaN,()=>order.push('invalid'))();
  fx.advance(1);
  assert.deepEqual(order,['first','last']);
  h.frame(1000);
  assert.equal(h.pending(),0);
}
{
  const {fx}=harness(false,false), name=Object.keys(fx.words)[0];
  assert.ok(name);
  assert.equal(fx.paint(name),null);
  assert.equal(fx.paint(name,{dots:true}),null);
  assert.doesNotThrow(()=>fx.sfx(name,0,0));
  assert.equal(fx.diagnostics().activeEffects,0);
  assert.equal(fx.diagnostics().cachedLettering,0);
}
{
  const {fx}=harness(), name=Object.keys(fx.words)[0];
  const a=fx.paint(name);assert.ok(a);
  assert.equal(fx.paint(name),a);
  assert.equal(fx.diagnostics().cachedLettering,1);
  fx.applyTune();
  assert.equal(fx.diagnostics().cachedLettering,0);
  assert.notEqual(fx.paint(name),a);
}
console.log('PASS: cancellable timers, same-frame cancellation, immutable diagnostics, missing lettering canvas and cache invalidation');

{
  const h=harness(false,true,3), {fx}=h;
  fx.persist(()=>{});
  assert.equal(fx.diagnostics().qualityLevel,'high');
  assert.equal(h.front().width,2000);
  let time=0;
  for(let i=0;i<12;i++)h.frame(time+=33);
  assert.equal(fx.diagnostics().qualityLevel,'balanced');
  assert.equal(h.front().width,1200);
  for(let i=0;i<12;i++)h.frame(time+=33);
  assert.equal(fx.diagnostics().qualityLevel,'low');
  assert.equal(h.front().width,800);
  for(let i=0;i<180;i++)h.frame(time+=16);
  assert.equal(fx.diagnostics().qualityLevel,'high');
  assert.equal(fx.setQuality('balanced'),true);
  for(let i=0;i<30;i++)h.frame(time+=33);
  assert.equal(fx.diagnostics().qualityLevel,'balanced');
  assert.equal(fx.setQuality('invalid'),false);
  assert.equal(fx.setQuality('auto'),true);
  h.setMotion(true);
  for(let i=0;i<30;i++)h.frame(time+=33);
  assert.equal(fx.diagnostics().qualityLevel,'high');
}
{
  const h=harness(false,true,4,7680,4320),{fx}=h;
  fx.persist(()=>{});
  assert.ok(h.front().width*h.front().height<=8000000);
  assert.ok(h.front().width<=8192 && h.front().height<=8192);
  const spring=new fx.Spring(NaN,Infinity,-Infinity);
  spring.v=Infinity;spring.to=5;
  assert.equal(spring.step(.016),5);
  spring.to=NaN;assert.ok(Number.isFinite(spring.step(.016)));
  assert.equal(fx.setPreset('gentle'),true);
  assert.equal(fx.tune.fxScale,.65);
  assert.equal(fx.setPreset('unknown'),false);
  fx.tune.fxScale=NaN;fx.tune.sfxSize=99;fx.tune.theme='unknown';fx.applyTune();
  assert.equal(fx.tune.fxScale,1);assert.equal(fx.tune.sfxSize,2);assert.equal(fx.tune.theme,'Classic Paper');
  assert.equal(fx.setPreset('classic'),true);
}
{
  const h=harness(),{fx}=h;let calls=0;
  fx.later(10,()=>{throw Error('timer fixture');});
  fx.later(10,()=>{fx.advance(100);calls++;});
  fx.add(1,()=>{throw Error('paint fixture');});
  fx.add(1,()=>calls++);
  fx.advance(.01);
  assert.equal(fx.now,.01);assert.equal(calls,2);
  assert.equal(h.reported.length,2);assert.equal(fx.diagnostics().callbackErrors,2);
  fx.advance(.01);assert.equal(calls,3);assert.equal(h.reported.length,2);
}
{
  const {fx}=harness();
  fx.registerWords({oversized:[99999,1,'M0 0']});
  assert.equal(fx.paint('oversized'),false);
  for(let i=0;i<150;i++){
    const name='test-word-'+i;
    fx.registerWords({[name]:[512,512,'M0 0 L1 1']});
  }
  for(let i=0;i<150;i++)assert.ok(fx.paint('test-word-'+i));
  const d=fx.diagnostics();
  assert.ok(d.cachedLettering<=128 && d.cachedPixels<=8000000);
  const latest=fx.paint('test-word-149');assert.equal(fx.paint('test-word-149'),latest);
}
console.log('PASS: adaptive rendering hysteresis, fixed modes, reduced motion, canvas budgets, presets, finite springs, callback isolation, reentrancy and bounded lettering cache');
