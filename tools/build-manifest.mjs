// Generate the public Custom Elements Manifest from the audited API contract.
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { root, NAMES } from './project.mjs';
const read=p=>readFileSync(join(root,p),'utf8');
const contract=JSON.parse(read('docs/api-contract.json'));
assert.deepEqual(contract.components.map(c=>c.name).sort(),[...NAMES].sort(),'Contract and registry must match');
const manifest={schemaVersion:'1.0.0',readme:'README.md',modules:contract.components.map(c=>{
  const path=c.name+'/'+c.name+'.js';
  const name='CelRift'+c.name.split('-').map(s=>s[0].toUpperCase()+s.slice(1)).join('');
  const tagName='celrift-'+c.name;
  assert.ok(read(path).includes("fx.define('"+tagName+"', "+name+")"),'Registration mismatch: '+tagName);
  return {kind:'javascript-module',path,declarations:[{kind:'class',name,tagName,customElement:true,description:c.notes,members:[...c.properties.map(name=>({kind:'field',name})),...c.methods.map(name=>({kind:'method',name}))],attributes:c.observedAttributes.map(name=>({name})),events:c.events.map(name=>({name})),superclass:{name:'HTMLElement',package:'lib.dom'}}],exports:[{kind:'custom-element-definition',name:tagName,declaration:{name,module:path}}]};
})};
const output=JSON.stringify(manifest,null,2)+'\n';
if(process.argv.includes('--check')) assert.equal(read('custom-elements.json'),output,'Stale Custom Elements Manifest');
else writeFileSync(join(root,'custom-elements.json'),output);
console.log('PASS: '+manifest.modules.length+' custom-element manifest entries');
