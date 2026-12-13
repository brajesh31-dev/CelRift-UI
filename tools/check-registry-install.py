"""Exercise the pinned shadcn CLI against a built registry; no publication."""
import json
import os
import subprocess
import tempfile
import threading
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
PINS = json.loads((ROOT / 'tools/dependencies/package.json').read_text(encoding='utf-8'))
CLI = ['npx', '--yes', 'shadcn@' + PINS['devDependencies']['shadcn']]
REGISTRY = json.loads((ROOT / 'registry.json').read_text(encoding='utf-8'))
NAMES = [item['name'] for item in REGISTRY['items']]
assert len(NAMES) == len(set(NAMES)) == 60
assert json.loads((ROOT / 'package.json').read_text())['private'] is True


def run(args, cwd=ROOT):
    subprocess.run(args, cwd=cwd, check=True, timeout=240,
                   env={**os.environ, 'CI': 'true', 'NO_COLOR': '1'},
                   stdin=subprocess.DEVNULL)


def write_json(path, data):
    path.write_text(json.dumps(data, indent=2) + '\n', encoding='utf-8')


def check_registry_contract():
    for item in REGISTRY['items']:
        name = item['name']
        assert item['type'] == 'registry:file', name
        assert not any(item.get(k) for k in ('dependencies', 'devDependencies',
                                             'registryDependencies', 'css', 'cssVars',
                                             'tailwind', 'envVars')), name
        expected = {f'{name}/{name}.js': f'~/public/celrift-ui/{name}.js',
                    'LICENSE': '~/public/celrift-ui/LICENSE',
                    'NOTICE.md': '~/public/celrift-ui/NOTICE.md'}
        assert {f['path']: f['target'] for f in item['files']} == expected, name
        assert len(item['files']) == 3, name
        assert all(f['type'] == 'registry:file' for f in item['files']), name


def configure(app):
    app.mkdir()
    write_json(app / 'package.json', {'name': 'celrift-registry-fixture',
                                    'version': '0.0.0', 'private': True, 'type': 'module',
                                    'dependencies': {'react': '19.1.1'},
                                    'devDependencies': {'vite': '7.1.7'}})
    write_json(app / 'tsconfig.json', {'compilerOptions': {'baseUrl': '.',
                'paths': {'@/*': ['./src/*']}}})
    write_json(app / 'components.json', {
        '$schema': 'https://ui.shadcn.com/schema.json', 'style': 'new-york',
        'rsc': False, 'tsx': True, 'tailwind': {'config': '', 'css': 'src/index.css',
        'baseColor': 'neutral', 'cssVariables': True, 'prefix': ''},
        'aliases': {'components': '@/components', 'utils': '@/lib/utils',
                    'ui': '@/components/ui', 'lib': '@/lib', 'hooks': '@/hooks'},
        'iconLibrary': 'lucide'})
    (app / 'src').mkdir()
    (app / 'src/index.css').write_text('/* Fixture only; no generated styles required. */\n')
    (app / 'public').mkdir()
    (app / 'public/sentinel.txt').write_text('Keep unrelated files unchanged.\n')


def check_installed(app, names, baseline):
    public = app / 'public'
    target = public / 'celrift-ui'
    assert target.is_dir() and not target.is_symlink()
    expected = {'LICENSE': ROOT / 'LICENSE', 'NOTICE.md': ROOT / 'NOTICE.md'}
    expected.update({n + '.js': ROOT / n / (n + '.js') for n in names})
    assert {p.name for p in target.iterdir()} == set(expected), 'Unexpected installed inventory'
    for file, source in expected.items():
        installed = target / file
        assert installed.is_file() and not installed.is_symlink(), file
        # The registry build/CLI may normalize a final newline; no other edits allowed.
        assert installed.read_bytes().rstrip(b'\n') == source.read_bytes().rstrip(b'\n'), file
    for rel, original in baseline.items():
        assert (app / rel).read_bytes() == original, 'Unrelated file changed: ' + rel
    assert not (app / 'node_modules').exists(), 'Unexpected dependency installation'
    assert not any((app / lock).exists() for lock in ('package-lock.json', 'pnpm-lock.yaml',
                                                        'yarn.lock', 'bun.lock', 'bun.lockb'))
    print(f'PASS registry install: {len(names)} scripts, shared notices, consumer unchanged', flush=True)


