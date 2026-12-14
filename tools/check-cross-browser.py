"""Cross-engine smoke test against local source or the pinned Pages preview."""
import json
import os
import subprocess
import threading
import time
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import Error as PlaywrightError, sync_playwright, TimeoutError as PlaywrightTimeout

ROOT=Path(__file__).resolve().parents[1]
CONTRACT=json.loads((ROOT/'docs/api-contract.json').read_text())
NAMES=[c['name'] for c in CONTRACT['components']]
PUBLIC=os.environ.get('CELRIFT_PUBLIC_BASE')
SERVER=None
if PUBLIC:
    assert PUBLIC=='https://brajesh31-dev.github.io/CelRift-UI/', 'Unexpected public test target'
    BASE=PUBLIC
else:
    SERVER=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=str(ROOT)))
    threading.Thread(target=SERVER.serve_forever,daemon=True).start()
    BASE=f'http://127.0.0.1:{SERVER.server_port}/'
BASE_PARTS=urlsplit(BASE)
def ck(ok,msg):
    assert ok,msg
    print('PASS',msg,flush=True)

def verify_live_version(context):
    if not PUBLIC:
        return
    sha=subprocess.check_output(['git','rev-parse','HEAD'],cwd=ROOT,text=True).strip()
    response=context.request.get(BASE+'version.json',headers={'Cache-Control':'no-cache'},timeout=30000)
    assert response.ok and response.json()['commit']==sha, 'Live preview commit mismatch'

def wait_ready(page, name):
    try:
        page.wait_for_function("n=>document.querySelector('celrift-'+n)?.ready",arg=name)
    except PlaywrightTimeout:
        state=page.evaluate("""n=>({path:location.pathname,tag:'celrift-'+n,registered:!!customElements.get('celrift-'+n),present:!!document.querySelector('celrift-'+n),scripts:[...document.scripts].map(s=>s.src).filter(Boolean)})""",name)
        print('INITIALIZATION_TIMEOUT '+json.dumps(state),flush=True)
        raise

def load_page(page, relative_path, failed):
    url = BASE + relative_path
    attempts = 3 if PUBLIC else 1
    for attempt in range(1, attempts + 1):
        start = len(failed)
        try:
            response = page.goto(url, wait_until='load')
        except PlaywrightError as exc:
            transient = isinstance(exc, PlaywrightTimeout) or any(
                reason in str(exc) for reason in ('ERR_CONNECTION_RESET', 'ERR_HTTP2_PROTOCOL_ERROR',
                                                  'ERR_CONNECTION_CLOSED', 'ERR_TIMED_OUT'))
            if not transient or attempt == attempts:
                raise
            reason = (str(exc).splitlines() or [type(exc).__name__])[0]
        else:
            if response and response.ok:
                return
            status = response.status if response else None
            reason = f'HTTP {status}'
            if attempt == attempts or status not in (404, 408, 500, 502, 503, 504):
                raise AssertionError(f'Navigation failed for {url}: {reason}')
        # Only pardon the failed main-document request from this attempt.
        # Subresource failures and script or external-network errors still fail.
        failed[start:] = [entry for entry in failed[start:] if entry.split(' ', 1)[0] != url]
        print(f'PAGES_NAVIGATION_RETRY {url} attempt={attempt} {reason}', flush=True)
        time.sleep(attempt * 2)


