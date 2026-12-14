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

## v1.0.0 release record

The [v1.0.0 GitHub Release](https://github.com/brajesh31-dev/CelRift-UI/releases/tag/v1.0.0) points to commit `c6559f9`. The [GitHub Packages package](https://github.com/users/brajesh31-dev/packages/npm/package/celrift-ui) was built from that tag and the [publish run](https://github.com/brajesh31-dev/CelRift-UI/actions/runs/49158323388) verified registry integrity. The checkout manifest keeps its private guard. npmjs.com publication is still pending.

### Release highlights

CelRift-UI offers 60 browser-native components, 61 interactive demos, 208 lettering specimens, the CelRiftFX engine, standalone scripts and a shared browser entry. The candidate includes native input and keyboard behavior, reduced-motion support, typed events, framework consumer fixtures, and the hosted component registry. See the [changelog](../CHANGELOG.md) for the development history and the [verification record](VERIFICATION.md) for measured scope.

### Migration from the development baseline

- Use the documented celrift-prefixed tags and package subpaths; do not depend on private shadow DOM, generated internals or obsolete identifiers.
- Register runtime scripts only in a browser environment. Select the standalone or shared delivery path and retain notices.
- Consult each component guide for property and event payload changes, especially form-associated controls and configurable navigation destinations.
- Keep application validation, authorization, network calls and error handling separate from decorative motion. Review reduced-motion and keyboard interactions after upgrading.
- Pin an identified source commit or locally verified archive until a public version is confirmed.

### Remaining npmjs.com publication

For the exact candidate commit, require all ten workflows to pass and collect the candidate evidence and SHA-256 lines from the distribution job. Record the final npm package identity, name availability and authorized account or trusted-publishing configuration before making a release-specific change to the private guard. Do not treat the existing public Pages preview or a successful local installation as evidence of public registry access. No credential material belongs in these files. Rebuild and revalidate the final publishable tree after any metadata or guard change; private-candidate hashes must never be substituted for published archive hashes.

### Publish the GitHub Packages mirror

On GitHub Actions, run **Publish stable releases to GitHub Packages** from `main` and supply the existing stable GitHub Release tag. The workflow builds the tagged checkout, tests the scoped tarball, publishes it to GitHub Packages, and verifies registry integrity.

### Automate future npm releases

1. First publish the verified unscoped package using an authorized npm session from a trusted device. The npm account must be allowed to publish, and npm may require 2FA for the CLI login and final publication.
2. In the npm package's settings, add a GitHub Actions [Trusted Publisher](https://docs.npmjs.com/trusted-publishers/). Configure owner `brajesh31-dev`, repository `CelRift-UI`, workflow filename `publish-npm.yml`, no environment, and enable direct `npm publish`. No npm access token or GitHub Actions secret is used.
3. For future versions, update the package version metadata, verify the new commit, create the matching `vX.Y.Z` tag from a commit containing `publish-npm.yml`, then publish a stable GitHub Release. The workflow validates the tag, builds an isolated public tarball, tests installation, publishes through OIDC, and verifies npm integrity. It does not publish from a push to main, a draft, or a prerelease. If the npm package has not yet been created, the automatic run builds the tarball but records that the first publish must be completed separately.
4. To verify a previously released tag, run **Publish stable releases to npm** from `main` with its tag and leave **publish** off. Turn it on only for a version that still needs to be published after npm trusts this workflow. The workflow refuses to overwrite a published version with different bytes.

### Read-only registry name check

The [local distribution workflow](../.github/workflows/local-distribution-check.yml) checks the public npm metadata endpoint after the local tests, using a credential-free GET with a bounded timeout and no redirects. The NPM_NAME_PREFLIGHT log distinguishes an existing name (HTTP 200) from a name not listed (verified registry HTTP 404). A not-listed result is not a reservation or guarantee of publication; naming policy and race conditions still apply. A registry failure is not interpreted as availability. The probe neither publishes nor verifies an authenticated account or package write permission.
