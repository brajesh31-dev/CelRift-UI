# Avatar

Initials avatar with an accessible display name.

## Local demo

From the repository root, run `python3 -m http.server 8000` and open `http://localhost:8000/avatar/`. Use `?embed=1` for the minimal demo. The standalone script has no runtime dependencies; the development package is private.

## Usage

~~~html
<script src="avatar.js"></script>
<celrift-avatar name="Sample User"></celrift-avatar>
~~~

## API

| Surface | Names |
|---|---|
| Observed attributes | `name` |
| Properties | — |
| Methods | — |
| Events | — |

Custom events are emitted from the host. Native controls retain keyboard semantics. Motion respects reduced-motion settings. Customize `--celrift-ink`, `--celrift-card` and `--celrift-soft`. Read the [MIT license](../LICENSE) and [notice](../NOTICE.md). This is a development preview, not a stable published package.
