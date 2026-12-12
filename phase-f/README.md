# Phase F candidate — batches 1–3

30 standalone candidates are isolated from the production registry. All include TypeScript interfaces and standalone HTML demos. Run `python tools/test-phase-f-candidate.py` with Playwright Chromium installed. The candidates are committed on main but excluded from the production package and Pages staging until integration. The component verification workflow now runs the candidate browser suite.

| Component | Behavior |
|---|---|
| [navigation-menu](navigation-menu.html) | Select a destination; the selected button and change event identify the active view. |
| [sidebar](sidebar.html) | Expandable sidebar with slotted links. |
| [dock](dock.html) | Compact animated application switcher. |
| [bottom-navigation](bottom-navigation.html) | Responsive bottom navigation with active destination. |
| [data-table](data-table.html) | Sortable two-column table; set rows as an array of string pairs. |
| [timeline](timeline.html) | Ordered timeline with slotted list items. |
| [stat-counter](stat-counter.html) | Formatted numeric display that animates on updates. |
| [drawer](drawer.html) | Native modal side drawer with Escape and focus restoration. |
| [skeleton](skeleton.html) | Decorative loading placeholder. Provide a separate accessible loading label when needed. |
| [spinner](spinner.html) | Accessible loading status with a reduced-motion fallback. |
| [hover-card](hover-card.html) | Disclosure card usable without hover; pointer hover alone does not change its state. |
| [context-menu](context-menu.html) | Context menu with keyboard navigation and action events. |

The first six candidates (breadcrumb, pagination, avatar, badge, card, alert) remain included. Public package publishing remains disabled.

## Batch 3

| Component | Behavior |
|---|---|
| [date-picker](date-picker.html) | Native date selection with value and disabled state. |
| [color-picker](color-picker.html) | Native color picker with input and change events. |
| [combobox](combobox.html) | Editable native suggestion field; browser supplies the suggestion popup. |
| [textarea](textarea.html) | Multiline native input with controlled value and disabled state. |
| [range-slider](range-slider.html) | Two native keyboard-operable range inputs with constrained bounds. |
| [tag-input](tag-input.html) | Add and remove unique tags, with keyboard support and safe text rendering. |
| [animated-text](animated-text.html) | Replayable text entrance without changing the accessible text. |
| [morphing-card](morphing-card.html) | Expandable card with animated shape and semantic disclosure. |
| [spotlight](spotlight.html) | Pointer-following decorative light with static reduced-motion appearance. |
| [particle-field](particle-field.html) | Opt-in bounded particle animation with pause and reduced-motion support. |
| [magnetic-button](magnetic-button.html) | Native button with bounded pointer attraction and keyboard activation. |
| [animated-carousel](animated-carousel.html) | User-controlled carousel with keyboard navigation and no autoplay. |

The 30 candidates are not yet registered in the production library. Test execution and integration remain acceptance requirements.

## Verification boundaries

All 30 source/type/demo triplets must match inventory.json. The source, link, notice and HTML indexing guards cover candidates as well as the registered library. Candidate demos must not be published as canonical routes until integration. Successful browser results must be confirmed from the matching GitHub Actions commit.
