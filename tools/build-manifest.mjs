// Generate the public Custom Elements Manifest from the audited API contract.
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { root, NAMES } from './project.mjs';
const read=p=>readFileSync(join(root,p),'utf8');
const contract=JSON.parse(read('docs/api-contract.json'));
const types=read('types/elements.d.ts');
const interfaceBody=name=>{
  const m=types.match(new RegExp('export interface '+name+' extends [^\\{]+\\{([\\s\\S]*?)\\}'));
  assert.ok(m,'Missing interface '+name);
  return m[1];
};
const membersFor=(c,name)=>{
  const own=interfaceBody(name+'Element'),base=interfaceBody('CelRiftComponentElement');
  const declarations=(own+';'+base).split(';').map(s=>s.trim()).filter(Boolean);
  const members=[];
  for(const key of c.properties){
    const field=declarations.find(d=>d.startsWith(key+':')||d.startsWith('readonly '+key+':')||d.startsWith('get '+key+'()'));
    assert.ok(field,c.name+' missing property type '+key);
    const match=field.match(/^(?:readonly )?(?:get )?[a-zA-Z]+(?:\\(\\))?:\\s*(.+)$/);
    assert.ok(match,c.name+' property parse '+key);
    const item={kind:'field',name:key,type:{text:match[1]}};
    if(field.startsWith('readonly '))item.readonly=true;
    members.push(item);
  }
  for(const key of c.methods){
    const method=declarations.find(d=>d.startsWith(key+'('));
    assert.ok(method,c.name+' missing method type '+key);
    const match=method.match(/^[a-zA-Z]+\\((.*)\\):\\s*(.+)$/);
    assert.ok(match,c.name+' method parse '+key);
    const parameters=match[1]?match[1].split(',').map(p=>{
      const m=p.trim().match(/^([a-zA-Z]+)(\\?)?:\\s*(.+)$/);
      assert.ok(m,c.name+' parameter parse '+p);
      return {name:m[1],type:{text:m[3]},...(m[2]?{optional:true}:{})};
    }):[];
    members.push({kind:'method',name:key,parameters,return:{type:{text:match[2]}}});
  }
  assert.deepEqual(Object.keys(c.eventTypes).sort(),[...c.events].sort(),c.name+' event type inventory');
  return members;
};
assert.deepEqual(contract.components.map(c=>c.name).sort(),[...NAMES].sort(),'Contract and registry must match');
const manifest={schemaVersion:'1.0.0',readme:'README.md',modules:contract.components.map(c=>{
  const path=c.name+'/'+c.name+'.js';
  const name='CelRift'+c.name.split('-').map(s=>s[0].toUpperCase()+s.slice(1)).join('');
  const tagName='celrift-'+c.name;
  assert.ok(read(path).includes("fx.define('"+tagName+"', "+name+")"),'Registration mismatch: '+tagName);
  return {kind:'javascript-module',path,declarations:[{kind:'class',name,tagName,customElement:true,description:c.notes,members:membersFor(c,name),attributes:c.observedAttributes.map(name=>({name})),events:c.events.map(name=>({name,type:{text:c.eventTypes[name]}})),superclass:{name:'HTMLElement',package:'lib.dom'}}],exports:[{kind:'custom-element-definition',name:tagName,declaration:{name,module:path}}]};
})};
const output=JSON.stringify(manifest,null,2)+'\n';
if(process.argv.includes('--check')) assert.equal(read('custom-elements.json'),output,'Stale Custom Elements Manifest');
else writeFileSync(join(root,'custom-elements.json'),output);
console.log('PASS: '+manifest.modules.length+' custom-element manifest entries');
