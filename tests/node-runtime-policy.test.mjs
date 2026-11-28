import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const read = (file) =>
  readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');

test('Node 26 development retains actual Node 24 bundled integration', () => {
  const version = read('.node-version').trim();
  assert.match(version, /^26\.\d+\.\d+$/);
  assert.equal(
    JSON.parse(read('package.json')).engines.node,
    `>=24.0.0 <25.0.0 || >=${version} <27.0.0`,
  );
  const ci = read('.github/workflows/ci.yml');
  assert.match(ci, /node-version-file: .node-version/);
  assert.match(ci, /npm install --global corepack@0.36.0/);
  assert.match(
    ci,
    /Select Node 24 Action compatibility runtime[\s\S]+node-version: 24.21.0[\s\S]+run: corepack pnpm test:integration/,
  );
  assert.match(read('action.yml'), /using: node24/);
});
