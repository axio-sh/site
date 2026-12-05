import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { loadSource } from './load-source.mjs';

// The docs pages and the changelog are drawn from copies of the agent's
// README and CHANGELOG, as the advertised release tagged them.
const record = JSON.parse(readFileSync(new URL('../content/axio/source.json', import.meta.url), 'utf8'));
const { AXIO_VERSION, AGENT_INSTALL_REPO, CAPTURE_VERSION, ANALYST_VERSION, POLARIS_VERSION, PRODUCT_LIST } = loadSource(new URL('../src/lib/products.ts', import.meta.url));
const docs = loadSource(new URL('../src/lib/docs.ts', import.meta.url));

test('the docs describe the release the site advertises', () => {
  assert.equal(record.ref, `v${AXIO_VERSION}`, 'run scripts/sync-docs.mjs with the new tag when AXIO_VERSION moves');
  assert.equal(docs.DOCS_VERSION, AXIO_VERSION);
  assert.equal(docs.RELEASES[0].version, AXIO_VERSION);
});

test('every section of the README is on exactly one docs page', () => {
  assert.deepEqual(docs.DOCS.unplaced, [], 'place a new README section on a page in src/lib/docs.ts');
  assert.deepEqual(docs.DOCS.missing, [], 'a page names a section the README does not have');
  const placed = docs.DOC_PAGES.flatMap((page) => page.sections);
  assert.equal(new Set(placed).size, placed.length, 'a section is on two pages');
  assert.equal(new Set(docs.DOC_PAGES.map((page) => page.slug)).size, docs.DOC_PAGES.length);
});

test('every docs page has a route with its own address', () => {
  for (const page of docs.DOC_PAGES) {
    const file = new URL(`../src/app/docs/${page.slug ? `${page.slug}/` : ''}page.tsx`, import.meta.url);
    assert.ok(existsSync(file), `no page for /docs/${page.slug}`);
    const source = readFileSync(file, 'utf8');
    assert.match(source, new RegExp(`canonical: "${docs.DOCS.href(page.slug)}"`), page.slug);
    assert.ok(docs.DOCS.source(page.slug).trim().length > 0, `${page.slug} is empty`);
  }
});

