# Combo-Chain OTP

A 4-digit PIN/OTP input where every digit escalates a combo chain with lightning links into a full-row finisher.

One of thirty standalone custom-element files in this repo — zero dependencies, shared fixed effects canvas, respects `prefers-reduced-motion`, themed via `--celrift-*` CSS variables.

## Run it

```sh
python3 -m http.server 8000     # from the repo folder
# open http://localhost:8000/otp/
```

`?embed=1` hides the heading and hint.

## Use it

`otp.js` is the whole component: one file, no dependencies.

```html
<script src="otp.js"></script>
<celrift-otp></celrift-otp>
```

Or install via the shadcn CLI:

```sh
npx shadcn add brajesh31-dev/CelRift-UI/otp
```

- **Event:** listens on `complete`.
- **Sound effects:** カッ! stamp hits, バチッ! lightning links, ドン! 4-hit finisher.

## Interaction and event handling

Pasting fewer than four digits fills only the supplied digits, starting at the focused cell. Four digits replace the entire code. Editing cancels stale completion effects; arrow keys navigate the cells. The complete event indicates that four digits were entered, not that a code has been authenticated. The built-in combo is a demonstration only.
