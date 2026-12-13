# Verification guide

Run these commands from the project root with Node.js installed.

~~~sh
node tools/test-engine.mjs
node tools/build.mjs --check
node tools/check-docs.mjs
~~~

The engine suite checks the shared core, embedded copies and timing behavior. The build check reports generated files that need updating. The documentation check validates local links and registry coverage.

Run npm test for the full suite, including notice delivery. In a local copy without Git metadata, the checks inspect project files and cannot verify index modes or merge status. Check the [browser matrix](COMPATIBILITY.md) and [performance guide](PERFORMANCE.md) before reporting browser support or timing measurements. Record the environment, commands and failures for the version under test.

See [release requirements](RELEASE-BLOCKERS.md) before distribution.

## Automated repository audit

In a Git checkout run `node tools/audit-repository.mjs`. For the broader parser and asset gate, create an isolated Python environment and install the pinned parser versions listed in the [engine workflow](../.github/workflows/engine-check.yml), then run `python tools/audit-formats.py` using that environment. It classifies every tracked file, checks supported formats, links and inline code, and fails on HTML recovery diagnostics. The same workflow runs the TypeScript fixture and existing engine, structure, notice and documentation checks. The audit checks tracked-file modes, syntax, UTF-8 text, duplicate hashes and supported formats. Record the exact commit and CI results; static checks are not exhaustive semantic verification.

## Animation engine gate

Run npm test for the deterministic engine regression suite, including adaptive quality hysteresis, fixed modes, reduced motion, canvas backing limits, presets, finite springs, callback errors, reentrant advancement and cache budgets. The cross-browser workflow additionally tests actual high-DPI rendering dimensions in normal-motion contexts. The performance workflow measures the shared-engine payload and gallery loading. No physical-device FPS or memory certification is implied.

## Comprehensive regression matrix

See [comprehensive regression testing](TESTING.md) for the multi-instance, mixed-delivery, cross-engine lifecycle and event-boundary tests. The cross-browser workflow runs them on Chromium, Firefox and WebKit. Actual CI logs establish the pass status of each commit.

## Runtime hardening

See [runtime hardening](RUNTIME-HARDENING.md) for the targeted literal-data, native keyboard and repeated-effects tests.

## Showcase

See [showcase experience](SHOWCASE.md) for the quickstart, shareable filters and detail navigation acceptance tests.

## Documentation visuals and registry installation

The README links three checked-in original SVG visuals: a hero, status badge strip and illustrated interaction studies. They are intentionally diagrams, not fabricated browser screenshots. The gallery suite captures actual screenshots on the runner as browser evidence. The [registry installation guide](REGISTRY.md) describes the pinned shadcn CLI test. Run python3 tools/check-registry-install.py in the Playwright environment. The local distribution workflow runs it against all 60 registry items; the Pages workflow compares each deployed payload with the exact source commit using tools/check-live-registry.py. See the actual CI outcomes for acceptance.

## Current engineering audit baseline

