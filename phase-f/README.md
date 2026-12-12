# Phase F candidate — batches 1–2

18 standalone candidates are isolated from the production registry. All include TypeScript interfaces and standalone HTML demos. Run `python tools/test-phase-f-candidate.py` with Playwright Chromium installed. Results must be verified before promotion to main.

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
