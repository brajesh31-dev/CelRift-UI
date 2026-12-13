# Engineering and release roadmap

Rebaseline: December 14, 2026. This plan covers all 60 components, 61 demos, CelRiftFX, the complete tracked source tree and every distribution channel. It is a new acceptance cycle, not a claim that existing work is defective or that any planned phase has already passed. Preserve working behavior, classic choreography, public contracts, legal notices and the private checkout publication guard.

## Reference development and release history

The project progressed from 30 native Web Components to 60, consolidated the engine and generated sources, added typed APIs and browser/framework fixtures, hardened lifecycle and rendering, rebuilt the gallery and registry, added reproducible archives, and then shipped stable releases. The December 13 maintenance release updated tooling and publication automation.

| Baseline | Recorded evidence |
| --- | --- |
| v0.1.0 | Initial 30 components, shared engine, standalone delivery and technical guides. |
| v1.0.0 | 60 components, 61 demos, classic choreography, typed contracts, framework and registry verification; GitHub Release and documented GitHub Packages publication. |
| v1.0.1 | Maintenance and security release; 10 successful push workflows at commit 72731b2f259125080b7c53ddb3356b017bf9831f. |
| npm | Repository release record says first public npm publication is pending; recheck registry and authorized publishing identity. |
| Pages | Existing development showcase and hosted registry; live exact-version checks are required before stable promotion. |

See the [changelog](../CHANGELOG.md), [verification record](VERIFICATION.md) and [release process](RELEASE-PROCESS.md) for original evidence and limitations.

## Phase execution and acceptance

Work in dependency order. A phase is complete only when every applicable gate passes at the identified commit, or a genuinely inapplicable item has a documented rationale. Record commands, environment, results, CI links and any unresolved defects. Do not call a skipped, pending or failed check a pass. Keep reusable documentation consolidated instead of creating a separate temporary report for every phase.

| Phase | Required work | Exit gate |
| --- | --- | --- |
| A — Repository foundation | Inventory tracked source, binary assets, generated files, scripts, directories, manifests and workflows; identify duplicates and unused material; preserve necessary assets and tests. | Clean structure, no unresolved references, inventory and cleanup rationale recorded. |
| B — Full code audit | Inspect engine, every component, gallery, styles, declarations, build scripts, test fixtures, assets, workflows and dependency boundaries; classify findings by severity. | Reproducible findings, affected paths and acceptance tests recorded. |
| C — Defect resolution | Fix confirmed functional, build and correctness defects in severity order; add regression tests; avoid unrelated rewrites. | All identified blocking defects resolved and their regression checks pass. |
| D — Engine quality | Review springs, animation scheduler, frame ownership, canvas limits, motion presets, deterministic timing, cache and fallbacks. | Engine tests, resource diagnostics and build parity pass. |
| E — Components | Exercise every public component, properties, methods, events, form reset/disabled behavior and invalid inputs; evaluate additional components only if they fit the library. | All 60 current controls and any approved additions pass contract and interaction tests. |
| F — Classic choreography | Preserve characteristic poses, easing, anticipation, impact, follow-through, idle states, original artwork and motion profiles; compare before/after captures. | Classic motion regressions and reduced-motion tests pass; no unexplained style drift. |
| G — Accessibility | Keyboard, focus, semantics, names, contrast, disabled states, announcements, modal focus management and reduced motion. | Automated accessibility checks pass; assistive-technology or manual-device gaps explicitly recorded. |
| H — Responsive and browser quality | Test Chromium, Firefox and WebKit; narrow and wide viewports, pointer/touch paths, high DPI and unsupported canvas fallbacks. | Browser matrix and responsive tests pass; unsupported environments documented. |
| I — Performance | Measure payload size, startup, rendering, idle subscriptions, repeated effects, detach/reconnect, memory indicators and cache budgets. | No unexplained budget regression, stale listeners, timers or frame subscriptions; hardware limits recorded. |
| J — Security and dependencies | Enable and monitor Dependabot version updates, verify alert and security-update settings, inspect advisories, review pinned Actions and tool manifests, permissions, secret handling, unsafe DOM writes and supply chain. | CodeQL and applicable dependency audits pass; no unresolved actionable critical/high vulnerabilities; lower risks explicitly tracked. |
| K — Types and contracts | Keep declarations, public exports, event types, API JSON and Custom Elements Manifest aligned; run strict TypeScript consumers. | Source/registry/type parity and typed consumer tests pass. |
| L — Build and packaging | Regenerate canonical artifacts; verify npm allowlist, standalone scripts, browser archive, 60 component archives, checksums and deterministic output; preserve MIT and notices. | Reproducible clean build and archive/source parity; clean tarball installs. |
| M — Framework integration | Test vanilla/Vite, React, Vue, Svelte, Angular and Lit; test SSR boundaries and npm, pnpm, Yarn and Bun. | Supported consumer fixtures build and run from installed artifacts. |
| N — Showcase and Pages | Improve gallery navigation, discovery, share links, previews, quickstarts, responsiveness, metadata and routing. | Gallery and live Pages route/asset tests pass on the exact deployed commit. |
| O — Documentation | Maintain premium README, component guides, engine/API docs, installation, migration, examples, AI context, security and community policies; verify counts and links. | README/docs validators pass and examples match supported APIs. |
| P — Registry | Regenerate hosted shadcn registry, verify all payloads and notices, exercise actual pinned installer in clean consumers. | Every registry item installs and matches deployed source. |
| Q — CI/CD | Keep workflows least privilege, pinned and reproducible; verify push/PR gates, caches, artifact summaries, failure handling, dependency-update compatibility and release workflows. | All required workflows pass for one exact commit; no publish job runs from an ordinary development task. |
| R — Full regression | Run repository, format, lint, engine, types, browser, framework, accessibility, performance, package and registry matrices, including security. | All required checks pass; record scope limitations and exact CI evidence. |
| S — Release candidate | Select semantic version; sync package, changelog, citation, docs and candidate metadata; review license and notices; verify authorized publishing identity; build candidate checksums and rollback plan. | Candidate verified, publishing permissions and distribution rights reviewed, explicit release authorization obtained. |
| T — Distribution | Execute each distribution channel below independently, with verified artifacts and published version. | Each channel is verified or explicitly pending with its actual blocker; never claim untested publication. |
| U — Post-release | Verify fresh installs, remote integrity, docs, links, registry payloads, Pages and version consistency. | Exact-version evidence recorded for every advertised channel. |
| V — Maintenance | Triage issues, monitor advisories, evaluate Dependabot PRs, prevent regressions, maintain changelog and follow semver. | Recurring maintenance procedure and tested follow-up release process documented. |

