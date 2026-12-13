#!/usr/bin/env node
// Compatibility entry point for the local Playwright frame recorder.
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const args = [fileURLToPath(new URL('./look.py', import.meta.url)), ...process.argv.slice(2)];
const result = process.platform === 'win32'
  ? spawnSync('python', args, { stdio: 'inherit', shell: false })
  : spawnSync('python3', args, { stdio: 'inherit', shell: false });
if (result.error) console.error('Start the Python environment containing Playwright, then retry.');
process.exitCode = result.status ?? 1;
