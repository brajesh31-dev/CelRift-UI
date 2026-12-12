# Release process

## Current boundaries

The public GitHub Pages site is a development preview. The local package remains private. The MIT license and usage notice must accompany distributed artifacts. Independent provenance review and final release readiness remain separate from successful syntax or browser checks.

## Candidate gates

1. Freeze a candidate commit and confirm Git status, generated files and API contracts.
2. Run engine, component, cross-browser, gallery, live Pages, package, framework, accessibility, registry and security checks. Review failures and known limitations.
3. Pack the exact candidate; verify allowlisted files, exports, licenses, TypeScript declarations and clean consumers. Run npm run check:package to validate the installed tarball's TypeScript contracts under NodeNext and Bundler resolution and confirm the export boundaries. Record tarball SHA-256 and source commit. Use the [local artifact builder](LOCAL-ARTIFACTS.md) to verify reproducibility and generate the browser and component archives before any publication.
4. Verify package name availability and authorized npm ownership; confirm any npm trusted-publishing configuration before enabling a release workflow. Never place tokens in source, documentation or chat.
5. Choose a semantic version and distinguish beta/RC from stable. Use the same version in package metadata, tags, changelog and artifacts.
6. Approve a release-specific change to the publication guard, then publish via an authorized workflow or account.
7. Verify the exact published version, package integrity, registry installation, CDN URLs, documentation and release assets. Keep results in a release record.

## Alternative channels

GitHub Pages and hosted component registry are independent of npm. npm-based CDN distribution depends on the published version resolving. A GitHub Packages release requires a scoped package and authorized publishing identity. Do not advertise unsupported channels as completed.

See [distribution](DISTRIBUTION.md), [release status](RELEASE-BLOCKERS.md) and [verification](VERIFICATION.md).
