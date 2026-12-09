import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const source = (path) => readFileSync(new URL(`../src/${path}`, import.meta.url), 'utf8');

// Umbral answers privacy, legal and security mail at its own domain.
test('the contact addresses are Umbral\'s umbral.au ones', () => {
  const site = source('lib/site.ts');
  assert.match(site, /privacy: "privacy@umbral\.au",/);
  assert.match(site, /legal: "legal@umbral\.au",/);
  assert.match(site, /security: "security@umbral\.au",/);
  assert.doesNotMatch(site, /@umbra\.me/);
});
