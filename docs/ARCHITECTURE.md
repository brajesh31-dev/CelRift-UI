# System architecture

CelRift-UI is a browser-native library of 60 custom elements with 61 gallery demos. It has no declared runtime dependencies or backend. The application owns business data and actual operations; the controls expose local state and events. The CelRiftFX layer decorates those operations without being their source of truth.

## Logical layers

| Layer | Responsibility | Source |
| --- | --- | --- |
| Consumer | HTML, application logic, actual operation completion | [Starter example](../skills/celrift-ui/starter.html) |
| Element | Shadow DOM, native controls where appropriate, attributes, event dispatch | [Button](../button/button.js) |
| Engine | Springs, timers, painting, layers, shared clock | [core.js](../core.js) |
| Distribution | Embedded engines, generated gallery bundles and module entry | [Build](../tools/build.mjs) |
| Showcase | Search/filter, motion lab, lettering and detail pages | [Homepage](../index.html) |

~~~mermaid
flowchart TD
    A[Application and user] --> B[Custom element]
    B --> C[State and semantic events]
    C --> A
    B --> D[CelRiftFX]
    D --> E[Shared clock and springs]
    D --> F[Canvas layers and lettering]
    G[Registry] --> H[Build and verification]
    I[Canonical core] --> H
    H --> J[Standalone scripts]
    H --> K[Gallery bundles]
~~~

## Initialization and ownership

A standalone script includes an embedded engine and its component implementation. The first compatible engine initializes the global; subsequent embedded cores register their lettering definitions and reuse it. The browser module entry and gallery both load the complete core once, then six generated bundles in registry order. Individual package subpaths retain their independent standalone scripts. The module entry does not execute on the server. Do not use both gallery bundles and standalone scripts unnecessarily.

The base class creates an open shadow root; on initial connection it renders and sets up the control. On disconnect it removes its frame callback and releases associated back layers. The 30 expanded components subscribe only while their classic choreography is active and release that subscription on settling. The original 30 use the existing frame model to preserve their distinct interaction behavior; further motion optimization is evaluated with per-component regression tests. Application event listeners and data remain application responsibilities. The native and custom control semantics are not interchangeable in every case; review each component's API and form behavior.

## Trust and data boundaries

The gallery is a static preview. A composer sends an event, an agent status simulates states, OTP collects a demonstration code, and a dropzone selects local files. None provides a real AI, authentication, or upload service. Never send secrets to demonstration controls. No authorization decision should depend on animation completion.

## Source of truth

The registry enumerates components; the canonical engine is authoritative for generated copies. The package export map and gallery inventory must agree. Consult [component design](COMPONENT-SYSTEM.md), [build system](BUILD-SYSTEM.md), and [verification guide](VERIFICATION.md). The [license and provenance notice](../NOTICE.md) governs the preview boundary.

The generated JavaScript and TypeScript entry points derive from the ordered registry. Package structure, metadata and the full and standalone archive inventories are checked independently; the build does not introduce runtime dependencies or change public component paths.

## Lettering design boundary

The supplemental Katakana catalog is a gallery-only dataset, not a renderer, package export, or component. Its intended dependency direction is from the showcase to the existing engine. Original controls and their embedded word subsets do not depend on the supplemental asset. See the [catalog contract](LETTERING-CATALOG.md) for preservation and verification requirements.

~~~mermaid
flowchart LR
    Original["Original 38 engine definitions"] --> Words["Existing CelRiftFX word table"]
    Supplemental["Supplemental catalog: expected 50 new vectors"] --> Register["registerWords: validate new IDs and tuples"]
    Register --> Words
    Showcase["Existing lettering workbench"] --> Chip["Named specimen button"]
    Chip --> Tap["Original activation and motion path"]
    Words --> Tap
    Tap --> Renderer["Shared effects, cache, and canvas scheduler"]
    Tap --> Fallback["Readable control if painting is unavailable"]
~~~

This diagram describes the planned gallery integration; the [verification record](VERIFICATION.md) is the source for commit-specific acceptance. The letters themselves never drive component state or authorization.
