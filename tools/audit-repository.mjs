// Read-only inventory and syntax audit for the tracked checkout.
// Run from any directory: node tools/audit-repository.mjs
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { execFileSync, spawnSync } from 'node:child_process';
import { readFileSync, lstatSync } from 'node:fs';
import { basename, extname, join } from 'node:path';
import { root } from './project.mjs';
import { projectFiles } from './project-files.mjs';

const files = projectFiles().sort((a,b)=>a.path.localeCompare(b.path));
const extensions = {};
const syntax = { javascript: 0, json: 0, python: 0, shell: 0 };
const hashes = new Map();
const sinks = [];
const textSources = new Map();
const errors = [];
// Reject obsolete API namespaces in executable browser sources, not legal notices.
const obsoleteNamespace = new RegExp(['sa','kuga'].join('') + '(?:FX|[-:])','i');
let bytes = 0;
const textTypes = new Set(['.js','.mjs','.ts','.mts','.py','.sh','.html','.css','.json','.md','.txt','.svg','.yml','.yaml','.cff','(extensionless)']);
function parse(kind,file,path) {
  const options={cwd:root,encoding:'utf8',timeout:30000,shell:false};
  const result=kind==='node' ? spawnSync(process.execPath,['--check',file],options)
    : kind==='python' ? spawnSync('python3',['-c','import ast, pathlib, sys; p=pathlib.Path(sys.argv[1]); ast.parse(p.read_text(encoding="utf-8"),filename=str(p))',file],options)
    : spawnSync('bash',['-n','--',file],options);
  if(result.error || result.status!==0) errors.push(path+': '+kind+' syntax check failed');
}
for(const {path,mode} of files) {
  const file=join(root,path);
  const stat=lstatSync(file);
  assert.ok(stat.isFile()&&!stat.isSymbolicLink(),path+': not a regular file');
  assert.ok(!mode || ['100644','100755'].includes(mode),path+': unexpected mode');
  const data=readFileSync(file);
  const ext=extname(path).toLowerCase() || '(extensionless)';
  extensions[ext]=(extensions[ext]||0)+1;
  bytes+=data.length;
  const digest=createHash('sha256').update(data).digest('hex');
  if(data.length) {
    if(!hashes.has(digest)) hashes.set(digest,[]);
    hashes.get(digest).push(path);
  }
  if(textTypes.has(ext)) {
    let source;
    try { source=new TextDecoder('utf-8',{fatal:true}).decode(data); }
    catch { errors.push(path+': invalid UTF-8'); continue; }
    if(source.includes('\0')) errors.push(path+': NUL in text');
    textSources.set(path, source);
    if(ext==='.js' && !path.startsWith('tools/') && obsoleteNamespace.test(source)) errors.push(path+': obsolete runtime namespace');
    if(['.js','.mjs','.html'].includes(ext)) {
      // Inventory only: generated blocks and constant markup can be legitimate.
      const hits=[...source.matchAll(/\b(?:innerHTML|outerHTML|insertAdjacentHTML|eval\s*\(|new\s+Function\s*\(|document\.write\s*\()/g)].length;
      if(hits) sinks.push({path,hits});
    }
  }
  if(ext==='.js'||ext==='.mjs') {
    syntax.javascript++;
    parse('node',file,path);
  } else if(ext==='.json') {
    syntax.json++;
    try { JSON.parse(data.toString('utf8')); } catch { errors.push(path+': invalid JSON'); }
  } else if(ext==='.py') {
    syntax.python++;
    parse('python',file,path);
  } else if(ext==='.sh') {
    syntax.shell++;
    parse('shell',file,path);
  }
}
// Inventory potential cleanup candidates, not proof of dead code. Dynamic paths,
// embedded assets, external consumers and independently invoked scripts may not
// contain a literal reference. Never delete an item merely because it is listed.
const referenceCandidates = files.filter(({path}) =>
  (path.startsWith('tools/') && /\.(?:mjs|js|py|sh|mts)$/.test(path)) ||
  /\.(?:webp|gif|svg)$/.test(path));
const basenames = new Map();
for (const {path} of files) {
  const name = basename(path);
  basenames.set(name,(basenames.get(name)||0)+1);
}
const referenceInventory = referenceCandidates.map(({path}) => {
  const name=basename(path);
  const references=[];
  for (const [from,source] of textSources) {
    if(from===path) continue;
    if(source.includes(path) || (basenames.get(name)===1 && source.includes(name))) references.push(from);
  }
  return {path,references};
});
const noLiteralReferences = referenceInventory.filter(entry=>entry.references.length===0).map(entry=>entry.path);
// Inventory component-specific source separately from generated embedded engines.
// These counts identify review targets; they do not establish a vulnerability.
const registry = JSON.parse(textSources.get('registry.json'));
const componentSourceInventory = registry.items.map(({name}) => {
  const path = name+'/'+name+'.js';
  const source = textSources.get(path);
  assert.ok(source, 'Missing component source: '+path);
  const implementation = source.replace(/\/\/ >>> celrift core[\s\S]*?\/\/ <<< celrift core/g,'')
    .replace(/\/\/ >>> classic motion[\s\S]*?\/\/ <<< classic motion/g,'');
  const registrations = [...implementation.matchAll(/fx\.define\(['"]([^'"]+)['"]/g)].map(match=>match[1]);
  assert.deepEqual(registrations,['celrift-'+name],path+': component registration');
  const count = pattern => [...implementation.matchAll(pattern)].length;
  return {name,path,implementationBytes:Buffer.byteLength(implementation),
    timers:count(/\b(?:later|setTimeout|setInterval|requestAnimationFrame)\s*\(/g),
    globalListeners:count(/\b(?:window|document)\.addEventListener\s*\(/g),
    markupWrites:count(/\b(?:innerHTML|outerHTML)\s*=|\binsertAdjacentHTML\s*\(/g),
    disconnectOverride:/\bdisconnectedCallback\s*\(/.test(implementation)};
});
let commit=null;
try { commit=execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim(); } catch {}
console.log(JSON.stringify({
  commit,files:files.length,bytes,extensions,syntax,
  identicalNonemptyFiles:[...hashes.values()].filter(paths=>paths.length>1),
  markupAndExecutionSinkInventory:sinks,
  componentSourceInventory,
  toolAndAssetReferenceInventory:referenceInventory,
  toolsAndAssetsWithoutLiteralReferences:noLiteralReferences,
  errors,
  scope:'Read-only tracked-file inventory and syntax; paired with the format audit and CI test suites; not a proof of correctness, security or license clearance.'
},null,2));
assert.deepEqual(errors,[],'Repository audit reported syntax or text failures');
