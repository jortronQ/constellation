// Source parity and opaque sRGB pairs only. This does not inspect rendered controls.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
const tokens = JSON.parse(read('../tokens/foundations.json'));
const css = read('../examples/css/style.css');
const native = read('../examples/swiftui/main.swift');
const palette = JSON.parse(read('colours.json'));
const roles = [...read('../docs/colour.md').matchAll(/^\| ([a-z][A-Za-z]+) \|/gm)].map(m => m[1]);
const names = new Map();
for (const [group, entries] of Object.entries(tokens)) {
  if (group.startsWith('$')) continue;
  for (const [key, leaf] of Object.entries(entries)) {
    if (key.startsWith('$')) continue;
    const name = group + '-' + key;
    assert(!names.has(name), name);
    const v = leaf.$value;
    if (entries.$type === 'dimension') {
      assert(Number.isFinite(v.value));
      assert.equal(v.unit, ['size', 'space'].includes(group) ? 'rem' : 'px');
      names.set(name, v.value + v.unit);
    } else {
      assert.equal(entries.$type, group === 'weight' ? 'fontWeight' : 'number');
      assert(Number.isFinite(v) && v > 0 && v <= 1000);
      names.set(name, String(v));
    }
  }
}
assert.equal(names.size, 27);
assert.equal(roles.length, 16);
const properties = new Set([...names.keys(), ...roles.map(r => 'colour-' + r.replace(/[A-Z]/g, c => '-' + c.toLowerCase()))]);
for (const [, name] of css.matchAll(/var\(--constellation-([\w-]+)/g)) assert(properties.has(name), name);
for (const name of names.keys()) assert(css.includes('var(--constellation-' + name + ')'), name);
for (const [, name, value] of read('../examples/css/README.md').matchAll(/--constellation-([\w-]+): ([^;]+);/g)) {
  if (!name.startsWith('colour-')) assert.equal(value, names.get(name), name);
}
for (const [, fn, key] of native.matchAll(/(gap|radius)\("([^"]+)"\)/g)) {
  assert(names.has((fn === 'gap' ? 'space' : fn) + '-' + key), key);
}
for (const [, role] of native.matchAll(/(?:c|colours)\["(\w+)"\]/g)) assert(roles.includes(role), role);

function luminance(hex) {
  assert.match(hex, /^#[0-9a-f]{6}$/i);
  const channels = hex.slice(1).match(/../g).map(x => parseInt(x, 16) / 255)
    .map(x => x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4);
  return channels.reduce((sum, x, i) => sum + x * [0.2126, 0.7152, 0.0722][i], 0);
}
for (const [context, map] of Object.entries(palette)) {
  assert.deepEqual(Object.keys(map).sort(), [...roles, 'scheme'].sort());
  assert(['light', 'dark'].includes(map.scheme));
  for (const role of roles) luminance(map[role]);
  const results = {text: [], ui: []};
  function compare(a, b, kind) {
    const [low, high] = [a,b].map(k => luminance(map[k])).sort((x,y) => x-y);
    const ratio = (high + 0.05) / (low + 0.05);
    assert(ratio >= (kind === 'text' ? 4.5 : 3), [context,a,b,ratio].join(' '));
    results[kind].push(ratio);
  }
  for (const fill of ['canvas','surface','raised','overlay','controlSurface']) {
    for (const ink of ['text','secondaryText','interactiveText','success','warning','error']) compare(ink, fill, 'text');
    for (const edge of ['focus','controlEdge','action']) compare(edge, fill, 'ui');
  }
  compare('onAction', 'action', 'text');
  console.log(context, ...Object.entries(results).map(([k,v]) => k + ' minimum ' + Math.min(...v).toFixed(2)));
}
console.log(names.size, 'token paths;', roles.length, 'roles per map');

// Both fixture loaders must reject missing roles, including roles not shown in a row.
const web = read('../examples/css/app.js');
for (const source of [native, web]) {
  const declared = source.match(/(?:let|const) roles = ['"]([a-zA-Z ]+)['"]/);
  assert.deepEqual(declared?.[1].split(' ').sort(), [...roles].sort(), 'Fixture role contract');
}
const outline = [...read('../examples/css/index.html').matchAll(/<h([1-6])\b[^>]*>([^<]+)<\/h\d>/g)];
assert.deepEqual(outline.map(match => match[1]), ['1','2','2','2','3','4','5','6']);
for (const [, level, title] of outline) {
  const start = native.indexOf('Text("' + title + '")');
  assert(start >= 0, title);
  const heading = native.slice(start).split('\n', 2).join(' ');
  assert(heading.includes('.accessibilityAddTraits(.isHeader).accessibilityHeading(.h' + level + ')'), title);
}
console.log('Fixture role lists and eight heading declarations agree (source only).');
