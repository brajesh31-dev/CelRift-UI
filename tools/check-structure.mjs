import assert from 'node:assert/strict';
import { readFileSync, existsSync, statSync, readdirSync } from 'node:fs';
import { join, dirname, resolve, relative, isAbsolute } from 'node:path';
import { projectFiles } from './project-files.mjs';
import { root, registry, NAMES, componentPath } from './project.mjs';
import { CANDIDATES, candidatePages, candidateScripts } from './candidates.mjs';

const read = p => readFileSync(join(root, p), 'utf8').replaceAll('\r\n', '\n');
const regular = p => existsSync(join(root,p)) && statSync(join(root,p)).isFile();
const sameSet = (a,b,label) => {
  assert.equal(new Set(a).size,a.length,label + ': duplicate entries');
  assert.deepEqual([...a].sort(),[...b].sort(),label);
};
const tracked = projectFiles();
const portablePaths = new Map();
const trackedPaths = new Set(tracked.map(entry => entry.path));
const localOutput = /(^|\/)(node_modules|\.venv|__pycache__|dist|coverage|playwright-report|test-results|\.pytest_cache|\.vercel)(\/|$)|\.(?:log|tgz|pyc)$/i;
for (const {mode,path} of tracked) {
  assert.ok(mode === undefined || mode==='100644'||mode==='100755','Unexpected tracked file mode: '+path+' ('+mode+')');
  assert.ok(!localOutput.test(path),'Tracked local build/dependency output: '+path);
  const parts=path.split('/');
  for(let i=1;i<=parts.length;i++){
    const original=parts.slice(0,i).join('/');
    const key=original.normalize('NFC').toLowerCase();
    assert.ok(!portablePaths.has(key)||portablePaths.get(key)===original,
      'Case/Unicode path collision: '+portablePaths.get(key)+' vs '+original);
    portablePaths.set(key,original);
  }
}
const safeTrackedFile = (path,label) => {
  assert.ok(typeof path==='string' && path.length>0 && !path.includes('\\') &&
    !isAbsolute(path) && path.split('/').every(part=>part && part!=='.' && part!=='..'),
    label+': unsafe path '+path);
  assert.ok(trackedPaths.has(path)&&regular(path),label+': missing tracked regular file '+path);
};
const pkg = JSON.parse(read('package.json'));
assert.equal(new Set(pkg.files).size,pkg.files.length,'Duplicate package allowlist path');
for (const path of pkg.files) safeTrackedFile(path,'Package allowlist');
for (const [key,target] of Object.entries(pkg.exports)) {
  assert.ok(typeof target==='string'&&target.startsWith('./'),'Invalid export target: '+key);
  const path=target.slice(2);
  safeTrackedFile(path,'Package export '+key);
  assert.ok(pkg.files.includes(path),'Export absent from package allowlist: '+key);
}
for (const item of registry.items) for(const file of item.files) safeTrackedFile(file.path,'Registry '+item.name);
console.log('PASS: '+tracked.length+' project files, portable paths, package allowlist and export integrity');
// Verify the entire candidate directory without adding unfinished entries to exports.
const expectedCandidates=['phase-f/README.md','phase-f/inventory.json',...candidatePages,...candidateScripts,...CANDIDATES.map(n=>'phase-f/'+n+'.d.ts')];
sameSet([...trackedPaths].filter(p=>p.startsWith('phase-f/')),expectedCandidates,'Candidate inventory');
for(const path of expectedCandidates)safeTrackedFile(path,'Phase F candidate');
for(const n of CANDIDATES){
  assert.ok(read('phase-f/'+n+'.js').includes("fx.define('celrift-"+n+"'"),n+' candidate registration');
  assert.ok(read('phase-f/'+n+'.d.ts').includes("'celrift-"+n+"'"),n+' candidate declaration');
}
assert.ok(!pkg.files.some(p=>p.startsWith('phase-f/')),'Candidate unexpectedly packaged');
console.log('PASS: '+CANDIDATES.length+' complete candidate source/type/demo triplets; package isolation');
const dirs = readdirSync(root,{withFileTypes:true})
  .filter(e => e.isDirectory() && regular(e.name + '/' + e.name + '.js')).map(e=>e.name);
