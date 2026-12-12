import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { projectFiles } from './project-files.mjs';
import { root, NAMES } from './project.mjs';
import { CANDIDATES, candidatePages } from './candidates.mjs';

const read = path => readFileSync(join(root,path),'utf8');
const routes = [['index.html',''],['gallery/index.html',''],
  ['making-of/lettering.html','making-of/lettering.html'],
  ['skills/celrift-ui/starter.html','skills/celrift-ui/starter.html'],
  ...NAMES.map(n=>[n+'/index.html',n+'/'])];
const titles = new Set(), descriptions = new Set();
const pkg = JSON.parse(read('package.json'));
const base = pkg.homepage;
assert.equal(pkg.private,true,'Publication guard must stay enabled');
assert.equal(routes.length,34,'Expected full preview inventory');
const tracked = projectFiles().map(entry => entry.path);
assert.deepEqual(tracked.filter(p=>/\.html?$/i.test(p)).sort(),[...routes.map(([p])=>p),...candidatePages].sort(),'Every tracked HTML page must be audited');
assert.ok(!tracked.some(p=>/(^|\/)sitemap[^/]*\.xml(?:\.gz)?$/i.test(p))&&!existsSync(join(root,'sitemap.xml')),'No public sitemap during private preview');
const canonicalCounts=new Map();
for(const [path,route] of routes){
  const source = read(path);
  const h = source.match(/<head>([\s\S]*?)<\/head>/i)?.[1];
  assert.ok(h,path+': missing head');
  assert.ok(/^<!doctype html>/i.test(source.trimStart()),path+': missing HTML doctype');
  assert.ok(/<html\s+lang="en"/i.test(source),path+': missing document language');
  // Count attributes independently of order and quote style so extra directives
  // cannot evade the exact-format assertions below.
  const tags=[...h.replace(/<!--[\s\S]*?-->/g,'').matchAll(/<(meta|link)\b([^>]+)>/gi)].map(m=>{
    const attrs=Object.fromEntries([...m[2].matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>\x60]+))/g)].map(a=>[a[1].toLowerCase(),a[2]??a[3]??a[4]]));
    return {type:m[1].toLowerCase(),attrs};
  });
  const tagged=(type,key,value)=>tags.filter(t=>t.type===type&&t.attrs[key]?.toLowerCase()===value);
  for(const key of ['description','robots','viewport','twitter:card','twitter:title','twitter:description']) assert.equal(tagged('meta','name',key).length,1,path+': duplicate or missing '+key);
  for(const key of ['og:title','og:description','og:url','og:site_name','og:type']) assert.equal(tagged('meta','property',key).length,1,path+': duplicate or missing '+key);
  assert.equal(tagged('meta','charset','utf-8').length,1,path+': UTF-8 declaration');
  assert.equal(tagged('link','rel','canonical').length,1,path+': canonical count');
  assert.ok(!tags.some(t=>t.type==='meta'&&/^(googlebot|bingbot|googlebot-news)$/i.test(t.attrs.name||'')),path+': unexpected crawler-specific directive');
  assert.ok(/width=device-width/.test(tagged('meta','name','viewport')[0].attrs.content||''),path+': responsive viewport');
  const refresh=tagged('meta','http-equiv','refresh');
  assert.equal(refresh.length,path==='gallery/index.html'?1:0,path+': unexpected refresh directive');
  if(refresh.length) assert.equal(refresh[0].attrs.content,'0; url=../',path+': redirect destination');
  const one = (re,label) => {
    const matches = [...h.matchAll(re)];
    assert.equal(matches.length,1,path+': '+label+' must occur once');
    return matches[0][1];
  };
  const title=one(/<title>([^<]+)<\/title>/gi,'title');
  const meta=(key,prop='name')=>one(new RegExp('<meta '+prop+'="'+key+'" content="([^"]+)">','gi'),key);
  const desc=meta('description');
  assert.ok(title.length<=70 && title.length>=10,path+': title length');
  assert.ok(desc.length>=30 && desc.length<=200,path+': description length');
  assert.ok(!titles.has(title),path+': duplicate title');
  assert.ok(!descriptions.has(desc),path+': duplicate description');
  titles.add(title);descriptions.add(desc);
  assert.equal(meta('robots'),'noindex, nofollow',path+': preview guard');
  assert.equal(one(/<link rel="canonical" href="([^"]+)">/gi,'canonical'),base+route,path+': canonical');
  canonicalCounts.set(base+route,(canonicalCounts.get(base+route)||0)+1);
  assert.equal(meta('og:title','property'),title);
  assert.equal(meta('og:description','property'),desc);
  assert.equal(meta('og:url','property'),base+route);
  assert.equal(meta('og:site_name','property'),'CelRift-UI');
  assert.equal(meta('og:type','property'),'website');
  assert.equal(meta('twitter:card'),'summary');
  assert.equal(meta('twitter:title'),title);
  assert.equal(meta('twitter:description'),desc);
  if(path==='index.html'){
    const schema=JSON.parse(one(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi,'structured data'));
    assert.equal(schema['@type'],'SoftwareSourceCode');
    assert.equal(schema.url,base);
    assert.equal(schema.version,pkg.version);
    assert.equal(schema['@context'],'https://schema.org');
    assert.equal(schema.name,'CelRift-UI');
    assert.equal(schema.description,desc);
    assert.equal(schema.codeRepository,pkg.repository.url.replace(/^git\+|\.git$/g,''));
    assert.equal(schema.programmingLanguage,'JavaScript');
    assert.deepEqual(tagged('meta','name','author').map(tag => tag.attrs.content), [pkg.author]);
    assert.equal(schema.author?.name,pkg.author);
    assert.equal(schema.maintainer?.name,pkg.author);

  }
}
assert.equal(canonicalCounts.size,33,'33 distinct canonicals including ancillary pages');
assert.equal(canonicalCounts.get(base),2,'Only the compatibility redirect shares the homepage canonical');
assert.ok([...canonicalCounts.entries()].every(([url,count])=>url===base?count===2:count===1),'Unexpected duplicate canonical');
// Isolated candidate demos are not deployed; do not fabricate public canonical URLs.
// They must remain noindex/nofollow and must not redirect or identify a public URL.
for(const n of CANDIDATES){
  const p='phase-f/'+n+'.html',source=read(p);
  const h=source.match(/<head>([\s\S]*?)<\/head>/i)?.[1];
  assert.ok(h&&/^<!doctype html>/i.test(source.trimStart())&&/<html\s+lang="en"/i.test(source),p+': document structure');
  const tags=[...h.matchAll(/<(meta|link)\b([^>]+)>/gi)].map(m=>({type:m[1].toLowerCase(),attrs:Object.fromEntries([...m[2].matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>\x60]+))/g)].map(a=>[a[1].toLowerCase(),a[2]??a[3]??a[4]]))}));
  const robots=tags.filter(t=>t.type==='meta'&&t.attrs.name?.toLowerCase()==='robots');
  assert.equal(robots.length,1,p+': exactly one robots directive');
  assert.deepEqual(robots[0].attrs.content.toLowerCase().split(',').map(x=>x.trim()).sort(),['nofollow','noindex'],p+': candidate guard');
  assert.ok(!tags.some(t=>t.attrs['http-equiv']?.toLowerCase()==='refresh'||t.attrs.rel?.toLowerCase()==='canonical'||/^(googlebot|bingbot|googlebot-news)$/i.test(t.attrs.name||'')),p+': no redirect, public canonical or crawler override');
  assert.equal(tags.filter(t=>t.attrs.charset?.toLowerCase()==='utf-8').length,1,p+': UTF-8');
  assert.equal(tags.filter(t=>t.attrs.name?.toLowerCase()==='viewport'&&/width=device-width/.test(t.attrs.content||'')).length,1,p+': viewport');
  const title=[...h.matchAll(/<title>([^<]+)<\/title>/gi)];
  assert.equal(title.length,1,p+': title');
  assert.ok(!titles.has(title[0][1]),p+': duplicate title');titles.add(title[0][1]);
  assert.ok(source.includes('<celrift-'+n)&&source.includes('src="'+n+'.js"'),p+': standalone demo wiring');
}
console.log('PASS: '+CANDIDATES.length+' isolated candidate HTML documents audited with indexing disabled');
const draft=process.argv.includes('--sitemap-draft');
const log=draft?console.error:console.log;
log('PASS: '+routes.length+' unique metadata sets; canonical and social consistency, preview guards, structured data and package guard');
log('PASS: all project HTML audited; 33 distinct canonical URLs, redirect, language, viewport, duplicate metadata');
if(draft){
  // Preview future sitemap only. No write, publish or submission.
  console.log('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+['',...NAMES.map(n=>n+'/')].map(route=>'  <url><loc>'+base+route+'</loc></url>').join('\n')+'\n</urlset>');
}
