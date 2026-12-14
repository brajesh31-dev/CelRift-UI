# CelRiftFX animation engine internals

The canonical [core.js](../core.js) defines the version-2 global engine. Compatible embedded copies register their words and reuse that instance. This is a browser runtime, not a standalone server library.

## Timing and integration

The requestAnimationFrame loop clamps ordinary frame delta to 0–0.034 seconds. advance(dt) rejects invalid or negative values, advances shared time, runs due timers, invokes registered frame callbacks, then ticks painting. The loop stops when frames, timers and live or dirty layers no longer require work. The paused flag suppresses automatic advancement; it is useful for deterministic visual inspection, not a business timer.

Spring uses a damped second-order update:

~~~text
v ← v + (-k(x - target) - d·v)·h
x ← x + v·h
~~~

step(dt) rejects nonfinite/nonpositive delta, bounds catch-up to 0.1 seconds, and subdivides integration into steps no larger than 0.008 seconds. Effective stiffness uses the tuning multiplier (bounded 0.1–4 with an invalid-input fallback); damping scales with its square root. Effective spring coefficients are bounded at 10000 and 160, and invalid position, target and velocity states recover to finite values. Springs represent visual interpolation, not authoritative state.

## Rendering layers

A foreground canvas is created or recovered when needed. Its backing size follows viewport dimensions with a quality-dependent device pixel ratio cap and per-canvas pixel/axis limits. Component back layers live within the shadow root for effects behind controls. Removed/idle layers are released and reusable layers re-register when needed. Missing 2D contexts in lettering rasterization are guarded; unavailable canvases are not cached and decorative effects are skipped. Functional completion must not depend on painting. A connected Base registers a recurring frame callback, so empty-scheduler idle results cannot be generalized to a populated gallery.

## Lettering and cache

WORDS stores vector dimensions and path strings. registerWords validates tuples, rejects unsafe special keys, and invalidates changed paths and cached rasters. The build includes only detected used words in standalone components, while gallery loads the complete set. The canonical definitions include 38 words; only six original source sprites are available. The raster cache uses least-recently-used eviction with both a 128-entry limit and an 8-million-pixel limit. Registered lettering vectors are limited to 2048×2048 source dimensions and 100,000 path characters. No claim is made that all art is independently cleared.

## Tuning and reduced motion

tune contains fxScale, stiffness, onTwos, sfxSize, accent and theme. applyTune updates the palette and root CSS properties and clears the baked lettering cache. The reduced-motion media query is observed dynamically; transient effects are cleared while relevant functional state and completion continue. Component code must not equate decorative rendering with success.

## Verification

The [engine test](../tools/test-engine.mjs) uses a mocked browser/canvas environment for timing, cache and lifecycle safeguards, plus standalone script syntax. Real rendering is covered separately by Chromium suites. See [verification guide](VERIFICATION.md), [performance](PERFORMANCE.md), and [component system](COMPONENT-SYSTEM.md).

## Diagnostics and cancellation

The shared animation clock returns an idempotent cancel function from later(ms, callback). It removes pending work and prevents a due callback cancelled by an earlier callback in the same tick. Nested timers remain deferred until the next advancement. diagnostics() returns a frozen snapshot of scheduler and renderer counters without exposing the mutable internal collections. The counters describe current work and allocated raster pixels, not a browser memory or frame-rate measurement.

## Adaptive rendering quality

Auto mode starts at high quality, with a device pixel ratio cap of 2.5. Twelve consecutive visible, non-reduced-motion animation frames taking at least 28 ms lower the quality one level (balanced cap 1.5, then low cap 1). Ninety consecutive frames at or below 20 ms raise it one level. Gaps above 250 ms and hidden/reduced-motion frames reset the observation streaks. Fixed quality modes do not adapt. Each foreground or back-layer canvas is capped at 8 million backing pixels and 8192 pixels on either axis. These are per-canvas limits, not a whole-page GPU memory guarantee.

Quality affects backing resolution, not component layout, time advancement, semantic state or event delivery. The adaptive mode is a frame-interval heuristic, not measured GPU utilization. A slow display refresh rate can select a lower level.

## Motion presets and error isolation

setPreset accepts classic, gentle or energetic. Presets update the effect scale, spring stiffness, lettering scale and animation stepping without overriding the OS reduced-motion preference or selecting a theme. applyTune validates numeric tuning ranges and resets unknown themes to Classic Paper. setQuality accepts auto, high, balanced or low. Unsupported names return false without changing state.

The scheduler partitions timers in one pass before sorting the due batch, rejects reentrant advancement, and reports callback exceptions through the browser error-reporting API (console fallback). One failing timer or draw does not stop the other callbacks; failing frame callbacks are unregistered until reconnected and failing effects are retired. Errors are counted by diagnostics. A callback failure remains a defect to fix, not a successful interaction.

### Supplemental workbench catalog

The 38-word original engine definition remains the baseline. The workbench can layer reviewed vectors through the public `registerWords` method without modifying the canonical tuples. Because retriggering a colliding ID can invalidate the old path and raster, the [catalog contract](LETTERING-CATALOG.md#acceptance) requires a unique-key check before registration. Art data changes the shape painted; it does not change the shared spring, timing, cache policy, activation choreography, or reduced-motion handling.
