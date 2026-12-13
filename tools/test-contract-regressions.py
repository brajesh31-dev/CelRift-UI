"""Cross-engine integration, lifecycle and edge-case regressions.

Exercise the actual standalone and shared runtime sources, not mocked custom
elements. Isolated browser contexts never access external services.
"""
import json
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT=Path(__file__).resolve().parents[1]
CONTRACT=json.loads((ROOT/'docs/api-contract.json').read_text())
NAMES=[c['name'] for c in CONTRACT['components']]
assert len(NAMES)==len(set(NAMES))==60
SOURCES={n:(ROOT/n/(n+'.js')).read_text(encoding='utf-8') for n in NAMES}
BROWSER=os.environ.get('BROWSER','chromium')
assert BROWSER in ('chromium','firefox','webkit')

def context_for(browser,motion):
    ctx=browser.new_context(viewport={'width':1280,'height':900},reduced_motion=motion,service_workers='block')
    errors=[];external=[]
    def route(r):
        if r.request.url.startswith(('http://','https://')):
            external.append(r.request.url);r.abort()
        else:r.continue_()
    ctx.route('**/*',route)
    page=ctx.new_page()
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.set_content('<main id="fixture"></main>')
    return ctx,page,errors,external

def script(page,source):
    page.add_script_tag(content=source)

def wait_ready(page,name):
    page.wait_for_function("n=>[...document.querySelectorAll('celrift-'+n)].length===2 && [...document.querySelectorAll('celrift-'+n)].every(e=>e.ready)",arg=name,timeout=10000)

def mount(page,name):
    page.evaluate("""n=>{
        const host=document.querySelector('#fixture');
        host.replaceChildren(document.createElement('celrift-'+n),document.createElement('celrift-'+n));
    }""",name)
    wait_ready(page,name)

def lifecycle(page,name,motion,delivery):
    data=page.evaluate("""([n,expected])=>{
        const [a,b]=document.querySelectorAll('celrift-'+n),fx=window.CelRiftFX;
        const root=a.shadowRoot,other=b.shadowRoot,ctor=customElements.get('celrift-'+n);
        const initial=fx.diagnostics();
        fx.paused=true;
        const failures=[];
        if(a===b||root===other||a.constructor!==ctor||b.constructor!==ctor)failures.push('instance identity');
        if(!root.querySelector('[part~="surface"]')||!other.querySelector('[part~="surface"]'))failures.push('surface');
        if(initial.frameCallbacks!==2*expected)failures.push('initial callback count '+initial.frameCallbacks);
        if(typeof a.focusControl({preventScroll:true})!=='boolean')failures.push('focus contract');
        a.hidden=true;
        if(getComputedStyle(a).display!=='none'||a.focusControl()!==false||b.hidden)failures.push('independent hidden state');
        a.hidden=false;
        const parent=a.parentNode;
        for(let i=0;i<3;i++){
          a.remove();
          if(fx.diagnostics().frameCallbacks!==expected||a.focusControl()!==false)failures.push('detach '+i);
          parent.prepend(a);
          if(fx.diagnostics().frameCallbacks!==2*expected||a.shadowRoot!==root||b.shadowRoot!==other)failures.push('reconnect '+i);
        }
        // Tick the real engine in a deterministic fixed-step sequence.
        for(let i=0;i<12;i++)fx.advance(.016);
        if(fx.diagnostics().callbackErrors!==initial.callbackErrors)failures.push('engine callback failure');
        parent.replaceChildren();
        for(let i=0;i<65;i++)fx.advance(.016);
        const final=fx.diagnostics();
        if(final.frameCallbacks!==0)failures.push('detached callback count '+final.frameCallbacks);
        if(final.callbackErrors!==initial.callbackErrors)failures.push('detached engine callback failure');
        return {failures,calm:fx.calm,version:fx.version,errors:final.callbackErrors};
    }""",[name,0 if name in NAMES[30:] else 1])
    assert data['version']==2 and data['calm']==(motion=='reduce') and not data['failures'] and data['errors']==0,(BROWSER,motion,delivery,name,data)
    print('PASS lifecycle '+BROWSER+' '+motion+' '+delivery+' '+name,flush=True)

