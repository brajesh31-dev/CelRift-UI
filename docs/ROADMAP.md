# CelRift-UI roadmap

## Component behavior

Keep all 60 components usable as standalone scripts and through the package entry point. Check each component against its [API contract](COMPONENT-API.md). Exercise keyboard navigation, focus restoration, disabled states and event delivery. For form controls, include reset behavior and validation. Test each example both on its detail page and inside the gallery.

## Accessibility and browser coverage

Run the [compatibility checks](COMPATIBILITY.md) across desktop and mobile browsers. Test touch input on physical devices. Verify that users can complete interactions when motion is reduced or the canvas context is unavailable. Review focus indicators and text contrast in light, dark and forced color modes. Include screen reader testing before making accessibility claims.

## Runtime performance

Measure the cost of loading a single component and the full gallery separately. Monitor long sessions for retained listeners, detached elements and animation frames that continue after controls are removed. Use the [performance guide](PERFORMANCE.md) to compare results under consistent conditions.

## Distribution

Review the [release requirements](RELEASE-BLOCKERS.md) before publishing any package or promoting the existing development showcase to a stable release. Confirm that generated files and registry downloads include all applicable notices. Test the package from a clean consumer project and verify its public exports. Keep the private package setting and indexing restrictions until the release review is complete.

## Development milestones and remaining work

The current preview contains 30 classic and 30 expanded components, 61 interactive demos, typed subpath exports, framework consumer fixtures, reproducible local distribution archives, cross-engine regression tests and a public development showcase. The [changelog](../CHANGELOG.md) records implementation milestones; the [verification guide](VERIFICATION.md) explains how to reproduce the gates. Green automated checks do not establish independent accessibility certification or public release clearance.

Next, verify documentation consistency, installer behavior, repository metadata, and the separately authorized public release channels. Keep npm publication disabled until the release gates and publishing identity are verified. Follow the [release process](RELEASE-PROCESS.md) and record the exact published artifact and channel results after any release.
