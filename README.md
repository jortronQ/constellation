# Constellation

A shared design language for independent products. Ground Control sets the visual direction: a recognisable silhouette over a softly coloured sky, with quiet, native controls for the work itself.

**Foundations approved · 25 December 2026.** Following Phase 1B owner verification, the Tech Lead approved the architecture and all 27 calibrated design token values unchanged. [Run the local specimens and review evidence](validation/README.md).

**Phase 2 complete · 26 December 2026.** The [published reference](https://jortronq.github.io/constellation/) passed final owner verification, including the mobile favicon fix. Run `node validation/serve-reference.mjs` from the checkout root and open [the reference preview](http://127.0.0.1:4388/constellation/). Use another port if needed. For a physical device on the same trusted LAN, use `node validation/serve-reference.mjs 4388 --lan MAC_LAN_IPV4` (substitute the Mac’s private IPv4 address). The preview serves both loopback and the selected LAN address; open the printed LAN URL on that device. Stop the server after testing. The preview builds the static reference and canonical Markdown with no install. Run `node validation/check-reference.mjs` to verify the export, or `node reference/build.mjs NEW_OUTPUT_DIRECTORY` to write it. See the [website identity](docs/website.md) and [Phase 2 evidence](validation/phase-2.md). Further publication, releases and consumer adoption are separate decisions.

## Review in order

1. [Evidence and differences](docs/audit.md) — what the three products actually do.
2. [Visual language](docs/language.md) — approved defaults, exceptions and acceptance checks.
3. [Colour contexts](docs/colour.md) and [token mappings](docs/tokens.md) — inheritance, units and web naming.
4. [Identity boundaries](docs/identity.md) — what belongs to each product.
5. [Architecture and roadmap](docs/roadmap.md) — approved foundations and separately authorised later phases.

## Platform mappings

The [DTCG 2025.10 foundation tokens](tokens/foundations.json) name relationships rather than prescribing a palette. Compare the same labelled group in [CSS](examples/css/README.md) and [SwiftUI](examples/swiftui/README.md). The [sample star field](assets/stars.svg) is optional decoration, not logo artwork. Each example includes a runnable validation specimen and the original mapping notes, not a maintained platform library.

For a consuming project, start with one existing screen. Map its surface, text, focus and action roles in both appearances; keep its own artwork, language and data semantics. Compare the result with the original at narrow widths and enlarged text before considering wider adoption. Do not depend on a moving branch or fetch resources at runtime.

[Contributor guidance](AGENTS.md)
