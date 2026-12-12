import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// Registry order is also the build and browser-test order. Keep public URLs stable.
export const root = fileURLToPath(new URL('../', import.meta.url));
export const registry = JSON.parse(readFileSync(new URL('../registry.json', import.meta.url), 'utf8'));
if (!Array.isArray(registry.items) || registry.items.length === 0) {
  throw new Error('registry.json: expected a nonempty items array');
}
const names = registry.items.map(item => item.name);
if (names.some(name => typeof name !== 'string' || !/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(name))) {
  throw new Error('registry.json: invalid component directory name');
}
if (new Set(names).size !== names.length) {
  throw new Error('registry.json: duplicate component name');
}
export const NAMES = Object.freeze(names);
export const componentPath = name => name + '/' + name + '.js';
