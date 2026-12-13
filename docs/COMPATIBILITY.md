# Browser and environment compatibility

This document distinguishes evidence from assumptions. CelRift-UI uses native custom elements, shadow DOM, canvas 2D, CSS variables, requestAnimationFrame, media queries and, for selected forms, ElementInternals. These features define technical requirements; no untested browser version is advertised as supported.

| Environment | Evidence/status |
| --- | --- |
| Headless Chromium | Automated engine-adjacent real-browser, component, gallery and responsive suites |
| Chromium narrow viewport/touch emulation | Ten viewport sizes and selected touch/orientation interactions |
| Firefox | Automated cross-engine API and lifecycle regression matrix; scope limited to recorded cases |
| Playwright WebKit | Automated cross-engine API and lifecycle regression matrix; not equivalent to physical Safari certification |
| Physical iOS/Android devices | Not verified in the recorded emulation scope |
| Screen readers | Actual NVDA/VoiceOver behavior not established |
| Server-side JavaScript | Browser entry not intended to run during SSR |
| Static Pages/local HTTP | Test with a local HTTP server |
| Framework consumers | Local build and browser fixtures for vanilla/Vite, React, Vue, Svelte, Angular and Lit; see [framework guide](FRAMEWORKS.md) |

## Browser test plan

Run the component and gallery suites with a pinned browser version. Check all detail pages and embedded examples at narrow and wide viewport sizes. Exercise pointer, touch and keyboard input separately. Confirm that focus returns to the trigger after dismissing a dialog. Verify progress completion, form submission and reset behavior with reduced motion enabled.

Consult the [regression matrix](TESTING.md) and [commit-specific verification record](VERIFICATION.md) for Firefox and WebKit coverage; do not generalize to untested versions or interactions. Device emulation cannot establish behavior on physical hardware. For assistive technology, record the operating system, browser, screen reader and exact interaction tested. Include failures and skipped cases in the report.

Consult the [verification guide](VERIFICATION.md) for local checks and the [integration guide](INTEGRATION.md) for consumer setup.
