"""Step a CelRift demo clock and render a local contact sheet via Playwright."""
import argparse
import base64
import math
from pathlib import Path
from urllib.parse import urlsplit

from playwright.sync_api import sync_playwright


def action(value):
    at, separator, selector = value.partition(':')
    try:
        seconds = float(at)
    except ValueError as exc:
        raise argparse.ArgumentTypeError('Expected seconds:selector') from exc
    if not separator or not selector.strip() or not math.isfinite(seconds) or seconds < 0:
        raise argparse.ArgumentTypeError('Expected nonnegative seconds and a selector')
    return seconds, selector.strip()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('url')
    parser.add_argument('--times', default='0,0.1,0.2,0.4')
    parser.add_argument('--act', action='append', type=action, default=[])
    parser.add_argument('--select', default='')
    parser.add_argument('--out', type=Path, default=Path('sheet.png'))
    parser.add_argument('--pad', type=float, default=140)
    parser.add_argument('--zoom', type=float, default=1)
    parser.add_argument('--width', type=int, default=900)
    parser.add_argument('--height', type=int, default=800)
    parser.add_argument('--cols', type=int)
    args = parser.parse_args()
    if urlsplit(args.url).scheme not in ('http', 'https'):
        parser.error('Expected an HTTP(S) page')
    try:
        times = [float(part) for part in args.times.split(',')]
    except ValueError:
        parser.error('Expected comma-separated frame times')
    if len(times) > 80 or any(not math.isfinite(t) or not 0 <= t <= 120 for t in times) or times != sorted(times):
        parser.error('Frame times must be sorted, finite, and between 0 and 120 seconds (up to 80 frames)')
    if not (math.isfinite(args.pad) and math.isfinite(args.zoom) and args.pad >= 0 and
            0 < args.zoom <= 4 and args.width > 0 and args.height > 0):
        parser.error('Invalid frame dimensions')
    cols = min(4, len(times)) if args.cols is None else args.cols
    if cols < 1:
        parser.error('Expected at least one column')
    acts = sorted(args.act, key=lambda item: item[0])
    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        page = browser.new_page(viewport={'width': args.width, 'height': args.height})
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.goto(args.url, wait_until='load')
        page.wait_for_function('!!window.CelRiftFX')
        box = page.evaluate("""selector => {
          const el = selector ? selector.split(' >>> ').reduce((root,part,i)=>
            (i ? root?.shadowRoot : root)?.querySelector(part),document)
            : [...document.querySelectorAll('*')].find(e=>e.localName.startsWith('celrift-'));
          if(!el) throw new Error('No component to frame');
          el.scrollIntoView({block:'center'});
          const b=el.getBoundingClientRect();
          return {x:b.x+window.scrollX,y:b.y+window.scrollY,w:b.width,h:b.height};
        }""", args.select)
        clip = {'x': max(0, box['x']-args.pad), 'y': max(0, box['y']-args.pad),
                'width': box['w']+2*args.pad, 'height': box['h']+2*args.pad}
        page.evaluate('() => { window.CelRiftFX.paused=true; }')
        clock = 0

        def advance(t):
            nonlocal clock
            page.evaluate('frames => { for(let i=0;i<frames;i++) window.CelRiftFX.advance(1/60); }',
                          round((t-clock)*60))
            clock = t

        shots = []
        for time in times:
            while acts and acts[0][0] <= time:
                at, selector = acts.pop(0)
                advance(at)
                page.evaluate("""selector => {
                  const el=selector.split(' >>> ').reduce((root,part,i)=>
                    (i?root?.shadowRoot:root)?.querySelector(part),document);
                  if(!el)throw new Error('No element matched the action selector');
                  el.click();
                }""", selector)
            advance(time)
            shots.append([time, base64.b64encode(page.screenshot(clip=clip)).decode('ascii')])
        if errors:
            raise RuntimeError('Page reported errors: ' + '; '.join(errors))
        # Use a fresh page so the viewed application's CSP doesn't affect the sheet.
        sheet = browser.new_page()
        result = sheet.evaluate("""async ({shots,zoom,cols}) => {
          const imgs=await Promise.all(shots.map(([,data])=>new Promise((resolve,reject)=>{
            const image=new Image();image.onload=()=>resolve(image);image.onerror=reject;
            image.src='data:image/png;base64,'+data;
          })));
          const width=imgs[0].width*zoom,height=imgs[0].height*zoom,rows=Math.ceil(imgs.length/cols);
          const canvas=document.createElement('canvas');
          canvas.width=(width+8)*cols+8;canvas.height=(height+26)*rows+8;
          if(canvas.width*canvas.height>32_000_000)throw new Error('Contact sheet is too large');
          const g=canvas.getContext('2d');g.fillStyle='#2b2b30';
          g.fillRect(0,0,canvas.width,canvas.height);g.font='13px monospace';
          imgs.forEach((image,i)=>{
            const x=8+(i%cols)*(width+8), y=8+Math.floor(i/cols)*(height+26);
            g.fillStyle='#d0c0d8';g.fillText(shots[i][0].toFixed(2)+' s',x,y+12);
            g.drawImage(image,x,y+18,width,height);
          });
          return canvas.toDataURL('image/png').split(',')[1];
        }""", {'shots': shots, 'zoom': args.zoom, 'cols': cols})
        args.out.write_bytes(base64.b64decode(result, validate=True))
        browser.close()
    print(f'{len(times)} frames, saved {args.out}; no script errors')


if __name__ == '__main__':
    main()
