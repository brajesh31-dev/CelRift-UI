# Context Menu

Context menu with keyboard navigation and action events.

## Local demo

From the repository root, run `python3 -m http.server 8000` and open `http://localhost:8000/context-menu/`. Use `?embed=1` for the minimal demo. The standalone script has no runtime dependencies; the development package is private.

## Usage

~~~html
<script src="context-menu.js"></script>
<celrift-context-menu></celrift-context-menu>
~~~

## API

| Surface | Names |
|---|---|
| Observed attributes | — |
| Properties | `open` |
| Methods | `show`, `close` |
| Events | `action` |

~~~ts
readonly open: boolean; show(): void; close(refocus?: boolean): void;
~~~

Custom events are emitted from the host. Native controls retain keyboard semantics. Motion respects reduced-motion settings. Customize `--celrift-ink`, `--celrift-card` and `--celrift-soft`. Read the [MIT license](../LICENSE) and [notice](../NOTICE.md). This is a development preview, not a stable published package.
