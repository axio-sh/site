import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

// The agent's repository is public and linked. The desktop app and the
// earlier app are private: GitHub answers a private repository with 404, so a
// link to one is a dead link for every visitor.
const PRIVATE_REPOS = /github\.com\/umbra-me\/axio-(desktop|atrium|deck|polaris)\b/;

function sourceFiles(directory) {
  const found = [];
  for (const name of readdirSync(directory)) {
    const path = join(directory, name);
    if (statSync(path).isDirectory()) found.push(...sourceFiles(path));
    else if (/\.(tsx?|mjs)$/.test(name)) found.push(path);
  }
  return found;
}

test('pages do not link a private repository', () => {
  const root = decodeURIComponent(new URL('../src', import.meta.url).pathname);
  for (const file of sourceFiles(root)) {
    assert.doesNotMatch(readFileSync(file, 'utf8'), PRIVATE_REPOS, file);
  }
});

test('the footer links the install script and the agent repository', () => {
  const footer = readFileSync(new URL('../src/lib/site.ts', import.meta.url), 'utf8');
  assert.match(footer, /label: "Install script", href: "\/install"/);
  assert.match(footer, /label: "Repository", href: AGENT_REPO\b/);
});
