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
