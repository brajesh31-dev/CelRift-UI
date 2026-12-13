# Troubleshooting

Start with the browser console, network panel and exact checkout revision. Reproduce with a local fixture and fictional inputs; avoid logging secret values. Distinguish missing resources from a runtime or semantic defect.

| Symptom | Diagnostic | Corrective action |
| --- | --- | --- |
| Custom element looks unstyled | Script request status and customElements.get | Serve source over HTTP, correct relative path, await registration |
| Stale embedded engine | npm run check:build | Regenerate from canonical core and inspect diff |
| Missing lettering | Verify registered words and generated copies | Rebuild; inspect lexical word selection |
| Visual effect clipped | Ancestor overflow and layer location | Review component layout; do not remove all clipping blindly |
| No decorative motion | System reduced-motion setting | Confirm functional state still updates; respect preference |
| Copy fails | Secure context, clipboard availability, permissions | Handle reported failure; use manual copy alternative |
| Dialog does not trap focus | Review nonmodal contract | Do not treat it as a modal overlay |
| Progress never completes | Value range and event listener | Use normalized values 0–1; report actual failure independently |
| Browser test cannot start | Installed Chromium, Playwright, CHROME variable | Install test tooling as described in [installation](INSTALLATION.md) |
| Local documentation link fails | Run documentation checks | Fix relative path or anchor, not the public component route |
| Pages shows an older revision | Compare exact deployed run and candidate SHA | Review configured source and byte-check logs; do not assume propagation |
| npm install fails | Manifest publication guard | Use local source; public registry availability is not verified |

## Minimal reproduction

Record browser/version, OS, viewport, motion preference, component name, relevant markup and exact commit. Include expected behavior, actual behavior, console errors and a small non-sensitive fixture. For motion bugs, compare functional state with visual playback; do not use screenshots alone to infer events.

## Verification

Use npm test for static and engine problems, then the relevant Chromium suite. See [development](DEVELOPMENT.md), [compatibility](COMPATIBILITY.md), and [component guides](../README.md). Do not remove provenance notices or publication safeguards to resolve an unrelated test failure.

## Diagnose event and form problems

If a listener does not run, first wait for registration with customElements.whenDefined and attach the listener to the host. Check the [typed event lookup](COMPONENT-API.md): native input and change events do not necessarily carry CustomEvent detail. Programmatic property assignments may intentionally avoid user interaction events. For form-associated controls, check name, form ownership, disabled fieldsets and the component's reset contract before inspecting private shadow markup.

If a component loses its visual state after removal, reproduce the detach/reconnect sequence without other libraries and compare its current public properties. Delayed effects should not substitute for application timers. Record the exact commit and whether reduced motion changes the reproduction.
