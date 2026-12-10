import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';

// The docs pages and the changelogs are drawn from copies of each product's
// README and changelog. Kept apart from tests/docs.test.mjs because this one
// needs no package, so the hosted checks can run it.
const content = new URL('../content/', import.meta.url);
const products = readdirSync(content, { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => entry.name);

test('every product with pages here has its documents copied', () => {
  assert.deepEqual(products.toSorted(), ['analyst', 'axio', 'capture', 'deck', 'local']);
});

for (const product of products) {
  test(`${product}: the docs are the copies recorded from its repository`, () => {
    const record = JSON.parse(readFileSync(new URL(`${product}/source.json`, content), 'utf8'));
    // Axio's own repositories: umbra-me, and axio-sh, where axio moved.
    assert.match(record.source, /^https:\/\/github\.com\/(umbra-me|axio-sh)\/[a-z-]+$/);
    assert.match(record.commit, /^[0-9a-f]{40}$/);
    assert.match(record.committed, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok('README.md' in record.files, 'a product page needs its README');
    const kept = readdirSync(new URL(`${product}/`, content)).filter((name) => name !== 'source.json').toSorted();
    assert.deepEqual(kept, Object.keys(record.files).toSorted(), 'a file here that the record does not name');
    for (const [name, { from, sha256 }] of Object.entries(record.files)) {
      const bytes = readFileSync(new URL(`${product}/${name}`, content));
      assert.equal(
        createHash('sha256').update(bytes).digest('hex'),
        sha256,
        `content/${product}/${name} is not ${from} at ${record.ref}: change it in its repository, then run scripts/sync-docs.mjs`,
      );
    }
  });
}
