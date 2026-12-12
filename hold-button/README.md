# Power-Charge Hold Button

A hold-to-confirm button with inward suction speed lines, levitating 3D rocks, pink stress cracks, and a giga shatter burst.

One of thirty standalone custom-element files in this repo — zero dependencies, shared fixed effects canvas, respects `prefers-reduced-motion`, themed via `--celrift-*` CSS variables.

## Run it

```sh
python3 -m http.server 8000     # from the repo folder
# open http://localhost:8000/hold-button/
```

`?embed=1` hides the heading and hint.

## Use it

`hold-button.js` is the whole component: one file, no dependencies.

```html
<script src="hold-button.js"></script>
<celrift-hold-button label="Hold to deploy" done-label="Deployed"></celrift-hold-button>
```

Or install via the shadcn CLI:

```sh
npx shadcn add brajesh31-dev/CelRift-UI/hold-button
```

| attribute | what it sets | default |
|---|---|---|
| `label` | Idle button label | Hold to confirm |
| `done-label` | Label shown after charge completes | Confirmed |

- **Event:** listens on `confirm`.
- **Sound effects:** ギギギ... suction charge, ズバァン!! shockwave shatter burst.

## Interaction and state handling

Press and hold Space or Enter to confirm, just as with pointer input. Releasing early, losing focus or pointer capture, or pressing Escape cancels an unfinished hold. The disabled attribute prevents both manual and simulated charge. Labels update dynamically. The explicit simulation button remains a demonstration and can emit confirm; do not use this component as a security or authorization boundary.
