# Engineering and release roadmap

This roadmap supersedes the previous lettered milestones. All work begins with a new assessment of the current repository, including all 60 components, 61 demos and CelRiftFX. Existing functionality and legal notices are preserved. A milestone is closed only when its relevant acceptance gates pass on an identified commit.

## Development and release preparation

| Milestone | Scope and exit criteria |
| --- | --- |
| 01 | Repository hygiene: inventory tracked files, identify unused or duplicate material, preserve necessary generated assets and tests, repair references and verify repository structure. |
| 02 | Full code audit: inspect source, engine, all component implementations, declarations, demos, styles, assets, tools, configuration, workflows and dependencies; record reproducible findings. |
| 03 | Defect resolution: fix confirmed findings in severity order, including the current npm archive/source mismatch; add regression coverage and rerun failing checks. |
| 04 | Architecture and build quality: improve maintainability, deterministic generation, exports, manifest, registry, distribution and dependency controls. |
| 05 | Motion engine and all components: preserve classic choreography, check interactions, lifecycle, responsiveness, form behavior, fallback, accessibility and performance for each component. |
| 06 | Showcase and developer experience: improve navigation, discovery, previews, installation examples, copyable snippets, mobile layouts and live route checks. |
| 07 | Documentation: enhance root README, all component guides, engine/API references, integrations, troubleshooting, community policies, AI context and examples; validate links, counts and code samples. |
| 08 | Automation and repository quality: strengthen CI, security, workflow permissions, dependency pinning, metadata, caching, release gates and artifact reporting without weakening checks. |
| 09 | Comprehensive verification: static tests, security, Chromium/Firefox/WebKit, keyboard and reduced motion, framework consumers, package managers, all registry installs, reproducibility and live preview. Record any untested physical-device or assistive-technology coverage. |
| 10 | Stable release preparation: choose version, review licenses and notices, create exact candidate artifacts, checksum manifest, changelog, migration notes and release notes. Verify publishing identity and channel permissions. Keep publication guarded until authorized. |

## Sequential distribution

Each channel is independently verified before advancing to the next. The existing GitHub Pages deployment remains a development preview until stable promotion. Do not advertise unverified package URLs.

| Milestone | Channel and gate |
| --- | --- |
| 11 | npm: publish the authorized candidate, install the exact public version and test its exports, declarations and browser usage. |
| 12 | GitHub Packages: configure the authorized scoped package and registry, verify access and installation; retain unscoped npm compatibility. |
| 13 | jsDelivr: verify exact versioned URLs and script/module delivery. |
| 14 | UNPKG: verify versioned paths and runtime usage. |
| 15 | esm.sh: verify browser module imports and supported export paths. |
| 16 | shadcn registry: verify all 60 published JSON payloads and actual installer consumption. |
| 17 | GitHub Release: publish the reviewed tag, release notes, checksummed archives and other supported artifacts. |
| 18 | Stable GitHub Pages: promote the verified showcase and update install guides, metadata and indexing settings. |
| 19 | Final cross-channel acceptance: repeat clean consumer tests and verify version consistency, links, notices, checksums and documentation. |
| 20 | Maintenance: issue triage, regression monitoring, dependency updates and follow-up release policy. |

A package-manager installation of an npm version is not a separate registry publication. CDN distribution generally follows npm publication and requires real URL verification. Any unavailable channel remains explicitly pending; do not substitute a success claim for a failed check.

See the [verification guide](VERIFICATION.md), [testing guide](TESTING.md), [distribution guide](DISTRIBUTION.md), [release process](RELEASE-PROCESS.md) and [release requirements](RELEASE-BLOCKERS.md).
