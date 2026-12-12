# Sidebar

Expandable sidebar with slotted links.

## Local demo

From the repository root, run `python3 -m http.server 8000` and open `http://localhost:8000/sidebar/`. Use `?embed=1` for the minimal demo. The standalone script has no runtime dependencies; the development package is private.

## Usage

~~~html
<script src="sidebar.js"></script>
<celrift-sidebar><a href="#overview">Overview</a><a href="#projects">Projects</a></celrift-sidebar>
~~~

## API

| Surface | Names |
|---|---|
| Observed attributes | `open` |
| Properties | `open` |
| Methods | — |
| Events | `toggle` |

~~~ts
open: boolean;
~~~

Custom events are emitted from the host. Native controls retain keyboard semantics. Motion respects reduced-motion settings. Customize `--celrift-ink`, `--celrift-card` and `--celrift-soft`. Read the [MIT license](../LICENSE) and [notice](../NOTICE.md). This is a development preview, not a stable published package.
