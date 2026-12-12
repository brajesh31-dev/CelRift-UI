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

## Automated repository audit (Phase A)

In a Git checkout run `node tools/audit-repository.mjs`. For the broader parser and asset gate, create an isolated Python environment and install the pinned parser versions listed in the [engine workflow](../.github/workflows/engine-check.yml), then run `python tools/audit-formats.py` using that environment. It classifies every tracked file, checks supported formats, links and inline code, and fails on HTML recovery diagnostics. The same workflow runs the TypeScript fixture and existing engine, structure, notice and documentation checks. See the [Phase A audit](audits/REPOSITORY-AUDIT.md) for acceptance criteria and evidence. No manual review is required for Phase A closure.

## Phase D animation engine gate

Run npm test for the deterministic engine regression suite, including adaptive quality hysteresis, fixed modes, reduced motion, canvas backing limits, presets, finite springs, callback errors, reentrant advancement and cache budgets. The cross-browser workflow additionally tests actual high-DPI rendering dimensions in normal-motion contexts. The performance workflow measures the shared-engine payload and gallery loading. No physical-device FPS or memory certification is implied.

## Phase J comprehensive regression matrix

See [comprehensive regression testing](TESTING.md) for the multi-instance, mixed-delivery, cross-engine lifecycle and event-boundary tests. The cross-browser workflow runs them on Chromium, Firefox and WebKit. Actual CI logs establish the pass status of each commit.

## Phase K runtime hardening

See [runtime hardening](RUNTIME-HARDENING.md) for the targeted literal-data, native keyboard and repeated-effects tests.

## Phase L showcase

See [showcase experience](SHOWCASE.md) for the quickstart, shareable filters and detail navigation acceptance tests.

## Phase M documentation visuals and Phase O registry installation

The README links three checked-in original SVG visuals: a hero, status badge strip and illustrated interaction studies. They are intentionally diagrams, not fabricated browser screenshots. The gallery suite captures actual screenshots on the runner as browser evidence. The [registry installation guide](REGISTRY.md) describes the pinned shadcn CLI test. Run python3 tools/check-registry-install.py in the Playwright environment. The local distribution workflow runs it against all 60 registry items; the Pages workflow compares each deployed payload with the exact source commit using tools/check-live-registry.py. See the actual CI outcomes for acceptance.
