# Combobox

Editable native suggestion field with browser-provided suggestions.

## Local demo

From the repository root, run `python3 -m http.server 8000` and open `http://localhost:8000/combobox/`. Use `?embed=1` for the minimal demo. The standalone script has no runtime dependencies; the development package is private.

## Usage

~~~html
<script src="combobox.js"></script>
<celrift-combobox></celrift-combobox>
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
