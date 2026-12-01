import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { loadSource } from './load-source.mjs';

// The docs pages and the changelog are drawn from copies of the agent's
// README and CHANGELOG, as the advertised release tagged them.
const record = JSON.parse(readFileSync(new URL('../content/axio/source.json', import.meta.url), 'utf8'));
const { AXIO_VERSION, AGENT_INSTALL_REPO } = loadSource(new URL('../src/lib/products.ts', import.meta.url));
const docs = loadSource(new URL('../src/lib/docs.ts', import.meta.url));
const readme = readFileSync(new URL('../content/axio/README.md', import.meta.url), 'utf8');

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

test('the docs describe the release the site advertises', () => {
  assert.equal(record.ref, `v${AXIO_VERSION}`, 'run scripts/sync-docs.mjs with the new tag when AXIO_VERSION moves');
  assert.equal(docs.DOCS_VERSION, AXIO_VERSION);
  assert.equal(docs.RELEASES[0].version, AXIO_VERSION);
});

test('every section of the README is on exactly one docs page', () => {
  const headings = [...readme.matchAll(/^## (.+)$/gm)].map((m) => m[1]);
  const placed = docs.DOC_PAGES.flatMap((page) => page.sections);
  assert.deepEqual(placed.toSorted(), headings.toSorted(), 'place a new README section on a page in src/lib/docs.ts');
  assert.equal(new Set(docs.DOC_PAGES.map((page) => page.slug)).size, docs.DOC_PAGES.length);
});

test('every docs page has a route with its own address', () => {
  for (const page of docs.DOC_PAGES) {
    const file = new URL(`../src/app/docs/${page.slug ? `${page.slug}/` : ''}page.tsx`, import.meta.url);
    assert.ok(existsSync(file), `no page for /docs/${page.slug}`);
    const source = readFileSync(file, 'utf8');
    assert.match(source, new RegExp(`canonical: "${docs.docHref(page.slug)}"`), page.slug);
    assert.ok(docs.docSource(page.slug).trim().length > 0, `${page.slug} is empty`);
  }
});

test('a page holds its sections and nothing from the next one', () => {
  const permissions = docs.docSource('permissions');
  assert.match(permissions, /axio asks before it runs a command/);
  assert.doesNotMatch(permissions, /^## /m, 'a page of one section drops its heading: the page title carries it');
  assert.doesNotMatch(permissions, /The `Agent` tool hands/);
  const security = docs.docSource('security');
  assert.match(security, /^## Security and privacy$/m);
  assert.match(security, /^## What it leaves out$/m);
});

test('links in the README lead somewhere on the site or in the repository', () => {
  assert.equal(docs.resolveLink('#permissions'), '/docs/permissions');
  assert.equal(docs.resolveLink('#what-it-leaves-out'), '/docs/security#what-it-leaves-out');
  assert.equal(docs.resolveLink('CHANGELOG.md'), '/changelog');
  assert.equal(docs.resolveLink('SECURITY.md'), `${AGENT_INSTALL_REPO}/blob/${record.ref}/SECURITY.md`);
  assert.equal(docs.resolveLink('https://agentclientprotocol.com'), 'https://agentclientprotocol.com');
  // Every link the pages render is absolute or on this site.
  for (const page of docs.DOC_PAGES) {
    for (const [, href] of docs.docSource(page.slug).matchAll(/\]\(([^)\s]+)\)/g)) {
      assert.match(href, /^(https:\/\/|\/)/, `${page.slug}: ${href}`);
    }
  }
  // A fenced example is left as it was written.
  assert.match(docs.docSource('permissions'), /"Bash\(cargo test:\*\)"/);
});

test('the changelog lists each release, newest first, with its pull requests linked', () => {
  const versions = docs.RELEASES.map((release) => release.version);
  assert.ok(versions.length >= 9, `only ${versions.length} releases`);
  assert.equal(versions.at(-1), '0.1.0');
  for (const release of docs.RELEASES) {
    assert.match(release.date, /^\d{4}-\d{2}-\d{2}$/);
    assert.match(release.shown, /^\d{1,2} [A-Z][a-z]+ \d{4}$/);
  }
  const latest = docs.RELEASES[0];
  assert.match(latest.source, /\[#127\]\(https:\/\/github\.com\/umbra-me\/axio\/pull\/127\)/);
  assert.doesNotMatch(docs.RELEASES.map((r) => r.source).join('\n'), /^## /m);
});

test('the feed has one entry for each release', () => {
  const xml = docs.feed('https://axio.sh');
  assert.ok(xml.startsWith('<?xml version="1.0" encoding="utf-8"?>\n<feed xmlns="http://www.w3.org/2005/Atom">'));
  assert.equal(xml.match(/<entry>/g).length, docs.RELEASES.length);
  assert.match(xml, /<id>https:\/\/axio\.sh\/changelog#v0\.8\.0<\/id>/);
  assert.match(xml, /<updated>2026-11-29T00:00:00Z<\/updated>/);
  // Notes are text, so their own angle brackets and ampersands are escaped.
  assert.doesNotMatch(xml.replace(/<\/?(feed|title|id|link|updated|author|name|entry|content)\b[^>]*>|<\?xml[^>]*>/g, ''), /[<>]/);
});

test('the site links the docs and the changelog', () => {
  const site = readFileSync(new URL('../src/lib/site.ts', import.meta.url), 'utf8');
  assert.match(site, /\{ name: "Docs", href: "\/docs" \}/);
  assert.match(site, /label: "Changelog", href: "\/changelog"/);
  const sitemap = readFileSync(new URL('../src/app/sitemap.ts', import.meta.url), 'utf8');
  assert.match(sitemap, /DOC_PAGES/);
  assert.match(sitemap, /\/changelog/);
});
