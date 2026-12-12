"""Download only the existing public preview registry and check its exact commit."""
import concurrent.futures
import json
import subprocess
import sys
import tempfile
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BASE = 'https://brajesh31-dev.github.io/CelRift-UI/'
NAMES = [i['name'] for i in json.loads((ROOT / 'registry.json').read_text())['items']]
SHA = subprocess.check_output(['git', 'rev-parse', 'HEAD'], cwd=ROOT, text=True).strip()


def fetch(path):
    url = BASE + path
    req = urllib.request.Request(url, headers={'User-Agent': 'CelRift-registry-verifier',
                                               'Cache-Control': 'no-cache'})
    with urllib.request.urlopen(req, timeout=30) as response:
        assert response.geturl() == url, 'Unexpected registry redirect'
        data = response.read(12 * 1024 * 1024 + 1)
        assert len(data) <= 12 * 1024 * 1024, 'Registry response exceeds bound'
        return data


def verify_version():
    assert json.loads(fetch('version.json'))['commit'] == SHA, 'Deployed commit mismatch'


verify_version()
with tempfile.TemporaryDirectory(prefix='celrift-live-registry-') as tmp:
    out = Path(tmp)

    def download(name):
        assert '/' not in name and '\\' not in name
        (out / name).write_bytes(fetch('r/' + name))

    with concurrent.futures.ThreadPoolExecutor(max_workers=6) as pool:
        list(pool.map(download, ['registry.json', *[n + '.json' for n in NAMES]]))
    subprocess.run([sys.executable, str(ROOT / 'tools/check-hosted-registry.py'), str(out)],
                   cwd=ROOT, check=True)
verify_version()
print('PASS deployed catalog and all 60 registry payloads match exact source commit', flush=True)
