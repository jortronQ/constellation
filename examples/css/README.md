# Web specimen · Phase 1

From the checkout root run `node examples/css/serve.mjs` with a free port (default 4387; pass another as the last argument). Visit [the loopback preview](http://127.0.0.1:4387/). Stop your own server with Ctrl+C. No install. [HTML](index.html), [CSS](style.css) and [behaviour](app.js) read the shared JSON through the [preview server](serve.mjs). The specimen scales its fluid display in rem on resize to preserve root enlargement; see [results](../../validation/README.md).

## Phase 1A checks

Unknown inside Plum inherits the full Plum map. The dialogue resolves the opener’s ancestry again on appearance changes. Explicit default bypasses local overrides. Invalid optional maps are skipped as a whole. [Repeat the browser checks](../../validation/README.md#repeat-checks); [private phone access](../../validation/owner.md) is optional and never enabled by default.

## Phase 0A mapping excerpt · illustrative only

The host sets `data-appearance` on the root to the resolved app preference (light or dark), updating it on change. Unmarked descendants inherit. The following [context map](../../docs/colour.md) uses adaptive system colours to show **all** slots without prescribing a product palette. Status text needs an explicit word or symbol. A product variant must bind its own complete map and scheme.

```css
:root { color-scheme: light dark; }
:root[data-appearance="light"],
:root[data-appearance="light"] [data-colour-context="default"],
[data-colour-context="light"] { color-scheme: light; }
:root[data-appearance="dark"],
:root[data-appearance="dark"] [data-colour-context="default"],
[data-colour-context="dark"] { color-scheme: dark; }

:root, [data-colour-context]:is([data-colour-context="default"],
  [data-colour-context="light"], [data-colour-context="dark"]) {
  --constellation-colour-canvas: Canvas;
  --constellation-colour-surface: Canvas;
  --constellation-colour-raised: Canvas;
  --constellation-colour-overlay: Canvas;
  --constellation-colour-control-surface: Field;
  --constellation-colour-text: CanvasText;
  --constellation-colour-secondary-text: CanvasText;
  --constellation-colour-divider: ButtonBorder;
  --constellation-colour-control-edge: FieldText;
  --constellation-colour-interactive-text: LinkText;
  --constellation-colour-action: ButtonFace;
  --constellation-colour-on-action: ButtonText;
  --constellation-colour-focus: Highlight;
  --constellation-colour-success: CanvasText;
  --constellation-colour-warning: CanvasText;
  --constellation-colour-error: CanvasText;
  color: var(--constellation-colour-text);
  background-color: var(--constellation-colour-canvas);
}
```

A compact semantic h2 uses **heading 3**. The label uses the **label** role; the checkbox keeps its native appearance. Remove the outer context to inherit the app. A nested `data-colour-context="default"` would instead reset to the app inside the dark scope.

```html
<div data-colour-context="dark">
  <section class="preferences" aria-labelledby="preview-title">
    <header>
      <h2 class="preferences__heading" id="preview-title">Preview</h2>
      <p class="preferences__hint" id="preview-hint">Use a plain background instead of a gradient.</p>
    </header>
    <label class="preferences__label">
      <input type="checkbox" aria-describedby="preview-hint"> Use solid colour
    </label>
  </section>
</div>
```

Hand-mapped [token subset](../../tokens/foundations.json). The product binds checkbox state to the preview separately.

```css
:root {
  --constellation-space-related: 0.25rem;
  --constellation-space-item: 0.5rem;
  --constellation-space-group: 0.75rem;
  --constellation-space-section: 1rem;
  --constellation-size-heading-3: 1.125rem;
  --constellation-size-label: 1rem;
  --constellation-size-caption: 0.875rem;
  --constellation-size-body: 1rem;
  --constellation-weight-regular: 400;
  --constellation-weight-semibold: 600;
  --constellation-leading-reading: 1.5;
  --constellation-leading-heading: 1.2;
  --constellation-stroke-rule: 1px;
  --constellation-stroke-focus: 2px;
  --constellation-stroke-focus-offset: 3px;
  --constellation-radius-panel: 14px;
}
.preferences {
  display: grid;
  gap: var(--constellation-space-group);
  padding: var(--constellation-space-section);
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  font-size: var(--constellation-size-body);
  font-weight: var(--constellation-weight-regular);
  line-height: var(--constellation-leading-reading);
  color: var(--constellation-colour-text);
  background: var(--constellation-colour-surface);
  border: var(--constellation-stroke-rule) solid var(--constellation-colour-divider);
  border-radius: var(--constellation-radius-panel);
}
.preferences__heading {
  margin: 0;
  font-size: var(--constellation-size-heading-3);
  line-height: var(--constellation-leading-heading);
  font-weight: var(--constellation-weight-semibold);
}
.preferences__hint {
  margin: var(--constellation-space-related) 0 0;
  font-size: var(--constellation-size-caption);
  color: var(--constellation-colour-secondary-text);
}
.preferences__label {
  display: flex;
  align-items: center;
  gap: var(--constellation-space-item);
  min-height: 44px;
  font-size: var(--constellation-size-label);
  font-weight: var(--constellation-weight-semibold);
}
.preferences__label input:focus-visible {
  outline: var(--constellation-stroke-focus) solid var(--constellation-colour-focus);
  outline-offset: var(--constellation-stroke-focus-offset);
}
```

For a separate, empty, aria-hidden surface layer, apply `sky sky--mesh` only with a complete set of product inputs and enabled decoration. Remove the modifier for solid mode. The solid fill survives missing variables or unsupported gradients. Use the [optional mask](../../assets/stars.svg) above the mesh only, not on the controls. For ambient use, keep the artwork fixed behind the scrolling content on suitable devices; fall back to the canvas elsewhere.

```css
.sky { pointer-events: none; background-color: var(--constellation-colour-surface); }
.sky--mesh {
  background-image:
    radial-gradient(ellipse at 88% 72%, var(--product-highlight), transparent 60%),
    radial-gradient(ellipse at 48% 35%, var(--product-transition), transparent 68%),
    linear-gradient(var(--product-base), var(--product-base));
}
@media (forced-colors: active), (prefers-contrast: more), (prefers-reduced-transparency: reduce) {
  .sky--mesh { background-image: none; }
}
```
