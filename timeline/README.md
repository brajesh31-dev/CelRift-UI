# Timeline

Ordered timeline with slotted list items.

## Local demo

From the repository root, run `python3 -m http.server 8000` and open `http://localhost:8000/timeline/`. Use `?embed=1` for the minimal demo. The standalone script has no runtime dependencies; the development package is private.

## Usage

~~~html
<script src="timeline.js"></script>
<celrift-timeline><li>Plan</li><li>Build</li><li>Verify</li></celrift-timeline>
~~~

## API

| Surface | Names |
|---|---|
| Observed attributes | — |
| Properties | — |
| Methods | — |
| Events | — |

Custom events are emitted from the host. Native controls retain keyboard semantics. Motion respects reduced-motion settings. Customize `--celrift-ink`, `--celrift-card` and `--celrift-soft`. Read the [MIT license](../LICENSE) and [notice](../NOTICE.md). This is a development preview, not a stable published package.
