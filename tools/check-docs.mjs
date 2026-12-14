import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { join, resolve, relative, isAbsolute, dirname } from 'node:path';
import { root } from './project.mjs';

const guides = ["ARCHITECTURE.md","INSTALLATION.md","GETTING-STARTED.md","DEVELOPMENT.md","ANIMATION-ENGINE.md","COMPONENT-SYSTEM.md","BUILD-SYSTEM.md","THEMING.md","PERFORMANCE.md","INTEGRATION.md","DEPLOYMENT.md","TROUBLESHOOTING.md","COMPATIBILITY.md","FAQ.md","ROADMAP.md","LETTERING-CATALOG.md"];
const read = p => readFileSync(join(root,p),'utf8');
const index = read('docs/README.md');
const all = [...guides.map(n=>'docs/'+n),'docs/README.md','docs/COMPONENT-API.md','docs/ENGINE-API.md','CONTRIBUTING.md','SECURITY.md','CODE_OF_CONDUCT.md','SUPPORT.md','docs/RELEASE-BLOCKERS.md','docs/VERIFICATION.md','docs/FRAMEWORKS.md','docs/TYPESCRIPT-API.md','docs/CLASSIC-CHOREOGRAPHY.md','docs/LOCAL-ARTIFACTS.md','docs/TESTING.md','docs/RUNTIME-HARDENING.md','docs/SHOWCASE.md','docs/REGISTRY.md'];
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
    const split=target.indexOf('#');
    const file=split<0?target:target.slice(0,split);
    const fragment=split<0?'':decodeURIComponent(target.slice(split+1));
    const full=file?resolve(root,dirname(p),decodeURIComponent(file)):resolve(root,p);
    const rel=relative(root,full);
    assert.ok(!isAbsolute(rel)&&!rel.startsWith('..')&&existsSync(full)&&statSync(full).isFile(),p+': invalid local link '+target);
    if(fragment){
      const dest=readFileSync(full,'utf8');
      const slug=text=>text.toLowerCase().replace(/[^\p{L}\p{N}_ -]/gu,'').trim().replace(/ +/g,'-');
      const headings=[...dest.matchAll(/^#{1,6} +(.+)$/gm)].map(match=>slug(match[1]));
      const identifiers=[...dest.matchAll(/\bid=["']([^"']+)["']/g)].map(match=>match[1]);
      assert.ok(headings.includes(fragment)||identifiers.includes(fragment),p+': missing local fragment '+target);
    }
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

/* Prevent documentation drift when the catalog or shared delivery changes. */
const componentCount=registryMeta.items.length;
assert.ok(index.includes('](REGISTRY.md)'),'Missing registry guide index entry');
assert.ok(read('docs/REGISTRY.md').includes('tools/check-registry-install.py'),'Registry installer test undocumented');
const bundleCount=Math.ceil(componentCount/10);
const demoCount=componentCount+1;
const currentReadme=read('README.md');
assert.ok(currentReadme.includes('**'+componentCount+' controls**'),'README component count');
assert.ok(currentReadme.includes('**'+demoCount+' demos**'),'README demo count');
assert.ok(read('docs/ARCHITECTURE.md').includes(componentCount+' custom elements with '+demoCount+' gallery demos'),'Architecture count');
assert.ok(read('docs/COMPONENT-SYSTEM.md').includes('contains '+componentCount+' items'),'Component system inventory');
assert.ok(read('docs/ROADMAP.md').includes('all '+componentCount+' components'),'Roadmap inventory');
assert.ok(read('docs/AI-INTEGRATION.md').includes(componentCount+' component tags'),'AI guide inventory');
assert.ok(read('docs/ARCHITECTURE.md').includes('six generated bundles') && bundleCount===6,'Architecture bundle count');
for(const filename of ['llms.txt','llms-full.txt']){
  const context=read(filename);
  assert.ok(context.includes('('+componentCount+' standalone files)'),'AI context component count');
  for(const item of registryMeta.items) assert.ok(context.includes('/'+item.name+'/'+item.name+'.js)'),'Missing AI context script '+item.name);
}
const fullApi=[...read('llms-full.txt').matchAll(/^## celrift-([a-z0-9-]+)$/gm)].map(m=>m[1]);
assert.deepEqual(fullApi.sort(),registryMeta.items.map(item=>item.name).sort(),'Full AI API inventory');
console.log('PASS: README, engineering guides and AI context agree with all '+componentCount+' registry entries and '+demoCount+' demos');

// The human-readable event table is a checked projection of the API contract.
const eventRows = apiContract.components.map(c => {
  const types=c.events.map(e => {
    assert.equal(typeof c.eventTypes?.[e],'string',c.name+' event type '+e);
    return '\x60'+e+'\x60: \x60'+c.eventTypes[e].replaceAll('\\','\\\\').replaceAll('|','\\|')+'\x60';
  });
  return '| ['+c.name+'](../'+c.name+'/README.md) | '+(types.join('; ')||'—')+' |';
});
const eventBlock=read('docs/COMPONENT-API.md').split('<!-- event-contract:start -->\n')[1]?.split('\n<!-- event-contract:end -->')[0];
assert.equal(eventBlock,['| Component | Documented event types |','| --- | --- |',...eventRows].join('\n'),'Typed event reference differs from API contract');
console.log('PASS: all '+eventRows.length+' component event reference rows match API contract');

// Require a titled guide for every registry item, not just a link in the central API table.
for (const item of registryMeta.items) {
  const path=item.name+'/README.md';
  const guide=read(path);
  assert.ok(/^# [^\n]+\n/.test(guide),path+': missing title');
  assert.ok(guide.includes('celrift-'+item.name),path+': missing element tag');
  assert.ok(!/one of (?:thirty|30) standalone/i.test(guide),path+': obsolete catalog size');
  assert.ok(!/registry installation[^\n]*(?:not yet been verified|not yet verified)/i.test(guide),path+': obsolete registry verification statement');
}
console.log('PASS: '+registryMeta.items.length+' component guide titles and element tags');

// Version alignment across the source candidate and public GitHub distribution.
const candidateVersion=packageMeta.version;
assert.ok(/^\d+\.\d+\.\d+$/.test(candidateVersion),'Invalid stable target version');
assert.ok(read('CITATION.cff').split('\n').includes('version: '+candidateVersion),'Citation version drift');
assert.ok(read('CHANGELOG.md').split('\n').includes('## '+candidateVersion),'Version changelog missing');
assert.ok(read('README.md').includes('/releases/tag/v'+candidateVersion+ ')')||read('README.md').includes('**Release candidate: `v'+candidateVersion+'`.'),'README must distinguish the candidate from the published release');
assert.ok(read('docs/INSTALLATION.md').includes('celrift-ui-'+candidateVersion+'.tgz'),'Installation example version drift');
assert.equal(packageMeta.private,true,'Publication must stay guarded');
console.log('PASS: stable target '+candidateVersion+' synchronized; checkout package remains private');
