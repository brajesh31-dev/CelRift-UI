# CelRiftFX animation engine internals

The canonical [core.js](../core.js) defines the version-2 global engine. Compatible embedded copies register their words and reuse that instance. This is a browser runtime, not a standalone server library.

## Timing and integration

The requestAnimationFrame loop clamps ordinary frame delta to 0–0.034 seconds. advance(dt) rejects invalid or negative values, advances shared time, runs due timers, invokes registered frame callbacks, then ticks painting. The loop stops when frames, timers and live or dirty layers no longer require work. The paused flag suppresses automatic advancement; it is useful for deterministic visual inspection, not a business timer.

Spring uses a damped second-order update:

~~~text
v ← v + (-k(x - target) - d·v)·h
x ← x + v·h
~~~

step(dt) rejects nonfinite/nonpositive delta, bounds catch-up to 0.1 seconds, and subdivides integration into steps no larger than 0.008 seconds. Effective stiffness uses the tuning multiplier (bounded 0.1–4 with an invalid-input fallback); damping scales with its square root. Springs represent visual interpolation, not authoritative state.

## Rendering layers

A foreground canvas is created or recovered when needed. Its backing size follows viewport dimensions with device pixel ratio capped at 2.5. Component back layers live within the shadow root for effects behind controls. Removed/idle layers are released and reusable layers re-register when needed. Missing 2D contexts in lettering rasterization are guarded; unavailable canvases are not cached and decorative effects are skipped. Functional completion must not depend on painting. A connected Base registers a recurring frame callback, so empty-scheduler idle results cannot be generalized to a populated gallery.

## Lettering and cache

WORDS stores vector dimensions and path strings. registerWords validates tuples, rejects unsafe special keys, and invalidates changed paths and cached rasters. The build includes only detected used words in standalone components, while gallery loads the complete set. The canonical definitions include 38 words; only six original source sprites are available. The raster cache is bounded. No claim is made that all art is independently cleared.

## Tuning and reduced motion

tune contains fxScale, stiffness, onTwos, sfxSize, accent and theme. applyTune updates the palette and root CSS properties and clears the baked lettering cache. The reduced-motion media query is observed dynamically; transient effects are cleared while relevant functional state and completion continue. Component code must not equate decorative rendering with success.

## Verification

The [engine test](../tools/test-engine.mjs) uses a mocked browser/canvas environment for timing, cache and lifecycle safeguards, plus standalone script syntax. Real rendering is covered separately by Chromium suites. See [verification guide](VERIFICATION.md), [performance](PERFORMANCE.md), and [component system](COMPONENT-SYSTEM.md).

## Diagnostics and cancellation

The shared animation clock returns an idempotent cancel function from later(ms, callback). It removes pending work and prevents a due callback cancelled by an earlier callback in the same tick. Nested timers remain deferred until the next advancement. diagnostics() returns a frozen snapshot of scheduler and renderer counters without exposing the mutable internal collections. The counters describe current work, not a browser memory or frame-rate measurement.
