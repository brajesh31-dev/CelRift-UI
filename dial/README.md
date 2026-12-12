# Overdrive Tachometer Dial

A draggable overdrive dial whose needle shakes harder with live sparks and lightning as RPM climbs, detonating a massive Overdrive burst at MAX.

One of thirty standalone custom-element files in this repo — zero dependencies, shared fixed effects canvas, respects `prefers-reduced-motion`, themed via `--celrift-*` CSS variables.

## Run it

```sh
python3 -m http.server 8000     # from the repo folder
# open http://localhost:8000/dial/
```

`?embed=1` hides the heading and hint.

## Use it

`dial.js` is the whole component: one file, no dependencies.

```html
<script src="dial.js"></script>
<celrift-dial value="0.4"></celrift-dial>
```

Or install via the shadcn CLI:

```sh
npx shadcn add brajesh31-dev/CelRift-UI/dial
```

| attribute | what it sets | default |
|---|---|---|
| `value` | Numeric level from 0.0 to 2.0 | 0.4 |

- **Event:** listens on `change`.
- **Sound effects:** ビュン! whip smear, ブォン!! turbo redline, ドドド!! massive Overdrive burst.

## Interaction and state handling

The initial value and live value and label attributes are supported. Arrow keys adjust by 0.1, PageUp/PageDown by 0.5, and Home/End select 0/2. Lost pointer capture stops scrubbing. Reduced motion suppresses sustained heat effects and settles the needle immediately.
