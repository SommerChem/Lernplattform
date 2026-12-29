// Beide Versuche verwenden dieselben Stoffbilanzen bei 25 °C.
function createAgClLab(origin){
'use strict';
const $=id=>document.getElementById('ag-'+id);
// Stoffmengen in µmol, Volumen in mL, Konzentrationen in µmol/L.
const K=170, sat=Math.sqrt(K);
const presets=[
 {v:20,ag:40,w:20,cl:40},
 {v:10,ag:100,w:40,cl:20},
 {v:20,ag:20,w:20,cl:20},
 {v:40,ag:sat,w:0,cl:sat}
];
const clamp=x=>Math.min(1,Math.max(0,x));
const smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
const fmt=(x,n=2)=>x.toFixed(n).replace('.',',');
function measure(s){
 const ag=(s.a-s.s)*1000/s.v,cl=(s.c-s.s)*1000/s.v;
 const q=ag*cl;
 return {ag,cl,q,ratio:q/K,sign:Math.abs(q-K)<1e-7?0:q>K?1:-1};
}
function equilibrium(s){
 // (a − x)(c − x) = K · V², mit V in L. Nur die kleinere Nullstelle ist physikalisch möglich.
 const x=(s.a+s.c-Math.hypot(s.a-s.c,2*sat*s.v/1000))/2;
 return {...s,s:x<1e-10?0:x};
}
function initial(p){
 if(!p.w){const amount=sat*p.v/1000+.28;return {a:amount,c:amount,s:.28,v:p.v,removed:0}}
 return {a:p.v*p.ag/1000,c:0,s:0,v:p.v,removed:0};
}
function add(s,kind,p){
 const next={...s};
 switch(kind){
 case 'mix':next.v+=p.w;next.c+=p.w*p.cl/1000;break;
 case 'water':next.v+=20;break;
 case 'salt':next.v+=1;next.c+=.4;break;
 case 'filter':next.a-=s.s;next.c-=s.s;next.removed+=s.s;next.s=0;break;
 }
 return next;
}
const names={mix:'Mischen',water:'Wasserzugabe',salt:'Chloridzugabe',filter:'Filtration'};
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let p,state,ready,run,historyRows,previous,instant,lastKind,stage,paused,clock=0,sceneTime=0;
function reset(){
 p=presets[+$('exp').value];
 state=initial(p);ready=!p.w;run=null;previous=instant=null;lastKind='';stage='ready';paused=false;
 historyRows=[['Start',state]];clock=sceneTime=0;
 $('recipe').textContent=ready?'40,0 mL gesättigte Lösung über 0,280 µmol festem AgCl.':fmt(p.v,1)+' mL AgNO₃-Lösung ('+p.ag+' µmol/L) und '+fmt(p.w,1)+' mL NaCl-Lösung ('+p.cl+' µmol/L).';
 closeAnswer();render();paint();
}
function begin(kind){
 if(run||ready===(kind==='mix')||kind==='filter'&&!state.s)return;
 const added=add(state,kind,p);
 if(added.v>100)return;
 previous=state;instant=added;lastKind=kind;
 const end=equilibrium(added);
 const direction=kind==='filter'?0:Math.sign(Math.round((end.s-added.s)*1e9));
 run={end,direction,duration:kind==='filter'?2.8:direction>0?6.6:direction<0?4.1:1.55};
 paused=false;stage=kind==='filter'?'filter':'pour';clock=0;
 closeAnswer();render();paint();
 if(!$('motion').checked)advance(run.duration);
}
function advance(dt,fast=false){
 if(!run||paused&&!fast)return;
 if(fast){clock=run.duration;paused=false}
 else clock=Math.min(clock+dt,run.duration);
 if(stage==='pour'&&clock>=.8){
   state=instant;
   stage='mixed';
   if($('stop').checked&&!fast){clock=.8;paused=true;render();paint();return}
 }
 if(stage==='filter'){
   const moved=previous.s*smooth(clock/2.5);
   state={...previous,a:previous.a-moved,c:previous.c-moved,s:previous.s-moved,removed:previous.removed+moved};
 }
 if(lastKind!=='filter'&&clock>=.8){
   const f=smooth((clock-1.10)/(run.direction>0?1.9:2.9));
   state={...instant,s:instant.s+(run.end.s-instant.s)*f};
   stage=clock<1.10?'mixed':run.direction>0?(clock<3?'forming':'settling'):run.direction<0?'dissolving':'clear';
 }
 if(clock>=run.duration-1e-8){
   state=run.end;run=null;stage='done';ready=true;paused=false;
   historyRows.push([names[lastKind],state]);
 }
 render();paint();
}
function pause(){
 if(!run)return;
 paused=!paused;
 if(!paused&&!$('motion').checked)advance(run.duration);
 else render();
}

const ctx=$('glass').getContext('2d');
ctx.scale(2,2);
const tau=Math.PI*2;
function gradient(x,y,u,v,...cols){
 const g=ctx.createLinearGradient(x,y,u,v);
 cols.forEach((c,i)=>g.addColorStop(i/(cols.length-1),c));
 return g;
}
function oval(x,y,rx,ry,fill,stroke,lw=1){
 ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,tau);
 if(fill){ctx.fillStyle=fill;ctx.fill()}
 if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw;ctx.stroke()}
}
function box(x,y,w,h,fill,r=0){
 ctx.fillStyle=fill;
 if(!r)return ctx.fillRect(x,y,w,h);
 ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill();
}
function path(d,fill,stroke,w=1){
 const shape=new Path2D(d);
 if(fill){ctx.fillStyle=fill;ctx.fill(shape)}
 if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=w;ctx.stroke(shape)}
}
function label(t,x,y,size,color,weight=500,align='center'){
 ctx.fillStyle=color;ctx.font=weight+' '+size+'px -apple-system, system-ui, sans-serif';ctx.textAlign=align;ctx.fillText(t,x,y);
}
function metal(x,w){return gradient(x,0,x+w,0,'#27474e','#8da6a7','#f9ffff','#b3cccf','#557278','#1c3940')}
let seed=823;
function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
const grains=Array.from({length:390},()=>[rnd(),rnd(),rnd(),rnd()]);
const mist=Array.from({length:90},()=>[rnd(),rnd(),rnd()]);
const bead=Array.from({length:22},()=>[rnd(),rnd(),rnd()]);
function solidLayer(y){
 const h=317-y, start=run?previous.s:state.s;
 let bottom=state.s,floating=0,progress=0;
 if(run&&run.direction>0){
   bottom=start;floating=Math.max(0,state.s-start);progress=clamp((clock-2.2)/4.3);
   bottom+=floating*smooth(progress);floating*=1-smooth(progress);
 }
 const scale=Math.min(1,Math.sqrt(bottom/.36));
 if(bottom>1e-8){
   const b=scale*17;
   const bed=x=>315-b*(.65+.19*Math.sin(x*.068)+.1*Math.cos(x*.17)+.18*Math.cos(x*.043));
   ctx.fillStyle=gradient(0,315-b,0,322,'#fcffff','#d8e6e9','#839fa7');
   ctx.beginPath();ctx.moveTo(143,323);
   for(let x=143;x<=420;x+=2)ctx.lineTo(x,bed(x));
   ctx.lineTo(420,323);ctx.fill();
   for(const [u,v,w] of grains){
     const x=145+u*272,gy=bed(x)+(v-.38)*b*.56;
     oval(x,gy,(w*2.7+.8)*scale,(w*2+.6)*scale,w>.42?'#f9ffffdb':'#ccdee3aa');
   }
 }
 if(floating<=1e-9)return;
 const spread=smooth((clock-1.08)/1.65),strength=Math.min(1,Math.sqrt(floating/.26));
 ctx.save();
 for(const [u,v,w] of mist){
   const x=282+(u-.5)*(45+236*spread)+Math.sin(7*v+clock*2)*9;
   const my=y+v*h*(spread*.74+.28)+progress*h*.92;
   const r=(17+25*w)*(.42+spread*.73);
   let g=ctx.createRadialGradient(x,my,1,x,my,r);
   g.addColorStop(0,'rgba(249,254,255,'+.36*strength+')');g.addColorStop(1,'#e4faff00');
   box(x-r,my-r,r*2,r*2,g);
 }
 for(const [u,v,w,k] of grains){
   let x=282+(u-.5)*(40+237*spread)+Math.sin(clock*2.8+9*k)*4;
   let gy=y+h*(v*(.18+.82*spread)+progress*(.52+k*.75));
   let r=(.55+w*1.95)*strength;
   ctx.globalAlpha=.55+.4*k;
   oval(x,gy,r,r*.75,'#f9ffff');
 }
 ctx.restore();
}
function ion(x,y,silver,r=9){
 const g=ctx.createRadialGradient(x-r*.35,y-r*.5,.1,x,y,r);
 g.addColorStop(0,'#fffcf4');g.addColorStop(.24,silver?'#86def9':'#ffd78f');g.addColorStop(.68,silver?'#3ca4d0':'#e99137');g.addColorStop(1,silver?'#1a6088':'#994721');
 oval(x,y,r,r,g,silver?'#94ddff':'#ffe6b4',.6);
 label(silver?'+':'−',x,y+3.7,12,'#143340',800);
}
function filtration(){
 const amt=state.removed-previous.removed;
 label('Neu im Filter',552,47,18,'#e6f4f3',650);
 oval(552,93,91,14,'#648c99','#b4d7da',2);
 path('M461 93L542 198V253H562V198L643 93Q552 116 461 93Z','#c6eef63b','#b9dee0',2);
 path('M473 88L552 188L631 88Q552 109 473 88Z',gradient(479,82,625,150,'#d7e6ea','#9bb9c2','#f9ffff'),'#e5f7f9',1.8);
 oval(552,88,79,12,'#8ba3ad','#e6f9ff',2);
 for(const [u,v] of grains.slice(0,170)){
   const h=smooth(clock/2.5);
   oval(552+(u-.5)*122,89-13*h*(1-(u-.5)**2*4)*v,2.1*w*h,2*h,'#ffffff');
 }
 const drop=clock*2%1;
 oval(552,256+26*drop*drop,3.8,5.1,'#b3e3ed','#e3ffff');
 label(fmt(amt,3)+' µmol AgCl',552,311,16,'#e6f4f3',650);
}
function magnifier(yLevel){
 const x=552,y=174,r=98;
 const focusY=state.s>0?304:Math.min(309,Math.max(238,yLevel+12));
 path('M365 '+focusY+'L470 220',null,'#d7e5dd99',1.5);oval(365,focusY,10,10,'#efffff16','#ffffffbb',1.3);
 oval(x,y,r+5,r+5,metal(448,208));oval(x,y,r+1,r+1,'#102637','#f8fff8',1);
 ctx.save();ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.clip();
 box(x-r,y-r,2*r,2*r,gradient(0,80,0,270,'#103a4c','#081e28'));
 const m=measure(state);
 const has=state.s>1e-8,cols=10,rows=has?Math.min(4,Math.ceil(3*Math.sqrt(state.s/.28))):0;
 const surface=260-rows*18;
 const frac=sceneTime/2.5%1;
 const exchange=has&&m.sign===0&&stage!=='filter'&&$('motion').checked;
 const lift=exchange?smooth(Math.min(frac,1-frac)*2):
   stage==='forming'?1-smooth((clock-1.10)/1.9):stage==='dissolving'?smooth((clock-1.1)/2.9):0;
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
   const ag=(i+j)%2===0;
   let xx=x+(i-4.5)*18,yy=surface+j*18+8;
   if(!j&&(i===4||i===5)){xx+=lift*(i===4?-9:9);yy-=lift*(i===4?49:38)}
   ion(xx,yy,ag,8.9);
 }
 const nAg=m.ag<.001?0:Math.min(9,Math.ceil(1+6*Math.sqrt(m.ag/20)));
 const nCl=m.cl<.001?0:Math.min(9,Math.ceil(1+6*Math.sqrt(m.cl/20)));
 for(let i=0;i<18;i++){
   const ag=i%2===0;
   if((i>>1)>=(ag?nAg:nCl))continue;
   const [u,,w]=bead[i];
   // In der Mitte bleibt Raum für den Austausch mit dem Kristall.
   const slots=[[-31,105],[0,105],[31,105],[-56,128],[-26,130],[5,129],[35,129],[61,132],[-73,155],[70,158],[-47,155],[46,155],[-74,181],[75,182],[-47,182],[46,182],[-15,155],[16,155]];
   const k=(i*7)%18;
   let xx=x+slots[k][0]+Math.sin(sceneTime*1.6+u*20)*3.1;
   let yy=slots[k][1]+Math.cos(sceneTime*1.25+w*10)*3;
   if(!has){yy+=(slots[k][1]-105)*.56;xx=x+(xx-x)*(yy>205?.84:1)}
   if(!has&&Math.hypot(xx-x,yy-y)>r-13)yy-=27;
   if(has&&k>15)continue;
   ion(xx,yy,ag,8.5);
 }
 ctx.restore();
 label('Teilchenmodell',552,52,17,'#e6f4f3',650);
 ion(495,304,true,10);label('Ag⁺',530,310,17,'#e8ffff',600);
 ion(576,304,false,10);label('Cl⁻',608,310,17,'#e8ffff',600);
}
function paint(){
 const pour=stage==='pour',mixing=run&&lastKind!=='filter';
 const vol=pour?previous.v+(instant.v-previous.v)*smooth(clock/.8):state.v;
 const y=314-1.97*vol;
 const ripple=mixing?Math.max(0,1-Math.abs(clock-.7)/1.1):0;
 ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
 box(0,0,680,375,gradient(0,0,0,375,'#12313a','#234b56','#15353d','#0d252c'));
 box(0,324,680,51,gradient(0,324,0,375,'#a2bfc1','#728f95','#546f78'));
 box(0,324,680,2,'#d5e4df');
 oval(266,343,213,15,'#061b2599');
 box(25,324,110,18,gradient(0,324,0,342,'#9bafb1','#2c444d','#0e252d'),6);
 box(69,0,17,331,metal(69,17),2);
 box(72,35,206,11,gradient(0,35,0,46,'#f0ffff','#708c94','#2b4950'),3);
 box(56,24,44,33,metal(56,44),6);
 box(18,34,41,12,'#15323d',4);box(19,35,36,3,'#51676d',2);
 box(264,-18,36,63,metal(264,36),4);
 path('M268 44L296 44L286 65V75H278V65Z','#e7fbffba','#dae8ed',1.4);
 box(256,28,52,21,gradient(0,28,0,49,'#52737b','#1c414a','#092027'),6);
 box(260,30,44,2,'#95b3b8',1);
 if(pour)path('M282 73 Q279 113 282 '+y,null,'#d9fbffdd',4.5);
 else if(!ready||stage==='mixed')oval(282,81,3.8,5.6,'#a1cfdf','#f7ffff');
 let fluid=gradient(146,0,420,0,'#5394a474','#8cc3cc54','#6195a54f','#7398b046','#4596a666','#96d0dd55');
 let rim='M133 100Q117 91 115 85Q132 87 154 86Q292 71 424 87Q438 89 425 103L425 297Q425 328 408 331Q283 345 158 331Q138 329 138 302V114Q138 106 133 100Z';
 path(rim,gradient(120,0,434,0,'#b4e6f449','#a4d8e015','#d8ffff0a','#82adb514','#b3ebf440'),'#c8e3e7d9',2);
 oval(281,93,145,12,'#b3d4d428','#adc7ccd9',1.6);
 ctx.save();ctx.beginPath();ctx.moveTo(146,y);ctx.lineTo(146,298);ctx.quadraticCurveTo(146,318,160,319);ctx.quadraticCurveTo(277,332,404,319);ctx.quadraticCurveTo(418,317,418,298);ctx.lineTo(418,y);ctx.closePath();ctx.clip();
 box(145,y,274,330-y,fluid);
 oval(282,313,139,14,'#a6dcea30','#a7dce35e');
 solidLayer(y);
 ctx.restore();
 oval(282,y,136,9,'#b8e4ed55','#bce2e7',1.4);
 if(ripple)for(let k=0;k<3;k++){
   let f=(clock*1.85+k/3)%1;
   ctx.globalAlpha=(1-f)*ripple;
   oval(282,y-2,12+f*104,2+f*5,null,'#f1ffff',1.7);
 }
 ctx.globalAlpha=1;
 path('M151 109V295Q151 316 163 318',null,'#f2ffff99',5);
 box(161,110,9,180,'#f0ffff2e',4);box(400,110,10,188,'#f3ffff42',4);box(414,109,3,191,'#fbffff9c',2);
 path('M149 315Q159 338 408 322',null,'#f0ffffa6',2);
 for(let n=10;n<=100;n+=10){
    const Y=314-n*1.97;
    box(177,Y,n%20===0?21:11,1.4,'#eaffff');
    if(n%20===0)label(n,205,Y+5,15,'#f2ffff',550,'left');
 }
 label('mL',185,109,14,'#e5f6f7',550);
 box(266,127,109,33,'#f8fffbde',4);
 label(!ready&&!run?'AgNO₃(aq)':'Probe',321,149,16,'#22424c',680);
 if(stage==='filter')filtration();
 else if($('lens').checked)magnifier(y);
 else{
   label('Volumen',548,143,18,'#cfe4e5',550);
   label(fmt(vol,1)+' mL',548,180,28,'#fff',700);
   label('AgCl fest',548,227,18,'#cfe4e5',550);
   label(fmt(state.s,3)+' µmol',548,257,20,'#fff',600);
 }
 label('Modellversuch  ·  25 °C',551,358,16,'#effafa',550);
 ctx.restore();
}

