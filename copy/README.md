# Impact Copy Pill

A copy-to-clipboard pill that snaps into a 2-frame B&W impact flash starburst with diagonal slashes and 3D cubes.

One of 60 standalone custom-element files in this repo — zero dependencies, shared fixed effects canvas, respects `prefers-reduced-motion`, themed via `--celrift-*` CSS variables.

## Run it

```sh
python3 -m http.server 8000     # from the repo folder
# open http://localhost:8000/copy/
```

`?embed=1` hides the heading and hint.

## Use it

`copy.js` is the whole component: one file, no dependencies.

```html
<script src="copy.js"></script>
<celrift-copy value="npm i celrift-ui"></celrift-copy>
```

The following development-preview registry installation is covered by the all-component CLI verification. See the [registry guide](../docs/REGISTRY.md):

```sh
npx shadcn add brajesh31-dev/CelRift-UI/copy
```

| attribute | what it sets | default |
|---|---|---|
| `value` | Text copied to clipboard | npm i celrift-ui |
| `label` | Optional display text (defaults to value) | value |

- **`copy` event:** emitted only after the clipboard write succeeds; `event.detail.value` contains the copied string.
- **`copyerror` event:** emitted if the Clipboard API is unavailable or rejects the write; `event.detail.reason` is `clipboard-unavailable`.
- **`await el.copy()`** returns a boolean indicating whether the write succeeded. Stale asynchronous results do not overwrite a newer label or copy attempt.
- Both `value` and `label` may change after connection. Keyboard Enter and Space activate the pill, and a live status announces success or failure.
- Clipboard access requires browser support and permission. No success animation is shown on a failed write.
- **Sound effects:** カシャッ! shutter impact flash + pink starburst.
