import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

test('legacy Axio policy and licence URLs lead to the shared legal hub', () => {
  const config = readFileSync(new URL('../next.config.ts', import.meta.url), 'utf8');
  for (const [source, section] of [
    ['/legal/privacy', 'privacy#axio'],
    ['/legal/terms', 'terms#axio'],
    ['/products/polaris/licence', 'terms#polaris'],
  ]) {
    assert.ok(config.includes(`source: "${source}", destination: "https://umbral.au/legal/${section}"`));
  }
});
