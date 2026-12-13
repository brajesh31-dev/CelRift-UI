# Local distribution artifacts

The distribution builder prepares private development candidates from the exact checked-out commit. It is independent of public registries and never uploads or publishes. The package remains marked private.

## Artifact inventory

| Artifact | Count | Contents |
| --- | ---: | --- |
| Local npm tarball | 1 | Exact package file allowlist and component guides |
| Browser module ZIP | 1 | Full browser module, standalone scripts, declarations, metadata and notices |
| Standalone component ZIP | 60 | One standalone script, its declaration, guide, shared element types and legal notices |
| Manifest | 1 | Source commit, version, toolchain, per-file and per-archive SHA-256 |
| SHA256SUMS.txt | 1 | Checksums for all archives and the manifest |

The ZIP archive writer uses sorted paths, a fixed timestamp, normalized regular-file permissions and fixed compression settings. The tarball is created by the installed npm's offline packing operation with lifecycle scripts disabled. The reproducibility check compares actual bytes for two independent builds on the same toolchain; cross-version compression or npm reproducibility is not promised. These are checksums, not signatures, attestations or independent provenance certification.

## Build locally

~~~sh
npm test
npm run check:distribution
npm run build:distribution -- --output /tmp/celrift-local-candidate
~~~

Supply a new output directory outside the repository with an existing parent. The builder refuses modified tracked files, untracked package sources, unsafe paths, inconsistent exports, duplicate members, missing notices and unexpected dependencies. It stages output in a temporary sibling and moves it into place only after validation. It does not overwrite an existing output path.

## Consume local artifacts

Extract the browser ZIP preserving its directory hierarchy and serve it using a local HTTP server. Load celrift-ui.js as a browser module, or use an individual standalone script with a regular script element. The component archives preserve the same paths as the package so TypeScript relative imports resolve. Install the npm tarball directly in a disposable application using a local file path. No public package URL is implied.

## Verify

The local distribution workflow builds the archives twice, verifies exact source-byte correspondence and the checksums, and proves a deliberately corrupted copy is rejected. The separate existing local staging workflow verifies browser routes, offline package installation and package export resolution; the package-manager and framework workflows exercise local consumers. See [release process](RELEASE-PROCESS.md) for the additional publication gates.

The builder does not create Git tags, GitHub Releases, CDN objects, public registry versions or signing keys. Preserve LICENSE and NOTICE.md in every distribution.

## Package acceptance

The package allowlist explicitly includes each component guide, the project emblem and changelog. The prepack command runs the static test suite, README validation and technical documentation checks. The package-manager fixture installs the local tarball with npm, pnpm, Yarn or Bun, compares installed files to archived bytes, verifies all 62 exported paths and rejects internal or undocumented package subpaths. It also confirms that the archive has no runtime dependency graph or install lifecycle hooks.

For the npm consumer, the fixture compiles both public TypeScript contract files from the disposable installed application with the TypeScript compiler pinned in tools/dependencies/package.json, using NodeNext and Bundler module resolution. Compiler provisioning may require network access for test tooling; the CelRift package installation itself uses a local tarball. Reproduce with npm run check:package, or set PACKAGE_MANAGER to pnpm, yarn or bun for their respective fixtures. Check actual CI logs before declaring acceptance.

The verifier reopens all 62 archives and checks actual members against their manifest records. The full browser ZIP and npm tarball must contain identical member bytes; each component ZIP must match the corresponding subset. Duplicate entries, unexpected archive identities, corrupted archive bytes and incorrect member metadata are rejected. The package manager fixtures independently compare every installed archive member with the explicit source allowlist.

## Commit-specific candidate checksums

The reproducibility check emits CANDIDATE_EVIDENCE with the source commit, version, toolchain, archive count and digests of the manifest and checksum list after the corruption rejection checks pass. The lines between CANDIDATE_SHA256SUMS_BEGIN and CANDIDATE_SHA256SUMS_END contain all 62 archive checksums and the manifest checksum. Record these text-only results from the successful distribution job. The artifacts themselves remain runner-local; the builder does not upload them. Regenerate on the recorded toolchain to retrieve the exact candidate bytes. A future publishable tree requires its own checksum record.
