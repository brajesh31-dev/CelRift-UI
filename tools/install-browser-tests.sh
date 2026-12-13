#!/usr/bin/env bash
# Install pinned browser test tooling on an ephemeral CI runner.
# Retry transient package mirror failures without disabling signature checks.
# No deployment or repository writes.
set -euo pipefail
browser=${1:-chromium}
case "$browser" in chromium|firefox|webkit) ;; *) echo "Unsupported browser: $browser" >&2; exit 2;; esac
retry() {
  local attempt
  for attempt in 1 2 3; do
    if "$@"; then return 0; fi
    if [ "$attempt" -lt 3 ]; then
      echo "Tool installation attempt $attempt failed; retrying." >&2
      sleep "$((attempt * 5))"
    fi
  done
  echo "Tool installation failed after three attempts." >&2
  return 1
}
python3 -m venv .venv
retry .venv/bin/python -m pip install -r "$(dirname "${BASH_SOURCE[0]}")/browser-dependencies/requirements.txt"
.venv/bin/python -m pip check
retry .venv/bin/python -m playwright install "$browser"

smoke_test() {
  .venv/bin/python - "$browser" <<'PYTEST'
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    browser = getattr(pw, sys.argv[1]).launch()
    try:
        page = browser.new_page()
        page.set_content("<title>CelRift browser smoke test</title>")
        assert page.title() == "CelRift browser smoke test"
    finally:
        browser.close()
PYTEST
}

install_deps() (
  # Playwright's dependencies come from Ubuntu, not the runner's optional
  # Microsoft feed. Scope APT to the runner's signed Ubuntu sources only
  # while installing browser dependencies; do not modify the sources.
  if [[ ${GITHUB_ACTIONS:-} == true && ${RUNNER_ENVIRONMENT:-} == github-hosted &&
        -f /etc/apt/sources.list.d/ubuntu.sources ]] &&
     grep -q '^Suites: noble\( \|$\)' /etc/apt/sources.list.d/ubuntu.sources; then
    local_config=/etc/apt/apt.conf.d/99celrift-playwright-ci
    [[ ! -e "$local_config" ]] || { echo "Unexpected existing APT configuration" >&2; return 1; }
    trap 'sudo rm -f -- "$local_config"' EXIT
    printf '%s\n' 'Dir::Etc::sourcelist "/etc/apt/sources.list.d/ubuntu.sources";' 'Dir::Etc::sourceparts "-";' |
      sudo tee "$local_config" >/dev/null || return 1
  fi
  .venv/bin/python -m playwright install-deps "$browser"
)

if ! smoke_test; then
  retry install_deps
  smoke_test
fi
