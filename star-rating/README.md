# Combo-Slash Star Rating

A 5-star combo rating pill with wind-charge hover, a chained hot-pink Z-slash across stars, and a Gainax cross-nova gleam on 5.

One of thirty standalone custom-element files in this repo — zero dependencies, shared fixed effects canvas, respects `prefers-reduced-motion`, themed via `--celrift-*` CSS variables.

## Run it

```sh
python3 -m http.server 8000     # from the repo folder
# open http://localhost:8000/star-rating/
```

`?embed=1` hides the heading and hint.

## Use it

`star-rating.js` is the whole component: one file, no dependencies.

```html
<script src="star-rating.js"></script>
<celrift-star-rating value="0"></celrift-star-rating>
```

Or install via the shadcn CLI:

```sh
npx shadcn add brajesh31-dev/CelRift-UI/star-rating
```

| attribute | what it sets | default |
|---|---|---|
| `value` | Selected star count (0–5) | 0 |

- **Event:** listens on `change`.
- **Sound effects:** シャキン! Z-slash chain, キラァン!! 5-star cross-nova.

## Interaction and state handling

The value and label attributes update after connection. Selection is committed before the change event, and native form submission, reset, disabled fieldsets and state restoration are supported. Arrow keys navigate between stars. Programmatic value assignment is quiet; reduced motion skips the animated selection sequence.
