# Token and naming contract

**Owner-endorsed direction, Phase 0A:** use the [DTCG 2025.10 Format Module](https://www.designtokens.org/tr/2025.10/format/) for [concrete values](../tokens/foundations.json). Group `$type` applies to each child token's `$value`. All 27 concrete values were approved unchanged after [Phase 1B verification](../validation/phase-1b.md). The format does not require us to ship a resolver, generator or package.

| Path | Web mapping | Apple mapping |
| --- | --- | --- |
| space.group | --constellation-space-group: 0.75rem | 12 pt default stack gap |
| radius.panel | --constellation-radius-panel: 14px | 14 pt custom panel |
| stroke.focus-offset | --constellation-stroke-focus-offset: 3px | Prefer native focus; 3 pt custom offset |
| size.heading-3 | --constellation-size-heading-3: 1.125rem | .headline |
| weight.semibold | --constellation-weight-semibold: 600 | .semibold |
| leading.reading | --constellation-leading-reading: 1.5 | Native leading, not 1.5 pt extra spacing |

Use lower-case kebab segments joined with hyphens after `--constellation-`. Keep flattened names unique. Use the dimension unit as written in CSS. At a 16 px root, multiply rem by 16 for the reference length; use that number in points for native spacing. Map px geometry to the same number of logical points, not device pixels. These are design mappings, not physical conversions. Native text uses [semantic styles](language.md#typography), never a conversion from CSS px. Respect system metrics and scale insets where larger text requires it.

The [colour contract](colour.md), elevation order, font stacks, responsive formulas and optional mesh inputs are guidance, not unresolved or placeholder tokens. Products bind colour roles locally. The earlier draft's bare numbers and role arrays are superseded; read group type and leaf value instead. No released API or product migration is involved.

## Web components

Prefer BEM for new components: `block`, `block__element`, `block--modifier`, `block__element--modifier`. Keep the base class alongside its modifier, e.g. `preferences__hint preferences__hint--compact`. Avoid encoding DOM depth or colour names. Keep layout (`l-stack`) and single-purpose utilities (`u-tabular`) separate. Use `data-colour-context` on a scope, not a theme modifier on every component. Use native controls, pseudo-classes and meaningful attributes such as `:checked`, `:disabled`, `:focus-visible`, `[aria-pressed="true"]` and `[aria-invalid="true"]`, not parallel state classes. No wholesale renaming of existing selectors.

## Phase 1 mapping check

The [web specimen](../examples/css/app.js) reads all concrete leaves at runtime. Its display interpolation converts the viewport contribution into reference rem on resize to preserve text enlargement. The [macOS specimen](../examples/swiftui/main.swift) reads geometry directly, retaining native control metrics, semantic fonts, weights, leading and focus. Its optional double-size comparison uses preferred native point sizes, not CSS sizes. Neither platform needs generated constants. The [source check](../validation/check.mjs) compares paths and example values; see [rendered findings](../validation/README.md) for the limits of parity. No token values changed.
