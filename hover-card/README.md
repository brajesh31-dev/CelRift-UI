# Hover Card

Disclosure card usable with keyboard and touch.

## Local demo

From the repository root, run `python3 -m http.server 8000` and open `http://localhost:8000/hover-card/`. Use `?embed=1` for the minimal demo. The standalone script has no runtime dependencies; the development package is private.

## Usage

~~~html
<script src="hover-card.js"></script>
<celrift-hover-card><p>Additional information is available with keyboard or touch.</p></celrift-hover-card>
~~~

## API

| Surface | Names |
|---|---|
| Observed attributes | — |
| Properties | `open` |
| Methods | — |
| Events | `toggle` |

~~~ts
open: boolean;
~~~

Custom events are emitted from the host. Native controls retain keyboard semantics. Motion respects reduced-motion settings. Customize `--celrift-ink`, `--celrift-card` and `--celrift-soft`. Read the [MIT license](../LICENSE) and [notice](../NOTICE.md). This is a development preview, not a stable published package.
