# CelRiftFX API reference

The browser global is window.CelRiftFX (version 2); window.SakugaFX aliases the same instance. Standalone scripts reuse a compatible shared engine. Do not access it during server-side rendering.

| API | Contract |
| --- | --- |
| Spring(x=0,k=300,d=20) | Visual state x, velocity v, target to; step(dt) integrates seconds and returns position. |
| advance(dt) | Explicit shared-clock advancement in seconds; rejects invalid or negative values. |
| later(ms, callback) | Schedule against the animation clock, not a wall-clock deadline. |
| add(lifetime, draw), persist(draw) | Transient and persistent effect registration; persistent handle can be marked dead. |
| paused | Suppress automatic time advancement; not a business timer. |
| now, calm | Current animation time and reduced-motion flag. |
| tune, applyTune() | Update supported theme, accent, stiffness, effect scale and related visual tuning. |
| at(element, x, y) | Obtain viewport-relative effect coordinates. |
| burst, puff, slash, sfx | Decorative effects; call only for visual feedback, not functional state. |
| paint(name, options), words, registerWords(dict) | Rasterize, inspect or register named lettering vectors. See [artwork terms](../NOTICE.md). |
| Base, define(tag, constructor) | Shared custom-element lifecycle and compatible registrations; internal lifecycle details may change. |

The engine regression suite validates selected timing, spring, completion, layer and missing-canvas paths. The API smoke test checks the selected global members and alias. It does not certify all canvas paths; missing 2D contexts in lettering and frame activity with connected elements remain investigation items. See [engine internals](ANIMATION-ENGINE.md) and [verification guide](VERIFICATION.md).
