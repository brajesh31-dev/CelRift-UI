"""Classic Phase F choreography: actual user actions, core effects, spring settling and reduced motion."""
import json
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT=Path(__file__).resolve().parents[1]
PROFILES=json.loads((ROOT/'tools/classic-motion-profiles.json').read_text())
assert len(PROFILES)==30

def action(page,el,name,profile):
    if name=='breadcrumb':
        el.get_by_role('link',name='Library').click()
    elif name=='pagination':
        el.get_by_role('button',name='Next page').click()
    elif name=='alert':
        el.get_by_role('button',name='Dismiss alert').click()
    elif name in ('navigation-menu','dock','bottom-navigation'):
        el.get_by_role('button',name='Library').click()
    elif name=='sidebar':
        el.get_by_role('button',name='Toggle sidebar').click()
    elif name=='data-table':
        el.get_by_role('button',name='Project ↕').click()
    elif name=='stat-counter':
        el.evaluate('e=>e.value=75')
    elif name=='drawer':
        el.get_by_role('button',name='Open drawer').click()
    elif name=='hover-card':
        el.locator('summary').click()
    elif name=='context-menu':
        el.get_by_role('button',name='Actions ▾').click()
    elif name in ('date-picker','color-picker','combobox','textarea'):
        value={'date-picker':'2026-02-02','color-picker':'#234567','combobox':'Atlas','textarea':'Classic motion'}[name]
        el.locator('input,textarea').fill(value)
        el.locator('input,textarea').press('Tab')
    elif name=='range-slider':
        el.get_by_label('Minimum').press('ArrowRight')
    elif name=='tag-input':
        el.get_by_label('Add tag').fill('design')
        el.get_by_label('Add tag').press('Enter')
    elif name=='animated-text':
        el.get_by_role('button',name='Replay').click()
    elif name=='morphing-card':
        el.get_by_role('button',name='Expand').click()
    elif name=='particle-field':
        el.get_by_role('button',name='Play particles').click()
    elif name=='magnetic-button':
        el.get_by_role('button',name='Launch').press('Enter')
    elif name=='animated-carousel':
        el.get_by_role('button',name='Next slide').click()
    elif profile['trigger']=='enter':
        el.evaluate("e=>e.dispatchEvent(new PointerEvent('pointerenter',{pointerType:'mouse'}))")
    else:
        raise AssertionError('No action for '+name)

with sync_playwright() as p:
    browser=p.chromium.launch()
    for name,profile in PROFILES.items():
        for motion in ('no-preference','reduce'):
            page=browser.new_page(viewport={'width':960,'height':800},reduced_motion=motion)
            errors=[]
            page.on('pageerror',lambda e:errors.append(str(e)))
            page.goto((ROOT/name/'index.html').as_uri())
            page.wait_for_function("n=>document.querySelector('celrift-'+n)?.ready",arg=name)
            el=page.locator('celrift-'+name)
            state=el.evaluate("""(e,word)=>{
                const fx=window.CelRiftFX;fx.paused=true;
                return {word:!!fx.words[word],spring:!!e.classicSpring,calm:fx.calm,baseline:fx.diagnostics().callbackErrors};
            }""",profile['word'])
            assert state['word'] and state['spring'] and state['calm']==(motion=='reduce'),(name,motion,state)
            action(page,el,name,profile)
            # Native details toggle is queued as a task; wait for its event without advancing FX time.
            if name=='hover-card':
                page.wait_for_function("()=>document.querySelector('celrift-hover-card').open")
                page.evaluate("()=>new Promise(r=>setTimeout(r,20))")
            result=el.evaluate("""e=>{
                const fx=window.CelRiftFX;
                const active=!!e.classicActive;
                for(let i=0;i<7;i++)fx.advance(.016);
                return {active,effects:fx.diagnostics().activeEffects,landed:!!e.classicActive?.landed,transform:e.classicActive?.el.style.transform||'',errors:fx.diagnostics().callbackErrors};
            }""")
            if motion=='reduce':
                assert not result['active'] and result['effects']==0,(name,motion,result)
            else:
                assert result['active'] and result['effects']>0,(name,motion,result)
                if name!='alert':
                    assert result['landed'] and result['transform'],(name,motion,result)
            final=el.evaluate("""e=>{
                const fx=window.CelRiftFX;
                for(let i=0;i<90;i++)fx.advance(.016);
                const settled=!e.classicActive&&!e.root.querySelector('[data-celrift-impact]');
                const parent=e.parentNode;e.remove();parent.append(e);
                return {settled,active:!!e.classicActive,errors:fx.diagnostics().callbackErrors};
            }""")
            assert final['settled'] and not final['active'] and final['errors']==state['baseline'] and not errors,(name,motion,result,final,errors)
            print('PASS classic choreography '+name+' '+motion,flush=True)
            page.close()
    browser.close()
print('PASS 30 classic choreography profiles in normal and reduced motion',flush=True)
