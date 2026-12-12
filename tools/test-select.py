import os
from pathlib import Path
from playwright.sync_api import sync_playwright
source=(Path(__file__).resolve().parents[1]/'select/select.js').read_text()
with sync_playwright() as p:
 b=p.chromium.launch(**({'executable_path': os.environ['CHROME']} if os.environ.get('CHROME') else {}))
 for motion in ['reduce','no-preference']:
  page=b.new_page(reduced_motion=motion,viewport={'width':390,'height':844}); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content('<form><fieldset><celrift-select name="m"><option value="a" selected>A</option><option value="b">B</option></celrift-select></fieldset></form>');page.add_script_tag(content=source);page.wait_for_function("document.querySelector('celrift-select').ready")
  page.evaluate("window.el=document.querySelector('celrift-select');window.data=()=>new FormData(document.querySelector('form')).get('m')")
  def check(expr):
   assert page.evaluate(expr),expr;print('PASS',motion,expr,flush=True)
  check("data()==='a'&&el.menu.inert")
  page.locator('celrift-select .trig').focus();page.keyboard.press('ArrowDown');page.wait_for_function("el.root.activeElement===el.opts[0]");check('el.open&&!el.menu.inert')
  page.keyboard.press('ArrowDown');page.keyboard.press('Enter');page.wait_for_function('!el.open');check("data()==='b'&&el.root.activeElement===el.trig&&el.menu.inert")
  page.evaluate("document.querySelector('form').reset()");check("data()==='a'")
  page.evaluate("el.setAttribute('value','b');el.setAttribute('placeholder','Pick one')");check("data()==='b'&&el.lbl.textContent==='B'")
  page.evaluate("el.value='missing'");check("data()===null&&el.lbl.textContent==='Pick one'")
  page.locator('celrift-select .trig').focus();page.keyboard.press('ArrowUp');page.wait_for_function('el.root.activeElement===el.opts[1]');page.keyboard.press('Escape');check('!el.open&&el.root.activeElement===el.trig')
  page.evaluate("document.querySelector('fieldset').disabled=true;el.openMenu()");check('el.trig.disabled&&!el.open&&data()===null')
  page.evaluate("document.querySelector('fieldset').disabled=false;el.formStateRestoreCallback('a')");check("!el.trig.disabled&&data()==='a'")
  assert not errors,errors;print('PASS',motion,'no page errors');page.close()
 b.close()
