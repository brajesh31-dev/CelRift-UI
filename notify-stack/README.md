# CelRift Notification Stack

A toast stack where incoming alerts swoop in on corkscrew contrails and Clear All launches every card into tip-aligned bursts.

One of thirty standalone custom-element files in this repo — zero dependencies, shared fixed effects canvas, respects `prefers-reduced-motion`, themed via `--celrift-*` CSS variables.

## Run it

```sh
python3 -m http.server 8000     # from the repo folder
# open http://localhost:8000/notify-stack/
```

`?embed=1` hides the heading and hint.

## Use it

`notify-stack.js` is the whole component: one file, no dependencies.

```html
<script src="notify-stack.js"></script>
<celrift-notify-stack></celrift-notify-stack>
```

Or install via the shadcn CLI:

```sh
npx shadcn add brajesh31-dev/CelRift-UI/notify-stack
```

- **Event:** listens on `clear`.
- **Sound effects:** ヒュルル! incoming swoop, シュババ missile launch, ボンッ!! mid-air bursts.

## Interaction contract

- Notification rows are native dismissal buttons supporting Enter and Space. After dismissal, focus moves to the next available row or Incoming button.
- `incoming(label)` inserts text at the front, keeping a maximum of three sample notifications. A live status announces insertion and dismissal.
- Clear all emits `clear` once per nonempty stack. Controls are disabled during the normal-motion clear transition; reduced motion clears immediately. Detaching or interrupting an animation leaves a consistent visible stack.
