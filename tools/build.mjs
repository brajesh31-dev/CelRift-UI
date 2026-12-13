// Stamp core.js into every component file (with only the katakana words that component uses), and the toggle's frames into toggle.js, so each file works on its own.
//   node tools/build.mjs          (run it after editing core.js or toggle/frames.webp)
//   node tools/build.mjs --check  (exits 1 if any file is out of date, and changes nothing)
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { root, NAMES, componentPath } from './project.mjs';
export { NAMES } from './project.mjs';

const readSource = file => readFileSync(file, 'utf8').replaceAll('\r\n', '\n');
const check = process.argv.includes('--check');
const updates = [];
const legalText = ['LICENSE', 'NOTICE.md'].map(name => readSource(join(root,name)).trim()).join('\n\n');
if (legalText.includes('*/')) throw new Error('Unsafe comment terminator in notice');
const banner = '/*! CelRift-UI distribution terms\n' + legalText + '\n*/\n';
function stamp(label) {
  const file = join(root,label);
  const was = readSource(file);
  const src = banner + was.replace(/^\/\*! CelRift-UI distribution terms\n[\s\S]*?\*\/\n/, '');
  if (was !== src) updates.push({file,src,label});
  return src;
}
const canonical = stamp('core.js');
// Derive both public entry points from the same ordered registry as the bundles.
const bundleCount = Math.ceil(NAMES.length/10);
const entryJs = banner+'// Browser-only full-library entry. Use a single canonical engine and generated component bundles.\n'
  + ['core.js',...Array.from({length:bundleCount},(_,i)=>'site/components-'+(i+1)+'.js')].map(p=>"import './"+p+"';\n").join('');
const entryTypes = '// Loading the full browser entry registers all declared elements.\n'
  + ['core.js',...NAMES.map(componentPath)].map(p=>"import './"+p+"';\n").join('')
  + "export type * from './types/elements.js';\nexport type * from './core.js';\n";
for(const [label,src] of [['celrift-ui.js',entryJs],['celrift-ui.d.ts',entryTypes]]) {
  const file=join(root,label);
  if(!existsSync(file)||readSource(file)!==src) updates.push({file,src,label});
}
const core = canonical.trim();
const sheet = 'data:image/webp;base64,' + readFileSync(join(root, 'toggle/frames.webp')).toString('base64');

const wordsRe = /(\/\/ >>> words[^\n]*\nconst WORDS = )(\{[\s\S]*?\})(;\n\/\/ <<< words)/;
const wm = core.match(wordsRe);
if (!wm) throw new Error('core.js: no words markers');
const allWords = JSON.parse(wm[2]);
const allKeys = Object.keys(allWords);
const classicProfiles = JSON.parse(readSource(join(root,'tools/classic-motion-profiles.json')));
const classicHelper = readSource(join(root,'tools/classic-choreography.js')).trimEnd();
if(Object.keys(classicProfiles).length!==30||Object.keys(classicProfiles).some(n=>!NAMES.includes(n))) throw new Error('Classic choreography inventory mismatch');

const between = (src, name, body, file) => {
  const re = new RegExp(`(// >>> ${name}[^\\n]*\\n)[\\s\\S]*?(// <<< ${name})`);
  const opens = src.split(`// >>> ${name}`).length - 1;
  const closes = src.split(`// <<< ${name}`).length - 1;
  if (opens !== 1 || closes !== 1 || !re.test(src)) throw new Error(`${file}: expected one ordered pair of ${name} markers`);
  return src.replace(re, (_, a, b) => a + body + '\n' + b);
};

for (const n of NAMES) {
  const file = join(root, componentPath(n)), was = readSource(file);
  let authored = was;
  if (Object.hasOwn(classicProfiles,n)) {
    const profile=classicProfiles[n];
    const cls='CelRift'+n.split('-').map(w=>w[0].toUpperCase()+w.slice(1)).join('');
    if(!was.includes('class '+cls+' extends CelRiftClassicMotion {'))throw new Error(n+': missing classic component inheritance');
    if(!Object.hasOwn(allWords,profile.word))throw new Error(n+': unknown classic lettering');
    if(!/^const CLASSIC_PROFILE=\{[^\n]*\};$/m.test(was))throw new Error(n+': missing classic profile');
    authored=between(was,'classic motion',classicHelper,file).replace(/^const CLASSIC_PROFILE=\{[^\n]*\};$/m,()=> 'const CLASSIC_PROFILE='+JSON.stringify(profile)+';');
  }
  const outside = authored.replace(/\/\/ >>> celrift core[\s\S]*?\/\/ <<< celrift core/, '');
  const used = {};
  for (const k of allKeys) {
    if (new RegExp(`['"]${k}['"]`).test(outside)) used[k] = allWords[k];
  }
  const coreForComp = core.replace(wordsRe, (_, a, _b, c) => a + JSON.stringify(used) + c);
  let src = between(authored, 'celrift core', coreForComp, file);
  if (n === 'toggle') src = between(src, 'frames', `const SHEET = '${sheet}';`, file);
  if (src !== was) {
    updates.push({ file, src, label: `${componentPath(n)} (${Object.keys(used).length} words)` });
  }
}
const skillCore = join(root, 'skills/celrift-ui/core.js');
if (readSource(skillCore) !== canonical) updates.push({ file: skillCore, src: canonical, label: 'skills/celrift-ui/core.js' });
// Gallery-only bundles preserve standalone sources while eliminating repeated engine code.
const galleryParts = NAMES.map(n => {
  const file = join(root,componentPath(n));
  const src = updates.find(x=>x.file===file)?.src ?? readSource(file);
  return src.replace(/\/\/ >>> celrift core[^\n]*\n[\s\S]*?\/\/ <<< celrift core\n/,'').trimEnd();
});
for (let i=0;i<galleryParts.length;i+=10) {
  const label='site/components-'+(i/10+1)+'.js', file=join(root,label);
  const src=banner+'// Generated by tools/build.mjs; do not edit. Load core.js first.\n'+galleryParts.slice(i,i+10).join('\n\n')+'\n';
  if (!existsSync(file) || readSource(file)!==src) updates.push({file,src,label});
}
// Finish validating every source before writing any generated copy.
for (const { file, src, label } of updates) {
  if (!check) writeFileSync(file, src);
  console.log(`${check ? 'stale' : 'wrote'} ${label}`);
}
if (check && updates.length) process.exitCode = 1;
