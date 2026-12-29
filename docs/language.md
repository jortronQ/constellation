# Visual language · Phase 0A foundation

The [audit](audit.md) records observations. The owner and Tech Lead accepted the architecture, vocabulary and validation plan. The Tech Lead approved all 27 calibrated token values unchanged after [Phase 1B verification](../validation/phase-1b.md). Platform mappings and fixture-specific exceptions still apply.

## Visual signature

**A softly lit sky, a clear silhouette and a quiet place to work.** Let the product own the colours and the subject. Keep space imagery in the artwork and use plain task names in controls. Ground Control's [fixed background](https://github.com/jortronQ/ground-control/blob/2dd815e/brand-reference.html), [snap preview](https://github.com/jortronQ/ground-control/blob/2dd815e/Sources/WindowControls/SnapPreviewMesh.swift) and [icon generator](https://github.com/jortronQ/ground-control/blob/2dd815e/scripts/create-app-icon.swift) demonstrate three different jobs for a mesh.

| Pattern | Placement and behaviour | When to simplify |
| --- | --- | --- |
| Ambient | Encourage a low-contrast, viewport-fixed sky behind the whole page or window where margins remain visible. It persists as content scrolls; it is not a hero or a moving parallax effect. | Keep forms, charts and lists on quiet opaque surfaces. Use the solid canvas for dense workspaces, unreliable mobile fixed backgrounds or costly repainting. |
| Surface | Clip a more concentrated wash to a feature panel, preview or banner. It travels with that surface. Keep the reading area quiet. | Use a solid surface when crowded, narrow or over an already prominent ambient field. |
| Identity | Compose a distinctive solid mark over a self-contained colour tile. Use the approved product master at its intended sizes. | Use approved small or monochrome variants for constrained and system contexts. Never recolour an existing master to match the app. |

For new meshes use three product inputs: a broad **base**, a soft off-centre **transition** and a smaller **highlight** near an edge. Overlap radial washes or interpolate a grid with derived shades. Do not reduce this to three linear stripes or force existing artwork into three literal samples. Prefer one prominent mesh per composition.

