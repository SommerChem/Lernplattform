// S15 · Calciumhydroxid und Salzsäure. Der Versuch bleibt im geöffneten Kapitel erhalten.
(()=>{
'use strict';
const host=document.getElementById('neutralisation-versuch');
if(!host||!host.attachShadow)return;
const root=host.attachShadow({mode:'open'});
root.innerHTML=`<style>
*{box-sizing:border-box}
:host{display:block;min-width:0;margin:0 auto 24px;scroll-margin-top:12px}
.experiment{--ink:var(--kurs-text);--dim:var(--kurs-sekund);--paper:var(--kurs-seite);--bg:var(--kurs-karte);--accent:var(--kurs-akzent);--soft:var(--kurs-hell);--line:var(--kurs-linie);--warn:var(--error,var(--kurs-text));--hint:var(--kurs-seite);color:var(--ink);background:var(--paper);font:16px/1.45 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-variant-numeric:tabular-nums}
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
.lead{max-width:92ch;font-size:17px;margin-bottom:20px;color:var(--dim)}.lead strong{color:var(--ink)}
.grid{display:grid;grid-template-columns:1.18fr 1fr;gap:18px;align-items:start;scroll-margin:10px}
.grid>*,.right>*{min-width:0}
.lab{border-radius:18px;overflow:hidden;background:#10343c;color:#f5fbfb}
.top{background:#11373c;color:#ffda8e;font-size:16px;padding:10px 19px}
#spec{background:transparent;color:#e4f6f7;font-size:14px;border:none;min-height:36px;padding:5px 0;font-weight:500}
.switch{background:#57727a;width:30px;height:17px;border-radius:20px;position:relative}
.switch:before{content:'';position:absolute;top:3px;left:3px;width:11px;height:11px;border-radius:50%;background:#102e34}
#spec[aria-pressed=true] .switch{background:#84e4cf}
#spec[aria-pressed=true] .switch:before{left:16px}
.stage{background:radial-gradient(ellipse at 42% 52%,#225462,transparent 77%);text-align:center}
#scene{display:block;width:100%;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
.equation{font-size:clamp(20px,2vw,25px);font-weight:650;word-spacing:5px}
.acid{color:#ffd18b}.base{color:#98dfff}
#key{color:#c3dfdf;font-size:14px;padding:5px 9px 14px}
.controls{background:#0b2b31;padding:16px 21px 19px}
.scale,.buttons,.row,#actions{display:flex;align-items:center;gap:10px;justify-content:space-between}
.scale{margin-bottom:13px;font-size:15px}.scale strong{text-align:right;min-width:68px}
#ticks{flex:1;display:flex;gap:4px}#ticks i{flex:1;height:6px;border-radius:5px;background:#44646a}
#ticks i.on{background:#ffd18b}
.buttons button{flex:1;padding-inline:6px;color:#edffff;background:transparent;border:1px solid #639398;min-height:44px}
.buttons button:enabled:hover{background:#296267}
.buttons #auto{flex:1.24;background:#a0f1dc;color:#072e30;border-color:#a0f1dc}
.buttons #auto:hover:enabled{background:#ccfff1}
.right{display:grid;gap:15px}
.card,details{padding:20px 22px;background:var(--bg);border:1px solid var(--line);border-radius:16px}
#status{font-size:14px;border-radius:8px;padding:4px 10px;background:var(--soft);color:var(--accent);font-weight:650}
.row{margin:14px 0 7px;font-size:15px}
.row i{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:8px}
.baseDot,.bar i.blue{background:#4296c7}.acidDot,.bar i.amber{background:#db9630}
.bar{display:flex;gap:4px}
.bar i{display:block;flex:1;height:12px;background:var(--line);border-radius:3px}
.rest{margin:17px 0 0;border-top:1px solid var(--line);padding-top:13px}
.rest strong{color:var(--accent)}.task{scroll-margin:14px}
#prompt{color:var(--dim)}#choices{display:flex;gap:7px;flex-wrap:wrap;margin-top:16px}
#choices button{flex:1;font-size:15px;padding:9px 6px;min-height:46px}
#choices button[aria-pressed=true]{box-shadow:inset 0 0 0 1px var(--accent)}
#choices.long button{flex-basis:100%;justify-content:start;padding-left:13px}
#feedback{background:var(--soft);border-radius:10px;font-size:15px;margin-top:12px;padding:11px 13px}
#feedback.bad{background:var(--hint);color:var(--warn)}
#feedback:empty,#choices:empty{display:none}
#actions{margin-top:15px;flex-wrap:wrap}#go{margin-left:auto}
.more{margin-top:17px;display:grid;gap:10px}
details{padding-block:0;color:var(--dim);font-size:15px}
summary{cursor:pointer;padding:15px 0;color:var(--ink);font-weight:650}
details p{max-width:94ch;margin:0 0 14px}

@media(max-width:1020px){.grid{grid-template-columns:1.07fr 1fr;gap:14px}.card{padding:16px}.controls{padding:14px}.buttons{gap:7px}.buttons button,#choices button{font-size:14px}.lead{font-size:16px}}
@media(max-width:850px){.grid{grid-template-columns:1fr}.intro{margin:16px 0 10px}.right{gap:12px}.lead{margin-bottom:14px}}
@media(max-width:580px){

.intro{gap:4px}.lead{font-size:15px}.over{font-size:11px;letter-spacing:1.05px}.title{font-size:30px}.intro button{font-size:14px;padding-block:4px;min-height:31px}
.top{padding:6px 12px;font-size:14px;gap:5px}#spec{font-size:13px;gap:5px}
.card{padding:14px}.controls{padding:11px}.buttons{gap:5px}.buttons button{font-size:13px;padding:7px 3px}.scale{margin-bottom:9px;font-size:14px}
#key{font-size:13px;padding-bottom:10px}.row{font-size:14px}.rest{margin-top:13px}.bar i{height:10px}#status{font-size:13px}.task h2{font-size:24px}#actions{gap:5px}#actions button{font-size:14px}.task p{font-size:15px}
details{padding-inline:14px}#choices{gap:5px}#choices button{padding:8px 3px}}
@media(max-width:365px){#choices button,.buttons button{font-size:12px}.top{flex-wrap:wrap}.row{font-size:13px}.card{padding:12px}.over{letter-spacing:.6px}#status{padding-inline:6px}}

#jump{display:none}
@media(max-width:850px){.lead{margin-bottom:4px}#jump{display:inline-flex;font-size:14px;color:var(--accent);padding:4px 0;margin-bottom:8px;min-height:32px}}

.links{display:flex;flex-wrap:wrap;gap:6px 20px;font-size:15px;margin-top:16px}
.links a{color:var(--accent);text-underline-offset:3px;font-weight:600}
@media print{:host{display:none!important}}

.experiment{background:transparent;container-type:inline-size}
.balance .between{flex-wrap:wrap;gap:6px 10px}
@container(max-width:780px){.grid{grid-template-columns:1fr}.lead{margin-bottom:4px}#jump{display:inline-flex;font-size:14px;color:var(--accent);padding:4px 0;margin-bottom:8px;min-height:32px}}
</style>
<div class="experiment">
<div class="intro"><div><div class="over">Teilchenmodell · Calciumhydroxid und Salzsäure</div><h2 class="title">Wie viel Salzsäure braucht es?</h2></div>
<button class="ghost" id="reset">↺ Neu starten</button></div>
<p class="lead">Im Becherglas sind <strong>15,0 mL Calciumhydroxidlösung</strong> mit 0,0100 mol/L. Gib portionsweise Salzsäure mit 0,0500 mol/L dazu. Verfolge, welche Ionen reagieren.</p>
<button id="jump" class="ghost">Zur Vorhersage ↓</button>
<div class="grid">
<section class="lab" aria-label="Versuch">
<div class="top"><b>Teilchenmodell</b><button id="spec" aria-pressed="true" aria-label="Zuschauerionen anzeigen"><span class="switch"></span>Zuschauerionen</button></div>
<div class="stage">
<svg id="scene" role="img" viewBox="0 0 600 355"></svg>
<div class="equation"><span class="acid">H₃O⁺</span> + <span class="base">OH⁻</span> → 2 H₂O</div>
<p id="key">Ein Ionensymbol entspricht 0,0500 mmol.</p>
</div>
<div class="controls">
<div class="scale"><span>V(HCl)</span><div id="ticks" aria-hidden="true"></div><strong id="vol"></strong></div>
<div class="buttons"><button id="back" title="Eine Zugabe zurück" aria-label="Eine Zugabe zurück">↶ Zurück</button><button id="add">+ 1,00 mL</button><button id="auto"></button></div>
</div>
</section>
<div class="right">
<section class="card balance" aria-label="Stoffmengen im Vergleich">
<div class="between"><div class="over">Stoffmengenbilanz</div><span id="status"></span></div>
<div class="row"><span><i class="baseDot"></i>OH⁻ vorgelegt</span><strong>0,300 mmol</strong></div>
<div class="bar" id="baseBar" aria-hidden="true"></div>
<div class="row"><span><i class="acidDot"></i>H₃O⁺ zugegeben</span><strong id="given"></strong></div>
<div class="bar" id="acidBar" aria-hidden="true"></div>
<div class="row rest" aria-live="polite" aria-atomic="true"><span id="restLabel"></span><strong id="rest"></strong></div>
</section>
<section class="card task">
<div class="over" id="step"></div><h2 id="question"></h2>
<p id="prompt"></p><div id="choices" role="group" aria-labelledby="question"></div>
<div id="feedback" aria-live="polite"></div>
<div id="actions"><button id="hint" class="ghost">Hinweis</button><button class="primary" id="go"></button></div>
</section>
</div></div>
<div class="more">
<details id="math"><summary>So rechnest du mit den Stoffmengen</summary><div id="calc"></div></details>
<details><summary>Was zeigt das Teilchenmodell?</summary>
<p>Calciumhydroxid liefert beim Lösen je Formeleinheit ein Ca²⁺ und zwei OH⁻. Die Salzsäure bringt mit jedem H₃O⁺ ein Cl⁻ mit. Calcium- und Chlorid-Ionen bleiben gelöst. Du kannst diese Zuschauerionen ausblenden.</p>
<p>Der Tropfen steht für eine ganze Portion von 1,00 mL Salzsäure. Die Animation fasst sehr viele Teilchen zu Symbolen zusammen. Sie zeigt die Reaktion in Zeitlupe. Die beiden entstehenden Wassermoleküle gehen im Lösungsmittel auf. Wasser ist sonst ausgeblendet. Die Ionenfarben dienen der Orientierung. Die Lösung bleibt farblos.</p>
<p>Für die pH-Anzeige gelten 25 °C, additive Volumina und das Konzentrationsmodell. Sehr kleine Ionenmengen aus der Autoprotolyse des Wassers sind im Bild nicht sichtbar. Bei der hier verwendeten starken Säure und starken Base fallen Äquivalenzpunkt und Neutralpunkt zusammen.</p></details>
</div>

<div class="links" role="navigation" aria-label="Weiter im Kapitel"><a href="#neutralisation-erklaerung">Zur Erklärung</a><a href="#beispiel-stoffmengenbilanz">Zum Rechenbeispiel</a><a href="#ueben">Zu den Aufgaben →</a></div>
</div>`;

const $=id=>root.getElementById(id);
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let volume=0,show=true,frame=0,goal=0,part=0,playing=false,help=false;
let picks={};
const dec=(x,n=2)=>x.toFixed(n).replace('.',',');
const amount=n=>dec(n*.05,3)+' mmol';
const level=n=>n<6?'alkalisch':n===6?'neutral':'sauer';
function ph(n){
 if(n===6)return 7;
 const log=Math.log10(Math.abs(6-n)*.05/(15+n));
 return n<6?14+log:-log
}
const fixed=`<defs>
<pattern id="grid" width="23" height="23" patternUnits="userSpaceOnUse"><path d="M23 0H0V23" fill="none" stroke="#abd3e0" opacity=".11"/></pattern>
<linearGradient id="glass"><stop stop-color="#b9e8ed" stop-opacity=".23"/><stop offset=".07" stop-color="#92e7f2" stop-opacity=".06"/><stop offset=".6" stop-color="#9ad8ef" stop-opacity=".025"/><stop offset=".96" stop-color="#bef5f2" stop-opacity=".13"/><stop offset="1" stop-color="#dbffff" stop-opacity=".25"/></linearGradient>
<linearGradient id="fluid" x2="0" y2="1"><stop stop-color="#368493" stop-opacity=".40"/><stop offset="1" stop-color="#34768f" stop-opacity=".25"/></linearGradient>
<linearGradient id="nozzle"><stop stop-color="#82c7d7"/><stop offset=".3" stop-color="#edffff"/><stop offset=".52" stop-color="#a8d7e2"/><stop offset="1" stop-color="#6993a6"/></linearGradient>
</defs>
<rect width="600" height="355" fill="url(#grid)"/>
<ellipse cx="300" cy="331" rx="252" ry="17" fill="#061c26" opacity=".55"/>
<path d="M48 84L58 311 Q60 334 300 334T542 311L552 84" fill="url(#glass)" stroke="#bce3e6" stroke-width="2.3"/>
<path d="M48 84L24 72L101 71Q270 62 475 70Q569 73 552 84Q521 100 205 96Q90 95 48 84Z" fill="#b3eef1" fill-opacity=".08" stroke="#b7e5ea" stroke-width="2"/>
<path d="M64 99L73 305 M537 100L529 303" stroke="#e1ffff" stroke-width="5" stroke-linecap="round" opacity=".21"/>
<path d="M287 0V22L295 32V48L305 48V32L313 22V0" fill="url(#nozzle)"/>
<path d="M290 0V20L298 30V46H302V30L310 20V0Z" fill="#dfb473" opacity=".83"/>
<path d="M201 29H263L280 18" fill="none" stroke="#ffd28c" stroke-width="1.6"/>
<g fill="#f3fbfc" font-size="21" font-weight="650"><text x="34" y="27">Salzsäure</text><text x="34" y="51" font-size="17" fill="#ffd28c">0,0500 mol/L</text></g>
<rect x="431" y="12" rx="10" width="132" height="46" fill="#09272e" stroke="#75a4aa"/>
<text x="446" y="42" font-size="18" fill="#c6e2e4">pH</text>`;
const ink='#f2fbff',sun='#ffd18b',sky='#98dfff',mint='#99e7cf',light='#e1d6fc';
const label=(x,y,t,size,c=ink)=>'<text x="'+x+'" y="'+(y+.34*size)+'" text-anchor="middle" fill="'+c+'" font-size="'+size+'" font-weight="650">'+t+'</text>';
const ions=[[114,166],[238,166],[362,166],[486,166],[114,228],[238,228],[362,228],[486,228],[114,290],[238,290],[362,290],[486,290]];
const sites=[1,6,8,2,4,11],calcium=[0,7,9];
function ion(txt,x,y,a=1){
 const spectator=txt==='Ca²⁺'||txt==='Cl⁻';
 const water=txt==='H₂O';
 if((spectator&&!show)||a<=0)return '';
 const c={'Ca²⁺':mint,'Cl⁻':light,'OH⁻':sky,'H₃O⁺':sun,'H₂O':ink}[txt];
 const w=txt==='H₃O⁺'?92:txt==='Cl⁻'?65:80;
 return '<g opacity="'+a+'"><rect x="'+(x-w/2)+'" y="'+(y-22)+'" width="'+w+'" height="44" rx="22" fill="#174552"/><rect x="'+(x-w/2)+'" y="'+(y-22)+'" width="'+w+'" height="44" rx="22" fill="'+c+'" fill-opacity="'+(spectator ? .09 : .20)+'" stroke="'+c+'" stroke-width="'+(spectator?1.4:2.2)+'"/>'+label(x,y,txt,spectator?22:24,c)+'</g>'
}
const clip=x=>Math.max(0,Math.min(1,x)),smooth=x=>clip(x)**2*(3-2*clip(x));
const mix=(x,y,k)=>x+(y-x)*k;
function draw(t=0){
 const moving=goal>volume,reacts=volume<6;
 const fill=136-5.0*(volume+smooth((t-.18)/.60));
 let g=fixed+label(514,35,moving?'…':dec(ph(volume)),24,moving?ink:volume<6?sky:volume>6?sun:mint);
 g+='<path d="M53 '+fill+'Q300 '+(fill+11)+' 547 '+fill+'L538 311Q535 329 300 330T62 311Z" fill="url(#fluid)"/><ellipse cx="300" cy="'+fill+'" rx="247" ry="7" stroke="#8bd2dc" stroke-width="1.6" fill="#76e3f2" fill-opacity=".15"/>';
 g+='<g opacity="'+(moving?1-.83*smooth((t-.05)/.16)*(1-smooth((t-.82)/.18)):1)+'">';if(show)for(const p of calcium)g+=ion('Ca²⁺',...ions[p]);
 for(let i=0;i<6;i++){
  if(moving&&i===volume)continue;
  g+=ion(i<volume?'Cl⁻':'OH⁻',...ions[sites[i]])
 }
 g+='</g>';if(volume===7)g+=ion('Cl⁻',...ions[5])+ion('H₃O⁺',...ions[10]);
 if(moving){
  const [x,y]=ions[reacts?sites[volume]:10],shift=x<300?1:-1;
  const enter=smooth((t-.18)/.28),fade=smooth((t-.54)/.12),end=smooth((t-.76)/.24);
  if(t<.25)g+='<g transform="translate(300 '+(56+(fill-56)*smooth(t/.25))+')" opacity="'+(1-smooth((t-.18)/.07))+'"><path d="M0 -12Q-16 8 0 11Q16 8 0 -12" fill="'+sun+'"/></g>';
  if(reacts){
   const mx=300,my=228;
   g+=ion('OH⁻',mix(x,mx-shift*51,enter),mix(y,my,enter),1-fade);
   g+=ion('H₃O⁺',mix(300,mx+shift*51,enter),mix(fill,my,enter),smooth((t-.17)/.12)*(1-fade));
   for(const sign of [-1,1])g+=ion('H₂O',mx+sign*(51+end*6),my-end*20,fade*(1-smooth((t-.69)/.13)));
   g+=ion('Cl⁻',mix(476,x,end),mix(fill+32,y,end),smooth((t-.21)/.14));
  }else{
   g+=ion('H₃O⁺',mix(300,x,enter),mix(fill,y,enter),smooth((t-.21)/.14));
   g+=ion('Cl⁻',mix(395,238,enter),mix(fill,228,enter),smooth((t-.17)/.14))
  }
 }
 $('scene').innerHTML=g
}
function balance(){
 const n=volume;
 $('scene').setAttribute('aria-label','Nach '+dec(n)+' mL Salzsäure. '+(show?'3 Calcium-Symbole und '+n+' Chlorid-Symbole. ':'Zuschauerionen ausgeblendet. ')+(n<6?(6-n)+' Hydroxid-Symbole. ':n>6?'Ein Oxonium-Symbol. ':'Kein Überschuss. ')+'pH '+dec(ph(n)));
 $('given').textContent=amount(n);
 $('restLabel').textContent=n===6?'Kein Überschuss':(n<6?'OH⁻':'H₃O⁺')+' im Überschuss';
 $('rest').textContent=amount(Math.abs(n-6));
 $('status').textContent=n===6?'Äquivalenzpunkt':level(n);
 $('vol').textContent=dec(n)+' mL';
 for(const [id,max,c] of [['ticks',n,'on'],['baseBar',6,'blue'],['acidBar',n,'amber']]){
  $(id).innerHTML=Array.from({length:7},(_,i)=>'<i class="'+(i<max?c:'')+'"></i>').join('')
 }
 $('calc').innerHTML='<p><b>1 · Vorlage</b><br>n(Ca(OH)₂) = 0,0100 mol/L · 15,0 mL = 0,150 mmol. Jede Formeleinheit liefert zwei OH⁻. Also liegen 2 · 0,150 mmol = 0,300 mmol OH⁻ vor.</p><p><b>2 · Zugegebene Salzsäure</b><br>n(H₃O⁺) = 0,0500 mmol/mL · '+dec(n)+' mL = '+amount(n)+'.</p><p><b>3 · Überschuss</b><br>Ein H₃O⁺ reagiert mit einem OH⁻. '+(n===6?'Beide Stoffmengen sind gleich. Das ist der Äquivalenzpunkt. Bei 25 °C ist die Lösung hier neutral.':amount(Math.max(6,n))+' − '+amount(Math.min(6,n))+' = '+amount(Math.abs(6-n))+' '+(n<6?'OH⁻':'H₃O⁺')+'. Für die Konzentration des Überschusses teilst du durch das gesamte Volumen von '+dec(15+n,1)+' mL.')+'</p>'
}
const questions={
 0:{step:'Vorhersage',title:'Wann ist die Lösung neutral?',prompt:'Wähle ein Volumen Salzsäure. Deine Vermutung kannst du gleich im Versuch prüfen.',options:['3,00 mL','6,00 mL','15,0 mL'],hint:'15,0 mL der Lösung enthalten 0,150 mmol Ca(OH)₂. Wie viele OH⁻ liefert eine Formeleinheit?',feedback:['Prüfe bei 3,00 mL, ob noch OH⁻ übrig ist.','Beobachte, wie viele OH⁻ nach der Hälfte deiner Zugabe noch übrig sind.','Du hast gleiche Volumina gewählt. Prüfe, ob der Neutralpunkt schon früher erreicht wird.']},
 3:{step:'Zwischenstopp · 3,00 mL',title:'Warum ist noch OH⁻ übrig?',prompt:'Du hast 0,150 mmol HCl zu 0,150 mmol Ca(OH)₂ gegeben. Wie viele OH⁻ liefert eine Formeleinheit Ca(OH)₂?',options:['Ein OH⁻','Zwei OH⁻','Drei OH⁻'],correct:1,hint:'Die tiefgestellte 2 hinter der Klammer gilt für die ganze OH-Gruppe.',feedback:['Bei nur einem OH⁻ wäre die Lösung jetzt neutral. Beachte die 2 hinter der Klammer.','Genau. Von 0,300 mmol OH⁻ ist erst die Hälfte verbraucht. Weitere 3,00 mL Salzsäure liefern die fehlenden 0,150 mmol H₃O⁺.','Zähle nur die OH-Gruppen in Ca(OH)₂. Das Calcium-Ion ist ein Zuschauerion.']},
 6:{step:'Äquivalenzpunkt · 6,00 mL',title:'Welche Ionen bleiben gelöst?',prompt:'H₃O⁺ und OH⁻ sind in gleichen Stoffmengen zusammengekommen. Welche Salzionen findest du noch im Becherglas?',options:['Nur Ca²⁺','Ca²⁺ und Cl⁻','Keine Ionen'],correct:1,hint:'Blende die Zuschauerionen ein. Welche Ionen kommen in der Nettogleichung nicht vor?',feedback:['Mit der Salzsäure kamen auch Chlorid-Ionen in die Lösung.','Richtig. Ca²⁺ und Cl⁻ bleiben gelöst. Jetzt prüfst du, was ein weiterer Milliliter Salzsäure bewirkt.','Neutral bedeutet, dass H₃O⁺ und OH⁻ gleich konzentriert sind. Die Zuschauerionen bleiben in der Lösung.']},
 7:{step:'Überschuss · 7,00 mL',title:'Warum wird die Lösung sauer?',prompt:'Die letzte Portion liefert 0,0500 mmol H₃O⁺ zusätzlich. Es gibt keinen OH⁻-Überschuss mehr, der diese Menge neutralisieren könnte. Der pH-Wert sinkt unter 7.',options:[]}
};
function target(){return volume<3?3:volume<6?6:7}
$('jump').onclick=()=>root.querySelector('.task').scrollIntoView({block:'start'});
function question(){
 $('jump').textContent=volume===0?'Zur Vorhersage ↓':'Zur Auswertung ↓';
 const n=volume,q=questions[n],pick=picks[n];
 const jump=target();
 $('step').textContent=q?q.step:'Zwischenstand · '+dec(n)+' mL';
 $('question').textContent=q?q.title:'Wie viel OH⁻ ist noch übrig?';
 $('prompt').textContent=q?q.prompt:'Jeder Milliliter Salzsäure bringt 0,0500 mmol H₃O⁺. Noch sind '+amount(6-n)+' OH⁻ im Überschuss. Zähle die blauen Symbole und vergleiche mit den Balken.';
 $('choices').replaceChildren();
 if(q)q.options.forEach((v,i)=>{
  const b=document.createElement('button');b.textContent=v;b.dataset.pick=i;b.setAttribute('aria-pressed',String(i===pick));$('choices').append(b)
 });
 $('hint').hidden=!q||!q.hint;
 $('hint').textContent=help?'Hinweis ausblenden':'Hinweis';
 $('feedback').classList.toggle('bad',!!q&&q.correct!==undefined&&pick!==undefined&&pick!==q.correct&&!help);
 let info='';
 if(help&&q)info=q.hint;
 else if(n===7)info='Für 0,150 mmol Ca(OH)₂ brauchst du 0,300 mmol HCl. Das entspricht 6,00 mL Salzsäure. Die Ionen H₃O⁺ und OH⁻ reagieren dabei immer im Verhältnis 1 : 1.';
 else if(q&&pick!==undefined)info=q.feedback[pick];
 else if(n===6&&picks[0]!==undefined)info=picks[0]===1?'Deine Vorhersage stimmt. Bei 6,00 mL ist der pH-Wert genau 7,00.':'Du hattest '+questions[0].options[picks[0]]+' vermutet. Beide Balken sind bei 6,00 mL gleich lang.';
 else if(n===3&&picks[0]===0)info='Deine Vermutung war 3,00 mL. Der pH-Wert liegt noch über 7.';
 $('feedback').textContent=info;
 $('go').textContent=n===7?'Noch einmal ↺':n===6?'+ 1,00 mL testen →':'Bis '+dec(jump)+' mL →';
}
function controls(){
 const moving=goal>volume,atEnd=volume===7;
 $('back').disabled=volume===0&&!moving;
 $('back').textContent=moving?'↶ Abbruch':'↶ Zurück';
 $('add').disabled=moving||atEnd;
 $('go').disabled=moving;
 $('auto').textContent=moving?(playing?'Ⅱ Pause':'▶ Weiter'):atEnd?'↺ Neustart':'▶ Bis '+target()+' mL';
 $('hint').disabled=moving;
 for(const b of $('choices').children)b.disabled=moving;
 if(moving){
 $('status').textContent=playing?'Zugabe läuft':'Pausiert';
 $('vol').textContent='→ '+dec(volume+1)+' mL';
 $('key').textContent=volume<6?'Je ein H₃O⁺ und ein OH⁻ bilden zwei H₂O.':'Das zusätzliche H₃O⁺ bleibt im Überschuss.';
 }else $('key').textContent='Ein Ionensymbol entspricht 0,0500 mmol.'
}
function update(){balance();draw();question();controls()}
function cancel(){
 clearTimeout(frame);frame=0;goal=volume;part=0;playing=false;help=false
}
function reset(scroll=true){
 cancel();volume=goal=0;picks={};show=true;$('spec').setAttribute('aria-pressed','true');$('math').open=false;update();
 if(scroll)host.scrollIntoView()
}
function runDoses(){
 playing=true;controls();
 const duration=reduced.matches?420:1900;
 let start=performance.now()-part*duration;
 function tick(now){
  if(!playing)return;
  part=clip((now-start)/duration);
  if(!reduced.matches)draw(part);
  if(part===1){
   volume++;part=0;help=false;
   if(volume>=goal){cancel();update();return}
   start=now;update()
  }
  frame=setTimeout(()=>tick(performance.now()),20)
 }
 frame=setTimeout(()=>tick(performance.now()),20)
}
function dose(to){
 if(goal>volume||volume===7)return;
 goal=to;part=0;help=false;
 const panel=root.querySelector('.lab');
 if(panel.getBoundingClientRect().top<0||panel.getBoundingClientRect().bottom>innerHeight)panel.scrollIntoView({block:'start'});
 runDoses()
}
function pause(){
 clearTimeout(frame);frame=0;playing=false;controls()
}
$('back').onclick=()=>{const busy=goal>volume;cancel();if(!busy)volume=goal=Math.max(0,volume-1);update()};
$('add').onclick=()=>dose(volume+1);
$('auto').onclick=()=>{if(goal>volume){if(playing)pause();else runDoses()}else if(volume===7)reset();else dose(target())};
$('go').onclick=()=>volume===7?reset():dose(target());
$('spec').onclick=()=>{show=!show;$('spec').setAttribute('aria-pressed',String(show));draw(reduced.matches?0:part);balance();controls()};
$('choices').onclick=e=>{
 const b=e.target.closest('button');if(!b||goal>volume)return;
 picks[volume]=Number(b.dataset.pick);help=false;question();$('choices').children[picks[volume]].focus({preventScroll:true})
};
$('hint').onclick=()=>{help=!help;question()};
$('reset').onclick=()=>reset();

const pane=host.closest('[data-pane]');
function suspend(){if(playing)pause()}
document.addEventListener('visibilitychange',()=>{if(document.hidden)suspend()});
window.addEventListener('pagehide',suspend);
new MutationObserver(()=>{if(pane.hidden)suspend()}).observe(pane,{attributes:true,attributeFilter:['hidden']});
reset(false);
})();
