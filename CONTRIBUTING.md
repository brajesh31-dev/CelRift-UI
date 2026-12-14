# Contributing to CelRift-UI

CelRift-UI is a development preview. Submit only contributions you have permission to license under MIT. Do not submit copied code, unverified art, generated images without rights records, credentials or private data. Preserve applicable notices. Do not publish packages or deploy the showcase.

## Local verification

Use a clean Git checkout and record the exact commit under review. Follow [development setup](docs/DEVELOPMENT.md). Run npm test, node tools/check-readme.mjs and node tools/check-docs.mjs. For browser changes, run the relevant existing Playwright suite. Keep tests local and use fictional inputs. Never use a live service or real account as a fixture.

## Changes and review

- Explain the defect, the smallest proposed change and expected behavior.
- Preserve documented public paths and celrift-prefixed element names; do not introduce obsolete compatibility identifiers.
- Keep source and generated outputs synchronized only when the applicable source rights are established. Do not edit generated copies by hand.
- Include an exact commit, test commands, results and known failures. Do not claim unrun tests passed.
- Keep work reviewable; no force pushes, history rewrites, unrelated changes or deletion of unmerged branches.
- Review [NOTICE.md](NOTICE.md) before proposing redistribution.

Security issues follow [SECURITY.md](SECURITY.md); community conduct follows [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Lettering-only changes

Use the [lettering catalog checklist](docs/LETTERING-CATALOG.md) when proposing sound-effect artwork. Provide the present and expected counts, check supplemental IDs against the original catalog, and record rights without attaching uncleared material. Preserve the existing specimen tap path, effects schedule, public APIs, and standalone component count. Include a browser check with keyboard and pointer or touch, and test a reduced-motion path. For timing or cache claims, provide an exact commit and the measured environment.