Optional stars sit above the mesh but below the mark or content. Use a fixed seed or [fixed coordinates](../assets/stars.svg), sparse round dots with varied size and opacity, and generous gaps. Crop rather than stretch. The [optional six-pointed diffraction star](identity.md#optional-six-pointed-diffraction-star) is an alternative artwork motif where a product explicitly adopts it; the round-dot asset remains the neutral default. Keep them static, non-interactive and hidden from assistive technology. Omit them before they compete with status, data or text. Clip only decoration, never focus. Start with solid fills; restore them when gradients fail, contrast is insufficient or accessibility preferences call for simplification.

## Typography

Use the platform system sans-serif for interface text. On web start with `system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`; inherit it in form controls where appropriate. Use SwiftUI system text styles and Dynamic Type where supported. Reserve system monospace for code. Product wordmarks and approved display faces stay local, with a legible system fallback.

| Visual role | Web size at 16 px root/body | Weight | SwiftUI starting point |
| --- | --- | --- | --- |
| Display | 2.5–4rem (40–64 px), fluid | Bold | .largeTitle.bold() with a display treatment |
| Title | 2rem (32 px) | Bold | .largeTitle.bold() |
| Heading 1 | 1.5rem (24 px) | Bold | .title2.bold() |
| Heading 2 | 1.25rem (20 px) | Semibold | .title3.weight(.semibold) |
| Heading 3 | 1.125rem (18 px) | Semibold | .headline |
| Heading 4 | 1rem (16 px) | Semibold | .subheadline.weight(.semibold) |
| Label | 1rem (16 px) | Semibold | .body.weight(.semibold) or native control label |
| Body | 1rem (16 px) | Regular | .body |
| Caption | 0.875rem (14 px) | Regular | .caption |

Display is for a short introduction, not every screen. Try `clamp(2.5rem, 2rem + 2vw, 4rem)` with wrapping, not viewport-only sizing. Verify enlargement separately; adjust or remove the fluid term if it limits scaling. Use 400/600/700 for regular/semibold/bold and unitless 1.5 reading or 1.2 heading leading. Keep native leading. Avoid tight tracking in functional text. Use `font-variant-numeric: tabular-nums` or `.monospacedDigit()` for aligned amounts, ranks and timers, not whole paragraphs.

A rem follows the root, not a nested body size. Leave the user root intact; start body at 1rem. If a product deliberately scales a local reading base, apply the ratios once against that base, not recursively against parent headings. Native styles preserve relative importance, not pixel parity. Distinguish native display from title with placement and space rather than a fixed oversized font.

**Document structure is independent.** A default outline is h1 → title (or display), h2 → heading 1, h3 → heading 2, h4 → heading 3, h5 and h6 → heading 4. Keep both lower ranks semantically distinct. Choose heading levels by nesting, never for appearance; a compact h2 can use heading 3. Use native titles, sections and accessibility heading traits or levels where available. Labels are not headings.

## Spacing, density and depth

Use [token mappings](tokens.md) for logical lengths. At the reference size:

- **4 related** joins heading and hint; **8 item** separates neighbours; **12 group** separates related groups; **16 section** separates sections; **24 region** separates major regions.
- Let the parent own vertical gaps: heading → 4 → hint → 12 → controls → 16 → next section. Reset duplicate child margins. Padding separates content from its container, not from its siblings.
- Start with 16 inside panels and at narrow page edges, 24 for roomy regions, 12 for compact panels and 8 vertical by 12 horizontal inside custom controls. Align nested content to a common edge; avoid doubling native form insets. Respect safe areas.
- Dense desktop rows may use 4 or 8 vertically and native groups may retain optical gaps such as Ground Control's 10 pt. Document the reason locally. Wrap and stack before reducing targets, clipping focus or shrinking text. Choose breakpoints by fit.

Use radii 4 detail, 8 control, 14 panel and 20 feature. Reserve full rounding for dots, circular controls and short badges, not app-icon masks. Use a 1-unit divider. Prefer fill and edge changes from canvas to surface to raised, then native material or restrained shadow for floating overlays. Never rely on shadow alone. See [colour contexts and interaction](colour.md) for required mappings.

## Components and behaviour

- **Actions:** one evident primary action per group, with action fill and on-action text. Secondary actions use a quiet fill and distinct edge. Give hover a visible change, press immediate feedback, selection a persistent indicator and programmatic state. Keep keyboard focus separate from selection. Use native disabled semantics; explain unavailable actions when the reason is not obvious.
- **Fields:** label outside the input, hint below, error beside its cause and associated programmatically. Preserve entered values. Keep a required control edge stronger than a decorative divider.
- **Groups and lists:** lead with a heading, then optional guidance and aligned rows. Prefer separators over nested cards. Show a useful empty state, announce progress politely, and pair failures with a recovery action. Do not repeatedly announce rapidly changing readings.
- **Icons:** prefer platform symbols for actions and simple single-colour equivalents on the web. Match surrounding text weight and optical size. Label icon-only actions; hide duplicates beside text. A product tile is not a toolbar glyph.
- **Motion:** start static. Use platform transitions for opening, closing or confirming state, never ambient star movement. Respect Reduce Motion and prefers-reduced-motion: remove non-essential movement and leave the final state immediately legible. No shared duration is justified yet.

## Acceptance checks

### Web requirements

These are selected [WCAG 2.2 A/AA](https://www.w3.org/TR/WCAG22/) checks, not a complete conformance audit. Test independently in each supported context and state.

- **Resize text (1.4.4):** enlarge text to 200% without assistive technology. Check for lost content or functionality, including controls. Captions and images of text have exceptions.
- **Reflow (1.4.10):** separately test vertical content at 320 CSS px width (e.g. 1280 at 400% zoom), without two-axis scrolling or loss. For horizontal reading use 256 CSS px height. Confine exceptions to parts genuinely requiring two dimensions, not the whole page.
- **Text spacing (1.4.12):** apply all overrides together: line height 1.5 times font size, paragraph spacing after 2 times, letter spacing 0.12em and word spacing 0.16em. No clipping, overlap or lost functionality. These are user overrides, not default typography; apply where supported by the language and script.
- **Contrast (1.4.1, 1.4.3, 1.4.11):** require 4.5:1 for normal text, 3:1 for large text (18 pt or 14 pt bold and above) and 3:1 for necessary UI and graphic information against adjacent colours, subject to criterion exceptions. Check the worst part of a gradient. Never rely on colour alone.
- **Keyboard and focus (2.1.1, 2.1.2, 2.4.3, 2.4.7, 2.4.11):** operate without a pointer, traverse both ways in meaningful order, escape traps and see focus. Author content must not entirely hide the focused component. Check sticky headers and open overlays. Pointer targets meet 24 × 24 CSS px or a 2.5.8 exception such as sufficient spacing.
- **Relationships and announcements (1.3.1, 3.3.1, 3.3.2, 4.1.2, 4.1.3):** verify heading order, labels, groups, instructions, errors, names, roles, values and state changes with a screen reader. Expose status messages without requiring focus. Provide accessible chart values and exclude redundant decoration.

### Constellation preferences and native checks

Prefer the **entire** focused control and indicator unobscured, a 2 px ring offset 3 px or native focus, and 44 × 44 logical touch targets. These are design targets, not universal AA minima. Exercise modal entry, containment, dismissal and focus return. Check polite progress versus urgent alerts for duplicate speech.

Test light, dark, nested overrides, forced colours, increased contrast, reduced motion and reduced transparency where supported. Remove unnecessary motion, replace translucent materials with opaque fills and retain boundaries and meaning without artwork. Test native keyboard navigation, VoiceOver and large accessibility text sizes separately; web measurements alone cannot establish native usability.

## Phase 1 evidence

See the [validation matrix](../validation/README.md) before adopting the illustrative display formula. At a fixed viewport its viewport term did not double with the root. The specimen tests a rem-based alternative without changing the approved endpoints. Native display and title remain the same text style with different placement. Approval covers the token values, not a universal display formula or a requirement to override native styles.

## Phase 1A conclusions

Require proportional enlargement at fixed viewport width, not a particular script or formula. Keep gradient protection specific to the rendered artwork, native control and text metrics platform-owned, and inset exceptions driven by fit (for example, nested samples versus outer panels). These conclusions do not change any concrete value. Heading rank follows document structure on both platforms: a compact section can be level 2 and visually identical lower ranks still need separate levels 5 and 6. See [review evidence](../validation/README.md#phase-1a-remediation).