Audit snapshot: December 13, 2026, commit [2d91e15](https://github.com/brajesh31-dev/CelRift-UI/commit/2d91e15c00559649a86e8425b7d17575c271d43b). The automated inventory covers 400 tracked files and all 60 component-specific source bodies (generated engine and choreography copies are excluded from component-specific counts). The audit checks registration identity, implementation size, delayed-work sites, global listeners, markup writes and component-level disconnect overrides. Counts are review signals, not security or leak diagnoses.

| Verification area | Evidence |
| --- | --- |
| Inventory, source syntax, formats, assets, links, lint, deterministic engine, public declarations, documentation, legal notice delivery and defensive checks | [Engine verification](https://github.com/brajesh31-dev/CelRift-UI/actions/runs/49134121213) passed: 400 files, 838 local links, 60 registry items and 61 demos. |
| Real browser API, routes, responsiveness and multi-instance lifecycle | [Chromium, Firefox and WebKit matrix](https://github.com/brajesh31-dev/CelRift-UI/actions/runs/49134121245) passed: 240 lifecycle cases per engine, 720 total, plus boundary and event checks. |
| Local package manager consumers | [npm, pnpm, Yarn and Bun](https://github.com/brajesh31-dev/CelRift-UI/actions/runs/49134121241) passed. |
| Local framework consumers | [Framework builds](https://github.com/brajesh31-dev/CelRift-UI/actions/runs/49134121360) passed. |
| Static security analysis | [CodeQL](https://github.com/brajesh31-dev/CelRift-UI/actions/runs/49134121256) passed within its configured scope. |
| Hosted development showcase and exact registry payloads | [Pages deployment and live Chromium verification](https://github.com/brajesh31-dev/CelRift-UI/actions/runs/49134121281) passed. |
| Reproducible distribution | [Local distribution verification](https://github.com/brajesh31-dev/CelRift-UI/actions/runs/49133895240) identified one unexpected archive path: docs/README.md; no missing or byte-mismatched files. The [latest baseline distribution workflow](https://github.com/brajesh31-dev/CelRift-UI/actions/runs/49134121227) remains unsuccessful. |

Earlier checks on the same component/runtime sources also passed: [component interactions](https://github.com/brajesh31-dev/CelRift-UI/actions/runs/49133072381), [gallery, responsive and accessibility checks](https://github.com/brajesh31-dev/CelRift-UI/actions/runs/49132827760) and [performance and repeated-effect stress](https://github.com/brajesh31-dev/CelRift-UI/actions/runs/49132827814). The performance run observed a 1,373,261-byte shared-script payload across seven requests (86.46% fewer raw bytes than the current standalone script inventory); the gzip comparison was an offline estimate, not CDN measurement. The stress test reported zero residual active effects, pending timers or frame callbacks after simulated draining. These are commit-specific lab results, not production timing or physical-device certification.

### Findings to resolve or verify

| Finding | Disposition and acceptance |
| --- | --- |
| Package archive inventory | Confirmed high-priority defect. Reconcile the explicit package file inventory with docs/README.md and verify the tarball, consumer documentation paths, two independent builds and checksums. Do not relax exact byte checks. |
| Registry installer | Blocked by the archive gate. Run all 60 actual shadcn installations after packaging passes; live registry payload validation does not substitute for consumer installation. |
| Delayed button work | The button schedules callbacks that do not consistently guard disconnection, including nested effects. The base class removes frame callbacks and back layers but does not cancel component-owned timers. Reproduce with the targeted deterministic lifecycle observations in [the contract regression suite](../tools/test-contract-regressions.py); fix and add strict regression assertions for stale work on detach and reconnect. |
| Idle scheduler | Base registers a frame callback for every connected component, including passive controls. Measure idle scheduling and preserve animation, input and lifecycle semantics before optimizing. No field CPU or battery claim is made. |
| Input safety | The six component-specific markup-write sites use constant markup or escaped text in the inspected paths; the command component has paired global listener installation and removal. Keep adversarial data, listener isolation and event contract tests; this inspection is not an exhaustive security clearance. |
| Expanded controls | Some navigation controls contain fixed demo choices and some native inputs do not establish host form association. Compare the public API documentation with consumer requirements before introducing configurable choices or form behavior; preserve backwards compatibility. |
| Browser tooling availability | An earlier Pages run failed to fetch a Microsoft Ubuntu package index with HTTP 403; the latest completed Pages workflow passed. Treat that as an infrastructure risk rather than a demonstrated component defect. |
| Coverage limits | Physical mobile hardware, real Safari, assistive technology, untested interactions, memory retention under prolonged real use and every possible input combination remain outside the established automated evidence. Do not claim independent accessibility or security certification. |

The repository-wide audit and recorded baseline establish findings for defect resolution. The additional lifecycle observation probe is committed at [ef087a4](https://github.com/brajesh31-dev/CelRift-UI/commit/ef087a4b8a7cf09cedbeae741d2c34c0f26b4630); its new CI results must be read before reporting runtime reproduction. Audit completion is distinct from defect resolution or release readiness. Keep the public-package publication guard in place.
