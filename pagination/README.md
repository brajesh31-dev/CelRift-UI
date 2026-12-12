# Pagination

Bounded page navigation with previous and next controls.

## Local demo

From the repository root, run `python3 -m http.server 8000` and open `http://localhost:8000/pagination/`. Use `?embed=1` for the minimal demo. The standalone script has no runtime dependencies; the development package is private.

## Usage

~~~html
<script src="pagination.js"></script>
<celrift-pagination page="2" total="5"></celrift-pagination>
~~~

## API

| Surface | Names |
|---|---|
| Observed attributes | `page`, `total` |
| Properties | `page`, `total` |
| Methods | — |
| Events | `change` |

~~~ts
page: number; readonly total: number;
~~~

Custom events are emitted from the host. Native controls retain keyboard semantics. Motion respects reduced-motion settings. Customize `--celrift-ink`, `--celrift-card` and `--celrift-soft`. Read the [MIT license](../LICENSE) and [notice](../NOTICE.md). This is a development preview, not a stable published package.
