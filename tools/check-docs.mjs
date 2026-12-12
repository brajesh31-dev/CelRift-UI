import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { join, resolve, relative, isAbsolute, dirname } from 'node:path';
import { root } from './project.mjs';

const guides = ["ARCHITECTURE.md","INSTALLATION.md","GETTING-STARTED.md","DEVELOPMENT.md","ANIMATION-ENGINE.md","COMPONENT-SYSTEM.md","BUILD-SYSTEM.md","THEMING.md","PERFORMANCE.md","INTEGRATION.md","DEPLOYMENT.md","TROUBLESHOOTING.md","COMPATIBILITY.md","FAQ.md","ROADMAP.md"];
const read = p => readFileSync(join(root,p),'utf8');
const index = read('docs/README.md');
const all = [...guides.map(n=>'docs/'+n),'docs/README.md','docs/COMPONENT-API.md','docs/ENGINE-API.md','CONTRIBUTING.md','SECURITY.md','CODE_OF_CONDUCT.md','SUPPORT.md','docs/RELEASE-BLOCKERS.md','docs/VERIFICATION.md','docs/FRAMEWORKS.md','docs/TYPESCRIPT-API.md','docs/CLASSIC-CHOREOGRAPHY.md','docs/LOCAL-ARTIFACTS.md','docs/TESTING.md','docs/RUNTIME-HARDENING.md','docs/SHOWCASE.md'];
let links = 0;
for(const n of guides) assert.ok(index.includes(']('+n+')'),'Missing guide index entry: '+n);
for(const p of all){
  const md=read(p);
  assert.ok(/^# [^\n]+\n/.test(md),p+': missing title');
  if(guides.some(n=>p==='docs/'+n)) assert.ok(md.split(/\s+/).length>=180,p+': too short');
  const fenceLines=md.split('\n').filter(line=>/^\s*~~~/.test(line));
  assert.equal(fenceLines.length%2,0,p+': unbalanced code fences');
  const prose=md.replace(/^~~~[^\n]*\n[\s\S]*?^~~~\s*$/gm,'');
  for(const m of prose.matchAll(/\]\(([^)\s]+)\)/g)){
    const target=m[1];
    if(/^https?:\/\//.test(target))continue;
    const full=resolve(root,dirname(p),target);
    const rel=relative(root,full);
    assert.ok(!isAbsolute(rel)&&!rel.startsWith('..')&&existsSync(full)&&statSync(full).isFile(),p+': invalid local link '+target);
    links++;
  }
}
assert.ok(read('README.md').includes('](docs/README.md)'));
assert.equal(JSON.parse(read('package.json')).private,true);
assert.ok(read('index.html').includes('content="noindex, nofollow"'));
console.log('PASS: '+guides.length+' technical guides, index and verification record; '+links+' local links; documentation structure and preview guards');

/* Validate the draft locally; never write repository settings. */
const metadata = JSON.parse(read('docs/repository-metadata-draft.json'));
const packageMeta = JSON.parse(read('package.json'));
const registryMeta = JSON.parse(read('registry.json'));
assert.equal(metadata.status,'draft-not-applied','About draft must not imply application');
assert.equal(metadata.repository,packageMeta.repository.url.split('github.com/').pop().replace(/\.git$/, ''));
assert.equal(metadata.homepage,packageMeta.homepage,'About vs package homepage');
assert.equal(metadata.homepage,registryMeta.homepage,'About vs registry homepage');
assert.ok(read('index.html').includes('<link rel="canonical" href="'+metadata.homepage+'">'),'About vs HTML canonical');
assert.ok(metadata.description.length>0&&metadata.description.length<=350,'Description length');
assert.ok(metadata.description.includes('development preview')&&metadata.description.includes(registryMeta.items.length+' anime-inspired'),'Description scope');
assert.equal(metadata.topics.length,20,'Reviewed topic inventory');
assert.equal(new Set(metadata.topics).size,metadata.topics.length,'Unique topics');
assert.ok(metadata.topics.every(t=>/^[a-z0-9][a-z0-9-]{0,49}$/.test(t)),'Topic syntax');
assert.deepEqual(metadata.applicationGates,['authorized-repository-settings-write','live-homepage-verification']);
assert.equal(packageMeta.private,true);
assert.ok(read('index.html').includes('content="noindex, nofollow"'));
console.log('PASS: draft description, 20 topics, matching canonical homepage and repository settings safeguards; no settings writes');

const apiContract=JSON.parse(read('docs/api-contract.json'));
assert.deepEqual(apiContract.components.map(c=>c.name).sort(),registryMeta.items.map(c=>c.name).sort(),'API inventory matches registry');
for(const c of apiContract.components){
  for(const key of ['observedAttributes','properties','methods','events']) assert.ok(Array.isArray(c[key])&&new Set(c[key]).size===c[key].length,c.name+' '+key);
  assert.ok(read('docs/COMPONENT-API.md').includes('../'+c.name+'/README.md'),c.name+' API link');
}
for(const path of ['CONTRIBUTING.md','SECURITY.md','CODE_OF_CONDUCT.md','SUPPORT.md','.github/ISSUE_TEMPLATE/bug_report.md','.github/pull_request_template.md']) assert.ok(existsSync(join(root,path)),path+' community file missing');
console.log('PASS: 60 API contract entries, engine reference and community/security document inventory');

const rightsReview=JSON.parse(read('docs/release-rights-inventory.json'));
assert.equal(rightsReview.status,'author-declared');
assert.equal(rightsReview.declaration.author,packageMeta.author);
assert.equal(rightsReview.declaration.assetAndToolCount,rightsReview.assetAndToolReview.length);
assert.equal(rightsReview.noticeDeliveryCleared,true);
assert.equal(rightsReview.assetAndToolReview.length,22);
assert.equal(rightsReview.runtimeScriptsForReview.length,69);
assert.equal(rightsReview.registryEntriesForReview.length,60);
for(const f of [...rightsReview.assetAndToolReview,...rightsReview.runtimeScriptsForReview,...rightsReview.otherReviewPaths]) assert.ok(existsSync(join(root,f.path)),'Missing rights-review path '+f.path);
console.log('PASS: author declaration and notice inventory');