function closeAnswer(){
 $('why').hidden=true;$('explain').textContent='Erklärung einblenden';$('explain').setAttribute('aria-expanded','false');
}
function describe(m){
 const solid=state.s>1e-10;
 const suffix=solid?'Gesättigt mit Bodensatz':'Gesättigt und klar';
 if(stage==='pour')return ['Zugabe läuft','Die Anzeige zeigt noch die Werte vor dem Mischen.'];
 if(stage==='filter')return ['AgCl wird abgetrennt','Das Becherglas zeigt die Probe ohne den bereits abgetrennten Anteil.'];
 if(stage==='mixed')return ['Direkt nach dem Mischen','Vergleiche Q mit Kʟ. Was geschieht mit der festen Phase?'];
 if(stage==='forming')return ['Eine weiße Trübung entsteht','Ag⁺ und Cl⁻ gehen im Verhältnis 1 : 1 in den Niederschlag über.'];
 if(stage==='settling')return ['Die Flocken sinken ab','Die feste Stoffmenge bleibt dabei gleich.'];
 if(stage==='dissolving')return ['AgCl löst sich','Der Bodensatz wird kleiner. Beide Ionensorten gehen in Lösung.'];
 if(!ready)return ['Die Silbernitratlösung ist klar.','Gib die Natriumchloridlösung hinzu.'];
 if(!m.sign&&solid)return [suffix,'An der Kristalloberfläche lösen sich Ionen und lagern sich an.'];
 if(!m.sign)return [suffix,'Auch ohne sichtbaren Feststoff kann die Lösung gesättigt sein.'];
 return ['Ungesättigt und klar',previous&&previous.s>0?'Der gesamte Bodensatz hat sich gelöst.':'Es liegt kein festes AgCl vor.'];
}
function guidance(m){
 let title,text,why;
 if(!ready&&!run){
   const ag=p.v*p.ag/(p.v+p.w),cl=p.w*p.cl/(p.v+p.w);
   title='Wird die Mischung trüb?';
   text='Berechne zuerst die beiden Ionenkonzentrationen für das gemeinsame Volumen. Aktiviere „Stopp nach Zugabe“ für den Vergleich.';
   why='Nach dem Mischen verteilen sich die Ionen auf '+fmt(p.v+p.w,1)+' mL. Damit erhältst du '+fmt(ag)+' µmol/L Ag⁺ und '+fmt(cl)+' µmol/L Cl⁻. Das Produkt ergibt Q = '+fmt(ag*cl/100)+' · 10⁻¹⁰ (mol/L)². '+(ag*cl>K?'Q übersteigt K<sub>L</sub>. Fällung ist begünstigt.':'Q liegt unter K<sub>L</sub>. Die Mischung bleibt klar.');
 }else if(run&&lastKind!=='filter'){
   const mi=measure(instant);
   title=stage==='settling'?'Ändert Absinken das Ionenprodukt?':'In welche Richtung läuft die Reaktion netto?';
   text='Beobachte die Spalten „Sofort“ und „Jetzt“. Achte auch auf die feste Stoffmenge.';
   why=mi.sign>0?'Direkt nach der Zugabe ist Q größer als K<sub>L</sub>. Bei der Fällung sinken beide freien Ionenkonzentrationen um den gleichen Betrag. Das spätere Absinken verändert nur die Position des Feststoffs.':instant.s?'Durch Verdünnen sinkt Q unter K<sub>L</sub>. Vorhandenes AgCl löst sich, bis die Lösung gesättigt oder das feste Salz verbraucht ist.':'Q ist höchstens so groß wie K<sub>L</sub>. Es gibt keinen Feststoff, der sich lösen könnte.';
 }else if(lastKind==='filter'){
   title='Ist das klare Filtrat ungesättigt?';
   text='Vergleiche die Werte vor und nach dem Filtrieren.'+(state.v<=80?' Gib anschließend Wasser hinzu.':'');
   why='Das Filter hält festes AgCl zurück. Die gelösten Ionen passieren es. Ihre Konzentrationen bleiben in diesem Modell unverändert. Deshalb gilt zunächst immer noch Q = K<sub>L</sub>.';
 }else if(state.s>0){
   title=lastKind==='salt'?'Warum nimmt c(Ag⁺) ab?':lastKind==='water'?'Warum bleibt noch ein Rest?':'Wie lässt sich der Bodensatz entfernen?';
   text=state.v<=80?'Gib 20 mL Wasser hinzu oder filtriere. Vergleiche beide Wege in getrennten Versuchen.':'Vergleiche die Werte vor und nach einer Filtration.';
   why=lastKind==='salt'?'Zusätzliches Chlorid erhöht das Ionenprodukt. Silberchlorid fällt aus. In der wieder gesättigten Lösung ist c(Cl⁻) größer und c(Ag⁺) kleiner als zuvor.':lastKind==='water'?'Durch die Verdünnung fällt Q zunächst unter K<sub>L</sub>. Ein Teil des Bodensatzes löst sich. Sobald wieder Q = K<sub>L</sub> gilt, bleibt die übrige feste Menge im Mittel konstant.':'Wasser verdünnt beide Ionenarten. Dadurch kann sich AgCl lösen. Beim Filtrieren trennst du den Feststoff ab, ohne die Konzentrationen im Filtrat zu ändern.';
 }else{
   title=previous&&previous.s?'Weshalb ist der Bodensatz verschwunden?':'Bleibt die Lösung immer klar?';
   text=state.v<100?'Erhöhe die Chloridkonzentration mit einer kleinen Dosis NaCl-Lösung. Prüfe, wann Q den Wert von Kʟ übersteigt.':'Das Becherglas ist voll. Starte für den Vergleich einen neuen Versuch.';
   why=previous&&previous.s?'Nach der Verdünnung löst sich so lange AgCl, bis nichts Festes mehr vorhanden ist. '+(m.sign<0?'Die frei gewordenen Ionen reichen nicht aus, um die Lösung wieder zu sättigen.':'Gerade beim Verschwinden des letzten Kristalls ist die Sättigung erreicht.'):'Bei Q &lt; K<sub>L</sub> ist die Lösung ungesättigt. Fehlt Feststoff, kann sich auch kein weiteres AgCl lösen. Eine Zugabe von Chlorid kann das Ionenprodukt wieder erhöhen.';
 }
 if($('question').textContent!==title||$('cue').textContent!==text){
   $('question').textContent=title;$('cue').textContent=text;
 }
 if($('why').dataset.message!==why){$('why').innerHTML=why;$('why').dataset.message=why}
}
function render(){
 const m=measure(state),active=!!run;
 const adding=stage==='pour'||stage==='filter';
 const next=adding||lastKind==='filter'?null:instant;
 const values=[previous,next,state];
 $('tag').textContent=m.sign>0?'Übersättigt':m.sign<0?'Ungesättigt':'Gesättigt';
 $('tag').classList.toggle('changing',m.sign>0);
 const desc=describe(m);
 const note=desc[1]+(!active&&state.v>80?' Für 20 mL Wasser ist zu wenig Platz.':'');
 if($('phase').textContent!==desc[0])$('phase').textContent=desc[0];
 if($('observation').textContent!==note)$('observation').textContent=note;
 $('q').textContent=fmt(m.q/100);
 $('ratio').innerHTML='Q '+(m.sign===0?'=':m.sign<0?'&lt;':'&gt;')+' K<sub>L</sub>';
 $('pointer').style.left=(3+94*m.ratio/(1+m.ratio))+'%';
 $('formula').innerHTML='Q = c(Ag⁺) · c(Cl⁻) &nbsp; · &nbsp; Q / K<sub>L</sub> = '+fmt(m.ratio,3);
 $('volume').textContent=fmt(state.v,1)+' mL';
 $('tableTitle').textContent=lastKind?names[lastKind]:'Im Becherglas';
 $('balance').innerHTML=[['c(Ag⁺) / (µmol/L)',s=>fmt(measure(s).ag)],['c(Cl⁻) / (µmol/L)',s=>fmt(measure(s).cl)],['AgCl fest / µmol',s=>fmt(s.s,3)],['Q / K<sub>L</sub>',s=>fmt(measure(s).ratio,3)]].map(([label,read])=>'<tr><td>'+label+'</td>'+values.map(s=>'<td>'+(s?read(s):'–')+'</td>').join('')+'</tr>').join('');
 $('atOnce').textContent=!previous?'Die nächste Zugabe ergänzt den Vergleich.':lastKind==='filter'?'Das Filter trennt nur den Bodenkörper ab.':'„Sofort“ zeigt die Werte nach dem Mischen vor der Reaktion.';
 $('separated').hidden=!state.removed;
 $('separated').textContent='Insgesamt abfiltriert · '+fmt(state.removed,3)+' µmol AgCl';
 $('transport').hidden=!active;$('pause').textContent=paused?'▶ Weiter':'Ⅱ Pause';
 $('fill').style.width=(active?100*clock/run.duration:0)+'%';
 $('mixBtn').hidden=ready||active;$('adds').hidden=!ready||active;
 $('water').disabled=state.v>80;$('salt').disabled=state.v>=100;$('filter').disabled=state.s===0;
 $('mixBtn').textContent='+'+fmt(p.w,1)+' mL NaCl-Lösung · Mischen';
 
 guidance(m);
 if(!active)$('log').innerHTML='<table><thead><tr><th>Schritt</th><th>V / mL</th><th>c(Ag⁺) / (µmol/L)</th><th>c(Cl⁻) / (µmol/L)</th><th>AgCl fest / µmol</th><th>Q / K<sub>L</sub></th></tr></thead><tbody>'+historyRows.map(([name,s],i)=>{const a=measure(s);return '<tr><td>'+i+' · '+name+'</td><td>'+fmt(s.v,1)+'</td><td>'+fmt(a.ag)+'</td><td>'+fmt(a.cl)+'</td><td>'+fmt(s.s,3)+'</td><td>'+fmt(a.ratio,3)+'</td></tr>'}).join('')+'</tbody></table>';
}
$('reset').onclick=reset;$('exp').onchange=reset;
$('mixBtn').onclick=()=>begin('mix');
for(const id of ['water','salt','filter'])$(id).onclick=()=>begin(id);
$('pause').onclick=pause;$('skip').onclick=()=>advance(0,true);
$('explain').onclick=()=>{
 if(!$('why').hidden)return closeAnswer();
 $('why').hidden=false;$('explain').textContent='Erklärung ausblenden';$('explain').setAttribute('aria-expanded','true');
};
$('lens').onchange=paint;
$('motion').checked=!reduced.matches;
$('motion').onchange=()=>{if(!$('motion').checked&&run&&!paused)advance(run.duration);paint()};
reduced.addEventListener('change',()=>{$('motion').checked=!reduced.matches;$('motion').onchange()});
let last=performance.now();
function frame(){
 const now=performance.now(),dt=Math.min(.12,(now-last)/1000);
 if(dt<.032)return;
 last=now;
 if($('openLab').hidden||paused||!$('motion').checked)return;
 sceneTime+=dt;
 if(run)advance(dt);else if($('lens').checked)paint();
}
reset();
const guide=(()=>{
const ctx=$('pair').getContext('2d');
ctx.scale(2,2);
function gradient(x,y,u,v,...cols){
 const g=ctx.createLinearGradient(x,y,u,v);
 cols.forEach((c,i)=>g.addColorStop(i/(cols.length-1),c));
 return g;
}
function oval(x,y,rx,ry,fill,stroke,lw=1){
 ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,tau);
 if(fill){ctx.fillStyle=fill;ctx.fill()}
 if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw;ctx.stroke()}
}
function box(x,y,w,h,fill,r=0){
 ctx.fillStyle=fill;
 if(!r)return ctx.fillRect(x,y,w,h);
 ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill();
}
function path(d,fill,stroke,w=1){
 const shape=new Path2D(d);
 if(fill){ctx.fillStyle=fill;ctx.fill(shape)}
 if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=w;ctx.stroke(shape)}
}
function label(t,x,y,size,color,weight=500,align='center'){
 ctx.fillStyle=color;ctx.font=weight+' '+size+'px -apple-system, system-ui, sans-serif';ctx.textAlign=align;ctx.fillText(t,x,y);
}
function metal(x,w){return gradient(x,0,x+w,0,'#27474e','#8da6a7','#f9ffff','#b3cccf','#557278','#1c3940')}
let seed=823;
function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
const grains=Array.from({length:390},()=>[rnd(),rnd(),rnd(),rnd()]);

