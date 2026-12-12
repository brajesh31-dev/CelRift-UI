# Breadcrumb

Slotted breadcrumb links with a labelled navigation landmark.

## Local demo

From the repository root, run `python3 -m http.server 8000` and open `http://localhost:8000/breadcrumb/`. Use `?embed=1` for the minimal demo. The standalone script has no runtime dependencies; the development package is private.

## Usage

~~~html
<script src="breadcrumb.js"></script>
<celrift-breadcrumb><a href="#home">Home</a> / <a href="#library">Library</a> / <span aria-current="page">Component</span></celrift-breadcrumb>
~~~

## API

| Surface | Names |
|---|---|
| Observed attributes | — |
| Properties | — |
| Methods | — |
| Events | — |

Custom events are emitted from the host. Native controls retain keyboard semantics. Motion respects reduced-motion settings. Customize `--celrift-ink`, `--celrift-card` and `--celrift-soft`. Read the [MIT license](../LICENSE) and [notice](../NOTICE.md). This is a development preview, not a stable published package.
