# Application integration

## Choose a source-loading path

| Path | Appropriate use |
| --- | --- |
| Standalone script | One or a few controls in local HTML |
| Browser module entry | Browser-only app using the optimized shared-engine distribution |
| Gallery bundles | Generated implementation shared by the browser module entry and showcase |
| Registry package | Locally packed consumer tested; public registry publication remains disabled |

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

Custom elements are native DOM elements. Load registration in a browser-only lifecycle and wait for customElements.whenDefined before calling methods if registration is asynchronous. Framework event binding and property coercion vary; native addEventListener is a clear integration baseline. SSR must not execute the browser module on the server. See the [framework integration guide](FRAMEWORKS.md) for the local consumer matrix, lifecycle patterns and exact verification boundaries.

## Forms and data boundaries

Use name only on controls whose guides document form association. Check reset, disabled fieldset and restoration behavior for the selected control. Button submit/reset semantics have limits; the dialog is nonmodal. OTP is a local input, not a verification service. Treat composer, agent status, dropzone and notifications as UI building blocks, not backend integrations. Never use real credentials in sample demos.

## Verification

Test keyboard navigation, focus recovery, reduced motion and clipboard failure where relevant. Verify the component's specific [guide](../README.md) and [compatibility](COMPATIBILITY.md). Local package consumer fixtures are implemented; check current CI results. Public distribution remains gated.

## Typed API

The full module has a TypeScript declaration entry and each of the 60 component subpaths includes its own declaration. These describe the selected documented API; they do not imply server execution or exhaustive framework-specific JSX support. See the [Custom Elements Manifest](../custom-elements.json) and [API contract](api-contract.json).