def browser_check(app):
    public = app / 'public'
    scripts = ''.join(f'<script src="/celrift-ui/{n}.js"></script>' for n in NAMES)
    markup = ''.join(f'<celrift-{n}></celrift-{n}>' for n in NAMES)
    (public / 'index.html').write_text('<!doctype html><html lang="en"><head>'
        '<meta charset="utf-8"><title>Installed components</title>' + scripts +
        '</head><body>' + markup + '</body></html>', encoding='utf-8')
    with ThreadingHTTPServer(('127.0.0.1', 0),
                             partial(SimpleHTTPRequestHandler, directory=str(public))) as server:
        thread = threading.Thread(target=server.serve_forever, daemon=True)
        thread.start()
        origin = f'http://127.0.0.1:{server.server_port}'
        try:
            with sync_playwright() as p:
                browser = p.chromium.launch()
                for motion in ('reduce', 'no-preference'):
                    ctx = browser.new_context(reduced_motion=motion, service_workers='block')
                    errors, failures, external = [], [], []

                    def route(r):
                        url = urlsplit(r.request.url)
                        if url.scheme in ('http', 'https') and (url.hostname != '127.0.0.1'
                                                               or url.port != server.server_port):
                            external.append(r.request.url)
                            r.abort()
                        else:
                            r.continue_()

                    ctx.route('**/*', route)
                    page = ctx.new_page()
                    page.on('pageerror', lambda e: errors.append(str(e)))
                    page.on('response', lambda r: failures.append(r.url) if
                            r.status >= 400 and not r.url.endswith('/favicon.ico') else None)
                    page.goto(origin, wait_until='load')
                    page.wait_for_function(
                        "names=>names.every(n=>customElements.get('celrift-'+n)&&document.querySelector('celrift-'+n)?.ready)",
                        arg=NAMES)
                    assert page.evaluate('window.CelRiftFX?.version===2')
                    assert not errors and not failures and not external, (errors, failures, external)
                    ctx.close()
                    print('PASS all 60 CLI-installed elements in Chromium: '+motion, flush=True)
                browser.close()
        finally:
            server.shutdown()
            thread.join()


def main():
    check_registry_contract()
    with tempfile.TemporaryDirectory(prefix='celrift-registry-install-') as tmp:
        tmp = Path(tmp)
        built = tmp / 'r'
        run(CLI + ['build', '--output', str(built)])
        run(['python3', 'tools/check-hosted-registry.py', str(built)])
        app = tmp / 'consumer'
        configure(app)
        baseline = {str(p.relative_to(app)): p.read_bytes() for p in app.rglob('*') if p.is_file()}
        with ThreadingHTTPServer(('127.0.0.1', 0),
                                 partial(SimpleHTTPRequestHandler, directory=str(built))) as server:
            thread = threading.Thread(target=server.serve_forever, daemon=True)
            thread.start()
            base = f'http://127.0.0.1:{server.server_port}'
            try:
                def install(names):
                    run(CLI + ['add', *[f'{base}/{n}.json' for n in names],
                               '--yes', '--overwrite'], cwd=app)
                install(['button'])
                installed = {'button'}
                check_installed(app, installed, baseline)
                remaining = [n for n in NAMES if n not in installed]
                for start in range(0, len(remaining), 10):
                    batch = remaining[start:start+10]
                    install(batch)
                    installed.update(batch)
                    check_installed(app, installed, baseline)
                # Test repeat installation of a shared-notice entry after all others.
                install(['button', 'slider'])
                check_installed(app, set(NAMES), baseline)
            finally:
                server.shutdown()
                thread.join()
        browser_check(app)
    print('PASS Phase O: 60 registry entries installed via pinned CLI and verified in browser; no publication', flush=True)


if __name__ == '__main__':
    main()
