# Branding, source quality and CelRiftFX improvements

## Phase B — public identity

The public component namespace is celrift-, the engine global is CelRiftFX, and the progress completion event is celrift:done. The 30 registered elements, canonical engine, embedded engines, gallery bundles, types and API contract are synchronized. Browser tests check that obsolete registrations and the obsolete engine global are absent. The automated repository audit checks runtime source for obsolete namespaces. The existing MIT license, notice and author declaration remain unchanged. These checks verify naming consistency and notice delivery, not independent source ownership.

## Phase C — engineering quality

The repository includes EditorConfig settings and a pinned ESLint correctness gate covering duplicate keys/cases, debugger statements, unreachable code, unsafe finally blocks and invalid regular expressions. It does not impose a wholesale formatting rewrite. The existing automated inventory, syntax, build, structure, notice, asset and documentation checks remain enabled. There are no new runtime dependencies.

## Phase D — animation engine

- Animation-clock scheduling returns an idempotent cancellation function. Cancelled callbacks are removed from the pending queue; cancellation during the same due batch prevents execution.
- Lettering rendering gracefully skips decorative work when a required 2D canvas context is missing. The lettering development page shows text if painting is unavailable.
- The read-only diagnostics method returns a frozen snapshot of clock state, pending timers, frame callbacks, layers, live effects and cached lettering.
- New deterministic engine regressions exercise cancellation, diagnostics, missing canvas and cache invalidation. The TypeScript consumer verifies the new API.

The canonical engine and 30 embedded copies must pass byte-consistency checks. The existing browser and performance workflows remain authoritative for their tested scope. The Phase D follow-up implements adaptive canvas quality, backing-pixel limits, bounded LRU lettering cache, motion presets, scheduler error isolation, reentrancy prevention and finite spring recovery. Automated deterministic and real-browser tests cover these gates. These safeguards do not guarantee that all animation workloads are optimized. Component-specific lifecycle and interaction improvements belong to Phase E. No npm or stable release publication occurs in this batch.

Phase D acceptance: engine consistency, syntax/format/lint, new deterministic tests, TypeScript API, browser quality and interaction regressions, performance comparison and successful Pages deployment on the exact candidate. Device-specific tuning and component-specific lifecycle changes remain later-phase work, not manual Phase D review requirements.
