import { execFileSync } from 'node:child_process';
import { readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { root } from './project.mjs';

const excluded = new Set(['.git','node_modules','.venv','__pycache__','coverage','dist','playwright-report','test-results','.pytest_cache']);
function walk(prefix = '') {
  return readdirSync(join(root, prefix), {withFileTypes:true}).flatMap(entry => {
    const path = prefix + entry.name;
    if (entry.isDirectory()) return excluded.has(entry.name) ? [] : walk(path + '/');
    if (!entry.isFile()) throw new Error('Unexpected project entry: ' + path);
    return [{path}];
  });
}

export function projectFiles() {
  if (!existsSync(join(root,'.git'))) {
    console.log('Checking local files without Git index or mode information.');
    return walk();
  }
  const entries = execFileSync('git', ['ls-files','--stage','-z'], {cwd:root,encoding:'utf8'})
    .split('\0').filter(Boolean).map(entry => {
      const tab = entry.indexOf('\t');
      const [mode,,stage] = entry.slice(0,tab).split(' ');
      const path = entry.slice(tab+1);
      if (stage !== '0') throw new Error('Unmerged entry: ' + path);
      return {mode,path};
    });
  if (entries.length) return entries;
  console.log('Empty Git index. Checking local files without mode information.');
  return walk();
}
