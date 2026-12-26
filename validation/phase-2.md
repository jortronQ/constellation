# Phase 2 · local reference verification

25 December 2026 · Built from `main` at `fa53708`. Ready for local review, not publication approval.

The initial reference reads the [approved foundations](../tokens/foundations.json) and reuses the synthetic [Phase 1 colour fixture](colours.json), neutral stars and existing macOS captures. It does not copy product assets, bind a shared product palette or change either Phase 1 specimen. The synthetic bounded artwork and narrow preview width are local examples, not new design conventions. No hosting settings or workflows were changed.

## Local results

| Check | Result |
| --- | --- |
| Source parity | `node validation/check.mjs` passed: 27 approved token paths, 16 fixture roles per map and the original Phase 1 heading declarations. JSON parsed; neutral SVG parsed with `xmllint`. |
| Static hosting | Chrome loaded at both the root and `/constellation/`. The prefixed page loaded its scripts, styles, JSON, SVG and both native images without escaping the prefix. Direct local links and fragment targets resolved. With scripting off, the guidance, SwiftUI excerpt, captures and source links remained readable and inactive controls were hidden. A missing colour fixture reported the failure without removing guidance or the token explorer. |
| Mappings | All 27 displayed CSS declarations and applied properties matched the JSON, including their units. Copied CSS and SwiftUI text matched the displayed snippets. Simulated clipboard denial left text available to select. |
| Playground | System, light and dark; roomy and compact; mesh with and without stars; solid; and the narrow specimen worked. Live system changes updated the default reset and its open dialogue while the fixed dark/light overrides retained their schemes. Forced colours, increased contrast and reduced transparency suppressed decoration in browser emulation. The reference has no authored motion. |
| Phase 1B behaviour | Keyboard traversal exposed focus, including forward and reverse navigation and skip-to-content. Chrome's accessibility tree showed the heading hierarchy, named controls and named modal without background controls. Modal entry focused the title; Close and Escape returned focus to the opener. Two consecutive failed saves produced one numbered alert-region update each without moving focus. Valid retry exposed polite success; Clear removed feedback. |
| Layout | Checked 320 CSS px reflow, 200% root text enlargement at a fixed desktop viewport and all four text-spacing overrides together. No page-level horizontal overflow or clipped tested controls. Checked a simulated touch profile at 390 × 844 and after rotation to 844 × 390. Inspected desktop and 320 px renders. |
| Rendered contrast | Computed colours from sampled foreground/background and UI pairs in Chrome: light at least 6.16:1 text and 4.54:1 UI; dark at least 8.27:1 text and 7.08:1 UI. Sampled reference links, body and support text, preview labels/status/action, field and settings edges, and the keyboard focus ring beside the primary action. No text overlays the gradient. |

Browser evidence: isolated macOS Chrome 159.0.8154.113. Accessibility-tree inspection and DOM mutations are not spoken results. [Phase 1B owner evidence](owner-verification-results--1B.md) remains the accessibility baseline, not a spoken result for this new page. Physical-device and VoiceOver checks were outside this initial local run. See the later [Phase 2A owner report](owner-verification-results--2A.md). These checks do not establish full WCAG conformance or verify a deployed Pages site.

## Repeat locally