def test_delivery(browser,motion,delivery):
    ctx,page,errors,external=context_for(browser,motion)
    try:
        if delivery=='shared':
            script(page,(ROOT/'core.js').read_text())
            for i in range(1,7):
                script(page,(ROOT/'site'/f'components-{i}.js').read_text())
        ordered=NAMES if motion=='reduce' else list(reversed(NAMES))
        for n in ordered:
            if delivery=='standalone':
                script(page,SOURCES[n])
            page.evaluate("""n=>{
                window.savedEngine=window.CelRiftFX;
                window.savedCtor=customElements.get('celrift-'+n);
            }""",n)
            # Loading a standalone script twice (or after the shared entry) must
            # retain the same global engine and constructor, not register twice.
            script(page,SOURCES[n])
            assert page.evaluate("n=>window.savedEngine===window.CelRiftFX && window.savedCtor===customElements.get('celrift-'+n)",n),(delivery,n)
            mount(page,n)
            lifecycle(page,n,motion,delivery)
            assert not errors and not external,(BROWSER,motion,delivery,n,errors,external)
        assert page.evaluate("names=>names.every(n=>!!customElements.get('celrift-'+n))",NAMES)
    finally:
        ctx.close()

def test_edges(browser,motion):
    ctx,page,errors,external=context_for(browser,motion)
    try:
        script(page,(ROOT/'core.js').read_text())
        for i in range(1,7):
            script(page,(ROOT/'site'/f'components-{i}.js').read_text())
        page.evaluate("window.CelRiftFX.paused=true")
        def pair(n):
            mount(page,n)
            page.evaluate("""n=>{
                const [a,b]=document.querySelectorAll('celrift-'+n);
                window.a=a;window.b=b;window.events=[];window.otherEvents=[];
                for(const kind of ['change','input','sort','toggle','activate','action','dismiss']){
                    a.addEventListener(kind,e=>events.push({type:e.type,detail:e.detail??null,custom:e instanceof CustomEvent,bubbles:e.bubbles,composed:e.composed}));
                    b.addEventListener(kind,e=>otherEvents.push(e.type));
                }
            }""",n)
            return page.locator('celrift-'+n).first
        def check(expression,label):
            assert page.evaluate(expression),(BROWSER,motion,label,page.evaluate("({events,otherEvents})"))
            print('PASS edge '+BROWSER+' '+motion+' '+label,flush=True)
        def event(kind,detail,label):
            data=page.evaluate("events.filter(e=>e.type==="+json.dumps(kind)+"&&e.custom)")
            assert len(data)==1 and data[0]['detail']==detail and data[0]['bubbles'] and data[0]['composed'],(BROWSER,motion,label,data)
            check("otherEvents.length===0",label+' instance isolation')
        def reset():
            page.evaluate("events.length=0;otherEvents.length=0")

        el=pair('pagination')
        page.evaluate("a.setAttribute('total','5');a.page=Infinity;b.setAttribute('total','8');b.page=4")
        check("a.page===5&&b.page===4&&a.shadowRoot.querySelector('[data-step=\"1\"]').disabled",'pagination upper bound')
        page.evaluate("a.page=-30")
        check("a.page===1&&a.shadowRoot.querySelector('[data-step=\"-1\"]').disabled",'pagination lower bound')
        reset();el.get_by_role('button',name='Next page').press('Enter')
        event('change',{'page':2},'pagination keyboard payload')
        check("a.page===2&&b.page===4",'pagination state isolation')

        el=pair('tag-input')
        page.evaluate("a.tags=[' design ','design','',42,'motion'];b.tags=['other']")
        check("JSON.stringify(a.tags)===JSON.stringify(['design','motion'])",'tag normalization and deduplication')
        reset();el.get_by_label('Add tag').fill('design');el.get_by_label('Add tag').press('Enter')
        check("events.filter(e=>e.type==='change'&&e.custom).length===0",'duplicate tag emits no change')
        el.get_by_label('Add tag').fill('classic');el.get_by_label('Add tag').press('Enter')
        event('change',{'tags':['design','motion','classic']},'tag addition payload')
        page.evaluate("events.find(e=>e.type==='change'&&e.custom).detail.tags.push('mutation')")
        check("!a.tags.includes('mutation')&&b.tags[0]==='other'",'tag event snapshot isolation')
        reset();el.get_by_role('button',name='Remove motion').click()
        event('change',{'tags':['design','classic']},'tag removal payload')
        page.evaluate("a.setAttribute('tags','{broken')")
        check("a.tags.length===0",'malformed tag JSON fallback')

        el=pair('animated-carousel')
        page.evaluate("a.items=['One','Two'];a.index=900;b.items=['Other']")
        check("a.index===1&&b.index===0&&b.shadowRoot.querySelector('button').disabled",'carousel bounds and one-slide disabled state')
        reset();el.get_by_role('button',name='Next slide').press('Enter')
        event('change',{'index':0,'value':'One'},'carousel wrap payload')
        page.evaluate("a.setAttribute('items','invalid JSON');a.index=NaN")
        check("a.items.length===3&&a.index===0",'carousel malformed JSON and nonfinite index')

        el=pair('range-slider')
        page.evaluate("a.low=-5;a.high=150;b.low=25;b.high=70")
        check("a.low===0&&a.high===100&&b.low===25&&b.high===70",'range bounds')
        page.evaluate("a.low=85;a.high=30")
        check("a.low===85&&a.high===85",'range ordered bounds')
        page.evaluate("a.low=35;a.high=70;a.setAttribute('disabled','')")
        assert el.get_by_label('Minimum').is_disabled(),(BROWSER,motion,'range disabled')
        page.evaluate("a.removeAttribute('disabled')")
        reset();el.get_by_label('Minimum').press('ArrowRight')
        event('input',{'low':36,'high':70},'range input payload')
        event('change',{'low':36,'high':70},'range change payload')
        check("b.low===25&&b.high===70",'range state isolation')

        el=pair('data-table')
        page.evaluate("a.rows=[['Zulu','Ready'],['Alpha','Draft'],['malformed']];b.rows=[['Other','Ready']]")
        check("a.rows.length===2&&b.rows.length===1",'table row shape filter')
        reset();el.get_by_role('button',name='Project ↕').press('Enter')
        event('sort',{'direction':'ascending'},'table sort payload')
        check("a.shadowRoot.querySelector('tbody td').textContent==='Alpha'&&a.shadowRoot.querySelector('th').getAttribute('aria-sort')==='ascending'&&b.shadowRoot.querySelector('tbody td').textContent==='Other'",'table sort rendering and isolation')

        el=pair('magnetic-button')
        page.evaluate("a.disabled=true")
        assert el.get_by_role('button').is_disabled(),(BROWSER,motion,'magnetic disabled')
        page.evaluate("a.shadowRoot.querySelector('button').click()")
        check("events.length===0",'disabled magnetic button emits no activation')
        page.evaluate("a.disabled=false")
        reset();el.get_by_role('button').press('Enter')
        event('activate',{},'magnetic activation payload')

        el=pair('alert')
        reset();el.get_by_role('button',name='Dismiss alert').press('Enter')
        event('dismiss',{},'alert dismissal payload')
        check("a.hidden&&!b.hidden",'alert hidden state isolation')
        page.evaluate("a.show()")
        check("!a.hidden",'alert show recovery')

        el=pair('particle-field')
        reset();el.get_by_role('button',name='Play particles').press('Enter')
        event('toggle',{'playing':True},'particle play payload')
        page.evaluate("const parent=a.parentNode;a.remove();parent.prepend(a)")
        check("!a.playing&&!b.playing&&a.shadowRoot.querySelectorAll('.field i').length===16",'particle reconnect stops and does not duplicate particles')

        page.evaluate("document.querySelector('#fixture').replaceChildren();for(let i=0;i<65;i++)CelRiftFX.advance(.016)")
        check("CelRiftFX.diagnostics().frameCallbacks===0&&CelRiftFX.diagnostics().callbackErrors===0",'edge suite teardown')
        assert not errors and not external,(BROWSER,motion,errors,external)
    finally:
        ctx.close()

