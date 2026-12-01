// Copies a product's README and changelog from a checkout of its repository,
// as a commit holds them, and records where they came from and their digests:
//   node scripts/sync-docs.mjs <path to the checkout> <tag or commit> [product]
// The product is `axio` unless named: capture, analyst, local, polaris, deck.
// The docs pages and the changelogs are drawn from these copies, so they say
// what the product's own documents say and nothing else.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';

// Each product's documents, as the site names them and where its repository keeps them.
const PRODUCTS = {
  axio: { 'README.md': 'README.md', 'CHANGELOG.md': 'CHANGELOG.md' },
  capture: { 'README.md': 'README.md', 'CHANGELOG.md': 'CHANGELOG.md' },
  analyst: { 'README.md': 'README.md', 'CHANGELOG.md': 'CHANGELOG.md' },
  // Nothing of Local is released yet, so its changelog has no release to show.
  local: { 'README.md': 'README.md' },
  polaris: { 'README.md': 'README.md', 'CHANGELOG.md': 'apps/macos/CHANGELOG.md' },
  // Deck keeps no changelog.
  deck: { 'README.md': 'README.md' },
};

const [checkout, ref, product = 'axio'] = process.argv.slice(2);
const files = PRODUCTS[product];
if (!checkout || !ref || !files) throw new Error(`usage: node scripts/sync-docs.mjs <path to the checkout> <tag or commit> [${Object.keys(PRODUCTS).join(' | ')}]`);
const git = (...args) => execFileSync('git', ['-C', checkout, ...args]);

const commit = git('rev-parse', `${ref}^{commit}`).toString().trim();
// The repository as a page links it, whichever way the checkout reaches it.
const source = git('remote', 'get-url', 'origin').toString().trim().replace(/^git@github\.com:/, 'https://github.com/').replace(/\.git$/, '');
const committed = git('show', '-s', '--format=%cs', commit).toString().trim();
const target = new URL(`../content/${product}/`, import.meta.url);
mkdirSync(target, { recursive: true });
const copied = {};
for (const [name, from] of Object.entries(files)) {
  // The committed file, not the working copy, so the commit holds these bytes.
  const bytes = git('show', `${commit}:${from}`);
  writeFileSync(new URL(name, target), bytes);
  copied[name] = { from, sha256: createHash('sha256').update(bytes).digest('hex') };
}
const record = { source, ref, commit, committed, files: copied };
writeFileSync(new URL('source.json', target), `${JSON.stringify(record, null, 2)}\n`);
console.log(`${product} docs copied from ${ref} (${commit})`);