const filtrate={a:sat*.04,c:sat*.04,s:0,v:40,removed:0};
const samples=[1,.5].map(f=>({...filtrate,a:f*filtrate.a/2,c:f*filtrate.c/2,v:20}));
const addSolid=(sample,n)=>equilibrium({...sample,a:sample.a+n,c:sample.c+n});
function beaker(x,level,powder,small){
 ctx.save();ctx.translate(x,0);
 const rim=small?96:138,base=318;
 const mark=n=>base-n*(small?7.55:3.05);
 const y=mark(level);
 oval(0,346,146,11,'#08172077');
 oval(0,337,111,10,'#1b3842');
 const outline='M-108 '+(rim+14)+'Q-109 '+(rim+6)+' -129 '+(rim-4)+'Q-112 '+(rim-4)+' -99 '+(rim-7)+'Q0 '+(rim-17)+' 101 '+(rim-7)+'Q121 '+rim+' 108 '+(rim+11)+'V307Q108 333 97 336Q0 348 -97 336Q-108 333 -108 306Z';
 path(outline,gradient(-120,0,120,0,'#8bd3d54a','#c0e8e62b','#d0f2ed08','#70a9b510','#98e9f744'),'#cce8eb',2);
 oval(0,rim,110,10,'#d7f0f023','#d8ededac',2);
 if(level>0){
   ctx.save();ctx.beginPath();ctx.roundRect(-101,y-8,202,336-y,14);ctx.clip();
   box(-102,y,204,331-y,gradient(-102,0,103,0,'#54adc982','#cdeff764','#60a1b56c','#77b6c380','#3792a980'));
   oval(0,318,102,12,'#8cb3be70','#d1ebed88');
   oval(0,y,101,8,'#bdf3f767','#caf2fb',1.8);
   if(powder>1e-8){
     const depth=Math.sqrt(powder/.2)*23;
     const radius=83*Math.min(1,Math.sqrt(powder/.20));
     for(const [u,v,w] of grains.slice(0,Math.ceil(grains.length*powder/.2))){
       const fx=(u-.5)*2;
       const h=317+6*(1-fx*fx)-depth*(1-fx*fx)*v;
       oval(fx*radius,h,2.7+w,1.4+w,w>.35?'#ffffff':'#c3d7dd');
     }
   }
   ctx.restore();
 }
 box(-96,rim+15,6,286-rim,'#ffffff8e',3);box(-85,rim+15,12,270-rim,'#f8ffff25',4);
 box(87,rim+17,10,282-rim,'#eefaff50',4);box(100,rim+16,3,277-rim,'#f0ffffb5',1);
 path('M-100 309Q-102 326 -89 328Q0 342 91 329',null,'#e1f4f4a8',3);
 for(let i=1;i<=5;i++){
  const n=i*(small?5:10);
  box(-74,mark(n),18,2,'#eeffff');
  label(n,-50,mark(n)+5,15,'#edffff',600,'left');
 }
 label('mL',-69,mark(small?25:50)-13,14,'#deeff1',500,'left');
 box(-9,rim+50,78,43,'#f4fcf6dc',5);
 label(small?(x<340?'A':'B'):(x<340?'AgCl':'Filtrat'),30,rim+79,small?26:19,'#153e43',700);
 ctx.restore();
}
function funnel(f){
 ctx.save();ctx.translate(508,0);
 path('M-95 37L-9 114V162H9V114L95 37Q0 58 -95 37Z','#c6eef649','#c8eef0',2);
 path('M-81 34L0 110L81 34Z',gradient(-65,31,66,100,'#dae9ec','#9bb9c2','#f9ffff'),'#e5f7f9',1.8);
 oval(0,34,81,12,'#7699a6','#ecffff',2);
 for(const [u,v] of grains){
  if(v>f*1.6)continue;
  const dx=(u-.5)*124;
  oval(dx,35-14*f*(1-(dx/62)**2)*v,2,1.5,'white');
 }
 if(f>0&&f<1){
   let d=(f*9)%1;
   oval(0,167+(markSurface(f)-167)*d*d,3.8,5.6,'#a2e3ee','#fff');
   function markSurface(f){return 318-122*f}
 }
 ctx.restore();
}
function scoop(x,f){
 if(f>=.46)return;
 ctx.save();ctx.translate(x,43);
 ctx.globalAlpha=clamp((.46-f)/.12);
 ctx.rotate(.07+smooth(f/.24)*.68);
 box(-125,-11,110,11,gradient(0,-11,0,0,'#d0e7e9','#57767b','#bdcbca'),5);
 path('M-32 -11Q-6 -19 40 -10L33 3Q-7 12 -32 0Z',metal(-32,72),'#bbd2d6',1.5);
 for(const [u,v] of grains.slice(0,120)){
   if(v<smooth(f/.18))continue;
   oval(u*53-22,-11-11*Math.sin(Math.PI*u)*v,2,1.8,'#f8ffff');
 }
 ctx.restore();
}
function falling(x,f){
 if(f<=0||f>.61)return;
 for(const [u,v,w] of grains.slice(0,215)){
  const a=(f-.13*v)/.45;
  if(a<0||a>1)continue;
  const ay=a<.36?69+97*(a/.36)**2:166+(a-.36)/.64*149;
  const ax=x+21+(u-.5)*(28+a*127)-18*a;
  oval(ax,ay,1.6+w,1+w,'#fbffff');
 }
}
function picture(){
 const first=step===0;
 const f=complete?1:progress;
 ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
 box(0,0,680,380,gradient(0,0,0,380,'#12313a','#234b56','#15353d','#0d252c'));
 box(0,330,680,50,gradient(0,330,0,380,'#9bbabf','#769198','#546f78'));
 box(0,329,680,2,'#d5e4df');
 if(first){
   beaker(172,40,.28,false);beaker(508,40*f,0,false);
   label('Ausgangsprobe',172,49,21,'#f1ffff',650);
   label('vor dem Filtrieren',172,75,17,'#c8dfe1');
   funnel(f);
   if(f===1){
     path('M273 41H390L443 33',null,'#fff8de',1.3);
     box(270,24,128,32,'#21494f',6);
     label('AgCl fest',334,46,16,'#fff8de',600);
   }
 }else{
   samples.forEach((s,i)=>{
     let x=172+i*336;
     const left=addSolid(s,dose).s;
     let amt=dose*smooth((f-.36)/.22)-(dose-left)*smooth((f-.58)/.42);
     if(showBefore)amt=0;
     beaker(x,20,amt,true);
     if(!showBefore){scoop(x,f);falling(x,f)}
     if(f===1||showBefore)label(showBefore?'Vor der Zugabe':amt>1e-8?'Feststoff bleibt':'Kein Feststoff sichtbar',x,53,19,'#edfafa',650);
   });
 }
 ctx.restore();
}

