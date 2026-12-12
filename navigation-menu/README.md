# Navigation Menu

Select a navigation destination.

## Local demo

From the repository root, run `python3 -m http.server 8000` and open `http://localhost:8000/navigation-menu/`. Use `?embed=1` for the minimal demo. The standalone script has no runtime dependencies; the development package is private.

## Usage

~~~html
<script src="navigation-menu.js"></script>
<celrift-navigation-menu></celrift-navigation-menu>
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
