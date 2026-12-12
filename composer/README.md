# Beam-Launch Composer

An AI prompt composer with lively keystroke pulses that ignites its send button into a vertical cel exhaust beam launch.

One of thirty standalone custom-element files in this repo — zero dependencies, shared fixed effects canvas, respects `prefers-reduced-motion`, themed via `--celrift-*` CSS variables.

## Run it

```sh
python3 -m http.server 8000     # from the repo folder
# open http://localhost:8000/composer/
```

`?embed=1` hides the heading and hint.

## Use it

`composer.js` is the whole component: one file, no dependencies.

```html
<script src="composer.js"></script>
<celrift-composer placeholder="Ask anything..."></celrift-composer>
```

Or install via the shadcn CLI:

```sh
npx shadcn add brajesh31-dev/CelRift-UI/composer
```

| attribute | what it sets | default |
|---|---|---|
| `placeholder` | Input placeholder text | Ask anything... |

- **Event:** listens on `send`.
- **Sound effects:** カタカタ typing pulses, ドーン!! rocket beam launch + smoke ring.

## Interaction and event handling

Empty or whitespace-only input never emits send. Enter during an IME composition is ignored. The submitted draft is cleared immediately; text entered during the outgoing animation is preserved. The explicit demo is available only when the draft is empty, and send event detail includes `simulated` alongside `text`. Application code must handle actual delivery.
