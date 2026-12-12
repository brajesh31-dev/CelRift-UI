"""Phase F integrated component smoke and interaction tests."""
import json
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
NAMES=["breadcrumb","pagination","avatar","badge","card","alert","navigation-menu","sidebar","dock","bottom-navigation","data-table","timeline","stat-counter","drawer","skeleton","spinner","hover-card","context-menu","date-picker","color-picker","combobox","textarea","range-slider","tag-input","animated-text","morphing-card","spotlight","particle-field","magnetic-button","animated-carousel"]
assert len(NAMES)==30 and len(set(NAMES))==30
with sync_playwright() as p:
    browser=p.chromium.launch()
    for name in NAMES:
        page=browser.new_page(reduced_motion='reduce')
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.goto((ROOT/name/'index.html').as_uri())
        page.wait_for_function("n=>document.querySelector('celrift-'+n)?.ready",arg=name)
        el=page.locator('celrift-'+name)
        assert el.locator('[part~=surface]').count()>0
        if name=='pagination':
            el.get_by_role('button',name='Next page').click()
            assert el.evaluate('e=>e.page')==3
        if name=='alert':
            el.get_by_role('button',name='Dismiss alert').click()
            assert not el.is_visible()
            el.evaluate('e=>e.show()')
            assert el.is_visible()
        if name=='avatar':
            assert el.get_by_role('img',name='Sample User').inner_text()=='SU'
        if name in ('navigation-menu','dock','bottom-navigation'):
            el.get_by_role('button',name='Library').click()
            assert el.evaluate('e=>e.value')=='library'
        if name=='sidebar':
            el.get_by_role('button',name='Toggle sidebar').click()
            assert el.get_by_role('link',name='Overview').is_visible()
        if name=='data-table':
            el.get_by_role('button',name='Project ↕').click()
            assert el.locator('tbody tr').first.inner_text().startswith('Atlas')
            el.get_by_role('button',name='Project ↕').click()
            assert el.locator('tbody tr').first.inner_text().startswith('CelRift')
        if name=='stat-counter':
            el.evaluate('e=>e.value=12')
            assert el.locator('output').inner_text()=='12'
        if name=='drawer':
            el.get_by_role('button',name='Open drawer').click()
            assert el.get_by_role('dialog').is_visible()
            page.keyboard.press('Escape')
            assert not el.get_by_role('dialog').is_visible()
        if name=='spinner':
            assert el.get_by_role('status').inner_text()=='Loading'
        if name=='hover-card':
            el.locator('summary').click()
            assert el.evaluate('e=>e.open')
        if name=='context-menu':
            el.get_by_role('button',name='Actions ▾').click()
            assert el.get_by_role('menuitem',name='Edit').is_visible()
            page.keyboard.press('ArrowDown')
            assert el.get_by_role('menuitem',name='Duplicate').evaluate('e=>e===e.getRootNode().activeElement')
            page.keyboard.press('Escape')
            assert not el.get_by_role('menu').is_visible()
        if name in ('date-picker','color-picker','combobox','textarea'):
            v={'date-picker':'2026-01-01','color-picker':'#123456','combobox':'Atlas','textarea':'Hello'}[name]
            field=el.locator('input,textarea')
            field.fill(v)
            assert el.evaluate('e=>e.value')==v
            el.evaluate('e=>e.disabled=true')
            assert field.is_disabled()
        if name=='range-slider':
            el.evaluate('e=>{e.low=35;e.high=70}')
            assert el.locator('output').inner_text()=='35 – 70'
            el.get_by_label('Minimum').press('ArrowRight')
            assert el.evaluate('e=>e.low')==36
        if name=='tag-input':
            el.get_by_label('Add tag').fill('design')
            el.get_by_label('Add tag').press('Enter')
            assert el.evaluate('e=>e.tags')==['design']
            el.get_by_role('button',name='Remove design').click()
            assert el.evaluate('e=>e.tags')==[]
        if name=='animated-text':
            el.get_by_role('button',name='Replay').click()
            assert el.evaluate('e=>e.textContent.trim()')=='Build in motion'
        if name=='morphing-card':
            el.get_by_role('button',name='Expand').click()
            assert el.evaluate('e=>e.expanded')
            assert el.get_by_text('Additional project details.').is_visible()
        if name=='spotlight':
            assert el.locator('.panel').is_visible()
        if name=='particle-field':
            el.get_by_role('button',name='Play particles').click()
            assert el.evaluate('e=>e.playing')
            assert el.locator('.field i').count()==16
            el.get_by_role('button',name='Pause particles').click()
            assert not el.evaluate('e=>e.playing')
        if name=='magnetic-button':
            el.evaluate("e=>{window.activations=0;e.addEventListener('activate',()=>window.activations++)}")
            el.get_by_role('button',name='Launch').press('Enter')
            assert page.evaluate('window.activations')==1
        if name=='animated-carousel':
            el.get_by_role('button',name='Next slide').click()
            assert el.evaluate('e=>e.index')==1
            assert el.locator('.slide').inner_text()=='Build'
        assert not errors,(name,errors)
        print('PASS Phase F component '+name,flush=True)
        page.close()
    browser.close()
print('PASS thirty integrated Phase F components')
