# Stat Counter

Formatted numeric display that animates on updates.

## Local demo

From the repository root, run `python3 -m http.server 8000` and open `http://localhost:8000/stat-counter/`. Use `?embed=1` for the minimal demo. The standalone script has no runtime dependencies; the development package is private.

## Usage

~~~html
<script src="stat-counter.js"></script>
<celrift-stat-counter value="42" label="Projects"></celrift-stat-counter>
~~~

## API

| Surface | Names |
|---|---|
| Observed attributes | `value`, `label` |
| Properties | `value` |
| Methods | — |
| Events | — |

~~~ts
value: number;
~~~

Custom events are emitted from the host. Native controls retain keyboard semantics. Motion respects reduced-motion settings. Customize `--celrift-ink`, `--celrift-card` and `--celrift-soft`. Read the [MIT license](../LICENSE) and [notice](../NOTICE.md). This is a development preview, not a stable published package.
