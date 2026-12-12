# Particle Field

Opt-in bounded particle animation with pause and reduced-motion support.

## Local demo

From the repository root, run `python3 -m http.server 8000` and open `http://localhost:8000/particle-field/`. Use `?embed=1` for the minimal demo. The standalone script has no runtime dependencies; the development package is private.

## Usage

~~~html
<script src="particle-field.js"></script>
<celrift-particle-field></celrift-particle-field>
~~~

## API

| Surface | Names |
|---|---|
| Observed attributes | — |
| Properties | `playing` |
| Methods | — |
| Events | `toggle` |

~~~ts
playing: boolean;
~~~

Custom events are emitted from the host. Native controls retain keyboard semantics. Motion respects reduced-motion settings. Customize `--celrift-ink`, `--celrift-card` and `--celrift-soft`. Read the [MIT license](../LICENSE) and [notice](../NOTICE.md). This is a development preview, not a stable published package.