def test_navigation_choices(browser,motion):
    ctx,page,errors,external=context_for(browser,motion)
    try:
        for n in ('navigation-menu','dock','bottom-navigation'):
            script(page,SOURCES[n])
            mount(page,n)
            result=page.evaluate("""n=>{
                const [a,b]=document.querySelectorAll('celrift-'+n);
                const marker='<span data-celrift-literal="navigation">Literal & text</span>';
                const events=[];
                a.addEventListener('change',e=>events.push(e.detail.value));
                const input=[{value:'alpha',label:marker},{value:'beta',label:'Beta'},
                    {value:'alpha',label:'Duplicate'},null,{value:'',label:'Invalid'}];
                a.items=input;
                const normalized=a.items.length===2 && a.value==='alpha';
                const rendered=a.shadowRoot.querySelector('button').textContent===marker &&
                    !a.shadowRoot.querySelector('[data-celrift-literal]');
                input[0].label='Changed outside';
                const isolated=a.items[0].label===marker&&b.value==='home'&&b.items.length===3;
                a.shadowRoot.querySelector('[data-value="beta"]').click();
                const selected=a.value==='beta'&&events.length===1&&events[0]==='beta'&&
                    a.shadowRoot.querySelector('[data-value="beta"]').getAttribute('aria-pressed')==='true';
                a.setAttribute('items','{malformed');
                const fallback=a.value==='home'&&a.items.length===3&&events.length===1;
                document.querySelector('#fixture').replaceChildren();
                return {normalized,rendered,isolated,selected,fallback};
            }""",n)
            assert all(result.values()),(BROWSER,motion,n,result)
            print('PASS navigation choices and literal labels '+BROWSER+' '+motion+' '+n,flush=True)
        assert not errors and not external,(BROWSER,motion,errors,external)
    finally:
        ctx.close()

