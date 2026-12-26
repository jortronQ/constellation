import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, normalize, relative } from 'node:path/posix';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import MarkdownIt from './vendor/markdown-it.cjs';
import { colourProperties, tokenGroups } from './contracts.mjs';

const repository = new URL('../', import.meta.url);
const read = path => readFile(new URL(path, repository), 'utf8');
const escape = MarkdownIt().utils.escapeHtml;
const outputPath = path => path.replace(/\.md$/, '.html');
const json = async path => JSON.parse(await read(path));
const brandArtwork = ['brand-mark', 'brand-mark-small', 'wordmark', 'wordmark-paired'];

const guidance = new Map([
  ['language', 'Visual language'], ['tokens', 'Token mappings'], ['colour', 'Colour contexts'],
  ['identity', 'Product boundaries'], ['website', 'Website identity'],
  ['audit', 'Reference audit'], ['roadmap', 'Decisions and roadmap']
]);

function headingId(title, used) {
  const base = title.toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/\s/g, '-') || 'section';
  let id = base;
  for (let suffix = 1; used.has(id); suffix++) id = base + '-' + suffix;
  used.add(id);
  return id;
}

function markdownRenderer(sources, assets, sourceFiles) {
  const markdown = new MarkdownIt({ html: false });
  markdown.renderer.rules.heading_open = (tokens, index, options, env, self) => {
    const heading = tokens[index];
    const title = tokens[index + 1].content;
    const id = headingId(title, env.ids);
    heading.attrSet('id', id);
    if (heading.tag === 'h2') env.sections.push({ title, id });
    return self.renderToken(tokens, index, options);
  };

  function rewrite(token, attribute, source) {
    const href = token.attrGet(attribute);
    if (!href || /^(?:[a-z][a-z0-9+.-]*:|#|\/\/)/i.test(href)) return;
    if (href.startsWith('/')) throw new Error(`Root-relative link in ${source}: ${href}`);
    const path = href.split(/[?#]/, 1)[0];
    const suffix = href.slice(path.length);
    const target = normalize(join(dirname(source), path));
    if (assets.has(target)) return;
    if (sources.has(target)) {
      token.attrSet(attribute, relative(dirname(source), outputPath(target)) + suffix);
    } else if (target === 'examples/css/index.html') {
      // The Phase 1 HTML is a source link; it needs its own preview server to run.
      const output = target + '.txt';
      token.attrSet(attribute, relative(dirname(source), output) + suffix);
      sourceFiles.set(output, target);
    } else if (/^(?:examples|validation)\/[\w./-]+\.(?:css|js|mjs|swift|png|jpg)$/.test(target)) {
      assets.add(target);
    } else {
      throw new Error(`Unmapped local link in ${source}: ${href}`);
    }
  }

  markdown.renderer.rules.link_open = (tokens, index, options, env, self) => {
    rewrite(tokens[index], 'href', env.source);
    return self.renderToken(tokens, index, options);
  };
  const image = markdown.renderer.rules.image;
  markdown.renderer.rules.image = (tokens, index, options, env, self) => {
    rewrite(tokens[index], 'src', env.source);
    return image(tokens, index, options, env, self);
  };

  markdown.renderer.rules.table_open = (tokens, index, options, env, self) => {
    const table = self.renderToken(tokens, index, options);
    if (env.source !== 'docs/language.md' || env.sections.at(-1)?.id !== 'visual-signature') return table;
    env.closeTableRegion = true;
    const hint = `visual-signature-scroll-${index}`;
    return `<div class="guide__table">
  <p class="guide__table-hint" id="${hint}">Scroll sideways if columns are out of view.</p>
  <div class="guide__table-scroll" role="region" aria-labelledby="visual-signature" aria-describedby="${hint}" tabindex="0">
${table}`;
  };
  markdown.renderer.rules.table_close = (tokens, index, options, env, self) => {
    const table = self.renderToken(tokens, index, options);
    if (!env.closeTableRegion) return table;
    env.closeTableRegion = false;
    return table + '</div>\n</div>\n';
  };

  return markdown;
}

function guideLinks(root, file) {
  return [...guidance].map(([slug, label]) => {
    const path = `docs/${slug}.html`;
    const current = file === path ? ' aria-current="page"' : '';
    return `<li><a href="${root}${path}"${current}>${escape(label)}</a></li>`;
  }).join('\n');
}

function guidancePage(root, file, body, sections) {
  const contents = sections.map(({ title, id }) =>
    `<li><a href="#${escape(id)}">${escape(title)}</a></li>`).join('\n');
  if (contents) {
    body = body.replace('</h1>', `</h1>
      <details class="guide__contents">
        <summary>On this page</summary>
        <ul>${contents}</ul>
      </details>`);
  }
  return `  <main class="reference guide" id="main" tabindex="-1">
    <article class="guide__article">${body}</article>
    ${file === 'docs/index.html' ? '' : `<nav class="guide__navigation" aria-label="Guidance topics">
        <p>Guidance topics</p>
        <ul>${guideLinks(root, file)}</ul>
      </nav>`}
  </main>`;
}

function cssRule(selector, declarations) {
  const values = [...declarations].map(([name, value]) => `  ${name}: ${value};`).join('\n');
  return `${selector} {\n${values}\n}\n`;
}

function exportBrandArtwork(files) {
  // Fixed fills avoid stale colour-scheme raster caches for external SVG images.
  for (const name of brandArtwork) {
    const path = `reference/${name}.svg`;
    const source = String(files.get(path));
    const darkRule = /^  <style>@media \(prefers-color-scheme: dark\) \{ svg \{ fill: (#[0-9a-f]{6}); \} \}<\/style>\n/m;
    const dark = source.match(darkRule)?.[1];
    const lightFill = /^(<svg [^>]*\bfill=")#[0-9a-f]{6}(")/;
    if (!dark || !lightFill.test(source)) throw new Error(`Missing artwork colours: ${path}`);
    const light = source.replace(darkRule, '');
    files.set(path, light);
    files.set(`reference/${name}-dark.svg`, light.replace(lightFill, `$1${dark}$2`));
  }
}

export async function buildReference() {
  const layout = await read('reference/layout.html');
  const files = new Map([['.nojekyll', '']]);
  const sources = new Set([
    'README.md', 'AGENTS.md', 'examples/css/README.md', 'examples/swiftui/README.md',
    ...[...guidance.keys()].map(slug => `docs/${slug}.md`),
    'validation/README.md', 'validation/independent.md', 'validation/owner.md',
    'validation/owner-verification-results--1A.md', 'validation/owner-verification-results--1B.md',
    'validation/owner-verification-results--2A.md', 'validation/phase-1b.md', 'validation/phase-2.md'
  ]);
  const assets = new Set([
    'reference/app.js', 'reference/display.js', 'reference/contracts.mjs', 'reference/style.css', 'reference/colours.json',
    ...brandArtwork.map(name => `reference/${name}.svg`),
    'reference/favicon.svg', 'reference/favicon-32.png', 'reference/favicon.ico', 'reference/apple-touch-icon.png',
    'reference/stars-six-point.svg', 'assets/stars.svg',
    'tokens/foundations.json', 'validation/colours.json',
    'validation/captures/native-light.png', 'validation/captures/native-dark.png'
  ]);
  const sourceFiles = new Map();
  const markdown = markdownRenderer(sources, assets, sourceFiles);

  function page(file, title, content, home = false) {
    const root = '../'.repeat(file.split('/').length - 1) || './';
    const values = {
      root, content, title: escape(`${title} · Constellation`),
      script: home ? '<script type="module" src="./reference/app.js"></script>' : '',
      guidanceCurrent: file === 'docs/index.html' ? ' aria-current="page"' : '',
      evidenceCurrent: file === 'validation/README.html' ? ' aria-current="page"' : ''
    };
    files.set(file, layout.replace(/{{(\w+)}}/g, (_, name) => values[name]));
  }

  page('index.html', 'Design reference', await read('reference/home.html'), true);
  page('docs/index.html', 'Guidance', guidancePage('../', 'docs/index.html', `
      <h1 class="display">Guidance</h1>
      <p>Read the design language, map its foundations and review the decisions behind them.</p>
      <ul class="guide__directory">${guideLinks('../', 'docs/index.html')}</ul>`, []));
  for (const source of sources) {
    const text = await read(source);
    const title = text.match(/^# (.+)$/m)?.[1];
    if (!title) throw new Error('No title in ' + source);
    const file = outputPath(source);
    const env = { source, ids: new Set(['main']), sections: [] };
    const rendered = markdown.render(text, env);
    const root = '../'.repeat(file.split('/').length - 1) || './';
    page(file, title, guidancePage(root, file, rendered, env.sections));
  }

  const tokens = tokenGroups(await json('tokens/foundations.json'));
  const maps = await json('reference/colours.json');
  const palette = scheme => {
    if (maps[scheme]?.scheme !== scheme) throw new Error('Invalid website scheme: ' + scheme);
    return [['color-scheme', scheme], ...colourProperties(maps[scheme])];
  };
  const light = cssRule(':root', [...[...tokens.values()].flatMap(group => [...group]), ...palette('light')]);
  const dark = cssRule(':root', palette('dark'));
  files.set('reference/foundations.css', `/* Built from the foundation tokens and website colour maps. */\n${light}@media (prefers-color-scheme: dark) {\n${dark}}\n`);

  await Promise.all([...assets].map(async path => {
    files.set(path, await readFile(new URL(path, repository)));
  }));
  exportBrandArtwork(files);
  for (const [output, source] of sourceFiles) files.set(output, await read(source));
  return files;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const destination = process.argv[2];
  if (!destination) throw new Error('Usage: node reference/build.mjs NEW_OUTPUT_DIRECTORY');
  const files = await buildReference();
  await mkdir(destination);
  for (const [path, data] of files) {
    const output = join(destination, path);
    await mkdir(dirname(output), { recursive: true });
    await writeFile(output, data);
  }
  console.log(`Built ${files.size} static files in ${destination}`);
}
