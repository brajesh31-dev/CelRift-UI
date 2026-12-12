# Morphing Card

Expandable card with animated shape and semantic disclosure.

## Local demo

From the repository root, run `python3 -m http.server 8000` and open `http://localhost:8000/morphing-card/`. Use `?embed=1` for the minimal demo. The standalone script has no runtime dependencies; the development package is private.

## Usage

~~~html
<script src="morphing-card.js"></script>
<celrift-morphing-card><strong slot="heading">CelRift project</strong><p>Additional project details.</p></celrift-morphing-card>
~~~

## API

| Surface | Names |
|---|---|
| Observed attributes | `expanded` |
| Properties | `expanded` |
| Methods | — |
| Events | `toggle` |

~~~ts
expanded: boolean;
~~~

Custom events are emitted from the host. Native controls retain keyboard semantics. Motion respects reduced-motion settings. Customize `--celrift-ink`, `--celrift-card` and `--celrift-soft`. Read the [MIT license](../LICENSE) and [notice](../NOTICE.md). This is a development preview, not a stable published package.
