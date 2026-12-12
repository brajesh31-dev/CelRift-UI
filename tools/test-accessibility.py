"""Semantic and keyboard checks in actual Chromium.
These checks are not a screen-reader or full WCAG conformance certification.
"""
import os
import threading
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT=Path(__file__).resolve().parents[1]
server=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=str(ROOT)))
threading.Thread(target=server.serve_forever,daemon=True).start()
base=f'http://127.0.0.1:{server.server_port}/'
def ck(ok,msg):
    assert ok,msg
    print('PASS',msg,flush=True)

try:
    with sync_playwright() as p:
        browser=p.chromium.launch()
        for motion in ['reduce','no-preference']:
            page=browser.new_page(viewport={'width':1280,'height':900},reduced_motion=motion)
            errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
            def load(n,markup=None):
                page.goto('about:blank')
                page.set_content(markup or f'<celrift-{n}></celrift-{n}>')
                page.add_script_tag(content=(ROOT/n/f'{n}.js').read_text())
                page.wait_for_function(f"document.querySelector('celrift-{n}').ready")
                page.evaluate(f"window.el=document.querySelector('celrift-{n}');window.events=[]")
            def check(expr,msg):ck(page.evaluate(expr),motion+': '+msg)
            def listen(event):page.evaluate("(event)=>el.addEventListener(event,e=>events.push(e.detail))",event)
            load('slider','<celrift-slider label="Volume" unit=" dB" value="30"></celrift-slider>')
            check("el.r.getAttribute('aria-valuetext')==='30 dB'",'slider announces units')
            page.locator('celrift-slider input').focus();page.keyboard.press('ArrowRight')
            check("el.r.getAttribute('aria-valuetext')==='31 dB'",'keyboard slider updates announcement')
            page.evaluate("el.setAttribute('unit','%')")
            check("el.r.getAttribute('aria-valuetext')==='31%'",'dynamic slider unit')
            load('checkbox','<celrift-checkbox label="Email notifications"></celrift-checkbox>')
            ck(page.get_by_role('checkbox',name='Email notifications').count()==1,motion+': explicit checkbox name')
            page.get_by_role('checkbox',name='Email notifications').focus();page.keyboard.press('Space')
            check('el.checked','checkbox keyboard activation')
            page.evaluate("el.setAttribute('label','Updates')")
            ck(page.get_by_role('checkbox',name='Updates').count()==1,motion+': dynamic checkbox name')
            load('otp');listen('complete')
            for i,v in enumerate('1234'):page.get_by_role('textbox',name=f'Digit {i+1}').fill(v)
            check("events.length===1&&el.$('[role=status]').textContent.includes('ready for validation')&&!el.$('[role=status]').textContent.includes('1234')",'OTP completion without exposing code in status')
            page.evaluate('el.clearAll()')
            check("!el.$('[role=status]').textContent",'OTP clearing resets status')
            load('command')
            page.get_by_role('combobox',name='Search commands').focus()
            page.keyboard.press('ArrowDown')
            check("el.inp.getAttribute('aria-activedescendant')==='celrift-command-option-1'",'command active descendant')
            page.get_by_role('combobox').fill('no-matching-command')
            check("el.$('[role=status]').textContent==='No matching commands'&&!el.inp.hasAttribute('aria-activedescendant')",'command no-result feedback')
            page.keyboard.press('Escape')
            check("!el.open&&el.root.activeElement===el.trig&&el.trig.getAttribute('aria-expanded')==='false'",'command Escape restores focus')
            load('dropzone');listen('fileerror')
            ck(page.get_by_role('button',name='Drop file here').count()==1,motion+': native named file selection button')
            check("el.fileIn.tabIndex===-1&&el.zone.getAttribute('role')==='group'",'no nested button or invisible file tab stop')
            # Assert focus before activation and exercise repeated actual browser chooser
            # events. Do not replace the native chooser with direct selectFile calls.
            page.get_by_role('button',name='Drop file here').focus()
            for key in ['Enter','Space','Enter']:
                choose=page.get_by_role('button',name='Drop file here',exact=True)
                choose.wait_for(state='visible')
                check('el.root.activeElement===el.choose',f'file choose focused before {key}')
                with page.expect_file_chooser(timeout=5000) as chooser:
                    choose.press(key)
                chooser.value.set_files({'name':'sample.txt','mimeType':'text/plain','buffer':b'example'})
                page.wait_for_function("el.zone.classList.contains('done')")
                check("el.status.textContent.includes('sample.txt')&&el.status.textContent.includes('No file uploaded')",f'file selection announced via {key}')
                page.get_by_role('button',name='Reset',exact=True).press('Enter')
                check("el.root.activeElement===el.choose&&el.status.textContent==='File selection cleared.'&&el.selectedFile===null",f'file reset restores focus via {key}')
            page.evaluate("el.setAttribute('accept','.txt');el.selectFile(new File(['x'],'bad.pdf',{type:'application/pdf'}))")
            check("events.length===1&&el.status.textContent.includes('not accepted')",'file rejection feedback')
            load('progress','<celrift-progress demo label="Loading sample"></celrift-progress>')
            page.get_by_role('button',name='Pause demo').focus();page.keyboard.press('Enter')
            check('el.paused','progress pause via keyboard')
            value=page.evaluate('el.p')
            page.wait_for_timeout(350)
            ck(page.evaluate('el.p')==value,motion+': paused demo value stays fixed')
            page.get_by_role('button',name='Resume demo').press('Space')
            check('!el.paused','progress resume via keyboard')
            page.get_by_role('button',name='Restart demo').press('Enter')
            check('el.p<.15','progress restart via keyboard')
            page.evaluate("el.removeAttribute('demo');el.set(1,true)")
            page.wait_for_function('el.done')
            check("el.$('[role=status]').textContent==='Progress complete'&&el.box.getAttribute('aria-valuenow')==='100'",'progress completion and value')
            ck(page.get_by_role('button',name='Restart demo').count()==0,motion+': non-demo progress has no visible demo controls')
            load('sortable')
            check("el.rowEls.every((r,i)=>r.getAttribute('aria-posinset')===String(i+1)&&r.getAttribute('aria-setsize')===String(el.items.length))",'sortable position metadata')
            load('swipe-deck')
            check("el.cTop.getAttribute('aria-keyshortcuts')==='ArrowLeft ArrowRight'",'swipe shortcut metadata')
            ck(not errors,motion+': no component exceptions '+str(errors))
            page.close()
        page=browser.new_page(viewport={'width':1280,'height':900},reduced_motion='reduce')
        page.goto(base,wait_until='load')
        page.keyboard.press('Tab')
        ck(page.evaluate("document.activeElement.classList.contains('skip-link')"),'first keyboard stop is skip link')
        page.keyboard.press('Enter')
        ck(page.evaluate("document.activeElement.id==='library'"),'skip link focuses main landmark')
        ck(page.get_by_role('main').count()==1,'single main landmark')
        ck(page.get_by_role('button',name='Copy HTML — Primary button',exact=True).count()==1,'unique accessible action name')
        ck(page.locator('#grid-v1 > .card,#grid-v2 > .card').evaluate_all("(cards)=>cards.length===61&&cards.every(c=>{const h=c.querySelector('h3');return h&&h.id&&h.id===c.getAttribute('aria-labelledby')})"),'all 61 gallery cards reference their headings')
        # Use document DOM only: Playwright CSS descendants also pierce component shadow roots.
        actions=page.evaluate("""() => [...document.querySelectorAll('#grid-v1 > .card,#grid-v2 > .card')].map(card=>({id:card.id,names:[...card.querySelectorAll(':scope > .acts > a,:scope > .acts > button')].map(a=>a.getAttribute('aria-label'))}))""")
        names=[name for card in actions for name in card['names']]
        ck(len(actions)==61 and all(len(card['names'])==4 for card in actions) and len(names)==244 and all(name and name.strip() for name in names) and len(set(names))==244,'244 distinct labelled gallery actions: '+str(actions) if len(names)!=244 or len(set(names))!=244 or not all(name and name.strip() for name in names) else '244 distinct labelled gallery actions')
        page.locator('[data-filter=v2]').press('Enter')
        ck(page.locator('[data-filter][aria-pressed=true]').count()==1 and page.locator('[data-filter=v2]').get_attribute('aria-pressed')=='true','keyboard collection selection has one pressed state')
        page.locator('#reset-filters').press('Enter')
        ck(page.locator('[data-filter=all]').get_attribute('aria-pressed')=='true' and page.locator('#result-count').get_attribute('role')=='status','reset restores selected collection and result live region')
        page.locator('#component-search').fill('celrift-toast')
        ck(page.locator('#result-count').inner_text()=='1 of 61 demos','filter result status')
        page.locator('#reset-filters').press('Enter')
        page.locator('celrift-button[data-demo="primary"] .btn').focus()
        ck(page.evaluate("getComputedStyle(document.querySelector('celrift-button[data-demo=primary]')).outlineStyle==='solid'"),'visible host focus independent of accent')
        page.emulate_media(forced_colors='active')
        ck(page.evaluate("getComputedStyle(document.querySelector('celrift-button[data-demo=primary]')).outlineWidth==='3px'"),'forced-color focus indicator')
        page.close()
        browser.close()
finally:
    server.shutdown()
