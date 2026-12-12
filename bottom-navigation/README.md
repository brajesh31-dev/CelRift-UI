# Bottom Navigation

Responsive bottom navigation with active destination.

## Local demo

From the repository root, run `python3 -m http.server 8000` and open `http://localhost:8000/bottom-navigation/`. Use `?embed=1` for the minimal demo. The standalone script has no runtime dependencies; the development package is private.

## Usage

~~~html
<script src="bottom-navigation.js"></script>
<celrift-bottom-navigation></celrift-bottom-navigation>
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
