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
