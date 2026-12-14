"""Compare baseline and optimized gallery in the same Chromium process.
Optionally set BASELINE_DIR to a comparison checkout.
Without it, benchmark only the current gallery and compare its static payload with current standalone scripts.
Measurements are local lab observations, not field metrics or Lighthouse scores.
"""
import json, os, threading, statistics, re, gzip
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT=Path(__file__).resolve().parents[1]
BASE=Path(os.environ['BASELINE_DIR']).resolve() if os.environ.get('BASELINE_DIR') else None
servers=[]
def serve(path):
    s=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=str(path)))
    servers.append(s)
    threading.Thread(target=s.serve_forever,daemon=True).start()
    return f'http://127.0.0.1:{s.server_port}/'
def scripts(root, paths=None):
    if paths is None:
        paths=re.findall(r'<script\s+src=["\']\./([^"\']+)["\']', (root/'index.html').read_text())
    if len(paths)!=len(set(paths)):
        raise AssertionError('Duplicate external script paths: '+str(paths))
    payloads=[(root/x).read_bytes() for x in paths]
    return {'requests':len(paths),'bytes':sum(map(len,payloads)),
            'gzip_estimate_bytes':sum(len(gzip.compress(data,compresslevel=9,mtime=0)) for data in payloads),
            'paths':paths}
def ck(ok,msg):
    assert ok,msg
    print('PASS',msg,flush=True)
try:
    after=scripts(ROOT)
    standalone=[item['name']+'/'+item['name']+'.js' for item in json.loads((ROOT/'registry.json').read_text())['items']]
    before=scripts(BASE) if BASE else scripts(ROOT,standalone)
    comparison_kind='comparison_checkout' if BASE else 'current_standalone_static_only'
    lettering_path='site/lettering-extension.js'
    expansion_path='site/lettering-expansion.js'
    engine_paths=[name for name in after['paths'] if name not in {lettering_path,expansion_path}]
    ck(engine_paths==['core.js',*[f'site/components-{i}.js' for i in range(1,7)]]
       and all(path in after['paths'] for path in [lettering_path,expansion_path]) and (BASE is not None or before['requests']==60),
       'unchanged seven engine scripts for sixty components and two bounded gallery-only lettering scripts')
    ck((ROOT/lettering_path).stat().st_size<=20_480,'lettering appendix remains under 20 KiB')
    ck((ROOT/expansion_path).stat().st_size<=12_288,'120-specimen expansion data remains under 12 KiB')
    ck(after['bytes']<before['bytes']*.35,'script byte budget below 35% of comparison payload')
    urls={'before':serve(BASE),'after':serve(ROOT)} if BASE else {'after':serve(ROOT)}
    print('COMPARISON_KIND '+comparison_kind,flush=True)
    results={k:[] for k in urls}
    with sync_playwright() as p:
        browser=p.chromium.launch(**({'executable_path':os.environ['CHROME']} if os.environ.get('CHROME') else {}))
        for width,height in [(1440,900),(390,844)]:
            for trial in range(3):
                for key in ((['before','after'] if trial%2==0 else ['after','before']) if BASE else ['after']):
                    ctx=browser.new_context(viewport={'width':width,'height':height},reduced_motion='reduce')
                    page=ctx.new_page()
                    session=ctx.new_cdp_session(page)
                    session.send('Performance.enable')
                    session.send('Network.enable')
                    session.send('Network.setCacheDisabled',{'cacheDisabled':True})
                    errors=[]
                    page.on('pageerror',lambda e:errors.append(str(e)))
                    page.goto(urls[key],wait_until='load')
                    page.wait_for_function("n=>document.querySelectorAll('#grid-v1>.card,#grid-v2>.card').length===n",arg=61 if key=='after' else len(json.loads((BASE/'registry.json').read_text())['items'])+1)
                    metrics={m['name']:m['value'] for m in session.send('Performance.getMetrics')['metrics']}
                    nav=page.evaluate("performance.getEntriesByType('navigation')[0].toJSON()")
                    # Raw decoded resource bytes; local HTTP has no compression.
                    resources=page.evaluate("performance.getEntriesByType('resource').filter(r=>r.initiatorType==='script').map(r=>({url:r.name,bytes:r.decodedBodySize}))")
                    row={'width':width,'trial':trial+1,'load_ms':round(nav['loadEventEnd'],2),'script_ms':round(metrics.get('ScriptDuration',0)*1000,2),'task_ms':round(metrics.get('TaskDuration',0)*1000,2),'heap_bytes':round(metrics.get('JSHeapUsedSize',0)),'script_bytes':sum(r['bytes'] for r in resources),'script_requests':len(resources)}
                    expected=before if key=='before' else after
                    ck(row['script_requests']==expected['requests'] and row['script_bytes']==expected['bytes'],
                       f'{key} {width} trial {trial+1}: measured script count and decoded bytes match files')
                    ck(sorted(r['url'].removeprefix(urls[key]) for r in resources)==sorted(expected['paths']),
                       f'{key} {width} trial {trial+1}: exact expected script resource paths')
                    results[key].append(row)
                    ck(not errors,f'{key} {width} trial {trial+1}: no browser exceptions')
                    if key=='after' and trial==0:
                        ck(page.locator('.sfx-chip canvas').count()==208,'all lettering placeholders retained')
                        ck(page.locator('.sfx-chip[data-painted=true]').count()==0,'offscreen lettering does not bake during initial load')
                        ck(page.evaluate("Object.keys(CelRiftFX.words).length===38"),'supplemental lettering does not register before the gallery is reached')
                        page.locator('[data-filter=sfx]').click()
                        page.locator('#effects').scroll_into_view_if_needed()
                        page.wait_for_function("document.querySelectorAll('.sfx-chip[data-painted=true]').length>0")
                        ck(page.locator('.sfx-chip[data-painted=true]').count()>0,'lettering previews paint on demand')
                        page.locator('.sfx-chip').last.scroll_into_view_if_needed()
                        page.wait_for_function("document.querySelector('.sfx-chip:last-child').dataset.painted==='true'")
                        ck(page.locator('.sfx-chip').last.get_attribute('data-painted')=='true','last lettering preview paints when scrolled into view')
                    ctx.close()
        browser.close()
    medians={}
    for width in [1440,390]:
        medians[str(width)]={k:{metric:round(statistics.median([row[metric] for row in rows if row['width']==width]),2) for metric in ['load_ms','script_ms','task_ms','heap_bytes','script_bytes','script_requests']} for k,rows in results.items()}
    report={'baseline':before,'optimized':after,'medians':medians,'trials':results,
            'raw_reduction_percent':round(100*(1-after['bytes']/before['bytes']),2),
            'gzip_estimate_reduction_percent':round(100*(1-after['gzip_estimate_bytes']/before['gzip_estimate_bytes']),2),
            'comparison_kind':comparison_kind,
            'method':'Local uncompressed HTTP, cache disabled, reduced motion, three cold trials per viewport/version; alternate versions only when a comparison checkout exists. Without it, no comparative timing comparison is measured. Gzip is a per-file level-9 offline estimate, not a measured CDN transfer.'}
    print('PERFORMANCE_REPORT '+json.dumps(report,separators=(',',':')),flush=True)
    out=ROOT/'test-results'/'performance'
    out.mkdir(parents=True,exist_ok=True)
    (out/'comparison.json').write_text(json.dumps(report,indent=2)+'\n')
finally:
    for s in servers:s.shutdown()
