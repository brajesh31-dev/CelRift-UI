"""Viewport and touch audit of the actual static showcase.
Run with Python Playwright + Chromium. SITE_URL may point to a live deployment.
"""
import json
import os
import threading
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT=Path(__file__).resolve().parents[1]
NAMES=[x['name'] for x in json.loads((ROOT/'registry.json').read_text())['items']]
OUT=ROOT/'test-results'/'responsive'
OUT.mkdir(parents=True,exist_ok=True)
server=None
base=os.environ.get('SITE_URL')
if not base:
    server=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=str(ROOT)))
    threading.Thread(target=server.serve_forever,daemon=True).start()
    base=f'http://127.0.0.1:{server.server_port}/'
base=base.rstrip('/')+'/'
def ck(ok,msg):
    assert ok,msg
    print('PASS',msg,flush=True)

# Ignore intentional canvas effects and hidden overlay geometry. Check the actual
# layout boxes and native/role-based controls that can be interacted with.
GEOMETRY="""(scope) => {
 const width = document.documentElement.clientWidth;
 const visible = el => {const r=el.getBoundingClientRect(),s=getComputedStyle(el);return r.width>0 && r.height>0 && s.visibility==='visible' && s.display!=='none' && !el.closest('[hidden],[inert],[aria-hidden=true]');};
 const bad=[];
 const check = (el,label) => {if(!visible(el))return;const r=el.getBoundingClientRect();if(r.left < -2 || r.right > width+2)bad.push([label,Math.round(r.left),Math.round(r.right),width]);};
 const selectors=scope==='home'?'.site-nav,.hero,.stats,.library-toolbar,#grid-v2 > .card,#grid-v1 > .card,.card > .stage,.playground,.sfx-bar,.install,.site-footer,.acts .pill,.nav-links a,.field input,.field select,.control-grid select,.install-row code,.install-row pre': 'main,.detail-nav,.detail-install,.detail-footer,main > .stage,.detail-actions a,.detail-actions button,.detail-install pre';
 document.querySelectorAll(selectors).forEach(el=>check(el,el.tagName+'.'+el.className));
 for(const host of document.querySelectorAll('celrift-button,celrift-toggle,celrift-slider,celrift-checkbox,celrift-radio,celrift-input,celrift-tabs,celrift-progress,celrift-rating,celrift-toast,celrift-tooltip,celrift-dropzone,celrift-command,celrift-agent-status,celrift-select,celrift-pull-refresh,celrift-swipe-deck,celrift-stepper,celrift-copy,celrift-accordion,celrift-segmented,celrift-composer,celrift-otp,celrift-dialog,celrift-hold-button,celrift-star-rating,celrift-notify-stack,celrift-popover,celrift-sortable,celrift-dial')){
   check(host,host.localName);
   if(!visible(host)||!host.shadowRoot)continue;
   host.shadowRoot.querySelectorAll('button,input:not([type=hidden]):not([type=file]),select,[role=button],[role=slider]').forEach(el=>{
    // Closed or flying overlays may keep invisible elements in their DOM.
    let cur=el,hidden=false;
    while(cur && cur!==host.shadowRoot){const style=getComputedStyle(cur);if(style.opacity==='0'||cur.inert||cur.hidden||cur.getAttribute('aria-hidden')==='true'){hidden=true;break;}cur=cur.parentElement;}
    if(!hidden)check(el,host.localName+' '+el.localName+'.'+el.className);
   });
 }
 const overflow=[];
 function scan(root,prefix=''){
   for(const el of root.querySelectorAll('*')){
     const r=el.getBoundingClientRect(), s=getComputedStyle(el);
     if(r.width>0&&r.height>0&&(r.left < -4||r.right>width+4))overflow.push({name:prefix+el.localName+'.'+String(el.className?.baseVal??el.className).slice(0,65),left:Math.round(r.left),right:Math.round(r.right),position:s.position,opacity:s.opacity,visibility:s.visibility,overflow:s.overflowX});
     if(el.shadowRoot)scan(el.shadowRoot,el.localName+'/');
   }
 }
 if(document.documentElement.scrollWidth>width+2||bad.length)scan(document);
 return {width,scroll:document.documentElement.scrollWidth,bad,overflow:overflow.sort((a,b)=>b.right-a.right).slice(0,25)};
}"""
try:
    with sync_playwright() as p:
        browser=p.chromium.launch()
        for width,height,touch in [(320,640,True),(360,800,True),(390,844,True),(430,932,True),(667,375,True),(768,1024,True),(1024,768,True),(1280,800,False),(1440,900,False),(1920,1080,False)]:
            ctx=browser.new_context(viewport={'width':width,'height':height},is_mobile=touch,has_touch=touch,device_scale_factor=1,reduced_motion='reduce')
            page=ctx.new_page()
            errors=[]
            page.on('pageerror',lambda e:errors.append(str(e)))
            page.goto(base,wait_until='load')
            page.wait_for_function("document.querySelectorAll('#grid-v1 > .card,#grid-v2 > .card').length===31")
            report=page.evaluate(GEOMETRY,'home')
            ck(report['scroll']<=width+2 and not report['bad'],f'{width}x{height}: gallery geometry {report}')
            if touch:
                heights=page.locator('.acts .pill').evaluate_all('(els)=>els.map(e=>e.getBoundingClientRect().height)')
                ck(min(heights)>=44,f'{width}x{height}: site actions >=44 CSS px')
                page.locator('#component-search').tap()
                page.locator('#component-search').fill('sortable')
                ck(page.locator('#grid-v2 > .card:visible').count()==1,f'{width}x{height}: touch search')
                page.locator('#reset-filters').tap()
                ck(page.locator('#grid-v2 > .card:visible,#grid-v1 > .card:visible').count()==31,f'{width}x{height}: touch reset')
            if width in (320,667,768,1440):
                page.screenshot(path=str(OUT/f'gallery-{width}x{height}.png'),animations='disabled')
            # Every standalone route on the smallest phone and a tablet.
            if width in (320,768):
                for n in NAMES:
                    page.goto(base+n+'/',wait_until='load')
                    page.wait_for_function("n=>document.querySelector('celrift-'+n).ready",arg=n)
                    report=page.evaluate(GEOMETRY,'detail')
                    ck(report['scroll']<=width+2 and not report['bad'],f'{width}: detail {n}: {report}')
                for n in NAMES:
                    page.goto(base+n+'/?embed=1',wait_until='load')
                    page.wait_for_function("n=>document.querySelector('celrift-'+n).ready",arg=n)
                    report=page.evaluate(GEOMETRY,'detail')
                    ck(report['scroll']<=width+2 and not report['bad'],f'{width}: embed {n}: {report}')
            ck(not errors,f'{width}x{height}: no browser exceptions {errors}')
            ctx.close()
        # Native touch taps and orientation change in one browser context.
        ctx=browser.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True,reduced_motion='reduce')
        page=ctx.new_page()
        page.goto(base+'toggle/',wait_until='load')
        page.locator('celrift-toggle .tog').tap()
        ck(page.evaluate("document.querySelector('celrift-toggle').checked"),'touch toggle changes checked state')
        page.goto(base+'swipe-deck/',wait_until='load')
        page.locator('celrift-swipe-deck [data-dir="1"]').tap()
        ck(page.evaluate("document.querySelector('celrift-swipe-deck').idx===1"),'touch swipe button advances card')
        page.goto(base+'pull-refresh/',wait_until='load')
        page.locator('celrift-pull-refresh .demo-btn').tap()
        ck(page.evaluate("document.querySelector('celrift-pull-refresh').count===1"),'touch refresh button completes')
        page.goto(base,wait_until='load')
        page.set_viewport_size({'width':844,'height':390})
        report=page.evaluate(GEOMETRY,'home')
        ck(report['scroll']<=844+2 and not report['bad'],f'orientation change {report}')
        page.set_viewport_size({'width':390,'height':844})
        report=page.evaluate(GEOMETRY,'home')
        ck(report['scroll']<=392 and not report['bad'],f'orientation return {report}')
        ctx.close()
        # High-DPI browser emulation: CSS geometry should remain independent of pixel density.
        for width,height,touch,dpr in [(390,844,True,3),(1440,900,False,2)]:
            ctx=browser.new_context(viewport={'width':width,'height':height},is_mobile=touch,has_touch=touch,device_scale_factor=dpr,reduced_motion='reduce')
            page=ctx.new_page()
            errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
            page.goto(base,wait_until='load')
            page.wait_for_function("document.querySelectorAll('#grid-v1 > .card,#grid-v2 > .card').length===31")
            report=page.evaluate(GEOMETRY,'home')
            ck(page.evaluate('devicePixelRatio')==dpr and report['scroll']<=width+2 and not report['bad'],f'{width}x{height} DPR {dpr}: gallery CSS geometry {report}')
            page.screenshot(path=str(OUT/f'gallery-{width}x{height}-dpr{dpr}.png'),animations='disabled')
            for n in ('button','progress','dialog'):
                page.goto(base+n+'/',wait_until='load')
                page.wait_for_function("n=>document.querySelector('celrift-'+n).ready",arg=n)
                report=page.evaluate(GEOMETRY,'detail')
                ck(report['scroll']<=width+2 and not report['bad'],f'{width} DPR {dpr}: detail {n}: {report}')
            ck(not errors,f'{width} DPR {dpr}: no browser exceptions {errors}')
            ctx.close()
        browser.close()
finally:
    if server:server.shutdown()
