# Technical documentation

Engineering reference for the existing CelRift-UI development preview: 60 components, 61 interactive demos and the shared CelRiftFX engine. These guides describe implemented behavior and recorded limitations, not independent release clearance.

| Guide | Scope |
| --- | --- |
| [ARCHITECTURE](ARCHITECTURE.md) | System architecture |
| [INSTALLATION](INSTALLATION.md) | Installation and environment setup |
| [GETTING STARTED](GETTING-STARTED.md) | Getting started |
| [DEVELOPMENT](DEVELOPMENT.md) | Development workflow |
| [ANIMATION ENGINE](ANIMATION-ENGINE.md) | CelRiftFX animation engine internals |
| [COMPONENT SYSTEM](COMPONENT-SYSTEM.md) | Component system |
| [ACCESSIBILITY](ACCESSIBILITY.md) | Keyboard, reduced motion and fallback review by task |
| [LETTERING CATALOG](LETTERING-CATALOG.md) | Original and supplemental vector artwork boundaries |
| [BUILD SYSTEM](BUILD-SYSTEM.md) | Build system and generated assets |
| [THEMING](THEMING.md) | Theming and customization |
| [PERFORMANCE](PERFORMANCE.md) | Performance engineering |
| [INTEGRATION](INTEGRATION.md) | Application integration |
| [DEPLOYMENT](DEPLOYMENT.md) | Deployment architecture |
| [TROUBLESHOOTING](TROUBLESHOOTING.md) | Troubleshooting |
| [COMPATIBILITY](COMPATIBILITY.md) | Browser and environment compatibility |
| [FAQ](FAQ.md) | Frequently asked questions |
| [ROADMAP](ROADMAP.md) | Engineering roadmap |

[Project README](../README.md) · [License](../LICENSE) · [Provenance](../NOTICE.md)

[Component API reference](COMPONENT-API.md) · [Engine API reference](ENGINE-API.md) · [Machine-readable API contract](api-contract.json)

[Contribution policy](../CONTRIBUTING.md) · [Security policy](../SECURITY.md) · [Community conduct](../CODE_OF_CONDUCT.md) · [Support](../SUPPORT.md)

## Choose a learning path

| Goal | Reading order |
| --- | --- |
| Build a first interface | [Installation](INSTALLATION.md), [getting started](GETTING-STARTED.md), [component API](COMPONENT-API.md), [theming](THEMING.md) |
| Integrate a framework | [Frameworks](FRAMEWORKS.md), [TypeScript](TYPESCRIPT-API.md), [integration](INTEGRATION.md) |
| Modify motion | [Animation engine](ANIMATION-ENGINE.md), [engine API](ENGINE-API.md), [classic choreography](CLASSIC-CHOREOGRAPHY.md), [lettering catalog](LETTERING-CATALOG.md) |
| Maintain the library | [Architecture](ARCHITECTURE.md), [component system](COMPONENT-SYSTEM.md), [development](DEVELOPMENT.md), [build system](BUILD-SYSTEM.md) |
| Prepare a release | [Testing](TESTING.md), [distribution](DISTRIBUTION.md), [release process](RELEASE-PROCESS.md), [release requirements](RELEASE-BLOCKERS.md) |

## Verification and release readiness

[verification guide](VERIFICATION.md) · [Copyright and release status](RELEASE-BLOCKERS.md) · [Rights inventory](release-rights-inventory.json) · [Metadata draft](repository-metadata-draft.json)

[Repository audit utility](../tools/audit-repository.mjs) · [Verification guide](VERIFICATION.md)

[Custom Elements Manifest](../custom-elements.json) — machine-readable component discovery.

[Distribution channels](DISTRIBUTION.md) — source, Pages, package and component registry paths.

[Registry installation](REGISTRY.md) — pinned shadcn installer, shared notices, multi-component installation and acceptance tests.

[Framework integration](FRAMEWORKS.md) · [AI integration](AI-INTEGRATION.md) · [Release process](RELEASE-PROCESS.md) · [Changelog](../CHANGELOG.md)

[Animation engine](ANIMATION-ENGINE.md) — implementation and verification scope.

[Component system](COMPONENT-SYSTEM.md) — shared features, targeted fixes and automated acceptance tests.

[TypeScript API](TYPESCRIPT-API.md) · [Classic choreography](CLASSIC-CHOREOGRAPHY.md)

[Local distribution artifacts](LOCAL-ARTIFACTS.md) — reproducible private archives and checksum manifest.

[Comprehensive regression testing](TESTING.md) — cross-engine lifecycle, delivery and event contract matrix.

[Runtime hardening](RUNTIME-HARDENING.md) — literal-data handling, native focus and repeated-effects regression tests.

[Showcase experience](SHOWCASE.md) — discovery, quickstart and detail navigation.

## Reference navigation

Use the [component API reference](COMPONENT-API.md) for the complete component and typed event lookup, then open the linked component guide for examples and constraints. Use the [engine API](ENGINE-API.md) for timing and effects and the [verification record](VERIFICATION.md) for commit-specific acceptance evidence. The roadmap tracks development separately from publication.
