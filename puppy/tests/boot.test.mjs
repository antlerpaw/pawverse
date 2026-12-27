import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, writeFileSync, mkdtempSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

test('three.js is vendored locally, no CDN blank page', () => {
  assert.ok(!html.includes('unpkg.com'), 'CDN three.js must not return');
  assert.match(html, /\.\/vendor\/three\.module\.js/);
  assert.ok(existsSync(new URL('../vendor/three.module.js', import.meta.url)));
});

test('boot guard shows a visible fallback instead of silent blank', () => {
  assert.match(html, /__bootError/);
  assert.match(html, /Game could not start/);
  assert.match(html, /__gameBooted=true|__gameBooted = true/);
  assert.match(html, /webglcontextlost/);
});

test('mobile renderer stays light', () => {
  assert.match(html, /IS_MOBILE/);
  assert.match(html, /antialias:\s*!IS_MOBILE|antialias:!IS_MOBILE/);
});

test('inline module script parses (no stray else breaking boot)', () => {
  const m = html.match(/<script type="module">([\s\S]*?)<\/script>/);
  assert.ok(m, 'inline module script exists');
  const dir = mkdtempSync(join(tmpdir(), 'puppy-boot-'));
  const file = join(dir, 'inline.mjs');
  writeFileSync(file, m[1]);
  execFileSync(process.execPath, ['--check', file], { stdio: 'pipe' });
});
