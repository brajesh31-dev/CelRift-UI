"""Phase H: strict typed framework consumers of an ephemeral local package.

No public package publication. Build and browser dependencies exist only inside
a temporary application. All browser requests are limited to the local server.
"""
import json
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

MODES=['vanilla','react','vue','svelte','angular','lit']

# Shared integration only uses documented APIs; framework code owns the lifecycle.
BRIDGE="""import type { CelRiftPaginationElement, CelRiftTagInputElement, CelRiftSliderElement } from 'celrift-ui';
type FixtureWindow = Window & { events: number; pages: number[]; tags: string[][]; disposed: number; connected?: boolean; detached?: CelRiftPaginationElement; unmount?: () => void | Promise<void> };
export const state: FixtureWindow=Object.assign(window,{events:0,pages:[] as number[],tags:[] as string[][],disposed:0});
export function connect(root: ParentNode): () => void {
  const slider=root.querySelector('celrift-slider') as CelRiftSliderElement | null;
  const pagination=root.querySelector('celrift-pagination') as CelRiftPaginationElement | null;
  const tagInput=root.querySelector('celrift-tag-input') as CelRiftTagInputElement | null;
  if (!slider || !pagination || !tagInput) throw new Error('fixture elements missing');
  slider.value=30;
  pagination.setAttribute('total','5');
  pagination.page=2;
  tagInput.tags=['design','motion'];
  const onInput=()=>state.events++;
  const onPage=(e: CustomEvent<{page:number}>)=>state.pages.push(e.detail.page);
  const onTags=(e: CustomEvent<{tags:string[]}>)=>state.tags.push([...e.detail.tags]);
  slider.addEventListener('input',onInput);
  pagination.addEventListener('change',onPage);
  tagInput.addEventListener('change',onTags);
  state.connected=true;
  return ()=>{
    slider.removeEventListener('input',onInput);
    pagination.removeEventListener('change',onPage);
    tagInput.removeEventListener('change',onTags);
    state.detached=pagination;
    state.connected=false;
    state.disposed++;
  };
}
"""

REGISTRATION="""import 'celrift-ui/slider';
import 'celrift-ui/pagination';
import 'celrift-ui/tag-input';
"""

