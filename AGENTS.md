# CelRift-UI agent instructions

CelRift-UI uses native browser custom elements and the shared CelRiftFX animation engine. Preserve the original visual behavior, accessible semantics, package export names and license/notice delivery.

- Use the canonical core.js and edit component implementations outside generated core markers.
- Run npm run build after modifying the core, components or embedded artwork, then npm test.
- Update docs/api-contract.json and declaration files when public API changes; regenerate the Custom Elements Manifest with npm run build:manifest.
- Keep all source, package and hosted registry entries synchronized.
- Use celrift-prefixed element names and documented events. Do not introduce obsolete compatibility identifiers.
- Treat demos as local UI state only. No actual upload, AI, authentication or payment service is implemented.
- Do not run browser entry modules on the server. Use a client-side lifecycle in SSR frameworks.
- Preserve the package private guard until release review; do not publish from a development task.
- Read docs/RELEASE-BLOCKERS.md and docs/VERIFICATION.md before distribution.

Start with [technical documentation](docs/README.md), [API contract](docs/api-contract.json), and [AI integration](docs/AI-INTEGRATION.md).
