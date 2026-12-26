# GitHub Pages publication plan · Phase 2

**Phase 2 published and final owner verification complete · 26 December 2026.** The original publication plan below is retained alongside deployment records. Future deployments require separate authorisation. This publishes the reference website only, not a versioned distribution, a consumer migration or Phase 3.

## Publish the static export, not the repository

Target [jortronQ/constellation](https://github.com/jortronQ/constellation), whose GitHub metadata reports a public repository with default branch `main`. Expected project URL: `https://jortronq.github.io/constellation/`. Confirm the effective URL, repository Actions policy and existing Pages source in Settings before making any change; repository metadata does not establish whether Pages is enabled. Use the project path and HTTPS, without a custom domain for this launch.

The [build](../reference/build.mjs) renders canonical Markdown and derives the stylesheet from the approved tokens. It uses the vendored [markdown-it 15.2.1 UMD bundle](https://github.com/markdown-it/markdown-it/blob/15.2.1/CHANGELOG.md) with its bundled licence notices at build time only; no install or browser-side parser is needed. Upload only the newly generated directory (with `index.html` and `.nojekyll` at its root), never the checkout or a previously used directory. The [website identity](website.md) distinguishes production art from the masters. Review the actual artifact, including linked evidence pages, synthetic captures and example source downloads, as public content. The npm tarball was verified against its registry SHA-512 integrity; the vendored UMD file is unchanged from that archive. The licence file contains the upstream notices for markdown-it and the five bundled components listed in the tagged upstream lockfile and bundle source map.

Keep original owner files and trial artwork intact in the checkout or in an owner-approved private archive. Do not stage them in this public repository. Exclude the Affinity lock, generated-image drafts, inactive mark and wordmark variants, local metadata and build output from the PR. Review the staged paths independently of reviewing the Pages artifact.

## Configure after approval

1. Add a proposed `.github/workflows/pages.yml` following [GitHub's custom workflow guide](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages). Use an Ubuntu runner, reviewed action versions pinned to full commit SHAs, and a pinned supported Node release (Node 26.6.0 is the local verification version; retest if choosing a different version). Do not add project dependencies or a publish branch. Use `workflow_dispatch` only and restrict both jobs to `refs/heads/main`; a Phase 2 merge must not publish automatically.
2. Build job: read-only `contents` permission; check out the selected revision, run `node validation/check.mjs` and `node validation/check-reference.mjs`, then run `node reference/build.mjs out` in the clean checkout. Parse the exported SVGs with `xmllint --noout` and upload only `out` with `actions/upload-pages-artifact`. No base-path injection is needed; the export is already project-relative. Record the source SHA, workflow run, artifact ID and output manifest.
3. Deploy job: depend on a successful build. Use `actions/deploy-pages` with `pages: write` and `id-token: write` in the `github-pages` environment, using the deploy step's `page_url` output. Serialise deployments in a single concurrency group without cancelling a running deploy. Restrict the environment to `main` and apply the repository's required reviews; if environment approval is unavailable, retain explicit authorisation before dispatch.
4. After the content and workflow are approved and integrated, obtain explicit publication approval. Only then select **GitHub Actions** under **Settings → Pages → Build and deployment**, record the previous configuration and any live deployment, and manually dispatch against reviewed `main`. Verify the dispatched SHA matches the reviewed one. Keep the first launch manual; any automatic deployment is a later decision.

## Verify before and after deployment

- **Before dispatch:** use the [Phase 2 evidence and repeat checks](../validation/phase-2.md). Repeat the source and static checks from a clean candidate checkout, confirm both root and `/constellation/` loopback loading, and inspect the export for unintended drafts, sources or product data. The owner’s focused device, VoiceOver and favicon checks are complete; inspect the recorded results before dispatch.
- **After dispatch:** use the job's reported HTTPS URL. Check the home page, direct guidance and evidence routes, a deep fragment, image and sample-source links, and a path that should 404 (for example, an owner master). Inspect Network for status, MIME type, prefix and mixed-content errors, especially the `.mjs` module, token/fixture JSON, favicon and star SVGs. Hard-reload when checking the favicon; browsers can retain the old icon. Confirm light/dark, narrow layout, keyboard, the static no-script guidance and clipboard under HTTPS. Verify the published site is the reviewed SHA and record smoke-test results in the rollout record. A successful Actions job alone is not acceptance.

## Rollback

- **If the new site is defective:** pause new dispatches and record the failed SHA, run and symptoms. Revert the faulty change on `main` via the ordinary review workflow (no history rewrite), run the checks and manually deploy the resulting known-good content. Keep the Pages workflow available for the rollback build, and verify the public URL again. A revert alone does not replace a live artifact; a failed build generally leaves the previous deployment unchanged, so verify before acting.
- **If this is the first launch, or the public content must be withdrawn immediately:** an authorised administrator should unpublish the site in Pages settings, then verify the public URL is no longer serving it. Restore the previous Pages configuration only if it was known-good and authorised. Treat a public repository disclosure separately; unpublishing Pages cannot remove Git history or third-party caches.

## Commit and integration recommendation

The dedicated integration branch `phase-2/reference` starts at `fa53708`. The remote `main` ref was verified at `9e91224`, so the PR will also include the two existing foundation commits. Before any remote write, recheck the upstream and authenticated account. Do not direct-push `main` or rewrite foundation history.

Stage by path: one buildable content commit for the reference, production artwork, documentation, checks and intended evidence; a second, separately reviewed commit or PR for the manual Pages workflow. Open a PR to `main` with the review evidence, scope exclusions and any owner follow-up. Prefer a non-rewriting integration that preserves the approved foundation history and commit boundaries, subject to branch protection. Do not combine PR integration with publication authorisation.

## First publication record · 26 December 2026

- **Live site:** [Constellation](https://jortronq.github.io/constellation/), HTTPS enforced, no custom domain. Before publication, Pages was disabled and no deployment environment existed. The Pages source is now GitHub Actions; the sole `github-pages` deployment policy is the `main` branch. The workflow remains manual-only.
- **Provenance:** [approved main commit](https://github.com/jortronQ/constellation/commit/643e8fad5df862731dff3102cd220fb8f1b534a01893d9166400805d2018493a) · [successful manual run 51907703646](https://github.com/jortronQ/constellation/actions/runs/51907703646) · artifact `17896620360` · deployment `8857153880`. The workflow summary records the full 75-file manifest, including `.nojekyll`.
- **Live checks:** All 74 public content files matched the approved static export byte for byte. Checked HTTPS, MIME types, direct guidance and evidence routes, deep links and sample source downloads. Owner masters, generated drafts and the build-time vendor bundle returned HTTP 404.
- **Browser checks:** Chrome 159 and WebKit 26 passed light/dark switching, narrow layout, keyboard interaction and no-script guidance. Chrome clipboard checks passed over HTTPS. Both favicon assets resolved in the corresponding appearance after a cache-bypassing reload; tab artwork and physical-device accessibility are covered by the earlier owner verification, not a new production device test.

No versioned release or Phase 3 work was undertaken.

## Favicon compatibility redeployment · 26 December 2026

- **Review:** [PR #3](https://github.com/jortronQ/constellation/pull/3) contained only the icon compatibility fix, its validation and the publication and owner records. The owner approved the fix and confirmed that LAN testing passed.
- **Provenance:** [reviewed main commit](https://github.com/jortronQ/constellation/commit/6d720900e4343e6042538b14a537d9f1420b5e55be13018fb78b0a0d20318cfe) · [successful manual run 51910837215](https://github.com/jortronQ/constellation/actions/runs/51910837215) · artifact `17897318801` · deployment `8857524275`. Pages settings and the main-only deployment policy were unchanged.
- **Live checks:** All 78 publicly served files matched the reviewed 79-file export byte for byte. HTTPS, MIME types, a deep guidance link and 404 responses for private paths passed. Chrome and WebKit decoded all four icon variants under the project prefix and passed the targeted appearance, keyboard, layout and no-script checks. The owner’s LAN pass is recorded separately from public verification.
- **Final owner result:** The owner confirmed on 26 December 2026 that the deployed favicon looks good on both Chrome and Safari on their iPhone. The compatibility defect is closed. No per-browser build or independent physical-device observation is claimed.
