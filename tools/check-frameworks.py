"""Build temporary Vite, React, Vue and Svelte consumers of the local tarball."""
import json
import os
import subprocess
import tempfile
import threading
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

ROOT=Path(__file__).resolve().parents[1]
def run(args,cwd):
    subprocess.run(args,cwd=cwd,check=True)
def write(root,name,content):
    p=root/name
    p.parent.mkdir(parents=True,exist_ok=True)
    p.write_text(content,encoding='utf-8')

with tempfile.TemporaryDirectory(prefix='celrift-frameworks-') as tmp:
    tmp=Path(tmp)
    pack=json.loads(subprocess.check_output(['npm','pack','--offline','--ignore-scripts','--json','--pack-destination',str(tmp)],cwd=ROOT,text=True))[0]
    tarball=tmp/pack['filename']
    app=tmp/'consumer';app.mkdir()
    write(app,'package.json',json.dumps({'name':'celrift-fixtures','private':True,'type':'module','dependencies':{'celrift-ui':'file:'+str(tarball),'vite':'6.3.6','react':'19.1.0','react-dom':'19.1.0','vue':'3.5.13','svelte':'5.38.7','@sveltejs/vite-plugin-svelte':'5.1.1'}}))
    run(['npm','install','--ignore-scripts','--no-audit','--no-fund'],app)
    modes=['vanilla','react','vue','svelte']
    for mode in modes:
        write(app,mode+'.html',f'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"></head><body><main id="app"></main><script type="module" src="/{mode}.js"></script></body></html>')
    write(app,'vite.config.js',"""import {defineConfig} from 'vite';
import {svelte} from '@sveltejs/vite-plugin-svelte';
import {resolve} from 'node:path';
export default defineConfig({plugins:[svelte()],build:{rollupOptions:{input:Object.fromEntries(['vanilla','react','vue','svelte'].map(n=>[n,resolve(process.cwd(),n+'.html')]))}}});
""")
    write(app,'vanilla.js',"""import 'celrift-ui';
const el=document.createElement('celrift-slider');el.value=30;el.setAttribute('label','Volume');document.querySelector('#app').append(el);window.events=0;el.addEventListener('input',()=>window.events++);
""")
    write(app,'react.js',"""import 'celrift-ui/slider';
import React,{useEffect,useRef} from 'react';import {createRoot} from 'react-dom/client';
function App(){const ref=useRef(null);useEffect(()=>{window.events=0;const el=ref.current;const fn=()=>window.events++;el.addEventListener('input',fn);return()=>el.removeEventListener('input',fn);},[]);return React.createElement('celrift-slider',{ref,value:30,label:'Volume'});}
createRoot(document.querySelector('#app')).render(React.createElement(App));
""")
    write(app,'vue.js',"""import 'celrift-ui/slider';
import {createApp,h,ref,onMounted,onBeforeUnmount} from 'vue';
createApp({setup(){const el=ref(null);const fn=()=>window.events++;onMounted(()=>{window.events=0;el.value.addEventListener('input',fn)});onBeforeUnmount(()=>el.value?.removeEventListener('input',fn));return()=>h('celrift-slider',{ref:el,value:'30',label:'Volume'});}}).mount('#app');
""")
    write(app,'svelte.js',"""import 'celrift-ui/slider';
import {mount} from 'svelte';import App from './App.svelte';
mount(App,{target:document.querySelector('#app')});
""")
    write(app,'App.svelte',"""<script>
import {onMount} from 'svelte';let slider;
onMount(()=>{window.events=0;const fn=()=>window.events++;slider.addEventListener('input',fn);return()=>slider.removeEventListener('input',fn);});
</script>
<celrift-slider bind:this={slider} value="30" label="Volume"></celrift-slider>
""")
    run(['npm','exec','--offline','--','vite','build'],app)
    server=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=str(app/'dist')))
    threading.Thread(target=server.serve_forever,daemon=True).start()
    base=f'http://127.0.0.1:{server.server_port}/'
    try:
        with sync_playwright() as p:
            browser=p.chromium.launch()
            for mode in modes:
                page=browser.new_page(reduced_motion='reduce')
                errors=[];external=[];failures=[]
                def route(r):
                    u=urlsplit(r.request.url)
                    if u.scheme in ('http','https') and (u.hostname!='127.0.0.1' or u.port!=server.server_port):
                        external.append(r.request.url);r.abort()
                    else:r.continue_()
                page.route('**/*',route)
                page.on('pageerror',lambda e:errors.append(str(e)))
                page.on('response',lambda res:failures.append(res.url) if res.status>=400 else None)
                page.goto(base+mode+'.html')
                page.wait_for_function("document.querySelector('celrift-slider')?.ready && typeof window.events === 'number'")
                assert page.evaluate("document.querySelector('celrift-slider').valueAsNumber")==30,mode
                page.locator('celrift-slider input').focus()
                page.keyboard.press('ArrowRight')
                page.wait_for_function("document.querySelector('celrift-slider').valueAsNumber===31 && window.events>0")
                assert not errors and not external and not failures,(mode,errors,external,failures)
                print('PASS '+mode+' production build, custom element registration and input event',flush=True)
                page.close()
            browser.close()
    finally:server.shutdown()
