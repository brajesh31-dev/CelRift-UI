# Classic choreography for the Phase F components

The choreography expansion preserves the existing classic 30 components. The 30 newer components share the classic CelRiftFX visual grammar, not an identical animation. The source of truth is [the profile inventory](../tools/classic-motion-profiles.json) and [the embedded choreography implementation](../tools/classic-choreography.js). The build stamps these into each standalone script and rebuilds the six gallery bundles, preserving zero runtime dependencies.

Each activated sequence uses engine springs, anticipation wedges, a mode-specific contact beat, vector lettering, secondary dust and a settle. Effects use the existing canvas engine, quality controls and motion presets. Native semantics and state updates remain independent of the animation. Passive display components use pointer entry or a link activation instead of pretending to be buttons. Loading indicators retain their own stepped loops; particles remain opt-in. Reduced motion bypasses the spring and canvas sequence.

| Component | Choreography | Lettering |
|---|---|---|
| [breadcrumb](../breadcrumb/README.md) | dash | shu |
| [pagination](../pagination/README.md) | dash | byun |
| [avatar](../avatar/README.md) | shine | kira |
| [badge](../badge/README.md) | shine | pon |
| [card](../card/README.md) | fold | basa |
| [alert](../alert/README.md) | impact | pachin |
| [navigation-menu](../navigation-menu/README.md) | dash | shupa |
| [sidebar](../sidebar/README.md) | fold | bashi |
| [dock](../dock/README.md) | roll | buon |
| [bottom-navigation](../bottom-navigation/README.md) | dash | hyun |
| [data-table](../data-table/README.md) | slice | supa |
| [timeline](../timeline/README.md) | fold | shururu |
| [stat-counter](../stat-counter/README.md) | impact | don |
| [drawer](../drawer/README.md) | fold | basa |
| [skeleton](../skeleton/README.md) | roll | shun |
| [spinner](../spinner/README.md) | roll | hyururu |
| [hover-card](../hover-card/README.md) | fold | kacha |
| [context-menu](../context-menu/README.md) | slice | shakin |
| [date-picker](../date-picker/README.md) | spark | pachin |
| [color-picker](../color-picker/README.md) | shine | kiraan |
| [combobox](../combobox/README.md) | dash | shu |
| [textarea](../textarea/README.md) | spark | katakata |
| [range-slider](../range-slider/README.md) | charge | bachi |
| [tag-input](../tag-input/README.md) | impact | bon |
| [animated-text](../animated-text/README.md) | slice | zubaan |
| [morphing-card](../morphing-card/README.md) | fold | basha |
| [spotlight](../spotlight/README.md) | shine | kiraan |
| [particle-field](../particle-field/README.md) | charge | dododo |
| [magnetic-button](../magnetic-button/README.md) | impact | don |
| [animated-carousel](../animated-carousel/README.md) | dash | zuza |

Run `node tools/build.mjs --check` to verify the generated sources and `python tools/test-classic-choreography.py` with Playwright Chromium installed to exercise the normal and reduced-motion paths. The suite verifies engine participation and cleanup, not subjective visual equivalence. The original MIT notice and private package guard remain unchanged.
