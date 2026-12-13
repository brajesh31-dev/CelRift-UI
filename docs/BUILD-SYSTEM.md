# Build system and generated assets

The library uses a dependency-free Node build script rather than a bundler dependency. [tools/project.mjs](../tools/project.mjs) validates the registry and derives the component names. [tools/build.mjs](../tools/build.mjs) reads the canonical core and toggle sprite sheet.

## Generation pipeline

1. Read the canonical core from `core.js`.
2. Parse the uniquely marked WORDS JSON block.
3. For each registered component, examine its implementation outside the embedded core and include detected string-literal word keys.
4. Replace the uniquely paired core markers; embed the WebP data URI between toggle frame markers.
5. Synchronize the complete skill core.
6. Remove the embedded core blocks from the shared implementations and group them in registry order into six ten-component bundles used by the gallery and full browser module entry.
7. Generate the full browser-module entry and TypeScript registration entry from registry order, including the complete bundle list and every component declaration.
8. Finish validating every source before writing changed copies.

~~~sh
node tools/build.mjs
node tools/build.mjs --check
~~~

The check option reports stale files and exits nonzero without writing. Word selection is lexical, not a full dependency analyzer; test dynamic lookup changes carefully. Do not edit generated blocks directly, and commit coordinated generated changes together.

## Artwork maintenance

The [trace tool](../tools/trace.py) defaults to dry run. It requires numpy, potracer and Pillow and refuses an empty source set. It updates definitions for available images and retains definitions without source images.

~~~sh
uv run --with potracer --with pillow --with numpy python tools/trace.py
~~~

Use the documented write flag only for an intentional, reviewed artwork update. Rebuild afterward and inspect changed paths visually. The synthetic [tracing regression](../tools/test-trace.py) validates file safeguards, not artwork quality or rights.

## Integrity checks

npm test checks structure, generated consistency, engine, SEO and notices. The structure audit validates exports, registry, public directories, import order and local references. The notice check validates the root license and package legal files; the notice audit reports copyright and permission-text presence across 69 runtime scripts without claiming release clearance. See [verification guide](VERIFICATION.md) and [release requirements](RELEASE-BLOCKERS.md). Neither successful generation nor tests establish independent asset clearance; preserve [NOTICE.md](../NOTICE.md).

## License and usage notice

Run npm run build after editing LICENSE or NOTICE.md. The build stamps both files into the core, module entry and gallery bundles. Standalone scripts and the skill copy inherit the core header. Run npm run check:notices to verify all 69 scripts and 60 registry downloads. This check verifies delivery only. Source and artwork review remains separate.

## API metadata

The custom elements manifest derives from the machine-readable contract and verifies each registered class. Run `npm run build:manifest` after changing the API contract, and `npm run check:manifest` to detect stale metadata. Public declaration files are checked with the pinned TypeScript consumer fixture in engine CI.

## Reproducible local artifacts

See [local distribution artifacts](LOCAL-ARTIFACTS.md) for the deterministic ZIP and offline npm tarball builder, SHA-256 manifest and double-build gate.

The package inventory is explicitly reviewed: 205 allowlisted files plus package.json, including the script, declaration and guide for each component. The structure check independently derives this inventory from the registry and reviewed shared files. New paths require intentional updates; npm auto-inclusion is never a substitute for explicit review.
