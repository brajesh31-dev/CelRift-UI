import os
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p:
 b=p.chromium.launch(**({'executable_path': os.environ['CHROME']} if os.environ.get('CHROME') else {})); page=b.new_page(reduced_motion='reduce'); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.set_content('''<form><fieldset><celrift-checkbox name="c" checked value="yes">Check</celrift-checkbox><celrift-radio name="r"><option value="a" selected>A</option><option value="b">B</option></celrift-radio><celrift-slider name="s" value="42"></celrift-slider><celrift-toggle name="t" checked value="yes"></celrift-toggle></fieldset></form>''')
 for n in ['checkbox','radio','slider','toggle']: page.add_script_tag(content=(root/n/f'{n}.js').read_text())
 page.wait_for_function("['checkbox','radio','slider','toggle'].every(n=>document.querySelector('celrift-'+n).ready)")
 def check(expr):
  assert page.evaluate(expr),expr;print('PASS',expr,flush=True)
 page.evaluate('''window.f=document.querySelector('form'); window.c=f.querySelector('celrift-checkbox');window.r=f.querySelector('celrift-radio');window.s=f.querySelector('celrift-slider');window.t=f.querySelector('celrift-toggle');window.data=()=>Object.fromEntries(new FormData(f));''')
 check("JSON.stringify(data())==='{"+'"c":"yes","r":"a","s":"42","t":"yes"}' +"'")
 page.evaluate("c.checked=false;r.value='b';s.value=80;t.checked=false")
 check("JSON.stringify(data())==='{"+'"r":"b","s":"80"}' +"'")
 page.evaluate('f.reset()');check("c.checked&&r.value==='a'&&s.value==='42'&&t.checked")
 page.evaluate("c.setAttribute('value','');t.setAttribute('value','')");check("data().c===''&&data().t==='' ")
 page.evaluate("f.querySelector('fieldset').disabled=true")
 check("c.inp.disabled&&r.rows.every(x=>x.inp.disabled)&&s.r.disabled&&t.b.disabled")
 check('Object.keys(data()).length===0')
 page.evaluate('t.flip()');check('t.checked')
 page.evaluate("f.querySelector('fieldset').disabled=false");check('!c.inp.disabled&&r.rows.every(x=>!x.inp.disabled)&&!s.r.disabled&&!t.b.disabled')
 page.evaluate("c.formStateRestoreCallback('unchecked');t.formStateRestoreCallback('unchecked');r.formStateRestoreCallback('b');s.formStateRestoreCallback('66')")
 check("!c.checked&&!t.checked&&r.value==='b'&&s.value==='66'")
 page.evaluate("r.setAttribute('label','Updated')");check("r.shadowRoot.querySelector('.rad').getAttribute('aria-label')==='Updated'")
 page.evaluate("s.removeAttribute('value');f.reset()");check("s.value==='50'&&t.checked&&c.checked")
 assert not errors,errors;print('PASS no page errors'); b.close()