test('a page holds its sections and nothing from the next one', () => {
  const permissions = docs.DOCS.source('permissions');
  assert.match(permissions, /axio asks before it runs a command/);
  assert.doesNotMatch(permissions, /^## /m, 'a page of one section drops its heading: the page title carries it');
  assert.doesNotMatch(permissions, /The `Agent` tool hands/);
  const security = docs.DOCS.source('security');
  assert.match(security, /^## Security and privacy$/m);
  assert.match(security, /^## What it leaves out$/m);
});

test('links in the README lead somewhere on the site or in the repository', () => {
  assert.equal(docs.DOCS.resolveLink('#permissions'), '/docs/permissions');
  assert.equal(docs.DOCS.resolveLink('#what-it-leaves-out'), '/docs/security#what-it-leaves-out');
  assert.equal(docs.DOCS.resolveLink('CHANGELOG.md'), '/changelog');
  assert.equal(docs.DOCS.resolveLink('SECURITY.md'), `${AGENT_INSTALL_REPO}/blob/${record.ref}/SECURITY.md`);
  assert.equal(docs.DOCS.resolveLink('https://agentclientprotocol.com'), 'https://agentclientprotocol.com');
  // Every link the pages render is absolute or on this site.
  for (const page of docs.DOC_PAGES) {
    for (const [, href] of docs.DOCS.source(page.slug).matchAll(/\]\(([^)\s]+)\)/g)) {
      assert.match(href, /^(https:\/\/|\/)/, `${page.slug}: ${href}`);
    }
  }
  // A fenced example is left as it was written.
  assert.match(docs.DOCS.source('permissions'), /"Bash\(cargo test:\*\)"/);
});

test('the changelog lists each release, newest first, with its pull requests linked', () => {
  const versions = docs.RELEASES.map((release) => release.version);
  assert.ok(versions.length >= 9, `only ${versions.length} releases`);
  assert.equal(versions.at(-1), '0.1.0');
  for (const release of docs.RELEASES) assert.match(release.date, /^\d{4}-\d{2}-\d{2}$/);
  assert.match(docs.DOCS_UPDATED, /^\d{1,2} [A-Z][a-z]+ \d{4}$/);
  // Every pull request a release names is a link to it, in every release.
  for (const release of docs.RELEASES) {
    assert.doesNotMatch(release.source, /(?<!\[)#\d+\b(?!\]\()/, `${release.version} names a pull request without linking it`);
    for (const [, shown, linked] of release.source.matchAll(/\[#(\d+)\]\(https:\/\/github\.com\/umbra-me\/axio\/pull\/(\d+)\)/g)) {
      assert.equal(shown, linked, `${release.version}: #${shown} links pull request ${linked}`);
    }
  }
  assert.match(docs.RELEASES[0].source, /\[#\d+\]\(https:\/\/github\.com\/umbra-me\/axio\/pull\/\d+\)/);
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

// ---- The rest of the family: one page of docs each, release notes where there are releases.

const family = Object.entries(docs.FAMILY_DOCS);
const linksIn = (markdown) => [...markdown.matchAll(/\]\(([^)\s]+)\)/g)].map((match) => match[1]);
// What a document says, apart from where its links lead and how its lines are spaced.
const words = (markdown) => markdown.replace(/\[([^\]]+)\]\([^)\s]+\)/g, '$1').replace(/\s+/g, ' ').trim();

test('every product names where its docs are, and its changelog when it has releases', () => {
  for (const product of PRODUCT_LIST) {
    for (const path of [product.docs, product.changelog].filter(Boolean)) {
      const file = new URL(`../src/app${path}/page.tsx`, import.meta.url);
      assert.ok(existsSync(file), `${product.id}: no page at ${path}`);
      assert.match(readFileSync(file, 'utf8'), new RegExp(`canonical: "${path}"`), path);
    }
  }
  for (const [id, product] of family) {
    const listed = PRODUCT_LIST.find((p) => p.id === id);
    assert.equal(listed.docs, `/products/${id}/docs`);
    assert.equal(Boolean(listed.changelog), product.releases.length > 0, `${id}: a changelog page needs releases, and releases need a page`);
  }
});

test('a family page says what the product\u2019s README says, only its links changed', () => {
  for (const [id, product] of family) {
    const readme = readFileSync(new URL(`../content/${id}/README.md`, import.meta.url), 'utf8').replace(/^\s*# .*\n/, '');
    assert.equal(words(product.page), words(readme), `${id}: the page's words are not the README's`);
    assert.ok(product.contents.length > 1, `${id}: no sections to list`);
  }
});

test('a family page links only where a visitor can go', () => {
  for (const [id, product] of family) {
    for (const href of [...linksIn(product.page), ...product.releases.flatMap((release) => linksIn(release.source))]) {
      assert.match(href, /^(https:\/\/|\/|#|mailto:)/, `${id}: ${href}`);
      assert.doesNotMatch(href, docs.PRIVATE_REPO, `${id}: ${href} is a repository a visitor cannot open`);
      // A product whose own repository is private links none of its files.
      if (!product.open) assert.ok(!href.startsWith(product.repo), `${id}: ${href}`);
    }
  }
});

test('the family\u2019s documents are the ones for the versions the site advertises', () => {
  assert.equal(docs.FAMILY_DOCS.capture.ref, `v${CAPTURE_VERSION}`);
  assert.equal(docs.FAMILY_DOCS.capture.releases[0].version, CAPTURE_VERSION);
  assert.equal(docs.FAMILY_DOCS.analyst.releases[0].version, ANALYST_VERSION);
  // Polaris heads a release with its version and build, and has no dates.
  assert.ok(docs.FAMILY_DOCS.polaris.releases[0].label.startsWith(`${POLARIS_VERSION} (`));
  assert.equal(new Set(docs.FAMILY_DOCS.polaris.releases.map((release) => release.version)).size, docs.FAMILY_DOCS.polaris.releases.length, 'two releases share an address');
});

test('a product has a feed when its newest release has a date', () => {
  for (const [id, product] of family) {
    const feedRoute = existsSync(new URL(`../src/app/products/${id}/changelog/feed.xml/route.ts`, import.meta.url));
    assert.equal(feedRoute, Boolean(product.feed), `${id}: the feed route and the feed disagree`);
    if (!product.feed) continue;
    const xml = product.feed('https://axio.sh', id);
    assert.equal(xml.match(/<entry>/g).length, product.releases.filter((release) => release.date).length);
    assert.match(xml, new RegExp(`<id>https://axio\\.sh/products/${id}/changelog</id>`));
  }
  assert.deepEqual(family.filter(([, product]) => product.feed).map(([id]) => id), ['capture', 'analyst']);
});

test('every docs page lists all of them, with the one being read marked', () => {
  for (const page of docs.DOC_PAGES) {
    const nav = docs.docsNav(page.slug);
    assert.equal(nav.length, docs.DOC_PAGES.length, 'the first page is in the list too');
    assert.deepEqual(nav.filter((item) => item.current).map((item) => item.href), [docs.DOCS.href(page.slug)]);
  }
  assert.equal(docs.docsNav('permissions')[0].title, 'Getting started');
  assert.equal(docs.docsNav('permissions')[0].href, '/docs');
});
