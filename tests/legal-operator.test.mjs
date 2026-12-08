import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const source = (path) => readFileSync(new URL(`../src/${path}`, import.meta.url), 'utf8');

// Umbra is the brand. Umbral is the registered business behind it, and a page
// that states terms, a licence or how personal information is handled names
// that business once, in the words umbra.me uses.
test('the legal pages name Umbral as the business that operates Umbra', () => {
  const site = source('lib/site.ts');
  assert.match(site, /name: "Umbra",/);
  assert.match(site, /operator: "Umbral",/);
  assert.match(site, /operatorLocation: "Perth, Western Australia",/);
  for (const page of ['legal/terms', 'legal/privacy']) {
    const text = source(`app/${page}/page.tsx`).replace(/\s+/g, ' ');
    assert.match(
      text,
      /operated by \{COMPANY\.operator\},(\{" "\})? ?\{COMPANY\.operatorLocation\}/,
      `${page} must say who operates Umbra`,
    );
  }
});

// The business is in Western Australia, so that state's law and courts are
// the ones the terms name.
test('the terms are governed by the law of Western Australia', () => {
  const site = source('lib/site.ts');
  assert.match(site, /jurisdiction: "Western Australia",/);
  assert.match(site, /courts: "Western Australia",/);
  assert.doesNotMatch(site, /Victoria|Melbourne/);
  const terms = source('app/legal/terms/page.tsx');
  assert.match(terms, /governed by the laws of \{COMPANY\.jurisdiction\}/);
  assert.match(terms, /courts of \{COMPANY\.courts\}/);
});

// Umbral answers privacy, legal and security mail at its own domain.
test('the contact addresses are Umbral\'s umbral.au ones', () => {
  const site = source('lib/site.ts');
  assert.match(site, /privacy: "privacy@umbral\.au",/);
  assert.match(site, /legal: "legal@umbral\.au",/);
  assert.match(site, /security: "security@umbral\.au",/);
  assert.doesNotMatch(site, /@umbra\.me/);
});
