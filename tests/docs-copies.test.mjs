import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

// The docs pages and the changelog are drawn from copies of the agent's
// README and CHANGELOG. Kept apart from tests/docs.test.mjs because this one
// needs no package, so the hosted checks can run it.
const record = JSON.parse(readFileSync(new URL('../content/axio/source.json', import.meta.url), 'utf8'));

test('the docs are the copies recorded from the agent repository', () => {
  assert.deepEqual(Object.keys(record.files).sort(), ['CHANGELOG.md', 'README.md']);
  assert.match(record.commit, /^[0-9a-f]{40}$/);
  for (const [name, { sha256 }] of Object.entries(record.files)) {
    const bytes = readFileSync(new URL(`../content/axio/${name}`, import.meta.url));
    assert.equal(
      createHash('sha256').update(bytes).digest('hex'),
      sha256,
      `content/axio/${name} is not ${name} at ${record.ref}: change it in umbra-me/axio, then run scripts/sync-docs.mjs`,
    );
  }
});
