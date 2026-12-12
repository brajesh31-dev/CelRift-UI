"""Phase F candidate smoke and interaction tests."""
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]/'phase-f'
NAMES=["breadcrumb","pagination","avatar","badge","card","alert","navigation-menu","sidebar","dock","bottom-navigation","data-table","timeline","stat-counter","drawer","skeleton","spinner","hover-card","context-menu"]
with sync_playwright() as p:
    browser=p.chromium.launch()
    for name in NAMES:
        page=browser.new_page(reduced_motion='reduce')
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.goto((ROOT/(name+'.html')).as_uri())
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
        assert not errors,errors
        page.close()
    browser.close()
print('PASS eighteen Phase F candidates')
