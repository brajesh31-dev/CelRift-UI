# Deployment architecture

## Current preview

The existing static showcase is hosted at https://brajesh31-dev.github.io/CelRift-UI/. Use the local preview to test changes before scheduling any deployment.

## Pages workflow

The [Pages workflow](../.github/workflows/pages-showcase.yml) is now a read-only publication hold. It runs npm test, but does not configure Pages, upload a Pages artifact, request a legacy build or deploy. Repository-level legacy branch publishing, if enabled, is outside the workflow and must be checked by an authorized administrator; the current integration does not expose that settings operation.

Verify the staged files against the intended build. Check asset URLs under the project subdirectory, load a component page directly and confirm that links back to the gallery resolve. Test in a clean browser profile to avoid cached responses.

## Release boundaries

No server is necessary for the showcase. No Render deployment is required for a static site. Public indexing is disabled through HTML metadata, and the package remains private. Noindex is an indexing request, not an access-control mechanism: do not put secrets in public source or the preview.

Before a stable release or broader redistribution, verify provenance, package identity and contents, consumer behavior, security, browser scope and exact deployment evidence. Do not change Pages settings or trigger a new deployment merely to update documentation. The GitHub About application remains pending because the available administration access is insufficient.

See [verification guide](VERIFICATION.md), [metadata draft](repository-metadata-draft.json), [roadmap](ROADMAP.md) and [release requirements](RELEASE-BLOCKERS.md).

## Local staging evidence

The local distribution workflow runs on a disposable runner and logs metadata-only manifests; it deletes the staged tree and tarball. It does not upload source, screenshots or a Pages artifact. The hold remains in effect for both automatic and manual workflow runs.
