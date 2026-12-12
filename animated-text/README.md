# Animated Text

Replayable text entrance without changing accessible text.

## Local demo

From the repository root, run `python3 -m http.server 8000` and open `http://localhost:8000/animated-text/`. Use `?embed=1` for the minimal demo. The standalone script has no runtime dependencies; the development package is private.

## Usage

~~~html
<script src="animated-text.js"></script>
<celrift-animated-text>Build in motion</celrift-animated-text>
~~~

## API

| Surface | Names |
|---|---|
| Observed attributes | — |
| Properties | — |
| Methods | `replay` |
| Events | — |

~~~ts
replay(): void;
~~~

Custom events are emitted from the host. Native controls retain keyboard semantics. Motion respects reduced-motion settings. Customize `--celrift-ink`, `--celrift-card` and `--celrift-soft`. Read the [MIT license](../LICENSE) and [notice](../NOTICE.md). This is a development preview, not a stable published package.
