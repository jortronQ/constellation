import { tokenGroups, complete, colourProperties } from './contracts.mjs';

const byId = id => document.getElementById(id);

async function readJSON(path) {
  const response = await fetch(new URL(path, import.meta.url));
  if (!response.ok) throw new Error(`Cannot read ${path}: ${response.status}`);
  return response.json();
}

function enableCopy(control, code, result, description) {
  if (!navigator.clipboard?.writeText) return false;
  control.addEventListener('click', async () => {
    const label = description();
    try {
      await navigator.clipboard.writeText(code.textContent);
      result.textContent = `Copied ${label}.`;
    } catch {
      result.textContent = 'Clipboard unavailable. Select and copy from the code block.';
    }
  });
  return true;
}

function showTokens(groups) {
  const picker = byId('token-group');
  const code = byId('css-values');
  const copy = byId('copy-css');
  const result = byId('copy-result');

  for (const group of groups.keys()) {
    picker.add(new Option(group[0].toUpperCase() + group.slice(1), group));
  }
  function showGroup() {
    const declarations = groups.get(picker.value);
    const lines = [...declarations].map(([property, value]) => `  ${property}: ${value};`);
    code.textContent = [':root {', ...lines, '}'].join('\n');
    result.textContent = '';
  }

  picker.addEventListener('change', showGroup);
  copy.hidden = !enableCopy(copy, code, result, () => 'CSS for ' + picker.selectedOptions[0].text);
  showGroup();
  byId('token-output').hidden = false;
}

function enablePlayground(maps) {
  const specimen = byId('specimen');
  const appearance = byId('appearance');
  const system = matchMedia('(prefers-color-scheme: dark)');
  const dialog = byId('preview');
  const opener = byId('open-preview');
  const scopes = specimen.querySelectorAll('[data-colour-context]');

  for (const name of ['light', 'dark']) {
    if (!complete(maps[name]) || maps[name].scheme !== name) {
      throw new Error('Incomplete fixture map: ' + name);
    }
  }

  function resolve(node, appAppearance) {
    for (let scope = node; scope; scope = scope.parentElement) {
      const context = scope.dataset.colourContext;
      if (context === 'default') return appAppearance;
      if (Object.hasOwn(maps, context) && complete(maps[context])) return context;
    }
    return appAppearance;
  }

  function paint(node, context) {
    const map = maps[context];
    node.style.colorScheme = map.scheme;
    for (const [property, value] of colourProperties(map)) node.style.setProperty(property, value);
  }

  function appAppearance() {
    const preferred = system.matches ? 'dark' : 'light';
    return appearance.value === 'default' ? preferred : appearance.value;
  }

  function update() {
    const current = appAppearance();
    paint(specimen, current);
    for (const scope of scopes) paint(scope, resolve(scope, current));
    if (dialog.open) paint(dialog, resolve(opener, current));
    specimen.dataset.density = byId('density').value;
    specimen.dataset.artwork = byId('artwork').value;
    specimen.toggleAttribute('data-narrow', byId('narrow').checked);
  }

  opener.addEventListener('click', () => {
    paint(dialog, resolve(opener, appAppearance()));
    dialog.showModal();
  });
  system.addEventListener('change', update);
  document.querySelector('.settings').addEventListener('change', update);
  window.addEventListener('pageshow', update);
  enableNote();
  update();
  byId('workbench').hidden = false;
  byId('preview-status').textContent = '';
  byId('preview-status').hidden = true;
}

function enableNote() {
  const field = byId('observation');
  const error = byId('note-error');
  const result = byId('note-result');
  let failures = 0;

  function clearFeedback() {
    failures = 0;
    field.removeAttribute('aria-invalid');
    error.textContent = result.textContent = '';
  }
  field.addEventListener('input', clearFeedback);
  field.form.addEventListener('reset', clearFeedback);
  field.form.addEventListener('submit', event => {
    event.preventDefault();
    if ([...field.value.trim()].length < 3) {
      // Follow Phase 1B: retain focus and replace one persistent alert per failure.
      if (result.textContent) result.textContent = '';
      field.setAttribute('aria-invalid', 'true');
      error.textContent = `Save attempt ${++failures} failed. Enter at least three characters for the name.`;
    } else {
      clearFeedback();
      result.textContent = 'Saved in this preview.';
    }
  });
}

byId('native-copy').hidden = !enableCopy(
  byId('copy-swift'), byId('swift-values'), byId('swift-copy-result'), () => 'SwiftUI'
);
const [tokens, colours] = await Promise.allSettled([
  readJSON('../tokens/foundations.json').then(source => showTokens(tokenGroups(source))),
  readJSON('../validation/colours.json')
]);
if (tokens.status === 'rejected') {
  byId('token-status').textContent = 'Could not load the token explorer. The approved JSON is linked above.';
  console.error(tokens.reason);
}
try {
  if (colours.status === 'rejected') throw colours.reason;
  enablePlayground(colours.value);
} catch (error) {
  byId('preview-status').textContent = 'Could not load the interactive preview. The guidance and source links remain available.';
  console.error(error);
}
