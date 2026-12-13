# Component API reference

Source-derived integration surface for the current preview. The observed attributes are those declared for dynamic updates; other initial markup attributes are described in the individual guides. Properties/methods are selected implementation entry points, not every internal member or a stable-release guarantee. Events are observed or documented interaction events; the inventory test checks surface presence, not all event semantics. All 60 components use the celrift- prefix. See the individual guides for detailed arguments and examples.

| Component | Observed attributes | Selected properties | Methods | Events | Constraints |
| --- | --- | --- | --- | --- | --- | --- |
| [button](../button/README.md) | `disabled` | `primary`, `disabled` | `click`, `done` | `click` | variant controls the initial presentation; done(hold) is explicit visual completion. |
| [toggle](../toggle/README.md) | `checked`, `disabled`, `label`, `value` | `checked`, `disabled`, `value` | `flip` | `change` | Boolean checked state; default form value on. |
| [slider](../slider/README.md) | `value`, `min`, `max`, `step`, `disabled`, `label`, `unit` | `value`, `valueAsNumber`, `disabled` | — | `input`, `change` | String value and numeric valueAsNumber; native range constraints. |
| [checkbox](../checkbox/README.md) | `checked`, `disabled`, `value`, `label` | `checked`, `disabled`, `value` | — | `change` | Checked and unchecked affect submitted value. |
| [radio](../radio/README.md) | `value`, `disabled`, `label` | `value`, `disabled` | — | `change` | Value selects matching option; read component guide for children. |
| [input](../input/README.md) | `value`, `placeholder`, `disabled`, `label` | `value`, `disabled` | — | `input`, `change` | Text value; never infer validity from effects. |
| [tabs](../tabs/README.md) | `selected`, `label` | `selected`, `value` | `go` | `change` | Zero-based selected index; application owns panels. |
| [progress](../progress/README.md) | `value`, `label`, `demo` | `value`, `done` | `set`, `reset` | `celrift:done` | Normalized 0–1; done is a boolean getter, not button.done(). |
| [rating](../rating/README.md) | `value`, `disabled`, `label` | `value`, `disabled` | `set` | `change` | Integer 0–5. |
| [toast](../toast/README.md) | — | `open` | `show`, `hide` | — | Duration zero supports persistent notification. |
| [tooltip](../tooltip/README.md) | `text`, `label` | `open` | `show`, `hide` | — | Transient hint; show(false) closes. |
| [dropzone](../dropzone/README.md) | `label`, `accept` | — | `selectFile`, `reset`, `dropFile` | `change`, `fileerror` | Local file only; change detail contains name, file and simulated; no upload. |
| [command](../command/README.md) | — | — | `cutIn`, `close`, `execute` | `execute` | Demo action execution; application handles command item. |
| [agent-status](../agent-status/README.md) | `state` | `state` | `runTurn`, `setState` | `statechange` | idle/thinking/tool/streaming/done; demo only. |
| [select](../select/README.md) | `value`, `placeholder`, `disabled` | `value`, `disabled` | `openMenu`, `close`, `pick` | `change` | String option value; options supplied as children. |
| [pull-refresh](../pull-refresh/README.md) | — | — | `simulatePull` | `refresh` | Demo count; no server refresh. |
| [swipe-deck](../swipe-deck/README.md) | — | — | `flick` | `swipe` | Direction ±1; event includes index and copied card. |
| [stepper](../stepper/README.md) | `value`, `min`, `max`, `disabled`, `label` | `value`, `min`, `max` | `step` | `change` | Integer clamped to bounds; change detail value and prev. |
| [copy](../copy/README.md) | `value`, `label` | `value`, `label` | `copy` | `copy`, `copyerror` | Async clipboard operation can fail. |
| [accordion](../accordion/README.md) | `open`, `heading` | `isOpen` | `toggle`, `open`, `close` | `toggle` | Toggle detail open; dynamic heading. |
| [segmented](../segmented/README.md) | `value`, `label` | `items`, `value` | `select` | `change` | Select by index or set matching value; initial options from markup. |
| [composer](../composer/README.md) | `placeholder` | — | `send`, `simulateSend` | `send` | Text and simulated flag; no AI or network service. |
| [otp](../otp/README.md) | — | — | `clearAll`, `simulateCombo`, `runDigits` | `complete` | Four-digit demo code; not authentication or secure storage. |
| [dialog](../dialog/README.md) | `heading`, `open` | — | `open`, `close` | `open`, `close` | Nonmodal; close detail reason; no focus trap. |
| [hold-button](../hold-button/README.md) | `label`, `done-label`, `disabled` | — | `reset`, `simulateCharge` | `confirm` | Hold interaction; confirmation is not business authorization. |
| [star-rating](../star-rating/README.md) | `value`, `disabled`, `label` | `value` | `rate` | `change` | Integer 0–5. |
| [notify-stack](../notify-stack/README.md) | — | — | `incoming`, `dismissOne`, `clearAll` | `clear` | Simulated notifications, not a messaging backend. |
| [popover](../popover/README.md) | `label` | — | `open`, `close` | `action`, `toggle` | Action label and open state in event detail. |
| [sortable](../sortable/README.md) | — | — | `simulateSwap` | `reorder` | Demo items, from/to indices; keyboard/pointer reorder. |
| [dial](../dial/README.md) | `value`, `label` | `value` | `setValue`, `simulateOverdrive` | `change` | 0–2 in 0.1 increments. |
| [breadcrumb](../breadcrumb/README.md) | — | — | — | — | Slotted breadcrumb links with a labelled navigation landmark. |
| [pagination](../pagination/README.md) | `page`, `total` | `page`, `total` | — | `change` | Bounded page navigation with previous and next controls. |
| [avatar](../avatar/README.md) | `name` | — | — | — | Initials avatar with an accessible display name. |
| [badge](../badge/README.md) | — | — | — | — | Compact slotted status badge. |
| [card](../card/README.md) | — | — | — | — | Slotted content card with a distinct heading. |
| [alert](../alert/README.md) | — | — | `show` | `dismiss` | Dismissible status alert with a programmatic show method. |
| [navigation-menu](../navigation-menu/README.md) | `value`, `items` | `value`, `items` | — | `change` | Select a navigation destination. |
| [sidebar](../sidebar/README.md) | `open` | `open` | — | `toggle` | Expandable sidebar with slotted links. |
| [dock](../dock/README.md) | `value`, `items` | `value`, `items` | — | `change` | Compact animated application switcher. |
| [bottom-navigation](../bottom-navigation/README.md) | `value`, `items` | `value`, `items` | — | `change` | Responsive bottom navigation with active destination. |
| [data-table](../data-table/README.md) | `rows` | `rows` | — | `sort` | Sortable two-column table with configurable string pairs. |
| [timeline](../timeline/README.md) | — | — | — | — | Ordered timeline with slotted list items. |
| [stat-counter](../stat-counter/README.md) | `value`, `label` | `value` | — | — | Formatted numeric display that animates on updates. |
| [drawer](../drawer/README.md) | — | `open` | `show`, `close` | `toggle` | Native modal side drawer with Escape and focus restoration. |
| [skeleton](../skeleton/README.md) | — | — | — | — | Decorative loading placeholder; provide a separate accessible loading label. |
| [spinner](../spinner/README.md) | `label` | — | — | — | Accessible loading status with a reduced-motion fallback. |
| [hover-card](../hover-card/README.md) | — | `open` | — | `toggle` | Disclosure card usable with keyboard and touch. |
| [context-menu](../context-menu/README.md) | — | `open` | `show`, `close` | `action` | Context menu with keyboard navigation and action events. |
| [date-picker](../date-picker/README.md) | `value`, `disabled`, `label` | `value`, `disabled` | — | `input`, `change` | Native date selection with value and disabled state. |
| [color-picker](../color-picker/README.md) | `value`, `disabled`, `label` | `value`, `disabled` | — | `input`, `change` | Native color selection with input and change events. |
| [combobox](../combobox/README.md) | `value`, `disabled`, `label` | `value`, `disabled` | — | `input`, `change` | Editable native suggestion field with browser-provided suggestions. |
| [textarea](../textarea/README.md) | `value`, `disabled`, `label` | `value`, `disabled` | — | `input`, `change` | Multiline input with controlled value and disabled state. |
| [range-slider](../range-slider/README.md) | `low`, `high`, `disabled` | `low`, `high` | — | `input`, `change` | Two native keyboard-operable range inputs with constrained bounds. |
| [tag-input](../tag-input/README.md) | `tags` | `tags` | `add` | `change` | Add and remove unique tags with keyboard support. |
| [animated-text](../animated-text/README.md) | — | — | `replay` | — | Replayable text entrance without changing accessible text. |
| [morphing-card](../morphing-card/README.md) | `expanded` | `expanded` | — | `toggle` | Expandable card with animated shape and semantic disclosure. |
| [spotlight](../spotlight/README.md) | — | — | — | — | Pointer-following decorative light with static reduced-motion appearance. |
| [particle-field](../particle-field/README.md) | — | `playing` | — | `toggle` | Opt-in bounded particle animation with pause and reduced-motion support. |
| [magnetic-button](../magnetic-button/README.md) | `disabled` | `disabled` | — | `activate` | Native button with bounded pointer attraction and keyboard activation. |
| [animated-carousel](../animated-carousel/README.md) | `items`, `index` | `items`, `index` | — | `change` | User-controlled carousel with keyboard navigation and no autoplay. |

## Example verification

Use a local source checkout and the browser tests. Button click and explicit completion, slider native input and numeric state, progress completion, file chooser, form behavior and other interaction scenarios are covered by the existing suites. The new browser contract test inspects each registered constructor, legacy alias, declared observed attributes, properties and methods. It additionally exercises selected state/event examples. It does not certify every method, payload, compatibility mode or third-party integration. No public package is offered; retain [provenance and notice requirements](../NOTICE.md).

## Common API (all components)

focusControl(options?: FocusOptions): boolean focuses the first eligible rendered keyboard target and returns whether focus succeeded. It never activates a control. Every rendered top-level surface exposes the surface CSS part in addition to component-specific parts. The hidden attribute suppresses display and focus. See [component system](COMPONENT-SYSTEM.md).

See [classic choreography for expanded components](CLASSIC-CHOREOGRAPHY.md) for the motion profiles, shared visual tokens and automated checks.

See [TypeScript and public API](TYPESCRIPT-API.md) for typed event payloads, element inference and engine types.
