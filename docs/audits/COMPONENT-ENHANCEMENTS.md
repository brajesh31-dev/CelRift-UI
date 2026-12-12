# Phase E — existing component enhancements

## Scope and automated closure criteria

This phase enhances the 30 existing components without changing their public tags or removing existing APIs. All components receive the shared surface part, focusControl helper, responsive host width cap, explicit hidden state, focus styling tokens, forced-colors focus styling and reduced-motion CSS. The API contract, manifest and TypeScript interfaces include focusControl. Existing component-specific parts and interaction behavior are retained.

Targeted fixes: Toggle retains a visible switch when its canvas or sprite cannot render; Input updates form data without requiring a text-measurement canvas; Copy ignores stale clipboard completion after detach/reconnect; Hold Button cancels an interrupted hold/demo on detach; Dropzone removes its drag ghost after lost capture or disconnection.

Acceptance is automated: the enhancement suite checks each standalone component's surface, focus helper, hidden state and five detach/reconnect cycles, then exercises the five targeted fixes. The existing engine, interaction, form, navigation, motion, feedback, accessibility, browser matrix, package and live Pages suites remain required for the candidate. This phase preserves the current design language instead of replacing every animation or inventing new variants. Physical-device, exhaustive accessibility, additional new components and release checks belong to later phases.

Run the component interaction verification workflow and the generated build/TypeScript verification on the exact candidate. A pass is evidence for the tested cases, not a claim that all possible component states or lifecycle paths are defect-free.
