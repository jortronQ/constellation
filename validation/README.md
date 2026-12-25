# Field notes · Phase 1–1B validation

**25 December 2026 · foundations approved.** The Tech Lead approved all 27 calibrated values unchanged after [Phase 1B owner verification](owner-verification-results--1B.md). F13–F15 and WEB-01 are closed. Baseline `a78b0aad98cb1069ba141d4c26984b0f5cbf05ba` records owner and Tech Lead approval of the architecture, vocabulary and validation plan. No token value changed. This is a local comparison using synthetic survey data, not a library, product theme or published site.

See [Phase 1B](phase-1b.md) for current results following [independent verification](independent.md) and the [owner report](owner-verification-results--1A.md). Earlier limits below describe those runs only.

## Reproduce locally

Run from the repository root. No dependency installation or build system. Tested on macOS 26.6.2 (25G83), arm64, Apple Swift 6.4.4, Node 26.6.0 and headless Chromium 159.0.8154.6.

1. Run `node validation/check.mjs` for [source parity and contrast](check.mjs). Both specimens read the [same tokens](../tokens/foundations.json) and [three test palettes](colours.json). This script does not run browser or native UI tests.
2. [Web](../examples/css/README.md): use a free loopback port, e.g. `node examples/css/serve.mjs 4387`, then open [Field notes](http://127.0.0.1:4387/). The preview serves only named specimen inputs. Stop your server with Ctrl+C.
3. [macOS](../examples/swiftui/README.md): run `swiftc examples/swiftui/main.swift -o "$TMPDIR/constellation-specimen"` then `"$TMPDIR/constellation-specimen"`. Launch from the checkout root. Close the window to quit. Optional `--capture` rewrites the three standard native views; backing scale and available window height can vary.

Compare Roomy/Compact, Stars and Solid. Save an empty name, then “Ridge”, then clear it. Save simulates confirmation only. In a dark app, the six samples should read dark → dark → light → dark, then Plum → Unknown (also plum). Changing to light changes only App and Reset. Open each preview and compare its scheme with the originating group.

## Phase 1 capture index

| View | Web · full page from CSS viewport | macOS · hosting view in points |
| --- | --- | --- |
| Light, roomy | [1200 × 900](captures/web-light.png) | [800 × 1150](captures/native-light.png) |
| Dark, compact | [390 × 844](captures/web-dark.png) | [390 × 1130](captures/native-dark.png) |
| Larger type | [1200 × 900, 200% root](captures/web-large.png) | [390 × 850, solid, sample text doubled](captures/native-large.png) |
| Narrow or interactive | [320 × 900 reflow](captures/web-reflow.png) | [Error](captures/native-error.png) · [Saved](captures/native-save.png) |
| Detached sheets | Native browser dialogue tested via keyboard | [Light](captures/native-sheet-light.png) · [Reset in dark app](captures/native-sheet-reset.png) · [Plum](captures/native-sheet-plum.png) |

Native PNGs capture the specimen view only, not the surrounding desktop. A narrow Mac window is not an iPhone. Web images include content below the fold; scroll and focus were tested separately.

## Phase 1 validation matrix

**A** automated measurement or scripted interaction; **V** visual inspection of renders; **S** source only; **U** untested. Browser checks used a temporary DevTools Protocol driver; native interactions used a temporary in-process AppKit event harness and view captures. These are run observations, not a shipped regression suite. [Acceptance criteria](../docs/language.md#acceptance-checks) remain the review reference.

| Check | Web | SwiftUI / macOS |
| --- | --- | --- |
| Hierarchy and rhythm | **A/V** Display/title 56/32 px wide, 40/32 narrow. Heading sizes 24/20/18/16; compact h2 is 18, h5/h6 both 16. Long label wraps. | **V** Both display and title use bold large title. The banner, inset and eyebrow distinguish them, not size. Native text and baseline spacing differ from CSS. |
| Geometry and data | **V/S** Roomy and compact panels, field outlines, raised tabular row, 4/8/14/20 radii and separate overlay. | **V/S** Native picker, toggles, button metrics and focus retained. Roomy inset 16 pt vs 24 reference units on wide web; compact 12 on both. Nested samples use 8 pt to preserve width. |
| 200% text only | **A/V** At 1200 px width, 32 px root, display/title 112/64; no measured horizontal overflow. Not a browser zoom test. | **V** Double sample text wraps title and label at 390 pt. Uses twice the preferred point size for selected styles only. **U** OS-wide accessibility scaling. |
| Reflow, separately | **A/V** 320 CSS px at normal root: no horizontal overflow. Dense row wraps, controls and nested previews remain present. | **V** 390 pt compact view; web reflow threshold does not apply. |
| User text spacing | **A** At 390 px applied 1.5 line height, 2em paragraph spacing, .12em tracking and .16em word spacing together. No measured horizontal overflow. Also tested all overrides at 320 px and 200%. **U** exhaustive overlap inspection. | **U** No equivalent injected web overrides. |
| Artwork and scrolling | **A/V** Fixed desktop layer remained configured on scroll; 390 px emulated touch swipe moved 612 CSS px with ambient layer off. Solid disabled stars and removed gradients. | **V/S** Stationary sky behind ScrollView, bounded mesh and static dots; enlarged solid capture. **U** continuous scrolling performance and physical mobile behaviour. |
| Context inheritance | **A** All 16 custom properties and schemes matched the resolved maps at every scope and on an open Reset dialogue during dark/light system emulation. | **A/V** Switching System to Dark changed App and Reset but not Light or Plum. All five sheet presentations observed with expected backgrounds. **U** live OS changes with sheet open. |
| Form and feedback | **A** Enter on blank marked invalid and returned focus; valid input produced status; Clear emptied field. | **A/V** Empty save focused editor and showed error; inserting Ridge and saving showed success; Clear removed both. |
| Keyboard, focus, targets | **A** At 1200 × 850, 12 forward stops with 2 px outlines, vertical bounds in view and centre hit tests clear. Reverse step, Enter, Escape and focus return verified for previews. Buttons, selects and text field 44 px high; checkboxes 24 px with 44 px-high labels. **U** complete reverse traversal and every ring pixel. | **A** Escape dismissed App, Dark and Plum sheets. **S** platform focus/desktop targets. **U** full keyboard traversal, containment, focus restoration and occlusion. |
| Assistive technology | **A** Chromium accessibility tree exposed textbox name, hint, alert and status roles. **U** spoken order and announcements. | **S** label, hint, heading traits and announcement API. **U** VoiceOver output, relationships and repetition. |
| Preferences | **A** Emulated forced colours, more contrast and reduced transparency suppressed banner gradients and stars. Reduced motion had zero running animations. **U** actual high-contrast OS appearance. | **S** increased contrast and reduced transparency select solid; no custom motion. **U** system preference toggles and native presentation motion. |

## Contrast and calibration evidence

The source check evaluates 31 text and 15 essential UI pairs per map using relative luminance on opaque sRGB fills. Minimum text / UI ratios: **light 6.26 / 3.93**, **dark 7.45 / 5.57**, **plum 7.02 / 5.11**. These exceed 4.5:1 and 3:1 respectively. Decorative dividers are excluded. This does not measure system-owned button states, native focus rings, composited scrims or forced-colour substitutions.

- **Display scaling:** the illustrative 2rem + 2vw term produced 56 → 88 px at 1200 px when the root doubled. The specimen converts the viewport term to reference rem on resize, producing 56 → 112 px with the same endpoints. Require proportional root scaling, not mandating a JavaScript implementation. Compare native hierarchy by placement before adding another type size.
- **Sky contrast:** measured white against rendered background-only pixels, including stars, excluding glyphs and rounded web edges. At 1200/390/320 web widths a 25% dark wash gave minima 5.61/4.00/4.19; 40% gave 6.97/5.16/5.41. Native 358/752 pt sky samples improved from 4.02/3.90 at 32% black to 5.42/5.24 at 45%. These are fixture-specific protections, not shared opacity tokens. Recheck new crops and palettes.
- **Reflow and focus:** combined narrow/enlarged/spaced text initially overflowed a nested preview button. Flexible minimum widths and narrower nested insets removed the measured overflow. One preview was partly outside the viewport on Tab; scroll margin and nearest-edge focus scrolling changed the bounds check from 11/12 to 12/12. No shared spacing or radius change proposed.

## Phase 1A remediation

Same Mac, Swift and Chromium versions as above. The Phase 1 matrix and captures are historical; Unknown adds a sixth sample and a thirteenth web keyboard stop. The [owner run sheet](owner.md) is retained for reproducibility.

| Finding | Current evidence | Limit |
| --- | --- | --- |
| F09 · native actions | **A/V** Both [light](captures/native-key-light.png) and [dark](captures/native-key-dark.png) captures recorded app active and window key. Save note is blue and prominent; Clear is neutral. The older background captures muted both. Retain [system styling](../docs/colour.md#phase-1a-application-notes). | System accent and label colours are not the measured fixture swatches. Other accent choices and focus visibility need manual review. |
| F10 · fallback | **A/V** Unknown under Plum matched Plum in both implementations, including the [native sheet](captures/native-sheet-unknown.png). Removing only Plum's focus role in disposable data made both Plum and Unknown use the complete app map, including the [dark fallback sheet](captures/native-sheet-incomplete.png). Chromium verified all 16 roles plus scheme for both app modes, dialogue changes and explicit resets. Native Light, Reset, Plum and Unknown sheets opened and dismissed with Escape. | Native live OS changes while a sheet is open remain untested. Base map failure stops startup; optional maps are not edited at runtime. |
| F11 · headings | **A** Chromium AX levels 1, 2, 2, 2, 3, 4, 5, 6. **S** SwiftUI compiled with matching header traits and explicit ranks, including distinct h5/h6 on the same visual style. The sheet title is level 2. | No native AX tree result or spoken VoiceOver claim. |
| F12 · regressions | **A** Chromium: 13/13 forward focus bounds and centre hits, six preview entries and returns, repeated invalid and valid form states, live system reset and previous enlargement/reflow/spacing and preference emulations. Source check: 27 unchanged paths, both 16-role lists, eight matching heading declarations and unchanged contrast minima. Six loopback routes returned 200; five non-allowlisted paths returned 404. Invalid wildcard, public, malformed and non-IPv4 bind arguments were rejected. | DOM feedback is not speech. No physical iPhone, actual LAN, desktop Chrome or OS accessibility preference test. |

### Repeat checks

1. From the root run `node validation/check.mjs`. Start the [web specimen](../examples/css/README.md). Run the reviewed [browser smoke script](browser-check.js) as a DevTools Sources snippet in that page. Expect a pass message. It changes synthetic input and settings; reload afterwards. For real keyboard events, Tab through 13 stops, open Preview unknown and Preview reset with Enter, Escape back to each opener. Inspect the eight levels in Chrome's accessibility tree.
2. Build the [native specimen](../examples/swiftui/README.md). Run with `--verify-actions` and verify two active/key messages plus visibly different buttons. Run normally, switch to Dark, submit blank then Ridge, clear, and open Preview light, reset, plum and unknown. Expect light, dark, plum and plum respectively. Dismiss each with Escape. The repeat procedure uses manual interaction rather than fragile screen coordinates.
3. Optional negative test: from the root prepare disposable fixture inputs below. In the printed directory run the copied web server on an unused port and repeat the snippet, or launch the already compiled native binary from there. Plum and Unknown should now both track the app, including their previews. The source checkout stays unchanged. Stop the test server with Ctrl+C.

```sh
fixture=$(mktemp -d)
mkdir -p "$fixture/examples" "$fixture/validation"
cp -R examples/css "$fixture/examples/"
cp -R assets tokens "$fixture/"
node -e 'const m = require("./validation/colours.json"); delete m.plum.focus; console.log(JSON.stringify(m))' > "$fixture/validation/colours.json"
echo "$fixture"
```

**Outcome:** Phase 1A was accepted. Later owner results and final approval are recorded in [Phase 1B](phase-1b.md). Earlier limits describe the checks at the time. No Phase 2 authorisation.
