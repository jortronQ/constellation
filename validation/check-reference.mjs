import assert from 'node:assert/strict';
import { buildReference } from '../reference/build.mjs';

const files = await buildReference();
const base = new URL('https://example.invalid/constellation/');
const anchors = new Map();
let checked = 0;

for (const [path, data] of files) {
  if (!path.endsWith('.html')) continue;
  const ids = new Set();
  for (const [, id] of data.matchAll(/\sid="([^"]+)"/g)) {
    assert(!ids.has(id), `${path}: duplicate id ${id}`);
    ids.add(id);
  }
  anchors.set(path, ids);
}

function checkLink(source, value) {
  // External links are references, not dependencies of the static export.
  if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(value)) return;
  const url = new URL(value, new URL(source, base));
  assert(url.origin === base.origin && url.pathname.startsWith(base.pathname),
    `${source}: ${value} leaves the project prefix`);
  const path = decodeURIComponent(url.pathname.slice(base.pathname.length));
  const target = !path || path.endsWith('/') ? path + 'index.html' : path;
  assert(files.has(target), `${source}: missing ${value} (${target})`);
  if (url.hash && anchors.has(target)) {
    assert(anchors.get(target).has(decodeURIComponent(url.hash.slice(1))),
      `${source}: missing fragment ${value}`);
  }
  checked++;
}

for (const [path, data] of files) {
  if (path.endsWith('.html')) {
    for (const [, value] of data.matchAll(/\s(?:href|src)="([^"]+)"/g)) checkLink(path, value);
    for (const [, value] of data.matchAll(/\ssrcset="([^"]+)"/g)) {
      for (const candidate of value.split(',')) checkLink(path, candidate.trim().split(/\s+/, 1)[0]);
    }
  } else if (path.startsWith('reference/') && path.endsWith('.css')) {
    // The Phase 1 specimen CSS is a source download for its own preview server.
    for (const [, value] of String(data).matchAll(/url\(\s*["']?([^"'\s)]+)["']?\s*\)/g)) checkLink(path, value);
  }
}

const publicReference = [
  'app.js', 'display.js', 'contracts.mjs', 'foundations.css', 'style.css', 'colours.json',
  'brand-mark.svg', 'brand-mark-small.svg', 'wordmark.svg', 'wordmark-paired.svg', 'stars-six-point.svg',
  'brand-mark-dark.svg', 'brand-mark-small-dark.svg', 'wordmark-dark.svg', 'wordmark-paired-dark.svg'
].map(name => `reference/${name}`).sort();
assert.deepEqual([...files.keys()].filter(path => path.startsWith('reference/')).sort(), publicReference,
  'Unexpected change to the public reference assets');
assert(files.has('.nojekyll') && files.has('index.html'), 'Missing Pages entry files');
console.log(`Checked ${checked} local links and asset references across ${files.size} export files.`);