## Dependabot and vulnerability handling

- Track GitHub Actions at the root, npm manifests at the root and tools/dependencies, and pip manifests at tools/audit-dependencies and tools/browser-dependencies.
- Use daily version checks and bounded PR counts. Keep related framework packages grouped and allow major changes to be evaluated separately where practical.
- Verify dependency graph, Dependabot alerts and security updates in repository settings; a YAML file does not prove that these settings are active. Check the bot update logs and open PRs.
- Preserve exact pins and run all relevant CI before merging. Never auto-merge untested updates or disable tests to make an update green.
- Audit actual resolved transitive trees as well as direct manifests. Evaluate lockfiles and reproducible CI tooling installs; keep tooling dependencies outside the runtime package.
- Investigate each actionable alert, apply compatible fixes or record mitigations and remaining risk. Recheck CodeQL and dependency alerts on the final commit.

## Sequential distribution plan

| Step | Channel | Required evidence |
| --- | --- | --- |
| T1 | GitHub Release | Authorized stable tag, matching version, release notes, browser ZIP, full component archive and SHA-256 checksums. |
| T2 | GitHub Packages | Authorized scoped package, clean install, export checks and exact remote integrity. |
| T3 | npmjs.com | Verify name and authorized identity; complete first publish if needed, then configure trusted publishing for future stable releases. Test the exact version, declarations, exports and integrity. |
| T4 | jsDelivr | Verify exact versioned npm URLs, actual module/script loading and content parity. |
| T5 | UNPKG | Verify exact versioned paths and browser usage. |
| T6 | esm.sh | Verify versioned browser imports and applicable subpaths. |
| T7 | shadcn registry | Verify every deployed JSON payload and real installer consumption. |
| T8 | GitHub Pages | Verify stable showcase, routes, installation links and deployment provenance; update indexing only after authorization. |
| T9 | Final distribution review | Install exact versions with supported package managers, compare checksums and verify documentation and notices. |

The GitHub Release is the trigger for the existing stable npm workflow; do not publish a new release merely to test automation. CDN publication is derived from a registry or Git source, not a separate package upload. Package-manager support is not a separate registry publication. Keep the checkout private guard; only explicitly authorized release-specific staging may remove it. Never include credentials in Git.

## Starting status

The prior v1.0.1 release is a historical baseline. Phase A is accepted within its defined repository-foundation scope on the exact audited commit below. Phases B through V require fresh acceptance evidence. No new version, tag, package, or stable Pages promotion is authorized by this roadmap.

### Phase A — repository foundation acceptance

Status: complete on audited commit [5a7ce9e](https://github.com/brajesh31-dev/CelRift-UI/commit/5a7ce9edd305b68655310cfd8fe688fb1f6e1de3). The [engine verification run](https://github.com/brajesh31-dev/CelRift-UI/actions/runs/49171600971) passed every job step, including the tracked inventory, format audit, generated build, package structure and documentation gates.

| Foundation check | Result |
| --- | --- |
| Git tree and tracked inventory | 409 blobs, 16,074,856 bytes, all regular 100644 files, no truncated tree. |
| File classification and syntax | All 409 files classified; source audit reported no errors; format decoding and inline script parsing passed. |
| Portability and repository hygiene | Portable paths, index integrity and exclusion of tracked local build/dependency outputs passed. |
| References | 933 local links passed the format audit; the narrower structure check passed 485 references. |
| Duplicate content | One exact nonempty duplicate group: core.js and skills/celrift-ui/core.js. Keep both; the standalone skill requires its synchronized copy, enforced by the build and structure check. |
| Unused tool and asset candidates | No files in the tool/asset reference inventory lacked literal references. This is not proof of semantic usage; no safe deletion candidate was established. |
| Component and package structure | 60 component directories, 61 gallery demos, 62 exports, registry paths, declarations, package allowlist and generated build checks passed. |
| Configuration and documentation | 12 workflow files, private package guard, README, 15 indexed technical guides, API inventory and notice delivery checks passed. |

Cleanup decision: retain the canonical engine, generated standalone and gallery sources, skill resources, source artwork, test fixtures and engineering guides. No file deletion or runtime source modification is justified by the current foundation evidence. The repository has no identified foundation failure requiring a code fix. Keep dependency vulnerability remediation under Phase J and deeper semantic inspection under Phase B.

The acceptance record itself is a documentation-only follow-up to the audited commit; subsequent CI must be checked separately. No assertion of exhaustive runtime correctness, independent rights verification, or release readiness follows from Phase A.

See [testing](TESTING.md), [distribution](DISTRIBUTION.md), [local artifacts](LOCAL-ARTIFACTS.md), [verification](VERIFICATION.md) and [release requirements](RELEASE-BLOCKERS.md).
