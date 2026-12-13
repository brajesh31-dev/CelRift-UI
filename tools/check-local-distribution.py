"""Private, ephemeral staging and package verification. Never publish or upload."""
import hashlib
import html
import json
import os
import re
import shutil
import subprocess
import tarfile
import tempfile
import threading
from functools import partial
from html.parser import HTMLParser
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path, PurePosixPath
from urllib.parse import unquote, urlsplit
from playwright.sync_api import sync_playwright

ROOT=Path(__file__).resolve().parents[1]
PKG=json.loads((ROOT/'package.json').read_text())
REG=json.loads((ROOT/'registry.json').read_text())
NAMES=[i['name'] for i in REG['items']]
SHA=subprocess.check_output(['git','rev-parse','HEAD'],cwd=ROOT,text=True).strip()
TRACKED=set(subprocess.check_output(['git','ls-files','-z'],cwd=ROOT).decode().rstrip('\0').split('\0'))
ROOT_FILES={'.nojekyll','index.html','favicon.svg','LICENSE','NOTICE.md','README.md','core.js','celrift-ui.js','registry.json','custom-elements.json','celrift-ui.d.ts','core.d.ts','llms.txt','package.json','SECURITY.md','CONTRIBUTING.md','CODE_OF_CONDUCT.md','SUPPORT.md'}
DIRS=set(NAMES)|{'gallery','making-of','art','skills','docs','site','types'}
RUNTIME=['core.js','skills/celrift-ui/core.js','celrift-ui.js',*[f'site/components-{i}.js' for i in range(1,7)],*[f'{n}/{n}.js' for n in NAMES]]
REVIEW=json.loads((ROOT/'docs/release-rights-inventory.json').read_text(encoding='utf-8'))
REVIEW_PATHS=[item['path'] for item in REVIEW['assetAndToolReview']]
def ck(ok,msg):
    assert ok,msg
    print('PASS',msg,flush=True)
def digest(data):
    return hashlib.sha256(data).hexdigest()
def manifest(paths,root):
    return [{'path':p,'bytes':(root/p).stat().st_size,'sha256':digest((root/p).read_bytes())} for p in sorted(paths)]
def run(args,cwd=ROOT):
    return subprocess.check_output(args,cwd=cwd,text=True,stderr=subprocess.STDOUT)
def actual(root):
    return {p.relative_to(root).as_posix() for p in root.rglob('*') if p.is_file()}
class Links(HTMLParser):
    def __init__(self):
        super().__init__();self.targets=[]
    def handle_starttag(self,tag,attrs):
        for key,value in attrs:
            if key in ('href','src') and value:
                self.targets.append(value)
def html_links(stage,paths):
    missing=[]
    for name in paths:
        if not name.endswith('.html'):continue
        parser=Links();parser.feed((stage/name).read_text())
        for value in parser.targets:
            u=urlsplit(value)
            if u.scheme or u.netloc or not u.path:continue
            target=(stage/name).parent/unquote(u.path)
            if u.path.startswith('/'):
                target=stage/unquote(u.path.lstrip('/'))
            if not target.resolve().is_relative_to(stage.resolve()):
                missing.append((name,value,'outside stage'));continue
            if target.is_dir():target=target/'index.html'
            if not target.is_file():missing.append((name,value,'missing'))
    ck(not missing,'local static HTML src/href targets: '+str(missing))
