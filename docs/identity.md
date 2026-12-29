# Product identity · proposed ownership

Constellation owns common roles and composition guidance. Each product owns its name, palette, marks, wordmark or typeset name, lockup, artwork masters, exports and domain language. A family can share assets by choice. Sharing a token name never grants permission to reuse another product's artwork.

| Product | Preserve | Do not generalise |
| --- | --- | --- |
| Ground Control | Deep blue #111A49 foundation, blue #353EA4, violet #7330A9 and magenta #B51C79 light, Starlight #EDE6FF dots and Frost #FAF5FF marks. Full semibold names, no separate artwork wordmark. | The exact grid, telescope, waveform and split window belong to this family. Keep each silhouette matched to its app. |
| Downlink | Teal signal rings and tightly set name; light and dark working surfaces. | Do not add stars inside the rings, impose a violet tile or turn playback state into decoration. |
| Horizons | Violet atmosphere, planetary horizon, labelled financial series and tabular values. | The CSS mark is provisional. Do not freeze it as a master or equate inflow with success and outflow with error. |

Ground Control's [guide](https://github.com/jortronQ/ground-control/blob/2dd815e/BRANDING.md) takes precedence for that family: preserve the complete canvas, allow one-eighth of its width as standalone clearance, avoid a second mask or shadow, and check 16 and 32 px. Use template marks in the menu bar. Do not retrofit the proposed three-colour recipe to its master.

## Optional six-pointed diffraction star

A product may adopt the isolated diffraction-star geometry by explicit choice; the Constellation mark, wordmark, colours and ambient composition remain website-owned. This is a reusable artwork motif, not a foundation token, compulsory product mark or replacement for the neutral round-dot artwork. The source is the `path#star` in [stars-six-point.svg](../reference/stars-six-point.svg), introduced in Phase 2 and pinned at `eee5854e851a2d3adfb240270ff52d4396247870d5225a058893cf5b9ccfae23`.

### Geometry

The filled path is centred at (0, 0), with a nominal outer radius of 1, six evenly spaced tips at 60° intervals, and six recessed vertices halfway between the tips. Its nominal inner radius is 0.26 (the source uses rounded coordinates). The upright form has a tip at the top; rotate about the origin and scale uniformly to the product's chosen radius. Preserve the sixfold symmetry and use a solid fill without an outline, stretching or extra rays.

```svg
<path d="M0-1 .13-.225 .866-.5 .26 0 .866.5 .13.225 0 1 -.13.225 -.866.5 -.26 0 -.866-.5 -.13-.225 Z"/>
```

### Optical sizes and placement

| Context | Treatment |
| --- | --- |
| Standard identity artwork | Use the exact path, with product-owned size, rotation, position and colour. Check separation against nearby stems and marks. |
| Small standalone motif | First test the original at actual rendered sizes and device pixel ratios. If thin spikes disappear, trial a modest increase in the recessed radius (e.g. 0.32 rather than 0.26) to broaden the spikes without moving their tips or changing the rotation. This is an optical trial, not an approved second master. |
| Small composite product mark or favicon | Prioritise recognition of the product silhouette; omit the star before it obscures cuts or merges with a neighbouring stroke. Use a product-approved starless or small optical variant, particularly in 16–32 CSS px placements. Test at 16, 24 and 32 px, and at the intended higher-density raster sizes. |
| Ambient decoration | The website's existing overlay uses the exact path at fixed positions and radii 0.9, 1.4 and 2 in its own 320 × 180 viewBox. These are artwork units, not CSS px or universal thresholds. Keep the field sparse and low contrast; a barely resolved decorative point is acceptable, unlike a required identity detail. |

For a small standalone optical trial, the following example uses the same angle positions with a nominal 0.32 recessed radius:

```svg
<path d="M0-1 .16-.277 .866-.5 .32 0 .866.5 .16.277 0 1 -.16.277 -.866.5 -.32 0 -.866-.5 -.16-.277 Z"/>
```

Choose any optical variant using side-by-side actual-size proofs on light, dark and relevant tile backgrounds; retain the standard geometry for larger uses. Record the adopted path, rotation, size, optical exceptions and verification in the consuming product's brand guide. Do not change the Constellation website's approved E4 negative-space star or wordmark knockout to match the ambient motif: those are separate artwork constructions. This guidance introduces no required token, asset migration or distribution change and does not authorise Phase 3.

## Brief for a consuming project

Record these decisions beside the product, not in a central palette registry:

1. Name the canonical source, owner, intended surfaces and export sizes. Define clear space and minimum size by testing the actual silhouette. Check colour, monochrome, small and both appearance variants.
2. Specify how the name is typeset or supply the approved wordmark. Document when a mark alone is recognisable. Give a standalone image the product name; hide redundant artwork beside the same accessible name.
3. Map the [colour roles](colour.md) to local values or system colours. Check text on each surface, on-action on action, focus on adjacent fills and status with text or symbols. Add domain roles locally. Mesh colours need not be usable control colours.
4. Consider an ambient mesh for the canvas, a bounded mesh for a feature or a product-owned identity mesh. Use optional dots or an explicitly adopted diffraction star only where they help. Compare against the undecorated version. Record exceptions, screenshots using synthetic content and the adopted Constellation revision. Review identity changes separately from shared foundation updates.
