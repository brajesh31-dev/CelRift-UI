# Performance

The gallery and full browser module entry share the animation engine across components. Each standalone script includes its own engine so a page can load a single control independently. Compare the payload of the gallery with the combined size of the standalone files when evaluating changes to the build.

## Runtime guidance

- Share the full core on gallery pages; retain independent scripts for small integrations.
- Defer vector lettering rasterization with IntersectionObserver and preserve an eager fallback.
- Avoid unnecessary geometry reads and unchanged progress DOM/ARIA updates.
- Preserve timers and functional completion when offscreen or in reduced motion.
- Profile before changing the shared animation clock or adding effects.

## Measuring performance

Run the [performance workflow](../.github/workflows/performance-check.yml) or use Python with Playwright and Chromium to run tools/test-performance.py. The default run measures the current gallery and calculates static payload sizes. Set BASELINE_DIR to a separate checkout to compare browser timings under the same conditions.

Use a local HTTP server with caching disabled. Keep the viewport, motion preference, browser version and hardware consistent. Run multiple cold trials and report the spread alongside the median. Treat offline gzip figures as estimates. Network transfer depends on the compression and caching configured by the host.

## Limitations

Initial load measurements cannot predict frame rate during sustained interactions. Profile scrolling, repeated animation triggers and component removal on physical devices. Check memory retention and idle CPU use after closing the gallery. See the [verification guide](VERIFICATION.md) for additional checks.

The optimized full-library entry imports core.js and the six generated bundles instead of importing all embedded-engine standalone scripts. Individual subpath imports continue to be self-contained. Compare uncompressed and compressed bytes, and measure the real network and execution cost rather than treating source-byte reductions as a guaranteed page-speed improvement.

## Engine performance safeguards

Auto rendering quality uses measured RAF intervals and hysteresis to reduce canvas resolution under sustained slow frames and recover after sustained fast frames. Fixed modes allow repeatable testing. Canvas backing dimensions and lettering cache pixels are bounded independently, and unchanged canvas dimensions are not reassigned. Due timers are partitioned in one pass and sorted by due time. Deterministic engine tests exercise quality transitions and cache limits; cross-browser tests check actual high-DPI backing canvas dimensions in the normal-motion contexts. These tests do not predict sustained FPS on every physical device.

See [runtime hardening](RUNTIME-HARDENING.md) for the new deterministic effect stress gate and its measurement boundaries.
