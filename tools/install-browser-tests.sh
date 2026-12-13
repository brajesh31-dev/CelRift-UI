#!/usr/bin/env bash
# Install pinned browser test tooling on an ephemeral CI runner.
# Retry transient package mirror failures, but never bypass signature checks or
# suppress a final failure. No deployment or repository writes.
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
retry .venv/bin/python -m pip install playwright==1.56.0
.venv/bin/python -m pip check
retry .venv/bin/python -m playwright install --with-deps "$browser"
