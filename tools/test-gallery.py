"""Exercise the actual gallery and every detail route over a local HTTP server.
Set SITE_URL to verify a deployed site instead. Screenshots are captured as evidence.
"""
import json
import os
import threading
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
NAMES = [x['name'] for x in json.loads((ROOT/'registry.json').read_text())['items']]
OUT = ROOT/'test-results'/'gallery'
OUT.mkdir(parents=True,exist_ok=True)
server = None
base = os.environ.get('SITE_URL')
if not base:
    server = ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=str(ROOT)))
    threading.Thread(target=server.serve_forever,daemon=True).start()
    base = f'http://127.0.0.1:{server.server_port}/'
base = base.rstrip('/') + '/'

def ck(condition,message):
    assert condition,message
    print('PASS',message,flush=True)

try:
    with sync_playwright() as p:
        browser=p.chromium.launch(**({'executable_path':os.environ['CHROME']} if os.environ.get('CHROME') else {}))
        for width in [1440,390]:
            context=browser.new_context(viewport={'width':width,'height':900},reduced_motion='reduce')
            page=context.new_page()
            errors=[]; failed=[]
            page.on('pageerror',lambda e:errors.append(str(e)))
            page.on('response',lambda r:failed.append(r.url) if r.status>=400 and r.url.startswith(base) else None)
            page.add_init_script("window.copies=[];Object.defineProperty(navigator,'clipboard',{value:{writeText:async text=>window.copies.push(text)}})")
            page.goto(base,wait_until='load')
            page.wait_for_function("document.querySelectorAll('.card').length===61")
            # Verify the compatibility route and a real direct gallery anchor.
            page.goto(base+'gallery/',wait_until='load')
            page.wait_for_url(base)
            ck(page.locator('#library').count()==1,f'{width}: compatibility gallery redirect')
            page.goto(base+'#demo-button-secondary',wait_until='load')
            page.locator('#demo-button-secondary').wait_for(state='visible')
            ck(page.evaluate("location.hash==='#demo-button-secondary'"),f'{width}: secondary button deep link')
            ck(page.locator('#grid-v2 > .card, #grid-v1 > .card').evaluate_all("(cards)=>new Set(cards.map(c=>c.id)).size===cards.length"),f'{width}: unique gallery card IDs')
            ck(page.locator('.card > .acts a').evaluate_all("(links)=>links.every(a=>a.getAttribute('href')==='./'+a.closest('.card').dataset.component+'/')"),f'{width}: component card route mapping')
            page.goto(base,wait_until='load')
            page.screenshot(path=str(OUT/f'homepage-{width}.png'),animations='disabled')
            ck(page.locator('#grid-v2 > .card:visible, #grid-v1 > .card:visible').count()==61,f'{width}: all 61 demos visible')
            ck(page.locator('.sfx-chip').count()==208,f'{width}: 208 lettering buttons')
            ck(page.locator('.sfx-chip canvas').count()==208,f'{width}: 208 lettering canvases')
            ck(page.locator('.sfx-chip').evaluate_all("(buttons)=>new Set(buttons.map(b=>b.dataset.word)).size===208"),f'{width}: unique lettering IDs')
            ck(page.locator('.sfx-chip[data-word^="brush-"]').count()==50,f'{width}: 50 preserved brush lettering IDs')
            ck(page.locator('.sfx-chip[data-word^="exp-"]').count()==120,f'{width}: exactly 120 expansion IDs')
            page.evaluate("""() => {
                const fx=window.CelRiftFX;
                const snapshots=Object.entries(fx.words).filter(([id])=>!id.startsWith('brush-'));
                const original=JSON.stringify(snapshots);
                if(snapshots.length!==38||!CelRiftLetteringExtension.register(fx)) throw Error('Unexpected lettering inventory');
                if(JSON.stringify(Object.entries(fx.words).filter(([id])=>!id.startsWith('brush-')))!==original) throw Error('Original lettering mutated');
                if(Object.keys(fx.words).some(id=>id.startsWith('exp-')))throw Error('Expansion was registered too early');
                if(!CelRiftLetteringExtension.register(fx,'exp-dossun'))throw Error('First expansion cohort did not register');
                if(Object.keys(fx.words).filter(id=>id.startsWith('exp-')).length!==20)throw Error('Expansion registration not batched');
                window.letteringTriggers=[];
                for(const name of ['sfx','ticks']){
                    const call=fx[name];
                    fx[name]=(...args)=>{letteringTriggers.push([name,...args]);return call(...args);};
                }
            }""")
            page.locator('.sfx-chip[data-word="dogon"]').press('Enter')
            page.locator('.sfx-chip[data-word="exp-dossun"]').press('Enter')
            ck(page.evaluate("""() => {
                const [a,b,c,d]=letteringTriggers;
                return a[0]==='sfx'&&b[0]==='ticks'&&c[0]==='sfx'&&d[0]==='ticks'
                  && JSON.stringify(a.at(-1))===JSON.stringify(c.at(-1))
                  && JSON.stringify(b.at(-1))===JSON.stringify(d.at(-1));
            }"""),f'{width}: exact shared keyboard choreography')

            ck(page.evaluate("names=>names.every(n=>customElements.get('celrift-'+n)&&document.querySelector('celrift-'+n).ready)",NAMES),f'{width}: all 60 components initialized')
            ck(page.locator('#quickstart-component option').count()==60,f'{width}: quickstart component options')
            for n in NAMES:
                page.locator('#quickstart-component').select_option(n)
                ck(page.locator('#quickstart-download').get_attribute('href')=='./'+n+'/'+n+'.js' and page.locator('#quickstart-demo').get_attribute('href')=='./'+n+'/' and page.locator('#quickstart-api').get_attribute('href')=='./'+n+'/README.md',f'{width}: quickstart links {n}')
            page.locator('#quickstart-component').select_option('tag-input')
            page.locator('#copy-html').click()
            ck(page.evaluate("copies.at(-1).includes('tag-input.js')&&copies.at(-1).includes('<celrift-tag-input')"),f'{width}: selected quickstart HTML')
            page.locator('#quickstart-component').select_option('button')
            ck(page.locator('#resources .resource-tile').count()==6,f'{width}: developer resource links')
            page.locator('#component-search').fill('notification stack')
            ck(page.locator('#grid-v2 > .card:visible, #grid-v1 > .card:visible').count()==1 and page.locator('#demo-notify-stack').is_visible(),f'{width}: search matches name')
            page.locator('#share-filters').click()
            shared=page.evaluate('copies.at(-1)')
            ck('q=notification+stack' in shared and shared.endswith('#library'),f'{width}: share filtered link')
            page.goto(shared,wait_until='load')
            ck(page.locator('#component-search').input_value()=='notification stack' and page.locator('#result-count').inner_text()=='1 of 61 demos',f'{width}: restore share filters')
            page.locator('#component-search').fill('button')
            page.wait_for_function("new URLSearchParams(location.search).get('q') === 'button'")
            ck(page.evaluate("new URLSearchParams(location.search).get('q')")=='button',f'{width}: filter reflected in current URL')
            page.reload(wait_until='load')
            ck(page.locator('#component-search').input_value()=='button',f'{width}: filter survives reload')
            page.goto(base+'?q=notification+stack#demo-button-secondary',wait_until='load')
            ck(page.locator('#demo-button-secondary').is_visible() and page.locator('#component-search').input_value()=='' and 'q=' not in page.url,f'{width}: component deep link reveals filtered-out target')
            page.goto(shared,wait_until='load')
            page.locator('#component-search').fill('nothing-matches-xyz')
            ck(page.locator('#empty-results').is_visible(),f'{width}: empty state')
            page.locator('#clear-empty').click()
            page.locator('#component-category').select_option('feedback')
            ck(page.locator('#grid-v2 > .card:visible, #grid-v1 > .card:visible').count()==7,f'{width}: category filtering')
            page.locator('[data-filter=v2]').click()
            ck(page.locator('#grid-v2 > .card:visible, #grid-v1 > .card:visible').count()==5,f'{width}: combined filters')
            page.locator('[data-filter=sfx]').click()
            ck(page.locator('#grid-v2 > .card:visible, #grid-v1 > .card:visible').count()==0 and page.locator('.sfx-bar').is_visible(),f'{width}: lettering filter')
            page.locator('#reset-filters').click()
            ck(page.locator('#grid-v2 > .card:visible, #grid-v1 > .card:visible').count()==61,f'{width}: reset')
            page.reload(wait_until='load')
            ck(page.locator('#grid-v2 > .card:visible, #grid-v1 > .card:visible').count()==61 and page.locator('#component-search').input_value()=='',f'{width}: reset survives reload')
            page.locator('#demo-button [data-copy=cmd]').click()
            ck(page.evaluate("copies.at(-1)")== 'curl -fL https://brajesh31-dev.github.io/CelRift-UI/button/button.js -o button.js',f'{width}: standalone download command')
            page.locator('#demo-button [data-copy=html]').click()
            ck(page.evaluate("copies.at(-1).includes('<script src=\"button.js\"></script>')&&copies.at(-1).includes('<celrift-button')"),f'{width}: HTML example')
            page.locator('#demo-toast [data-copy=html]').click()
            ck(page.evaluate("copies.at(-1).includes('toast.js')&&copies.at(-1).includes('.show(')&&!copies.at(-1).includes('celrift-button')"),f'{width}: self-contained toast example')
            page.locator('#demo-button [data-copy=prompt]').click()
            ck(page.evaluate("copies.at(-1).includes('button/button.js')"),f'{width}: AI prompt')
            # Mock both clipboard paths: denied writes must not announce success.
            page.evaluate("window.savedWrite=navigator.clipboard.writeText;window.savedExec=document.execCommand;navigator.clipboard.writeText=async()=>{throw Error('denied')};document.execCommand=()=>false")
            page.locator('#demo-button [data-copy=cmd]').click()
            page.wait_for_function("document.querySelector('#demo-button .said').textContent.startsWith('Clipboard unavailable')")
            ck(page.locator('#demo-button .said').inner_text().startswith('Clipboard unavailable'),f'{width}: gallery clipboard failure feedback')
            page.evaluate("() => {navigator.clipboard.writeText=window.savedWrite;document.execCommand=window.savedExec;}")
            page.locator('#fx-theme').select_option('Manga Ink')
            page.locator('#fx-scale').fill('1.4')
            ck(page.evaluate("CelRiftFX.tune.theme==='Manga Ink'&&CelRiftFX.tune.fxScale===1.4"),f'{width}: motion settings')
            page.locator('#fx-reset').click()
            ck(page.evaluate("CelRiftFX.tune.theme==='Classic Paper'&&CelRiftFX.tune.fxScale===1"),f'{width}: motion reset')
            page.locator('#fx-preview').click()
            ck(page.locator('#motion-status').inner_text().startswith('Reduced motion'),f'{width}: system reduced motion')
            page.locator('#demo-button').screenshot(path=str(OUT/f'button-card-{width}.png'),animations='disabled')
            for n in NAMES:
                page.goto(base+n+'/',wait_until='load')
                ck(page.locator('.detail-nav').is_visible() and page.locator('.detail-install').is_visible(),f'{width}: detail shell {n}')
                ck(page.evaluate("n=>!!customElements.get('celrift-'+n)&&document.querySelector('celrift-'+n).ready",n),f'{width}: detail component {n}')
                ck(page.locator('.detail-install [download]').get_attribute('href')==n+'.js',f'{width}: detail download {n}')
                ck(page.locator('.detail-nav a[href="../#library"]').count()==1 and page.locator('.detail-install a[href="README.md"]').count()==1,f'{width}: detail navigation and API link {n}')
                ck(page.locator('.detail-resources .detail-resource').count()==4 and page.locator('.detail-resources a[href="../#demo-'+n+'"]').count()==1,f'{width}: detail resources {n}')
                page.goto(base+n+'/?embed=1',wait_until='load')
                ck(page.locator('.detail-resources').count()==0,f'{width}: embed excludes resources {n}')
                ck(page.locator('.detail-nav,.detail-install,.detail-footer').count()==0 and page.evaluate("n=>document.documentElement.classList.contains('embed')&&document.querySelector('celrift-'+n).ready",n),f'{width}: embed shell and component {n}')
            page.goto(base+'button/',wait_until='load')
            page.screenshot(path=str(OUT/f'button-detail-{width}.png'),animations='disabled')
            page.locator('.detail-install button').click()
            ck(page.evaluate("copies.at(-1).endsWith('button.js -o button.js')"),f'{width}: detail copy')
            page.evaluate("() => {navigator.clipboard.writeText=async()=>{throw Error('denied')};}")
            page.locator('.detail-install button').click()
            page.wait_for_function("document.querySelector('.detail-install [role=status]').textContent.startsWith('Clipboard unavailable')")
            ck(page.locator('.detail-install [role=status]').inner_text().startswith('Clipboard unavailable'),f'{width}: detail clipboard failure feedback')
            page.locator('.detail-nav a[href="../#library"]').click()
            page.wait_for_url(base+'#library')
            ck(page.locator('#library').is_visible(),f'{width}: detail return navigation')
            ck(not errors,f'{width}: no browser exceptions: {errors}')
            ck(not failed,f'{width}: no failed local requests: {failed}')
            context.close()
        # Exercise the visual-effect trigger with normal motion, too.
        page=browser.new_page(viewport={'width':1440,'height':900},reduced_motion='no-preference')
        errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        page.goto(base,wait_until='load')
        page.locator('#hero-fx').click()
        page.wait_for_timeout(700)
        ck(not errors,'normal-motion impact trigger')
        browser.close()
finally:
    if server:
        server.shutdown()