def browser_check(root,mode):
    directory=root.parent if mode=='stage' else root
    server=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=str(directory)))
    threading.Thread(target=server.serve_forever,daemon=True).start()
    origin=f'http://127.0.0.1:{server.server_port}'
    prefix=f'/{root.name}/' if mode=='stage' else '/'
    base=origin+prefix
    try:
        with sync_playwright() as p:
            browser=p.chromium.launch()
            for width in (390,1440):
                ctx=browser.new_context(viewport={'width':width,'height':900},reduced_motion='reduce',service_workers='block')
                errors=[];failed=[];external=[];outside_stage=[]
                def route(r):
                    u=urlsplit(r.request.url)
                    if u.scheme in ('http','https') and (u.hostname!='127.0.0.1' or u.port!=server.server_port):
                        external.append(u.hostname);r.abort()
                    elif u.scheme in ('http','https') and not u.path.startswith(prefix):
                        outside_stage.append(u.path);r.abort()
                    else:r.continue_()
                ctx.route('**/*',route)
                page=ctx.new_page()
                page.on('pageerror',lambda e:errors.append(str(e)))
                page.on('response',lambda response:failed.append(response.url) if response.url.startswith(base) and response.status>=400 else None)
                page.goto(base,wait_until='load')
                page.wait_for_function("names=>names.every(n=>document.querySelector('celrift-'+n)?.ready&&customElements.get('celrift-'+n))",arg=NAMES)
                ck(page.evaluate("window.CelRiftFX?.version===2"),f'{mode} {width}: shared CelRiftFX engine')
                if mode=='stage':
                    ck(page.evaluate("document.querySelectorAll('#grid-v1>.card,#grid-v2>.card').length===61"),f'{mode} {width}: all 61 demos')
                    for n in NAMES:
                        page.goto(base+n+'/',wait_until='load')
                        page.wait_for_function("n=>document.querySelector('celrift-'+n)?.ready",arg=n)
                        ck(page.locator('.detail-install [download]').get_attribute('href')==n+'.js',f'{mode} {width}: {n} route and download')
                else:
                    ck(page.evaluate("document.querySelector('celrift-slider').valueAsNumber===30"),f'{mode} {width}: module consumer initial value')
                    page.evaluate("document.querySelector('celrift-slider').value=42")
                    ck(page.evaluate("document.querySelector('celrift-slider').valueAsNumber===42"),f'{mode} {width}: module consumer setter')
                    page.goto(base+'standalone.html',wait_until='load')
                    page.wait_for_function("document.querySelector('celrift-button')?.ready")
                    ck(page.evaluate("typeof document.querySelector('celrift-button').done==='function'"),f'{mode} {width}: installed standalone button')
                ck(not errors and not failed and not external and not outside_stage,f'{mode} {width}: no page errors, HTTP failures or requests outside {prefix} {errors} {failed} {external} {outside_stage}')
                ctx.close()
            browser.close()
    finally:server.shutdown()

