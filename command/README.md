# Command Palette

A ⌘K command palette that pops open with manga focus lines, slices across rows, and executes with a starburst.

One of thirty standalone custom-element files in this repo — zero dependencies, shared fixed effects canvas, respects `prefers-reduced-motion`, themed via `--celrift-*` CSS variables.

## Run it

```sh
python3 -m http.server 8000     # from the repo folder
# open http://localhost:8000/command/
```

`?embed=1` hides the heading and hint.

## Use it

`command.js` is the whole component: one file, no dependencies.

```html
<script src="command.js"></script>
<celrift-command></celrift-command>
```

Or install via the shadcn CLI:

```sh
npx shadcn add brajesh31-dev/CelRift-UI/command
```

- **Event:** listens on `execute`.
- **Sound effects:** バシッ! on open, スパッ! on select, ドン! on execute.

## Interaction and event handling

The input exposes combobox state and the active option to assistive technology. Escape closes the panel and restores trigger focus; reconnecting restores the shortcut listener. The keyboard shortcut uses a focused instance or the first instance, rather than opening every palette. Empty searches do not execute an option. Command events are requests for application code to handle, not actual deployment or execution.
