# Owner verification results · Phase 2A

25 December 2026 · The owner reported successful Phase 2A verification of the reference. This is owner-reported evidence for the reviewed version, separate from the local retest after the two adjustments. No per-step transcript or device build was supplied.

## iPhone findings

| Owner observation | Implementation response |
| --- | --- |
| Background stars shifted slightly on initial scroll. Browser toolbar visibility changing the viewport was a possible cause, not a confirmed diagnosis. | The ambient layers now use a fixed position and a stable large viewport height. Artwork, colours and accessibility fallbacks are unchanged. |
| The first table on the Visual language page was cramped at narrow widths. | Give the existing table a readable minimum width and let that region scroll sideways without scrolling the page. Keep its column headers and canonical Markdown unchanged. |

See the [targeted retest](phase-2.md#phase-2a-targeted-retest) for local evidence and its limits.

## macOS VoiceOver navigation observation

The owner noted a rotor navigation observation on macOS. It is recorded separately from the two iPhone implementation findings. No missing heading, blocked navigation or other implementation failure was reported, so no rotor-specific change was made. This is not the earlier [Phase 1B SwiftUI rotor observation](phase-1b.md#f13--medium--navigation-clarification-no-semantic-change).
