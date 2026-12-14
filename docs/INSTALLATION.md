# Installation and environment setup

## Supported development paths

The [v1.0.1 GitHub Release](https://github.com/brajesh31-dev/CelRift-UI/releases/tag/v1.0.1) offers browser and standalone downloads with checksums. The [GitHub Packages package](https://github.com/users/brajesh31-dev/packages/npm/package/celrift-ui) is available separately. The checkout manifest remains private to prevent accidental publication; the package is not published to npmjs.com.

| Task | Required tools |
| --- | --- |
| Explore existing demo | Modern browser, existing Pages URL |
| Local preview | Git, Python 3, modern browser |
| Build and static checks | Node.js and npm |
| CDP browser utility | Node 22+ and Chrome/Chromium |
| Python browser suites | Python 3, virtual environment, Playwright (pinned in the browser requirements), Chromium |
| Optional artwork tracing | numpy, potracer, Pillow; see [build guide](BUILD-SYSTEM.md) |

## Checkout and serve

~~~sh
git clone https://github.com/brajesh31-dev/CelRift-UI.git
cd CelRift-UI
python3 -m http.server 8000 --bind 127.0.0.1
~~~

On Windows use an available Python 3 launcher, for example `py -3 -m http.server 8000 --bind 127.0.0.1`. Open http://127.0.0.1:8000/. A loopback server avoids exposing the development directory to other machines. Do not store credentials in the served directory.

## Validate the checkout

From the repository root:

~~~sh
node --version
npm --version
npm test
node tools/check-readme.mjs
node tools/check-docs.mjs
~~~

The static tools use Node built-ins; there are no declared runtime dependencies. You do not need a registry package to run these checks.

## Browser tooling

~~~sh
python3 -m venv .venv
.venv/bin/python -m pip install -r tools/browser-dependencies/requirements.txt
.venv/bin/python -m playwright install chromium
.venv/bin/python tools/test-gallery.py
~~~

On Windows replace the executable with the virtual environment's Python under Scripts. Linux CI installs Chromium system dependencies with the documented Playwright command; installation may require administrator privileges. Keep environments and test output local.

## Next steps

Read [getting started](GETTING-STARTED.md), [development](DEVELOPMENT.md), and [compatibility](COMPATIBILITY.md). Review [NOTICE.md](../NOTICE.md) before copying or distributing source or assets. The existing preview does not establish independent provenance clearance.

## Install from GitHub Packages

Add this registry mapping to your project’s `.npmrc`:

~~~ini
@brajesh31-dev:registry=https://npm.pkg.github.com
~~~

[Authenticate to the GitHub npm registry](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry#authenticating-to-github-packages) before installing, even though the package is public. On a developer machine, use the documented personal access token (classic) with `read:packages`; do not commit tokens in project files.

~~~sh
npm install @brajesh31-dev/celrift-ui@1.0.1
~~~

In browser code, load `@brajesh31-dev/celrift-ui` or a documented subpath such as `@brajesh31-dev/celrift-ui/button`. If you do not want registry authentication, download the browser ZIP from the GitHub Release instead.

## Install a private local checkout tarball

From a clean reviewed checkout, run npm pack and note the resulting filename. In a separate disposable browser application, install that file with npm install --offline --ignore-scripts /absolute/path/to/celrift-ui-1.0.1.tgz (replace the filename with the actual candidate). Import celrift-ui or a documented subpath only in browser code. The package includes TypeScript declarations and the component guides; the full repository contains the live demos, tooling and broader engineering documentation. The local package verification command is npm run check:package. This example uses the local checkout package name, not a registry installation.

Before publication, use `npm install ./celrift-ui-1.1.0.tgz` only for a locally built candidate archive; that command does not claim npmjs.com or GitHub Packages publication.
