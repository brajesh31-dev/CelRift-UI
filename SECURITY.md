# Security policy

## Supported scope

The private 1.0.0 candidate is a development preview, not a supported stable release or production security product. The project provides browser UI controls; its OTP, agent, composer, command, confirmation and file demos do not authenticate users, execute real commands, send prompts or upload files to a backend.

## Report a vulnerability

Use GitHub's private vulnerability reporting for this repository if enabled. If it is unavailable, contact the repository maintainer privately using a verified contact channel on the maintainer's profile. Do not post exploit details, credentials, sensitive files or personal information in a public issue. For a non-sensitive defect, use the issue template. No response-time or remediation SLA is promised.

Include the exact commit, browser/runtime version, reproducible minimal steps, expected and observed behavior, impact, and a redacted sample. Use fictional input. Do not probe systems you do not control.

## Defensive development

Prefer local isolated browser tests, read-only CI permissions, pinned Actions and explicit review of any dependencies. No secrets are needed by the preview. A passing test or scanner does not establish absence of vulnerabilities. Keep noindex and the private package guard enabled; noindex is not confidentiality. Preserve required notices and review [NOTICE.md](NOTICE.md) before distribution. Do not deploy or publish until the documented gates are cleared.

The [runtime hardening guide](docs/RUNTIME-HARDENING.md) describes targeted literal-data rendering checks and local test isolation. It is not an exhaustive security certification.

## Automated dependency maintenance

Dependabot version updates are configured in `.github/dependabot.yml` for GitHub Actions, the library manifest, isolated npm test tooling and Python test requirements. The test manifests are development-only, are consumed by the verification scripts and are excluded from the published library. Keep dependency pins exact. Review update PRs against the engine, browser, framework and package checks before merging; Pages action changes also require reviewing the exact SHA allowlist in `tools/check-defensive.py`. CodeQL runs on changes and weekly. Dependabot alerts and security updates are separate repository-level settings; verify them under Settings > Advanced Security. No scanner guarantees complete vulnerability coverage.