def test_expanded_forms(browser,motion):
    ctx,page,errors,external=context_for(browser,motion)
    try:
        for n in ('date-picker','color-picker','combobox','textarea'):
            script(page,SOURCES[n])
        result=page.evaluate("""()=>{
            const fixture=document.querySelector('#fixture');
            fixture.innerHTML='<form id="expanded"><fieldset><celrift-date-picker name="date" value="2026-01-02"></celrift-date-picker><celrift-color-picker name="color" value="#123456"></celrift-color-picker><celrift-combobox name="project" value="Atlas"></celrift-combobox></fieldset></form><celrift-textarea name="message" form="expanded" value="Initial"></celrift-textarea>';
            const form=fixture.querySelector('form'), fieldset=form.querySelector('fieldset');
            const controls=[...fixture.querySelectorAll('celrift-date-picker,celrift-color-picker,celrift-combobox,celrift-textarea')];
            const values=()=>Object.fromEntries(new FormData(form));
            const initial=values();
            let events=0;
            controls.forEach(e=>{e.addEventListener('input',()=>events++);e.addEventListener('change',()=>events++);});
            controls.forEach((e,i)=>e.value=['2026-02-03','#abcdef','Bloom','Updated'][i]);
            const updated=values();
            fieldset.disabled=true;
            const disabled=values(), nativeDisabled=controls.slice(0,3).every(e=>e.shadowRoot.querySelector('input').disabled);
            controls[3].disabled=true;
            const allDisabled=values();
            fieldset.disabled=false;controls[3].disabled=false;
            form.reset();
            const reset=values(), resetEvents=events;
            controls[2].formStateRestoreCallback('Restored');
            const restored=values();
            const input=controls[2].shadowRoot.querySelector('input');
            input.value='User edited';input.dispatchEvent(new Event('input',{bubbles:true,composed:true}));
            const edited=values();
            fixture.replaceChildren();
            return {initial,updated,disabled,nativeDisabled,allDisabled,reset,resetEvents,restored,edited,events};
        }""")
        assert result['initial']=={'date':'2026-01-02','color':'#123456','project':'Atlas','message':'Initial'},(BROWSER,motion,result)
        assert result['updated']=={'date':'2026-02-03','color':'#abcdef','project':'Bloom','message':'Updated'},(BROWSER,motion,result)
        assert result['disabled']=={'message':'Updated'} and result['nativeDisabled'] and result['allDisabled']=={},(BROWSER,motion,result)
        assert result['reset']==result['initial'] and result['resetEvents']==0,(BROWSER,motion,result)
        assert result['restored']['project']=='Restored' and result['edited']['project']=='User edited' and result['events']==1,(BROWSER,motion,result)
        assert not errors and not external,(BROWSER,motion,errors,external)
        print('PASS expanded form integration '+BROWSER+' '+motion,flush=True)
    finally:
        ctx.close()

