"""Install the exact local tarball with one package manager; no publication."""
import json
import os
import subprocess
import tarfile
import tempfile
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
MANAGER=os.environ.get('PACKAGE_MANAGER','npm')
COMMANDS={
    'npm':['npm','install','--offline','--ignore-scripts','--no-audit','--no-fund'],
    'pnpm':['npx','--yes','--package=pnpm@10.18.3','--','pnpm','install','--offline','--ignore-scripts','--no-frozen-lockfile'],
    'yarn':['npx','--yes','--package=yarn@1.22.22','--','yarn','install','--offline','--ignore-scripts','--non-interactive'],
    'bun':['npx','--yes','--package=bun@1.3.4','--','bun','install','--ignore-scripts','--no-progress'],
}
assert MANAGER in COMMANDS
with tempfile.TemporaryDirectory(prefix='celrift-package-manager-') as tmp:
    tmp=Path(tmp)
    meta=json.loads(subprocess.check_output(['npm','pack','--offline','--ignore-scripts','--json','--pack-destination',str(tmp)],cwd=ROOT,text=True))[0]
    tarball=tmp/meta['filename']
    app=tmp/'consumer';app.mkdir()
    (app/'package.json').write_text(json.dumps({'name':'celrift-consumer-test','private':True,'type':'module','dependencies':{'celrift-ui':'file:'+str(tarball)}}))
    subprocess.run(COMMANDS[MANAGER],cwd=app,check=True)
    installed=app/'node_modules'/'celrift-ui'
    with tarfile.open(tarball,'r:gz') as archive:
        for member in archive.getmembers():
            assert member.isfile() and member.name.startswith('package/')
            path=member.name[len('package/'):]
            assert (installed/path).read_bytes()==archive.extractfile(member).read(),path
    (app/'resolve.mjs').write_text("""import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
const pkg=JSON.parse(readFileSync('./node_modules/celrift-ui/package.json','utf8'));
assert.equal(pkg.private,true);
for (const [key,target] of Object.entries(pkg.exports)) {
 const spec=key==='.'?pkg.name:pkg.name+key.slice(1);
 const actual=new URL(import.meta.resolve(spec));
 assert.ok(actual.pathname.endsWith('/'+target.slice(2)),spec);
}
console.log('PASS '+Object.keys(pkg.exports).length+' package exports');
""")
    subprocess.run(['node','resolve.mjs'],cwd=app,check=True)
    print('PASS '+MANAGER+' local installation; all '+str(len(meta['files']))+' package files byte-match',flush=True)