with tempfile.TemporaryDirectory(prefix='celrift-frameworks-') as tmp:
    tmp=Path(tmp)
    pack=json.loads(subprocess.check_output(['npm','pack','--offline','--ignore-scripts','--json','--pack-destination',str(tmp)],cwd=ROOT,text=True))[0]
    tarball=tmp/pack['filename']
    app=tmp/'consumer';app.mkdir()
    deps={
        'celrift-ui':'file:'+str(tarball),'vite':'6.3.6',
        'typescript':'5.9.3','react':'19.1.0','react-dom':'19.1.0',
        '@types/react':'19.1.0','@types/react-dom':'19.1.0',
        'vue':'3.5.13','svelte':'5.38.7','@sveltejs/vite-plugin-svelte':'5.1.1',
        '@angular/core':'19.2.14','@angular/common':'19.2.14',
        '@angular/compiler':'19.2.14','@angular/platform-browser':'19.2.14',
        'rxjs':'7.8.2','zone.js':'0.15.0','lit':'3.3.0'
    }
    write(app,'package.json',json.dumps({'name':'celrift-fixtures','private':True,'type':'module','dependencies':deps}))
    run(['npm','install','--ignore-scripts','--no-audit','--no-fund'],app)
    write(app,'bridge.ts',BRIDGE)
    write(app,'register.ts',REGISTRATION)
    write(app,'tsconfig.json',json.dumps({
        'compilerOptions':{'target':'ES2022','module':'ESNext','moduleResolution':'Bundler','strict':True,'noEmit':True,
                           'jsx':'react-jsx','lib':['ES2022','DOM','DOM.Iterable'],'skipLibCheck':False},
        'files':['bridge.ts','react.tsx','register.ts','react-elements.d.ts']
    }))
    write(app,'react-elements.d.ts',"""import type { DetailedHTMLProps, HTMLAttributes } from 'react';
import type { CelRiftSliderElement, CelRiftPaginationElement, CelRiftTagInputElement } from 'celrift-ui';
type Props<T extends HTMLElement> = DetailedHTMLProps<HTMLAttributes<T>, T>;
declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'celrift-slider': Props<CelRiftSliderElement> & { label?: string };
      'celrift-pagination': Props<CelRiftPaginationElement>;
      'celrift-tag-input': Props<CelRiftTagInputElement>;
    }
  }
}
""")
    for mode in MODES:
        ext='tsx' if mode=='react' else 'js'
        root='<phase-h-angular></phase-h-angular>' if mode=='angular' else ''
        write(app,mode+'.html',f'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"></head><body><main id="app">{root}</main><script type="module" src="/{mode}.{ext}"></script></body></html>')
    write(app,'vite.config.js',"""import {defineConfig} from 'vite';
import {svelte} from '@sveltejs/vite-plugin-svelte';
import {resolve} from 'node:path';
const modes=['vanilla','react','vue','svelte','angular','lit'];
export default defineConfig({plugins:[svelte()],build:{rollupOptions:{input:Object.fromEntries(modes.map(n=>[n,resolve(process.cwd(),n+'.html')]))}}});
""")
    markup='<celrift-slider label="Volume"></celrift-slider><celrift-pagination></celrift-pagination><celrift-tag-input></celrift-tag-input>'
    write(app,'vanilla.js',"""import 'celrift-ui';
import {connect,state} from './bridge';
const root=document.querySelector('#app');
for(const name of ['slider','pagination','tag-input'])root.append(document.createElement('celrift-'+name));
root.querySelector('celrift-slider').setAttribute('label','Volume');
const dispose=connect(root);
state.unmount=()=>{dispose();root.replaceChildren();};
""")
    write(app,'react.tsx',"""import './register';
import React,{useEffect,useRef} from 'react';
import {createRoot} from 'react-dom/client';
import {connect,state} from './bridge';
function App(){
  const ref=useRef<HTMLDivElement>(null);
  useEffect(()=>{if(!ref.current)throw new Error('missing ref');return connect(ref.current);},[]);
  return <div ref={ref}><celrift-slider label="Volume"/><celrift-pagination/><celrift-tag-input/></div>;
}
const node=document.querySelector('#app');
if(!node)throw new Error('missing root');
const root=createRoot(node);
root.render(<App/>);
state.unmount=()=>root.unmount();
""")
    write(app,'vue.js',"""import './register';
import {createApp,h,ref,onMounted,onBeforeUnmount} from 'vue';
import {connect,state} from './bridge';
let dispose;
const app=createApp({setup(){
  const root=ref(null);
  onMounted(()=>{dispose=connect(root.value);});
  onBeforeUnmount(()=>dispose?.());
  return()=>h('div',{ref:root},[h('celrift-slider',{label:'Volume'}),h('celrift-pagination'),h('celrift-tag-input')]);
}});
app.mount('#app');
state.unmount=()=>app.unmount();
""")
    write(app,'svelte.js',"""import './register';
import {mount,unmount} from 'svelte';
import App from './App.svelte';
import {state} from './bridge';
const app=mount(App,{target:document.querySelector('#app')});
state.unmount=()=>unmount(app);
""")
    write(app,'App.svelte',"""<script>
import {onMount} from 'svelte';
import {connect} from './bridge';
let root;
onMount(()=>connect(root));
</script>
<div bind:this={root}>"""+markup+"""</div>
""")
    write(app,'angular.js',"""import 'zone.js';
import '@angular/compiler';
import './register';
import {Component,CUSTOM_ELEMENTS_SCHEMA,inject,ElementRef} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';
import {connect,state} from './bridge';
class App {
  root=inject(ElementRef);
  ngAfterViewInit(){this.dispose=connect(this.root.nativeElement);}
  ngOnDestroy(){this.dispose?.();}
}
Component({selector:'phase-h-angular',standalone:true,schemas:[CUSTOM_ELEMENTS_SCHEMA],template:"""+json.dumps(markup)+"""})(App);
const app=await bootstrapApplication(App);
state.unmount=()=>{app.destroy();document.querySelector('phase-h-angular')?.remove();};
""".replace("const app=await bootstrapApplication(App);","bootstrapApplication(App).then(app=>{").replace("?.remove();};","?.remove();};});"))
    write(app,'lit.js',"""import './register';
import {LitElement,html} from 'lit';
import {connect,state} from './bridge';
class App extends LitElement {
  createRenderRoot(){return this;}
  render(){return html`"""+markup+"""`;}
  firstUpdated(){this.dispose=connect(this);}
  disconnectedCallback(){this.dispose?.();super.disconnectedCallback();}
}
customElements.define('phase-h-lit',App);
const app=document.createElement('phase-h-lit');
document.querySelector('#app').append(app);
state.unmount=()=>app.remove();
""")
    # TypeScript checks the actual typed JSX consumer and shared typed event bridge.
    run(['npm','exec','--offline','--','tsc','-p','tsconfig.json'],app)
    print('PASS strict React JSX and shared typed component/event bridge',flush=True)
    # Prove that framework SSR can render inert markup without importing the browser runtime.
    write(app,'server-check.mjs',"""import assert from 'node:assert/strict';
import React from 'react';
import {renderToString} from 'react-dom/server';
import {createSSRApp,h} from 'vue';
import {renderToString as renderVue} from 'vue/server-renderer';
assert.equal(typeof window,'undefined');
const tag='celrift-pagination';
assert.ok(renderToString(React.createElement(tag,{page:2})).includes('<celrift-pagination'));
assert.ok((await renderVue(createSSRApp({render:()=>h(tag,{page:2})}))).includes('<celrift-pagination'));
let imported=false;
if(typeof window!=='undefined'){await import('celrift-ui');imported=true;}
assert.equal(imported,false);
console.log('PASS React and Vue SSR markup and browser-only import guard');
""")
    run(['node','server-check.mjs'],app)
    run(['npm','exec','--offline','--','vite','build'],app)
    server=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=str(app/'dist')))
    threading.Thread(target=server.serve_forever,daemon=True).start()
    base=f'http://127.0.0.1:{server.server_port}/'
    try:
        with sync_playwright() as p:
            browser=p.chromium.launch()
            for mode in MODES:
                for motion in ('reduce','no-preference'):
                    page=browser.new_page(reduced_motion=motion)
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
                    try:
                        page.wait_for_function("""()=>window.connected===true && typeof window.unmount==='function' && ['slider','pagination','tag-input'].every(n=>document.querySelector('celrift-'+n)?.ready)""",timeout=15000)
                    except Exception as exc:
                        snapshot=page.evaluate("""()=>({connected:window.connected,unmount:typeof window.unmount,elements:['slider','pagination','tag-input'].map(n=>({name:n,registered:!!customElements.get('celrift-'+n),ready:!!document.querySelector('celrift-'+n)?.ready}))})""")
                        raise AssertionError((mode,motion,'mount failed',snapshot,errors,external,failures)) from exc
                    assert page.evaluate("document.querySelector('celrift-slider').valueAsNumber")==30,mode
                    assert page.evaluate("document.querySelector('celrift-pagination').page")==2,mode
                    assert page.evaluate("document.querySelector('celrift-tag-input').tags")==['design','motion'],mode
                    page.locator('celrift-slider input').focus()
                    page.keyboard.press('ArrowRight')
                    page.wait_for_function("document.querySelector('celrift-slider').valueAsNumber===31 && window.events>0")
                    page.locator('celrift-pagination').get_by_role('button',name='Next page').click()
                    assert page.evaluate('window.pages')==[3],mode
                    tags=page.locator('celrift-tag-input')
                    tags.get_by_label('Add tag').fill('classic')
                    tags.get_by_label('Add tag').press('Enter')
                    assert page.evaluate('window.tags')==[['design','motion','classic']],mode
                    tags.get_by_role('button',name='Remove motion').click()
                    assert page.evaluate('window.tags')[-1]==['design','classic'],mode
                    page.evaluate('async()=>{await window.unmount();}')
                    page.wait_for_function("window.disposed===1 && !document.querySelector('celrift-pagination')")
                    assert page.evaluate("""()=>{const n=window.pages.length;window.detached.dispatchEvent(new CustomEvent('change',{detail:{page:5}}));return window.pages.length===n&&!window.detached.isConnected;}"""),mode
                    assert not errors and not external and not failures,(mode,motion,errors,external,failures)
                    print('PASS '+mode+' '+motion+' production build, native input, typed custom events, array properties and teardown',flush=True)
                    page.close()
            browser.close()
    finally:server.shutdown()
