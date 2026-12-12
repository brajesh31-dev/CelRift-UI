"""Phase F candidate smoke and interaction tests."""
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]/'phase-f'
NAMES=['breadcrumb','pagination','avatar','badge','card','alert']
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
        assert not errors,errors
        page.close()
    browser.close()
print('PASS six Phase F candidates')
