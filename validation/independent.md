# Independent accessibility verification · 20 December 2026

**Accepted historical evidence.** See [Phase 1B](phase-1b.md) for later dispositions and approval. Phase 1A F09–F12 accepted. No confirmed web WCAG 2.2 A/AA failure or blocking defect in the tested paths. This is targeted verification, not certification. The two web observations below require human confirmation before recommending changes. No specimen, palette or token changes.

The configured global `accessibility_reviewer` independently reviewed web source and rendered behaviour in review-only mode. The parent ran the native probes. Both used the synthetic local Field notes specimen on macOS 26.6.2 (25G83). Prior [Phase 1/1A results](README.md) remain historical. See the [acceptance checks](../docs/language.md#acceptance-checks) and [WCAG 2.2](https://www.w3.org/TR/WCAG22/) for scope. Criterion references below indicate coverage, not blanket passes.

## Web · Google Chrome 159.0.8154.113

| Test and related criteria | Observed evidence |
| --- | --- |
| Actual Mac page zoom · 1.4.4 | Native View → Zoom In reached 200%; browser zoom and DPR 2, 1280 × 763 → 640 × 381. Invalid/valid submissions and preview worked without measured horizontal overflow. Fluid display recomposed from 57.6 to 44.8 CSS px. Actual Size restored, isolated session closed. |
| Separate headless tests · 1.4.4, 1.4.10, 1.4.12 | At fixed 1280 width, 200% root doubled display/title from 57.6/32 to 115.2/64 px. Reflow at 320 independently; spacing overrides at 320 and 390; combined 320/200%/spacing. No measured overflow or sampled vertical text clipping, including invalid input and Unknown. |
| Keyboard and focus · 2.1.1, 2.1.2, 2.4.3, 2.4.7, 2.4.11 | Headless: all 13 forward stops and 12 transitions back to first in order. Two-pixel outlines, ring bounds in view and nine unobstructed hit-test points per stop. All six dialogues focused Close, hid background controls in AX and returned to opener on Escape. See WEB-02. |
| Semantics and feedback · 1.3.1, 3.3.1, 3.3.2, 4.1.2, 4.1.3 | Browser accessibility tree: headings 1/2/2/2/3/4/5/6, named controls and required field with hint. Two blank submissions showed invalid state, described error and assertive atomic alert; two valid submissions showed corrected state and polite atomic status. Solid disabled Stars. Not spoken output. |
| Contrast, targets and preferences · 1.4.3, 1.4.11, 2.5.8 | Sampled hover/press across light, dark, Plum and Unknown: minimum computed text 7.50:1, button edge 4.41:1, focus against surroundings 7.28:1. Controls ≥24 px, checkbox labels ≥44 px high. Forced colours, more contrast and reduced transparency emulation suppressed decoration; no running animations under reduced motion. Not OS testing or a native checkbox pixel audit. |

- **WEB-01 · Medium, unconfirmed:** synchronous clearing and resetting of the same message plus the field's error description may affect repeated speech. [Markup](../examples/css/index.html) lines 30–36; [behaviour](../examples/css/app.js) lines 90–104. Listen for missing, duplicated or stale feedback before considering an announcement change. No 4.1.3 failure established.
- **WEB-02 · Low, unconfirmed:** repeated Tab/Shift-Tab in headless mode sometimes reached a browser boundary (BODY, no focused page element), never a background control. [Dialogue](../examples/css/index.html) line 55; [opening logic](../examples/css/app.js) around line 39. Confirm one real cycle with VoiceOver and keyboard; no evidence to justify a custom focus trap.

## Native · SwiftUI, Apple Swift 6.4.4

Temporary probes compiled the existing [specimen views](../examples/swiftui/main.swift) unchanged with an isolated AppKit launch harness. A separate, already authorised process queried only its launched app using batched AX attributes. No permission prompts, security or global preference changes. These were runtime checks, not VoiceOver or a physical keyboard.

| Check | Result and boundary |
| --- | --- |
| AX outline and controls | Eight AXHeading elements exposed levels 1/2/2/2/3/4/5/6. North ridge and Sample A were distinct levels 5 and 6 despite matching size. Named segments, toggles, action and preview buttons, and the long field name and minimum-length hint were present. |
| Form feedback | Two AX presses on Save note with empty input each exposed the error in focused field help and visible static text. In a separate run, inserting Ridge through the native editor then sending Return exposed success in both places. A direct AX write attempt did not yield a usable follow-up before the probe expired; it is not evidence of a specimen failure. Speech and duplicate announcements remain unknown. |
| Sheets and focus | All six opened by synthetic pointer input. Tab and Shift-Tab left each sheet key. Escape dismissed each, restoring the main key window and previously focused editor. Unknown exposed a focused AXSheet, level-2 title and enabled Close button. The parent field remained in the raw tree but lost focus; this does not establish VoiceOver containment. |
| Live appearance | With System selected, changing only the test window's AppKit appearance from Aqua to Dark Aqua and back changed the main surface and open Reset sheet. Light stayed light; Unknown stayed plum. Window-local high-contrast appearances did not demonstrate the OS Increase Contrast preference: sampled gradients remained. No real OS preference change or native transparency/motion runtime claim. |

**NATIVE-01 · Verification gap, not a confirmed defect.** Mac keyboard navigation was off. Tab stayed in the editor. A temporary test host reporting full keyboard access also failed to reproduce OS navigation across 15 forward and 15 reverse events. A pointer-opened sheet returning to the editor does not verify keyboard return to its button. Retain a real keyboard-enabled traversal, focus visibility and modal cycle. Do not infer a trap from the harness.

**Decision:** no source remediation recommended on this evidence. Retain only the [short owner checks](owner.md) after Tech Lead review. No automated accessibility scanner, spoken VoiceOver, physical phone or system-wide preference testing was performed.