def test_classic_delayed_effect_cleanup(browser):
    """Original choreography must preserve state but cancel stale delayed work."""
    for n in ('checkbox','radio','slider','rating','tabs','tooltip'):
        ctx,page,errors,external=context_for(browser,'no-preference')
        try:
            script(page,SOURCES[n])
            result=page.evaluate("""n=>{
                const fixture=document.querySelector('#fixture'),fx=window.CelRiftFX;
                fx.paused=true;
                const el=document.createElement('celrift-'+n);fixture.append(el);
                switch(n){
                  case 'checkbox': el.$('input').click(); break;
                  case 'radio': el.$$('input')[1].click(); break;
                  case 'slider':
                    el.r.value='90';el.r.dispatchEvent(new Event('input',{bubbles:true}));
                    el.peak=2;
                    el.r.dispatchEvent(new Event('change',{bubbles:true}));break;
                  case 'rating': el.btns[4].click();fx.advance(.25);break;
                  case 'tabs':
                    el.tabs[1].click();for(let i=0;i<60&&!fx.diagnostics().pendingTimers;i++)fx.advance(.016);break;
                  case 'tooltip': el.show();break;
                }
                const pending=fx.diagnostics().pendingTimers;
                const value=n==='checkbox'?el.checked:n==='tabs'?el.selected:n==='tooltip'?false:el.value;
                el.remove();
                const detached=fx.diagnostics();
                fixture.append(el);
                const reconnected=fx.diagnostics();
                const preserved=value===(n==='checkbox'?el.checked:n==='tabs'?el.selected:n==='tooltip'?el.open:el.value);
                for(let i=0;i<120;i++)fx.advance(.016);
                const settled=fx.diagnostics();
                el.remove();
                return {pending,detached,reconnected,preserved,settled};
            }""",n)
            assert result['pending']>0,(BROWSER,n,'expected delayed choreography',result)
            assert result['detached']['pendingTimers']==0 and result['reconnected']['pendingTimers']==0,(BROWSER,n,result)
            assert result['preserved'] and result['settled']['pendingTimers']==0 and result['settled']['callbackErrors']==0,(BROWSER,n,result)
            assert not errors and not external,(BROWSER,n,errors,external)
            print('PASS classic delayed effect cleanup '+BROWSER+' '+n,flush=True)
        finally:
            ctx.close()

