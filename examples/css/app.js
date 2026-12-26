const [tokens, maps] = await Promise.all(['/tokens', '/colours'].map(async url => (await fetch(url)).json()));
const root = document.documentElement;
const byId = id => document.getElementById(id);
const system = matchMedia('(prefers-color-scheme: dark)');
const dialog = document.querySelector('dialog');
const mode = byId('mode');
const roles = 'canvas surface raised overlay controlSurface text secondaryText divider controlEdge interactiveText action onAction focus success warning error'.split(' ');
function complete(map) {
  return map && ['light', 'dark'].includes(map.scheme) &&
    roles.every(role => typeof map[role] === 'string' && /^#[0-9a-f]{6}$/i.test(map[role]));
}
for (const name of ['light', 'dark']) {
  if (!complete(maps[name]) || maps[name].scheme !== name) {
    document.querySelector('main').textContent = 'Cannot preview: incomplete ' + name + ' palette.';
    throw new Error('Invalid app colour map: ' + name);
  }
}
let origin;

for (const [group, values] of Object.entries(tokens)) {
  if (group.startsWith('$')) continue;
  for (const [name, token] of Object.entries(values)) {
    if (name.startsWith('$')) continue;
    const v = token.$value;
    root.style.setProperty('--constellation-' + group + '-' + name,
      typeof v === 'number' ? v : v.value + v.unit);
  }
}

function sample(parent, context, label) {
  const node = document.createElement('div');
  node.className = 'sample';
  node.dataset.colourContext = context;
  node.innerHTML = `<div class="sample__row">
    <strong><span aria-hidden="true" class="sample__swatch"></span> ${label}</strong>
    <button class="sample__button" type="button">Preview ${label.toLowerCase()}</button>
    </div><div class="sample__row"><span class="success">Saved</span>
    <span class="warning">Check time</span><span class="error">Missing name</span></div>`;
  node.querySelector('button').onclick = () => {
    origin = node;
    byId('dialog-title').textContent = label + ' preview';
    paint(dialog);
    dialog.showModal();
  };
  parent.append(node);
  return node;
}

const app = sample(byId('samples'), 'default', 'App');
const dark = sample(app, 'dark', 'Dark');
const light = sample(dark, 'light', 'Light');
sample(light, 'default', 'Reset');
const plum = sample(byId('samples'), 'plum', 'Plum');
sample(plum, 'unknown', 'Unknown');

// Resolve the whole map, never individual missing roles. Detached dialogues
// walk the opener's ancestry again when the app preference changes.
function resolve(scope) {
  for (let node = scope; node; node = node.parentElement) {
    const key = node.dataset.colourContext;
    if (key === 'default') break;
    if (key && Object.hasOwn(maps, key) && complete(maps[key])) return key;
  }
  return root.dataset.appearance;
}

function paint(node) {
  const key = resolve(node === dialog ? origin : node);
  node.dataset.resolved = key;
  node.style.colorScheme = maps[key].scheme;
  for (const role of roles) {
    const colour = maps[key][role];
    node.style.setProperty('--constellation-colour-' + role.replace(/[A-Z]/g, c => '-' + c.toLowerCase()), colour);
  }
}
function update() {
  root.dataset.appearance = mode.value === 'default' ? (system.matches ? 'dark' : 'light') : mode.value;
  paint(root);
  document.querySelectorAll('[data-colour-context]').forEach(paint);
  if (dialog.open) paint(dialog);
  root.toggleAttribute('data-compact', byId('density').value === 'Compact');
  root.toggleAttribute('data-stars', byId('stars').checked);
  root.toggleAttribute('data-solid', byId('solid').checked);
  byId('stars').disabled = byId('solid').checked;
}
system.addEventListener('change', update);
document.querySelector('.tools').addEventListener('change', update);

const field = byId('name');
let failedSaves = 0;
function clearFeedback() {
  failedSaves = 0;
  field.removeAttribute('aria-invalid');
  byId('error').textContent = byId('result').textContent = '';
}
field.oninput = field.form.onreset = clearFeedback;
field.form.onsubmit = event => {
  event.preventDefault();
  if ([...field.value.trim()].length < 3) {
    // Keep focus with the submitter. Replace the whole message once per attempt.
    byId('result').textContent = '';
    field.setAttribute('aria-invalid', 'true');
    byId('error').textContent = `Save attempt ${++failedSaves} failed. Enter at least three characters for the name.`;
  } else {
    clearFeedback();
    byId('result').textContent = 'Saved in this preview.';
  }
};
update();
root.dataset.ready = 'true';

// At the reference root this matches 2rem + 2vw. Do not dilute text enlargement.
function scaleDisplay() {
  root.style.setProperty('--fluid-display', (2 + innerWidth * 0.02 / 16) + 'rem');
}
scaleDisplay();
window.addEventListener('resize', scaleDisplay);
document.addEventListener('focusin', ({target}) => {
  if (target.matches(':focus-visible')) target.scrollIntoView({block: 'nearest'});
});
