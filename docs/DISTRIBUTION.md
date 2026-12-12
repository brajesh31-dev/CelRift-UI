# Distribution channels

CelRift-UI is a static browser-native library. The development showcase is publicly hosted on GitHub Pages; the npm package remains private until a separately verified publication. This distinction applies to every example below.

## Source and direct browser scripts

From a source checkout, serve the project over HTTP and load the standalone component script. For the public development preview:

~~~html
<script src="https://brajesh31-dev.github.io/CelRift-UI/button/button.js"></script>
<celrift-button>Confirm</celrift-button>
~~~

The public Pages path is a moving development preview, not an immutable release. For a production system, vendor a reviewed commit or versioned release artifact and retain the MIT license and usage notice. The full module entry loads one engine and six generated component bundles. Single component package subpaths remain self-contained.

## Local npm tarball

From a reviewed checkout run `npm test`, then `npm pack`. Install the resulting local tarball in a disposable browser application. The package remains marked private even though local packing and installation are supported. The npm, pnpm, Yarn and Bun installation forms for a future registry release are conditional on a published version and separate consumer checks.

## shadcn source and hosted registry

The root registry.json declares the 60 independent scripts and their associated license and notice. The pinned CLI builds hosted static JSON into the Pages staging directory. Each item payload is verified against the corresponding source files before deployment.

After the hosted deployment succeeds, the intended install command for a configured shadcn consumer is:

~~~sh
npx shadcn@4.24.1 add https://brajesh31-dev.github.io/CelRift-UI/r/button.json
~~~

Use the hosted JSON URL as the verified delivery target; the alternative GitHub registry address requires its own consumer verification. A registry item places its script under the consumer's public/celrift-ui folder; serve that folder according to the consumer framework, then load the browser script. No React component dependency is implied. Build verification is distinct from installer integration. The [registry guide](REGISTRY.md) documents the pinned CLI consumer fixture, all-entry checks and exact deployed-payload verification.

## CDN, GitHub Packages and releases

jsDelivr, UNPKG and esm.sh distribution requires public npm publication or a separately tested GitHub-based URL. Do not advertise a working npm CDN URL until the exact version resolves. GitHub Packages requires a scoped package and appropriate authentication; treat it as an optional independent release. Downloadable GitHub release assets must match the source commit and checksum manifest.

See [installation](INSTALLATION.md), [integration](INTEGRATION.md), [release status](RELEASE-BLOCKERS.md) and [license](../LICENSE).

For private candidate archives, see [local distribution artifacts](LOCAL-ARTIFACTS.md). All public publication channels remain gated.
