# Installation and environment setup

## Supported development paths

Use a local source checkout to inspect and exercise the existing development preview. The package manifest is version 1.0.0 (unpublished stable-version candidate) and private; npm publication and external CDN availability are not verified. Do not interpret the manifest's public publish configuration as permission to publish.

| Task | Required tools |
| --- | --- |
| Explore existing demo | Modern browser, existing Pages URL |
| Local preview | Git, Python 3, modern browser |
| Build and static checks | Node.js and npm |
| CDP browser utility | Node 22+ and Chrome/Chromium |
| Python browser suites | Python 3, virtual environment, Playwright 1.56.0, Chromium |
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

The static tools use Node built-ins; there are no declared runtime dependencies. You do not need to install an unpublished package to run these checks.

## Browser tooling

~~~sh
python3 -m venv .venv
.venv/bin/python -m pip install playwright==1.56.0
.venv/bin/python -m playwright install chromium
.venv/bin/python tools/test-gallery.py
~~~

On Windows replace the executable with the virtual environment's Python under Scripts. Linux CI installs Chromium system dependencies with the documented Playwright command; installation may require administrator privileges. Keep environments and test output local.

## Next steps

Read [getting started](GETTING-STARTED.md), [development](DEVELOPMENT.md), and [compatibility](COMPATIBILITY.md). Review [NOTICE.md](../NOTICE.md) before copying or distributing source or assets. The existing preview does not establish independent provenance clearance.

## Install a private local candidate

From a clean reviewed checkout, run npm pack and note the resulting filename. In a separate disposable browser application, install that file with npm install --offline --ignore-scripts /absolute/path/to/celrift-ui-1.0.0.tgz (replace the filename with the actual candidate). Import celrift-ui or a documented subpath only in browser code. The package includes TypeScript declarations and the component guides; the full repository contains the live demos, tooling and broader engineering documentation. The local package verification command is npm run check:package. No public npm package installation is claimed.
