import os
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/chromium'),args=['--no-sandbox'])
 for motion in ['reduce','no-preference']:
  page=b.new_page(reduced_motion=motion,viewport={'width':390,'height':844});errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content('<form><fieldset><celrift-rating name="r" value="2"></celrift-rating><celrift-star-rating name="s" value="3"></celrift-star-rating><celrift-stepper name="q" min="1" max="5" value="4"></celrift-stepper></fieldset></form>')
  for n in ['rating','star-rating','stepper']:page.add_script_tag(content=(root/n/f'{n}.js').read_text())
  page.evaluate("window.r=document.querySelector('celrift-rating');window.s=document.querySelector('celrift-star-rating');window.q=document.querySelector('celrift-stepper');window.f=document.querySelector('form');window.data=()=>Object.fromEntries(new FormData(f))")
  def ck(expr):
   assert page.evaluate(expr),(motion,expr);print('PASS',motion,expr,flush=True)
  ck("data().r==='2'&&data().s==='3'&&data().q==='4'")
  page.evaluate("r.set(5);r.value=1;s.rate(5);s.value=2");page.wait_for_timeout(350);ck("r.btns.filter(b=>b.classList.contains('lit')).length===1&&s.stars.filter(b=>b.classList.contains('on')).length===2")
  page.evaluate("s.addEventListener('change',e=>window.reported=[e.detail.value,s.value,data().s]);s.rate(4)");ck("reported.join(',')==='4,4,4'")
  page.locator('celrift-star-rating .star').nth(3).focus();page.keyboard.press('ArrowLeft');ck("s.value===3&&s.stars[2].tabIndex===0")
  page.evaluate("q.setAttribute('max','2');r.setAttribute('label','Score');s.setAttribute('label','Stars')");ck("q.value===2&&q.pill.getAttribute('aria-valuemax')==='2'&&r.$('.stars').getAttribute('aria-label')==='Score'&&s.pill.getAttribute('aria-label')==='Stars'")
  page.evaluate("q.setAttribute('max','5');q.value=1;f.reset()");ck("data().r==='2'&&data().s==='3'&&data().q==='4'")
  page.evaluate("f.querySelector('fieldset').disabled=true;r.set(5);s.rate(5);q.step(1)");ck("Object.keys(data()).length===0&&r.value===2&&s.value===3&&q.value===4&&r.btns.every(b=>b.disabled)&&s.stars.every(b=>b.disabled)&&q.bInc.disabled")
  page.evaluate("f.querySelector('fieldset').disabled=false;r.formStateRestoreCallback('4');s.formStateRestoreCallback('1');q.formStateRestoreCallback('2')");ck("data().r==='4'&&data().s==='1'&&data().q==='2'")
  assert not errors,errors;print('PASS',motion,'no page errors');page.close()
 b.close()
