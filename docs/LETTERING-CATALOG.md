# Katakana lettering catalog

The [lettering workbench](../index.html#effects) demonstrates decorative sound-effect vectors. It does not register a new custom element, change a component’s semantics, or add a new standalone component demo. The scope of this catalog expansion is 50 initial additions and 120 further brushed Katakana specimens alongside the original 38, for 208 total. The component inventory remains 60 and the component demo inventory remains 61. An artwork count is not a package-version or publication claim.

## Data and rendering contract

1. Keep the original 38 catalog definitions, their order, dimensions, paths, and component references unchanged. Use an independent supplemental catalog for the additions so original standalone bundles do not inherit a gallery-only asset cost.
2. Use one new, stable, non-colliding ID per specimen with human-readable Katakana display text. Register only reviewed vector tuples through the existing `CelRiftFX.registerWords` entry point, using the engine’s existing validation and safety bounds.
3. Keep specimen buttons in the existing lettering section. The text gives each button an accessible name and a readable fallback. Do not inject vector paths as HTML or derive executable content from a label.
4. Use the original specimen activation path for both sets. Preserve the stage origin, burst and accent effects, `sfx` invocation and tuning, motion preference, timing, and behavior when painting is unavailable. Do not create a second canvas loop or copy choreography into data records.

## Acceptance

- Compare inventories before and after: the original IDs and tuples remain identical, exactly 170 supplemental IDs are present across the two catalogs, and no new element is registered.
- Check every supplemental path can be registered and read by the shared engine without overwriting the original catalog. Path length and dimensions must satisfy the engine bounds in [Animation engine](ANIMATION-ENGINE.md#lettering-and-cache).
- Check the existing gallery path with keyboard, pointer, and touch, including at a narrow viewport, under reduced motion, and when canvas painting cannot complete. Label and focus remain usable even when visual feedback is omitted.
- Check that opening the lettering section or rapidly tapping buttons does not create one renderer per specimen. Compare frame traces only in comparable environments and name the browser, viewport, quality preset, and exact revision.
- Review rights and attribution for each new vector under [NOTICE.md](../NOTICE.md); a sample visible in a private or hosted preview does not establish rights or distribution of a package. Record verified preview and channel evidence separately in [Verification](VERIFICATION.md) and [Distribution](DISTRIBUTION.md).

## Supplemental artwork source

[The supplemental vector source](../site/lettering-extension.js) defines the brush construction and the first 50 compositions. [The second catalog](../site/lettering-expansion.js) contains 120 further uniquely labeled compositions. It generates bounded, deterministic closed outlines from pressure stops, cut edges, tapered terminals, and word-specific spacing. It does not fetch a font, import anyone else’s artwork, or require a runtime raster asset. The engine applies the same solid, hollow, or dotted finish and activation sequence as for the first 38 specimens. Each specimen has a distinct identifier and Katakana label; the short English gloss describes the motion or sound.

The vector appendix is loaded only by the showcase; component entry points and existing standalone demos remain untouched. The first 50 supplemental items register on demand; the next 120 register in cohorts of 20. Existing outlines, including the first 50 additions, are unchanged. The same existing intersection observer paints each card near the viewport, and both sets share one activation handler. The catalog does not create new per-card animation loops. The generated gallery tests confirm that both cohorts send identical effect options for representative solid specimens.

For context on Japanese sound-symbolic words, see [The Japan Foundation's onomatopoeia learning materials](https://www.hikidasu.jpf.go.jp/en/corner/onomatopoeia/). The wording and shapes in this appendix are independent of that educational resource.