def test_interrupted_classic_choreography(browser):
    """Exercise real interactions, then detach before delayed choreography completes."""
    names=('agent-status','dropzone','command','select','pull-refresh','swipe-deck',
           'stepper','copy','accordion','segmented','composer','otp','dialog',
           'hold-button','star-rating','notify-stack','popover','sortable','dial')
    for n in names:
        ctx,page,errors,external=context_for(browser,'no-preference')
        try:
            script(page,SOURCES[n])
            result=page.evaluate("""async n=>{
                const fixture=document.querySelector('#fixture'),fx=window.CelRiftFX;
                fx.paused=true;
                const el=document.createElement('celrift-'+n);fixture.append(el);
                let eventCount=0;
                for(const name of ['change','toggle','open','close','send','complete','confirm','reorder','swipe','refresh','execute','statechange','clear','copy'])el.addEventListener(name,()=>eventCount++);
                switch(n){
                  case 'agent-status': el.runTurn();fx.advance(.016);break;
                  case 'dropzone': el.dropFile('sample.pdf');break;
                  case 'command': el.execute(0);break;
                  case 'select': el.openMenu();break;
                  case 'pull-refresh': el.simulatePull();break;
                  case 'swipe-deck': el.flick(1);break;
                  case 'stepper': el.step(1);break;
                  case 'copy':
                    Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async()=>{}}});
                    await el.copy();break;
                  case 'accordion': el.open();break;
                  case 'segmented': el.select(1);break;
                  case 'composer': el.inp.value='Sample prompt';el.send();break;
                  case 'otp': el.runDigits('1234');fx.advance(.016);break;
                  case 'dialog': el.open();break;
                  case 'hold-button': el.simulateCharge();break;
                  case 'star-rating': el.rate(4);break;
                  case 'notify-stack':
                    if(!el.items.length)el.incoming('Sample');
                    el.clearAll();for(let i=0;i<40&&!fx.diagnostics().pendingTimers;i++)fx.advance(.016);break;
                  case 'popover': el.open();break;
                  case 'sortable': el.simulateSwap(0,1);break;
                  case 'dial': el.simulateOverdrive();fx.advance(.025);break;
                }
                const pending=fx.diagnostics().pendingTimers;
                const state=()=>{
                  switch(n){
                    case 'agent-status': return el.state;
                    case 'dropzone': return el.file;
                    case 'swipe-deck': return el.idx;
                    case 'stepper':case 'segmented':case 'star-rating':case 'dial': return el.value;
                    case 'accordion': return el.isOpen;
                    case 'dialog': return el._open;
                    case 'otp': return el.inputs.map(i=>i.value).join('');
                    case 'sortable': return JSON.stringify(el.items);
                    case 'notify-stack':return JSON.stringify(el.items);
                    default:return null;
                  }
                };
                const value=state(),beforeEvents=eventCount;
                el.remove();const detached=fx.diagnostics();
                fixture.append(el);const attached=fx.diagnostics();
                for(let i=0;i<250;i++)fx.advance(.016);
                const final=fx.diagnostics();
                const stable=state()===value;
                const usable=({
                  'select':()=>!el.open&&el.menu.inert,
                  'dropzone':()=>el.zone.classList.contains('done')&&!el.zone.classList.contains('inv'),
                  'command':()=>el.execIdx===-1,
                  'pull-refresh':()=>!el.dragging&&!el.simulating,
                  'copy':()=>!el.pill.classList.contains('copied'),
                  'accordion':()=>el.card.classList.contains('open')&&!el.card.classList.contains('cracking'),
                  'segmented':()=>!el.thumb.classList.contains('vanish'),
                  'composer':()=>!el.launching&&!el.sendBtn.classList.contains('gone'),
                  'dialog':()=>!el.modal.classList.contains('fly')&&!el.modal.classList.contains('smear'),
                  'hold-button':()=>!el.holding&&!el.demoing,
                  'notify-stack':()=>!el.clearing&&!el.addBtn.disabled,
                  'popover':()=>!el._open&&el.pop.inert,
                  'sortable':()=>!el.swapping&&!el.drag
                }[n]||(()=>true))();
                el.remove();
                return {pending,detached:detached.pendingTimers,attached:attached.pendingTimers,
                  final:final.pendingTimers,errors:final.callbackErrors,stable,usable,
                  beforeEvents,afterEvents:eventCount,remainingCallbacks:fx.diagnostics().frameCallbacks};
            }""",n)
            assert result['pending']>0,(BROWSER,n,'expected delayed choreography',result)
            assert result['detached']==result['attached']==result['final']==0,(BROWSER,n,result)
            assert result['stable'] and result['usable'] and result['errors']==result['remainingCallbacks']==0,(BROWSER,n,result)
            assert result['beforeEvents']==result['afterEvents'] and not errors and not external,(BROWSER,n,result,errors,external)
            print('PASS interrupted classic choreography '+BROWSER+' '+n,flush=True)
        finally:
            ctx.close()

