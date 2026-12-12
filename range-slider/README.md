# Range Slider

Two native keyboard-operable range inputs with constrained bounds.

## Local demo

From the repository root, run `python3 -m http.server 8000` and open `http://localhost:8000/range-slider/`. Use `?embed=1` for the minimal demo. The standalone script has no runtime dependencies; the development package is private.

## Usage

~~~html
<script src="range-slider.js"></script>
<celrift-range-slider></celrift-range-slider>
~~~

## API

| Surface | Names |
|---|---|
| Observed attributes | `low`, `high`, `disabled` |
| Properties | `low`, `high` |
| Methods | — |
| Events | `input`, `change` |

~~~ts
low: number; high: number;
~~~

Custom events are emitted from the host. Native controls retain keyboard semantics. Motion respects reduced-motion settings. Customize `--celrift-ink`, `--celrift-card` and `--celrift-soft`. Read the [MIT license](../LICENSE) and [notice](../NOTICE.md). This is a development preview, not a stable published package.
