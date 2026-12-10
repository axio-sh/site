import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { loadSource } from './load-source.mjs';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const record = JSON.parse(read('../src/content/app-shots.json'));
const { APP_POINTS, APP_SHOTS } = loadSource(new URL('../src/lib/app.ts', import.meta.url));

test('the app’s pictures are the ones recorded from its repository', () => {
  assert.equal(record.source, 'https://github.com/umbra-me/axio-desktop');
  assert.match(record.commit, /^[0-9a-f]{40}$/);
  assert.match(record.committed, /^\d{4}-\d{2}-\d{2}$/);
  // Beside the pictures, public/app holds the desktop app's update feed (tested below).
  const pictures = readdirSync(new URL('../public/app/', import.meta.url)).filter((name) => name !== 'update.json');
  assert.deepEqual(pictures.toSorted(), Object.keys(record.files).toSorted());
  for (const [name, file] of Object.entries(record.files)) {
    const path = new URL(`../public/app/${name}`, import.meta.url);
    assert.equal(createHash('sha256').update(readFileSync(path)).digest('hex'), file.sha256, `public/app/${name} is not the recorded picture: take it again with scripts/app-shots.mjs`);
    // A picture a phone has to fetch stays small.
    assert.ok(statSync(path).size <= 200_000, `${name} is ${statSync(path).size} bytes`);
    assert.ok(file.width > 0 && file.height > 0 && file.from.endsWith('.png'), name);
  }
});

test('each picture the pages show is recorded, sized and described', () => {
  const shots = Object.values(APP_SHOTS);
  assert.ok(shots.length >= 2);
  for (const shot of shots) {
    const name = shot.src.replace('/app/', '');
    assert.ok(existsSync(new URL(`../public${shot.src}`, import.meta.url)), shot.src);
    assert.deepEqual([shot.width, shot.height], [record.files[name].width, record.files[name].height], name);
    assert.ok(shot.alt.length > 40, `${name}: the picture needs words for someone who cannot see it`);
    assert.ok(shot.caption.length > 20, name);
  }
  assert.equal(new Set(shots.map((shot) => shot.alt)).size, shots.length);
});

test('the app page shows the pictures and links the download', () => {
  const page = read('../src/app/app/page.tsx');
  assert.match(page, /canonical: "\/app"/);
  assert.match(page, /In development/);
  assert.match(page, /APP_DOWNLOAD/);
  assert.match(page, /APP_UPGRADE/);
  for (const id of Object.keys(APP_SHOTS)) assert.match(page, new RegExp(`APP_SHOTS\\.${id}\\b`), `${id} is not on the page`);
  // The pictures are of a demo, and the page says so where a visitor reads it.
  assert.match(page, /No\s+model\s+was\s+called/);
  assert.doesNotMatch(page, /href="[^"]*axio-desktop/, 'the app’s repository is private');
  assert.ok(APP_POINTS.length >= 3);
  assert.match(page, /<AgentLogos \/>/, 'the page shows the agents the app runs');
});

test('each point about the app has an icon Tessera draws', async () => {
  const { icons } = await import('@tessera/ui');
  for (const point of APP_POINTS) assert.equal(typeof icons[`${point.icon}Icon`], 'function', point.text);
  assert.equal(new Set(APP_POINTS.map((point) => point.icon)).size, APP_POINTS.length);
});

test('the pages that drew the app show it and lead to its page', () => {
  for (const path of ['../src/app/page.tsx', '../src/app/products/agent/page.tsx']) {
    const source = read(path);
    assert.match(source, /<AppShot /, `${path} shows no picture of the app`);
    assert.match(source, /href="\/app"/, `${path} does not link the app page`);
    assert.doesNotMatch(source, /\bSurface\b/, `${path} still draws the app`);
  }
  assert.ok(!existsSync(new URL('../src/components/Surface.tsx', import.meta.url)));
  assert.ok(!existsSync(new URL('../src/content/agent-surface.ts', import.meta.url)));
});

test('the sitemap lists the app page', () => {
  // Read as source: the sitemap imports through the bundler's aliases, which this loader does not resolve.
  assert.match(read('../src/app/sitemap.ts'), /url: `\$\{SITE\}\/app`/);
});

test('the desktop update feed names a signed archive from the public releases repository', () => {
  const feed = JSON.parse(read('../public/app/update.json'));
  assert.match(feed.version, /^\d+\.\d+\.\d+$/);
  const platforms = Object.entries(feed.platforms);
  assert.ok(platforms.length >= 1);
  for (const [platform, { url, signature }] of platforms) {
    assert.ok(url.startsWith(`https://github.com/axio-sh/desktop-releases/releases/download/v${feed.version}/`), `${platform}: ${url}`);
    assert.ok(url.endsWith(`Axio-${feed.version}-${platform.split('-')[1]}.app.tar.gz`), `${platform}: ${url}`);
    // A minisign signature whose trusted comment carries the same version.
    assert.match(Buffer.from(signature, 'base64').toString('utf8'), new RegExp(`version:${feed.version.replaceAll('.', '\\.')}\\b`));
  }
});

test('the app download is the public release the update feed names, and no page says there is none', () => {
  const products = read('../src/lib/products.ts');
  const version = products.match(/export const APP_VERSION = "([^"]+)"/)?.[1];
  assert.ok(version, 'APP_VERSION');
  assert.equal(version, JSON.parse(read('../public/app/update.json')).version, 'the download and the update feed name one version');
  assert.match(products, /https:\/\/github\.com\/axio-sh\/desktop-releases\/releases\/download\/v\$\{APP_VERSION\}\/\$\{APP_DMG\}/);
  assert.match(products, /Axio-\$\{APP_VERSION\}-arm64\.dmg/);
  assert.match(products, /On 0\.1\.0\? Download 0\.2\.0 once; after that, updates arrive automatically\./);
  const download = read('../src/app/download/page.tsx');
  assert.match(download, /APP_DOWNLOAD/);
  assert.match(download, /APP_UPGRADE/);
  for (const file of ['app/page.tsx', 'app/app/page.tsx', 'app/download/page.tsx', 'app/products/agent/page.tsx', 'app/about/page.tsx', 'content/ways.tsx', 'lib/products.ts']) {
    assert.doesNotMatch(read(`../src/${file}`), /cannot be downloaded|no download|has no download/i, file);
  }
});
