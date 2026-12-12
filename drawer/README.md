# Drawer

Native modal side drawer with Escape and focus restoration.

## Local demo

From the repository root, run `python3 -m http.server 8000` and open `http://localhost:8000/drawer/`. Use `?embed=1` for the minimal demo. The standalone script has no runtime dependencies; the development package is private.

## Usage

~~~html
<script src="drawer.js"></script>
<celrift-drawer><h2>Details</h2><p>Drawer content</p></celrift-drawer>
~~~

## API

| Surface | Names |
|---|---|
| Observed attributes | — |
| Properties | `open` |
| Methods | `show`, `close` |
| Events | `toggle` |

~~~ts
readonly open: boolean; show(): void; close(): void;
~~~

Custom events are emitted from the host. Native controls retain keyboard semantics. Motion respects reduced-motion settings. Customize `--celrift-ink`, `--celrift-card` and `--celrift-soft`. Read the [MIT license](../LICENSE) and [notice](../NOTICE.md). This is a development preview, not a stable published package.
