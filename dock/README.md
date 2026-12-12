# Dock

Compact animated application switcher.

## Local demo

From the repository root, run `python3 -m http.server 8000` and open `http://localhost:8000/dock/`. Use `?embed=1` for the minimal demo. The standalone script has no runtime dependencies; the development package is private.

## Usage

~~~html
<script src="dock.js"></script>
<celrift-dock></celrift-dock>
~~~

## API

| Surface | Names |
|---|---|
| Observed attributes | `value` |
| Properties | `value` |
| Methods | — |
| Events | `change` |

~~~ts
value: string;
~~~

Custom events are emitted from the host. Native controls retain keyboard semantics. Motion respects reduced-motion settings. Customize `--celrift-ink`, `--celrift-card` and `--celrift-soft`. Read the [MIT license](../LICENSE) and [notice](../NOTICE.md). This is a development preview, not a stable published package.
