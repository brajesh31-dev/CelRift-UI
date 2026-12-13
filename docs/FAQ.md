# Frequently asked questions

## What is CelRift-UI?

A browser-native set of 60 interactive controls and a shared motion engine. The gallery contains 61 demos because Button has two variants. It is a development preview, not a stable release.

## Is there a framework dependency?

No runtime dependency is declared. Standalone scripts register native custom elements. A browser module entry is present; local framework consumer builds and all 60 registry installations have been tested. Public package availability is separate.

## How do I try it?

Use the existing Pages preview or follow [installation](INSTALLATION.md) for a local checkout. Read the [getting-started guide](GETTING-STARTED.md) for a minimal example.

## Why are the standalone scripts larger than gallery bundles?

Each standalone script embeds the engine so it can run independently. The gallery loads one shared full engine and six generated bundles. See [build system](BUILD-SYSTEM.md) and [performance](PERFORMANCE.md).

## Can I turn animation down?

The gallery exposes tuning controls; the runtime observes reduced-motion preference. Important functional behavior must remain meaningful without decorative effects. See [theming](THEMING.md).

## Do the agent status and composer call AI services?

No. They are UI examples with simulated states and local events. OTP is not a real authentication backend and dropzone does not upload files.

## Can I install from npm or a CDN?

Public package publication is not verified. The manifest is private, and stable distribution remains gated. See [deployment](DEPLOYMENT.md) for the current status.

## Is it fully accessible?

Automated Chromium checks cover selected keyboard, focus, responsive and ARIA behavior. They are not full WCAG certification, physical-device review or screen-reader validation.

## Who maintains it and what is the license?

Brajesh Kumar created and maintains CelRift-UI. See the [MIT license](../LICENSE) and [project notice](../NOTICE.md) for copyright, distribution and artwork information.

## Where should I report a bug?

Use the repository's issue tracker with a non-sensitive reproduction and exact commit. See [troubleshooting](TROUBLESHOOTING.md). Do not include tokens, credentials, or personal data.