def audit(page, kind, width, motion, failed):
    load_page(page, '', failed)
    page.wait_for_function("""names=>names.every(n=>document.querySelector('celrift-'+n)?.ready)""",arg=NAMES)
    result=page.evaluate("""contract=>{
      const failures=[];
      const oldPrefix=['sa','kuga'].join('');
      if(window[oldPrefix[0].toUpperCase()+oldPrefix.slice(1)+'FX']!==undefined) failures.push('obsolete engine global');
      for(const c of contract.components){
        const tag='celrift-'+c.name,el=document.querySelector(tag),ctor=customElements.get(tag);
        if(customElements.get(oldPrefix+'-'+c.name))failures.push(tag+' obsolete registration');
        if(!el||!ctor){failures.push(tag+' registration');continue;}
        if(JSON.stringify([...(ctor.observedAttributes||[])].sort())!==JSON.stringify([...c.observedAttributes].sort()))failures.push(tag+' observedAttributes');
        for(const key of c.properties)if(!(key in el))failures.push(tag+' property '+key);
        for(const key of c.methods)if(typeof el[key]!=='function')failures.push(tag+' method '+key);
      }
      const fx=window.CelRiftFX;
      if(!fx||fx.version!==2)failures.push('engine identity');
      else{
        for(const key of contract.engine.methods)if(typeof fx[key]!=='function')failures.push('engine method '+key);
        for(const key of contract.engine.properties)if(!(key in fx))failures.push('engine property '+key);
      }
      return {failures,cards:document.querySelectorAll('#grid-v1 > .card,#grid-v2 > .card').length,words:document.querySelectorAll('.sfx-chip').length,addedWords:document.querySelectorAll('.sfx-chip[data-word^="brush-"]').length,expandedWords:document.querySelectorAll('.sfx-chip[data-word^="exp-"]').length,calm:fx?.calm,scroll:document.documentElement.scrollWidth,width:document.documentElement.clientWidth};
    }""",CONTRACT)
    label=f'{kind} {width} {motion}'
    ck(not result['failures'],label+' all 60 API contracts: '+str(result['failures']))
    ck(result['cards']==61 and result['words']==208 and result['addedWords']==50 and result['expandedWords']==120,label+' gallery inventory')
    ck(result['calm']==(motion=='reduce'),label+' reduced-motion state')
    ck(result['scroll']<=result['width']+2,label+' gallery horizontal geometry '+str(result))
    quality=page.evaluate("""()=>{
      const fx=window.CelRiftFX;
      const wasPaused=fx.paused; fx.paused=true;
      const before=fx.calm;
      fx.setQuality('high');
      const high=fx.diagnostics();
      fx.setQuality('low');
      const low=fx.diagnostics();
      const gentle=fx.setPreset('gentle') && fx.tune.fxScale===.65;
      fx.setPreset('classic'); fx.setQuality('auto');
      fx.paused=wasPaused;
      return {high,low,gentle,calm:fx.calm,before,dpr:devicePixelRatio};
    }""")
    ck(quality['high']['qualityLevel']=='high' and quality['low']['qualityLevel']=='low' and quality['low']['pixelRatio']<=1 and quality['high']['pixelRatio']>=quality['low']['pixelRatio'] and quality['gentle'] and quality['calm']==quality['before'],label+' engine quality and motion presets')
    if motion=='no-preference':
        state=page.evaluate("""()=>{
          const fx=window.CelRiftFX, paused=fx.paused;
          fx.paused=true; fx.setQuality('high');
          const effect=fx.add(.5,()=>{});
          fx.advance(.001);
          const canvas=document.querySelector('canvas.celrift-fx');
          const high=canvas?.width||0;
          fx.setQuality('low'); fx.advance(.001);
          const low=canvas?.width||0;
          const pixels=(canvas?.width||0)*(canvas?.height||0);
          effect.dead=true; fx.setQuality('auto'); fx.paused=paused;
          return {high,low,pixels,errors:fx.diagnostics().callbackErrors};
        }""")
        ck(state['high']>state['low']>0 and state['pixels']<=8000000 and state['errors']==0,label+' real high-DPI canvas budget '+str(state))
    page.locator('#component-search').fill('notification stack')
    ck(page.locator('#demo-notify-stack').is_visible() and page.locator('#result-count').inner_text()=='1 of 61 demos',label+' filter')
    page.locator('#reset-filters').click()
    ck(page.locator('#result-count').inner_text()=='61 of 61 demos',label+' reset')
    load_page(page, 'slider/', failed)
    page.wait_for_function("document.querySelector('celrift-slider').ready")
    page.evaluate("""()=>{const el=document.querySelector('celrift-slider');el.value=30;window.inputs=0;el.addEventListener('input',()=>window.inputs++);}""")
    page.locator('celrift-slider input').focus()
    page.keyboard.press('ArrowRight')
    ck(page.evaluate("document.querySelector('celrift-slider').valueAsNumber===31&&window.inputs>0"),label+' slider keyboard value/event')
    load_page(page, 'progress/', failed)
    page.wait_for_function("document.querySelector('celrift-progress').ready")
    page.evaluate("""()=>{const el=document.querySelector('celrift-progress');el.removeAttribute('demo');el.reset();el.paused=false;window.completions=0;el.addEventListener('celrift:done',()=>window.completions++);el.set(1,true);}""")
    page.wait_for_function("document.querySelector('celrift-progress').done && window.completions===1",timeout=8000)
    ck(page.evaluate("window.completions===1"),label+' progress completion example')
    if motion=='reduce':
        for n in NAMES:
            for suffix in ('','?embed=1'):
                load_page(page, n+'/'+suffix, failed)
                wait_ready(page,n)
                state=page.evaluate("""n=>({ready:document.querySelector('celrift-'+n).ready,embed:document.documentElement.classList.contains('embed'),shell:!!document.querySelector('.detail-nav'),scroll:document.documentElement.scrollWidth,width:document.documentElement.clientWidth})""",n)
                ck(state['ready'] and state['embed']==bool(suffix) and state['shell']!=bool(suffix) and state['scroll']<=state['width']+2,label+' '+n+(' embed' if suffix else ' detail')+' '+str(state))

try:
    kind=os.environ.get('BROWSER','chromium')
    assert kind in ('chromium','firefox','webkit'),kind
    with sync_playwright() as p:
        browser=getattr(p,kind).launch()
        print('BROWSER_VERSION '+kind+' '+browser.version,flush=True)
        for width,height in ((390,844),(1440,900)):
            for motion in ('reduce','no-preference'):
                context=browser.new_context(viewport={'width':width,'height':height},reduced_motion=motion,has_touch=width==390,device_scale_factor=2 if motion=='no-preference' else 1,service_workers='block')
                external=[];errors=[];failed=[]
                def route(r):
                    url=urlsplit(r.request.url)
                    if url.scheme in ('http','https') and (url.scheme!=BASE_PARTS.scheme or url.netloc!=BASE_PARTS.netloc or not url.path.startswith(BASE_PARTS.path)):
                        external.append(url.hostname);r.abort()
                    else:r.continue_()
                context.route('**/*',route)
                page=context.new_page()
                page.on('pageerror',lambda e:errors.append(str(e)))
                page.on('response',lambda response:failed.append(response.url+' HTTP '+str(response.status)) if response.url.startswith(BASE) and response.status>=400 else None)
                page.on('requestfailed',lambda request:failed.append(request.url+' '+str(request.failure)) if request.url.startswith(BASE) else None)
                try:
                    verify_live_version(context)
                    audit(page,kind,width,motion,failed)
                    verify_live_version(context)
                    ck(not errors and not failed and not external,f'{kind} {width} {motion} browser/local-resource/network checks: {errors} {failed} {external}')
                except Exception:
                    print('BROWSER_FAILURE '+json.dumps({'browser':kind,'width':width,'motion':motion,'url':page.url,'page_errors':errors,'resource_failures':failed,'external_hosts':external}),flush=True)
                    raise
                context.close()
        browser.close()
finally:
    if SERVER is not None: SERVER.shutdown()
