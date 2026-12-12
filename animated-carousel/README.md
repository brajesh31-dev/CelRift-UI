# Animated Carousel

User-controlled carousel with keyboard navigation and no autoplay.

## Local demo

From the repository root, run `python3 -m http.server 8000` and open `http://localhost:8000/animated-carousel/`. Use `?embed=1` for the minimal demo. The standalone script has no runtime dependencies; the development package is private.

## Usage

~~~html
<script src="animated-carousel.js"></script>
<celrift-animated-carousel></celrift-animated-carousel>
~~~

## API

| Surface | Names |
|---|---|
| Observed attributes | `items`, `index` |
| Properties | `items`, `index` |
| Methods | — |
| Events | `change` |

~~~ts
items: string[]; index: number;
~~~

Custom events are emitted from the host. Native controls retain keyboard semantics. Motion respects reduced-motion settings. Customize `--celrift-ink`, `--celrift-card` and `--celrift-soft`. Read the [MIT license](../LICENSE) and [notice](../NOTICE.md). This is a development preview, not a stable published package.
