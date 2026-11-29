import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

// The installers are owned by the agent's repository; the site serves copies.
const record = JSON.parse(readFileSync(new URL('../scripts/installers.json', import.meta.url), 'utf8'));

test('the served installers are the copies recorded from the agent repository', () => {
  assert.deepEqual(Object.keys(record.files).sort(), ['install.ps1', 'install.sh']);
  assert.match(record.commit, /^[0-9a-f]{40}$/);
  for (const [name, { from, sha256 }] of Object.entries(record.files)) {
    const bytes = readFileSync(new URL(`../scripts/${name}`, import.meta.url));
    assert.equal(
      createHash('sha256').update(bytes).digest('hex'),
      sha256,
      `scripts/${name} is not ${from} at ${record.commit}: change it in umbra-me/axio, then run scripts/sync-installers.mjs`,
    );
  }
});
