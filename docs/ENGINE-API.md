# CelRiftFX API reference

The browser global is window.CelRiftFX (version 2). Standalone scripts reuse a compatible shared engine. Do not access it during server-side rendering.

| API | Contract |
| --- | --- |
| Spring(x=0,k=300,d=20) | Visual state x, velocity v, target to; step(dt) integrates seconds and returns position. |
| advance(dt) | Explicit shared-clock advancement in seconds; rejects invalid or negative values. |
| later(ms, callback) | Schedule against the animation clock, not a wall-clock deadline; returns an idempotent cancel function. |
| add(lifetime, draw), persist(draw) | Transient and persistent effect registration; persistent handle can be marked dead. |
| diagnostics() | Frozen snapshot of clock, pending timers, callbacks, active layers/effects, cached pixels, quality mode/level, pixel ratio and callback error count. |
| setQuality(mode) | auto, high, balanced or low; returns false for unknown modes. Changes backing resolution only. |
| setPreset(name), presets | classic, gentle or energetic; frozen preset definitions, with reduced-motion preference preserved. |
| paused | Suppress automatic time advancement; not a business timer. |
| now, calm | Current animation time and reduced-motion flag. |
| tune, applyTune() | Update supported theme, accent, stiffness, effect scale and related visual tuning. |
| at(element, x, y) | Obtain viewport-relative effect coordinates. |
| burst, puff, slash, sfx | Decorative effects; call only for visual feedback, not functional state. |
| paint(name, options), words, registerWords(dict) | Rasterize, inspect or register named lettering vectors. paint returns false for unknown words or null when a required 2D context is unavailable. See [artwork terms](../NOTICE.md). |
| Base, define(tag, constructor) | Shared custom-element lifecycle and compatible registrations; internal lifecycle details may change. |

The engine regression suite validates selected timing, spring, completion, layer and missing-canvas paths. The API smoke test checks the selected global members without obsolete aliases. Lettering without a 2D context now falls back safely; adaptive quality and callback resilience are tested; frame activity with connected elements remains a performance consideration. See [engine internals](ANIMATION-ENGINE.md) and [verification guide](VERIFICATION.md).