def test_remaining_classic_controls(browser,motion):
    """Check the four controls without component-owned delayed timers."""
    for n in ('toggle','input','progress','toast'):
        ctx,page,errors,external=context_for(browser,motion)
        try:
            script(page,SOURCES[n])
            result=page.evaluate("""n=>{
                const fixture=document.querySelector('#fixture'),fx=window.CelRiftFX;
                fx.paused=true;
                const el=document.createElement('celrift-'+n);fixture.append(el);
                let stable=false,events=0;
                if(n==='toggle'){
                    el.flip();const checked=el.checked;
                    el.remove();fixture.append(el);fx.advance(.016);
                    stable=el.checked===checked&&el.seq.length===1&&el.pos===0&&el.b.getAttribute('aria-checked')===String(checked);
                }else if(n==='input'){
                    el.value='Preserved input';el.focusControl();fx.advance(.016);
                    const calmOK=!fx.calm||el.inp.style.transform==='';
                    el.remove();fixture.append(el);fx.advance(.016);
                    stable=calmOK&&el.value==='Preserved input'&&el.inp.style.transform===''&&el.s.v===0;
                }else if(n==='progress'){
                    el.addEventListener('celrift:done',()=>events++);
                    el.set(1,true);fx.advance(0);fx.advance(0);
                    el.remove();fixture.append(el);fx.advance(.016);
                    stable=el.done&&el.box.getAttribute('aria-valuenow')==='100'&&events===1;
                }else if(n==='toast'){
                    el.show('Sample');el.remove();
                    el.show('Detached message');
                    fixture.append(el);fx.advance(.016);
                    stable=!el.open&&el.status.textContent===''&&el.toast.style.transform==='';
                }
                el.remove();for(let i=0;i<180;i++)fx.advance(.016);
                return {stable,diagnostics:fx.diagnostics()};
            }""",n)
            assert result['stable'] and result['diagnostics']['frameCallbacks']==0 and result['diagnostics']['pendingTimers']==0 and result['diagnostics']['callbackErrors']==0,(BROWSER,motion,n,result)
            assert not errors and not external,(BROWSER,motion,n,errors,external)
            print('PASS remaining classic controls '+BROWSER+' '+motion+' '+n,flush=True)
        finally:
            ctx.close()

def test_canvas_unavailable(browser,motion):
    """All sixty shared-engine elements render and tear down without a 2D canvas."""
    ctx,page,errors,external=context_for(browser,motion)
    try:
        page.evaluate("HTMLCanvasElement.prototype.getContext=()=>null")
        script(page,(ROOT/'core.js').read_text())
        for i in range(1,7):
            script(page,(ROOT/'site'/f'components-{i}.js').read_text())
        result=page.evaluate("""names=>{
            const fixture=document.querySelector('#fixture'),fx=window.CelRiftFX;
            fx.paused=true;
            const controls=names.map(n=>document.createElement('celrift-'+n));
            fixture.append(...controls);
            const ready=controls.every(e=>e.ready&&e.shadowRoot.querySelector('[part~="surface"]'));
            const toggle=controls[names.indexOf('toggle')],input=controls[names.indexOf('input')];
            toggle.flip();input.value='Fallback';
            const fallback=toggle.b.hasAttribute('data-fallback')&&toggle.checked&&input.value==='Fallback';
            for(let i=0;i<20;i++)fx.advance(.016);
            fixture.replaceChildren();for(let i=0;i<180;i++)fx.advance(.016);
            return {ready,fallback,count:controls.length,diagnostics:fx.diagnostics()};
        }""",NAMES)
        assert result['ready'] and result['fallback'] and result['count']==60,(BROWSER,motion,result)
        assert result['diagnostics']['frameCallbacks']==0 and result['diagnostics']['pendingTimers']==0 and result['diagnostics']['callbackErrors']==0,(BROWSER,motion,result)
        assert not errors and not external,(BROWSER,motion,errors,external)
        print('PASS all 60 canvas-unavailable controls '+BROWSER+' '+motion,flush=True)
    finally:
        ctx.close()