ck(PKG.get('private') is True,'package publication guard retained')
ck(len(NAMES)==60,'60 registry components')
with tempfile.TemporaryDirectory(prefix='celrift-local-review-') as tmp:
    tmp=Path(tmp)
    stage=tmp/'stage'/'CelRift-UI';stage.mkdir(parents=True)
    staged={p for p in TRACKED if p in ROOT_FILES or p.split('/')[0] in DIRS}
    ck(ROOT_FILES<=staged,'required root stage files')
    for name in staged:
        source=ROOT/name
        assert source.is_file() and not source.is_symlink(),name
        target=stage/name;target.parent.mkdir(parents=True,exist_ok=True);shutil.copy2(source,target)
    ck(actual(stage)==staged,'stage exact tracked allowlist; no extra files')
    source_manifest=manifest(staged,ROOT);stage_manifest=manifest(staged,stage)
    ck(source_manifest==stage_manifest,'stage byte-for-byte source manifest')
    ck(all('content="noindex, nofollow"' in (stage/p).read_text() for p in staged if p.endswith('.html')),'all staged HTML retains noindex')
    html_links(stage,staged)
    print('STAGE_MANIFEST '+json.dumps({'commit':SHA,'files':stage_manifest},separators=(',',':')),flush=True)
    browser_check(stage,'stage')

    # Pack locally only: no registry, lifecycle scripts, uploads or persistent tarballs.
    packdir=tmp/'pack';packdir.mkdir()
    metadata=json.loads(run(['npm','pack','--offline','--ignore-scripts','--json','--pack-destination',str(packdir)]))[0]
    tarpath=packdir/metadata['filename']
    # All component guides and the documentation index are explicitly allowlisted.
    ck({f'{n}/README.md' for n in NAMES}<=set(PKG['files']),'component guides explicitly allowlisted')
    expected=set(PKG['files'])|{'package.json'}
    contents={}
    with tarfile.open(tarpath,'r:gz') as tf:
        for member in tf.getmembers():
            p=PurePosixPath(member.name)
            assert not p.is_absolute() and '..' not in p.parts and p.parts[0]=='package',member.name
            assert member.isfile(),member.name
            name=PurePosixPath(*p.parts[1:]).as_posix()
            assert name not in contents,name
            contents[name]=tf.extractfile(member).read()
    ck(set(contents)==expected,'tarball exact package allowlist plus package.json: '+str(sorted(set(contents)^expected)))
    ck(all(contents[p]==(ROOT/p).read_bytes() for p in expected),'packed files byte-match source')
    ck(json.loads(contents['package.json'])['private'] is True,'packed private guard')
    ck({'LICENSE','NOTICE.md'}<=set(contents),'packed legal files present (not clearance)')
    print('PACKAGE_MANIFEST '+json.dumps({'commit':SHA,'tar_bytes':tarpath.stat().st_size,'sha256':digest(tarpath.read_bytes()),'files':[{'path':p,'bytes':len(contents[p]),'sha256':digest(contents[p])} for p in sorted(contents)]},separators=(',',':')),flush=True)
    consumer=tmp/'consumer';consumer.mkdir()
    (consumer/'package.json').write_text('{"name":"local-celrift-review","private":true,"type":"module"}')
    run(['npm','install','--offline','--ignore-scripts','--no-audit','--no-fund','--package-lock=false',str(tarpath)],consumer)
    installed=consumer/'node_modules'/'celrift-ui'
    ck(all((installed/p).read_bytes()==contents[p] for p in contents),'offline consumer install byte-matches packed files')
    (consumer/'resolve.mjs').write_text("""import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
const pkg=JSON.parse(readFileSync('./node_modules/celrift-ui/package.json','utf8'));
for(const [key,target] of Object.entries(pkg.exports)){
 const name=key==='.'?pkg.name:pkg.name+key.slice(1);
 assert.ok(import.meta.resolve(name).endsWith('/node_modules/celrift-ui/'+target.slice(2)),name);
}
console.log('PASS '+Object.keys(pkg.exports).length+' package exports resolve without SSR execution');
""")
    print(run(['node','resolve.mjs'],consumer),end='')
    markup=''.join(f'<celrift-{n}'+(' value="30"' if n=='slider' else '')+f'></celrift-{n}>' for n in NAMES)
    (consumer/'index.html').write_text('<!doctype html><html><head><meta charset="utf-8"><script type="module" src="./node_modules/celrift-ui/celrift-ui.js"></script></head><body>'+markup+'</body></html>')
    (consumer/'standalone.html').write_text('<!doctype html><html><head><script src="./node_modules/celrift-ui/button/button.js"></script></head><body><celrift-button>Local fixture</celrift-button></body></html>')
    browser_check(consumer,'package')
    terms = [(ROOT/name).read_text(encoding='utf-8').strip() for name in ('LICENSE','NOTICE.md')]
    missing = [path for path in RUNTIME if not all(term in (ROOT/path).read_text(encoding='utf-8') for term in terms)]
    registry_missing=[i['name'] for i in REG['items'] if not any(f['path']=='NOTICE.md' for f in i['files'])]
    ck(REVIEW['declaration']['author']==PKG['author'],'package author matches source declaration')
    report={'commit':SHA,'private':PKG['private'],'source_status':REVIEW['status'],
            'runtime_notice_markers_missing':missing,'registry_entries_missing_notice_delivery':registry_missing,
            'review_paths_in_stage':[p for p in REVIEW_PATHS if p in staged],
            'review_paths_in_package':[p for p in REVIEW_PATHS if p in expected]}
    print('NOTICE_REPORT '+json.dumps(report,separators=(',',':')),flush=True)
    ck(not missing and not registry_missing,'license and notice delivered')
print('PASS temporary stage, tarball and consumer removed; no upload or publication',flush=True)
