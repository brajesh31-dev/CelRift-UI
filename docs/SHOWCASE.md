# Showcase experience

The public GitHub Pages development preview includes 60 components, 61 interactive demos, the motion lab and 208 vector lettering specimens. The showcase preserves the component source, classic effects and gallery delivery order while improving navigation and integration workflows.

## Discovery and installation

Use search, collection and category together. Copy filtered link produces a URL with validated collection and category parameters and a bounded search query. Loading that link restores its filters. Search text is never inserted as markup. Filter changes also update the current URL without adding history entries, so a reload retains the visible selection. Reset removes filter parameters and restores all demos. Direct component anchors take precedence when filters would otherwise hide the target. No local storage or external analytics are introduced.

The quickstart selector provides the script download, demo, API reference and HTML snippet for every registered component. The toast snippet includes an interaction trigger. The source installation example is a moving development preview, not a published npm version.

## Detail routes

Every component detail has four resource links: its gallery anchor, embed view, TypeScript guide and framework guide. Embed mode retains only the original demo shell, without the new navigation panel. The homepage developer resources section links to the existing technical documentation.

## Verification

The gallery suite verifies all 60 quickstart link sets on both viewports, the selected HTML snippet, share-link round trips, filter and reset reloads, filtered-out component deep links, six resource links and the detail navigation panel on every route. Existing accessibility, responsive, cross-browser, staging and deployment checks still run. See [verification](VERIFICATION.md) and [runtime hardening](RUNTIME-HARDENING.md). No new public package channel is enabled.
