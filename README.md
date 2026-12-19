# Constellation

A shared design language for independent products. Ground Control sets the visual direction: a recognisable silhouette over a softly coloured sky, with quiet, native controls for the work itself.

**Phase 0A · foundations approved.** The owner and Tech Lead accepted the architecture, vocabulary and validation plan. Numerical values remain provisional; runtime behaviour is untested at this checkpoint. No install or build step is needed.

## Review in order

1. [Evidence and differences](docs/audit.md) — what the three products actually do.
2. [Visual language](docs/language.md) — proposed defaults, exceptions and acceptance checks.
3. [Colour contexts](docs/colour.md) and [token mappings](docs/tokens.md) — inheritance, units and web naming.
4. [Identity boundaries](docs/identity.md) — what belongs to each product.
5. [Architecture and roadmap](docs/roadmap.md) — decisions to approve before implementation.

## Try a mapping on paper

The [DTCG 2025.10 draft tokens](tokens/foundations.json) name relationships rather than prescribing a palette. Compare the same labelled group in [CSS](examples/css/README.md) and [SwiftUI](examples/swiftui/README.md). The [sample star field](assets/stars.svg) is optional decoration, not logo artwork. These are source illustrations, not maintained platform libraries.

For a consuming project, start with one existing screen. Map its surface, text, focus and action roles in both appearances; keep its own artwork, language and data semantics. Compare the result with the original at narrow widths and enlarged text before considering wider adoption. Do not depend on a moving branch or fetch resources at runtime.

[Contributor guidance](AGENTS.md)
