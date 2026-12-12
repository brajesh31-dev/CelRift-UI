# AI Agent Status

A live AI agent status pill cycling from thinking aura to CelRift lightning tool calls, streaming speed-lines, and sparkle done.

One of thirty standalone custom-element files in this repo — zero dependencies, shared fixed effects canvas, respects `prefers-reduced-motion`, themed via `--celrift-*` CSS variables.

## Run it

```sh
python3 -m http.server 8000     # from the repo folder
# open http://localhost:8000/agent-status/
```

`?embed=1` hides the heading and hint.

## Use it

`agent-status.js` is the whole component: one file, no dependencies.

```html
<script src="agent-status.js"></script>
<celrift-agent-status state="idle"></celrift-agent-status>
```

Or install via the shadcn CLI:

```sh
npx shadcn add brajesh31-dev/CelRift-UI/agent-status
```

| attribute | what it sets | default |
|---|---|---|
| `state` | idle | thinking | tool | streaming | done | idle |

- **Event:** listens on `statechange`.
- **Sound effects:** ゴゴゴゴ thinking, バチッ! tool call, シュババ streaming, キラッ! done.

## Interaction and event handling

State assignment before connection is supported. Invalid attribute values fall back to idle; invalid property values are ignored. Setting state explicitly cancels the demonstration sequence, and disconnecting cancels its pending updates. Reduced motion suppresses continuous status effects. The demo sequence is illustrative, not evidence of actual AI execution.
