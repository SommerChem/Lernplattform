// A08 · Reaktionsbilanz und räumlicher Ausschnitt. Keine dauerhafte Speicherung.
'use strict';
customElements.define('peptid-animation',class extends HTMLElement{
connectedCallback(){
const root=this.shadowRoot||this.attachShadow({mode:'open'});
root.innerHTML=`<style>
*{box-sizing:border-box}
:host{display:block;min-width:0;max-width:100%;margin-bottom:15px}
.lab{--ink:var(--kurs-text);--dim:var(--kurs-sekund);--paper:var(--kurs-seite);--bg:var(--kurs-karte);--accent:var(--kurs-akzent);--soft:var(--kurs-hell);--line:var(--kurs-linie);--warn:var(--error,#bb571e);--hint:var(--kurs-seite);color:var(--ink);background:var(--paper);font:16px/1.45 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-variant-numeric:tabular-nums}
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
.intro{margin:21px 0 16px}
.switch{display:inline-flex;gap:3px;background:var(--bg);padding:4px;border:1px solid var(--line);border-radius:12px}
.switch button{border:0;background:transparent;min-height:36px;padding:8px 13px;border-radius:8px;white-space:nowrap}
.switch [aria-pressed=true],.switch [aria-pressed=true]:hover{background:var(--accent);color:var(--bg)}
.toolbar,.player,.row,.foot,.choices,.caption,.legend,.measure{display:flex;align-items:center;gap:12px}
.toolbar,.foot,.caption,.measure{justify-content:space-between}
.toolbar{margin:0 0 13px;flex-wrap:wrap}
.toolbar .row{font-size:14px;color:var(--dim);font-weight:550}
.stage{border-radius:18px;overflow:hidden;color:#effaf8;background:#0e3038}
.caption{padding:14px 22px;background:#113a41;flex-wrap:wrap;gap:5px 12px;color:#c7e4e6;font-size:14px}
.caption b{color:#ffdc91;font-size:16px}
#chem,#space{display:block;width:100%;background:radial-gradient(ellipse at 42% 52%,#214d58,transparent 71%)}
.legend{gap:15px 26px;background:#09262e;min-height:53px;padding:12px 22px;flex-wrap:wrap;font-size:14px}
.legend span,.key{display:inline-flex;align-items:center;gap:7px}
i.dot{display:inline-block;border-radius:50%;height:12px;width:12px;flex:none}
.mint{background:#75ebc3}.gold{background:#ffd17d}.blue{background:#99ccff}
.legend button{background:transparent;color:#e3f7f6;border:1px solid #ffffff50;min-height:32px;font-size:14px;padding:6px 11px;margin-left:auto}
.legend button[aria-pressed=true]{background:#214b50;color:white;border-color:#78d6c6}
.legend button:hover:enabled{background:#2b585d;color:white}
.player{border-top:1px solid #ffffff24;background:#09262e;padding:13px 22px 16px;gap:16px}
.player button{background:#183f47;border:1px solid #ffffff45;color:#e5faf9}
.player button:hover:enabled{background:#25515a;color:white}
#play,#play:hover:enabled{background:#96e9d1;color:#0b373a;min-width:145px;border:0}
#replay{font-size:21px;padding:8px 13px}
input[type=range]{width:100%;cursor:pointer;min-width:30px;margin:0;height:29px;accent-color:#91dfc6}
.timeline{flex:1}
.ticks{display:flex;justify-content:space-between;align-items:center;font-size:13px;color:#c7dfdf}
.card,details{background:var(--bg);border-radius:15px;border:1px solid var(--line);padding:20px 24px}
.activity{display:grid;grid-template-columns:1fr 1fr;gap:18px 30px;margin:15px 0;align-items:start}
.choices{gap:7px;align-items:stretch;margin-bottom:10px}
.choices button{flex:1;font-size:15px;line-height:1.35;padding:9px 7px}
.feedback{color:var(--dim);font-size:15px}
.feedback.ok{color:var(--accent);font-weight:600}
.feedback.err{color:var(--warn)}
button[aria-pressed=true].err{background:var(--hint);border-color:var(--warn);color:var(--warn)}
.foot{border-top:1px solid var(--line);grid-column:1/-1;padding-top:13px;flex-wrap:wrap}
.small,
details{padding:0 21px;margin:12px 0;border-radius:12px}
details p{max-width:92ch;margin:0 0 14px}
summary{font-weight:650;padding:15px 0;cursor:pointer}

aside .note,.note{background:var(--soft);border-radius:11px;padding:14px 16px;color:var(--ink);font-size:15px;margin-top:16px}
.compareRow{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.compareRow h2{margin:0;font:650 21px/1.3 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;letter-spacing:-.3px;color:#fff}
.compareRow svg{width:100%;display:block}
.compareRow .caption{color:#cfeced}
.sides{display:grid;grid-template-columns:1.45fr 1fr;gap:16px;align-items:start}
#space{cursor:grab;touch-action:none}#space:active{cursor:grabbing}
#angle{accent-color:var(--accent);margin-bottom:5px}
#planeActions{display:flex;gap:7px;flex-wrap:wrap}
#planeActions button{flex:auto}
#planePanel .note b{color:var(--accent)}
#planePanel .card{padding:21px}
#planePanel h2{font-size:27px}
#planePanel .measure{margin-top:13px;font-size:14px;color:var(--dim)}
#planeQuiz{margin:14px 0}
#planeQuiz p{margin-bottom:10px}
#planePanel .legend button{margin-left:0}
svg text{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
@media(max-width:980px){
.intro{gap:12px}
.sides{grid-template-columns:1.2fr 1fr}.legend{gap:10px 15px}.card{padding:17px}
.activity{gap:14px 18px}.legend button{margin:0}.toolbar .row{gap:8px}
}
@media(max-width:800px){
.intro{margin:15px 0 12px}
.sides,.compareRow,.activity{grid-template-columns:1fr;gap:12px}
.toolbar{gap:9px}.legend{padding:11px 15px;font-size:13px}.caption{padding:12px 15px}
#planePanel .stage{max-width:610px;width:100%;margin:auto}
.player{gap:10px;padding:12px 15px}.toolbar .row>span{display:none}
#play{min-width:130px}.legend button{margin-left:auto}
.compareRow{max-width:525px;margin:auto}
}
@media(max-width:610px){
#theme span{display:none}
.over{font-size:11px;letter-spacing:1.15px}.title{font-size:31px}.intro .switch{width:100%}.intro .switch button{flex:auto}
.switch{padding:3px;gap:2px}.switch button{font-size:14px;padding:7px 10px;min-height:34px}
.toolbar{gap:6px}.toolbar .switch button{padding:7px 8px;font-size:13px}.toolbar .row{flex:1}.toolbar .switch{width:100%}.toolbar button{flex:1}
.card,#planePanel .card{padding:15px}.caption{padding:11px 13px;font-size:13px}.caption b{font-size:14px}
.legend{font-size:13px;padding:10px 13px;gap:9px 13px}.legend button{font-size:13px;padding:5px 8px;margin:0}
.stage{border-radius:14px}#play{min-width:0;flex:1}.player{display:grid;grid-template-columns:1fr auto auto;gap:7px;padding:8px 13px 13px}
.timeline{grid-column:1/-1;grid-row:1}.player button{padding:8px 11px;font-size:14px;min-height:38px}#replay{padding:3px 12px}
#chem{max-height:430px}.ticks{font-size:12px}.activity{margin:12px 0}
h2{font-size:25px}details{padding:0 14px}details p{font-size:15px}.choices button{font-size:14px;padding:8px 5px}
.foot{gap:6px}.foot button{font-size:14px;padding:8px}.foot .ghost{padding-inline:1px}
}
@media(max-width:390px){.toolbar .switch button{font-size:12px;padding:6px 4px}.switch button{font-size:13px;padding:6px}.intro .switch button{padding:6px 4px}.caption{gap:4px}.legend{font-size:12px}.card{padding:13px}}
.activity>div{min-width:0}
.choices button{overflow-wrap:anywhere;hyphens:auto}
@media(max-width:500px){#spaceChoices{flex-direction:column}#planePanel .card{padding:14px}}
@media(max-width:350px){.intro .switch button{font-size:12px;padding:5px 3px}.toolbar .switch button{font-size:11.5px}}

@media print{:host{display:none!important}}
</style>
<div class="lab">
<div class="intro"><div><div class="over">Atombilanz und räumliche Struktur</div><h2 class="title">Woher kommt das Wasser?</h2></div>
<div class="switch" role="group" aria-label="Ansicht"><button data-view="0">Atome verfolgen</button><button data-view="1">Vergleichen</button><button data-view="2">3D-Modell</button></div></div>
<section id="reaction">
<div class="toolbar">
<div class="row"><span>Reaktion</span><div class="switch" role="group" aria-label="Reaktion"><button data-dir="0">Kondensation</button><button data-dir="1">Hydrolyse</button></div></div>
<div class="row"><span>Sequenz</span><div class="switch" role="group" aria-label="Sequenz"><button data-seq="0">Gly–Ala</button><button data-seq="1">Ala–Gly</button></div></div>
</div>
<div class="stage">
<div class="caption"><b id="species"></b><span>Formale Atombilanz</span></div>
<svg id="chem" role="img" aria-label="Strukturformeln der Reaktion" xmlns="http://www.w3.org/2000/svg"></svg>
<div class="legend"><span><i class="dot gold"></i>Atome des Wassers</span><span><i class="dot mint"></i>C und N der Peptidbindung</span><button id="mark" aria-pressed="false">Atome markieren</button></div>
<div class="player">
<button id="play">▶ Abspielen</button>
<div class="timeline"><input id="scrub" aria-label="Animation durchgehen" type="range" min="0" max="1000" value="0"><div class="ticks"><span id="from"></span><span>Zuordnung</span><span id="to"></span></div></div>
<button id="jump">Endbild →</button><button id="replay" aria-label="Zurück zum Anfang" title="Zurück zum Anfang">↺</button>
</div>
</div>
<div class="card activity">
<div><div class="over" id="phase">Vorhersage</div><h2 id="taskTitle"></h2><p id="prompt"></p></div>
<div><div class="choices" id="options"></div><p class="feedback" id="answer" role="status"></p></div>
<div class="foot"><button id="reset" class="ghost">↺ Neu starten</button><button id="next" class="primary">Atome prüfen →</button></div>
</div>
<p class="small">Die Bewegung ordnet Atome in der Reaktionsgleichung einander zu. Sie zeigt weder Zwischenprodukte noch den tatsächlichen Reaktionsmechanismus.</p>
</section>
<section id="compare" hidden>
<div class="compareRow" id="pairs"></div>
<div class="card activity">
<div><div class="over">Leserichtung &nbsp; N → C</div><h2>Gleiche Summenformel, dieselbe Verbindung?</h2><p>Beide Dipeptide haben die Summenformel C₅H₁₀N₂O₃. Woran erkennst du Ala–Gly?</p></div>
<div><div class="choices" id="seqChoices"><button>CH₃ am ersten Rest</button><button>CH₃ am zweiten Rest</button><button>Beide sind identisch</button></div><p id="seqAnswer" class="feedback" role="status">Suche die freie Aminogruppe. Lies von dort aus zum C-Ende.</p></div>
<div class="foot"><button class="ghost" id="back">← Zur Reaktion</button><button class="primary" id="toSpace">Peptidgruppe in 3D →</button></div>
</div>
</section>
<section id="planePanel" hidden>
<div class="sides">
<div class="stage">
<div class="caption"><b>Peptidgruppe und Nachbaratome</b><span>Modellausschnitt</span></div>
<svg id="space" viewBox="0 0 610 390" role="img" aria-label="Drehbares räumliches Modell einer ebenen Peptidgruppe" xmlns="http://www.w3.org/2000/svg"></svg>
<div class="legend"><span><i class="dot mint"></i>Peptidbindung</span><button id="sheet" aria-pressed="true">Ebene ausblenden</button><button id="spin">▶ Drehen</button></div>
</div>
<div class="card">
<div class="over">Räumliche Struktur</div><h2>Welche Atome liegen in einer Ebene?</h2>
<p>Drehe den Ausschnitt bis zur Kantenansicht. Beobachte das Carbonyl-O und das H am Stickstoff. Wo liegen ihre Mittelpunkte?</p>
<div class="measure"><label for="angle">Blickwinkel</label><output id="deg" for="angle"></output></div>
<input type="range" id="angle" min="0" max="180" value="35">
<div id="planeActions"><button data-angle="0">Von vorn</button><button data-angle="90">Von der Seite</button><button data-angle="35">Schräg</button></div>
<div class="note"><b>Sechs Atome, eine Ebene</b><p>Zur Gruppe –C(=O)–NH– kommen die beiden direkt benachbarten C-Atome. Diese sechs Atome liegen annähernd in einer Ebene. Der Rest des Moleküls ist ausgeblendet.</p></div>
</div></div>
<div class="card activity" id="planeQuiz"><div><div class="over">Struktur und Bindung</div><h2>Was erschwert das Verdrehen?</h2><p>Die C–N-Bindung ist im Amin etwa 147 pm lang und in der Peptidgruppe etwa 132 pm. Welche Erklärung passt?</p></div><div><div class="choices" id="spaceChoices"><button>Freie Drehbarkeit</button><button>Partieller Doppelbindungscharakter</button></div><p class="feedback" id="spaceAnswer" role="status">Beim Drehen des Modells änderst du nur die Blickrichtung.</p></div><div class="foot"><button class="ghost" id="back2">← Zur Reaktion</button><button class="primary" id="toCompare">Sequenzen vergleichen →</button></div></div>
</section>
<details><summary>Was bedeuten die vereinfachten Formeln?</summary>
<p>Wie in A08 verwenden wir ungeladene Bilanzformeln. Die bei einem bestimmten pH-Wert vorherrschenden Ladungen sind ausgeblendet. Bei Alanin ist die L-Form gemeint. Die Zeichnung legt keine räumliche Konfiguration fest.</p>
<p>Bei der Kondensation werden OH aus der Carboxygruppe und H aus der Aminogruppe formal zu H₂O zusammengefasst. Die umgekehrte Zuordnung gilt für die Hydrolyse. Ein möglicher Austausch von Atomen mit dem Lösungsmittel bleibt dabei unberücksichtigt. Aus der Bilanz folgt keine spontane Peptidbildung beim Mischen in Wasser.</p>
<p>Die räumliche Ansicht zeigt die sechs Atomzentren idealisiert in einer Ebene. Abstände und Kugelgrößen sind schematisch. Um die benachbarten Einfachbindungen sind unterschiedliche räumliche Anordnungen möglich.</p>
</details>
<details><summary>Wie überprüfe ich die Atombilanz?</summary><p>Glycin (C₂H₅NO₂) und Alanin (C₃H₇NO₂) enthalten zusammen fünf C-, zwölf H-, zwei N- und vier O-Atome. Die gleiche Anzahl erhältst du für das Dipeptid (C₅H₁₀N₂O₃) zusammen mit einem Wassermolekül (H₂O).</p></details>
</div>`;

const $=id=>root.getElementById(id),all=s=>[...root.querySelectorAll(s)];
const mint='#7ceaca',gold='#ffd07e',ink='#f2faf8',sub='#b6d6d9',blue='#a3d8ff';
const clamp=x=>Math.min(1,Math.max(0,x)),mix=(a,b,t)=>a+(b-a)*t;
function smooth(x,a,b){let f=clamp((x-a)/(b-a));return f*f*(3-2*f)}
const txt=(x,y,s,size=24,color=ink,weight=600,anchor='middle')=>'<text x="'+x+'" y="'+(y+.34*size)+'" fill="'+color+'" font-size="'+size+'" text-anchor="'+anchor+'" font-weight="'+weight+'">'+s+'</text>';
const line=(x,y,a,b,color=ink,w=2.7)=>'<path d="M'+x+' '+y+' L'+a+' '+b+'" stroke="'+color+'" stroke-width="'+w+'" stroke-linecap="round" fill="none"/>';
const group=(opacity,svg)=>opacity<=0?'':'<g opacity="'+opacity+'">'+svg+'</g>';
function bg(w,h,id){return '<defs><pattern id="'+id+'" width="25" height="25" patternUnits="userSpaceOnUse"><path d="M25 0H0V25" fill="none" stroke="#abd3e0" opacity=".1"/></pattern></defs><rect width="'+w+'" height="'+h+'" fill="url(#'+id+')"/>'}
function ring(x,y,r,c){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" fill-opacity=".12" stroke="'+c+'" stroke-width="1.5"/>'}
function link(x,y,u,v,pad,c,w=2.6){
 let len=Math.hypot(u-x,v-y);
 if(len<2*pad)return '';
 let dx=pad*(u-x)/len,dy=pad*(v-y)/len;
 return line(x+dx,y+dy,u-dx,v-dy,c,w)
}
let reverse=false,flip=false,progress=0,mode=0,mark=false,timer=null,playing=false,answer=-1;
let angle=35,plane=true,spinTimer=null;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const names=()=>flip?['Alanin','Glycin','Ala–Gly']:['Glycin','Alanin','Gly–Ala'];
function formula(t,swap,small,compare=false){
 const W=small?460:1060,H=compare?236:small?397:349;
 const size=small?22:29,pad=small?15:21,step=small?67:104,dy=small?52:67;
 const join=smooth(t,.54,.91),out=smooth(t,.15,.57),fade=smooth(t,.04,.16),end=smooth(t,.89,.98);
 const x=mix(small?180:314,small?200:478,join),y=small?100:121;
 const n=mix(small?287:746,small?260:582,join),v=mix(small?261:y,y,join);
 const a=x-step,b=n+step;
 let s=bg(W,H,compare?'cmp'+Number(swap):'grid');
 const highlight=mark||progress>0||compare,cyan=highlight?mint:ink,amber=highlight?gold:ink;
 const title=swap?['Alanin','Glycin']:['Glycin','Alanin'];
 const atom=(x,y,label,c=ink)=>txt(x,y,label,size,c,650);
 const focus=(x,y,label,c)=> (highlight?ring(x,y,pad-1,c):'')+atom(x,y,label,c);
 const attach=(x,y,ala)=>{
   let block=atom(x,y,ala?'CH':'CH₂');
   if(ala){
     if(compare)block+='<rect x="'+(x-31)+'" y="'+(y+dy-19)+'" width="62" height="38" rx="9" stroke="'+blue+'" fill="#214d63"/>';
     block+=line(x,y+pad,x,y+dy-pad-2)+atom(x,y+dy,'CH₃',compare?blue:ink)
   }
   return block
 };
 const plus=txt(small?228:530,small?178:121,'+',small?27:34,sub,400);
 if(!compare){
  s+=group(1-fade,txt(small?82:170,small?28:40,title[0],small?18:22,sub)+txt(small?362:890,small?192:40,title[1],small?18:22,sub)+plus);
 }
 const box='<rect x="'+(x-pad-7)+'" y="'+(y-dy-pad-6)+'" width="'+(n-x+2*pad+14)+'" height="'+(dy*2+2*pad+12)+'" rx="13" fill="#6ef4d4" fill-opacity=".06" stroke="'+mint+'" stroke-width="1.7" stroke-dasharray="6 5"/>';
 s+=group(end,box);
 const lx=a-step+(small?2:0),rx=b+step+(small?-1:0);
 const ax=small?26:34;
 s+=atom(lx,y,'H₂N')+line(lx+ax,y,a-(swap?size*.88:size*1.04),y)+attach(a,y,swap)+line(a+(swap?size*.88:size*1.04),y,x-pad-3,y);
 for(let i of [-1,1])s+=line(x+i*3.5,y-pad-2,x+i*3.5,y-dy+pad);
 s+=atom(x,y-dy,'O')+focus(x,y,'C',cyan);
 s+=focus(n,v,'N',cyan)+line(n,v+pad+2,n,v+dy-pad)+atom(n,v+dy,'H');
 s+=line(n+pad+3,v,b-(swap?size*1.04:size*.88),v)+attach(b,v,!swap)+line(b+(swap?size*1.04:size*.88),v,rx-(small?34:49),v)+atom(rx,v,'COOH');
 s+=group(smooth(t,.85,.96),line(x+pad+2,y,n-pad-2,y,mint,small?5:7));
 if(end>0){
  s+=group(end,txt(lx+(small?9:0),y-dy,'N-Ende',small?16:19,sub)+txt(rx-(small?5:0),y-dy,'C-Ende',small?16:19,sub));
  s+=group(end,txt(W/2,y+dy+(small?38:49),'Peptidgruppe',small?17:19,mint))
 }
 if(compare)return s;
 // Die farbigen Atome bleiben während der formalen Zuordnung identifizierbar.
 const ox=mix(x+(small?56:82),small?202:530,out)+smooth(t,.63,.94)*(small?28:0);
 const oy=mix(y,small?306:280,out);
 const theta=mix(-.43,small ? .66 : Math.PI-.66,out),r=small?50:61;
 const h1x=ox+Math.cos(theta)*r,h1y=oy+Math.sin(theta)*r;
 const h2x=mix(n-(small?63:85),small?162:578,out)+smooth(t,.63,.94)*(small?28:0);
 const h2y=mix(v,small?337:317,out);
 s+=group(1-fade,link(x,y,ox,oy,pad+2,amber)+link(n,v,h2x,h2y,pad+2,amber));
 s+=link(ox,oy,h1x,h1y,pad+1,amber)+group(smooth(t,.48,.61),link(ox,oy,h2x,h2y,pad+1,amber));
 s+=focus(ox,oy,'O',amber)+focus(h1x,h1y,'H',amber)+focus(h2x,h2y,'H',amber);
 s+=group(end,txt(small?116:408,small?320:301,'+',small?27:31,sub,450));
 if(small){
  s+=group(1-fade,txt(230,366,'Zwei Aminosäuren',17,sub,500));
  s+=group(end,txt(230,376,'Wasser',17,gold));
 }else{
  s+=group(1-fade,txt(355,267,'Carboxygruppe',18,sub,550)+txt(695,267,'Aminogruppe',18,sub,550)+line(355,242,355,161,sub,1.3)+line(695,242,695,161,sub,1.3));
  s+=group(end,txt(645,302,'Wasser',18,gold));
 }
 return s
}
const tasks=()=>{
 const [one,two,seq]=names();
 if(reverse)return [
  ['Vorhersage','Welche Bindung wird gespalten?','Suche in '+seq+' die Bindung, die die beiden Reste verbindet.',['C=O','C–N der Peptidgruppe','N–H'],1,['Die Carbonylgruppe bleibt erhalten. Suche das N direkt neben dem Carbonyl-C.','Richtig. Diese Bindung verknüpft die beiden Reste. Ein Wassermolekül wird bei der Spaltung verbraucht.','Am N kommt formal ein H hinzu. Welche Bindung verbindet das N mit dem ersten Rest?']],
  ['Atome verfolgen','Wohin gelangen OH und H?','Vergleiche das Dipeptid mit den beiden freien Aminosäuren.',['OH an C, H an N','OH an N, H an C'],0,['So entstehen am ersten Baustein die Carboxygruppe und am zweiten die Aminogruppe.','Prüfe, wie du die Gruppen –COOH und –NH₂ wiederherstellst.']],
  ['Kontrolle','Was wurde aus dem Wasser?','Welche freie Gruppe wurde am Baustein '+one+' wiederhergestellt?',['Aminogruppe','Carboxygruppe'],1,['Die Aminogruppe von '+one+' war schon am N-Ende frei. Das zusätzliche H geht an '+two+'.','Genau. '+one+' erhält formal OH am Carbonyl-C, '+two+' ein H am N. Eine gespaltene Peptidbindung verbraucht ein H₂O.']]
 ];
 return [
  ['Vorhersage','Welches O gehört später zum Wasser?','Achte auf die beiden O-Atome der Carboxygruppe von '+one+'.',['O aus C=O','O aus –OH'],1,['Das doppelt gebundene O verbleibt in der Carbonylgruppe. Verfolge das einfach gebundene O.','Richtig. Zur OH-Gruppe von '+one+' kommt formal ein H aus der Aminogruppe von '+two+'.']],
  ['Atome verfolgen','Welche Atome werden verknüpft?','Verfolge die markierten Atome bis ins Dipeptid.',['Carbonyl-C und N','Carbonyl-O und N'],0,['Genau. Die neue C–N-Bindung ist die Peptidbindung.','Das Carbonyl-O bleibt doppelt an C gebunden. Schau auf die beiden grün markierten Atome.']],
  ['Kontrolle','Wo liegt das N-Ende von '+seq+'?','Suche die freie Aminogruppe. Lies das Dipeptid von diesem Ende aus.',['Bei Glycin','Bei Alanin'],flip?1:0,['Glycin','Alanin'].map(name=>name===one?'Ja. '+one+' trägt die freie Aminogruppe, '+two+' die freie Carboxygruppe. Der Rahmen umfasst die Peptidgruppe –C(=O)–NH–.':'Das N in der Peptidgruppe ist Teil einer Amidbindung. Suche die freie Gruppe –NH₂.')]
 ]
};
let prevPhase=-1;
function phase(){return progress===0&&!mark?0:progress===1?2:1}
function feedback(id,msg,ok){
 $(id).textContent=msg;$(id).className='feedback'+(ok===undefined?'':ok?' ok':' err')
}
function pressed(el,yes){el.setAttribute('aria-pressed',String(yes))}
function question(){
 const step=phase(),q=tasks()[step];
 if(prevPhase!==step){
  prevPhase=step;answer=-1;
  $('phase').textContent=q[0];$('taskTitle').textContent=q[1];$('prompt').textContent=q[2];
  $('options').innerHTML=q[3].map((s,i)=>'<button data-answer="'+i+'">'+s+'</button>').join('');
 }
 const ok=answer===q[4];
 all('[data-answer]').forEach((el,i)=>{pressed(el,i===answer);el.classList.toggle('err',i===answer&&!ok)});
 feedback('answer',answer===-1?['Wähle eine Antwort oder blende die Markierungen ein.','Du kannst die Bewegung anhalten und mit dem Regler zurückgehen.','Vergleiche die Bindungen mit dem Anfangsbild.'][step]:q[5][answer],answer<0?undefined:ok);
 $('next').textContent=step===0?'Atome markieren →':step===1?(playing?'Endbild ansehen →':progress?'Weiter abspielen →':'Abspielen →'):reverse?'Kondensation ansehen →':'Hydrolyse ansehen →';
}
function render(){
 const small=matchMedia('(max-width:700px)').matches,[one,two,seq]=names(),t=reverse?1-progress:progress;
 $('chem').setAttribute('viewBox',small?'0 0 460 397':'0 0 1060 349');
 $('chem').innerHTML=formula(t,flip,small);
 const label=t===0?one+' + '+two:t===1?seq+' + H₂O':'Atome in Bewegung';
 $('species').textContent=label;
 $('chem').setAttribute('aria-label',label+'. '+(t===1?'Die Peptidbindung verbindet das Carbonyl-C des ersten Restes und das N des zweiten Restes.':t===0?'Die Aminogruppe steht jeweils links, die Carboxygruppe rechts.':'OH und H sind dem Wasser zugeordnet.'));
 $('scrub').value=progress*1000;$('scrub').setAttribute('aria-valuetext',label);
 $('play').textContent=playing?'Ⅱ Pause':progress===1?'▶ Erneut':progress?'▶ Weiter':'▶ Abspielen';
 $('from').textContent=reverse?'Dipeptid + H₂O':'Aminosäuren';
 $('to').textContent=reverse?'Aminosäuren':'Dipeptid + H₂O';
 $('mark').textContent=mark?'Markiert ✓':'Atome markieren';
 pressed($('mark'),mark);
 $('mark').disabled=progress>0;
 $('jump').disabled=progress===1;
 question()
}
function pause(){clearTimeout(timer);playing=false}
function seek(p){pause();progress=clamp(p);mark=progress>0;render()}
function play(){
 if(playing){pause();render();return}
 if(progress===1){progress=0;prevPhase=-1}
 mark=true;playing=true;
 const start=performance.now(),at=progress;
 function frame(){
  if(!playing)return;
  progress=clamp(at+(performance.now()-start)/6000);
  if(progress===1)pause();
  render();if(playing)timer=setTimeout(frame,reduced.matches?800:30)
 }
 frame()
}
function reset(){
 all('[data-dir]').forEach((b,i)=>pressed(b,i===+reverse));
 all('[data-seq]').forEach((b,i)=>pressed(b,i===+flip));
 prevPhase=-1;seek(0)
}
function focusStage(){
 const e=$('reaction').querySelector('.stage');
 if(e.getBoundingClientRect().top<0)e.scrollIntoView({block:'start'})
}
$('options').onclick=e=>{if(e.target.dataset.answer!=null){answer=+e.target.dataset.answer;question()}};
$('scrub').oninput=e=>seek(+e.target.value/1000);
$('play').onclick=play;$('jump').onclick=()=>seek(1);$('replay').onclick=reset;
$('mark').onclick=()=>{mark=!mark;render()};
$('next').onclick=()=>{
 if(phase()===0){mark=true;render()}
 else if(phase()===1){if(playing)seek(1);else play()}
 else{reverse=!reverse;reset()}
 focusStage()
};
$('reset').onclick=()=>{reset();focusStage()};
all('[data-dir]').forEach(b=>b.onclick=()=>{reverse=!!+b.dataset.dir;reset()});
all('[data-seq]').forEach(b=>b.onclick=()=>{flip=!!+b.dataset.seq;reset()});
$('pairs').innerHTML=['Gly–Ala','Ala–Gly'].map((seq,i)=>'<div class="stage"><div class="caption"><h2>'+seq+'</h2><span>N → C</span></div><svg viewBox="0 0 460 236" role="img" aria-label="'+seq+', Methylgruppe am '+(i?'ersten':'zweiten')+' Rest">'+formula(1,!!i,true,true)+'</svg><div class="legend"><span><i class="dot blue"></i>CH₃ am '+(i?'ersten':'zweiten')+' Rest</span></div></div>').join('');
// Orthografische Projektion einer idealisierten trans-Peptidgruppe.
const atoms=[[-154,134,'C'],[-77,0,'C'],[-154,-134,'O'],[77,0,'N'],[139,107,'H'],[154,-134,'C']];
const colors={C:'#90b0bc',N:'#74aaff',O:'#ff836c',H:'#f8f6df'};
function space(){
 const rad=angle*Math.PI/180,edge=Math.abs(Math.cos(rad)),roll=.235;
 const project=([x,y])=>{
  const u=x*Math.cos(roll)+y*Math.sin(roll),v=y*Math.cos(roll)-x*Math.sin(roll);
  return [305+u,195+v*Math.cos(rad),v*Math.sin(rad)]
 };
 const pos=atoms.map(project);
 let s=bg(610,390,'mesh')+'<defs>'+Object.entries(colors).map(([k,c])=>'<radialGradient id="ball'+k+'" cx="32%" cy="24%" r="80%"><stop stop-color="#fff"/><stop offset=".45" stop-color="'+c+'"/><stop offset="1" stop-color="'+c+'" stop-opacity=".48"/></radialGradient>').join('')+'</defs>';
 if(plane){
  const poly=[[-203,-149],[203,-149],[203,149],[-203,149]].map(p=>project(p).slice(0,2).join(',')).join(' ');
  s+='<polygon points="'+poly+'" fill="#71e8ca" fill-opacity=".12" stroke="#78dec3" stroke-width="1.8" stroke-dasharray="6 5"/>';
 }
 const items=[];
 for(const [a,b] of [[0,1],[1,2],[1,3],[3,4],[3,5]]){
  const [x,y,z]=pos[a],[u,v,w]=pos[b];
  const stroke=a===1&&b===3?mint:'#cedede';
  const l=Math.hypot(u-x,v-y)||1;
  let d='';
  for(const off of b===2?[-6,6]:[0]){
   const dx=off*(y-v)/l,dy=off*(u-x)/l;
   d+=line(x+dx,y+dy,u+dx,v+dy,'#103842',b===2?9:15)+line(x+dx,y+dy,u+dx,v+dy,stroke,b===2?6:11);
  }
  items.push([-500+(z+w)/2,d])
 }
 for(let i=0;i<atoms.length;i++){
  const [x,y,z]=pos[i],k=atoms[i][2],r=(k==='H'?15.5:19.5)*(1+.08*z/160);
  const ball='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#122f37" stroke="#152d33" stroke-width="2"/><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="url(#ball'+k+')"/>';
  items.push([z+.1,ball+txt(x,y,k,k==='H'?18:21,'#102b32',750)]);
 }
 s+=items.sort((a,b)=>a[0]-b[0]).map(a=>a[1]).join('');
 if(edge<.004){
  s+=txt(305,64,'Blick entlang der Ebene',21,ink,600);
  s+=txt(305,324,'Die Atomzentren liegen auf einer Linie.',18,sub,500)
 }
 $('space').innerHTML=s;$('angle').value=angle;$('deg').textContent=Math.round(angle)+'°';
 $('sheet').textContent=plane?'Ebene ausblenden':'Ebene einblenden';pressed($('sheet'),plane);
 $('spin').textContent=spinTimer===null?'▶ Drehen':'Ⅱ Pause';
 all('[data-angle]').forEach(b=>pressed(b,+b.dataset.angle===angle))
}
function stopSpin(){clearInterval(spinTimer);spinTimer=null}
function orient(n){stopSpin();angle=Math.max(0,Math.min(180,n));space()}
$('angle').oninput=e=>orient(+e.target.value);
all('[data-angle]').forEach(b=>b.onclick=()=>orient(+b.dataset.angle));
$('sheet').onclick=()=>{plane=!plane;space()};
$('spin').onclick=()=>{
 if(spinTimer!==null){stopSpin();space();return}
 let dir=angle>=180?-1:1;
 spinTimer=setInterval(()=>{angle+=dir*(reduced.matches?5:1);if(angle>=180||angle<=0){angle=clamp(angle/180)*180;dir*=-1}space()},reduced.matches?300:40);
 space()
};
let drag=null;
$('space').onpointerdown=e=>{
 if(e.button!==0)return;
 stopSpin();drag=[e.pointerId,e.clientY,e.clientX,angle];$('space').setPointerCapture(e.pointerId);space()
};
$('space').onpointermove=e=>{if(drag&&drag[0]===e.pointerId)orient(Math.round(drag[3]+(drag[1]-e.clientY+e.clientX-drag[2])*.5))};
$('space').onpointerup=$('space').onlostpointercapture=$('space').onpointercancel=()=>drag=null;
function quiz(group,out,msg,correct){
 const buttons=[...$(group).children];
 buttons.forEach((b,i)=>b.onclick=()=>{
  buttons.forEach((el,k)=>{pressed(el,k===i);el.classList.toggle('err',i===k&&k!==correct)});
  feedback(out,msg[i],i===correct)
 })
}
quiz('seqChoices','seqAnswer',['Richtig. In Ala–Gly trägt der erste Rest die Methylgruppe. Die Reihenfolge bestimmt, welche Gruppen verknüpft sind.','Dann liest du Gly–Ala. Beginne beim freien H₂N links.','Die Zusammensetzung ist gleich. Die Methylgruppe gehört aber zu unterschiedlichen Positionen in der Sequenz.'],0);
quiz('spaceChoices','spaceAnswer',['Das Modell dreht sich als Ganzes. Beim Verdrehen der C–N-Bindung würde sich die Überlappung der p-Orbitale verringern.','Richtig. Das freie Elektronenpaar des Amid-N ist delokalisiert. Die C–N-Bindung hat partiellen Doppelbindungscharakter. Eine Verdrehung kostet Energie.'],1);
function view(n,scroll=false){
 pause();stopSpin();mode=n;
 ['reaction','compare','planePanel'].forEach((id,i)=>$(id).hidden=i!==n);
 all('[data-view]').forEach((el,i)=>pressed(el,n===i));
 if(n===0)render();else if(n===2)space();
 if(scroll)root.querySelector('.intro').scrollIntoView()
}
all('[data-view]').forEach(b=>b.onclick=()=>view(+b.dataset.view));
$('back').onclick=$('back2').onclick=()=>view(0,true);
$('toSpace').onclick=()=>view(2,true);$('toCompare').onclick=()=>view(1,true);

const resize=()=>{if(mode===0)render()};
const suspend=()=>{pause();stopSpin();view(mode)};
const visibility=()=>{if(document.hidden)suspend()};
window.addEventListener('resize',resize);
document.addEventListener('visibilitychange',visibility);
window.addEventListener('pagehide',suspend);
this.cleanup=()=>{
 pause();stopSpin();
 window.removeEventListener('resize',resize);
 document.removeEventListener('visibilitychange',visibility);
 window.removeEventListener('pagehide',suspend);
};
reset();view(0);
}
disconnectedCallback(){this.cleanup?.()}
});
