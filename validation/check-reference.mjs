import assert from 'node:assert/strict';
import { buildReference } from '../reference/build.mjs';

const files = await buildReference();
const base = new URL('https://example.invalid/constellation/');
const anchors = new Map();
let checked = 0;

const icons = [
  ['icon', 'favicon.ico', 'image/x-icon', '16x16 32x32 48x48'],
  ['icon', 'favicon-32.png', 'image/png', '32x32'],
  ['icon', 'favicon.svg', 'image/svg+xml', 'any'],
  ['apple-touch-icon', 'apple-touch-icon.png', null, '180x180']
];

for (const [path, data] of files) {
  if (!path.endsWith('.html')) continue;
  const ids = new Set();
  for (const [, id] of data.matchAll(/\sid="([^"]+)"/g)) {
    assert(!ids.has(id), `${path}: duplicate id ${id}`);
    ids.add(id);
  }
  anchors.set(path, ids);
  const iconLinks = [...data.matchAll(/<link rel="(?:icon|apple-touch-icon)"[^>]*>/g)]
    .map(([link]) => {
      const attributes = new Map([...link.matchAll(/([\w-]+)="([^"]*)"/g)]
        .map(([, name, value]) => [name, value]));
      const href = attributes.get('href');
      assert(href && /^(?:\.\/|(?:\.\.\/)+)reference\//.test(href) && !attributes.has('media'),
        `${path}: icons must be project-relative and unconditional`);
      return [attributes.get('rel'), href.split('/').at(-1),
        attributes.get('type') ?? null, attributes.get('sizes')];
    });
  assert.deepEqual(iconLinks, icons, `${path}: unexpected favicon or touch icon declarations`);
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
  'brand-mark-dark.svg', 'brand-mark-small-dark.svg', 'wordmark-dark.svg', 'wordmark-paired-dark.svg',
  ...icons.map(([, name]) => name)
].map(name => `reference/${name}`).sort();
assert.deepEqual([...files.keys()].filter(path => path.startsWith('reference/')).sort(), publicReference,
  'Unexpected change to the public reference assets');
assert(files.has('.nojekyll') && files.has('index.html'), 'Missing Pages entry files');

function checkPNG(data, size) {
  assert.equal(data.subarray(0, 16).toString('hex'), '89504e470d0a1a0a0000000d49484452');
  assert.deepEqual([data.readUInt32BE(16), data.readUInt32BE(20)], [size, size]);
}

checkPNG(files.get('reference/favicon-32.png'), 32);
checkPNG(files.get('reference/apple-touch-icon.png'), 180);
const ico = files.get('reference/favicon.ico');
assert.equal(ico.subarray(0, 6).toString('hex'), '000001000300');
for (const [index, size] of [16, 32, 48].entries()) {
  const entry = 6 + 16 * index;
  assert.deepEqual([ico[entry], ico[entry + 1]], [size, size]);
  const offset = ico.readUInt32LE(entry + 12);
  const length = ico.readUInt32LE(entry + 8);
  assert(offset >= 54 && offset + length <= ico.length, 'Invalid ICO frame range');
  checkPNG(ico.subarray(offset, offset + length), size);
}

const outlines = svg => [...String(svg).matchAll(/<path\b[^>]*>/g)].map(([path]) => path);
assert.deepEqual(outlines(files.get('reference/favicon.svg')), outlines(files.get('reference/brand-mark-small.svg')),
  'The favicon must preserve the approved small mark outlines and spacing');
console.log(`Checked ${checked} local links and asset references across ${files.size} export files.`);
