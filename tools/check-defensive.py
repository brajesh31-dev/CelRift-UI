"""Read-only defensive checks; no registry or external service access."""
import ast
import hashlib
import json
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
def git(*args):
    return subprocess.check_output(['git', *args], cwd=ROOT)
def ck(condition, message):
    assert condition, message
    print('PASS', message, flush=True)

entries = git('ls-files', '--stage', '-z').decode().split('\0')
paths = []
for entry in filter(None, entries):
    info, path = entry.split('\t', 1)
    mode, blob, stage = info.split()
    p = ROOT / path
    assert stage == '0' and mode in ('100644', '100755') and p.is_file() and not p.is_symlink(), path
    assert git('hash-object', '--', path).decode().strip() == blob, 'Working file differs from index: '+path
    paths.append(path)
ck(len(paths) == len(set(paths)), f'{len(paths)} tracked regular files match Git index')
pkg = json.loads((ROOT/'package.json').read_text())
ck(pkg.get('private') is True, 'private package guard')
for key in ('dependencies','optionalDependencies','peerDependencies','devDependencies','bundledDependencies','bundleDependencies'):
    ck(not pkg.get(key), 'no declared '+key)
ck(not any(Path(p).name in ('package-lock.json','npm-shrinkwrap.json','yarn.lock','pnpm-lock.yaml') for p in paths),'no tracked Node dependency lockfile; npm audit not applicable to a dependency graph here')
# High-confidence patterns only; never print a detected secret or its value.
patterns = [re.compile(x) for x in (
    r'-----BEGIN (?:RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----',
    r'\bgh[pousr]_[A-Za-z0-9]{30,}\b',
    r'\bgithub_pat_[A-Za-z0-9_]{40,}\b',
    r'\b(?:AKIA|ASIA)[A-Z0-9]{16}\b',
    r'\bxox[baprs]-[0-9A-Za-z-]{20,}\b',
)]
suspects=[]
sinks={}
text_ext={'.js','.mjs','.ts','.mts','.py','.sh','.html','.json','.yml','.yaml','.md','.txt','.css','.svg','.toml'}
for path in paths:
    p=ROOT/path
    assert not re.search(r'(^|/)(?:\.env(?:\..*)?|id_rsa|id_ed25519|credentials\.json)(?:$|/)',path,re.I), 'Potential credential file path: '+path
    if p.suffix.lower() not in text_ext: continue
    source=p.read_text(encoding='utf-8')
    if path!='tools/check-defensive.py' and any(rx.search(source) for rx in patterns):
        suspects.append(path)
    if p.suffix=='.py':
        ast.parse(source,filename=path)
    if p.suffix in ('.js','.mjs','.ts','.mts','.html') and re.search(r'\b(?:innerHTML|outerHTML|insertAdjacentHTML|eval\s*\(|new\s+Function\s*\()',source):
        sinks[path]=True
