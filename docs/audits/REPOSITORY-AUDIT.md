# Repository audit — Phase A

Audit date: 2026-12-12. Baseline commit: `a7dea47eaf3f2e3e3820b3104e0ceb813b84fbb2`.

## Scope and evidence

The baseline recursive Git tree contains 201 tracked files, 45 directories and 9,901,034 bytes. Inventory: 37 JavaScript files, 12 MJS files, 17 Python files, 2 shell scripts, 34 HTML pages, 2 CSS files, 5 JSON documents, 61 Markdown documents, 7 YAML workflows, 19 WebP/GIF assets, 1 SVG and 1 TXT file, plus three other root files. All 30 standalone component scripts received initial static pattern inspection; the core, build, package, API contract, release notices, workflows and selected consumer checks were inspected in more detail. A full manual semantic review of every line and asset remains open.

- [Baseline browser matrix](https://github.com/brajesh31-dev/CelRift-UI/actions/runs/49004501042): Chromium 141.0.7390.37, Firefox 142.0.1 and WebKit 26.0 passed the local API and route suite.
- [Baseline distribution review](https://github.com/brajesh31-dev/CelRift-UI/actions/runs/49004501010): 161 staged files, 67 packaged files, 32 export resolutions and offline consumer checks passed; tarball 1,828,365 bytes.
- Earlier component, engine, gallery and hold workflows passed on a prior commit; do not treat them as final-release evidence. Baseline performance results are not established.

## Engineering findings and disposition

| Area | Evidence / action |
| --- | --- |
| Architecture | Preserve 30 custom elements and the CelRiftFX engine; gallery has 31 demos. |
| Public naming | The intended public API is exclusively CelRift-UI, CelRiftFX, celrift-prefixed elements and events. Remove obsolete runtime compatibility names in the branding phase, including the engine global, element aliases and the progress completion event. Rebuild all generated copies and revise tests, examples, machine-readable contracts and documentation in a coordinated change. |
| Rights and notices | Preserve required copyright and license notices. The existing rights declaration is author-reported, not independently verified. |
| Package size | Standalone files total 5,182,436 bytes; core and gallery bundles total 1,070,230 bytes. Preserve standalone convenience while adding an optimized shared-engine module distribution. |
| Generated files | Canonical engine, embedded engine blocks, skill copy and three gallery bundles must stay synchronized. Run the build check after any source change. |
| API | 32 existing package export paths. Add declaration files and test actual bundler/framework consumers; server execution is not currently supported. |
| Lifecycle | Base disconnect releases frame callbacks and back layers; review reconnect behavior, component-specific timers, listeners and gesture cancellation. |
| DOM safety | Dynamic markup exists in core and selected components; some user-facing strings are escaped. Audit data flow and add adversarial input regressions before making security claims. |
| Browser | Cross-engine smoke coverage exists; expand full interaction coverage, real devices and assistive technology. |
| Release | Package private flag, indexing restrictions and publication-hold workflow remain in force; no public release is authorized by this audit. |
| Automation | Add PR coverage, fixed tool versions, release-mode checks and gated publishing later. |

## Reproducible inventory

Run these commands from a Git checkout with Node.js, Python 3 and Bash available:

~~~sh
node tools/audit-repository.mjs
npm test
node tools/check-docs.mjs
node tools/check-readme.mjs
python3 tools/check-defensive.py
~~~

The new audit enumerates tracked paths, verifies regular-file modes, reads each file, hashes files for duplicate detection, validates UTF-8 text and parses JavaScript/MJS, JSON, Python and Bash syntax. Markup and dynamic execution sink counts are informational, not proof of vulnerabilities. It does not execute component code or contact registries. Engine CI runs this audit before its existing tests. Record the exact commit and run outcome before claiming the new audit passed.

## Next phase gates

1. Review the inventory/syntax audit run; resolve errors.
2. Coordinate the naming cleanup and validate that canonical and generated runtime files agree. Preserve required legal notices and do not rewrite history.
3. Complete semantic, security, accessibility and visual reviews as subsequent engineering phases. Re-run the full test matrix on the final candidate before publication.

No npm publication, Pages deployment or GitHub release is part of Phase A.

## Verified baseline results and subsequent preview deployment

Commit `b7e6630` passed [engine CI](https://github.com/brajesh31-dev/CelRift-UI/actions/runs/49005521662): 203 tracked files, 74 syntax checks, zero errors. [Local package](https://github.com/brajesh31-dev/CelRift-UI/actions/runs/49005521694) and [cross-browser checks](https://github.com/brajesh31-dev/CelRift-UI/actions/runs/49005521676) also passed. The duplicate full engine copy is intentional. The later authorized Pages preview deployment passed [run 49006807744](https://github.com/brajesh31-dev/CelRift-UI/actions/runs/49006807744). Manual semantic review and release-specific checks remain open.
