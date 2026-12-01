// Brings the app's own pictures onto the site and records where they came from:
//   node scripts/app-shots.mjs <folder of pictures> <path to a checkout of umbra-me/axio-desktop>
// The folder is what the app's `node scripts/shots.mjs <folder>` writes: its
// demo in a headless browser, with a test agent playing a written session, so
// no model is called and no window opens. The checkout must be at the commit
// the pictures were taken from. Needs `cwebp` (brew install webp).
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The pictures the pages show, and the app's name for each.
const SHOTS = { 'question.webp': 'question-dark.png', 'thread.webp': 'thread-dark.png' };
const WIDTH = 2000;

const [folder, checkout] = process.argv.slice(2);
if (!folder || !checkout) throw new Error('usage: node scripts/app-shots.mjs <folder of pictures> <path to a checkout of umbra-me/axio-desktop>');
const git = (...args) => execFileSync('git', ['-C', checkout, ...args]).toString().trim();
if (git('status', '--porcelain')) throw new Error('the checkout has changes: the pictures would not be those of its commit');

const commit = git('rev-parse', 'HEAD');
const source = git('remote', 'get-url', 'origin').replace(/^git@github\.com:/, 'https://github.com/').replace(/\.git$/, '');
const committed = git('show', '-s', '--format=%cs', commit);
const target = new URL('../public/app/', import.meta.url);
mkdirSync(target, { recursive: true });
const files = {};
for (const [name, from] of Object.entries(SHOTS)) {
  const png = readFileSync(join(folder, from));
  // A PNG keeps its size in bytes 16 to 24.
  const height = Math.round((png.readUInt32BE(20) * WIDTH) / png.readUInt32BE(16));
  const out = new URL(name, target);
  execFileSync('cwebp', ['-quiet', '-q', '82', '-resize', String(WIDTH), '0', join(folder, from), '-o', out.pathname]);
  files[name] = { from, width: WIDTH, height, sha256: createHash('sha256').update(readFileSync(out)).digest('hex') };
}
writeFileSync(new URL('../src/content/app-shots.json', import.meta.url), `${JSON.stringify({ source, commit, committed, script: 'scripts/shots.mjs', files }, null, 2)}\n`);
console.log(`app pictures taken from ${commit}`);
