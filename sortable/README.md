# Mecha-Lock Sortable List

A direct drag-and-drop sortable list with 3D lift, live-tracking hot-pink target brackets, hop-smearing siblings, and a mecha exhaust lock slam.

One of thirty standalone custom-element files in this repo — zero dependencies, shared fixed effects canvas, respects `prefers-reduced-motion`, themed via `--celrift-*` CSS variables.

## Run it

```sh
python3 -m http.server 8000     # from the repo folder
# open http://localhost:8000/sortable/
```

`?embed=1` hides the heading and hint.

## Use it

`sortable.js` is the whole component: one file, no dependencies.

```html
<script src="sortable.js"></script>
<celrift-sortable></celrift-sortable>
```

Or install via the shadcn CLI:

```sh
npx shadcn add brajesh31-dev/CelRift-UI/sortable
```

- **Event:** listens on `reorder`.
- **Sound effects:** フワッ 3D lift, ガチャン!! mecha exhaust slot slam.

## Interaction contract

- Focus a row and use Arrow Up/Down; focus follows the moved item. A live status announces the new position.
- A canceled pointer gesture does not commit a reorder. Concurrent demo swaps and invalid indices are ignored.
- `reorder` supplies `{ items, from, to }`; `items` is a copy. Reduced motion commits a keyboard/demo reorder immediately. This component uses sample rows, not a persistent data store.
