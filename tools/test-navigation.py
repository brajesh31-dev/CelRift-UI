import os
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p:
 b=p.chromium.launch(**({'executable_path': os.environ['CHROME']} if os.environ.get('CHROME') else {}))
 for motion in ['reduce','no-preference']:
  page=b.new_page(reduced_motion=motion,viewport={'width':390,'height':844});errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  for n in ['accordion','tabs','segmented','popover','tooltip']:
   page.set_content(f'<celrift-{n}></celrift-{n}>')
   page.add_script_tag(content=(root/n/f'{n}.js').read_text());page.wait_for_function(f"document.querySelector('celrift-{n}').ready")
   page.evaluate(f"window.el=document.querySelector('celrift-{n}')")
   def ck(expr):
    assert page.evaluate(expr),(n,motion,expr);print('PASS',n,motion,expr,flush=True)
   if n=='accordion':
    ck('el.body.inert&&!el.isOpen');page.evaluate("el.setAttribute('open','');el.setAttribute('heading','Updated')");ck("el.isOpen&&!el.body.inert&&el.hdr.textContent.includes('Updated')");page.evaluate("el.removeAttribute('open')");ck('!el.isOpen&&el.body.inert')
   elif n=='tabs':
    page.evaluate("el.selected=NaN;el.setAttribute('label','Nav')");ck("el.selected===0&&el.$('.tabs').getAttribute('aria-label')==='Nav'");page.locator('celrift-tabs button').first.focus();page.keyboard.press('End');ck('el.selected===2&&el.tabs[2].tabIndex===0');page.evaluate('el.selected=1.8');ck('el.selected===1')
   elif n=='segmented':
    page.evaluate("el.value='Genga'");ck("el.idx===2&&el.value==='Genga'&&el.btns[2].getAttribute('aria-pressed')==='true'");page.locator('celrift-segmented button').nth(2).focus();page.keyboard.press('Home');ck("el.idx===0&&el.root.activeElement===el.btns[0]");page.evaluate("el.setAttribute('value','UI');el.setAttribute('label','Filter')");ck("el.value==='UI'&&el.bar.getAttribute('aria-label')==='Filter'")
   elif n=='popover':
    ck('el.pop.inert');page.locator('celrift-popover .trig').focus();page.keyboard.press('ArrowDown');page.wait_for_function('el.root.activeElement===el.items[0]');ck('el._open&&!el.pop.inert');page.keyboard.press('End');ck('el.root.activeElement===el.items[2]');page.keyboard.press('Escape');ck('!el._open&&el.pop.inert&&el.root.activeElement===el.trig');page.evaluate("el.setAttribute('label','Updated')");ck("el.trig.firstElementChild.textContent==='Updated'")
   else:
    page.locator('celrift-tooltip .help').focus();ck('el.open');page.keyboard.press('Escape');ck('!el.open');page.keyboard.press('Enter');ck('el.open');page.keyboard.press('Enter');ck('!el.open')
   assert not errors,errors
  page.close()
 b.close()
