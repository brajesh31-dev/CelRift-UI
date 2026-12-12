# Select Dropdown

A dropdown that slices open along the seam with a katana crescent, fans out on smear frames, and claps shut with a smoke ring.

One of thirty standalone custom-element files in this repo — zero dependencies, shared fixed effects canvas, respects `prefers-reduced-motion`, themed via `--celrift-*` CSS variables.

## Run it

```sh
python3 -m http.server 8000     # from the repo folder
# open http://localhost:8000/select/
```

`?embed=1` hides the heading and hint.

## Use it

`select.js` is the whole component: one file, no dependencies.

```html
<script src="select.js"></script>
<celrift-select placeholder="Choose model"><option value="flash">Flash</option><option value="pro">Pro</option><option value="ultra">Ultra</option></celrift-select>
```

Or install via the shadcn CLI:

```sh
npx shadcn add brajesh31-dev/CelRift-UI/select
```

| attribute | what it sets | default |
|---|---|---|
| `placeholder` | Placeholder label before a choice is picked | Choose… |
| `value` | Currently selected option value |  |

- **Event:** listens on `change`.
- **Sound effects:** シュパッ! seam slash, パタパタ cascade, パチン! snap pick.

## Form lifecycle and accessibility

The `value`, `placeholder` and `disabled` attributes update after connection. Initial selected options and form reset are supported; unknown values are omitted from form submission. Arrow keys open the menu, arrows navigate options, Enter selects, and Escape closes and restores focus. Closed menus are inert. Reduced-motion mode opens and closes without the animation delay. Disabled fieldsets disable the trigger.