sameSet(dirs,NAMES,'Component directories vs registry');
for (const item of registry.items) {
  const n=item.name,p=componentPath(n);
  for(const path of [p,n+'/README.md',n+'/index.html']) assert.ok(regular(path),'Missing '+path);
  sameSet(item.files.map(f=>f.path),[p,'LICENSE','NOTICE.md'],n+' registry paths');
  assert.equal(pkg.exports['./'+n],'./'+p,n+' package export');
  assert.ok(pkg.files.includes(p),n+' package allowlist');
  assert.ok(read(p).includes("fx.define('celrift-"+n+"'"),n+' registration');
  assert.ok(read(n+'/index.html').includes(n+'.js'),n+' demo script');
}
sameSet(Object.keys(pkg.exports),['.','./core',...NAMES.map(n=>'./'+n)],'Package export inventory');
assert.equal(pkg.exports['.'],'./celrift-ui.js');
assert.equal(pkg.exports['./core'],'./core.js');
assert.equal(pkg.main,'./celrift-ui.js');
assert.equal(pkg.private,true,'Publication must stay disabled during development');
const entryImports=[...read('celrift-ui.js').matchAll(/^\s*import\s+['"]\.\/([^'"]+)['"]\s*;/gm)].map(m=>m[1]);
assert.deepEqual(entryImports,['core.js','site/components-1.js','site/components-2.js','site/components-3.js'],'Full-library shared-engine import order');
for(const path of entryImports) assert.ok(pkg.files.includes(path),'Full-library import absent from package: '+path);
const home=read('index.html');
const scripts=[...home.matchAll(/<script\s+src=["']\.\/([^"']+)["']/g)].map(m=>m[1]);
assert.deepEqual(scripts,['core.js','site/components-1.js','site/components-2.js','site/components-3.js'],'Gallery shared engine and bundle order');
const demos=[...home.matchAll(/\{\s*id:\s*['"]([a-z0-9-]+)['"],\s*name:/g)].map(m=>m[1]);
sameSet([...new Set(demos)],NAMES,'Gallery component inventory');
assert.equal(demos.length,NAMES.length+1,'Expected one extra button variant demo');
assert.equal(demos.filter(n=>n==='button').length,2,'Button variant demos');
assert.equal(read('skills/celrift-ui/core.js'),read('core.js'),'Skill core synchronization');

const pages=['index.html','gallery/index.html','making-of/lettering.html','skills/celrift-ui/starter.html',...NAMES.map(n=>n+'/index.html'),...candidatePages];
const docs=['README.md','making-of/README.md','making-of/prompts.md',...NAMES.map(n=>n+'/README.md'),'phase-f/README.md'];
let checked=0;
function verifyLocal(from,target){
  if (!target || /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(target) || target.includes('$'+'{')) return;
  const path=target.split(/[?#]/)[0];
  if(!path)return;
  const full=resolve(root,dirname(from),decodeURIComponent(path));
  const rel=relative(root,full);
  assert.ok(!isAbsolute(rel)&&rel!=='..'&&!rel.startsWith('../'),'Escaping project: '+from+' -> '+target);
  assert.ok(existsSync(full),'Missing local reference: '+from+' -> '+target);
  if(statSync(full).isDirectory())assert.ok(existsSync(join(full,'index.html')),'Missing index: '+from+' -> '+target);
  checked++;
}
for(const p of pages){
  const html=read(p).replace(/<!--[\s\S]*?-->/g,'');
  for(const m of html.matchAll(/<(?:script|link|img|a|iframe|source)\b[^>]*?\b(?:src|href)=["']([^"']+)["']/gi))verifyLocal(p,m[1]);
}
for(const p of docs){
  const md=read(p).replace(/^(\s*)(?:\x60{3}|~{3})[^\n]*\n[\s\S]*?^\1(?:\x60{3}|~{3})[^\n]*$/gm,'');
  for(const m of md.matchAll(/\]\(([^)\s]+)\)/g))verifyLocal(p,m[1]);
}
console.log('PASS: '+NAMES.length+' component directories, exports, registry entries and imports; '+demos.length+' gallery demos; '+checked+' local references');
