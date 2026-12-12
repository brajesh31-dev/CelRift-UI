"""Deterministic repeated real CelRiftFX drawing and cleanup under load."""
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
with sync_playwright() as p:
    browser=p.chromium.launch()
    for motion in ('reduce','no-preference'):
        for quality in ('low','high'):
            page=browser.new_page(viewport={'width':1440,'height':900},device_scale_factor=2,reduced_motion=motion)
            errors=[]
            page.on('pageerror',lambda e:errors.append(str(e)))
            page.set_content('<main></main>')
            page.add_script_tag(content=(ROOT/'core.js').read_text())
            result=page.evaluate("""quality=>{
              const fx=window.CelRiftFX;
              fx.paused=true;fx.setQuality(quality);
              let peak=0,canvasPeak=0;
              for(let i=0;i<240;i++){
                if(i%3===0){
                  const x=120+(i*17)%1100,y=160+(i*11)%500;
                  fx.burst(x,y,{r:24,life:.34});
                  fx.puff(x,y,{n:3,size:8,life:.5});
                  fx.lines(x,y,{n:3,len:20,life:.24});
                  fx.sfx('don',x,y,{size:64,life:.5});
                }
                fx.advance(.016);
                const d=fx.diagnostics(),c=document.querySelector('canvas.celrift-fx');
                peak=Math.max(peak,d.activeEffects);
                canvasPeak=Math.max(canvasPeak,c?c.width*c.height:0);
              }
              for(let i=0;i<180;i++)fx.advance(.016);
              return {peak,canvasPeak,final:fx.diagnostics()};
            }""",quality)
            assert result['canvasPeak']<=8000000,(motion,quality,result)
            assert result['final']['activeEffects']==0 and result['final']['pendingTimers']==0 and result['final']['frameCallbacks']==0 and result['final']['callbackErrors']==0,(motion,quality,result)
            if motion=='reduce':
                assert result['peak']==0,(motion,quality,result)
            else:
                assert 0<result['peak']<=1500,(motion,quality,result)
            assert not errors,(motion,quality,errors)
            print('PASS stress '+motion+' '+quality+' '+str(result),flush=True)
            page.close()
    browser.close()
print('PASS repeated effects, bounded backing pixels and idle cleanup',flush=True)
