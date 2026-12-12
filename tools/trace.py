# Trace the lettering sprites in art/words/ into SVG path data and write them into core.js, between the WORDS markers.
# The sprites are solid shapes on transparency, so tracing them loses nothing and the components carry no image files.
#
#   uv run --with potracer --with pillow --with numpy python tools/trace.py [--write]
import argparse, json, re, sys
from pathlib import Path
import numpy as np, potrace
from PIL import Image

root = Path(__file__).resolve().parent.parent
parser = argparse.ArgumentParser(description='Refresh selected lettering from available source images without removing other paths.')
parser.add_argument('--write', action='store_true', help='Write refreshed paths to core.js; default is a dry run.')
args = parser.parse_args()
core = root / 'core.js'
src = core.read_text(encoding='utf-8')
pattern = r'(// >>> words[^\n]*\nconst WORDS = )(\{[\s\S]*?\})(;\n// <<< words)'
match = re.search(pattern, src)
if not match or len(re.findall(pattern, src)) != 1:
    sys.exit('Expected exactly one WORDS block in core.js')
words = json.loads(match.group(2))
original_names = set(words)
images = sorted((root / 'art/words').glob('*.webp'))
if not images:
    sys.exit('No source lettering images found; refusing to write')
for f in images:
    a = np.array(Image.open(f).convert('RGBA'))
    h, w = a.shape[:2]
    m = a[..., 3] <= 128                     # potracer traces the False pixels
    path = potrace.Bitmap(m).trace(turdsize=8, alphamax=1.0, opticurve=True, opttolerance=0.5)
    n = lambda v: str(int(round(v)))
    p = lambda q: n(q.x) + ' ' + n(q.y)
    d = []
    for c in path:
        d.append('M' + p(c.start_point))
        for s in c.segments:
            d.append(('L' + p(s.c) + 'L' + p(s.end_point)) if s.is_corner else ('C' + p(s.c1) + ' ' + p(s.c2) + ' ' + p(s.end_point)))
        d.append('Z')
    words[f.stem] = [w, h, re.sub(r' -', '-', ''.join(d))]
    print(f.stem, w, h, len(words[f.stem][2]), file=sys.stderr)

if not original_names.issubset(words):
    sys.exit('Refusing to remove existing lettering definitions')
block = json.dumps(words, ensure_ascii=False, separators=(',', ':'))
next_src = src[:match.start(2)] + block + src[match.end(2):]
print(f'{len(images)} images processed; {len(words)} definitions retained.')
if args.write:
    core.write_text(next_src, encoding='utf-8')
    print('Updated core.js; run node tools/build.mjs to synchronize generated copies.')
else:
    print('Dry run only. Use --write to apply the refreshed paths.')
