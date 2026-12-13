# Development workflow

## Work from the source of truth

Start from an identified commit and inspect the diff before making changes. Use the registry inventory and existing component directory conventions. Avoid moving public routes because package exports, registry entries, detail links and tests depend on them. Do not edit generated embedded engine copies manually.

| Change | Edit | Verify |
| --- | --- | --- |
| Motion primitives | core.js | Build, engine tests, browser tests |
| Component logic | Component JS outside generated core markers | Build, relevant interaction suite |
| Gallery UI | index.html, site assets | Gallery, responsive, accessibility and performance |
| Vector words or toggle sheet | Canonical source assets and definitions | Build and provenance review |
| Documentation | README or docs | README and technical doc checks |

## Change sequence

1. Record the baseline commit and affected APIs.
2. Reproduce a defect with a focused check before editing.
3. Make the smallest coherent change and update the relevant guide.
4. Regenerate derived files where applicable.
5. Run static checks, then relevant real-browser tests.
6. Inspect output, screenshots and the diff; retain exact evidence.

~~~sh
npm run build
npm test
node tools/check-readme.mjs
node tools/check-docs.mjs
git diff --check
git status --short
~~~

A read-only build check detects drift without rewriting. Inspect any generated changes; do not include virtual environments, caches, secrets or test artifacts.

## Browser verification

The [component workflow](../.github/workflows/component-check.yml) runs eight isolated Chromium suites. The [gallery workflow](../.github/workflows/gallery-check.yml) runs gallery, responsive and accessibility checks. The [performance workflow](../.github/workflows/performance-check.yml) runs cold-load measurements and a static standalone payload comparison. See [compatibility](COMPATIBILITY.md) for scope.

## Change boundaries

Use atomic commits when generated outputs and consumers must remain synchronized. Every main push triggers all ten configured workflows, including the Pages preview deployment, for exact-commit acceptance. Maintain the current preview guards, notices and project attribution. Do not modify repository visibility, publication credentials, or release tags as part of ordinary development. Document failures instead of marking unexecuted tests as passing.

See [build system](BUILD-SYSTEM.md), [roadmap](ROADMAP.md), and [provenance](../NOTICE.md).

## CI evidence and runner controls

Workflows run on Ubuntu 24.04 with SHA-pinned actions, bounded job timeouts and read-only repository access except the approved security-analysis and Pages permissions. All main pushes run the complete workflow inventory. Job summaries report the exact commit, job and result, even on a failed test. Screenshots and private package candidates remain runner-local; public package publication is not enabled. The browser verification logs component initialization failures with the route, registration state and resource errors, and checks the hosted commit before and after each viewport/motion run. This does not retry or suppress failed assertions.
