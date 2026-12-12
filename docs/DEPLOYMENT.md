# Deployment architecture

## Current preview

The development showcase was deployed and HTTP-verified in [Pages run 49006807744](https://github.com/brajesh31-dev/CelRift-UI/actions/runs/49006807744) at https://brajesh31-dev.github.io/CelRift-UI/. Use the local preview to test changes before scheduling any deployment.

## Pages workflow

The [Pages workflow](../.github/workflows/pages-showcase.yml) verifies the checkout, stages allowlisted tracked preview files, uploads a Pages artifact and deploys from main using the github-pages environment. The deploy job verifies the public homepage and selected routes. The workflow uses pinned actions and limits Pages write and identity-token permissions to deployment.

Verify the staged files against the intended build. Check asset URLs under the project subdirectory, load a component page directly and confirm that links back to the gallery resolve. Test in a clean browser profile to avoid cached responses.

## Release boundaries

No server is necessary for the showcase. No Render deployment is required for a static site. Public indexing is disabled through HTML metadata, and the package remains private. Noindex is an indexing request, not an access-control mechanism: do not put secrets in public source or the preview.

Before a stable release or broader redistribution, verify provenance, package identity and contents, consumer behavior, security, browser scope and exact deployment evidence. Do not change Pages settings or trigger a new deployment merely to update documentation. The GitHub About application remains pending because the available administration access is insufficient.

See [verification guide](VERIFICATION.md), [metadata draft](repository-metadata-draft.json), [roadmap](ROADMAP.md) and [release requirements](RELEASE-BLOCKERS.md).

## Local staging evidence

The local distribution workflow runs on a disposable runner and logs metadata-only manifests; it deletes the staged tree and tarball. It does not upload source, screenshots or a Pages artifact. That local consumer check is separate from the authorized Pages deployment workflow. npm publication remains disabled.
