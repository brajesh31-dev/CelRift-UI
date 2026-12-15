# Accessible interaction with CelRift motion

CelRift adds expressive feedback to native controls. The interaction still has to make sense when someone navigates with a keyboard, does not see the animation, or enables reduced motion. Treat that as a property of the **task** someone is completing, not a claim that every component or application is accessibility-certified.

## Identify which layer owns the result

| Layer | Examples | What to verify |
| --- | --- | --- |
| Semantic control | Button activation, dialog close, selected value or form submission | The right control is named and focusable; the intended state or event changes once. |
| Feedback | Focus outline, visible label, selected state or status message | The change is understandable without relying on color, sound, the canvas or a moving object alone. |
| Choreography | Impact ripple, accents, trajectories or brushed lettering | It enhances the feedback without hiding focus or being a prerequisite for completing a task. |
| Gallery stage | Artwork specimen button and effect canvas | The button remains reachable and readable independently of artwork and painting. |

```mermaid
flowchart LR
    A[Keyboard pointer or touch] --> B[Semantic control action]
    B --> C[State and focus outcome]
    B --> D{Motion preference and rendering}
    D --> E[Supported visual feedback]
    D --> F[Reduced or omitted feedback]
    E --> C
    F --> C
```

An integration owns meaningful labels and status text in its application context. A dramatic acknowledgement is not a substitute for a form error, asynchronous progress indicator, confirmation label or focus restore. Use the [component API](COMPONENT-API.md) to identify the documented events and their payloads instead of interpreting changes in decorative markup.

## Review reduced motion without freezing the interaction

1. Open the same demo twice, once under the default motion preference and once under the reduced-motion preference. In browser developer tools, emulate `prefers-reduced-motion: reduce` or set the OS preference and reload the page.
2. Perform the same action using the same input. Compare the label, focus destination and final value or state. Report behavioral differences separately from changes in effect intensity.
3. Repeat with keyboard input. A native button should react through its supported keyboard activation path; do not add both keydown and click handling in an app when it would trigger two commits.
4. Test rest, activation and reset at a narrow width and an enlarged text or zoom setting. Ensure focus indication is still visible and sticky content does not obscure the focused control. Check representative integrations with a screen reader if you intend to support that combination.
5. If you customize themes or motion presets, test again in the consumer page. A theme, component engine preset and operating-system motion setting are not interchangeable. Built-in presets preserve the operating-system preference; see [Engine API](ENGINE-API.md).

## Lettering workbench

The [lettering catalog](LETTERING-CATALOG.md) describes decorative sound-symbolic artwork, not additional input controls for your app. In the [live workbench](https://brajesh31-dev.github.io/CelRift-UI/#effects), test a representative original and a supplemental specimen. Verify each button has readable text, can be reached and activated by keyboard, and retains a visible focus target. Painting may be delayed until the card is close to the viewport. The label should still make sense if the canvas is unavailable, motion is limited or the visual result is missed.

Keep scope explicit in reviews: an artwork change must not change a component's semantics or the original activation sequence. A matching visual appearance in screenshots says nothing about what happens at the first frame, how focus is retained, or whether a second activation starts avoidable rendering work.

## Review examples

- **Dialog:** Open by keyboard, confirm focus enters the intended dialog content, close using the documented path, and check focus returns to the trigger. A frame delay or graphic exit should not leave keyboard navigation stranded.
- **Choice control:** Compare its selected state under default and reduced motion. Use the component guide for supported key behavior. Confirm selection is discernible beyond the motion and palette.
- **Status feedback:** Trigger success or error and ensure the result is available in visible text; when asynchronous, check that the integration's announcement occurs once.
- **Decorative lettering:** Activate a visible specimen using pointer and keyboard, compare the rendered effect when available, and verify the button remains readable in either case.

## Evidence and reporting

In a bug report, include the component or workbench section, precise revision or package version, browser, viewport, motion preference, input method and expected state. If the issue is timing-related, say whether the control's state failed or only the decorative effect differed. A public demo is not proof a tagged package includes the same content. Consult [verification](VERIFICATION.md) for automated coverage, and use the [accessibility issue form](../.github/ISSUE_TEMPLATE/accessibility.yml) as a prompt for the reproduction details.
