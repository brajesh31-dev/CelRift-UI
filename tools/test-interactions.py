"""Browser regressions for the final ten component enhancement passes."""
import json
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
NAMES = [item['name'] for item in json.loads((ROOT / 'registry.json').read_text())['items']]
CASES = ['toast', 'pull-refresh', 'swipe-deck', 'sortable', 'notify-stack',
         'agent-status', 'composer', 'otp', 'command', 'dropzone']

with sync_playwright() as p:
    browser = p.chromium.launch(**({'executable_path': os.environ['CHROME']} if os.environ.get('CHROME') else {}))
    try:
        for motion in ['reduce', 'no-preference']:
            for n in CASES:
                page = browser.new_page(reduced_motion=motion, viewport={'width':390,'height':844})
                errors = []
                page.on('pageerror', lambda e: errors.append(str(e)))
                page.set_content(f'<button id="trigger">Trigger</button><celrift-{n}></celrift-{n}>')
                page.add_script_tag(content=(ROOT/n/f'{n}.js').read_text())
                page.evaluate(f"window.el=document.querySelector('celrift-{n}');window.events=[]")
                page.wait_for_function('el.ready')
                def ck(expr):
                    assert page.evaluate(expr), (n, motion, expr)
                    print('PASS', n, motion, expr, flush=True)
                def wait(expr):
                    page.wait_for_function(expr, timeout=5000)
                    ck(expr)
                def listen(event):
                    page.evaluate("(event)=>el.addEventListener(event,e=>events.push(e.detail))",event)
                def pointer(selector, event, x, y, pid=41):
                    page.evaluate("""([s,t,x,y,id])=>el.$(s).dispatchEvent(new PointerEvent(t,{pointerId:id,clientX:x,clientY:y,button:0,isPrimary:true,bubbles:true}))""",[selector,event,x,y,pid])
                if n=='toast':
                    page.evaluate("document.querySelector('#trigger').focus();el.setAttribute('duration','0');el.show('Persistent')")
                    wait('el.state===2')
                    page.wait_for_timeout(300);ck("el.open&&el.status.textContent==='Persistent'")
                    page.locator('celrift-toast .x').focus();page.keyboard.press('Escape')
                    wait('el.state===0');ck("document.activeElement.id==='trigger'&&!el.status.textContent")
                    page.evaluate("el.setAttribute('duration','.15');el.show('First');el.show('Replacement')")
                    ck("el.msg.textContent==='Replacement'");wait('el.state===0')
                elif n=='pull-refresh':
                    listen('refresh')
                    pointer('.list','pointerdown',20,10);pointer('.list','pointermove',20,100);pointer('.list','pointercancel',20,100)
                    ck('!el.dragging&&events.length===0')
                    pointer('.list','pointerdown',20,10);pointer('.list','pointermove',20,100);pointer('.list','pointerup',20,100)
                    ck('events.length===1&&events[0].count===1')
                    page.evaluate('el.simulatePull()');wait('events.length===2')
                    ck("el.status.textContent.includes('2')")
                elif n=='swipe-deck':
                    listen('swipe')
                    pointer('.card.top','pointerdown',10,20);pointer('.card.top','pointermove',120,20);pointer('.card.top','pointercancel',120,20)
                    ck('el.idx===0&&!el.dragging&&events.length===0')
                    page.locator('celrift-swipe-deck .card.top').focus();page.keyboard.press('ArrowRight')
                    ck('el.idx===1&&events.length===1&&events[0].dir===1')
                    page.evaluate("el.flick(0);events[0].card.tag='mutated'")
                    ck("el.idx===1&&events.length===1&&el.cTop.textContent.includes('CelRift Cubes')")
                    if motion=='reduce': ck('!el.fly')
                elif n=='sortable':
                    listen('reorder')
                    pointer('.item','pointerdown',20,10);pointer('.item','pointermove',20,90);pointer('.item','pointercancel',20,90)
                    ck("events.length===0&&!el.drag&&el.items[0].startsWith('01')")
                    page.locator('celrift-sortable .item').first.focus();page.keyboard.press('ArrowDown')
                    wait('events.length===1');ck("el.items[1].startsWith('01')&&el.root.activeElement===el.rowEls[1]")
                    page.evaluate('el.simulateSwap(NaN,0)');ck('events.length===1')
                elif n=='notify-stack':
                    listen('clear')
                    page.locator('celrift-notify-stack .toast').first.focus();page.keyboard.press('Enter')
                    ck('el.items.length===2&&el.root.activeElement===el.rowEls[0]')
                    page.evaluate("el.incoming('New');el.incoming('Latest')")
                    wait("!el.$('.ghost')");ck("el.items.length===3&&el.items[0]==='Latest'")
                    page.evaluate('el.clearAll()');wait('!el.clearing')
                    ck("events.length===1&&el.items.length===0&&el.emptyEl.classList.contains('show')")
                elif n=='agent-status':
                    listen('statechange')
                    page.evaluate("el.setAttribute('state','thinking')")
                    ck("el.state==='thinking'&&el.$('[data-st=thinking]').getAttribute('aria-pressed')==='true'")
                    page.evaluate("el.setAttribute('state','invalid')");ck("el.state==='idle'")
                elif n=='composer':
                    listen('send')
                    page.evaluate("el.inp.value='';el.send()");ck('events.length===0')
                    page.locator('celrift-composer input').fill('Sample prompt')
                    page.locator('celrift-composer input').press('Enter')
                    wait('events.length===1');ck("events[0].text==='Sample prompt'&&!events[0].simulated")
                elif n=='otp':
                    listen('complete')
                    for i,v in enumerate('1234'):
                        page.locator('celrift-otp input').nth(i).fill(v)
                    wait('events.length===1');ck("events[0].code==='1234'")
                    page.evaluate('el.clearAll()');ck("el.inputs.every(x=>!x.value)")
                elif n=='command':
                    listen('execute')
                    page.evaluate("el.inp.value='zz-no-match-zz';el.inp.dispatchEvent(new Event('input'))")
                    ck("el.filtered.length===0&&!el.inp.hasAttribute('aria-activedescendant')")
                    page.evaluate("el.inp.value='';el.inp.dispatchEvent(new Event('input'));el.execute(0)")
                    wait('events.length===1')
                elif n=='dropzone':
                    listen('fileerror');listen('change')
                    page.evaluate("el.setAttribute('accept','.txt');el.selectFile(new File(['x'],'fake.pdf',{type:'application/pdf'}))")
                    ck("events.length===1&&events[0].reason==='accept-mismatch'")
                    page.evaluate("el.selectFile(new File(['x'],'sample.txt',{type:'text/plain'}))")
                    wait('events.length===2');ck("events[1].name==='sample.txt'&&!events[1].simulated")
                assert not errors,(n,motion,errors)
                page.close()
        # All components share the same engine at both widths and motion preferences.
        for width in [390,1440]:
            for motion in ['reduce','no-preference']:
                page=browser.new_page(viewport={'width':width,'height':900},reduced_motion=motion)
                errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
                page.set_content('<main id="fixture">'+''.join(f'<celrift-{n}></celrift-{n}>' for n in NAMES)+'</main>')
                for i,n in enumerate(NAMES):
                    page.add_script_tag(content=(ROOT/n/f'{n}.js').read_text())
                    if i==0:
                        page.evaluate('window.initialEngine=window.CelRiftFX')
                page.wait_for_function("(names)=>names.every(n=>customElements.get('celrift-'+n)&&document.querySelector('celrift-'+n).ready)",arg=NAMES,timeout=8000)
                assert page.evaluate('window.CelRiftFX===window.initialEngine'), (width,motion,'shared engine replaced')
                assert page.evaluate("(names)=>names.every(n=>!!document.querySelector('celrift-'+n).shadowRoot)",NAMES)
                print('PASS all 30 components initialized with shared engine',width,motion,flush=True)

                # Re-evaluating a standalone script must not redefine the custom element or engine.
                first=NAMES[0]
                page.evaluate("(n)=>window.initialConstructor=customElements.get('celrift-'+n)",first)
                page.add_script_tag(content=(ROOT/first/f'{first}.js').read_text())
                assert page.evaluate("(n)=>window.CelRiftFX===window.initialEngine&&customElements.get('celrift-'+n)===window.initialConstructor",first)
                print('PASS duplicate standalone load preserves engine and constructor',width,motion,flush=True)

                # A second instance must have its own shadow DOM; reconnect keeps existing instances.
                page.evaluate("""(names)=>{
                    window.originals=names.map(n=>document.querySelector('celrift-'+n));
                    window.clones=names.map(n=>document.createElement('celrift-'+n));
                    const fixture=document.querySelector('#fixture');
                    fixture.append(...clones);
                }""",NAMES)
                page.wait_for_function('clones.every(el=>el.ready&&el.isConnected)',timeout=8000)
                assert page.evaluate('clones.every((el,i)=>el.shadowRoot&&el.shadowRoot!==originals[i].shadowRoot)')
                page.evaluate('originals.forEach(el=>el.remove())')
                assert page.evaluate('originals.every(el=>!el.isConnected)&&clones.every(el=>el.isConnected)')
                page.evaluate("document.querySelector('#fixture').append(...originals)")
                page.wait_for_function('originals.every(el=>el.ready&&el.isConnected)',timeout=8000)
                # Allow actual browser animation frames to run following the reconnect.
                page.evaluate('new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))')
                assert not errors,(width,motion,errors)
                print('PASS 30 independent second instances and detach/reconnect without page exceptions',width,motion,flush=True)
                page.close()
    finally:
        browser.close()
