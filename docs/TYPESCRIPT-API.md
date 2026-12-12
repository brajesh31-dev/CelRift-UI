# TypeScript and public API

CelRift-UI's browser entry and every standalone component subpath expose declarations. No additional runtime dependency is required. The package remains private and this guide describes a development preview, not a stable release.

## Component inference

~~~ts
import 'celrift-ui/pagination';
import type { CelRiftPaginationElement } from 'celrift-ui/pagination';

const pagination: CelRiftPaginationElement = document.createElement('celrift-pagination');
pagination.page = 2;
pagination.addEventListener('change', event => {
  console.log(event.detail.page);
});
~~~

The full entry registers all sixty tags. `document.createElement` and `document.querySelector` infer their exact element types after importing declarations. `focusControl(options)` is shared across all elements. DOM event overloads are retained; a typed listener may also be removed using the same function.

## Event payloads

The root package exports `CelRiftEventMap` and `CelRiftEventFor<Tag, Name>`. Native events are not custom events; the declared type intentionally reflects this distinction. Custom events with no supplied detail have null detail, and explicitly empty detail objects have no payload fields.

| Component | Event | Type |
| --- | --- | --- |
| button | `click` | `HTMLElementEventMap['click']` |
| toggle | `change` | `Event` |
| slider | `input` | `Event` |
| slider | `change` | `Event` |
| checkbox | `change` | `Event` |
| radio | `change` | `Event` |
| input | `input` | `Event` |
| input | `change` | `Event` |
| tabs | `change` | `CustomEvent<{ index: number; value: string; label: string }>` |
| progress | `celrift:done` | `CustomEvent<null>` |
| rating | `change` | `Event` |
| dropzone | `change` | `CustomEvent<{ name: string; file: File \| null; simulated: boolean }>` |
| dropzone | `fileerror` | `CustomEvent<{ reason: 'accept-mismatch'; name: string }>` |
| command | `execute` | `CustomEvent<{ item: { id: string; label: string; activeText: string } }>` |
| agent-status | `statechange` | `CustomEvent<{ state: CelRiftAgentState }>` |
| select | `change` | `CustomEvent<{ value: string }>` |
| pull-refresh | `refresh` | `CustomEvent<{ count: number }>` |
| swipe-deck | `swipe` | `CustomEvent<{ dir: number; index: number; card: { num: string; tag: string; note: string } }>` |
| stepper | `change` | `CustomEvent<{ value: number; prev: number }>` |
| copy | `copy` | `CustomEvent<{ value: string }>` |
| copy | `copyerror` | `CustomEvent<{ reason: 'clipboard-unavailable' }>` |
| accordion | `toggle` | `CustomEvent<{ open: boolean }>` |
| segmented | `change` | `CustomEvent<{ index: number; value: string }>` |
| composer | `send` | `CustomEvent<{ text: string; simulated: boolean }>` |
| otp | `complete` | `CustomEvent<{ code: string }>` |
| dialog | `open` | `CustomEvent<null>` |
| dialog | `close` | `CustomEvent<{ reason: string }>` |
| hold-button | `confirm` | `CustomEvent<null>` |
| star-rating | `change` | `CustomEvent<{ value: number }>` |
| notify-stack | `clear` | `CustomEvent<null>` |
| popover | `action` | `CustomEvent<{ action: string }>` |
| popover | `toggle` | `CustomEvent<{ open: boolean }>` |
| sortable | `reorder` | `CustomEvent<{ items: string[]; from: number; to: number }>` |
| dial | `change` | `CustomEvent<{ value: number }>` |
| pagination | `change` | `CustomEvent<{ page: number }>` |
| alert | `dismiss` | `CustomEvent<Record<string, never>>` |
| navigation-menu | `change` | `CustomEvent<{ value: string }>` |
| sidebar | `toggle` | `CustomEvent<{ open: boolean }>` |
| dock | `change` | `CustomEvent<{ value: string }>` |
| bottom-navigation | `change` | `CustomEvent<{ value: string }>` |
| data-table | `sort` | `CustomEvent<{ direction: 'ascending' \| 'descending' }>` |
| drawer | `toggle` | `CustomEvent<{ open: boolean }>` |
| hover-card | `toggle` | `CustomEvent<{ open: boolean }>` |
| context-menu | `action` | `CustomEvent<{ action: string }>` |
| date-picker | `input` | `CustomEvent<{ value: string }>` |
| date-picker | `change` | `CustomEvent<{ value: string }>` |
| color-picker | `input` | `CustomEvent<{ value: string }>` |
| color-picker | `change` | `CustomEvent<{ value: string }>` |
| combobox | `input` | `CustomEvent<{ value: string }>` |
| combobox | `change` | `CustomEvent<{ value: string }>` |
| textarea | `input` | `CustomEvent<{ value: string }>` |
| textarea | `change` | `CustomEvent<{ value: string }>` |
| range-slider | `input` | `CustomEvent<{ low: number; high: number }>` |
| range-slider | `change` | `CustomEvent<{ low: number; high: number }>` |
| tag-input | `change` | `CustomEvent<{ tags: string[] }>` |
| morphing-card | `toggle` | `CustomEvent<{ expanded: boolean }>` |
| particle-field | `toggle` | `CustomEvent<{ playing: boolean }>` |
| magnetic-button | `activate` | `CustomEvent<Record<string, never>>` |
| animated-carousel | `change` | `CustomEvent<{ index: number; value: string }>` |

## Engine types

~~~ts
import 'celrift-ui/core';
import type { CelRiftSpring } from 'celrift-ui/core';
const fx = window.CelRiftFX;
if (fx) {
  const spring: CelRiftSpring = new fx.Spring(1);
  spring.to = 0;
  fx.setPreset('classic');
  fx.tune.fxScale = 0.8;
  fx.applyTune();
}
~~~

The engine is browser-only. Check the global before use. Draw callbacks, effect options, motion tuning, springs and diagnostics are declared. Low-level drawing is an advanced integration surface, not a guarantee of a stable release API.

## Verification

The Custom Elements Manifest includes typed fields, method arguments and returns, and event types. `node tools/build-manifest.mjs --check` checks generated metadata. The TypeScript consumer and contract fixtures exercise all sixty subpaths, element inference, event listeners and expected type failures under strict compilation. The browser contract tests separately check actual registration and members. Compilation checks types, not runtime behavior or visual quality.
