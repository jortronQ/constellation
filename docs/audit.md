# Reference audit · 19 December 2026

Read-only review of local sibling repositories. Links identify the inspected revisions, not necessarily the latest upstream code. Downlink's working copy included additions to both HTML and CSS on a diverged branch; the links show its committed baseline. No benchmark screens, private financial records or generated builds were used as design authorities.

## Ground Control — primary

[main · 2dd815e](https://github.com/jortronQ/ground-control/tree/2dd815e4671d9a08493c73642ab3a38e767dbae0)

- The [brand guide](https://github.com/jortronQ/ground-control/blob/2dd815e/BRANDING.md) names the canonical assets. In the three [PNG previews](https://github.com/jortronQ/ground-control/tree/2dd815e/Resources), the angled telescope, five waveform bars and divided window change; the rounded inset tile, dim dots and blue–violet–magenta light stay put. The blank space between shapes matters more than star detail. The earlier Affinity file is not the master.
- The [generator](https://github.com/jortronQ/ground-control/blob/2dd815e/scripts/create-app-icon.swift) samples a 4×4 sRGB grid with smooth cubic interpolation. A fixed seed (31) places 88 dots, 3–8 units across at 1024, alpha 0.34–0.74, before the solid mark. These are reproduction details, not universal tokens.
- The [snap preview](https://github.com/jortronQ/ground-control/blob/2dd815e/Sources/WindowControls/SnapPreviewMesh.swift) instead adds three radial pools over a shaded base, supports tint changes and offers solid fill. The [menu bar](https://github.com/jortronQ/ground-control/blob/2dd815e/Sources/MenuBarUI/MenuBarIcon.swift) draws simplified template marks on a 20 × 18 pt canvas. A logo, preview and action icon have different jobs.
- [Sound](https://github.com/jortronQ/ground-control/blob/2dd815e/Sources/AudioControls/SoundView.swift) groups a semibold subheadline and secondary caption 4 pt apart, with 8/10/16 pt gaps, monospaced ranks and text for active state. [Window](https://github.com/jortronQ/ground-control/blob/2dd815e/Sources/WindowControls/WindowView.swift) uses 4/12 pt groups, 4/8 pt corners and a labelled reset action. [Popover animation](https://github.com/jortronQ/ground-control/blob/2dd815e/Sources/MenuBarUI/MenuBarApp.swift) respects Reduce Motion.
- The [offline guide](https://github.com/jortronQ/ground-control/blob/2dd815e/brand-reference.html) uses dark surfaces, two radial glows over a solid canvas with `background-attachment: fixed` (the sky stays in place as content scrolls), 1.55 body leading, tight fluid headings and a 2 px focus outline offset 4 px. It demonstrates artwork, not a dark-only app theme.

## Downlink — task-focused web UI

[feature/v0.1.3 · 92a6f29](https://github.com/jortronQ/downlink/tree/92a6f29eeac721ee6baff51d2fd32a6db4c43a84) · [CSS](https://github.com/jortronQ/downlink/blob/92a6f29/src/styles.css) · [HTML](https://github.com/jortronQ/downlink/blob/92a6f29/index.html)

A CSS radial gradient draws concentric signal rings in current colour, hidden from assistive technology beside the name. This is a symbol, not a mesh. Teal accent changes from #006178 to #8BD5E6 in dark mode; button fill and ink have separate roles. The light-first studio uses system type, 1.55 leading, 720 brand weight, 0.55rem control corners and 1.1rem panels. Actions expand at 40rem, the studio splits at 53rem. The 2 px focus outline has a 3 px offset. Seek-track forced-colour rules and separate status and error announcements are useful precedents. Keep the workspace free of decorative noise.

## Horizons — dense web UI

[chore/migrate-to-pnpm · bbca99c](https://github.com/jortronQ/horizons/tree/bbca99c56bfd85d65b6054294374b04ace56e98d) · [CSS](https://github.com/jortronQ/horizons/blob/bbca99c/public/styles.css) · [HTML](https://github.com/jortronQ/horizons/blob/bbca99c/public/index.html) · [brand plans](https://github.com/jortronQ/horizons/blob/bbca99c/README.md)

The dark-first palette has light overrides. A 35 px CSS tile, arc and dots echo the much wider layered hero with orbital lines. The hero is absent from the visible Transactions layout. Computed light-mode styles there confirmed 15.04 px body text, 750 brand weight and 8/14 px control/panel radii. The stylesheet adds 1.5 leading, tabular metrics, 1 px rules, 20 px hero corners and the same 2/3 px focus treatment as Downlink. Charts stack at 850 px, filters at 575 px and metrics reach one column at 445 px. Skip navigation and polite chart detail complement visual feedback. The planned identity review explicitly questions the face-like mark; it is not final artwork.

## What to reconcile

| Difference | Recommendation |
| --- | --- |
| Four named mesh anchors, sixteen samples, three glows or no mesh | Specify three visual roles for new meshes; preserve masters and allow plain surfaces. |
| Swift text styles vs web weights from 620 to 750 | Name emphasis levels. Keep optical adjustments local to lockups and display text. |
| 10, 13, 14 and 15 gaps alongside multiples of four | Offer a short default scale, not a compulsory grid or bulk migration. |
| Downlink line/control-line vs Horizons border; accent vs halo | Distinguish separators, required control edges and focus. Verify actual pairs rather than equating similar names. |
| Dark guide, light-first and dark-first apps | Share role names and checks, not colours, initial scheme or breakpoints. |

Only Ground Control had a dedicated tracked brand guide and icon suite in the reviewed paths. This was a source and artwork audit plus a Transactions style spot-check, not a native build, full visual regression or accessibility certification.
