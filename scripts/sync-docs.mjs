// Copies the agent's README and changelog from a checkout of umbra-me/axio,
// as a release tagged them, and records the tag, commit and digests the
// site's test holds them to:
//   node scripts/sync-docs.mjs <path to the checkout> <tag, such as v0.8.0>
// The docs pages and the changelog are drawn from these copies, so they say
// what that release says and nothing else.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';

const FILES = ['README.md', 'CHANGELOG.md'];
const [checkout, ref] = process.argv.slice(2);
if (!checkout || !ref) throw new Error('usage: node scripts/sync-docs.mjs <path to a checkout of umbra-me/axio> <tag>');
const git = (...args) => execFileSync('git', ['-C', checkout, ...args]);

const commit = git('rev-parse', `${ref}^{commit}`).toString().trim();
const target = new URL('../content/axio/', import.meta.url);
mkdirSync(target, { recursive: true });
const files = {};
for (const name of FILES) {
  // The committed file, not the working copy, so the tag holds these bytes.
  const bytes = git('show', `${commit}:${name}`);
  writeFileSync(new URL(name, target), bytes);
  files[name] = { sha256: createHash('sha256').update(bytes).digest('hex') };
}
const record = { source: 'https://github.com/umbra-me/axio', ref, commit, files };
writeFileSync(new URL('source.json', target), `${JSON.stringify(record, null, 2)}\n`);
console.log(`docs copied from ${ref} (${commit})`);
