# Runtime hardening and accessibility regressions

A targeted browser regression layer adds coverage for data rendering, native control semantics, focus, and repeated animation cleanup. It complements CodeQL, the defensive tracked-file audit, the existing cross-engine matrix, gallery accessibility checks and local performance comparison.

## Changes

- Numeric range values now use the same integral step as their native controls, keeping displayed values, public properties and keyboard movement consistent.
- The hover card focus helper recognizes the native summary and rejects hidden, inert or detached instances.
- Date, color, combobox and textarea synchronization avoids redundant native value, disabled-state and label writes. Text-field caret editing remains under browser control.

## Defensive checks

The test uses fictional inert markup-like strings in tag values, table cells, carousel slides, avatar labels, text fields, notification labels and local mock file names. It verifies that user data remains text rather than becoming a DOM element. It blocks external browser requests and verifies keyboard focus, disabled controls, range agreement and native drawer dismissal. This is targeted regression testing, not a complete XSS audit or WCAG certification. Application developers must still treat arbitrary HTML, URLs and executable code as untrusted, and must not treat UI controls as authentication or server authorization.

## Performance stress

The stress suite repeatedly draws four actual CelRiftFX effect families through the real engine, in high and low quality and normal and reduced motion. It verifies backing-canvas pixel bounds, peak live effects under this workload and eventual effect, timer and callback cleanup. It does not establish a universal engine effect-count limit or physical-device frame rates.

## Run

~~~sh
python tools/test-runtime-hardening.py
python tools/test-effect-stress.py
~~~

Both commands use the pinned Playwright Chromium setup from CI. The gallery and performance workflows run these tests alongside the existing checks. See [verification](VERIFICATION.md), [security policy](../SECURITY.md) and [performance guidance](PERFORMANCE.md). The private package and legal notice safeguards remain in place.
