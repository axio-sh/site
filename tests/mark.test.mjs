import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { loadSource } from './load-source.mjs';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const { glyphSvg, markSvg } = loadSource(new URL('../src/lib/mark.ts', import.meta.url));
const PEAK = 'M4 20 12 4l8 16';

test('the header and footer show Peak with no tile', () => {
  const jsx = read('../src/components/Mark.tsx');
  assert.ok(jsx.includes(PEAK));
  assert.doesNotMatch(jsx, /<rect|circle cx="11\.6"/);
});

test('the tab icon and social card use the bare glyph; only the home-screen icon keeps the tile', () => {
  assert.ok(glyphSvg().includes(PEAK));
  assert.doesNotMatch(glyphSvg(), /<rect/);
  assert.ok(markSvg().includes(PEAK));
  assert.match(markSvg(), /<rect/);
  assert.match(read('../src/app/icon.tsx'), /glyphDataUri\(\)/);
  assert.match(read('../src/app/opengraph-image.tsx'), /glyphDataUri\(\)/);
  assert.match(read('../src/app/apple-icon.tsx'), /markDataUri\(\)/);
});
