# Decisions and roadmap

## Phase 0 · discovery complete

The [audit](audit.md) is evidence, not a specification. The Tech Lead endorsed the architecture: shared foundations, configurable patterns and independent [product identities](identity.md). No product migration follows automatically.

## Phase 0A · foundation architecture approved

On 19 December 2026 the Tech Lead independently reviewed and accepted F01–F08 without blocking findings. The owner approved the architecture, vocabulary and validation plan and authorised Phase 1 only. The [language](language.md), [colour contract](colour.md), [DTCG mapping](tokens.md) and source examples define the accepted approach, not final numerical values or runtime-tested components. The proposed format and BEM convention keep interchange and web naming predictable without a build chain. Manual mapping risks drift; compare examples with the JSON at each change.

**Phase 0A architecture gate passed.** The hierarchy, density exceptions, explicit default reset and complete colour role contract proceed to validation. At this checkpoint numerical calibration, accessibility and runtime behaviour were unverified. No approval for later phases is implied.

## Phase 1 · rendered validation

See the [validation matrix](../validation/README.md) against baseline `a78b0aa`. No shared values changed. Subsequent authorisations are limited to the findings below.

Scope: build isolated CSS and SwiftUI specimens with synthetic content: type ladder and long labels, compact and roomy groups, action and error states, a numeric row, ambient scrolling, bounded and identity artwork with and without dots, and solid fallbacks. Exercise default → dark → light → default nesting, a product variant, live preference changes, native controls and detached overlays.

**Validation criteria:** record platform, size, context, screenshots, keyboard and assistive technology results against the [acceptance checks](language.md#acceptance-checks). Compare display interpolation, heading differentiation, wrapping, 4/8/12/16/24 gaps and 4/8/14/20 radii. Resolve failures, document native exceptions and obtain review of calibrated values before treating them as stable. Do not infer product adoption or publication approval.

## Phase 1A · accepted

[Evidence and repeat checks](../validation/README.md#phase-1a-remediation) cover F09 active native action hierarchy, F10 complete context fallback, F11 heading semantics and F12 reproducibility. Retain the 27 values and approved architecture. Require proportional text enlargement without prescribing a mechanism; protect contrast per fixture, respect native metrics and allow fit-driven insets. Numerical approval followed in Phase 1B.

The Tech Lead accepted F09–F12 and the independent review. [Owner evidence](../validation/owner-verification-results--1A.md) closes WEB-02 and NATIVE-01.

## Phase 1B · foundations approved

[Evidence and dispositions](../validation/phase-1b.md): F13 retain verified heading semantics and clarify navigation; F14 distinguish failed saves without moving focus; F15 focus the web title and name the native sheet. The [owner VoiceOver retests](../validation/owner-verification-results--1B.md) closed F13–F15 and WEB-01. The SwiftUI rotor exposed only the scroll area; sequential headings worked after interaction. This is a platform observation, not a confirmed defect.

**Final foundation approval · 25 December 2026.** The Tech Lead approved the architecture and all 27 calibrated token values unchanged. This targeted evidence does not establish full WCAG conformance. Phase 2 has not started and requires separate authorisation; approval does not authorise publication, a release or consumer migration.

## Later phases · separately authorised

2. **Interactive GitHub Pages reference.** Start with static HTML, CSS and a small script using project-relative URLs. Read the same tokens, show values and copyable mappings, and label native captures accurately. Offer appearance, density, artwork and narrow-layout controls. Keep guidance readable without JavaScript. Verify paths, accessibility and mobile reflow before publication approval.
3. **Versioned distribution.** Confirm redistribution rights and exclude product marks. Pilot a pinned pre-1.0 archive of tokens, neutral assets, examples, guidance and changelog. Verify offline adoption and rollback. From 1.0, classify incompatible visual, unit or role changes as major, compatible additions as minor and compatible corrections as patch. Document replacements and obtain release approval.
4. **Automation only where justified.** If mappings drift, prioritise parity checks. Consider generation, a resolver or platform packages only with a demonstrated consumer need. Retain a single concrete token source.
