# Working on Constellation

- Use Australian English. Read the [audit](docs/audit.md), [proposal](docs/language.md) and [roadmap](docs/roadmap.md) before changing the design language. Keep observed evidence, proposals and approved decisions distinct.
- Work in the assigned checkout. Inspect Git status first and preserve unrelated work. Reference products are read-only for this task. Do not commit, publish, release or implement later phases without authorisation.
- For a proposed convention, cite a source revision and path or label the choice as new. Explain the problem, cross-platform meaning, exceptions and migration impact. Update the source JSON, guidance and both examples together where relevant.
- Keep product artwork, palettes, wordmarks and domain semantics downstream. Do not copy a product master into shared assets. Use deterministic, locally available neutral resources and synthetic examples only.
- Prefer small portable files. No toolchain is required. Check JSON and SVG syntax, local links, case-sensitive paths, whitespace and agreement between token names, units and examples. For rendered changes use the [acceptance checks](docs/language.md#acceptance-checks); distinguish source checks from tested behaviour.
- When advising a consumer, map roles to existing native controls and project conventions first. Record the pinned revision, local exceptions and validation in that project when adoption is authorised. Never assume approval here authorises changes there.
- Follow the [token contract](docs/tokens.md) for DTCG 2025.10 concrete values and BEM web examples. Keep unresolved [colour roles](docs/colour.md) outside the token file. Check complete context maps, including explicit default resets, and distinguish source parity from rendered validation.
