# Bottom Navigation

Responsive bottom navigation with active destination.

## Local demo

From the repository root, run `python3 -m http.server 8000` and open `http://localhost:8000/bottom-navigation/`. Use `?embed=1` for the minimal demo. The standalone script has no runtime dependencies; the development package is private.

## Usage

~~~html
<script src="bottom-navigation.js"></script>
<celrift-bottom-navigation></celrift-bottom-navigation>
~~~

## API

| Surface | Names |
|---|---|
| Observed attributes | `value`, `items` |
| Properties | `value`, `items` |
| Methods | — |
| Events | `change` |

~~~ts
value: string;
items: Array<{ value: string; label: string }>;
~~~

Custom events are emitted from the host. Native controls retain keyboard semantics. Motion respects reduced-motion settings. Customize `--celrift-ink`, `--celrift-card` and `--celrift-soft`. Read the [MIT license](../LICENSE) and [notice](../NOTICE.md). This is a development preview, not a stable published package.

## Configure destinations

Assign an array of up to 30 items to the host's `items` property, or supply the same JSON in its `items` attribute. Each item has a nonempty string `value` and `label`; duplicate values and malformed items are ignored. Missing, malformed or empty choices fall back to Home, Library and Settings. Selection uses the first valid item if the requested value is absent. Labels are rendered as text, not markup. A user selection emits one `change` event; programmatic updates do not emit a user change.

~~~js
const nav = document.querySelector('celrift-bottom-navigation');
nav.items = [{ value: 'overview', label: 'Overview' }, { value: 'projects', label: 'Projects' }];
nav.value = 'projects';
~~~
