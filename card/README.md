# Card

Slotted content card with a distinct heading.

## Local demo

From the repository root, run `python3 -m http.server 8000` and open `http://localhost:8000/card/`. Use `?embed=1` for the minimal demo. The standalone script has no runtime dependencies; the development package is private.

## Usage

~~~html
<script src="card.js"></script>
<celrift-card><strong slot="heading">Project</strong><p>Build something great.</p></celrift-card>
~~~

## API

| Surface | Names |
|---|---|
| Observed attributes | — |
| Properties | — |
| Methods | — |
| Events | — |

Custom events are emitted from the host. Native controls retain keyboard semantics. Motion respects reduced-motion settings. Customize `--celrift-ink`, `--celrift-card` and `--celrift-soft`. Read the [MIT license](../LICENSE) and [notice](../NOTICE.md). This is a development preview, not a stable published package.
