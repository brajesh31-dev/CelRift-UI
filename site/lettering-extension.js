/* CelRift UI supplementary brush forms. Copyright (c) 2026 Brajesh Kumar. MIT; see ../LICENSE. */
(() => {
  'use strict';
  if (window.CelRiftLetteringExtension) return;

  // Each row is an individually directed brush skeleton: x, y, and width at
  // each ink-pressure stop, in a 100-unit field. No font, canvas text or font
  // file participates in the result. The solid, hollow and dotted finishes
  // are provided by the same CelRiftFX renderer used by the original sheets.
  const ink = {
    ア:[[[13,21,8],[86,18,15],[67,38,16],[54,47,4]],[[52,35,13],[48,58,17],[36,78,16],[20,89,4]]],
    イ:[[[84,14,8],[67,34,20],[46,51,17],[17,65,4]],[[54,43,9],[55,66,17],[52,91,7]]],
    ウ:[[[47,9,8],[48,29,16]],[[23,35,7],[23,54,14]],[[23,35,10],[81,34,16],[72,58,18],[57,78,17],[33,91,4]]],
    エ:[[[22,24,7],[79,22,15]],[[50,25,12],[49,71,19]],[[12,75,7],[89,71,17]]],
    オ:[[[16,36,8],[89,33,16]],[[64,15,10],[63,76,18],[57,88,12],[44,84,4]],[[60,44,10],[42,62,18],[17,77,4]]],
    カ:[[[18,35,7],[81,31,15],[75,65,16],[66,88,13],[53,81,5]],[[53,15,6],[48,42,19],[34,69,20],[14,88,4]]],
    キ:[[[24,30,7],[78,23,15]],[[12,58,7],[85,50,18]],[[47,12,8],[58,53,17],[69,89,10]]],
    ク:[[[45,11,8],[31,35,17],[16,53,4]],[[34,31,9],[82,24,15],[66,57,20],[48,78,18],[22,90,4]]],
    ケ:[[[29,11,8],[25,37,17],[14,53,4]],[[27,37,7],[87,34,16]],[[65,38,10],[58,63,20],[46,80,16],[29,91,4]]],
    コ:[[[17,27,7],[79,24,17],[74,78,18]],[[16,80,8],[81,76,15]]],
    サ:[[[12,40,6],[88,37,16]],[[33,22,9],[31,58,15]],[[70,13,8],[67,59,20],[47,86,13],[33,91,4]]],
    シ:[[[18,23,11],[39,31,4]],[[12,46,12],[35,55,4]],[[17,83,9],[44,73,20],[67,55,17],[87,30,4]]],
    ス:[[[19,28,8],[77,20,15],[62,48,22],[40,72,17],[14,86,4]],[[56,55,10],[82,79,16],[88,86,7]]],
    セ:[[[13,44,8],[87,31,17],[74,51,13],[62,59,4]],[[36,15,10],[35,68,18],[42,83,16],[76,84,7]]],
    ソ:[[[23,22,10],[34,51,5]],[[83,17,9],[73,52,21],[51,76,16],[24,89,4]]],
    タ:[[[43,11,8],[29,34,17],[15,50,4]],[[34,27,9],[83,23,16],[70,54,21],[53,75,17],[29,90,4]],[[36,44,9],[60,57,11]]],
    チ:[[[30,31,7],[74,17,15]],[[13,50,7],[88,46,18]],[[57,30,9],[54,64,20],[43,81,17],[26,92,4]]],
    ツ:[[[21,26,10],[30,47,5]],[[44,18,10],[52,40,5]],[[82,19,8],[72,54,21],[48,77,17],[22,89,4]]],
    テ:[[[25,24,8],[77,20,16]],[[11,50,8],[88,45,17]],[[62,49,9],[57,70,21],[42,86,15],[25,92,4]]],
    ト:[[[32,14,11],[32,54,19],[30,90,9]],[[33,39,9],[62,51,18],[76,60,7]]],
    ナ:[[[13,40,7],[87,35,17]],[[57,12,9],[57,54,20],[48,76,18],[28,91,4]]],
    ニ:[[[25,32,8],[75,26,18]],[[11,76,8],[88,69,19]]],
    ノ:[[[77,16,7],[67,45,21],[52,68,21],[18,91,4]]],
    ネ:[[[42,11,7],[57,25,10]],[[18,42,7],[79,33,15],[59,56,20],[36,73,16],[17,81,4]],[[53,59,9],[53,90,14]],[[61,58,8],[82,72,12]]],
    ヌ:[[[17,28,7],[81,20,16],[67,50,20],[47,72,19],[19,88,4]],[[34,47,8],[59,63,17],[83,81,7]]],
    ハ:[[[38,22,8],[31,53,19],[12,81,5]],[[64,24,8],[73,52,16],[87,78,8]]],
    ヒ:[[[20,19,8],[20,64,17],[34,79,17],[80,79,9]],[[22,48,9],[54,38,17],[75,28,7]]],
    フ:[[[15,27,7],[87,22,16],[72,48,22],[57,69,18],[30,90,4]]],
    ヘ:[[[11,63,8],[40,34,17],[48,32,13],[89,73,8]]],
    ホ:[[[17,34,7],[85,29,16]],[[52,11,9],[52,79,17],[47,89,8],[34,83,4]],[[27,51,8],[13,78,5]],[[71,49,9],[85,74,7]]],
    マ:[[[12,28,7],[91,23,16],[75,49,21],[55,67,9]],[[35,50,8],[62,77,15],[68,87,8]]],
    ミ:[[[24,22,8],[64,30,18],[79,34,5]],[[23,45,7],[68,55,17]],[[16,70,8],[63,80,18],[83,89,5]]],
    ム:[[[51,15,8],[39,47,18],[18,78,14],[80,71,13]],[[68,51,9],[86,84,8]]],
    メ:[[[79,19,8],[59,51,20],[40,71,19],[17,89,4]],[[29,40,8],[53,58,18],[77,77,7]]],
    モ:[[[21,27,8],[75,22,16]],[[13,48,8],[88,43,18]],[[45,26,10],[45,71,17],[55,83,16],[80,82,7]]],
    ヤ:[[[12,43,8],[87,28,16],[76,50,13],[65,58,4]],[[34,14,9],[49,57,19],[60,91,8]]],
    ユ:[[[23,29,7],[77,24,15],[72,72,17]],[[11,77,7],[90,73,17]]],
    ヨ:[[[21,25,7],[80,21,17],[76,84,15]],[[23,53,7],[77,49,15]],[[19,83,7],[77,79,16]]],
    ラ:[[[29,21,8],[76,18,16]],[[16,41,7],[87,36,17],[73,61,20],[52,80,14],[33,90,4]]],
    リ:[[[26,16,9],[27,52,16]],[[75,13,8],[72,55,20],[56,79,15],[32,91,4]]],
    ル:[[[41,22,7],[38,58,19],[21,82,13],[11,88,4]],[[61,16,9],[59,84,17],[77,67,15],[89,53,4]]],
    レ:[[[27,18,8],[27,83,17],[50,75,20],[73,58,18],[91,42,4]]],
    ロ:[[[18,28,8],[20,81,16]],[[19,28,9],[86,23,16],[79,77,17]],[[20,80,8],[79,76,14]]],
    ワ:[[[19,29,8],[24,55,14]],[[21,31,8],[84,22,17],[77,51,21],[58,75,15],[33,89,4]]],
    ン:[[[20,30,12],[43,41,5]],[[18,81,8],[44,72,21],[67,54,17],[86,27,4]]],
    ー:[[[13,52,7],[87,46,17]]],
    '!':[[[45,14,15],[42,65,4]],[[38,81,13],[40,88,12]]],
    '…':[[[21,80,8],[23,83,8]],[[46,79,8],[49,82,8]],[[72,77,8],[75,80,8]]],
  };
  const marks = {
    ガ:['カ','voice'],ギ:['キ','voice'],グ:['ク','voice'],ゲ:['ケ','voice'],ゴ:['コ','voice'],
    ザ:['サ','voice'],ジ:['シ','voice'],ズ:['ス','voice'],ゼ:['セ','voice'],ゾ:['ソ','voice'],
    ダ:['タ','voice'],ヂ:['チ','voice'],ヅ:['ツ','voice'],デ:['テ','voice'],ド:['ト','voice'],
    バ:['ハ','voice'],ビ:['ヒ','voice'],ブ:['フ','voice'],ベ:['ヘ','voice'],ボ:['ホ','voice'],
    パ:['ハ','round'],ピ:['ヒ','round'],プ:['フ','round'],ペ:['ヘ','round'],ポ:['ホ','round'],
  };
  const small={ァ:'ア',ィ:'イ',ゥ:'ウ',ェ:'エ',ォ:'オ',ッ:'ツ',ャ:'ヤ',ュ:'ユ',ョ:'ヨ'};
  const voice=[[[76,7,7],[83,19,4]],[[89,2,7],[95,13,4]]];
  const circle=[[[88,4,5],[94,8,7],[93,15,6],[87,18,7],[81,13,6],[81,7,6],[88,4,5]]];

  // Mood controls brush pressure and composition, not playback timing.
  const mood = {
    impact:[1.76,.31,.15,1.03], rush:[1.41,.42,.16,1.06], hush:[1.30,.24,.11,1.06],
    flash:[1.48,.32,.14,1.00], texture:[1.55,.30,.10,1.04], rhythm:[1.57,.28,.13,1.01],
  };
  const catalog=[
    ['dosun','ドスン!','solid','impact','Heavy landing'],
    ['dokan','ドカン!!','solid','impact','Explosive impact'],
    ['zushin','ズシン!','solid','impact','Weighty thud'],
    ['gashan','ガシャン!','solid','impact','Clang and crash'],
    ['gatsun','ガツン!','solid','impact','Hard knock'],
    ['gakon','ガコン!','solid','impact','Heavy mechanical clunk'],
    ['baki','バキッ!','solid','impact','Sharp break'],
    ['goki','ゴキッ!','solid','impact','Hard crack'],
    ['mekimeki','メキメキ','dotted','impact','Creaking under force'],
    ['zudododo','ズドドド!','solid','impact','Repeated deep impacts'],
    ['gan-gan','ガンガン','solid','rhythm','Repeated pounding'],
    ['don-don','ドンドン','solid','rhythm','Thumping in succession'],
    ['ton-ton','トントン','hollow','rhythm','Light knocking'],
    ['kotsu-kotsu','コツコツ','solid','rhythm','Small taps'],
    ['gatan','ガタン!','solid','impact','Object dropping or shifting'],
    ['gata-gata','ガタガタ','dotted','rhythm','Loose rattling'],
    ['goro-goro','ゴロゴロ','hollow','rhythm','Rolling rumble'],
    ['gara-gara','ガラガラ','solid','rhythm','Clatter'],
    ['doki-doki','ドキドキ','hollow','rhythm','Heart pounding'],
    ['pachi-pachi','パチパチ','dotted','flash','Clapping or crackling'],
    ['biri-biri','ビリビリ','dotted','flash','Electric or tearing vibration'],
    ['bari-bari','バリバリ','solid','flash','Loud crackle'],
    ['pika','ピカッ!','hollow','flash','Single flash'],
    ['pika-pika','ピカピカ','dotted','flash','Repeated shining'],
    ['kira-kira','キラキラ','hollow','flash','Twinkle'],
    ['zukin','ズキン!','solid','impact','Sudden sharp throb'],
    ['chika-chika','チカチカ','dotted','flash','Flickering light'],
    ['pin','ピン!','hollow','flash','Clear ping'],
    ['piriri','ピリリ!','solid','flash','Brief sharp tingle'],
    ['buun','ブーン','solid','rush','Low buzzing or whoosh'],
    ['gyun','ギュン!','solid','rush','Sudden fast movement'],
    ['shaa','シャー!','solid','rush','Hiss or forceful sweep'],
    ['saa','サーッ!','dotted','rush','A sweeping rush'],
    ['zaa-zaa','ザーザー','dotted','rush','Heavy rain'],
    ['potsu-potsu','ポツポツ','hollow','hush','Scattered drops'],
    ['pota','ポタッ','hollow','hush','Single drop'],
    ['sara-sara','サラサラ','hollow','hush','Light rustle or flow'],
    ['shito-shito','シトシト','dotted','hush','Soft steady rain'],
    ['fuwafuwa','フワフワ','hollow','hush','Light and airy'],
    ['yura-yura','ユラユラ','hollow','hush','Swaying'],
    ['kuru-kuru','クルクル','hollow','rhythm','Twirling in circles'],
    ['guru-guru','グルグル','dotted','rhythm','Continuous spinning'],
    ['koro-koro','コロコロ','hollow','rhythm','Small object rolling'],
    ['puku-puku','プクプク','hollow','hush','Little bubbles'],
    ['gobo-gobo','ゴボゴボ','solid','texture','Deep bubbling'],
    ['goku-goku','ゴクゴク','solid','rhythm','Audible gulping'],
    ['waku-waku','ワクワク','hollow','flash','Anticipation'],
    ['sowa-sowa','ソワソワ','dotted','hush','Restless movement'],
    ['peta-peta','ペタペタ','solid','texture','Sticky pattering'],
    ['zara-zara','ザラザラ','dotted','texture','Rough gritty texture'],
  ];

  const F = value => Number(value.toFixed(1));
  const jitter=(n)=>{const x=Math.sin(n*12.9898+78.233)*43758.5453;return (x-Math.floor(x))-.5;};
  function brush(stops, seed, pressure, map, shape) {
    const left=[],right=[];
    for(let j=0;j<stops.length-1;j++){
      const a=stops[j], b=stops[j+1];
      const tx=b[0]-a[0], ty=b[1]-a[1], len=Math.hypot(tx,ty)||1;
      const nx=-ty/len, ny=tx/len;
      const n=Math.max(3,Math.ceil(len/6));
      for(let k=0;k<=n;k++){
        const t=k/n, x=a[0]+t*tx, y=a[1]+t*ty;
        const radius=(a[2]+t*(b[2]-a[2]))*.5*pressure;
        const rough=jitter(seed+j*57+k*7)*Math.min(4.2,radius*.58);
        left.push(map(x+nx*(radius+rough),y+ny*(radius+rough)));
        right.push(map(x-nx*(radius-rough*.71),y-ny*(radius-rough*.71)));
      }
    }
    shape.push([...left,...right.reverse()]);
    const end=stops.at(-1), previous=stops.at(-2);
    const len=Math.hypot(end[0]-previous[0],end[1]-previous[1])||1;
    const tx=(end[0]-previous[0])/len, ty=(end[1]-previous[1])/len;
    const nx=-ty, ny=tx, w=Math.max(1.2,end[2]*pressure*.22);
    for(let i=0;i<3;i++){
      const offset=(i-1)*w*.71;
      const taper=4+(jitter(seed+i*31)+.5)*10;
      shape.push([
        map(end[0]-tx*4+nx*(offset-1),end[1]-ty*4+ny*(offset-1)),
        map(end[0]-tx*4+nx*(offset+1),end[1]-ty*4+ny*(offset+1)),
        map(end[0]+tx*taper+nx*offset,end[1]+ty*taper+ny*offset),
      ]);
    }
  }
  function vector(jp, profile, index) {
    const [weight,lean,rise,space]=mood[profile];
    const shape=[];
    let advance=0;
    for(const [i,char] of [...jp].entries()){
      const slender=char==='!'||char==='…';
      const paired=marks[char];
      const mini=small[char];
      const strokes=ink[paired?.[0]||mini||char];
      if(!strokes)throw Error('No brush study for '+char);
      const scale=mini ? .63 : slender ? .70 : .90+jitter(index*39+i*13)*.17;
      const shift=mini ? 31 : slender ? 5 : jitter(index*53+i*29)*11;
      const broad=(paired ? .90 : 1)*(profile==='rush'?.91:1);
      const map=(x,y)=>[advance+scale*(x*broad-lean*(y-52)),scale*y*1.17+shift-(advance+scale*(x-52))*rise];
      for(const [j,stroke] of strokes.entries()) brush(stroke,index*211+i*97+j*11,weight,map,shape);
      if(paired){
        for(const [j,stroke] of (paired[1]==='voice'?voice:circle).entries()) brush(stroke,index*109+i*43+j*19,1,map,shape);
      }
      advance+=(slender?(char==='!'?36:51):mini?51:77)*space;
    }
    const coordinate=shape.flat();
    const left=Math.min(...coordinate.map(p=>p[0]))-2;
    const top=Math.min(...coordinate.map(p=>p[1]))-2;
    const width=Math.ceil(Math.max(...coordinate.map(p=>p[0]))-left+2);
    const height=Math.ceil(Math.max(...coordinate.map(p=>p[1]))-top+2);
    const path=shape.map(poly=>poly.map(([x,y],i)=>(i?'L':'M')+F(x-left)+' '+F(y-top)).join('')+'Z').join('');
    return [width,height,path];
  }
  const retainedFinishes = new Set(['ton-ton','goro-goro','doki-doki','pachi-pachi','pika-pika','potsu-potsu','fuwafuwa','yura-yura','zaa-zaa','kira-kira']);
  const first=Object.freeze(catalog.map(([id,jp,finish,profile,meaning])=>Object.freeze(['brush-'+id,jp,retainedFinishes.has(id)?finish:'solid',profile,meaning])));
  const expansion=Array.isArray(window.CelRiftLetteringExpansion)?window.CelRiftLetteringExpansion:[];
  const rows=Object.freeze([...first,...expansion]);
  const indexes=new Map(rows.map(([id],i)=>[id,i]));
  const loaded=new WeakMap();
  function register(fx, requested){
    if(typeof fx?.registerWords!=='function') return false;
    if(indexes.size!==rows.length || (expansion.length!==0 && expansion.length!==120)) return false;
    const index=requested===undefined?0:indexes.get(requested);
    if(index===undefined) return false;
    const start=index<50?0:50+Math.floor((index-50)/20)*20;
    const end=start===0?50:start+20;
    const prior=loaded.get(fx)||new Set();
    if(prior.has(start)) return true;
    const values=Object.fromEntries(rows.slice(start,end).map(([id,jp,,profile],i)=>[id,vector(jp,profile,start+i)]));
    if(Object.keys(values).some(id=>Object.hasOwn(fx.words,id)))return false;
    fx.registerWords(values);
    if(!Object.keys(values).every(id=>Object.hasOwn(fx.words,id)))return false;
    prior.add(start);loaded.set(fx,prior);
    return true;
  }
  window.CelRiftLetteringExtension=Object.freeze({rows,register});
})();
