"""Isolated Chromium regression checks. Requires Python Playwright + Chromium.
Run: python tools/test-components.py (set CHROME to a custom executable if needed).
Clipboard writes are mocked; no network or real clipboard access is required.
"""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]


def check(condition, label):
    if not condition:
        raise AssertionError(label)
    print(f"PASS {label}")


def fixture(browser, name, errors):
    page = browser.new_page(viewport={"width": 390, "height": 844})
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.set_content(f"<celrift-{name}></celrift-{name}>")
    page.add_script_tag(content=(ROOT / name / f"{name}.js").read_text(encoding="utf-8"))
    return page


with sync_playwright() as playwright:
    options = {"executable_path": os.environ["CHROME"]} if os.environ.get("CHROME") else {}
    browser = playwright.chromium.launch(**options)
    errors = []
    try:
        page = fixture(browser, "copy", errors)
        page.evaluate("""() => {
          const el = document.querySelector('celrift-copy');
          el.setAttribute('value', 'hello'); el.setAttribute('label', 'Copy sample');
          window.events = [];
          el.addEventListener('copy', e => events.push(['copy', e.detail.value]));
          el.addEventListener('copyerror', e => events.push(['error', e.detail.reason]));
          Object.defineProperty(navigator, 'clipboard', {configurable: true,
            value: {writeText: async v => {window.written = v;}}});
        }""")
        el = "document.querySelector('celrift-copy')"
        label = el + ".shadowRoot.querySelector('.code').textContent"
        check(page.evaluate(label) == "Copy sample" and page.evaluate(el + ".copy()") is True
              and page.evaluate("window.written") == "hello" and page.evaluate("events") == [["copy", "hello"]],
              "copy success, actual value and label")
        page.evaluate("() => {navigator.clipboard.writeText = async () => {throw Error('denied')}}")
        check(page.evaluate(el + ".copy()") is False and page.evaluate(label) == "Copy failed"
              and page.evaluate("events") == [["copy", "hello"], ["error", "clipboard-unavailable"]]
              and not page.evaluate(el + ".shadowRoot.querySelector('.pill').classList.contains('copied')"),
              "denied clipboard has no false success")
        page.evaluate("Object.defineProperty(navigator,'clipboard',{configurable:true,value:undefined})")
        check(page.evaluate(el + ".copy()") is False, "unavailable clipboard")
        page.evaluate("""() => {
          Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:v=>new Promise(r=>window.finish=r)}});
          const el=document.querySelector('celrift-copy'); window.pending=el.copy();
          el.setAttribute('label','New label'); window.finish();
        }""")
        check(page.evaluate("window.pending") is True and page.evaluate(label) == "New label"
              and len(page.evaluate("events")) == 3, "stale completion does not overwrite new label")
        page.evaluate("Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async v=>{window.written=v}}})")
        page.locator("celrift-copy .pill").focus()
        page.keyboard.press("Enter")
        page.wait_for_function("events.length === 4")
        check(page.evaluate("events.at(-1)") == ["copy", "hello"], "keyboard activation")
        page.close()

        page = fixture(browser, "input", errors)
        page.evaluate("""() => {const f=document.createElement('form');
          f.innerHTML='<fieldset><celrift-input name="test" value="initial"></celrift-input></fieldset>';
          document.body.prepend(f); }""")
        value = "new FormData(document.querySelector('form')).get('test')"
        el = "document.querySelector('form celrift-input')"
        native = el + ".shadowRoot.querySelector('input')"
        check(page.evaluate(value) == "initial", "initial form value")
        page.evaluate(el + ".value='changed'")
        check(page.evaluate(value) == "changed", "changed form value")
        page.evaluate("document.querySelector('form').reset()")
        check(page.evaluate(value) == "initial", "form reset")
        page.evaluate("document.querySelector('fieldset').disabled=true")
        check(page.evaluate(native + ".disabled") and page.evaluate(value) is None, "disabled fieldset")
        page.evaluate("document.querySelector('fieldset').disabled=false")
        check(not page.evaluate(native + ".disabled"), "re-enabled fieldset")
        page.evaluate(el + ".formStateRestoreCallback('restored')")
        check(page.evaluate(value) == "restored", "form state restore callback")
        page.evaluate(native + ".focus()")
        check(page.evaluate(f"getComputedStyle({native}).outlineStyle") == "solid", "visible focus")
        check(not errors, "no page exceptions")
    finally:
        browser.close()
