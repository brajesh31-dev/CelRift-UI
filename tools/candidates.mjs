import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { root, NAMES } from './project.mjs';
const manifest=JSON.parse(readFileSync(join(root,'phase-f/inventory.json'),'utf8'));
assert.equal(manifest.status,'candidate');
assert.ok(Array.isArray(manifest.components));
export const CANDIDATES=Object.freeze(manifest.components);
assert.equal(CANDIDATES.length,30,'Phase F candidate count');
assert.equal(new Set(CANDIDATES).size,CANDIDATES.length,'Duplicate candidate');
for(const n of CANDIDATES){assert.match(n,/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/);assert.ok(!NAMES.includes(n),'Candidate already registered: '+n);}
export const candidatePages=CANDIDATES.map(n=>'phase-f/'+n+'.html');
export const candidateScripts=CANDIDATES.map(n=>'phase-f/'+n+'.js');