ck(not suspects,'no high-confidence credential-pattern matches in tracked text; paths only if flagged: '+str(suspects))
ck(True,'Python source syntax parsed without executing modules')
print('REVIEW_SINK_PATHS '+json.dumps(sorted(sinks)),flush=True)
workflows=[p for p in paths if p.startswith('.github/workflows/') and p.endswith(('.yml','.yaml'))]
for p in workflows:
    source=(ROOT/p).read_text()
    for action in re.findall(r'^\s*(?:-\s*)?uses:\s*([^\s#]+)',source,re.M):
        assert re.fullmatch(r'[^@\s]+@[a-f0-9]{40}',action),p+': unpinned action'
    assert 'persist-credentials: false' in source,p+': checkout credentials not disabled'
    if p=='.github/workflows/publish-npm.yml':
        assert re.search(r'^on:\n  workflow_dispatch:\n    inputs:', source, re.M), p+': public npm must be manually dispatched'
        assert not re.search(r'^  (?:push|pull_request|pull_request_target|schedule|release):', source, re.M), p+': unexpected trigger'
        assert "github.repository == 'brajesh31-dev/CelRift-UI'" in source and "github.ref == 'refs/heads/main'" in source, p+': missing repository or main branch gate'
        assert re.search(r'^      publish:\n(?:^        [^\n]+\n)*?^        default: false$', source, re.M) and 'if: inputs.publish == true' in source, p+': npm publishing must explicitly opt in'
        assert 'refs/tags/' in source and 'releases/tags/$RELEASE_TAG' in source, p+': missing tag verification'
        assert 'REGISTRY: https://registry.npmjs.org/' in source, p+': unexpected publish destination'
        assert len(re.findall(r'^\s+id-token: write$', source, re.M))==1 and not re.search(r'^\s+(?:contents|packages|pages): write$', source, re.M), p+': unexpected write permissions'
        assert 'NODE_AUTH_TOKEN' not in source and 'NPM_TOKEN' not in source, p+': npm must use OIDC only'
        assert len(re.findall(r'\bnpm publish\b', source))==1 and '--ignore-scripts --access public --provenance --registry "$REGISTRY"' in source, p+': unexpected publish command'
        assert 'sha256sum --check SHA256SUMS' in source and 'Verified npm registry integrity' in source, p+': missing integrity gates'
        continue

    if p=='.github/workflows/release-verified.yml':
        assert re.search(r'^on:\n  workflow_dispatch:\n    inputs:',source,re.M),p+': GitHub release must be manually dispatched'
        assert not re.search(r'^  (?:push|pull_request|pull_request_target|schedule|release):',source,re.M),p+': unexpected trigger'
        assert "github.repository == 'brajesh31-dev/CelRift-UI'" in source and "github.ref == 'refs/heads/main'" in source,p+': missing repository and branch gate'
        assert len(re.findall(r'^\s+contents: write$',source,re.M))==1 and not re.search(r'^\s+(?:packages|pages|id-token): write$',source,re.M),p+': write permission outside GitHub release scope'
        assert 'needs: build' in source and 'if: inputs.publish == true' in source,p+': missing approval switch or successful build dependency'
        assert 'head_sha=$GITHUB_SHA&event=push&status=success' in source and 'sha256sum --check SHA256SUMS' in source,p+': missing final CI or artifact integrity gate'
        assert 'gh release create "$RELEASE_TAG"' in source and '--verify-tag' in source and not re.search(r'\bnpm publish\b',source),p+': unexpected publish command'
        assert 'GITHUB_STEP_SUMMARY' in source and 'JOB_RESULT: ${{ job.status }}' in source,p+': missing commit-scoped result'
        continue

    if p=='.github/workflows/publish-github-package.yml':
        assert re.search(r'^on:\n  workflow_dispatch:\n    inputs:', source, re.M) and not re.search(r'^  (?:push|pull_request|pull_request_target|schedule|release):', source, re.M), p+': must be manual only'
        assert 'refs/heads/main' in source and 'refs/tags/' in source and 'releases/tags/$RELEASE_TAG' in source, p+': missing branch or tag gate'
        assert "github.repository == 'brajesh31-dev/CelRift-UI'" in source, p+': missing repository gate'
        assert 'refs/tags/$RELEASE_TAG^{commit}' in source, p+': source pin is not checked'
        assert "REGISTRY: https://npm.pkg.github.com/" in source and "PACKAGE_NAME: '@brajesh31-dev/celrift-ui'" in source, p+': unexpected publish destination'
        assert len(re.findall(r'^\s+packages: write$', source,re.M))==1 and not re.search(r'^\s+(?:contents|id-token|pages): write$',source,re.M), p+': unexpected write permission'
        assert len(re.findall(r'\bnpm publish\b',source))==1 and '--ignore-scripts --registry "$REGISTRY"' in source, p+': unexpected publish command'
        assert 'Verified registry integrity' in source, p+': missing post-publish verification'
        continue

    assert 'runs-on: ubuntu-24.04' in source and 'runs-on: ubuntu-latest' not in source,p+': runner drift'
    assert re.search(r'^  push:\s*\n    branches: \[main\]',source,re.M),p+': missing main push verification'
    assert not re.search(r'^    paths(?:-ignore)?:',source,re.M),p+': incomplete commit coverage'
    assert 'GITHUB_STEP_SUMMARY' in source and 'JOB_RESULT: ${{ job.status }}' in source,p+': missing commit-scoped result'
    assert not re.search(r'^\s+continue-on-error:\s*true',source,re.M),p+': unexpected soft failure'
    assert not re.search(r'^\s+(?:contents|packages):\s*write\s*$',source,re.M),p+': unexpected repository/package write permission'
    assert not re.search(r'gh\s+api\s+--method\s+POST|(?:npm|pnpm)\s+publish\b|gh\s+release\s+create\b',source),p+': unexpected release publication path'
    if p=='.github/workflows/pages-showcase.yml':
        approved={
            'actions/configure-pages@45bfe0192ca1faeb007ade9deae92b16b8254a0d',
            'actions/upload-pages-artifact@fc324d3547104276b827a68afc52ff2a11cc49c9',
            'actions/deploy-pages@d6db90164ac5ed86f2b6aed7e0febac5b3c0c03e',
            'actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1',
        }
        actions=set(re.findall(r'^\s*(?:-\s*)?uses:\s*([^\s#]+)',source,re.M))
        assert actions<=approved,p+': unapproved Pages action'
        # A Pages preview deployment is authorized; registry/release publication remains blocked.
        if 'actions/deploy-pages@' in source:
            assert 'environment:' in source and 'name: github-pages' in source,p+': missing deployment environment'
            assert "refs/heads/main" in source,p+': missing main branch gate'
    else:
        assert not re.search(r'^\s+(?:pages|id-token):\s*write\s*$',source,re.M),p+': unexpected Pages write permission'
        assert not re.search(r'actions/(?:deploy-pages|upload-pages-artifact|configure-pages)@',source),p+': unexpected Pages publication path'
ck(True,f'{len(workflows)} workflows: pinned actions, checkout credentials disabled, preview deployment and release exceptions are narrowly checked')
print('DEFENSIVE_SCOPE static pattern checks only; no vulnerability certification, secret history scan, remote advisories or OS dependency audit',flush=True)
