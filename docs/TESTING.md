# Comprehensive automated regression testing

The cross-browser contract regression layer adds coverage to the existing component, engine, accessibility, gallery, framework and distribution suites. The suite executes real runtime code in Playwright Chromium, Firefox and WebKit, with no external browser requests.

## Matrix

| Dimension | Coverage |
| --- | --- |
| Browser engines | Chromium, Firefox, WebKit |
| Component inventory | All 60 registered tags |
| Delivery | Mixed standalone scripts, shared engine and bundles |
| Motion preference | Normal, reduced |
| Instances | Two independent instances per case |
| Lifecycle | Three detach/reconnect cycles per case |

This gives 240 lifecycle cases per browser and 720 across the three-engine matrix. A second standalone script load checks that the original global engine and element constructor are retained. The shared path also verifies coexistence with standalone scripts. Each case checks component identity, separate shadow roots, surface parts, hidden state, focus contract, deterministic engine stepping, exact frame-callback counts and callback errors after detaching both instances. The standalone order is reversed for normal motion.

## Boundary and event regression cases

The additional cases cover pagination bounds, tag deduplication and malformed JSON, event snapshot isolation, carousel bounds and wrapping, ordered range values and disabled state, table row validation and sort semantics, magnetic button activation, alert dismissal and recovery, and particle cleanup. Actual keyboard or click actions verify the documented payload, bubbling, composition and absence of duplicate custom events. The second instance is checked for state and event isolation.

These targeted cases complement the existing interaction suites; they do not claim complete branch coverage or exhaustive testing of every possible event sequence.

## Run

~~~sh
python tools/test-contract-regressions.py
BROWSER=firefox python tools/test-contract-regressions.py
BROWSER=webkit python tools/test-contract-regressions.py
~~~

Install the pinned test-only Playwright version and corresponding browser using the [cross-browser workflow](../.github/workflows/cross-browser-check.yml). Each CI matrix job runs the existing cross-browser API/route suite followed by the new regression suite. The package remains private, and no production dependencies or distribution credentials are introduced.

## Acceptance and reporting

The test exits nonzero on missing registrations, changed constructors, invalid component state, unexpected event payloads, leaked frame callbacks, page exceptions or external requests. Each passing case is logged with the browser, delivery mode and motion preference. Use the exact commit's workflow logs as evidence rather than assuming a newly committed suite has passed. These tests are functional and do not certify subjective visual equivalence, screen-reader conformance, physical device performance or security.
