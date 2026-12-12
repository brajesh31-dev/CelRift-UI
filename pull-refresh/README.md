# Pull-to-Refresh

A feed header that stretches into one elastic liquid silhouette when pulled down, snapping back with surrounding water splashes.

One of thirty standalone custom-element files in this repo — zero dependencies, shared fixed effects canvas, respects `prefers-reduced-motion`, themed via `--celrift-*` CSS variables.

## Run it

```sh
python3 -m http.server 8000     # from the repo folder
# open http://localhost:8000/pull-refresh/
```

`?embed=1` hides the heading and hint.

## Use it

`pull-refresh.js` is the whole component: one file, no dependencies.

```html
<script src="pull-refresh.js"></script>
<celrift-pull-refresh></celrift-pull-refresh>
```

Or install via the shadcn CLI:

```sh
npx shadcn add brajesh31-dev/CelRift-UI/pull-refresh
```

- **Event:** listens on `refresh`.
- **Sound effects:** バシャッ! surrounding liquid splash burst on release.

## Interaction contract

- A completed pull beyond the threshold emits one `refresh` event with `{ count }`. Pointer cancellation or lost capture does not refresh.
- The native simulation button is keyboard-accessible and ignores overlapping simulation requests. With reduced motion it refreshes immediately.
- The live status announces completion. This is a sample feed; no remote data is fetched. Detaching the component cancels a pending simulation.
