// Invoke a reviewed, exactly pinned CLI without adding library dependencies.
import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
const manifest = JSON.parse(readFileSync(new URL('./dependencies/package.json', import.meta.url), 'utf8'));
const [name, ...args] = process.argv.slice(2);
const commands = { eslint: 'eslint', typescript: 'tsc', shadcn: 'shadcn' };
if (!Object.hasOwn(commands, name)) throw new Error('Unsupported tool: ' + name);
const version = manifest.devDependencies[name] ?? manifest.dependencies[name];
if (!/^\d+\.\d+\.\d+(?:-[\w.-]+)?$/.test(version)) throw new Error('Tool version must be exact: ' + name);
const npmArgs = ['exec', '--yes', '--package=' + name + '@' + version, '--', commands[name], ...args];
const npmPath = process.env.npm_execpath;
const result = npmPath
  ? spawnSync(process.execPath, [npmPath, ...npmArgs], { stdio: 'inherit' })
  : spawnSync('npm', npmArgs, { stdio: 'inherit' });
if (result.error) throw result.error;
process.exitCode = result.status ?? 1;
