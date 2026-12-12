# Application integration

## Choose a source-loading path

| Path | Appropriate use |
| --- | --- |
| Standalone script | One or a few controls in local HTML |
| Browser module entry | Browser-only app using the full set from the source checkout |
| Gallery bundles | Internal showcase loading; not an independently tested consumer API |
| Registry package | Planned; private guard and consumer validation outstanding |

Use the documented script tag and relative source path in a local checkout. Do not claim a working public npm command. Retain supplied copyright and permission notices and review [NOTICE.md](../NOTICE.md).

## Application event handling

~~~html
<script src="./slider/slider.js"></script>
<celrift-slider id="volume" label="Volume" value="30"></celrift-slider>
<output id="value">30</output>
<script>
  const slider = document.getElementById('volume');
  slider.addEventListener('input', () => {
    document.getElementById('value').textContent = slider.value;
  });
</script>
~~~

Use the public value and event contract, not private shadow nodes. For async actions, handle error and cancellation in the application; only call visual success methods when successful. Set meaningful labels and use a text status for important changes.

## Framework considerations

Custom elements are native DOM elements. Load registration in a browser-only lifecycle and wait for customElements.whenDefined before calling methods if registration is asynchronous. Framework event binding and property coercion vary; native addEventListener is a clear integration baseline. SSR must not execute the browser module on the server. React, Vue, Angular and Svelte adapters have not been separately tested in this phase.

## Forms and data boundaries

Use name only on controls whose guides document form association. Check reset, disabled fieldset and restoration behavior for the selected control. Button submit/reset semantics have limits; the dialog is nonmodal. OTP is a local input, not a verification service. Treat composer, agent status, dropzone and notifications as UI building blocks, not backend integrations. Never use real credentials in sample demos.

## Verification

Test keyboard navigation, focus recovery, reduced motion and clipboard failure where relevant. Verify the component's specific [guide](../README.md) and [compatibility](COMPATIBILITY.md). Package consumer testing and broader distribution remain later phases.
