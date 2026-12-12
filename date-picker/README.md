# Date Picker

Native date selection with value and disabled state.

## Local demo

From the repository root, run `python3 -m http.server 8000` and open `http://localhost:8000/date-picker/`. Use `?embed=1` for the minimal demo. The standalone script has no runtime dependencies; the development package is private.

## Usage

~~~html
<script src="date-picker.js"></script>
<celrift-date-picker value="2026-12-13"></celrift-date-picker>
~~~

## API

| Surface | Names |
|---|---|
| Observed attributes | `value`, `disabled`, `label` |
| Properties | `value`, `disabled` |
| Methods | — |
| Events | `input`, `change` |

~~~ts
value: string; disabled: boolean;
~~~

Custom events are emitted from the host. Native controls retain keyboard semantics. Motion respects reduced-motion settings. Customize `--celrift-ink`, `--celrift-card` and `--celrift-soft`. Read the [MIT license](../LICENSE) and [notice](../NOTICE.md). This is a development preview, not a stable published package.
