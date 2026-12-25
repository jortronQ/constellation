# Owner checks · Phase 1B reproduction

Use synthetic data only. [Run the specimens](README.md#reproduce-locally). Record device, OS/browser, setting and any missed, duplicate or stale feedback. Restore preferences afterwards.

The [owner completed these checks](owner-verification-results--1B.md). Repeat them if the affected paths change. Use the revised page and rebuilt app. Note the words heard and cursor location if anything is missing or repeated.

1. **Mac Chrome and SwiftUI · headings.** With previews closed, put the VoiceOver cursor inside the web content or specimen scroll area (VO–Shift–Down to interact). VO = Control–Option. Press VO–U, Left/Right to Headings, Up/Down through the [eight names and levels](phase-1b.md#f13--medium--navigation-clarification-no-semantic-change). Select Field notes with Return. Use VO–Command–Left/Right to choose Headings, then VO–Command–Down for next, Up for previous. Check “Heading 4 · North ridge” (level 5) immediately before Sample A (6), not the earlier measurement. If the SwiftUI rotor exposes only the scroll area, interact with it and use VO–Right/Left for sequential navigation. Record a missing heading or silent selection separately from rotor availability; opening speech is not the test. [Apple rotor instructions](https://support.apple.com/guide/voiceover/voiceover-rotor-mchlp2719/mac).
2. **Physical iPhone Chrome first, then Mac Chrome · Save note.** Submit blank twice, letting speech finish each time. Expect one useful error per save (attempt 1 then 2), no forced jump to the field. Edit to Ridge, save and Clear. Expect one success, no stale error. Use the private preview below if needed.
3. **Mac Chrome and SwiftUI · Preview unknown.** Listen on entry before navigating: “Unknown preview” once, without having to hunt for it. Move to Close, activate it and check return to Preview unknown. Report silence, duplication or lost focus.

## Private iPhone preview

Only on trusted private Wi-Fi shared with the Mac, substitute its Wi-Fi IPv4 address and an unused port:

```sh
node examples/css/serve.mjs 4392 --lan 192.168.1.23
```

Open the printed HTTP URL in Chrome. Anyone able to reach it can read the six synthetic files without authentication. **Stop with Ctrl+C** and verify a fresh request fails. Otherwise leave loopback as default. If blocked, skip; do not change firewall settings or use a public tunnel.