let step=0,complete=false,progress=0,working=false,dose=.100,showBefore=false;
let picks=[],answer='',solved=false,final=false,bonus=false,extraDone=false;
let started=0,elapsed=0;
const kl='K<sub>L</sub>';
const options=[
 ['Beide Konzentrationen bleiben gleich.','Beide Konzentrationen sinken.','Ich bin noch unsicher.'],
 ['Nur in A','Nur in B','In beiden Proben','In keiner der beiden Proben'],
 ['In A und B gilt Q = '+kl+'.','In A gilt Q = '+kl+', in B gilt Q = ½ '+kl+'.','In A gilt Q = '+kl+', in B gilt Q = ¼ '+kl+'.','Schon in A gilt Q &lt; '+kl+'.']
];
const optionText=(index)=>options[index][picks[index]]||'';
function put(id,s){$(id).innerHTML=s}
function action(name,disabled=false){$('next').textContent=name;$('next').disabled=disabled}
function question(kicker,title,text){
 put('kind',kicker);put('focusTitle',title);put('direction',text);
}
function feedback(html){
 $('result').hidden=!html;
 put('result',html||'');
}
function choices(i,formula=''){
 put('activity',formula+'<fieldset aria-labelledby="ag-focusTitle">'+options[i].map((s,k)=>'<label class="pick"><input type="radio" name="prediction" value="'+k+'" '+(picks[i]===k?'checked':'')+'><span>'+s+'</span></label>').join('')+'</fieldset>');
 $('activity').querySelectorAll('input').forEach(el=>el.onchange=()=>{
   picks[i]=+el.value;$('next').disabled=false;feedback('');
 });
}
function record(){
 const lines=[];
 if(complete||step>0)lines.push(['Meine Vermutung vor dem Filtrieren',optionText(0)],['Beobachtung','Das Filter hält den weißen Feststoff zurück. Das Filtrat sieht klar aus.']);
 if(step>1||step===1&&complete)lines.push(['Wo löst sich die kleine Portion vollständig? Mein Tipp',optionText(1)],['Vergleich bei je 0,100 µmol Zugabe','In A bleibt Feststoff. In B löst sich die Portion vollständig.']);
 if(solved)lines.push(['Erklärung vor der Zugabe','A ist gesättigt. In B sind beide Ionenkonzentrationen halb so groß und das Ionenprodukt beträgt ein Viertel von '+kl+'.']);
 if(answer.trim())lines.push(['Meine Antwort','<span id="ag-written"></span>']);
 if(extraDone)lines.push(['Zusatzprobe','Nach je 0,200 µmol Zugabe bleibt in beiden Proben ein Rest. In B ist er kleiner.']);
 $('record').hidden=lines.length===0;
 put('notes',lines.map(([k,t])=>'<p><strong>'+k+'</strong><br>'+t+'</p>').join(''));
 if($('written'))$('written').textContent=answer;
}
function compareTable(){
 const before=showBefore;
 const data=before?samples:samples.map(s=>addSolid(s,dose));
 const [a,b]=data.map(measure);
 const row=(t,x,y)=>'<tr><td>'+t+'</td><td>'+x+'</td><td>'+y+'</td></tr>';
 return '<div class="switches"><button id="ag-pre" aria-pressed="'+before+'">Vor der Zugabe</button><button id="ag-post" aria-pressed="'+(!before)+'">Danach</button></div><table class="evidence"><thead><tr><th>Modellwerte</th><th>A</th><th>B</th></tr></thead><tbody>'+
 row('c(Ag⁺) / (µmol/L)',fmt(a.ag),fmt(b.ag))+row('c(Cl⁻) / (µmol/L)',fmt(a.cl),fmt(b.cl))+row('Q / '+kl,fmt(a.ratio,3),fmt(b.ratio,3))+row('AgCl fest / µmol',fmt(data[0].s,3),fmt(data[1].s,3))+'</tbody></table>';
}
function setView(before){
 showBefore=before;
 paintGuide();
 document.querySelector(before?'#ag-pre':'#ag-post')?.focus({preventScroll:true});
}
function paintGuide(){
 $('trail').querySelectorAll('li').forEach((el,i)=>{
  if(i===step)el.setAttribute('aria-current','step');else el.removeAttribute('aria-current');
  el.classList.toggle('past',i<step);
  el.querySelector('b').textContent=i<step?'✓':i+1;
 });
 $('again').hidden=true;$('again').textContent='↻ Wiederholen';
 $('next').hidden=false;
 feedback('');put('activity','');
 const first=step===0;
 const atStart=showBefore||!complete;
 put('sceneTitle',first?'Vom Bodensatz zum Filtrat':bonus?'Zusatzprobe mit frischen Lösungen':'Zwei klare Proben im Vergleich');
 put('labels',first?'<div><b>Ausgangsprobe</b><span>40,0 mL · gesättigt</span></div><div><b>Filtrat</b><span>'+(complete?'40,0 mL · klar':working?'Filtration läuft':'Auffanggefäß')+'</span></div>':'<div><b>A · Unverdünnt</b><span>20,0 mL Filtrat</span></div><div><b>B · Verdünnt</b><span>10,0 mL Filtrat + 10,0 mL Wasser</span></div>');
 put('watchTitle',working?'Beobachte die Proben':atStart?'Ausgangslage':'Beobachtung');
 let obs=first?
  working?'Die Flüssigkeit läuft durch das Filter. Vergleiche beide Gefäße.':complete?'Im Filter bleibt weißes Silberchlorid zurück. Das Filtrat ist klar.':'Über dem weißen Bodensatz steht eine gesättigte Lösung. Links bleibt das Bild vor der Filtration zum Vergleich stehen.':
  working?'In beide Proben kommt gleich viel festes AgCl. Verfolge, was am Boden geschieht.':atStart?'Beide Proben sind klar. Volumen und Temperatur sind gleich. Nur B wurde verdünnt.':bonus?'Jetzt bleibt in beiden Gläsern Feststoff. Der Rest in B ist kleiner.':'In A bleibt weißer Feststoff. In B verschwindet er vollständig.';
 put('observe',obs);
 $('pair').setAttribute('aria-label',obs);
 if(working){
   question('Versuch läuft',first?'Was bleibt im Filter?':'Wo bleibt ein Rest?',first?'Achte auf den Feststoff und das Aussehen des Filtrats.':'Vergleiche die Böden der beiden Bechergläser.');
   action('Zum Ergebnis');picture();return;
 }
 if(first&&!complete){
   question('1 von 3 · Vermuten','Was ändert das Filtrieren?','Du filtrierst die gesättigte Lösung mit dem Bodensatz. Was vermutest du für die Konzentrationen der gelösten Ag⁺- und Cl⁻-Ionen im Filtrat?');
   choices(0);action('Filtrieren',picks[0]===undefined);
 }else if(first){
   question('1 von 3 · Beobachten','Klar geworden. Aber noch gesättigt?','<strong>Deine Vermutung</strong><br>'+optionText(0));
   feedback('Du siehst, was im Filter zurückbleibt. Die gelösten Ionen kannst du mit bloßem Auge nicht erkennen. Prüfe deshalb, ob sich im Filtrat noch mehr AgCl lösen kann.');
   action('Zwei Proben ansetzen →');
 }else if(step===1&&!complete){
   question('2 von 3 · Vorhersagen','Wo löst sich die ganze Portion?','A enthält 20,0 mL Filtrat. Für B mischst du 10,0 mL Filtrat mit 10,0 mL Wasser. In jede Probe gibst du gleich viel festes AgCl (0,100 µmol).');
   choices(1);action('Beiden Proben AgCl zugeben',picks[1]===undefined);
 }else if(step===1){
   question('2 von 3 · Vergleichen','Passt das zu deiner Vermutung?','<strong>Wo löst sich die Portion vollständig?</strong><br>Dein Tipp war „'+optionText(1)+'“.');
   feedback((picks[1]===1?'Dein Tipp passt zur Beobachtung. ':'Nur in B löst sich die Portion vollständig. ')+
   'Im unverdünnten Filtrat bleibt ein Rest. Könnte das auch daran liegen, dass wir zu viel AgCl zugegeben haben?');
   put('activity','<p>Entscheidend ist der Zustand <strong>vor der Zugabe</strong>. Vergleiche dafür die Ionenprodukte beider Proben.</p>');
   action('Mit dem Ionenprodukt prüfen →');$('again').hidden=false;
 }else if(!solved){
   question('3 von 3 · Erklären','Wie groß war Q vor der Zugabe?','Vor der Filtration galt Q = '+kl+'. Das Filter hält Kristalle zurück. Die gelösten Ionen passieren es mit dem Wasser. Für B verdoppelst du das Volumen einer Teilprobe mit reinem Wasser.');
   choices(2,'<div class="formula">Q = c(Ag⁺) · c(Cl⁻)</div>');
   action('Auswahl prüfen',picks[2]===undefined);
 }else if(!final){
   question('3 von 3 · Schlussfolgern','Kann eine klare Lösung gesättigt sein?','Formuliere deine Antwort. Beziehe dich auf A und B und unterscheide Beobachtung und Erklärung.');
   put('activity',compareTable()+'<p class="sub">Wechsle die Ansicht, um die Zugabe von 0,100 µmol AgCl zu verfolgen.</p><label for="ag-reason">Meine Begründung</label><textarea id="ag-reason" placeholder="Beide Proben sehen … In A gilt … In B …"></textarea>');
   $('reason').value=answer;$('reason').oninput=e=>{answer=e.target.value;record()};
   action('Mit der Musterantwort vergleichen');
 }else if(!bonus){
   question('Antwort auf die Leitfrage','Ja. Auch eine gesättigte Lösung kann klar sein.','Beide Proben waren vor der Zugabe klar. Nur B konnte die zusätzliche Portion vollständig lösen.');
   put('activity','<p>Das Filter entfernt den Feststoff. Die Ionenkonzentrationen bleiben gleich. Daher gilt in A weiterhin <strong>Q = '+kl+'</strong>. Es löst sich netto kein weiteres AgCl.</p><p>Beim Verdünnen halbieren sich in B beide Konzentrationen. Damit gilt <strong>Q = ½ · ½ · '+kl+' = ¼ '+kl+'</strong>. B kann noch AgCl lösen.</p>'+(answer.trim()?'<p class="recall"><b>Deine Begründung</b><br><span id="ag-mine"></span></p>':''));
   if($('mine'))$('mine').textContent=answer;
   feedback(['Deine erste Vermutung stimmt. Die Konzentrationen bleiben beim Filtrieren gleich.','Du hattest vermutet, dass beide Konzentrationen sinken. Das passiert erst beim Verdünnen in B.','Anfangs warst du unsicher. Jetzt kannst du erklären, weshalb die Filtration die Sättigung erhält.'][picks[0]]);
   action('Zusatzprobe mit doppelter Portion →');$('again').hidden=false;$('again').textContent='Zur eigenen Antwort';
 }else if(!complete){
   question('Zusatzprobe · Übertragen','Beweist ein Rest, dass die Lösung vorher gesättigt war?','Du startest mit frischen Proben A und B. Diesmal gibst du je 0,200 µmol festes AgCl zu. Überlege vor dem Start, was in B passiert.');
   put('activity','<details class="fold"><summary>Denkanstoß</summary><p>B kann nur so viel AgCl lösen, bis Q = '+kl+' erreicht ist. Wäre das auch bei einer beliebig großen Portion möglich?</p></details>');
   action('Doppelte Portion zugeben');
 }else{
   question('Zusatzprobe · Auswerten','Ein Rest allein reicht als Beweis nicht aus.','B war zunächst ungesättigt. Es lösten sich rund 0,130 µmol. Dann war B gesättigt. Von den 0,200 µmol blieben rund 0,070 µmol übrig.');
   put('activity',compareTable()+'<details class="fold"><summary>Wie ergeben sich die Mengen in B?</summary><p>Bis zur Sättigung fehlen in B von jeder Ionensorte 13,04 − 6,52 = 6,52 µmol/L. In 0,0200 L können sich daher rund 6,52 µmol/L · 0,0200 L = 0,130 µmol AgCl lösen. Übrig bleiben 0,200 − 0,130 = 0,070 µmol.</p></details>');
   feedback('Der Rest zeigt hier die Sättigung <strong>am Ende</strong>. Um den Anfangszustand zu beurteilen, brauchst du die Konzentrationen vor der Zugabe oder einen Vergleich der Stoffmengen.');
   action('Frei experimentieren →');$('again').hidden=false;
 }
 if($('pre')){$('pre').onclick=()=>setView(true);$('post').onclick=()=>setView(false)}
 picture();record();
}
function finish(){
 working=false;progress=1;complete=true;
 if(bonus)extraDone=true;
 paintGuide();
}
function tickGuide(){
 if(!working||$('case').hidden)return;
 progress=clamp((elapsed+performance.now()-started)/(step===0?3300:4200));
 if(progress===1)finish();else picture();
}
function startGuide(){
 if(!$('animatePair').checked)return finish();
 working=true;elapsed=progress=0;started=performance.now();paintGuide();
}
function suspend(hidden){
 if(!working)return;
 if(hidden)elapsed+=performance.now()-started;
 else started=performance.now();
}
function mode(open){
 if(open===$('case').hidden)return;
 suspend(open);
 $('case').hidden=open;$('openLab').hidden=!open;
 $('guided').setAttribute('aria-pressed',!open);$('free').setAttribute('aria-pressed',open);
 if(open){paint();last=performance.now()}else picture();
}
function restart(){
 step=0;complete=working=solved=final=bonus=extraDone=showBefore=false;
 dose=.1;picks=[];answer='';progress=0;$('record').open=false;paintGuide();
}
function nextStep(){
 if(working)return finish();
 if(!complete){if(innerWidth<771)$('sample').scrollIntoView({block:'start'});return startGuide()}
 if(step===0){step=1;complete=false;progress=0}
 else if(step===1){step=2;showBefore=true}
 else if(!solved){
   if(picks[2]!==2){
     feedback(picks[2]===3?'Das Filter trennt Feststoff ab. Es entzieht der Lösung keine gelösten Ionen. Was bedeutet das für die beiden Konzentrationen in A?':picks[2]===1?'Du hast einen Faktor halbiert. Im Produkt ändern sich beide Faktoren. Was ergibt ½ · ½?':'Die Stoffmengen in der entnommenen Teilprobe bleiben beim Verdünnen gleich. Das Volumen verdoppelt sich. Was passiert mit beiden Konzentrationen?');
     return;
   }
   solved=true;
 }else if(!final){final=true;showBefore=false}
 else if(!bonus){bonus=true;dose=.2;progress=0;complete=false;showBefore=false}
 else {mode(true);window.scrollTo(0,0);return}
 paintGuide();
 if(innerWidth<771) $('trail').scrollIntoView({block:'start'});
}
$('next').onclick=nextStep;
$('again').onclick=()=>{
 if(!bonus&&final){final=false;showBefore=true;paintGuide();$('reason').focus()}
 else {complete=false;progress=0;showBefore=false;if(innerWidth<771)$('sample').scrollIntoView({block:'start'});startGuide()}
};
$('restart').onclick=restart;
$('guided').onclick=()=>mode(false);$('free').onclick=()=>mode(true);
$('animatePair').checked=!reduced.matches;
$('animatePair').onchange=()=>{if(working&&!$('animatePair').checked)finish()};
reduced.addEventListener('change',()=>{$('animatePair').checked=!reduced.matches;$('animatePair').onchange()});
restart();
return {tickGuide,suspend,mode};
})();


if(origin==='mischen'||origin==='teilchen'){
    if(origin==='mischen'){
        $('exp').value='1';
        $('stop').checked=true;
        reset();
    }
    guide.mode(true);
}
return {
    tick(){if($('case').hidden)frame();else guide.tickGuide()},
    suspend(hidden){
        if(!$('case').hidden)guide.suspend(hidden);
        last=performance.now();
    }
};
}
