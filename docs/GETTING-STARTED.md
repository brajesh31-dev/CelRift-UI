# Getting started

## Explore the library

Start with the existing [showcase](../index.html) on a local HTTP server. Use the search field, category filters and collection buttons to locate a component. The motion lab changes the shared tuning configuration; the lettering area demonstrates vector words. Each component route contains a demo and link to its guide.

## First local control

Follow [installation](INSTALLATION.md). Save this example as a local HTML file at the checkout root. It runs a fictional local action and has no backend.

~~~html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Local button demo</title>
  <script src="./button/button.js"></script>
</head>
<body>
  <celrift-button id="confirm">Confirm demo</celrift-button>
  <p id="status" role="status"></p>
  <script>
    const button = document.getElementById('confirm');
    button.addEventListener('click', () => {
      document.getElementById('status').textContent = 'Local action complete';
      button.done();
    });
  </script>
</body>
</html>
~~~

The label and status convey meaning independently of effects. The click animation is not proof of an operation's success: use done only after the actual operation succeeds. See the [button guide](../button/README.md) for disabled state, form actions and completion behavior.

## Read state and listen to events

For value controls, choose the documented attribute, property and event rather than reading internal shadow DOM nodes. A slider emits input while moving and change on committed interaction. Its value is a string; valueAsNumber is numeric. Progress uses a normalized number between zero and one, not a percentage integer.

## Make it your own

Use supported [CSS tokens](THEMING.md) rather than patching generated code. Test keyboard input, reduced motion, narrow layouts and failure feedback before adding effects. If writing a new component, follow [component system](COMPONENT-SYSTEM.md) and the existing [development skill](../skills/celrift-ui/SKILL.md).

## Checklist

- Script loaded from a local HTTP origin; no missing resource requests.
- Custom element is registered before accessing methods.
- Visible state and accessible names are meaningful without motion.
- Application actions handle failure without showing false success.
- All notices retained and no real credentials or sensitive data used.
- Preview and distribution boundaries reviewed in [NOTICE.md](../NOTICE.md).
