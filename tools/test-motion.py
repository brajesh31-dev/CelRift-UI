import os
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/chromium'),args=['--no-sandbox'])
 for motion in ['reduce','no-preference']:
  page=b.new_page(reduced_motion=motion,viewport={'width':390,'height':844});errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content('<celrift-progress></celrift-progress><celrift-dial value="1.2"></celrift-dial><celrift-hold-button></celrift-hold-button>')
  for n in ['progress','dial','hold-button']:page.add_script_tag(content=(root/n/f'{n}.js').read_text())
  page.evaluate("window.p=document.querySelector('celrift-progress');window.d=document.querySelector('celrift-dial');window.h=document.querySelector('celrift-hold-button');window.done=0;window.confirmed=0;p.addEventListener('celrift:done',()=>done++);h.addEventListener('confirm',()=>confirmed++)")
  def ck(expr):
   assert page.evaluate(expr),(motion,expr);print('PASS',motion,expr,flush=True)
  page.evaluate('p.set(1,true)');page.wait_for_function('p.done');ck('done===1');page.evaluate('p.set(.9999,true)');ck('!p.done');page.evaluate('p.set(1,true)');page.wait_for_function('p.done');ck('done===2');page.evaluate('p.reset()');page.wait_for_function("p.box.getAttribute('aria-valuenow')==='0'");ck('p.value===0')
  ck("d.value===1.2&&d.gauge.getAttribute('aria-valuenow')==='1.2'");page.locator('celrift-dial .gauge').focus();page.keyboard.press('ArrowRight');ck('d.value===1.3');page.keyboard.press('End');ck('d.value===2');page.evaluate("d.setAttribute('value','0.7');d.setAttribute('label','Speed')");ck("d.value===0.7&&d.gauge.getAttribute('aria-label')==='Speed'")
  page.locator('celrift-hold-button .btn').focus();page.keyboard.press('Enter');page.wait_for_timeout(1100);ck('confirmed===0&&!h.holding');page.keyboard.down('Space');page.wait_for_function('confirmed===1',timeout=4000);page.keyboard.up('Space');ck('h.done&&confirmed===1');page.evaluate("h.reset();h.setAttribute('disabled','');h.simulateCharge()");page.wait_for_timeout(800);ck('h.btn.disabled&&confirmed===1&&!h.holding');page.evaluate("h.removeAttribute('disabled');h.setAttribute('label','Confirm sample')");ck("h.txt.textContent==='Confirm sample'&&!h.btn.disabled")
  assert not errors,errors;print('PASS',motion,'no page errors');page.close()
 b.close()
