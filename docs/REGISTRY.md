# shadcn registry installation

CelRift-UI uses the shadcn registry as a source delivery mechanism for browser-native Web Components. The existing GitHub Pages preview hosts the generated catalog and 60 component payloads. It is not a published npm package, and the copied controls do not require React or Tailwind at runtime.

## Install a control

In a disposable or already configured shadcn consumer, run the pinned CLI:

~~~sh
npx shadcn@4.24.1 add https://brajesh31-dev.github.io/CelRift-UI/r/button.json
~~~

The expected targets are public/celrift-ui/button.js, public/celrift-ui/LICENSE and public/celrift-ui/NOTICE.md relative to the consumer project root. Serve the public directory as the application static root. Load the script using a regular script tag:

~~~html
<script src="/celrift-ui/button.js"></script>
<celrift-button>Confirm</celrift-button>
~~~

If the application is hosted under a path prefix, adapt the script URL to its actual static base. The application owns state, errors, authorization and operations. The component only supplies the documented interaction and visual effects.

## Multiple controls and shared files

~~~sh
npx shadcn@4.24.1 add https://brajesh31-dev.github.io/CelRift-UI/r/button.json https://brajesh31-dev.github.io/CelRift-UI/r/slider.json
~~~

Each registry entry delivers a self-contained script and identical legal files in the same destination directory. Preserve both notices. Existing local modifications may conflict with installer writes: compare the proposed changes before approving an overwrite. The automated fixture uses overwrite only inside disposable test directories.

For discovery, inspect the [source catalog](../registry.json), the [API reference](COMPONENT-API.md) or the [live showcase](https://brajesh31-dev.github.io/CelRift-UI/). Select individual entries by their exact catalog name.

## Build and test locally

~~~sh
npx --yes shadcn@4.24.1 build --output /tmp/celrift-registry
python3 tools/check-hosted-registry.py /tmp/celrift-registry
python3 tools/check-registry-install.py
~~~

The installer test builds a fresh registry, serves it on loopback, provisions a temporary configured consumer and runs the pinned CLI for an individual entry and batches covering all 60 entries. It compares copied scripts and legal files against the source, checks shared-file consistency on repeat installation, confirms the absence of runtime dependency changes, and exercises the installed controls in Chromium with external browser requests blocked. CLI tooling may require network access to provision the pinned release; the registry payloads themselves are served locally during this test.

The Pages workflow separately checks deployed registry JSON against the exact commit. Consult the Actions run for execution results; the presence of a test is not proof that it passed.

## Troubleshooting

If a consumer cannot find the static files, confirm the project root and server static directory. If the CLI reports configuration errors, use the upstream [shadcn CLI documentation](https://ui.shadcn.com/docs/cli) and [components.json guide](https://ui.shadcn.com/docs/components-json). Do not add unrelated runtime dependencies to make the CelRift script work. If the browser has no custom-element definition, check the script request, console and deployment base. For a shared legal-file collision, inspect both contents before approving replacement. Use a reviewed source commit or verified immutable artifact for production rather than a moving preview URL.

See [distribution channels](DISTRIBUTION.md), [integration](INTEGRATION.md), [verification](VERIFICATION.md) and [release requirements](RELEASE-BLOCKERS.md).
