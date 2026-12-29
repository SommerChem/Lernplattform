// S04 · Konzentrationsverhältnisse bei 25 °C. Keine Speicherung.
(()=>{
'use strict';
const host=document.getElementById('ph-skala');
if(!host||!host.attachShadow)return;
const root=host.attachShadow({mode:'open'});
root.innerHTML=`<style>
*{box-sizing:border-box}
:host{display:block;min-width:0;margin:0 auto 24px;scroll-margin-top:12px}
.lab{--ink:var(--kurs-text);--dim:var(--kurs-sekund);--paper:var(--kurs-seite);--bg:var(--kurs-karte);--accent:var(--kurs-akzent);--soft:var(--kurs-hell);--line:var(--kurs-linie);--warn:var(--error,var(--kurs-text));--hint:var(--kurs-seite);color:var(--ink);background:var(--paper);font:16px/1.45 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-variant-numeric:tabular-nums}
[hidden]{display:none!important}
.intro,.top,.row,.foot,.between,.vial,.tags,.strip,.calc,.track,.transport{display:flex;align-items:center;gap:12px}
.intro,.top,.between,.foot,.transport{justify-content:space-between}
button,input{font:inherit;accent-color:var(--accent);color:inherit}button{cursor:pointer;border:1px solid var(--line);background:var(--bg);border-radius:10px;min-height:42px;font-size:15px;font-weight:650;padding:9px 14px;display:inline-flex;align-items:center;justify-content:center;gap:8px;line-height:1.28}
button:hover:enabled,button[aria-pressed=true]{background:var(--soft);color:var(--accent);border-color:var(--accent)}
button:focus-visible,summary:focus-visible,input:focus-visible{outline:3px solid #da8c26;outline-offset:3px}button:disabled{opacity:.5;cursor:default}
.primary,.primary:hover:enabled{background:var(--accent);border-color:var(--accent);color:var(--bg)}.primary:hover:enabled{filter:brightness(.92)}
.ghost{color:var(--dim);background:transparent;border-color:transparent;padding-inline:5px}
.intro{margin:23px 0 17px;flex-wrap:wrap;gap:8px}
.over{font-size:12px;font-weight:750;letter-spacing:1.55px;color:var(--accent);text-transform:uppercase}
.title,h2,h3{font-family:Georgia,"Times New Roman",serif;font-weight:500;line-height:1.14;margin:0;letter-spacing:-.035em;text-wrap:balance}
.title{font-size:clamp(31px,3.3vw,43px);margin-top:5px}h2{font-size:clamp(26px,2.4vw,32px);margin:7px 0 10px}h3{font-size:23px}
p{margin:0}p+p{margin-top:10px}

.intro{margin-bottom:10px}
.lead{font-size:17px;color:var(--dim);margin-bottom:20px}.lead b{color:var(--ink)}
.scale{background:radial-gradient(ellipse at 42% 50%,#20515a,transparent 74%),#10343c;color:#f7fdfc;border-radius:17px;padding:17px 26px 15px}
.top,.scaleBottom{display:grid;grid-template-columns:1fr 3fr 1fr;align-items:center;font-size:14px;color:#bfdbdd;gap:0}
.top b:first-child{color:#ffda8e;font-size:16px}
.top b:last-child,.scaleBottom>span:last-child{text-align:right}
.phase{display:grid;grid-template-columns:repeat(3,1fr);text-align:center;font-weight:600;gap:12px}
.phase span:first-child{color:#ffbca8}.phase span:last-child{color:#b6cdfb}.phase span:nth-child(2){color:#a7edd3}
.rail{margin:0 auto 2px}
.slot{height:51px;position:relative;margin:0 calc(100% / 30)}
.slot:after{content:'';position:absolute;left:0;right:0;height:2px;top:calc(50% - 1px);background:#8cb7c44d;border-radius:4px}
.slot input{appearance:none;-webkit-appearance:none;position:absolute;z-index:4;left:-18px;top:0;width:calc(100% + 36px);height:100%;margin:0;opacity:0;cursor:ew-resize;touch-action:pan-y}
.slot input::-webkit-slider-thumb{-webkit-appearance:none;width:36px;height:40px}
.slot input::-moz-range-thumb{width:36px;height:40px;border:none}
.marker{position:absolute;top:50%;transform:translate(-50%,-50%);width:34px;height:34px;border-radius:50%;display:grid;place-items:center;z-index:2;background:var(--pointer);font-size:18px;font-weight:750;color:#0c3136;box-shadow:0 0 0 3px #10343c;transition:left .16s ease}
.upper{--pointer:#92eccf}.lower{--pointer:#ffd28a}
.marker:after{content:'';position:absolute;top:calc(100% - 2px);border:7px solid transparent;border-top:10px solid var(--pointer)}
.lower .marker:after{top:auto;bottom:calc(100% - 2px);transform:rotate(180deg)}
.slot:focus-within .marker{outline:2px solid #fff;outline-offset:3px}
.colorbar{display:grid;grid-template-columns:repeat(15,minmax(0,1fr));gap:2px;border-radius:10px;overflow:hidden}
.colorbar span{display:grid;place-items:center;height:49px;font-size:20px;font-weight:740;color:#102b34;background:var(--color)}
.scaleBottom{font-size:13px}.scaleBottom>span{opacity:.86}
#distance{text-align:center;font-weight:650;color:#fff;font-size:15px}
.tools,.group,.sampleHead,.sampleBody,.stepper,.result{display:flex;align-items:center;gap:10px}
.tools{justify-content:space-between;margin:14px 0;flex-wrap:wrap}
.group{gap:6px;flex-wrap:wrap}
.group button{font-size:14px;padding:7px 13px;min-height:38px}
.mode{padding:3px;border:1px solid var(--line);border-radius:11px;background:var(--bg);gap:3px;flex-wrap:nowrap}
.mode button{min-height:31px;border:none;border-radius:8px;min-width:72px;font-size:16px;padding:6px 12px}
.mode button[aria-pressed=true]{background:var(--accent);color:var(--bg)}
#samples{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.sample,details{border:1px solid var(--line);border-radius:16px;background:var(--bg);padding:16px 21px;min-width:0}
.sampleHead{padding-bottom:12px;border-bottom:1px solid var(--line);font-size:16px;justify-content:space-between}
.sampleHead strong{display:flex;gap:9px;align-items:center}
.badge{display:grid;place-items:center;border-radius:50%;width:29px;height:29px;font-size:16px;color:#0c3136;background:#92eccf;font-weight:750}
.sample:nth-child(2) .badge{background:#ffd28a}
.state{color:var(--dim);font-size:15px;font-weight:550}
.stepper{gap:6px}.stepper button{width:36px;height:35px;min-height:35px;font-size:19px;padding:0}
.stepper output{min-width:70px;text-align:center;font-weight:700;font-size:19px}
.sampleBody{padding-top:15px;justify-content:space-between;gap:12px}
.readout{min-width:0}
.readout b{font-size:16px;font-weight:600;color:var(--dim)}
.conc{font-size:clamp(23px,2.4vw,30px);letter-spacing:-.7px;font-weight:700;margin:3px 0 5px}
.conc sup,.factor sup,.power sup{font-size:.64em;line-height:0}
.decimal{font-size:16px;min-height:23px}
.poh{font-size:14px;color:var(--dim);margin-top:8px}
.picture{display:grid;justify-items:center;gap:6px;min-width:120px}
.dotfield{width:128px;height:128px;border-radius:12px;background:#113840;display:grid;place-items:center}
.dotfield svg{height:100%;width:100%;display:block}
.dotfield .power{color:#ffda8e;font-size:32px;font-weight:650}
.count{font-size:13px;color:var(--dim)}
.result{background:var(--soft);border:1px solid var(--line);border-radius:15px;padding:16px 22px;gap:20px;margin-top:14px}
.factor{color:var(--accent);font-weight:730;font-size:24px;min-width:146px;text-align:center;padding:5px 16px 5px 0;border-right:1px solid var(--line);white-space:nowrap}
#comparison{font-size:18px;font-weight:650}
#reason{font-size:15px;margin-top:3px}
#legend{font-size:14px;color:var(--dim);padding:10px 4px 3px}
details{padding-block:0;color:var(--dim);margin:13px 0;font-size:15px}
summary{font-weight:650;color:var(--ink);padding:14px 0;cursor:pointer}
details p{max-width:96ch;margin:0 0 14px}
#math{color:var(--ink);margin-bottom:14px}
footer{padding:5px 0 24px;color:var(--dim);font-size:13px}
@container(max-width:930px){
.wrap,main{padding:0 17px}.brand small{display:none}.wrap{height:56px}.lead{font-size:16px}.sample{padding:14px}.picture{min-width:96px}.dotfield{height:106px;width:106px}
.sampleHead{gap:6px}.stepper{gap:4px}.stepper output{font-size:17px;min-width:57px}.state{font-size:14px}.conc{font-size:22px}
.decimal{font-size:14px}.scale{padding-inline:18px}
}
@container(max-width:760px){
.sampleHead{flex-wrap:wrap}.sampleBody{flex-direction:column;align-items:center;text-align:center}.sample{padding:12px}.sampleHead strong{gap:6px}.sampleHead .state{font-size:13px}.intro{margin-top:15px;gap:6px}.lead{margin-bottom:14px}
.stepper button{width:33px;min-height:34px}.stepper{justify-content:space-between;flex:1}
#samples{gap:10px}.result{gap:14px;padding:13px 15px}.factor{font-size:21px;min-width:103px;padding-right:12px}
.colorbar span{font-size:16px;height:40px}.scale{padding:12px 14px}.tools{margin:10px 0;gap:7px}.group button{font-size:14px;padding:6px 9px}.mode button{min-width:58px}.top,.scaleBottom{grid-template-columns:1fr 4fr 1fr}
.dotfield{width:116px;height:116px}.sampleHead{justify-content:center}.readout b{font-size:15px}.poh{margin-top:2px}.conc{margin:2px 0}.sampleBody{padding-top:10px;gap:9px}
}
@container(max-width:600px){
.wrap,main{padding:0 12px}.brand{font-size:21px}.brand svg{width:30px}#theme span{display:none}
.intro{gap:3px}.lead{font-size:14px}.over{font-size:11px;letter-spacing:1.05px}.intro h2{font-size:clamp(23px,8cqw,29px)}.intro button{font-size:14px;padding-block:4px;min-height:31px}
.top{display:block}.top>b{display:none}.phase{font-size:13px}.slot{height:44px}.marker{width:28px;height:28px;font-size:15px}
.colorbar{border-radius:6px;gap:1px}.colorbar span{font-size:clamp(12px,3.55vw,16px);height:35px}
.scale{padding:12px}.scaleBottom{display:block}.scaleBottom>span{display:none}#distance{font-size:14px}
.tools{justify-content:center}.group button{padding-inline:7px;font-size:13px}.mode button{font-size:15px;min-width:70px}
.sampleHead{flex-direction:column;gap:7px;padding-bottom:8px}.sampleHead strong{width:100%;justify-content:space-between}.stepper{width:100%;justify-content:space-between}.stepper output{min-width:43px;font-size:16px}
.sample{padding:10px}.conc{font-size:20px}.decimal{font-size:13px}.picture{gap:3px}
.result{display:block;padding:13px 15px}.factor{border:none;padding:0;text-align:left;font-size:19px;margin-bottom:4px}#comparison{font-size:16px}#reason,details{font-size:14px}
}
@container(max-width:400px){
#samples{gap:6px}.sample{padding:9px 6px}.stepper button{width:32px;height:34px}.conc{font-size:18px}.sampleHead strong{padding-inline:4px}.decimal{font-size:12px}.group{gap:4px}.group button{font-size:12px;padding:6px}.mode button{font-size:14px}.dotfield{width:103px;height:103px}.count{font-size:12px}
}
@media(prefers-reduced-motion:reduce){.marker{transition:none}}
.mode button[aria-pressed=true]:hover{background:var(--accent);color:var(--bg)}
@container(max-width:760px){
.intro{position:relative;margin-bottom:8px}.over{padding-right:44px;min-height:23px}
#reset{position:absolute;right:0;top:-9px;font-size:21px;padding:0;width:38px;min-height:38px}#reset span{display:none}
.sampleBody{flex-direction:column-reverse}
}
@container(max-width:600px){
.lead{margin-bottom:10px}.sampleBody{gap:6px;padding-top:8px}
}
.factor{flex-shrink:0}

.lab{background:transparent;container-type:inline-size}
.intro h2{margin-bottom:0}
@container(max-width:330px){.sample{padding-inline:4px}.group{justify-content:center}.group button{font-size:12px;padding-inline:5px}.stepper{gap:1px}.colorbar span{font-size:11px}.conc{font-size:16px}.decimal{font-size:11px}.stepper output{font-size:14px}.scale{padding-inline:8px}.state{font-size:12px}}
@media print{:host{display:none!important}}
</style><div class="lab">
<div class="intro"><div><div class="over">Die logarithmische <span style="text-transform:none">pH</span>-Skala</div><h2>Was ändert sich bei einem pH-Schritt?</h2></div>
<button id="reset" class="ghost" aria-label="Neu starten" title="Neu starten">↺<span>Neu starten</span></button></div>
<p class="lead">Vergleiche die Proben bei 25 °C. Ziehe <b>B von pH 4 auf pH 5</b>. Wie viele gelbe Punkte bleiben bei B?</p>
<section class="figure" aria-label="Interaktive pH-Skala">
<div class="scale">
<div class="top"><b>pH-Wert</b><div class="phase"><span>sauer</span><span>neutral</span><span>alkalisch</span></div><b>25 °C</b></div>
<div class="rail">
<div class="slot upper"><div class="marker" id="mark0">A</div><input id="range0" type="range" min="0" max="14" step="1" value="3" aria-label="pH-Wert der Probe A"></div>
<div class="colorbar" id="colors" aria-hidden="true"></div>
<div class="slot lower"><div class="marker" id="mark1">B</div><input id="range1" type="range" min="0" max="14" step="1" value="4" aria-label="pH-Wert der Probe B"></div>
</div>
<div class="scaleBottom"><span>pH 0</span><div id="distance"></div><span>pH 14</span></div>
</div>
<div class="tools"><div class="group" role="group" aria-label="Vergleichsbeispiel">
<button data-pair="3,4">3 und 4</button><button data-pair="3,5">3 und 5</button><button data-pair="6,8">6 und 8</button><button id="swap" title="pH-Werte von A und B tauschen">⇄ Tauschen</button></div>
<div class="group mode" role="group" aria-label="Verglichene Ionenart"><button data-ion="0" aria-pressed="true" aria-label="Oxonium-Ionen vergleichen">H₃O⁺</button><button data-ion="1" aria-pressed="false" aria-label="Hydroxid-Ionen vergleichen">OH⁻</button></div></div>
<div id="samples"></div>
<div class="result" aria-live="polite" aria-atomic="true">
<div class="factor" id="factor"></div>
<div><div id="comparison"></div><p id="reason"></p></div>
</div>
<p id="legend"></p>
</section>
<details><summary>Wie wird aus dem pH-Wert eine Konzentration?</summary>
<div id="math"></div>
<p>Im Konzentrationsmodell gilt bei 25 °C näherungsweise pH + pOH = 14. Für die Konzentration der Oxonium-Ionen verwendest du den pH-Wert, für die der Hydroxid-Ionen den pOH-Wert.</p>
<p>Die Skala zeigt den Bereich von 0 bis 14 in ganzen Schritten. Die Konzentrationswerte sind Modellwerte. Bei konzentrierten Lösungen kann die Rechnung deutlich vom Messwert abweichen. Die Farben dienen der Orientierung.</p></details>
</div>`;

'use strict';
const $=id=>root.getElementById(id);
const all=s=>[...root.querySelectorAll(s)];
const names=['A','B'],species=['H₃O⁺','OH⁻'],ph=[3,4];
let ion=0;
const colors=['#ff8380','#ff9480','#ffad73','#ffbf69','#ffcf69','#f3de75','#c4e580','#85e0a6','#7ddfcb','#7adce7','#89cdfc','#9bb9ff','#bbb0ff','#d0a6f4','#ea9bdb'];
const fmt=x=>String(x).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const pow=n=>'10<sup>'+(n<0?'−'+(-n):n)+'</sup>';
const decimal=e=>e===0?'1':'0,'+'0'.repeat(e-1)+'1';
const kind=n=>n===7?'neutral':n<7?'sauer':'alkalisch';
const exponent=i=>ion?14-ph[i]:ph[i];
$('colors').innerHTML=colors.map((c,i)=>'<span style="--color:'+c+'">'+i+'</span>').join('');
$('samples').innerHTML=names.map((name,i)=>`<section class="sample" aria-label="Probe ${name}">
<div class="sampleHead"><strong><span class="badge">${name}</span><span class="state" id="state${i}"></span></strong>
<div class="stepper"><button data-i="${i}" data-inc="-1" aria-label="pH von Probe ${name} um eins senken">−</button>
<output id="ph${i}" for="range${i}"></output><button data-i="${i}" data-inc="1" aria-label="pH von Probe ${name} um eins erhöhen">+</button></div></div>
<div class="sampleBody"><div class="readout"><b id="species${i}"></b><div class="conc" id="conc${i}"></div><div class="decimal" id="dec${i}"></div><div class="poh" id="poh${i}"></div></div>
<div class="picture"><div class="dotfield" id="field${i}" aria-hidden="true"></div><div class="count" id="count${i}"></div></div></div></section>`).join('');
const grids={};
function points(n){
 if(grids[n])return grids[n];
 let g='<svg viewBox="0 0 120 120">';
 for(let k=0;k<100;k++){
  const on=n===100||n===10&&k%10===Math.floor(k/10)||n===1&&k===44;
  g+='<circle cx="'+(10.5+(k%10)*11)+'" cy="'+(10.5+Math.floor(k/10)*11)+'" r="'+(on?3.7:1.55)+'" fill="'+(on?'#ffd88c':'#43666b')+'"/>'
 }
 return grids[n]=g+'</svg>'
}
function render(){
 const e=[exponent(0),exponent(1)],d=Math.abs(ph[1]-ph[0]),high=e[0]<e[1]?0:1,low=1-high;
 const tag=species[ion],factor=10**d;
 for(let i=0;i<2;i++){
  const v=ph[i],range=$('range'+i),exp=e[i];
  range.value=v;range.setAttribute('aria-valuetext','pH '+v+', '+kind(v));
  $('mark'+i).style.left=(100*v/14)+'%';
  $('state'+i).textContent=kind(v);
  $('ph'+i).textContent='pH '+v;
  $('poh'+i).textContent='pOH = '+(14-v);
  $('species'+i).textContent='c('+tag+')';
  $('conc'+i).innerHTML=pow(-exp)+' mol/L';
  $('dec'+i).textContent=exp<=7?'= '+decimal(exp)+' mol/L':'';
  const field=$('field'+i),count=$('count'+i);
  if(d<=2){
   const n=i===high?100:100/factor;
   field.innerHTML=points(n);
   count.textContent=n===1?'1 Punkt':n+' Punkte'
  }else{
   field.innerHTML='<span class="power">'+(i===high?pow(d):'1')+'</span>';
   count.textContent=i===high?'Anteile':'Anteil'
  }
 }
 all('[data-inc]').forEach(b=>b.disabled=ph[+b.dataset.i]+Number(b.dataset.inc)<0||ph[+b.dataset.i]+Number(b.dataset.inc)>14);
 all('[data-ion]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.ion===ion)));
 all('[data-pair]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.pair===ph.join(','))));
 $('distance').textContent=d===0?'Gleicher pH-Wert':d===1?'1 pH-Schritt Abstand':d+' pH-Schritte Abstand';
 $('factor').innerHTML=d<=4?pow(d)+' = '+fmt(factor):'Faktor '+pow(d);
 $('comparison').innerHTML=d?'In Probe '+names[high]+' ist c('+tag+') '+(d<=4?fmt(factor):pow(d))+'-mal so groß wie in Probe '+names[low]+'.':'Beide Proben haben dieselbe '+(ion?'Hydroxid-Ionen-Konzentration.':'Oxonium-Ionen-Konzentration.');
 $('reason').textContent=ion?'Steigt der pH-Wert um 1, sinkt der pOH-Wert um 1. Die Konzentration der Hydroxid-Ionen verzehnfacht sich.':'Steigt der pH-Wert um 1, sinkt die Konzentration der Oxonium-Ionen auf ein Zehntel.';
 $('legend').textContent=d===0?'Bei gleichem pH-Wert sind die Konzentrationen gleich. Beide Felder zeigen 100 gelbe Punkte.':d<=2?'100 gelbe Punkte stehen für die höhere Konzentration. Die Punktzahlen zeigen, wie sich die Ionenzahlen bei gleichem Probenvolumen verhalten.':'Bei mehr als zwei pH-Schritten zeigen die Felder das Verhältnis als Zahlen. Der kleineren Konzentration entspricht ein Anteil.';
 $('math').innerHTML=names.map((name,i)=>'<p><b>Probe '+name+'</b> · '+(ion?'pOH = 14 − '+ph[i]+' = '+e[i]:'pH = '+ph[i])+'. Daraus folgt c('+tag+') ≈ '+pow(-e[i])+' mol/L.</p>').join('');
}
function update(i,v){ph[i]=Math.max(0,Math.min(14,v));render()}
names.forEach((name,i)=>$('range'+i).oninput=event=>update(i,+event.target.value));
all('[data-inc]').forEach(b=>b.onclick=()=>update(+b.dataset.i,ph[+b.dataset.i]+Number(b.dataset.inc)));
all('[data-pair]').forEach(b=>b.onclick=()=>{[ph[0],ph[1]]=b.dataset.pair.split(',').map(Number);render()});
all('[data-ion]').forEach(b=>b.onclick=()=>{ion=+b.dataset.ion;render()});
$('swap').onclick=()=>{ph.reverse();render()};
$('reset').onclick=()=>{ph[0]=3;ph[1]=4;ion=0;render()};
render();
})();
