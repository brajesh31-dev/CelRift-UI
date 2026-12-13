"""Automated component acceptance: all 60 standalone components and failure cases."""
import json
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT=Path(__file__).resolve().parents[1]
NAMES=[item['name'] for item in json.loads((ROOT/'registry.json').read_text())['items']]

def fixture(browser,name,no_canvas=False,motion='reduce'):
    page=browser.new_page(viewport={'width':390,'height':844},reduced_motion=motion)
    errors=[]
    page.on('pageerror',lambda error:errors.append(str(error)))
    page.set_content(f'<form id="fixture"><celrift-{name} name="sample"></celrift-{name}></form>')
    if no_canvas:
        page.evaluate("HTMLCanvasElement.prototype.getContext=()=>null")
    page.add_script_tag(content=(ROOT/name/(name+'.js')).read_text())
    page.wait_for_function("name=>document.querySelector('celrift-'+name)?.ready",arg=name)
    return page,errors

with sync_playwright() as p:
    browser=p.chromium.launch()
    for name in NAMES:
        page,errors=fixture(browser,name)
        state=page.evaluate("""([name,expected])=>{
          const el=document.querySelector('celrift-'+name),fx=window.CelRiftFX;
          fx.paused=true;
          const root=el.shadowRoot, first=root.querySelector('[part~="surface"]');
          const baseline=fx.diagnostics().frameCallbacks;
          const focused=el.focusControl({preventScroll:true});
          const focusOK=typeof focused==='boolean' && (!focused || !!root.activeElement);
          el.hidden=true;
          const hidden=getComputedStyle(el).display==='none' && el.focusControl()===false;
          el.hidden=false;
          const parent=el.parentNode;
          for(let i=0;i<5;i++){
            el.remove();
            if(el.focusControl()!==false || fx.diagnostics().frameCallbacks!==0) return {ok:false,cycle:i,stage:'detach'};
            parent.append(el);
            if(fx.diagnostics().frameCallbacks!==baseline || el.shadowRoot!==root || root.querySelector('[part~="surface"]')!==first) return {ok:false,cycle:i,stage:'attach'};
          }
          return {ok:!!first && focusOK && hidden && baseline===expected,focusOK,hidden,baseline};
        }""",[name,0 if name in NAMES[30:] else 1])
        assert state['ok'] and not errors,(name,state,errors)
        print('PASS '+name+' surface, focus, hidden state and five reconnect cycles',flush=True)
        page.close()

    page,errors=fixture(browser,'input',True,'no-preference')
    page.locator('celrift-input input').fill('fallback')
    assert page.evaluate("new FormData(document.querySelector('form')).get('sample')")=='fallback'
    assert not errors,errors
    page.close()
    page,errors=fixture(browser,'toggle',True,'no-preference')
    assert page.locator('celrift-toggle button').get_attribute('data-fallback') is not None
    page.locator('celrift-toggle button').click()
    assert page.locator('celrift-toggle button').get_attribute('aria-checked')=='true'
    assert page.evaluate("new FormData(document.querySelector('form')).get('sample')")=='on'
    assert not errors,errors
    page.close()
    page,errors=fixture(browser,'copy')
    result=page.evaluate("""async()=>{
      const el=document.querySelector('celrift-copy'),parent=el.parentNode;
      let finish, events=0;
      Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:()=>new Promise(r=>finish=r)}});
      el.addEventListener('copy',()=>events++);
      const pending=el.copy();el.remove();parent.append(el);finish();
      return {result:await pending,events,status:el.shadowRoot.querySelector('[role=status]').textContent};
    }""")
    assert result=={'result':True,'events':0,'status':''} and not errors,(result,errors)
    page.close()
    page,errors=fixture(browser,'hold-button')
    result=page.evaluate("""()=>{
      const el=document.querySelector('celrift-hold-button'),parent=el.parentNode,fx=window.CelRiftFX;
      let events=0;el.addEventListener('confirm',()=>events++);
      el.simulateCharge();fx.advance(.02);el.remove();parent.append(el);fx.advance(3);
      return {events,holding:el.holding,done:el.done};
    }""")
    assert result=={'events':0,'holding':False,'done':False} and not errors,(result,errors)
    page.close()
    page,errors=fixture(browser,'dropzone',False,'no-preference')
    demo=page.locator('celrift-dropzone .demo-pill')
    box=demo.bounding_box()
    page.mouse.move(box['x']+box['width']/2,box['y']+box['height']/2)
    page.mouse.down()
    assert page.locator('celrift-dropzone .ghost').count()==1
    page.evaluate("()=>{const el=document.querySelector('celrift-dropzone'),parent=el.parentNode;el.remove();parent.append(el)}")
    page.mouse.up()
    assert page.locator('celrift-dropzone .ghost').count()==0 and not errors,errors
    page.close()
    browser.close()
print('PASS all 60 component enhancement gates and five targeted regressions',flush=True)
