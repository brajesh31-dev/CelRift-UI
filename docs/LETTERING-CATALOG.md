# Katakana lettering catalog

The [lettering workbench](../index.html#effects) demonstrates decorative sound-effect vectors. It does not register a new custom element, change a component’s semantics, or add a new standalone component demo. The scope of this catalog expansion is 50 new brushed Katakana specimens shown beside the original 38, for an expected 88 entries once the expanded preview is verified. The component inventory remains 60 and the component demo inventory remains 61. An artwork count is not a package-version or publication claim.

## Data and rendering contract

1. Keep the original 38 catalog definitions, their order, dimensions, paths, and component references unchanged. Use an independent supplemental catalog for the additions so original standalone bundles do not inherit a gallery-only asset cost.
2. Use one new, stable, non-colliding ID per specimen with human-readable Katakana display text. Register only reviewed vector tuples through the existing `CelRiftFX.registerWords` entry point, using the engine’s existing validation and safety bounds.
3. Keep specimen buttons in the existing lettering section. The text gives each button an accessible name and a readable fallback. Do not inject vector paths as HTML or derive executable content from a label.
4. Use the original specimen activation path for both sets. Preserve the stage origin, burst and accent effects, `sfx` invocation and tuning, motion preference, timing, and behavior when painting is unavailable. Do not create a second canvas loop or copy choreography into data records.

## Acceptance

- Compare inventories before and after: the original IDs and tuples remain identical, exactly 50 unique IDs are added, and no new element is registered.
- Check every supplemental path can be registered and read by the shared engine without overwriting the original catalog. Path length and dimensions must satisfy the engine bounds in [Animation engine](ANIMATION-ENGINE.md#lettering-and-cache).
- Check the existing gallery path with keyboard, pointer, and touch, including at a narrow viewport, under reduced motion, and when canvas painting cannot complete. Label and focus remain usable even when visual feedback is omitted.
- Check that opening the lettering section or rapidly tapping buttons does not create one renderer per specimen. Compare frame traces only in comparable environments and name the browser, viewport, quality preset, and exact revision.
- Review rights and attribution for each new vector under [NOTICE.md](../NOTICE.md); a sample visible in a private or hosted preview does not establish rights or distribution of a package. Record verified preview and channel evidence separately in [Verification](VERIFICATION.md) and [Distribution](DISTRIBUTION.md).
