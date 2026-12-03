import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import test from 'node:test';

const root = new URL('../', import.meta.url);
test('Compose builds the Flisk service from this repository', () => {
  const compose = readFileSync(new URL('docker-compose.yml', root), 'utf8');
  assert.match(compose, /^  flisk:\s*$/m);
  assert.match(compose, /^      context: \.\s*$/m);
  assert.ok(existsSync(new URL('Dockerfile', root)));
});

test('Compose mounts the checkout at its working directory', () => {
  const compose = readFileSync(new URL('docker-compose.yml', root), 'utf8');
  const workingDirectory = compose.match(/^    working_dir: (\S+)\s*$/m)?.[1];
  assert.ok(workingDirectory);
  assert.ok(compose.split(/\r?\n/).some((line) => line.trim() === '- .:' + workingDirectory));
});
