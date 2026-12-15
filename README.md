# CelRift-UI

![CelRift-UI — interface in motion](docs/visuals/hero.svg)

![MIT license, native Web Components, TypeScript, CelRiftFX and GitHub release](docs/visuals/badges.svg)

**Motion is part of the interface, not an afterthought.**

A browser-native collection of anime-inspired controls, cinematic feedback and interactive motion primitives, powered by the CelRiftFX engine.

**Development preview** · [**v1.0.1 GitHub Release**](https://github.com/brajesh31-dev/CelRift-UI/releases/tag/v1.0.1) · [**GitHub Packages**](https://github.com/users/brajesh31-dev/packages/npm/package/celrift-ui). Not published to npmjs.com; the checkout keeps the private publication guard.

[🎬 Explore the live showcase](https://brajesh31-dev.github.io/CelRift-UI/) · [Browse the components](#components) · [Quickstart](#quickstart) · [📚 Technical documentation](docs/README.md) · [♿ Accessibility and motion](docs/ACCESSIBILITY.md)

| Component library | Interactive demos | Motion collection | Runtime |
| :---: | :---: | :---: | :---: |
| **60 controls** | **61 demos** | **208 lettering specimens** | **Browser-native** |
| 30 classic + 30 expanded | Live interactive examples | Vector motion artwork | No declared runtime dependencies |

**Release candidate: `v1.1.0`.** This checkout contains the expanded 208-specimen lettering preview. The latest published package is separate from this candidate; use the release link above for verified downloads.

## The experience

![Four illustrated interaction studies: button impact, slider spring, dialog entry and carousel flow](docs/visuals/motion-studies.svg)

*Illustrated motion concepts, not screenshots. Follow the links below to see the actual live controls.*

CelRift-UI brings expressive motion to real interface interactions: a button acknowledges an action, a slider responds to movement, a dialog enters the scene, and a notification conveys feedback. Application code remains responsible for the actual action and its outcome.

| Explore | What to expect |
| --- | --- |
| [Button](https://brajesh31-dev.github.io/CelRift-UI/button/) | Expressive confirmation and completion effects |
| [Slider](https://brajesh31-dev.github.io/CelRift-UI/slider/) | Responsive spring-driven range interaction |
| [Dialog](https://brajesh31-dev.github.io/CelRift-UI/dialog/) | Animated modal entry and dismissal |
| [Animated carousel](https://brajesh31-dev.github.io/CelRift-UI/animated-carousel/) | Motion-enhanced navigation between items |
| [Motion lab and lettering](https://brajesh31-dev.github.io/CelRift-UI/) | Shared motion tuning and vector specimens |

Read the [classic choreography guide](docs/CLASSIC-CHOREOGRAPHY.md) for the design language that connects the original and expanded collections.

## Quickstart

### Try a standalone component

This example uses the public development showcase script. It is a moving preview URL, not an immutable release.

~~~html
<script src="https://brajesh31-dev.github.io/CelRift-UI/button/button.js"></script>
<celrift-button>Confirm</celrift-button>
~~~

To build a production application, use a [verified versioned artifact](https://github.com/brajesh31-dev/CelRift-UI/releases/tag/v1.0.1) or a reviewed source commit and retain applicable notices.

### Work from source

~~~sh
git clone https://github.com/brajesh31-dev/CelRift-UI.git
cd CelRift-UI
python3 -m http.server 8000 --bind 127.0.0.1
~~~

Open [the local preview](http://127.0.0.1:8000/). The source checkout supports individual scripts, a shared module entry and local package packing. See [installation](docs/INSTALLATION.md) and [getting started](docs/GETTING-STARTED.md).

### Install with the shadcn registry

From a configured consumer project:

~~~sh
npx shadcn@4.24.1 add https://brajesh31-dev.github.io/CelRift-UI/r/button.json
~~~

Serve the installed public directory, load the standalone script and retain the accompanying LICENSE and NOTICE.md. These are native custom elements, not React-specific components. See the [registry installation guide](docs/REGISTRY.md) for multiple components, shared notices, overwrite behavior and acceptance tests.

## Build an interface, not just an animation

Choose the smallest delivery path for your application. Register a component once, give controls meaningful labels, and connect native events to your own application state.

| I want to… | Start with |
| --- | --- |
| Collect input | [Input](input/README.md), [Checkbox](checkbox/README.md), [Date picker](date-picker/README.md), [Combobox](combobox/README.md) |
| Navigate a product | [Tabs](tabs/README.md), [Pagination](pagination/README.md), [Navigation menu](navigation-menu/README.md) |
| Communicate progress | [Progress](progress/README.md), [Toast](toast/README.md), [Spinner](spinner/README.md) |
| Build a motion-rich interaction | [Button](button/README.md), [Magnetic button](magnetic-button/README.md), [Animated carousel](animated-carousel/README.md) |

### Connect an event to application state

From the repository root, serve an HTML file with these relative script paths. The output is ordinary DOM state, so the value remains meaningful even when motion is disabled.

~~~html
<script src="./slider/slider.js"></script>
<celrift-slider id="volume" label="Volume" value="30"></celrift-slider>
<output id="volume-output">30</output>
<script>
  const slider = document.getElementById('volume');
  slider.addEventListener('input', () => {
    document.getElementById('volume-output').textContent = slider.value;
  });
</script>
~~~

For typed event payloads, see the [component API reference](docs/COMPONENT-API.md). For form reset and disabled fieldset behavior, consult the specific component guide. The motion system never replaces validation, error handling or backend confirmation.

## Architecture

| Layer | Purpose |
| --- | --- |
| [CelRiftFX](docs/ANIMATION-ENGINE.md) | Springs, scheduling, canvas effects and adaptive motion quality |
| [Component system](docs/COMPONENT-SYSTEM.md) | Custom elements, native properties, events and styling hooks |
| [TypeScript API](docs/TYPESCRIPT-API.md) | Typed component subpaths and event contracts |
| [Build system](docs/BUILD-SYSTEM.md) | Synchronized standalone scripts, shared bundles and generated metadata |
| [Showcase](docs/SHOWCASE.md) | Component discovery, shareable filters, snippets and detail pages |

The library uses browser custom elements rather than requiring a particular frontend framework. Effects are separate from application state and are not evidence of real transaction, authentication or backend success.

## Framework integration

Local package consumer fixtures cover vanilla/Vite, React, Vue, Svelte, Angular and Lit. The library is browser-only at runtime; server-rendered applications should register elements on the client. See [framework examples and compatibility boundaries](docs/FRAMEWORKS.md).

## Developer resources

[Documentation map](docs/README.md) · [Registry installation](docs/REGISTRY.md) · [AI context](llms.txt) · [Full AI API catalogue](llms-full.txt)

| Start building | Engineering reference |
| --- | --- |
| [Component API](docs/COMPONENT-API.md) | [Architecture](docs/ARCHITECTURE.md) |
| [Theming](docs/THEMING.md) | [Engine API](docs/ENGINE-API.md) |
| [Integration](docs/INTEGRATION.md) | [Performance](docs/PERFORMANCE.md) |
| [Troubleshooting](docs/TROUBLESHOOTING.md) | [Runtime hardening](docs/RUNTIME-HARDENING.md) |
| [Custom Elements Manifest](custom-elements.json) | [Regression testing](docs/TESTING.md) |
| [AI-assisted development](docs/AI-INTEGRATION.md) | [Verification](docs/VERIFICATION.md) |

## Verification

~~~sh
npm test
node tools/check-readme.mjs
node tools/check-docs.mjs
npm run check:types
npm run check:notices
~~~

[GitHub Actions](https://github.com/brajesh31-dev/CelRift-UI/actions) records automated source, engine, gallery, browser, framework, packaging and security checks. Automated results are specific to each commit and do not replace physical-device or assistive-technology certification.

### Verified engineering baseline

The [December 13, 2026 acceptance commit](https://github.com/brajesh31-dev/CelRift-UI/commit/a0b930f2d8b694693a1edf9dcc262281a5677b78) passed all ten configured workflows. See the [commit-specific evidence](docs/VERIFICATION.md) for exact scope and links. New commits require fresh verification.

## Distribution status

| Channel | Current scope |
| --- | --- |
| GitHub Pages | Public development showcase |
| Source and standalone scripts | Available in the checkout and development preview |
| Local package and archives | Private candidate artifacts |
| Component registry | Hosted source registry; see the installation and acceptance guide |
| GitHub Releases | [v1.0.1 downloads and checksums](https://github.com/brajesh31-dev/CelRift-UI/releases/tag/v1.0.1) |
| GitHub Packages | [`@brajesh31-dev/celrift-ui@1.0.1`](https://github.com/users/brajesh31-dev/packages/npm/package/celrift-ui); [requires GitHub registry authentication](docs/INSTALLATION.md#install-from-github-packages) |
| npmjs.com and npm-backed CDNs | Not published to npmjs.com |

See [distribution](docs/DISTRIBUTION.md), [release process](docs/RELEASE-PROCESS.md) and [release requirements](docs/RELEASE-BLOCKERS.md) before distributing a public package.

## Community and project maintenance

[Contributing](CONTRIBUTING.md) · [Security](SECURITY.md) · [Support](SUPPORT.md) · [Code of conduct](CODE_OF_CONDUCT.md) · [Roadmap](docs/ROADMAP.md) · [Changelog](CHANGELOG.md)

## Maintainer

**Brajesh Kumar** · [GitHub profile](https://github.com/brajesh31-dev)

## License and reuse

Copyright (c) 2026 Brajesh Kumar. The [MIT License](LICENSE) permits personal and commercial use of covered material. Keep copyright and permission notices with copies or substantial portions. See the [usage notice](NOTICE.md) for bundling guidance and the limits of this preview.

## Components

| Demo | Element | Category | Reference |
| --- | --- | --- | --- |
| [Button](button/index.html) | `celrift-button` | button | [API](button/README.md) |
| [Toggle](toggle/index.html) | `celrift-toggle` | switch | [API](toggle/README.md) |
| [Slider](slider/index.html) | `celrift-slider` | slider | [API](slider/README.md) |
| [Checkbox](checkbox/index.html) | `celrift-checkbox` | checkbox | [API](checkbox/README.md) |
| [Radio](radio/index.html) | `celrift-radio` | radio | [API](radio/README.md) |
| [Input](input/index.html) | `celrift-input` | input | [API](input/README.md) |
| [Tabs](tabs/index.html) | `celrift-tabs` | tabs | [API](tabs/README.md) |
| [Progress](progress/index.html) | `celrift-progress` | progress | [API](progress/README.md) |
| [Rating](rating/index.html) | `celrift-rating` | rating | [API](rating/README.md) |
| [Toast](toast/index.html) | `celrift-toast` | toast | [API](toast/README.md) |
| [Tooltip](tooltip/index.html) | `celrift-tooltip` | tooltip | [API](tooltip/README.md) |
| [Dropzone](dropzone/index.html) | `celrift-dropzone` | upload | [API](dropzone/README.md) |
| [Command Palette](command/index.html) | `celrift-command` | command | [API](command/README.md) |
| [AI Agent Status](agent-status/index.html) | `celrift-agent-status` | status | [API](agent-status/README.md) |
| [Select](select/index.html) | `celrift-select` | select | [API](select/README.md) |
| [Pull-to-Refresh](pull-refresh/index.html) | `celrift-pull-refresh` | refresh | [API](pull-refresh/README.md) |
| [Swipe Deck](swipe-deck/index.html) | `celrift-swipe-deck` | cards | [API](swipe-deck/README.md) |
| [Stepper](stepper/index.html) | `celrift-stepper` | stepper | [API](stepper/README.md) |
| [Copy Pill](copy/index.html) | `celrift-copy` | copy | [API](copy/README.md) |
| [Accordion](accordion/index.html) | `celrift-accordion` | accordion | [API](accordion/README.md) |
| [Segmented Bar](segmented/index.html) | `celrift-segmented` | segmented | [API](segmented/README.md) |
| [AI Composer](composer/index.html) | `celrift-composer` | composer | [API](composer/README.md) |
| [OTP Combo](otp/index.html) | `celrift-otp` | otp | [API](otp/README.md) |
| [Modal Dialog](dialog/index.html) | `celrift-dialog` | dialog | [API](dialog/README.md) |
| [Hold-to-Confirm](hold-button/index.html) | `celrift-hold-button` | button | [API](hold-button/README.md) |
| [Combo Star Rating](star-rating/index.html) | `celrift-star-rating` | rating | [API](star-rating/README.md) |
| [Notification Stack](notify-stack/index.html) | `celrift-notify-stack` | toast | [API](notify-stack/README.md) |
| [Ninja-Scroll Popover](popover/index.html) | `celrift-popover` | popover | [API](popover/README.md) |
| [Mecha-Lock Sortable List](sortable/index.html) | `celrift-sortable` | sortable | [API](sortable/README.md) |
| [Overdrive Dial](dial/index.html) | `celrift-dial` | dial | [API](dial/README.md) |
| [Breadcrumb](breadcrumb/index.html) | `celrift-breadcrumb` | navigation | [API](breadcrumb/README.md) |
| [Pagination](pagination/index.html) | `celrift-pagination` | navigation | [API](pagination/README.md) |
| [Avatar](avatar/index.html) | `celrift-avatar` | interaction | [API](avatar/README.md) |
| [Badge](badge/index.html) | `celrift-badge` | interaction | [API](badge/README.md) |
| [Card](card/index.html) | `celrift-card` | interaction | [API](card/README.md) |
| [Alert](alert/index.html) | `celrift-alert` | feedback | [API](alert/README.md) |
| [Navigation Menu](navigation-menu/index.html) | `celrift-navigation-menu` | navigation | [API](navigation-menu/README.md) |
| [Sidebar](sidebar/index.html) | `celrift-sidebar` | navigation | [API](sidebar/README.md) |
| [Dock](dock/index.html) | `celrift-dock` | navigation | [API](dock/README.md) |
| [Bottom Navigation](bottom-navigation/index.html) | `celrift-bottom-navigation` | navigation | [API](bottom-navigation/README.md) |
| [Data Table](data-table/index.html) | `celrift-data-table` | interaction | [API](data-table/README.md) |
| [Timeline](timeline/index.html) | `celrift-timeline` | interaction | [API](timeline/README.md) |
| [Stat Counter](stat-counter/index.html) | `celrift-stat-counter` | interaction | [API](stat-counter/README.md) |
| [Drawer](drawer/index.html) | `celrift-drawer` | navigation | [API](drawer/README.md) |
| [Skeleton](skeleton/index.html) | `celrift-skeleton` | feedback | [API](skeleton/README.md) |
| [Spinner](spinner/index.html) | `celrift-spinner` | feedback | [API](spinner/README.md) |
| [Hover Card](hover-card/index.html) | `celrift-hover-card` | navigation | [API](hover-card/README.md) |
| [Context Menu](context-menu/index.html) | `celrift-context-menu` | navigation | [API](context-menu/README.md) |
| [Date Picker](date-picker/index.html) | `celrift-date-picker` | inputs | [API](date-picker/README.md) |
| [Color Picker](color-picker/index.html) | `celrift-color-picker` | inputs | [API](color-picker/README.md) |
| [Combobox](combobox/index.html) | `celrift-combobox` | inputs | [API](combobox/README.md) |
| [Textarea](textarea/index.html) | `celrift-textarea` | inputs | [API](textarea/README.md) |
| [Range Slider](range-slider/index.html) | `celrift-range-slider` | inputs | [API](range-slider/README.md) |
| [Tag Input](tag-input/index.html) | `celrift-tag-input` | inputs | [API](tag-input/README.md) |
| [Animated Text](animated-text/index.html) | `celrift-animated-text` | interaction | [API](animated-text/README.md) |
| [Morphing Card](morphing-card/index.html) | `celrift-morphing-card` | interaction | [API](morphing-card/README.md) |
| [Spotlight](spotlight/index.html) | `celrift-spotlight` | interaction | [API](spotlight/README.md) |
| [Particle Field](particle-field/index.html) | `celrift-particle-field` | interaction | [API](particle-field/README.md) |
| [Magnetic Button](magnetic-button/index.html) | `celrift-magnetic-button` | interaction | [API](magnetic-button/README.md) |
| [Animated Carousel](animated-carousel/index.html) | `celrift-animated-carousel` | interaction | [API](animated-carousel/README.md) |