def audit_lifecycle_observations(browser):
    """Record focused runtime observations; the existing regression assertions remain strict.

    Button teardown and expanded-control idle scheduling are strict gates.
    """
    ctx,page,errors,external=context_for(browser,'no-preference')
    try:
        script(page,(ROOT/'core.js').read_text(encoding='utf-8'))
        script(page,SOURCES['button'])
        script(page,SOURCES['badge'])
        result=page.evaluate("""()=>{
            const fx=window.CelRiftFX, fixture=document.querySelector('#fixture');
            fx.paused=true;
            const button=document.createElement('celrift-button');
            fixture.append(button);
            button.click();
            const before=fx.diagnostics();
            button.remove();
            const detached=fx.diagnostics();
            fx.advance(.21);
            const after=fx.diagnostics();
            for(let i=0;i<180;i++)fx.advance(.016);
            const drained=fx.diagnostics();
            fixture.append(button);
            const neutral=button.shadowRoot.querySelector('.btn').style.transform==='' &&
                !button.shadowRoot.querySelector('.btn').classList.contains('inv');
            button.click();
            button.remove();
            fixture.append(button);
            fx.advance(.21);
            const reconnected=fx.diagnostics();
            button.remove();
            for(let i=0;i<180;i++)fx.advance(.016);
            const badge=document.createElement('celrift-badge');
            fixture.append(badge);
            for(let i=0;i<120;i++)fx.advance(.016);
            const idle=fx.diagnostics();
            badge.pulse();
            const active=fx.diagnostics();
            for(let i=0;i<65;i++)fx.advance(.016);
            const settled=fx.diagnostics();
            badge.remove();
            fx.advance(.016);
            const end=fx.diagnostics();
            return {before,detached,after,drained,neutral,reconnected,idle,active,settled,end,
                delayedWorkAfterDetach:after.pendingTimers>0,
                idleComponentFrameCallbacks:idle.frameCallbacks};
        }""")
        assert result['detached']['pendingTimers']==0 and result['after']['pendingTimers']==0,(BROWSER,result)
        assert result['after']['activeEffects']<=result['detached']['activeEffects'],(BROWSER,result)
        assert result['neutral'] and result['reconnected']['pendingTimers']==0,(BROWSER,result)
        assert result['idle']['frameCallbacks']==0 and result['active']['frameCallbacks']==1 and result['settled']['frameCallbacks']==0,(BROWSER,result)
        assert result['end']['frameCallbacks']==0,(BROWSER,result)
        assert result['end']['callbackErrors']==0 and not errors and not external,(BROWSER,result,errors,external)
        print('LIFECYCLE_AUDIT '+BROWSER+' '+json.dumps(result,sort_keys=True),flush=True)
    finally:
        ctx.close()

with sync_playwright() as p:
    browser=getattr(p,BROWSER).launch()
    try:
        for motion in ('reduce','no-preference'):
            for delivery in ('standalone','shared'):
                test_delivery(browser,motion,delivery)
            test_edges(browser,motion)
            test_expanded_forms(browser,motion)
            test_navigation_choices(browser,motion)
            test_remaining_classic_controls(browser,motion)
            test_canvas_unavailable(browser,motion)
        test_classic_delayed_effect_cleanup(browser)
        test_interrupted_classic_choreography(browser)
        audit_lifecycle_observations(browser)
    finally:
        browser.close()
print('PASS '+BROWSER+' 240 component lifecycle cases plus both-motion boundary and event regressions',flush=True)
