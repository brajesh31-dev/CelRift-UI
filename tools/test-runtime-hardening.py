"""Security and keyboard regression fixtures for literal user data.

All inputs are fictional inert marker strings. No external sites, real files,
credentials, or active exploit payloads are used.
"""
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
MARKER='<span data-celrift-literal="sample">A & B</span>'
with sync_playwright() as p:
    browser=p.chromium.launch()
    for motion in ('reduce','no-preference'):
        page=browser.new_page(reduced_motion=motion,viewport={'width':960,'height':800},service_workers='block')
        errors=[];external=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        def route(r):
            if r.request.url.startswith(('http://','https://')):
                external.append(r.request.url);r.abort()
            else:r.continue_()
        page.route('**/*',route)
        def load(n):
            page.goto('about:blank')
            page.set_content(f'<button id="before">Before</button><celrift-{n}></celrift-{n}><button id="after">After</button>')
            page.add_script_tag(content=(ROOT/n/f'{n}.js').read_text(encoding='utf-8'))
            page.wait_for_function("n=>document.querySelector('celrift-'+n)?.ready",arg=n)
            page.evaluate("([n,v])=>{window.el=document.querySelector('celrift-'+n);window.marker=v;window.events=[];}",[n,MARKER])
            return page.locator('celrift-'+n)
        def ck(expr,label):
            assert page.evaluate(expr),(motion,label)
            print('PASS hardening '+motion+' '+label,flush=True)
        def literal(label):
            ck("!el.shadowRoot.querySelector('[data-celrift-literal]')&&!document.querySelector('[data-celrift-literal]')",label+' remains literal')

        load('tag-input')
        page.evaluate("el.tags=[marker]")
        ck("el.shadowRoot.querySelector('li span').textContent===marker.slice(0,50)",'tag literal text')
        literal('tag input')
        load('data-table')
        page.evaluate("el.rows=[[marker,'Ready']]")
        ck("el.shadowRoot.querySelector('td').textContent===marker",'table literal text')
        literal('table data')
        load('animated-carousel')
        page.evaluate("el.items=[marker]")
        ck("el.shadowRoot.querySelector('.slide').textContent===marker",'carousel literal text')
        literal('carousel data')
        load('avatar')
        page.evaluate("el.setAttribute('name',marker)")
        ck("el.shadowRoot.querySelector('[role=img]').getAttribute('aria-label')===marker",'avatar label literal')
        literal('avatar name')
        for n in ('input','combobox','textarea'):
            field=load(n).locator('input,textarea')
            page.evaluate("el.value=marker;el.setAttribute('label',marker)")
            ck("el.value===marker",'field value '+n)
            literal(n)
            if n!='input':
                field.fill('abcd')
                field.press('Home')
                field.press('ArrowRight')
                field.press('X')
                ck("el.value==='aXbcd'&&el.shadowRoot.querySelector('input,textarea').selectionStart===2",'caret editing '+n)
                page.evaluate("el.disabled=true")
                assert field.is_disabled(),(motion,n,'disabled')
        load('notify-stack')
        page.evaluate("el.incoming(marker)")
        page.wait_for_function("el.shadowRoot.querySelector('.toast')?.textContent.includes(marker)")
        literal('notification label')
        load('dropzone')
        page.evaluate("el.selectFile(new File(['fictional'],marker,{type:'text/plain'}))")
        ck("el.selectedFile?.name===marker&&el.shadowRoot.textContent.includes(marker)",'file name literal')
        literal('file name')

        hover=load('hover-card')
        ck("el.focusControl({preventScroll:true})&&el.shadowRoot.activeElement===el.shadowRoot.querySelector('summary')",'hover summary focus API')
        hover.locator('summary').press('Enter')
        ck("el.open",'hover keyboard disclosure')
        hover.locator('summary').press('Space')
        ck("!el.open",'hover keyboard collapse')
        page.evaluate("el.hidden=true")
        ck("el.focusControl()===false",'hidden summary cannot receive focus')

        slider=load('range-slider')
        page.evaluate("el.low=20.6;el.high=79.4")
        ck("el.low===21&&el.high===79&&Number(el.shadowRoot.querySelector('.low').value)===el.low&&Number(el.shadowRoot.querySelector('.high').value)===el.high",'range integer DOM/API agreement')
        page.evaluate("el.low=35;el.high=70")
        slider.get_by_label('Minimum').press('ArrowRight')
        ck("el.low===36",'range keyboard increment')

        drawer=load('drawer')
        drawer.get_by_role('button',name='Open drawer').press('Enter')
        ck("el.open&&el.shadowRoot.querySelector('dialog').matches(':modal')",'drawer native modal')
        page.keyboard.press('Escape')
        page.wait_for_function("!el.open&&el.shadowRoot.activeElement===el.shadowRoot.querySelector('button')")
        ck("!el.open",'drawer Escape focus recovery')
        assert not errors and not external,(motion,errors,external)
        page.close()
    browser.close()
print('PASS literal data and keyboard hardening in both motion modes',flush=True)
