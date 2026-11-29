// Copies the installers from a checkout of umbra-me/axio and records the
// commit and digests the site's test holds them to:
//   node scripts/sync-installers.mjs <path to the checkout>
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { writeFileSync } from 'node:fs';

const FILES = { 'install.sh': 'scripts/get.sh', 'install.ps1': 'scripts/get.ps1' };
const checkout = process.argv[2];
if (!checkout) throw new Error('usage: node scripts/sync-installers.mjs <path to a checkout of umbra-me/axio>');
const git = (...args) => execFileSync('git', ['-C', checkout, ...args]);

const commit = git('rev-parse', 'HEAD').toString().trim();
const files = {};
for (const [name, from] of Object.entries(FILES)) {
  // The committed file, not the working copy, so the commit holds these bytes.
  const bytes = git('show', `${commit}:${from}`);
  writeFileSync(new URL(name, import.meta.url), bytes);
  files[name] = { from, sha256: createHash('sha256').update(bytes).digest('hex') };
}
const record = { source: 'https://github.com/umbra-me/axio', commit, files };
writeFileSync(new URL('installers.json', import.meta.url), `${JSON.stringify(record, null, 2)}\n`);
console.log(`installers copied from ${commit}`);
