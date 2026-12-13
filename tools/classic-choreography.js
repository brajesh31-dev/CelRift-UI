// Canonical shared choreography. Embedded by tools/build.mjs.
// CLASSIC_PROFILE and fx are supplied by each standalone component.
const CLASSIC_CSS = `
:host{font:700 15px/1.4 -apple-system,"Segoe UI",system-ui,sans-serif;color:var(--celrift-ink);max-width:100%}
button,input,textarea,select{font:inherit;color:var(--celrift-ink);background:var(--celrift-card);border:var(--celrift-bw) solid var(--celrift-ink);border-radius:var(--celrift-r);min-width:0;max-width:100%}
button{font-weight:800;box-shadow:3px 4px 0 var(--celrift-soft);touch-action:manipulation;cursor:pointer}
button[aria-pressed=true],button[aria-expanded=true]{background:var(--celrift-pri);color:var(--celrift-pri-ink)}
button:disabled,input:disabled,textarea:disabled{opacity:.5;cursor:not-allowed;box-shadow:none}
button:focus-visible,input:focus-visible,textarea:focus-visible,summary:focus-visible{outline:2.5px solid var(--celrift-acc);outline-offset:3px}
input[type=range],input[type=color]{accent-color:var(--celrift-pri)}
[data-celrift-impact]{filter:contrast(1.15);outline:2px solid var(--celrift-acc);outline-offset:2px}
button[data-celrift-impact]{background:var(--celrift-ink);color:var(--celrift-card);box-shadow:none}
@media(prefers-reduced-motion:reduce){[data-celrift-impact]{filter:none;outline:none}}
`;
class CelRiftClassicMotion extends fx.Base {
  connectedCallback(){
    super.connectedCallback();
    // Expanded controls use the base frame subscription only during an active pulse.
    // The base teardown removes the subscription; these controls own no back layers.
    if(this.ready)super.disconnectedCallback();
    if(!this.ready||this.classicWired)return;
    this.classicWired=true;
    this.classicSpring={x:new fx.Spring(0,340,17),y:new fx.Spring(0,360,17),sx:new fx.Spring(1,420,17),sy:new fx.Spring(1,420,17),rot:new fx.Spring(0,300,15)};
    this.root.addEventListener('click',e=>{
      const control=e.composedPath().find(n=>n instanceof HTMLElement&&n.matches('button,summary,input,textarea,select,a[href]'));
      this.classicControl=control||null;
      if(control?.matches(':disabled,[aria-disabled=true]'))return;
      if(CLASSIC_PROFILE.trigger==='dismiss') {this.pulse();this.classicStrike();}
    },true);
    this.root.addEventListener('pointerdown',e=>{
      if(fx.calm||!this.isConnected||e.button!==0)return;
      const control=e.composedPath().find(n=>n instanceof HTMLElement&&n.matches('button,summary,input[type=range],a[href]'));
      if(!control||control.matches(':disabled,[aria-disabled=true]'))return;
      this.classicControl=control;
      const c=fx.at(control);fx.ticks(c.x,c.y-c.h/2-4,{dir:-Math.PI/2,n:2,r:4,len:9,life:.25});
    },true);
    for(const event of CLASSIC_PROFILE.events) this.addEventListener(event,e=>{
      if(e.target===this)this.pulse();
    });
    if(CLASSIC_PROFILE.trigger==='enter'){
      this.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')this.pulse();});
      this.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'&&e.button===0)this.pulse();});
    }
    if(CLASSIC_PROFILE.trigger==='link')this.addEventListener('click',()=>this.pulse());
  }
  classicTarget(){
    const p=CLASSIC_PROFILE, candidate=p.target==='@control'?this.classicControl:this.$(p.target);
    const usable=el=>el&&el.getClientRects().length&&!el.closest('[hidden],[inert]');
    return usable(candidate)?candidate:[...this.root.querySelectorAll('[part~="surface"]')].find(usable);
  }
  pulse(){
    if(fx.calm||!this.isConnected||this.hidden||!this.classicSpring)return;
    const el=this.classicTarget();if(!el)return;
    const stamp=performance.now();
    if(this.classicLast!==undefined&&stamp-this.classicLast<80)return;
    this.classicLast=stamp;
    this.classicReset();
    const p=CLASSIC_PROFILE,s=this.classicSpring,c=fx.at(el);
    if(c.w<1||c.h<1)return;
    this.classicActive={el,original:el.style.transform,time:0,landed:false,c};
    super.connectedCallback();
    const dir=p.dir||1;
    s.x.x=p.mode==='dash'?-dir*18:p.mode==='slice'?-dir*8:0;
    s.y.x=p.mode==='fold'?-9:p.mode==='roll'?-7:3;
    s.sx.x=p.mode==='dash'?1.20:1.12;
    s.sy.x=p.mode==='fold'?.64:p.mode==='impact'?.70:.86;
    s.rot.x=(p.mode==='roll'?9:p.mode==='slice'?6:3)*-dir;
    fx.ticks(c.x,c.y-c.h/2-5,{dir:-Math.PI/2,n:p.mode==='impact'?4:2,r:5,len:14,fan:.6,life:.32});
    if(p.mode==='dash'||p.mode==='slice')fx.lines(c.x-dir*c.w/2,c.y,{n:5,dir:dir>0?Math.PI:0,len:35,spread:15,life:.24});
  }
  classicStrike(){
    const a=this.classicActive;if(!a||a.landed||fx.calm)return;
    a.landed=true;const p=CLASSIC_PROFILE,s=this.classicSpring,c=a.c,dir=p.dir||1;
    const r=Math.max(24,Math.min(76,Math.max(c.w,c.h)*.45));
    s.x.x=p.mode==='dash'?dir*9:0;s.x.v=dir*36;s.y.x=-5;s.y.v=-38;
    s.sx.x=1.06;s.sy.x=1.13;s.rot.x=dir*3;s.rot.v=-dir*25;
    if(p.mode==='impact'||p.mode==='charge'){
      a.el.setAttribute('data-celrift-impact','');
      fx.inkBurst(c.x,c.y,{r:r+12,spikes:15,life:.38,doubleLayer:p.mode==='impact'});
      fx.shards(c.x,c.y,{n:8,speed:180,size:5,life:.6});
      if(p.mode==='charge'){fx.auraSwirl(c.x,c.y,Math.min(92,c.w/2+18),{life:.5});fx.animeBolt(c.x-r,c.y-22,c.x+r,c.y+16,{width:9,life:.28});}
      else fx.impactFlash(c.x,c.y,{r:r*.7,life:.24});
    }else if(p.mode==='dash'){
      fx.smearTrail(c.x,c.y,Math.min(220,c.w),Math.min(90,c.h),{dir,tail:64,travel:42,life:.27});
      fx.windSpear(c.x-dir*18,c.y,{dir:-dir,len:55,life:.25});
      fx.brakeDust(c.x-dir*c.w/2,c.y+c.h/2,{dir,scale:.65,life:.4});
    }else if(p.mode==='fold'){
      fx.seamSlash(c.x,c.y,Math.min(180,c.w),{life:.22});
      fx.capeVortex(c.x-c.w/2,c.y,{dir:-1,scale:.55,life:.32});
      fx.capeVortex(c.x+c.w/2,c.y,{dir:1,scale:.55,life:.32});
    }else if(p.mode==='slice'){
      fx.slash(c.x,c.y,{len:Math.min(160,c.w+36),ang:dir*.45,life:.32,thick:9});
      fx.shards(c.x,c.y,{n:5,speed:120,size:4,life:.45});
    }else if(p.mode==='roll'){
      fx.ring(c.x,c.y,{rx:r,ry:r*.35,life:.48,w:4});
      fx.windRibbon(c.x,c.y,{len:r+30,ang:dir*.4,curl:dir,thick:6,life:.4});
      fx.donut(c.x+dir*16,c.y-18,{r:13,life:.6});
    }else if(p.mode==='shine'){
      fx.starNova(c.x,c.y,{r:r*.8,life:.28});
      fx.kira(c.x+c.w*.35,c.y-c.h*.35,{r:13,life:.75});
      fx.kira(c.x-c.w*.32,c.y+c.h*.25,{r:8,life:.6});
    }else{
      fx.kira(c.x+c.w/2,c.y-c.h/2,{r:10,life:.55});
      fx.ticks(c.x+c.w/2,c.y,{dir:-.8,n:3,r:5,len:13,life:.36});
      fx.lines(c.x-c.w/2,c.y,{n:3,dir:Math.PI,len:22,spread:8,life:.24});
    }
    if(p.word)fx.sfx(p.word,c.x,c.y-c.h/2-30,{size:p.mode==='impact'?104:72,rot:-.12*dir,life:.75});
    fx.puff(c.x-dir*Math.min(c.w*.42,60),c.y+c.h/2+4,{n:3,size:8,vx:-dir*25,life:.55});
  }
  classicReset(){
    const a=this.classicActive;if(a){a.el.style.transform=a.original;a.el.removeAttribute('data-celrift-impact');}
    this.classicActive=null;
    if(a)super.disconnectedCallback();
    if(this.classicSpring)for(const [key,s] of Object.entries(this.classicSpring)){s.x=s.to=key==='sx'||key==='sy'?1:0;s.v=0;}
  }
  frame(dt){
    const a=this.classicActive;if(!a)return;
    if(fx.calm||!this.isConnected||this.hidden||!a.el.getClientRects().length){this.classicReset();return;}
    a.time+=Math.max(0,Math.min(dt,.1));
    if(!a.landed&&a.time>=.075)this.classicStrike();
    if(a.time>.16)a.el.removeAttribute('data-celrift-impact');
    const s=this.classicSpring,x=s.x.step(dt),y=s.y.step(dt),sx=s.sx.step(dt),sy=s.sy.step(dt),rot=s.rot.step(dt);
    a.el.style.transform=`translate(${x.toFixed(2)}px,${y.toFixed(2)}px) rotate(${rot.toFixed(2)}deg) scale(${sx.toFixed(3)},${sy.toFixed(3)})`;
    if(a.time>=.85)this.classicReset();
  }
  disconnectedCallback(){this.classicReset();this.classicControl=null;this.classicLast=undefined;super.disconnectedCallback();}
}
