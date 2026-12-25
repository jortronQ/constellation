# Phase 1B · targeted accessibility review

21 December 2026 · implementation and regression evidence. **25 December 2026 · approved after [owner verification](owner-verification-results--1B.md).** The [independent review](independent.md) and [owner results](owner-verification-results--1A.md) are earlier evidence. The configured global `accessibility_reviewer` reviewed the web code before changes and independently exercised the revised loopback specimen in headless Mac Chrome 159.0.8154.113 (1200 × 850, isolated profile). Parent: macOS 26.6.2, Swift 6.4.4, temporary host using the specimen views, app-local events and external AX inspection. VoiceOver was off. Neither AX nor DOM events prove speech.

## F13 · medium · navigation clarification, no semantic change

**Closed.** Owner confirmed all eight rotor headings in Mac Chrome. SwiftUI spoke the headings using sequential navigation after interacting with the scroll area. Its rotor exposed only that area; this is a platform-specific observation, not a confirmed defect.

Both trees exposed these eight headings in order with the dialogue closed (native before and after). The earlier North ridge beside 1,284.60 m is static row content. The number in a sample's visible name describes styling, not the accessibility level. Levels 5 and 6 deliberately share a size. Automatic opening speech is not heading navigation; no forced announcement or added focus stop. Use the [rotor check](owner.md) to distinguish missing entries from skipped speech.

| Level | Accessible name |
| --- | --- |
| 1 | Field notes |
| 2 | Coastal survey |
| 2 | Colour contexts |
| 2 | Type scale |
| 3 | Heading 2 · Transects |
| 4 | Heading 3 · Locations |
| 5 | Heading 4 · North ridge |
| 6 | Same size · Sample A |

## F14 · high · WEB-01 closed

The [old flow](independent.md) cleared and rewrote identical alert text then focused the described field. Focus speech could interrupt the alert; iOS causality is unconfirmed. Downlink (read-only, `3470713`: `index.html`, `src/main.js`; change `72ebb67`, owner record `5599b78` in `benchmark-results/webgpu-production.md`) reports Variant F alone passed the follow-up lab on both devices. Numbered rejections with stable focus passed initial, repeated and post-recovery checks on Mac and iPhone Chrome. That evidence is not a Constellation pass.

The [form](../examples/css/index.html) retains label, hint, visible error and aria-describedby. [Submission](../examples/css/app.js) leaves focus in place and replaces one persistent assertive atomic region once per failure. A consecutive attempt number distinguishes retries without clearing between failures, timers or a second alert. Editing, Clear and success reset the sequence. No native form change.

- **Chrome runtime:** two keyboard saves retained Save note, one observed error mutation each (1, 2); AX showed assertive/atomic, required, invalid and hint plus error. Editing to A cleared custom feedback (native minlength still invalid); Enter retained field focus and restarted at 1. Abc + Enter exposed polite success without invalid state. Clear reset. The [console regression](browser-check.js) also passed correction, valid retry and clearing both states.
- **Closed by owner verification:** Mac and iPhone Chrome spoke each initial and repeated error once, retained focus, announced successful retry once and produced no stale feedback on Clear.

## F15 · medium · dialogue and sheet closed

**Closed by owner verification.** Title spoken once, background inaccessible and Close reachable on both Mac surfaces. Focus returned to the opener in Chrome and in SwiftUI when the owner opened the sheet through VoiceOver navigation.

| Surface | Before → after | Regression evidence |
| --- | --- | --- |
| [Web](../examples/css/index.html) | Already named by the visible heading, but Close received autofocus. Native showModal now focuses the level-2 title (tabindex −1), not an extra Tab stop. | All six named dialogues focused the matching title; Tab reached Close. Forward/reverse reached Close or the browser boundary, not background controls. Escape restored each opener; activating Close returned to Preview unknown. |
| [SwiftUI](../examples/swiftui/main.swift) | Focused AXSheet had no name despite its level-2 heading. A navigationTitle trial did not supply one. On becoming key, only the specimen window's presented sheet receives the visible title as its AppKit accessibility label. No queued speech or keyboard override. | Open Unknown in an 800 × 1250 host: focused AXSheet now has AXDescription “Unknown preview”, level-2 child heading and enabled Close. Escape dismissed; reopened and AXPress on Close succeeded. Both restored the main key window, not proof of VoiceOver cursor return. |

**Retained passes:** WEB-02 closed: browser controls are not background document controls; retain native behaviour, no custom trap ([Chrome guidance](https://developer.chrome.com/docs/modern-web-guidance/guides/accessibility/accessibility?hl=en)). NATIVE-01 closed by owner traversal and Reset focus/return. Actual Mac preferences and iPhone rotation, reflow, touch and onscreen keyboard passed; hardware keyboard unavailable, not a failure. No repeat required.

**Source checks:** 27 token paths, 16 roles per map, eight heading declarations and contrast checks passed (minimum text 6.26:1, UI 3.93:1). [Run instructions](README.md#reproduce-locally). No token or design decision changed. The Tech Lead approved all 27 values. These targeted checks do not establish full WCAG conformance.
