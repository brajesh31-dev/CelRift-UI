# Dropzone

A file dropzone with levitating 3D rocks on hover and a CelRift crater slam on drop.

One of thirty standalone custom-element files in this repo — zero dependencies, shared fixed effects canvas, respects `prefers-reduced-motion`, themed via `--celrift-*` CSS variables.

## Run it

```sh
python3 -m http.server 8000     # from the repo folder
# open http://localhost:8000/dropzone/
```

`?embed=1` hides the heading and hint.

## Use it

`dropzone.js` is the whole component: one file, no dependencies.

```html
<script src="dropzone.js"></script>
<celrift-dropzone></celrift-dropzone>
```

Or install via the shadcn CLI:

```sh
npx shadcn add brajesh31-dev/CelRift-UI/dropzone
```

| attribute | what it sets | default |
|---|---|---|
| `label` | Prompt shown inside the drop box | Drop file here |
| `accept` | File input accept filter | any |

- **Event:** listens on `change`.
- **Sound effects:** ゴゴゴゴ on drag-over, ドゴォン!! on drop.

## Interaction and event handling

The change event contains `{ name, file, simulated }`. Real selections provide the original File object; demo selections have a null file and `simulated: true`. The legacy `file` property remains the filename, and `selectedFile` stores the real File. The accept attribute filters actual selected or dropped files, with a `fileerror` event for mismatches. This is client-side filtering only; any application that uploads files must enforce its own server-side validation. No file is uploaded by the component.
