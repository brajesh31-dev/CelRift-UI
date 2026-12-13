"""Isolated Chromium regression tests for button and nonmodal dialog.
Run with Python Playwright and Chromium installed. Set CHROME for a custom binary.
No network, deployment or real clipboard access is needed.
"""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]

def check(condition, message):
    if not condition:
        raise AssertionError(message)
    print("PASS", message, flush=True)

with sync_playwright() as p:
    options = {"executable_path": os.environ["CHROME"]} if os.environ.get("CHROME") else {}
    browser = p.chromium.launch(**options)
    errors = []
    try:
        page = browser.new_page(viewport={"width": 390, "height": 844}, reduced_motion="reduce")
        page.set_default_timeout(4000)
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.set_content('<form id="f"><input value="original" name="x"><fieldset><celrift-button id="submit" type="submit">Save</celrift-button></fieldset><celrift-button id="reset" type="reset">Reset</celrift-button></form><celrift-button id="external" type="submit" form="f">External</celrift-button><celrift-button id="secondary" variant="secondary">Secondary</celrift-button>')
        page.add_script_tag(content=(ROOT / "button/button.js").read_text(encoding="utf-8"))
        page.evaluate("window.submits=0; document.querySelector('form').addEventListener('submit',e=>{e.preventDefault();submits++})")
        page.locator("#submit .btn").click()
        page.wait_for_function("submits===1")
        check(True, "pointer submits")
        page.evaluate("document.querySelector('#submit').addEventListener('click',e=>e.preventDefault(),{once:true})")
        page.locator("#submit .btn").click()
        page.wait_for_timeout(100)
        check(page.evaluate("submits") == 1, "cancelled click does not submit")
        page.locator("#external .btn").click()
        page.wait_for_function("submits===2")
        check(True, "external form association")
        page.evaluate("document.querySelector('#submit').click()")
        page.wait_for_function("submits===3")
        check(True, "host click delegates")
        page.evaluate("""()=>{
            const button=document.querySelector('#submit'), parent=button.parentNode;
            button.click();button.remove();parent.append(button);
        }""")
        page.wait_for_timeout(100)
        check(page.evaluate("submits") == 3, "detached and reconnected button does not submit from stale click")
        page.evaluate("document.querySelector('fieldset').disabled=true; document.querySelector('#submit').click()")
        page.wait_for_timeout(100)
        check(page.locator("#submit .btn").is_disabled() and page.evaluate("submits") == 3, "disabled fieldset")
        page.evaluate("document.querySelector('fieldset').disabled=false")
        check(page.locator("#submit .btn").is_enabled(), "fieldset re-enabled")
        page.locator("input").fill("changed")
        page.locator("#reset .btn").click()
        page.wait_for_function("document.querySelector('input').value==='original'")
        check(True, "reset restores input")
        page.evaluate("document.querySelector('#secondary').impact()")
        check(not errors, "secondary impact safe")
        page.locator("input").focus()
        page.keyboard.press("Tab")
        check(page.locator("#submit .btn").evaluate("el=>getComputedStyle(el).outlineStyle") == "solid", "button keyboard outline")
        page.close()

        for motion in ("reduce", "no-preference"):
            page = browser.new_page(viewport={"width": 390, "height": 844}, reduced_motion=motion)
            page.set_default_timeout(4000)
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.set_content('<button id="before">Before</button><celrift-dialog id="d"></celrift-dialog><button id="after">After</button>')
            page.add_script_tag(content=(ROOT / "dialog/dialog.js").read_text(encoding="utf-8"))
            check(page.locator("#d .modal").evaluate('el=>el.inert && el.getAttribute("aria-hidden")==="true"'), motion + " closed dialog inert")
            page.locator("#d .trig").click()
            page.wait_for_function("document.querySelector('#d').shadowRoot.activeElement?.className==='cancel'")
            check(page.locator("#d .trig").get_attribute("aria-expanded") == "true", motion + " focus and expanded")
            page.keyboard.press("Escape")
            check(page.locator("#d .modal").evaluate("el=>el.inert") and page.locator("#d .trig").evaluate("el=>el.getRootNode().activeElement===el"), motion + " escape restores focus")
            page.evaluate("document.querySelector('#d').setAttribute('heading','Updated title'); document.querySelector('#d').setAttribute('open','')")
            check(page.locator("#d .modal").get_attribute("aria-label") == "Updated title" and page.locator("#d .trig").get_attribute("aria-expanded") == "true", motion + " live attributes")
            page.evaluate("document.querySelector('#d').removeAttribute('open')")
            check(page.locator("#d .modal").evaluate("el=>el.inert"), motion + " attribute closes")
            page.evaluate("document.querySelector('#d').open(); document.querySelector('#after').focus(); document.querySelector('#d').close()")
            check(page.locator("#after").evaluate("el=>document.activeElement===el"), motion + " external focus not stolen")
            page.evaluate("document.body.insertAdjacentHTML('beforeend','<celrift-dialog id=initial open></celrift-dialog>')")
            check(page.locator("#initial .trig").get_attribute("aria-expanded") == "true", motion + " initially open")
            page.close()
        check(not errors, "no browser exceptions: " + str(errors))
    finally:
        browser.close()
