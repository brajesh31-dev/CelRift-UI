# Component system

## Public contract

The authoritative [registry](../registry.json) contains 60 items. Each has a same-named directory with a script, HTML demo and Markdown guide. All custom elements exclusively use the celrift- prefix. The browser entry point imports all components, and the gallery displays one extra Button variant.

| Concern | Contract |
| --- | --- |
| State | Documented attributes and properties; do not inspect private markup as an API |
| Events | Use the component guide; names and payloads differ |
| Layout | Shadow DOM encapsulation; supported CSS variables and exposed parts |
| Forms | Supported by selected controls via ElementInternals; native equivalence is not universal |
| Motion | Independent decoration; functional state and accessibility must remain correct |

## Base lifecycle

Base attaches an open shadow root and conditionally initializes form internals. Components requiring child options can defer initial setup until DOMContentLoaded. A first connection renders HTML and styles and calls setup; subsequent connections reuse initialized markup. A shared frame callback is registered on connect, removed on disconnect. Component-specific listeners and timers must be managed so detach/reconnect does not cause duplicate behavior.

For new components, use render, setup and frame with the documented engine helpers. emit creates a bubbling, composed CustomEvent; avoid assuming that every event uses this helper. Native control events and custom events have different payload contracts.

## Interaction groups

Inputs and forms include button, checkbox, radio, input, select, slider, toggle, OTP, stepper, dial, rating, star-rating and hold-button. Navigation includes accordion, tabs, segmented, command, dialog, popover and tooltip. Feedback includes progress, toast, notification stack and agent status. Rich interactions include composer, copy, dropzone, pull-refresh, sortable and swipe-deck.

The inline dialog is nonmodal; its close action restores focus where applicable. Progress completion is normalized and must not substitute for application success. Local file selection does not upload. The agent status is simulated. The expanded collection adds breadcrumb, pagination, navigation menu, sidebar, dock, bottom navigation, drawer, hover card and context menu; avatar, badge, card, data table, timeline and stat counter; alert, skeleton and spinner; date picker, color picker, combobox, textarea, range slider and tag input; and animated text, morphing card, spotlight, particle field, magnetic button and animated carousel. The [component catalog](../README.md) links every guide.

## Adding a component

Update the component directory, registry, module entry, manifest exports/allowlist, gallery inventory and tests together. The current checks expect 60 components and 61 demos; adjust inventory invariants deliberately if the library expands. Rebuild the generated artifacts, check keyboard and reduced-motion operation, and retain license text. See [development](DEVELOPMENT.md) and [build system](BUILD-SYSTEM.md).

## Shared component enhancements

The classic 30-component enhancement introduced the surface part on each control's top-level rendered node in addition to existing named parts. Use the host hidden attribute to hide a control, and focusControl(options) to focus the first eligible rendered control without activating it. It returns false when no eligible focus target exists, including disconnected, hidden or inert hosts. The shared stylesheet limits host width, preserves explicit hidden state, supports focus color/width tokens and forced-colors focus indicators, and reduces CSS transitions and animations under the OS reduced-motion preference. Internal layouts may still need component-specific sizing; named parts and CSS variables remain the preferred styling hooks.
