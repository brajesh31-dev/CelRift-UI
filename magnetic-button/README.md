# Magnetic Button

Native button with bounded pointer attraction and keyboard activation.

## Local demo

From the repository root, run `python3 -m http.server 8000` and open `http://localhost:8000/magnetic-button/`. Use `?embed=1` for the minimal demo. The standalone script has no runtime dependencies; the development package is private.

## Usage

~~~html
<script src="magnetic-button.js"></script>
<celrift-magnetic-button>Launch</celrift-magnetic-button>
~~~

## API

| Surface | Names |
|---|---|
| Observed attributes | `disabled` |
| Properties | `disabled` |
| Methods | — |
| Events | `activate` |

~~~ts
disabled: boolean;
~~~

Custom events are emitted from the host. Native controls retain keyboard semantics. Motion respects reduced-motion settings. Customize `--celrift-ink`, `--celrift-card` and `--celrift-soft`. Read the [MIT license](../LICENSE) and [notice](../NOTICE.md). This is a development preview, not a stable published package.
