"""Test the tracing tool's non-destructive file handling with synthetic image/trace inputs.

Does not test artwork fidelity or the optional third-party tracing libraries.
"""
import json
import runpy
import shutil
import sys
import tempfile
import types
from pathlib import Path
from unittest.mock import patch

source = Path(__file__).resolve().parent / 'trace.py'
class FakeArray:
    shape = (2, 3, 4)
    def __getitem__(self, index): return self
    def __le__(self, other): return self

with tempfile.TemporaryDirectory() as temp:
    root = Path(temp)
    (root / 'tools').mkdir()
    images = root / 'art' / 'words'
    images.mkdir(parents=True)
    script = root / 'tools' / 'trace.py'
    shutil.copyfile(source, script)
    core = root / 'core.js'
    existing = {'keep': [4, 5, 'M0 0Z'], 'sample': [6, 7, 'M1 1Z']}
    initial = '// before\n// >>> words\nconst WORDS = ' + json.dumps(existing) + ';\n// <<< words\n// after\n'
    core.write_text(initial, encoding='utf-8')
    (images / 'sample.webp').touch()
    fake_np = types.ModuleType('numpy')
    fake_np.array = lambda _: FakeArray()
    fake_trace = types.ModuleType('potrace')
    fake_trace.Bitmap = lambda _: types.SimpleNamespace(trace=lambda **kw: [])
    fake_pil = types.ModuleType('PIL')
    fake_pil.Image = types.SimpleNamespace(open=lambda _: types.SimpleNamespace(convert=lambda _: object()))
    with patch.dict(sys.modules, {'numpy':fake_np, 'potrace':fake_trace, 'PIL':fake_pil}):
        with patch.object(sys, 'argv', [str(script)]):
            runpy.run_path(str(script), run_name='__main__')
        assert core.read_text(encoding='utf-8') == initial, 'Dry run changed source'
        with patch.object(sys, 'argv', [str(script), '--write']):
            runpy.run_path(str(script), run_name='__main__')
        updated = core.read_text(encoding='utf-8')
        data = json.loads(updated.split('const WORDS = ',1)[1].split(';\n// <<< words',1)[0])
        assert data['keep'] == existing['keep'], 'Untraced lettering definition lost'
        assert data['sample'] == [3, 2, ''], 'Selected definition not refreshed'
        assert updated.startswith('// before\n') and updated.endswith('// after\n'), 'Non-word source changed'
        (images / 'sample.webp').unlink()
        with patch.object(sys, 'argv', [str(script), '--write']):
            try:
                runpy.run_path(str(script), run_name='__main__')
            except SystemExit as exc:
                assert 'No source lettering images' in str(exc)
            else:
                raise AssertionError('Empty artwork directory must not be written')
        assert core.read_text(encoding='utf-8') == updated
print('PASS: tracing dry run, selective update, retained paths and empty-input guard')