1. Run `node validation/check.mjs` and `node validation/check-reference.mjs` from the checkout root. Parse the neutral and reference SVGs with `xmllint --noout`.
2. Run `node validation/serve-reference.mjs` and open [the prefixed reference](http://127.0.0.1:4388/constellation/). Another port can be passed as the first argument. The server binds to loopback by default. For a device on the same trusted LAN, run `node validation/serve-reference.mjs 4388 --lan MAC_LAN_IPV4` with the Mac’s private IPv4 address. Both loopback and the selected LAN address are served; open the printed LAN URL on the device. Stop it with Ctrl+C.
3. Check both appearances, change the OS appearance with System selected, compare density and artwork modes, and switch Narrow layout on and off. Inspect colour contexts and open the reset preview; check title entry, background inertness, and return from both Escape and Close.
4. Tab to Save note and invoke it twice with a blank name. Confirm differently numbered errors and retained focus. Enter a valid name, save and clear. For spoken checks, use the rotor for headings and listen for one announcement per failure, success and modal entry.
5. At 320 CSS px, expand the contexts and inspect all controls and snippets. Separately repeat at 200% text and with the [combined text-spacing overrides](../docs/language.md#acceptance-checks). Compare copied snippets with the page and reload with JavaScript disabled to check static guidance.

## Tech Lead refinement · local verification

The [website identity](../docs/website.md) records the reference-specific decisions. The static renderer uses the canonical Markdown, one shared layout and project-relative URLs. Markdown parsing happens locally at build time with the vendored MIT-licensed markdown-it renderer; the output has no Markdown runtime, package install, or external asset request. The original Phase 1 HTML is exposed as source text from rendered guidance; its specimen still uses its own preview server.

| Check | Result |
| --- | --- |
| Static site and canonical sources | Exported the static site without network access. Traversed the prefixed reference, guidance and evidence pages in Chrome, including generated anchors and local assets. Verified no-JavaScript guidance and links, including keyboard use of Skip to content and the article contents. |
| Foundations and isolation | The generated stylesheet resolved all 27 unchanged token values and all 16 site roles in each appearance. The token explorer and clipboard output agreed with the canonical JSON. Site appearance followed the system, while playground appearance, density, artwork and width stayed local to the specimen. |
| Artwork and contrast | The viewport margin pixels were unchanged after scrolling in both appearances. Forced colours, increased contrast and reduced transparency removed both ambient layers and specimen artwork. Against the mesh stops and their strongest star composites, the main introduction’s text sampled at least 6.41:1 light and 5.86:1 dark; the focus colour sampled at least 3.17:1 and 4.64:1 respectively. Sampled opaque site text/action pairs were at least 8.24:1 and 9.36:1; sampled opaque UI edges/action/focus at least 5.13:1 and 6.16:1. |
| Reflow and type | Checked the reference and the Visual language article at 320 CSS px, with combined text spacing, and on a 390 × 844 touch profile in portrait and after rotating it. At a fixed intermediate viewport, doubling root text doubled display type within measurement precision; guidance titles also doubled. No overall horizontal scroll was observed. |
| Phase 1B regression | Chrome keyboard checks reproduced numbered failed saves without focus transfer, valid retry and Clear. The accessibility tree exposed the named modal and hid background controls. The title received focus; Escape and Close returned focus to the opener. |

Chrome 159.0.8154.113 on macOS; mobile captures and preference checks are emulated. This local run did not include spoken VoiceOver or physical devices. See the later [Phase 2A owner report](owner-verification-results--2A.md). No publication or full WCAG claim. Run the repeat checks above for review; restart the local preview after editing sources to regenerate its in-memory output.

### Review captures

Desktop viewports are 1440 × 1000 CSS px; mobile viewports are 390 × 844 CSS px. These are web renders, not the Phase 1 SwiftUI captures.

| Page | Desktop | Mobile |
| --- | --- | --- |
| Reference | [Light](captures/phase-2/reference-desktop-light.jpg) · [Dark](captures/phase-2/reference-desktop-dark.jpg) | [Light](captures/phase-2/reference-mobile-light.jpg) · [Dark](captures/phase-2/reference-mobile-dark.jpg) |
| Visual language | [Light](captures/phase-2/guidance-desktop-light.jpg) · [Dark](captures/phase-2/guidance-desktop-dark.jpg) | [Light](captures/phase-2/guidance-mobile-light.jpg) · [Dark](captures/phase-2/guidance-mobile-dark.jpg) |

## Phase 2A targeted retest

The [owner report](owner-verification-results--2A.md) records the successful physical-device verification of the reviewed version and distinguishes the macOS VoiceOver rotor observation from the two iPhone findings. The review captures above show the earlier layout.

| Check | Result after the adjustments |
| --- | --- |
| Ambient framing | In iPhone-sized Chromium and WebKit sessions, both fixed layers kept the same framing after scrolling in light and dark. Rotation resized the artwork to the new viewport. Chromium also simulated an 84 CSS px difference between the small and large viewports; the 844 CSS px ambient height stayed fixed. A separate simulated visual viewport reduction did not rescale the mask. Forced colours and increased contrast still removed the ambient layers. |
| Visual language table | No page-level horizontal scrolling at 320, 390, 844 or 1440 CSS px. In narrow portrait, only the first table’s region scrolled horizontally; the last column was reachable. It also worked without JavaScript. Chromium verified horizontal touch gestures, keyboard scrolling, the named region and native column headers. Combined text-spacing overrides at 320 CSS px did not cause page overflow. |
| Parity | Both rendered tables were identical to the previous export; only the first gained a labelled wrapper and a scroll hint. The canonical Visual language Markdown, artwork, site colour values and all 27 approved tokens were unchanged. The foundation source check passed. |

Retest engines: Chromium 159.0.8154.113 and WebKit 26.0 on macOS. The simulations do not reproduce an actual iPhone browser toolbar or spoken VoiceOver. The small toolbar-related movement still needs an on-device confirmation on the revised build; the owner’s successful verification was before these adjustments. Ready for final review, not publication or release.

## Website identity trial · E4

After approving the Phase 2A visual refinement on iPhone, the owner selected the E4 mark direction and requested a six-spiked star overlay. The [website identity](../docs/website.md) records the trial separately from shared foundations. The prior four-node mark is retained in the checkout; the website uses the new mark for the masthead, introduction and favicon. The neutral playground and Phase 1 assets are unchanged.

Source verification: the foundation check, both new SVG syntax checks and static export passed; 590 local HTML and reference stylesheet references resolved. Both SVGs rendered via macOS image services, and the mark was inspected at 16 and 32 px. The overlay preserves the fixed positioning, crop, coordinates and opacity tiers of the reviewed sky. Its shape and size are new; test actual background contrast and appearance in light and dark, including scrolling and accessibility fallbacks. The sandbox prevented starting a local HTTP server and headless browser rendering, so no new browser or physical-device verification is claimed. The trial awaits owner review before publication.

## Owner artwork finalisation

26 December 2026 · The owner authorised production preparation of their edited E4 mark and custom wordmark. The [website identity](../docs/website.md) supersedes the earlier identity trial above.

- The production mark joins each pair of adjoining half-paths into one outline, removing internal rendering seams while retaining the owner’s external curves to the precision of the export.
- The standalone wordmark retains the owner’s star cutout; the paired variant replaces the second o with a translated copy of the first circular o. Both preserve the remaining glyph geometry. Original owner SVGs and Affinity document were verified byte-identical after preparation.
- The production mark and wordmarks rendered through macOS image services, including light and dark colour samples and the mark at 16 and 32 px. This checks the artwork, not the browser’s appearance switching or accessible names.
- The masthead and introduction use the paired wordmark with a text alternative; accessibility preferences reveal the equivalent typeset name. The favicon uses the production mark. The foundation check and all production SVG syntax checks passed. The static export contains 66 files; all 642 checked local HTML and stylesheet links resolve, and owner sources and drafts are excluded. The loopback server returned HTTP 200 at the repository-prefixed URL. Shared tokens, neutral assets and consumer examples remain unchanged.

At this checkpoint, headless Chrome exited before rendering. See the [final review](#phase-2-final-review) for subsequent browser evidence and the remaining spoken and physical-device checks.

## Optical mark sizes

26 December 2026 · Following the owner’s review of the brand at small sizes, the approved E4 mark now has two optical spacing variants. All three module path definitions are unchanged; each module is translated radially away from the centre of the composition. The original separation of approximately 8.4 units on the 400-unit canvas becomes approximately 14 units in the standard version and 26 units in the small version (3.5% and 6.5% respectively). The standard version remains in the introduction; the small version is used in the masthead and favicon.

Both variants and the preceding mark were rasterised through macOS image services at 16, 32, 64 and 144 px in light and dark colour samples. Visual inspection of the native-size and magnified 16/32 px rasters showed clearer separation in the small variant. This is artwork-level evidence, not browser favicon or system appearance verification. The foundation and SVG syntax checks passed; all module path definitions matched the preceding artwork exactly, and checksums confirmed the owner sources and both wordmarks were unchanged. The 67-file static export resolved 643 local HTML and CSS references; all pages reference the small masthead and favicon assets, and the introduction references the standard mark. No shared foundations or consumer examples changed. Restart the local preview for the final visual check before publication.

## Playground artwork alignment

26 December 2026 · Following the owner’s visual review, the Field notes specimen now references the website’s six-spiked star asset instead of the shared round-dot mask. Only the star-enabled background image changed; the synthetic mesh palette, artwork controls, layout and accessibility fallbacks are unchanged. Source, SVG syntax and static export checks passed; the exported stylesheet references the present site asset. Shared guidance, neutral asset and Phase 1 examples remain unchanged.

## Phase 2 final review

The owner passed Phase 2A and visually accepted the subsequent branding. The [earlier results](#phase-2a-targeted-retest) apply to the versions noted there. Final review exposed a stale dark-mode artwork fill in WebKit after a light-mode visit. The fix selects fixed-fill exports using media-aware picture sources and favicon links. It does not edit the artwork sources or change their geometry or approved colours.

The 27 foundation tokens, shared neutral artwork, product boundaries and both Phase 1 examples are unchanged. The owner SVGs, Affinity master and both production wordmark sources match the saved checksums. Standard and small marks have identical module paths with different translations; the paired wordmark changes only the second o. The six-pointed overlay retains all 18 neutral star positions and the existing opacity tiers. The static builder no longer discovers arbitrary validation notes or copies linked artwork drafts; its reference asset allowlist excludes authoring sources, inactive designs, locks and the build-time vendor bundle.

| Check | Final local result |
| --- | --- |
| Source and deployment shape | Foundation parity passed. The project-prefix link check resolved 718 local references across 75 files, including picture sources and fragment targets. The same export served at the root and the project prefix. A clean candidate assembled without authoring files exported successfully; all exported SVGs parsed, an extra local validation note stayed out of the export, and a Markdown link to an owner master was rejected. |
| Artwork | Chrome 159.0.8154.113 and WebKit 26.0 on macOS selected the fixed-fill variants on a live appearance change. The dark WebKit screenshot confirmed the masthead and hero no longer retained the light fill. Both engines loaded the standalone and paired exports, the optical marks and the six-pointed star artwork. Mesh-only and solid removed the playground stars without changing the shell. |
| Reflow and keyboard | Both engines passed 320 CSS px reflow, combined text-spacing overrides and 200% root text enlargement. The Visual language table scrolled within its named region. Skip to content, modal entry and focus return, two failed saves, valid save and Clear worked. Guidance and brand text alternatives remained available without JavaScript. |
| Accessible names and contrast | Browser semantics exposed one “Constellation” name for each of the masthead link and home heading. Chrome emulation of forced colours, increased contrast and reduced transparency retained those names with typeset branding and without decoration. Clipboard snippets matched their displayed text in Chrome. Sampled text and necessary UI/focus contrast, including mesh stops and strongest star composites, reached at least 6.39:1 and 3.17:1 in light, and 5.86:1 and 4.64:1 in dark. These are local checks, not spoken results. |

### Final reference captures

Chrome, 1440 × 1000 CSS px desktop and 320 × 844 CSS px emulated mobile. Earlier Phase 2 captures above remain historical evidence.

| Desktop | Mobile |
| --- | --- |
| [Light](captures/phase-2/final-desktop-light.jpg) · [Dark](captures/phase-2/final-desktop-dark.jpg) | [Light](captures/phase-2/final-narrow-light.jpg) · [Dark](captures/phase-2/final-narrow-dark.jpg) |

### Final owner verification

- On iPhone Safari, confirm the sky stays framed as the browser toolbar collapses, and swipe the Visual language table to its last column. Switch Light/Dark with the page open to confirm the updated logo delivery on device.
- On macOS with VoiceOver, confirm “Constellation” once for the masthead link and home heading, and that the named guidance table region and column headers are reachable. Check the typeset brand fallback with an applicable accessibility preference. This is a focused retest, not a reopening of the Phase 2A approval.
- In a normal browser tab, verify the small favicon in both appearances after a hard refresh. Local checks verify icon links and SVG rendering, not browser chrome or its icon cache.

**Owner result · 26 December 2026:** All seven focused checks above passed, as reported by the owner: iPhone Safari ambient framing, table scrolling and light/dark switching; macOS Chrome VoiceOver brand names and table navigation; increased-contrast typeset fallback; and favicon legibility in both appearances. No individual device build or per-step transcript was supplied. The focused manual verification is complete. The LAN preview was also updated to serve both loopback and an explicitly selected private IPv4 address, returning HTTP 200 and identical content at both addresses.

### Integration regression

- Replacing markdown-it 14.1.0 with 15.2.1 produced a byte-for-byte identical 75-file export before the integration notes were updated. The export still needs no package install.
- The preview was tested on loopback and the selected LAN interface. Default mode accepted loopback only; opt-in mode served identical responses on both addresses, including MIME types, redirects and exclusion of an owner master. Invalid addresses and arguments were rejected. An unavailable LAN address released the loopback listener, and an occupied port did not disturb the existing preview.
- Chrome 159.0.8154.113 and WebKit 26.0 repeated the appearance, layout, keyboard, accessible-name and no-script checks. Chrome clipboard and contrast results were unchanged. The physical-device and spoken results above remain owner-reported evidence.

### iPhone favicon follow-up

The owner observed a light-violet tab icon in Safari while the page was in light appearance, and a generic globe in iPhone Chrome. GitHub showed its own favicon in the same Chrome tab switcher. The published Constellation page declared only two media-dependent SVG icons; both returned HTTP 200 with the correct MIME type. GitHub declared unconditional SVG and PNG candidates. Media selection and the lack of a raster fallback are plausible contributors, not an isolated cause.

The candidate removes media selection from browser chrome and offers one fixed, high-contrast composition in SVG, PNG, ICO and Apple touch formats. Both existing adaptive small-mark SVGs and the adaptive masthead and introduction are unchanged. The install-free export validated 760 local references across 79 files, including unconditional declarations on every page, PNG dimensions and ICO frames.

Fresh desktop Chrome profiles stored the new ICO as the tab favicon on a nested page in both appearances. Chrome and WebKit loaded and decoded every icon format beneath the project prefix, retained adaptive on-page branding and passed the targeted browser regressions. The owner subsequently confirmed that LAN testing passed and approved the fix. No per-browser LAN transcript was supplied. This confirms the preview, not a fresh iPhone tab-switcher result against the public deployment.

**Final owner result · 26 December 2026:** The owner confirmed that the published favicon looks good in both iPhone Chrome and Safari following the manual compatibility redeployment. The defect is closed. No individual browser build or independent physical-device observation was supplied. Live deployment evidence is recorded separately in the repository publication plan. Phase 2 verification is complete; these checks do not establish full WCAG conformance.
