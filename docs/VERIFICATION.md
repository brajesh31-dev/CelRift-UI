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

### Defect resolution and engineering acceptance

| Finding | Disposition and acceptance |
| --- | --- |
| Package archive inventory | Resolved at [ed2b26a](https://github.com/brajesh31-dev/CelRift-UI/commit/ed2b26adde7a9160566c93ca473fc75a465bc050): the documentation index is explicitly allowlisted. [Distribution verification](https://github.com/brajesh31-dev/CelRift-UI/actions/runs/49135065055) passed the two-build byte comparison and local consumer checks. |
| Registry installer | Unblocked and verified in the same distribution run: all 60 CLI-installed elements registered in Chromium under both motion settings. No public package publication. |
| Delayed button work | Fixed and verified by [cross-browser regression](https://github.com/brajesh31-dev/CelRift-UI/actions/runs/49135704703): zero pending timers after detach or reconnect, no new delayed effects, neutral transform and zero callback errors. [Component interaction verification](https://github.com/brajesh31-dev/CelRift-UI/actions/runs/49135704680) also passed the stale-submit regression. Already active front-layer effects may drain naturally. |
| Idle scheduler | The 30 expanded controls subscribe only during active classic choreography. The [three-engine regression](https://github.com/brajesh31-dev/CelRift-UI/actions/runs/49136200113) reports zero idle callbacks, one when the badge animates, and zero after settling. The original 30 retain their existing frame model; deeper spring scheduling changes belong to architecture and motion work. No field CPU or battery claim is made. |
| Input safety | Retain literal-data and listener-isolation tests. Configurable navigation labels now use textContent and the contract suite exercises invalid JSON, duplicate choices, instance isolation and literal marker text. The latest navigation regression result must be checked against its exact commit. Static review is not exhaustive security clearance. |
| Expanded controls | Date, color, combobox and textarea now support native form association, reset, disabled fieldsets and external form ownership; [form tests passed on three engines and both motion settings](https://github.com/brajesh31-dev/CelRift-UI/actions/runs/49136436321). Navigation menu, dock and bottom navigation accept configurable items with defaults preserved; API contracts, manifest, TypeScript and guides are synchronized. Check the latest navigation CI before reporting acceptance. |
| Browser tooling availability | Seven workflows now use the pinned [browser test installer](../tools/install-browser-tests.sh) with bounded retries and a final hard failure. The earlier HTTP 403 was a runner package-mirror failure; retries mitigate transient outages, not permanent provider unavailability. Signature checks remain enabled. |
| Coverage limits | Physical mobile hardware, real Safari, assistive technology, untested interactions, memory retention under prolonged real use and every possible input combination remain outside the established automated evidence. Do not claim independent accessibility or security certification. |

The repository-wide audit and recorded baseline establish findings for defect resolution. The targeted lifecycle and form regressions have reproduced and verified their corrections. The navigation bundle was regenerated from authoritative standalone sources at [3cfe8d0](https://github.com/brajesh31-dev/CelRift-UI/commit/3cfe8d0ec7acd5839c823e461081acd690e9ea22); review its [final cross-browser run](https://github.com/brajesh31-dev/CelRift-UI/actions/runs/49136681709) and other workflow outcomes before declaring final acceptance. Audit completion is distinct from defect resolution or release readiness. Keep the public-package publication guard in place.

## Phase 05 and 06 acceptance baseline

On December 13, 2026, commit [a0b930f](https://github.com/brajesh31-dev/CelRift-UI/commit/a0b930f2d8b694693a1edf9dcc262281a5677b78) completed all ten configured workflows successfully. The earlier archive and browser failures above are historical findings, not outstanding failures on this baseline.

| Workflow | Result |
| --- | --- |
| [Engine and source verification](https://github.com/brajesh31-dev/CelRift-UI/actions/runs/49140499811) | Passed |
| [Component interactions](https://github.com/brajesh31-dev/CelRift-UI/actions/runs/49140499798) | Passed |
| [Chromium, Firefox and WebKit](https://github.com/brajesh31-dev/CelRift-UI/actions/runs/49140499781) | Passed |
| [Gallery and responsive verification](https://github.com/brajesh31-dev/CelRift-UI/actions/runs/49140499889) | Passed |
| [Performance and stress](https://github.com/brajesh31-dev/CelRift-UI/actions/runs/49140499792) | Passed |
| [Local staging and package consumers](https://github.com/brajesh31-dev/CelRift-UI/actions/runs/49140499777) | Passed |
| [Package managers](https://github.com/brajesh31-dev/CelRift-UI/actions/runs/49140500222) | Passed |
| [Framework consumers](https://github.com/brajesh31-dev/CelRift-UI/actions/runs/49140499768) | Passed |
| [CodeQL](https://github.com/brajesh31-dev/CelRift-UI/actions/runs/49140499816) | Passed |
| [Live Pages and registry payloads](https://github.com/brajesh31-dev/CelRift-UI/actions/runs/49140499954) | Passed |

This closes roadmap milestones 05 and 06 within their configured automated scope. Physical-device, actual Safari and assistive-technology certification remain outside that scope. The private guard and development-preview status remain in effect.

## Documentation acceptance checks

The component documentation inventory covers all 60 registered guides. The documentation checker verifies each title and tag, detects obsolete catalog and registry verification claims, and compares all 60 typed event rows with the machine-readable contract. The format audit validates local links and inline syntax. These checks do not establish that every possible integration pattern works; consult the corresponding browser and framework fixtures.

## Phase 07 acceptance and follow-up

Commit [25f52e6](https://github.com/brajesh31-dev/CelRift-UI/commit/25f52e6fc47e1477c32d50ca24c39f540af3bb88) passed the [engine and documentation gate](https://github.com/brajesh31-dev/CelRift-UI/actions/runs/49142977607), including README, component guide, typed event contract and local link checks. Nine of ten workflows passed. The [Pages workflow](https://github.com/brajesh31-dev/CelRift-UI/actions/runs/49142977629) deployed the preview and verified all registry payloads, but its live Chromium route verification timed out after the tag-input embed check. The local three-engine matrix passed. Root cause of the hosted timeout is not established; subsequent verification must pass without suppressing the failure.

## Phase 08 and 09 comprehensive acceptance

On December 13, 2026, commit [a873219](https://github.com/brajesh31-dev/CelRift-UI/commit/a873219c2485d2bddd450715123b4e427267394e) passed all ten configured workflows and all eighteen jobs. This record is based on workflow job outcomes and inspected logs, not a claim about subsequent commits.

| Verification | Evidence and scope |
| --- | --- |
| [Source, generated files, API and documentation](https://github.com/brajesh31-dev/CelRift-UI/actions/runs/49143748287) | Passed: 401 tracked regular files, 60 component guides, 69 scripts and 60 registry notices. |
| [Component interactions](https://github.com/brajesh31-dev/CelRift-UI/actions/runs/49143748244) | Passed: Eleven isolated Chromium regression suites. |
| [Cross-browser API, routes and lifecycle](https://github.com/brajesh31-dev/CelRift-UI/actions/runs/49143748266) | Passed: 240 lifecycle cases per engine, 720 total; normal and reduced motion. |
| [Gallery, responsive and accessibility checks](https://github.com/brajesh31-dev/CelRift-UI/actions/runs/49143748256) | Passed: Gallery, responsive geometry, keyboard and literal-data checks. |
| [Performance and effects stress](https://github.com/brajesh31-dev/CelRift-UI/actions/runs/49143748285) | Passed: Seven shared script requests; zero residual active effects, timers, callbacks and callback errors after draining. |
| [Local distribution and registry installation](https://github.com/brajesh31-dev/CelRift-UI/actions/runs/49143748227) | Passed: 62 byte-identical archives, manifest and SHA256SUMS; all 60 local CLI-installed elements. |
| [Package manager consumers](https://github.com/brajesh31-dev/CelRift-UI/actions/runs/49143748228) | Passed: npm, pnpm, Yarn and Bun. |
| [Framework consumers](https://github.com/brajesh31-dev/CelRift-UI/actions/runs/49143748686) | Passed: Vanilla/Vite, React, Vue, Svelte, Angular and Lit. |
| [CodeQL](https://github.com/brajesh31-dev/CelRift-UI/actions/runs/49143748246) | Passed: JavaScript/TypeScript and Python analysis completed. |
| [Live Pages and hosted registry](https://github.com/brajesh31-dev/CelRift-UI/actions/runs/49143748265) | Passed: Exact deployed commit; all 60 payloads; detail and embed routes in Chromium. |

The prior hosted browser timeout did not recur in the successful live run. Its original root cause remains unconfirmed. The local archive reproducibility evidence is not a stable release candidate or an assertion of public package availability.

### Remaining coverage and release boundaries

Physical iOS and Android hardware, actual Safari, screen-reader and assistive-technology conformance, production load, prolonged real-device memory and battery behavior, and exhaustive security and interaction coverage remain unverified. CodeQL job success is not proof of zero vulnerabilities. The source and artwork declaration remains self-reported. Phase 09 is accepted within the documented automated scope on the commit above. Stable version selection, candidate checksums, publication identity, channel permissions and release authorization belong to Phase 10. Keep the private package guard, notices and development-preview indexing settings intact. Revalidate any subsequent candidate commit before publication.

## Phase 09 follow-up and Phase 10 candidate gate

The documentation-only follow-up commit [17c3cd9](https://github.com/brajesh31-dev/CelRift-UI/commit/17c3cd9524a441f8f8e3bc58599ed62ce31733e2) passed [source and documentation checks](https://github.com/brajesh31-dev/CelRift-UI/actions/runs/49145605144), [local distribution checks](https://github.com/brajesh31-dev/CelRift-UI/actions/runs/49145605187), [the cross-browser matrix](https://github.com/brajesh31-dev/CelRift-UI/actions/runs/49145605226), [live Pages verification](https://github.com/brajesh31-dev/CelRift-UI/actions/runs/49145604990) and the other six configured workflows. Phase 10 selects the unpublished stable target 1.0.0. Its own exact-commit CI and candidate checksum record are required before acceptance. Publication identity, name availability, authorization and provenance requirements remain separate from the automated test gate.

## Phase 10 technical candidate baseline

Commit [c07f8d8](https://github.com/brajesh31-dev/CelRift-UI/commit/c07f8d834b68322ceee3ffbfa81240233f6cc3e9) passed all ten configured workflows. The [distribution job](https://github.com/brajesh31-dev/CelRift-UI/actions/runs/49149132924/job/151191714173) built 62 byte-identical archives twice and rejected both corrupted archive bytes and invalid member metadata. Its private 1.0.0 npm tarball SHA-256 is d0c6b6c4d61fd764b56db0050f74c31a0f55b9cb126a09ef0b6ac70cbf9053e7; the browser ZIP SHA-256 is 11cb78579911b1414a1a69c09f01590bc9d5fce2efbc88ecfeb08abaa84a9899. The manifest SHA-256 is 55db71816bb916e3c8d287ef772b08c32ee5ee24b8b23e493807d108bbf76ac1. These hashes apply to that private candidate only, not subsequent source commits or public distributions. Registry-name preflight, publishing identity, package write permissions and provenance remain separate gates.
