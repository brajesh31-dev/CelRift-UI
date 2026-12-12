# Swipe Card Deck

A draggable card stack with dry-brush smear fangs and curling cel wind ribbons on flick.

One of thirty standalone custom-element files in this repo — zero dependencies, shared fixed effects canvas, respects `prefers-reduced-motion`, themed via `--celrift-*` CSS variables.

## Run it

```sh
python3 -m http.server 8000     # from the repo folder
# open http://localhost:8000/swipe-deck/
```

`?embed=1` hides the heading and hint.

## Use it

`swipe-deck.js` is the whole component: one file, no dependencies.

```html
<script src="swipe-deck.js"></script>
<celrift-swipe-deck></celrift-swipe-deck>
```

Or install via the shadcn CLI:

```sh
npx shadcn add brajesh31-dev/CelRift-UI/swipe-deck
```

- **Event:** listens on `swipe`.
- **Sound effects:** ヒュン! dry-brush smear throw + wind ribbons.

## Interaction contract

- Arrow Left/Right and the two native buttons advance the sample deck. `flick(-1)` and `flick(1)` are supported; other directions are ignored.
- A canceled pointer gesture does not change the card. Only the current card is exposed to assistive technology, with its identity announced on change.
- `swipe` supplies `{ dir, index, card }`, where `card` is a copy of the newly displayed sample card. Reduced motion skips the flying card animation.
