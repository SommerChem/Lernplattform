// S09 · Drei Salzlösungen. Auswahl und Antworten bleiben nur im geöffneten Kapitel.
(()=>{
'use strict';
const host=document.getElementById('salz-versuch');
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
.lead{color:var(--dim);margin-top:8px;font-size:16px}
#samples{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:13px;margin:20px 0}
#samples button{min-width:0;padding:13px 15px 13px 9px;border-radius:16px;text-align:left;justify-content:start;gap:12px}
#samples button[aria-pressed=true]{box-shadow:inset 0 0 0 1px var(--accent)}
.beaker{width:clamp(60px,6.6vw,84px);flex:none}
.label{display:grid;gap:4px;min-width:0}
.label strong{font-size:clamp(19px,2vw,24px);letter-spacing:-.4px}
.label small{font-size:14px;color:var(--dim);font-weight:500;hyphens:auto}
.reading{margin-left:auto;font-size:14px;color:var(--dim);white-space:nowrap;align-self:start;margin-top:3px}
.reading.done{color:var(--accent)}
.grid{display:grid;grid-template-columns:1.24fr 1fr;gap:18px;align-items:start;scroll-margin:10px}
.grid>*{min-width:0}
.panel{color:#f2fbfb;background:#10353c;border-radius:18px;overflow:hidden}
.top{background:#11373c;padding:15px 20px;font-size:14px;color:#c1dfdf;flex-wrap:wrap}
.top b{color:#ffda8e;font-size:16px}
#scene{display:block;width:100%;background:radial-gradient(ellipse at 50% 45%,#1d535c,transparent 77%)}
#scene text{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-weight:650}
.under{background:#0b2b31;padding:15px 18px;display:grid;gap:7px}
#eq{font-weight:650;font-size:clamp(17px,1.7vw,21px);line-height:1.4;text-align:center}
#caption{color:#c3dfdf;font-size:14px;text-align:center}
.playback{display:flex;align-items:center;gap:12px;padding:12px 18px;border-top:1px solid #ffffff25}
.playback button{padding:7px 10px;background:transparent;color:inherit;border-color:#85afb6;font-size:14px;min-height:36px}
.playback button:hover{background:#1b525c;border-color:white;color:white}
.playback input{flex:1;min-width:45px;accent-color:#ffc969;cursor:pointer}
.playback label{font-size:13px;color:#c3dfdf}
.box,details,.compare{padding:20px 23px;border:1px solid var(--line);border-radius:16px;background:var(--bg);min-width:0}
.progress{display:flex;gap:6px;margin:0 0 17px}
.progress span{flex:1;border-radius:8px;height:4px;background:var(--line)}
.progress span.on{background:var(--accent)}
#choices{display:grid;gap:8px;margin-top:17px}
#choices button{text-align:left;justify-content:start;font-size:16px;min-height:47px;gap:11px}
#choices button:before{content:'';border:1.5px solid var(--dim);width:13px;height:13px;border-radius:50%;flex:none}
#choices button[aria-pressed=true]:before{background:currentColor;box-shadow:inset 0 0 0 3px var(--bg)}
#choices button.bad{border-color:var(--warn);background:var(--hint);color:var(--warn)}
#feedback,.note{margin-top:14px;font-size:15px;padding:12px 14px;border-radius:10px;background:var(--soft)}
#feedback.bad{background:var(--hint);color:var(--warn)}
#feedback:empty{display:none}
.foot{border-top:1px solid var(--line);margin-top:17px;padding-top:12px;flex-wrap:wrap;gap:7px}
.foot .primary{margin-left:auto}
.meter{padding:13px 16px 12px;background:var(--soft);border-radius:12px;margin:17px 0}
.meter b{font-size:24px;color:var(--accent)}
.meter .between{align-items:baseline;flex-wrap:wrap;gap:2px}
.axis{margin:19px 3px 4px;position:relative;background:linear-gradient(to right,#c45354,#dc8a3c,#c9ad43,#429b70,#208d99,#5478be,#8a6cab);height:8px;border-radius:6px}
.axis:after{content:'';position:absolute;left:var(--pos);top:-5px;height:18px;width:4px;background:var(--ink);box-shadow:0 0 0 2px var(--bg);border-radius:5px;transform:translateX(-50%)}
.ticks{position:relative;display:flex;justify-content:space-between;font-size:13px;color:var(--dim);margin-top:7px}.ticks span:nth-child(2){position:absolute;left:50%;transform:translateX(-50%)}
.compare{margin-top:17px;background:var(--soft)}
.compare p{margin-top:8px}
details{margin-top:17px;padding-block:0;color:var(--dim);font-size:15px}
summary{font-weight:650;color:var(--ink);padding:14px 0;cursor:pointer}
details p{max-width:90ch;margin:0 0 16px}

@media(max-width:1040px){
#samples button{gap:7px;padding-right:10px}.reading{font-size:13px}.label small{font-size:13px}
.wrap,main{padding:0 18px}.box{padding:17px}.grid{gap:13px;grid-template-columns:1.12fr 1fr}
}
@media(max-width:900px){#samples button{flex-wrap:wrap;justify-content:center;padding:11px 6px}.reading{margin:0;width:100%;text-align:center}.beaker{width:50px}.label{gap:2px}.label strong{font-size:18px}}
@media(max-width:780px){.grid{grid-template-columns:1fr}#samples{gap:8px}.label small{font-size:12px}#samples button{flex-direction:column;text-align:center;justify-content:start}.reading{margin-top:auto}.beaker{width:61px}}
@media(max-width:560px){
.wrap,main{padding:0 12px}
.intro{margin:14px 0 10px;display:block}.lead{font-size:14px;margin-top:6px}.over{font-size:11px;letter-spacing:1px}
.intro .ghost{font-size:14px;min-height:31px;padding-block:4px;margin-top:4px}
#samples{margin:8px 0 14px;gap:6px}#samples button{border-radius:12px;padding:7px 2px;gap:4px}.label strong{font-size:clamp(14px,4.2vw,18px)}
.label small{display:none}.label .over{font-size:10px}.beaker{width:54px}.top{padding:11px 13px;gap:4px;font-size:13px}.top b{font-size:14px}.under{padding:11px 9px}#eq{font-size:clamp(14px,4.2vw,18px)}#caption{font-size:13px}
.playback{padding:10px 12px;gap:8px}.playback label{display:none}.box,.compare{padding:14px}details{padding-inline:13px}
#choices button{min-height:43px}.progress{margin-bottom:12px}.foot button{font-size:14px}.foot .primary{padding-inline:10px}.title{font-size:30px}.reading{font-size:12px}}
@media(max-width:365px){.label strong{font-size:13px}.foot .primary{max-width:65%}.box{padding:12px}}

.links{display:flex;flex-wrap:wrap;gap:6px 20px;font-size:15px;margin-top:16px}
.links a{color:var(--accent);text-underline-offset:3px;font-weight:600}
@media print{:host{display:none!important}}

.lab{background:transparent;container-type:inline-size}
@container(max-width:940px){#samples button{flex-wrap:wrap;justify-content:center;gap:6px}.reading{margin:0;width:100%;text-align:center}.beaker{width:53px}.label strong{font-size:18px}}
@container(max-width:725px){.grid{grid-template-columns:1fr}#samples button{flex-direction:column;text-align:center;justify-content:start;padding:8px 3px}.reading{margin-top:auto}}
@container(max-width:520px){.label small{display:none}.label strong{font-size:clamp(12px,4.4cqw,17px)}.beaker{width:50px}#samples{gap:5px}}
</style>
<div class="lab">
<div class="intro"><div><div class="over">Teilchenmodell · drei Salzlösungen</div><h2 class="title">Welches Ion verändert den pH-Wert?</h2>
<p class="lead">Drei klare Lösungen, jeweils 0,100 mol/L bei 25 °C. Wähle eine Probe und prüfe deine Vermutung.</p></div><button class="ghost" id="restart">↺ Neu starten</button></div>
<div id="samples" role="group" aria-label="Salzlösung wählen"></div>
<div class="grid">
<section class="panel" aria-label="Teilchenmodell">
<div class="top"><b id="name"></b><span id="phase"></span></div>
<svg id="scene" viewBox="0 0 560 270" role="img"></svg>
<div class="under"><div id="eq"></div><p id="caption"></p></div>
<div class="playback" id="player"><button id="play">Wiederholen</button><input id="time" type="range" min="0" max="1000" value="1000" aria-label="Animation durchgehen"><label for="time">Einzelschritt</label></div>
</section>
<section class="box"><div class="progress" aria-hidden="true"><span></span><span></span><span></span></div>
<div class="over" id="step"></div><h2 id="question"></h2>
<p id="info"></p><div id="choices" role="group" aria-labelledby="question"></div>
<div id="meter" class="meter" hidden><div class="between"><b id="ph"></b><span id="effect"></span></div><div class="axis"></div><div class="ticks"><span>0</span><span>7</span><span>14</span></div></div>
<div id="feedback" aria-live="polite"></div>
<div class="foot"><button id="help" class="ghost">Hinweis</button><button id="next" class="primary">Weiter →</button></div>
</section></div>
<section class="compare" hidden id="compare"><div class="over">Die drei Proben im Vergleich</div><h2>Welcher Austausch macht den Unterschied?</h2>
<p><strong>A und B</strong> &nbsp; Na⁺ bleibt gleich. Anstelle von Cl⁻ liegt Acetat vor. Es nimmt von Wasser ein Proton auf. Die Lösung reagiert alkalisch.</p>
<p><strong>A und C</strong> &nbsp; Cl⁻ bleibt gleich. Anstelle von Na⁺ liegt Ammonium vor. Es gibt an Wasser ein Proton ab. Die Lösung reagiert sauer.</p>
</section>
<details><summary>Was zeigt das Modell?</summary>
<p>Beim Lösen trennen sich die Ionen aus dem Salzgitter. Wassermoleküle umgeben sie. Die Zeichnung zeigt je ein Ion jeder Sorte und nur wenige Wassermoleküle. Die roten Kugeln stehen für Sauerstoffatome, die weißen für Wasserstoffatome. Die Größe der Ionen und die Anzahl der Wassermoleküle sind schematisch.</p>
<p>Bei der Protolyse zeigt die Animation eine einzelne Protonenübertragung. Nur ein sehr kleiner Teil der Ammonium- oder Acetat-Ionen reagiert. Die Rückreaktion ist ebenfalls möglich. Das markierte H wechselt seinen Bindungspartner. Es liegt dabei kein freies Proton in der Lösung vor.</p>
<p>Die pH-Werte sind gerundete Modellwerte aus dem Beispiel in S09. Die Lösungen selbst bleiben farblos. Die farbige Skala hilft nur beim Einordnen.</p></details>

<div class="links" role="navigation" aria-label="Weiter im Kapitel"><a href="#salz-erklaerung">Zur Erklärung</a><a href="#beispiel-salzloesung">Zum Rechenbeispiel</a><a href="#ueben">Zu den Aufgaben →</a></div>
</div>`;

const $=id=>root.getElementById(id);
const samples=[
 {name:'Natriumchlorid',salt:'NaCl',ions:['Na⁺','Cl⁻'],ion:2,result:1,ph:'7,00',
 hint:'Vergleiche Na⁺ und Cl⁻. Na⁺ beeinflusst Wasser kaum. Cl⁻ ist die äußerst schwache Base zur starken Säure HCl.',
 why:'Na⁺ und Cl⁻ sind hier Zuschauerionen. Beide beeinflussen den pH-Wert von Wasser kaum.',
 predict:'Beide Ionen bleiben von Wasser umgeben. Was erwartest du, wenn keines von ihnen nennenswert Protonen mit Wasser austauscht?',
 clue:'In reinem Wasser sind H₃O⁺ und OH⁻ gleich konzentriert. Ändert sich dieses Verhältnis hier merklich?',
 conclusion:'Die Konzentrationen von H₃O⁺ und OH⁻ bleiben praktisch gleich. Die Lösung ist bei 25 °C nahezu neutral.',
 detail:'Die Ionen trennen sich beim Lösen. Eine nennenswerte Protolyse der Salzionen bleibt aus.'},
 {name:'Natriumacetat',salt:'CH₃COONa',ions:['Na⁺','CH₃COO⁻'],ion:1,result:2,ph:'8,88',
 hint:'Welches Ion kann durch Aufnahme eines Protons zu Essigsäure werden? Na⁺ beeinflusst den pH-Wert hier kaum.',
 why:'Das Acetat-Ion CH₃COO⁻ kann ein Proton von Wasser aufnehmen. Na⁺ ist ein Zuschauerion.',
 predict:'Acetat nimmt ein Proton von einem Wassermolekül auf. Welches Ion bleibt vom Wasser übrig?',
 clue:'Zieht man von H₂O ein H⁺ ab, bleibt OH⁻. Auf welcher Seite des Neutralpunkts überwiegt OH⁻?',
 equation:'CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻',
 conclusion:'Acetat wirkt als Base. Es nimmt ein Proton auf. Dabei entstehen Essigsäure und OH⁻. Nun ist die Konzentration von OH⁻ größer als die von H₃O⁺.',
 detail:'Das goldene H wechselt von Wasser zu Acetat. Na⁺ bleibt unverändert.'},
 {name:'Ammoniumchlorid',salt:'NH₄Cl',ions:['NH₄⁺','Cl⁻'],ion:0,result:0,ph:'5,13',
 hint:'Welches Ion kann durch Abgabe eines Protons zu Ammoniak werden? Cl⁻ beeinflusst den pH-Wert hier kaum.',
 why:'Das Ammonium-Ion NH₄⁺ kann ein Proton an Wasser abgeben. Cl⁻ ist ein Zuschauerion.',
 predict:'Ammonium gibt ein Proton an ein Wassermolekül ab. Welches Ion bildet sich aus dem Wasser?',
 clue:'Nimmt H₂O ein H⁺ auf, entsteht H₃O⁺. Auf welcher Seite des Neutralpunkts überwiegt H₃O⁺?',
 equation:'NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺',
 conclusion:'Ammonium wirkt als Säure. Es gibt ein Proton ab. Dabei entstehen Ammoniak und H₃O⁺. Nun ist die Konzentration von H₃O⁺ größer als die von OH⁻.',
 detail:'Das goldene H wechselt von Ammonium zu Wasser. Cl⁻ bleibt unverändert.'}
];
const effects=['sauer','neutral','alkalisch'], letters='ABC', motion=matchMedia('(prefers-reduced-motion: reduce)');
let current=0,records,frame=0;
const fresh=()=>({step:0,pick:-1,help:false});
const state=()=>records[current], salt=()=>samples[current];
function glass(i){
 const g='water'+i;
 return `<svg class="beaker" aria-hidden="true" viewBox="0 0 94 98">
 <defs><linearGradient id="${g}"><stop stop-color="#57abc4" stop-opacity=".85"/><stop offset=".18" stop-color="#9fdfed" stop-opacity=".6"/><stop offset=".56" stop-color="#76c9df" stop-opacity=".45"/><stop offset=".9" stop-color="#3b9db9" stop-opacity=".64"/><stop offset="1" stop-color="#8acee1"/></linearGradient></defs>
 <ellipse cx="46" cy="90" rx="38" ry="5" fill="#326e80" opacity=".14"/>
 <path d="M15 14L18 81Q19 90 48 90T78 81L81 14Z" fill="#a5dbe6" fill-opacity=".12"/>
 <path d="M17 37Q48 45 79 37L77 80Q77 88 47 88T19 80Z" fill="url(#${g})"/>
 <ellipse cx="48" cy="37" rx="31" ry="5" fill="#aee7f2" stroke="#57b2c7" stroke-width="1.3"/>
 <path d="M28 34L29 78M68 40L67 72" stroke="white" opacity=".55" stroke-width="3" stroke-linecap="round"/>
 <path d="M15 15L18 81Q19 90 48 90T78 81L81 16M15 15L7 9L24 9C54 2 85 10 81 15Q77 24 15 15Z" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/>
 <path d="M15 15Q27 8 68 12M57 30h16m-11 9h11m-16 9h16m-11 9h10m-16 9h16" fill="none" stroke="currentColor" stroke-width="1.6" opacity=".72"/>
 </svg>`
}
function tabs(){
 samples.forEach((s,i)=>{
 const b=$('samples').children[i],seen=records[i].step===2;
 b.setAttribute('aria-pressed',String(i===current));
 b.setAttribute('aria-label','Probe '+letters[i]+', '+s.name+(seen?', pH '+s.ph:''));
 const label=b.querySelector('.reading');label.textContent='pH '+(seen?s.ph:'?');label.classList.toggle('done',seen)
 })
}
const white='#f4fbfc',gold='#ffd07d',mint='#85ebcb',blue='#94e3ff',pale='#bfe0e5';
const textAt=(x,y,t,size=30,c=white)=>'<text x="'+x+'" y="'+(y+.34*size)+'" fill="'+c+'" font-size="'+size+'" text-anchor="middle">'+t+'</text>';
const line=(x,y,X,Y,col=white,opacity=1,width=3)=>'<line x1="'+x+'" y1="'+y+'" x2="'+X+'" y2="'+Y+'" stroke="'+col+'" stroke-width="'+width+'" stroke-linecap="round" opacity="'+opacity+'"/>';
const disc=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
const back='<defs><pattern id="grid" width="23" height="23" patternUnits="userSpaceOnUse"><path d="M23 0H0V23" fill="none" stroke="#abd3e0" opacity=".11"/></pattern></defs><rect width="560" height="270" fill="url(#grid)"/>';
function water(x,y,deg){
 return '<g transform="translate('+x+' '+y+') rotate('+deg+')">'+line(0,0,14,-18,pale)+line(0,0,14,18,pale)+disc(0,0,12,'#ef9384')+disc(-3,-4,4,'#ffb9ab')+disc(14,-18,7,white)+disc(14,18,7,white)+'</g>'
}
function hydration(t){
 const s=salt(),a=state(),u=Math.min(1,t/.80),f=u*u*(3-2*u);
 let out='';
 for(let i=0;i<2;i++){
  const wide=current===1&&i===1;
  const x=(i?347:213)+(i?68:-68)*f,y=133,col=i?blue:mint;
  const dim=a.step===1&&current&&s.ion!==i;
  out+='<g opacity="'+(dim ? .4 : 1)+'">';
  out+='<ellipse cx="'+x+'" cy="'+y+'" rx="'+(wide?77:49)+'" ry="46" fill="'+col+'" fill-opacity=".11" stroke="'+col+'" stroke-width="2.4"/>';
  out+=textAt(x,y,s.ions[i],wide?26:32,col);
  out+='<g opacity="'+Math.max(0,(t-.67)/.33)+'">';
  for(const angle of [0,60,120,180,240,300]){
   let r=angle%180===0?(wide?116:94):91;
   const theta=angle*Math.PI/180;
   out+=water(x+r*Math.cos(theta),y+r*Math.sin(theta),angle+180*i)
  }
  out+='</g></g>'
 }
 return out
}
function transfer(t){
 const acid=current===2,from=acid?225:338,to=acid?338:273;
 const f=t*t*(3-2*t),x=from+(to-from)*f;
 let out='';
 const label=(x,s,col=white)=>textAt(x,129,s,34,col);
 if(acid){
  out+=label(145,'N')+label(65,'H')+line(83,129,125,129);
  for(const y of [55,203])out+=textAt(145,y,'H',33)+line(145,Math.min(y,129)+21,145,Math.max(y,129)-21);
  out+=textAt(416,129,'O',34);
  for(const y of [76,182])out+=textAt(474,y,'H',33)+line(432,129+(y-129)*.27,458,129+(y-129)*.72);
 }else{
  out+=textAt(56,175,'H₃C',29)+line(88,156,111,141)+label(127,'C');
  out+=line(111,114,92,79)+line(120,109,101,74)+textAt(86,56,'O',34);
  out+=line(146,129,180,129)+label(199,'O')+label(416,'O')+line(421,109,431,72)+textAt(436,52,'H',33)
 }
 const donor=acid?145:416,acceptor=acid?416:199;
 const bond=(atom,amount)=>{const dir=x>atom?1:-1;return line(atom+dir*21,129,x-dir*21,129,gold,amount,3.8)};
 out+=bond(donor,1-f)+bond(acceptor,f);
 if(f<.48||f>.52){
  const before=f<.48;
  out+=textAt(acid?(before?169:397):(before?222:397),104,acid?'+':'−',27,mint)
 }
 out+=disc(x,129,21,'#ffd07d21')+label(x,'H',gold);
 const early=acid?['NH₄⁺','H₂O']:['CH₃COO⁻','H₂O'];
 const late=acid?['NH₃','H₃O⁺']:['CH₃COOH','OH⁻'];
 const labels=f<.22?early:f>.78?late:null;
 if(labels)out+=textAt(147,243,labels[0],22,pale)+textAt(421,243,labels[1],22,pale);
 else out+=textAt(280,243,'Protonenübertragung',21,gold);
 return out
}
function paint(t){
 $('time').value=Math.round(1000*t);
 const trans=state().step===2&&current!==0;
 $('scene').innerHTML=back+(trans?transfer(t):hydration(t));
}
function stop(){
 cancelAnimationFrame(frame);frame=0;$('play').textContent='↻ Animation'
}
function play(){
 stop();
 const trans=state().step===2;
 const duration=trans?3300:1900;
 const start=performance.now(),initial=Number($('time').value)/1000;
 const base=initial>.999?0:initial;
 $('play').textContent='Ⅱ Pause';
 function tick(now){
 const f=Math.min(1,base+Math.max(0,now-start)/duration);
 paint(trans?Math.min(1,Math.max(0,(f-.15)/.70)):f);
 $('time').value=Math.round(f*1000);
 if(f<1)frame=requestAnimationFrame(tick);else stop()
 }
 frame=requestAnimationFrame(tick)
}
function drawQuestion(animate=false){
 stop();tabs();
 const a=state(),s=salt(),k=a.step,done=k===2,trans=done&&current!==0;
 $('name').textContent=letters[current]+' · '+s.name;
 $('phase').textContent=trans?'Protolyse':done?'Zuschauerionen':'Gelöste Ionen';
 $('scene').setAttribute('aria-label',trans?s.detail+' '+s.equation:'Wassermoleküle umgeben die getrennten Ionen '+s.ions.join(' und ')+'.');
 $('eq').textContent=trans?s.equation:s.salt+' (s) → '+(current===1?[...s.ions].reverse():s.ions).join(' (aq) + ')+' (aq)';
 $('caption').textContent=done?s.detail:k===0?'Beim Lösen trennen sich die Ionen. Wassermoleküle umgeben sie.':current?'Das hervorgehobene Ion kann mit Wasser reagieren.':'Beide Ionen bleiben im Wasser gelöst.';
 $('player').hidden= k===1||done&&!current;
 $('step').textContent=(k+1)+' von 3  ·  '+['Ionen erkennen','pH vorhersagen','Ergebnis'][k];
 root.querySelectorAll('.progress span').forEach((el,i)=>el.classList.toggle('on',i<=k));
 $('question').textContent=['Welches Ion beeinflusst den pH-Wert merklich?','Wie reagiert die Lösung?',current?'Wohin geht das Proton?':'Warum bleibt der pH-Wert bei 7?'][k];
 $('info').textContent=k===0?'Schau dir beide Ionen an. Welches gibt an Wasser ein Proton ab oder nimmt eines auf?':k===1?s.predict:s.conclusion;
 $('choices').hidden=done;
 const options=k?['Sauer · pH < 7','Neutral · pH = 7','Alkalisch · pH > 7']:[...s.ions,'Keines der beiden'];
 $('choices').replaceChildren();
 if(!done)options.forEach((v,i)=>{
  const b=document.createElement('button');b.dataset.answer=i;b.textContent=v;
  $('choices').append(b)
 });
 
 $('meter').hidden=!done;
 $('ph').textContent='pH '+s.ph;
 $('effect').textContent=effects[s.result]+' · Modellwert';
 $('meter').style.setProperty('--pos',(Number(s.ph.replace(',','.'))/14*100)+'%');
 $('compare').hidden=!records.every(x=>x.step===2);
 $('next').textContent=k===0?'Vorhersage →':k===1?(current?'Protolyse ansehen →':'Ergebnis ansehen →'):$('compare').hidden?'Nächste Probe →':'Proben vergleichen ↓';
 feedback();paint(1);
 if(animate&&(!k||trans)&&!motion.matches)play()
}
function feedback(){
 const s=salt(),a=state(),k=a.step,i=a.pick,done=k===2,ok=i===(k?s.result:s.ion);
 const wrong=i>=0&&!ok&&!done;
 Array.from($('choices').children).forEach((b,n)=>{b.setAttribute('aria-pressed',String(n===i));b.classList.toggle('bad',n===i&&wrong)});
 $('next').disabled=!done&&!ok;
 $('help').textContent=done?'↺ Probe neu starten':a.help?'Hinweis ausblenden':'Hinweis';
 $('feedback').classList.toggle('bad',wrong&&!a.help);
 let msg='';
 if(a.help)msg=k?s.clue:s.hint;
 else if(!done&&ok)msg=k?'Deine Vorhersage passt. Prüfe sie jetzt am Modell.':s.why;
 else if(wrong){
 if(k)msg=s.clue;
 else if(i===2)msg=s.hint;
 else msg=s.ions[i]==='Na⁺'?'Na⁺ ist hier ein Zuschauerion. Überlege, ob das andere Ion den pH-Wert beeinflusst.':'Cl⁻ ist als Partner der starken Säure HCl eine äußerst schwache Base. Prüfe noch das andere Ion.'
 }
 $('feedback').textContent=msg
}
function focusModel(){if($('scene').getBoundingClientRect().top<40)root.querySelector('.grid').scrollIntoView({block:'start'})}
function reset(scroll=true){current=0;records=samples.map(fresh);drawQuestion(scroll||!pane.hidden);if(scroll)host.scrollIntoView()}
$('samples').innerHTML=samples.map((s,i)=>'<button data-sample="'+i+'">'+glass(i)+'<span class="label"><span class="over">Probe '+letters[i]+'</span><strong>'+s.salt+'</strong><small>'+s.name+'</small></span><span class="reading"></span></button>').join('');
$('samples').onclick=e=>{const b=e.target.closest('button');if(!b)return;current=Number(b.dataset.sample);drawQuestion(true)};
$('choices').onclick=e=>{const b=e.target.closest('button');if(!b)return;state().pick=Number(b.dataset.answer);state().help=false;feedback()};
$('help').onclick=()=>{
 if(state().step===2){records[current]=fresh();drawQuestion(true);focusModel()}
 else{state().help=!state().help;feedback()}
};
$('next').onclick=()=>{
 if(state().step===2){
  if(!$('compare').hidden){$('compare').scrollIntoView({block:'center'});return}
  current=[1,2].map(n=>(current+n)%3).find(i=>records[i].step!==2);
  drawQuestion(true);$('samples').scrollIntoView({block:'start'});return
 }
 state().step++;state().pick=-1;state().help=false;
 drawQuestion(true);focusModel()
};
$('time').oninput=e=>{stop();const f=Number(e.target.value)/1000;paint(state().step===2?Math.max(0,Math.min(1,(f-.15)/.70)):f);$('time').value=Math.round(f*1000)};
$('play').onclick=()=>frame?stop():play();
$('restart').onclick=reset;

const pane=host.closest('[data-pane]');
function suspend(){if(frame){stop();paint(1)}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)suspend()});
window.addEventListener('pagehide',suspend);
new MutationObserver(()=>{if(pane.hidden)suspend()}).observe(pane,{attributes:true,attributeFilter:['hidden']});
reset(false);
})();
