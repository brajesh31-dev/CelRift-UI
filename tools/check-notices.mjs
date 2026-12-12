import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { registry } from './project.mjs';
import { candidateScripts } from './candidates.mjs';

const failures = [];
const fail = message => failures.push(message);
const pkg = JSON.parse(readFileSync('package.json','utf8'));
const license = readFileSync('LICENSE','utf8').replaceAll('\r\n','\n');
// Verify the reviewed root license and derive the copyright holders from it.
const reviewedLicenseBlob = '99d370511a5cc904775ba3a9e934f63f52e3e937';
const currentLicenseBlob = createHash('sha1').update('blob ' + Buffer.byteLength(license) + '\0' + license).digest('hex');
const holders = [...license.matchAll(/^Copyright \(c\) \d{4} ([^\n(]+)(?: \([^\n]+\))?$/gm)].map(m => m[1].trim());
if (pkg.license !== 'MIT' || currentLicenseBlob !== reviewedLicenseBlob || holders.length !== 1) fail('Reviewed MIT license or copyright notice missing or altered');
if (!pkg.files.includes('LICENSE') || !pkg.files.includes('NOTICE.md') || !existsSync('NOTICE.md')) fail('Package legal notice files missing');
if (pkg.private !== true) fail('Development publication guard removed before release review');
const notice = readFileSync('NOTICE.md','utf8').replaceAll('\r\n','\n').trim();
const copyright = license.match(/^Copyright .+$/m)?.[0];
if (!copyright || !notice.split('\n').includes(copyright) || !notice.includes('MIT License')) {
  fail('NOTICE.md must identify the copyright and MIT terms from LICENSE');
}
const review = JSON.parse(readFileSync('docs/release-rights-inventory.json','utf8'));
const declaration = review.declaration;
if (review.status !== 'author-declared' || declaration?.author !== holders[0] ||
    !declaration?.source || !declaration?.artwork ||
    declaration?.assetAndToolCount !== review.assetAndToolReview.length) {
  fail('Source and artwork declaration is missing or inconsistent with LICENSE and the inventory');
}
if (pkg.author !== holders[0] || registry.items.some(item => item.author !== pkg.author)) {
  fail('Package, registry and license attribution differ');
}
const required = '/*! CelRift-UI distribution terms\n' + license.trim() + '\n\n' + notice + '\n*/';
const runtimePaths = ['core.js','skills/celrift-ui/core.js','celrift-ui.js','site/components-1.js','site/components-2.js','site/components-3.js',...registry.items.map(i=>i.name+'/'+i.name+'.js'),...candidateScripts];
const missing = runtimePaths.filter(path =>
  !readFileSync(path,'utf8').replaceAll('\r\n','\n').includes(required));
if (missing.length) fail('Incomplete runtime notices (' + missing.length + '): ' + missing.join(', '));
const omitted = registry.items.filter(item => !item.files.some(file => file.path === 'NOTICE.md' && file.target === '~/public/celrift-ui/NOTICE.md' && file.type === 'registry:file'));
if (omitted.length) fail('registry.json: NOTICE.md missing from ' + omitted.length + ' entries: ' + omitted.map(item => item.name).join(', '));
if (registry.items.length !== 30 || new Set(registry.items.map(item => item.name)).size !== 30) fail('Expected 30 distinct component entries');
for (const [key, path] of Object.entries(pkg.exports)) {
  if (typeof path !== 'string' || !existsSync(path)) fail('Missing package export: ' + key);
}
for (const path of pkg.files) {
  if (!existsSync(path)) fail('Missing package file: ' + path);
}
for (const item of registry.items) {
  if (!pkg.exports['./' + item.name]) fail('Missing component export: ' + item.name);
  if (!item.files.some(f => f.path === 'LICENSE' && f.target === '~/public/celrift-ui/LICENSE' && f.type === 'registry:file')) fail('Missing registry license: ' + item.name);
  for (const file of item.files) {
    if (!existsSync(file.path)) fail('Missing registry file: ' + file.path);
  }
}
if (failures.length) {
  console.error(failures.join('\n'));
  process.exitCode = 1;
} else {
  console.log('PASS: MIT license and usage notice in ' + runtimePaths.length + ' scripts and ' + registry.items.length + ' registry entries.');
}
