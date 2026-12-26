// Run in the local specimen's developer console. Uses synthetic form input.
// Reload afterwards to restore the initial view.
(async () => {
  const find = selector => document.querySelector(selector);
  const assert = (ok, message) => { if (!ok) throw new Error(message); };
  const maps = await (await fetch('/colours')).json();
  const samples = [...document.querySelectorAll('.sample')];
  const dialog = find('dialog');
  const mode = find('#mode');
  const select = value => {
    mode.value = value;
    mode.dispatchEvent(new Event('change', {bubbles: true}));
  };
  function check(node, expected) {
    const style = getComputedStyle(node);
    assert(node.dataset.resolved === expected, 'Unexpected context: ' + node.dataset.resolved);
    for (const [name, value] of Object.entries(maps[expected])) {
      const key = name.replace(/[A-Z]/g, c => '-' + c.toLowerCase());
      const actual = name === 'scheme' ? style.colorScheme :
        style.getPropertyValue('--constellation-colour-' + key).trim();
      assert(actual === value, expected + ': ' + name);
    }
  }
  assert(samples.length === 6, 'Expected six groups');
  const variant = maps.plum?.focus ? 'plum' : null;
  for (const app of ['light', 'dark']) {
    select(app);
    const expected = [app, 'dark', 'light', app, variant || app, variant || app];
    for (const [i, node] of samples.entries()) {
      check(node, expected[i]);
      const button = node.querySelector('button');
      button.focus();
      button.click();
      assert(dialog.open && document.activeElement === find('#dialog-title'), 'Dialogue title focus');
      check(dialog, expected[i]);
      const next = app === 'light' ? 'dark' : 'light';
      select(next);
      check(dialog, i === 0 || i === 3 || (i >= 4 && !variant) ? next : expected[i]);
      dialog.close();
      assert(document.activeElement === button, 'Focus return');
      select(app);
    }
  }
  const input = find('#name');
  input.form.reset();
  const save = input.form.querySelector('.button--primary');
  const error = find('#error');
  save.focus();
  for (let i = 1; i <= 2; i++) {
    save.click();
    assert(input.getAttribute('aria-invalid') === 'true' && error.textContent.includes('attempt ' + i) &&
      document.activeElement === save && !find('#result').textContent, 'Invalid submission');
  }
  input.value = 'Ridge';
  input.dispatchEvent(new Event('input', {bubbles: true}));
  assert(!error.textContent && !input.hasAttribute('aria-invalid'), 'Correction');
  input.form.requestSubmit();
  assert(!input.hasAttribute('aria-invalid') && find('#result').textContent, 'Valid submission');
  input.form.reset();
  assert(!input.value && !find('#result').textContent, 'Clear success');
  input.focus();
  input.form.requestSubmit();
  assert(document.activeElement === input && error.textContent.includes('attempt 1'), 'Field submission');
  input.form.reset();
  assert(!error.textContent && !input.hasAttribute('aria-invalid'), 'Clear error');
  select('default');
  console.log('Passed: contexts, detached previews, live changes, focus return and form states.');
})();
