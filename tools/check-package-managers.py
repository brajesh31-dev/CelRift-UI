"""Install the exact local tarball with one package manager; no publication."""
import json
import os
import shutil
import subprocess
import tarfile
import tempfile
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
MANAGER=os.environ.get('PACKAGE_MANAGER','npm')
PINS=json.loads((ROOT/'tools/dependencies/package.json').read_text(encoding='utf-8'))
TOOLS={**PINS['dependencies'],**PINS['devDependencies']}
COMMANDS={
    'npm':['npm','install','--offline','--ignore-scripts','--no-audit','--no-fund'],
    'pnpm':['npx','--yes','--package=pnpm@'+TOOLS['pnpm'],'--','pnpm','install','--offline','--ignore-scripts','--no-frozen-lockfile'],
    'yarn':['npx','--yes','--package=yarn@'+TOOLS['yarn'],'--','yarn','install','--offline','--ignore-scripts','--non-interactive'],
    'bun':['npx','--yes','--package=bun@'+TOOLS['bun'],'--','bun','install','--ignore-scripts','--no-progress'],
}
assert MANAGER in COMMANDS
if MANAGER=='npm':
    subprocess.run(['npm','run','prepack'],cwd=ROOT,check=True)
with tempfile.TemporaryDirectory(prefix='celrift-package-manager-') as tmp:
    tmp=Path(tmp)
    meta=json.loads(subprocess.check_output(['npm','pack','--offline','--ignore-scripts','--json','--pack-destination',str(tmp)],cwd=ROOT,text=True))[0]
    tarball=tmp/meta['filename']
    app=tmp/'consumer';app.mkdir()
    (app/'package.json').write_text(json.dumps({'name':'celrift-consumer-test','private':True,'type':'module','dependencies':{'celrift-ui':'file:'+str(tarball)}}))
    subprocess.run(COMMANDS[MANAGER],cwd=app,check=True)
    installed=app/'node_modules'/'celrift-ui'
    expected=set(json.loads((ROOT/'package.json').read_text())['files'])|{'package.json'}
    seen=set()
    with tarfile.open(tarball,'r:gz') as archive:
        for member in archive.getmembers():
            assert member.isfile() and member.name.startswith('package/')
            path=member.name[len('package/'):]
            assert path in expected and path not in seen,path
            seen.add(path)
            data=archive.extractfile(member).read()
            assert (installed/path).read_bytes()==data==(ROOT/path).read_bytes(),path
    assert seen==expected,sorted(seen^expected)
    pkg=json.loads((installed/'package.json').read_text())
    assert pkg['private'] is True
    assert len(pkg['exports'])==62
    assert not any(pkg.get(key) for key in ('dependencies','optionalDependencies','peerDependencies','devDependencies'))
    assert not any(key in pkg.get('scripts',{}) for key in ('preinstall','install','postinstall'))
    assert all((installed/path).is_file() for path in ('README.md','LICENSE','NOTICE.md','CHANGELOG.md','favicon.svg','custom-elements.json','types/elements.d.ts'))
    for target in pkg['exports'].values():
        assert (installed/target).is_file(),target
        assert (installed/target.removesuffix('.js')).with_suffix('.d.ts').is_file(),target
    (app/'resolve.mjs').write_text("""import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
const pkg=JSON.parse(readFileSync('./node_modules/celrift-ui/package.json','utf8'));
assert.equal(pkg.private,true);
for (const [key,target] of Object.entries(pkg.exports)) {
 const spec=key==='.'?pkg.name:pkg.name+key.slice(1);
 const actual=new URL(import.meta.resolve(spec));
 assert.ok(actual.pathname.endsWith('/'+target.slice(2)),spec);
}
for (const path of ['/package.json','/site/components-1.js','/tools/build.mjs','/button/button.js']) {
 assert.throws(()=>import.meta.resolve(pkg.name+path), {code:'ERR_PACKAGE_PATH_NOT_EXPORTED'},path);
}
console.log('PASS '+Object.keys(pkg.exports).length+' package exports and private subpath boundaries');
""")
    subprocess.run(['node','resolve.mjs'],cwd=app,check=True)
    # Compile in the disposable installed consumer, never via repository self-resolution.
    # The pinned compiler is test tooling only; it is not a runtime dependency.
    if MANAGER=='npm':
        for name in ('type-consumer.mts','type-contract.mts'):
            shutil.copy2(ROOT/'tools'/name,app/name)
        for mode,module in (('NodeNext','NodeNext'),('Bundler','ESNext')):
            subprocess.run(['npx','--yes','--package=typescript@'+TOOLS['typescript'],'--','tsc',
                '--noEmit','--strict','--target','ES2022','--module',module,
                '--moduleResolution',mode,'type-consumer.mts','type-contract.mts'],cwd=app,check=True)
            print('PASS installed tarball TypeScript contracts ('+mode+')',flush=True)
    print('PASS '+MANAGER+' local installation; all '+str(len(meta['files']))+' package files byte-match',flush=True)
