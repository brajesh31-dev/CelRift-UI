# Ground-Slam Dialog

An inline, nonmodal dialog that sky-drops on a vertical smear into a smoke crater and zips away as a unified 3D blade.

One of 60 standalone custom-element files in this repo — zero dependencies, shared fixed effects canvas, respects `prefers-reduced-motion`, themed via `--celrift-*` CSS variables.

## Run it

```sh
python3 -m http.server 8000     # from the repo folder
# open http://localhost:8000/dialog/
```

`?embed=1` hides the heading and hint.

## Use it

`dialog.js` is the whole component: one file, no dependencies.

```html
<script src="dialog.js"></script>
<celrift-dialog heading="Deploy release?"></celrift-dialog>
```

Development-preview registry installation (covered by all-component CLI verification; see the [registry guide](../docs/REGISTRY.md)):

```sh
npx shadcn add brajesh31-dev/CelRift-UI/dialog
```

| attribute | what it sets | default |
|---|---|---|
| `heading` | Dialog title text; updates the accessible name | Deploy release? |
| `open` | Opens dialog when present | off |

- `open()` and `close(reason)` reflect the `open` attribute. Initial markup and later attribute changes are supported.
- The closed panel is inert and hidden from assistive technology. Opening moves focus into the panel; Escape closes it and returns focus to the trigger when focus was inside. Closing does not steal focus from elsewhere.
- This is **nonmodal**: background content remains interactive and focus is not trapped. Reduced-motion users see the settled panel immediately.
- Events: `open` and `close`; the latter includes `event.detail.reason` (`cancel`, `confirm`, `escape`, `attribute`, or a supplied reason).
- **Sound effects:** ヒュン! sky-drop, ズドン! crater slam, シュッ! 3D blade zip-up.
