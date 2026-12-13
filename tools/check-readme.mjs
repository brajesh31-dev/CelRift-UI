import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { resolve, relative, isAbsolute, join } from 'node:path';
import { root, NAMES } from './project.mjs';

const read = path => readFileSync(join(root,path),'utf8');
const md = read('README.md');
const prose = md.replace(/^\x60{3}[^\n]*\n[\s\S]*?^\x60{3}\s*$/gm,'');
const slugs = new Set([...prose.matchAll(/^#{1,6} (.+)$/gm)].map(m=>m[1].toLowerCase().replace(/[^a-z0-9 -]/g,'').replace(/ /g,'-')));
const rows = [...prose.matchAll(/^\| \[[^\]]+\]\(([a-z0-9-]+)\/index\.html\) \| \x60celrift-([a-z0-9-]+)\x60 \| [^|]+ \| \[API\]\(([a-z0-9-]+)\/README\.md\) \|$/gm)];
assert.equal(rows.length,NAMES.length,'Every component must appear once');
assert.deepEqual(rows.map(m=>m[1]).sort(),[...NAMES].sort(),'Catalog inventory');
for(const m of rows) assert.ok(m[1]===m[2]&&m[1]===m[3],'Catalog route/tag mismatch');
let links=0;
for(const m of prose.matchAll(/\]\(([^)\s]+)\)/g)){
  const target=m[1];
  if(/^https?:\/\//.test(target))continue;
  if(target.startsWith('#')){assert.ok(slugs.has(target.slice(1)),'Missing section: '+target);links++;continue;}
  const path=resolve(root,target.split('#')[0]);
  const rel=relative(root,path);
  assert.ok(!isAbsolute(rel)&&!rel.startsWith('..')&&existsSync(path)&&statSync(path).isFile(),'Missing local file: '+target);
  links++;
}
assert.ok(md.includes('Development preview')&&md.includes('private publication guard')&&md.includes('Not published to npmjs.com')&&md.includes('/releases/tag/v')&&md.includes('/packages/npm/package/celrift-ui'),'Preview scope missing');
assert.ok(md.includes('](LICENSE)')&&md.includes('](NOTICE.md)'),'License or notice link missing');
assert.equal(JSON.parse(read('package.json')).private,true);
assert.ok(read('index.html').includes('content="noindex, nofollow"'));
for(const m of md.matchAll(/<script (?:type="module" )?src="\.\/([^"]+)"/g)){
  assert.ok(existsSync(join(root,m[1])),'Missing integration script: '+m[1]);
}
console.log('PASS: '+rows.length+' catalog rows, '+links+' local/section links, integration script paths, notice links and preview guards');

for(const asset of ['hero.svg','badges.svg','motion-studies.svg']) {
  const p='docs/visuals/'+asset;
  assert.ok(md.includes(']('+p+')'),'Missing README visual '+p);
  assert.ok(read(p).includes('<title') && read(p).includes('<svg'),'Missing accessible visual title '+p);
  assert.ok(JSON.parse(read('package.json')).files.includes(p),'Visual missing from package '+p);
}
assert.ok(md.includes('](docs/REGISTRY.md)'),'Missing registry guide');
console.log('PASS: three branded visual assets and registry documentation links');
