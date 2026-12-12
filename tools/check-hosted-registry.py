"""Validate built hosted registry against the tracked source; read-only."""
import json
import sys
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
OUTPUT=Path(sys.argv[1]).resolve()
SOURCE=json.loads((ROOT/'registry.json').read_text(encoding='utf-8'))
NAMES={item['name'] for item in SOURCE['items']}
assert len(NAMES)==30
assert {p.name for p in OUTPUT.glob('*.json')}=={'registry.json',*(n+'.json' for n in NAMES)}
catalog=json.loads((OUTPUT/'registry.json').read_text(encoding='utf-8'))
assert {i['name'] for i in catalog['items']}==NAMES
for item in SOURCE['items']:
    built=json.loads((OUTPUT/(item['name']+'.json')).read_text(encoding='utf-8'))
    assert built['name']==item['name'] and built['type']==item['type'], item['name']
    original={f['path']:f for f in item['files']}
    assert {f['path'] for f in built['files']}==set(original), item['name']
    for f in built['files']:
        p=(ROOT/f['path']).resolve()
        assert p.is_relative_to(ROOT) and p.is_file()
        assert f['target']==original[f['path']]['target'] and f['type']==original[f['path']]['type']
        assert f['content'].rstrip('\n')==p.read_text(encoding='utf-8').rstrip('\n'),f['path']+' hosted content differs'
    print('PASS hosted registry '+item['name']+' — source, license and notice')
print('PASS 30 hosted registry entries and catalog')
