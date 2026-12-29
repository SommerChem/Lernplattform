// G02 · Stoffbilanz des Estergleichgewichts im vorhandenen Musterbeispiel.
(()=>{
'use strict';
function mount(host,root){
root.innerHTML=`<style>
*{box-sizing:border-box}
:host{display:block;min-width:0;margin:0;scroll-margin-top:12px}
.experiment{--ink:var(--kurs-text);--dim:var(--kurs-sekund);--paper:var(--kurs-seite);--bg:var(--kurs-karte);--accent:var(--kurs-akzent);--soft:var(--kurs-hell);--line:var(--kurs-linie);--warn:var(--error,var(--kurs-text));--tone:var(--kurs-akzent);--hint:var(--kurs-seite);color:var(--ink);background:var(--paper);font:16px/1.45 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-variant-numeric:tabular-nums}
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
.lead{max-width:89ch;color:var(--dim);font-size:17px;margin-bottom:21px}.lead b{color:var(--ink)}
.grid{display:grid;grid-template-columns:1.45fr 1fr;gap:18px;align-items:start;margin-bottom:16px}
.grid>*,.right>*{min-width:0}
.model{--first:21%;--yellow:#ffcf80;--mint:#91ecd4;--grid:#bce5ef29;background:#10343c;color:#f4fafb;border-radius:17px;overflow:hidden;scroll-margin:10px;font-variant-numeric:tabular-nums}
.top{background:#11373c;color:var(--yellow);padding:14px 20px;gap:6px;flex-wrap:wrap}
#phase{font-size:14px;color:#c5e1e3}#phase.end{color:var(--mint);font-weight:700}
.plot{background:radial-gradient(ellipse at 45% 45%,#1d4e5a,transparent 76%),#10343c}
.labels,#bars{display:grid;grid-template-columns:var(--first) repeat(4,minmax(0,1fr));text-align:center}
.labels{align-items:center;font-size:clamp(16px,1.52vw,20px);padding:16px 0 18px;font-weight:650}
.labels>div{position:relative}.labels .axis{font-weight:500;line-height:1.18;font-size:14px;color:#c2dfe5}
.labels .op{position:absolute;left:0;top:50%;transform:translate(-50%,-50%);color:#92b7c0;font-size:1.15em}
.labels .eq .op{color:var(--yellow);font-size:1.36em;font-weight:500}
#bars{height:clamp(166px,16vw,205px);margin-bottom:16px}
.ruler{display:flex;flex-direction:column;justify-content:space-between;color:#c2dfe5;font-size:14px;line-height:0}
#bars .track{display:block;position:relative;height:100%;background:linear-gradient(to bottom,var(--grid) 1px,transparent 1px) left top/100% 25%;border-bottom:1px solid #91bfc759}
.column{position:absolute;bottom:0;left:27%;width:46%;height:100%;border-radius:6px 6px 0 0;background:linear-gradient(180deg,#9ef0df,#42b3a5)}
.product .column{height:0;background:linear-gradient(180deg,#ffda96,#df9644)}
.mark{height:0;position:absolute;top:40%;left:5%;right:5%;border-top:2px dashed var(--yellow);text-align:center}
.mark span{display:inline-block;font-size:14px;font-weight:700;color:var(--yellow);position:relative;transform:translateY(calc(-100% - 5px));padding:0 4px;background:#193f46;border-radius:5px}
table{width:100%;border-collapse:collapse;table-layout:fixed;background:#10323a;font-size:17px}
col.first{width:var(--first)}th,td{text-align:center;padding:9px 0;border-top:1px solid #ffffff21}
th{font-size:15px;font-weight:600;color:#c4e0e4}
tbody th{text-align:left;padding-left:17px}
thead th{background:#092b31;color:#f3fbfb}
#change td{color:var(--mint)}#change td:nth-child(n+4){color:var(--yellow)}
#now{font-weight:700;background:#214953}#now th{color:#fff}
#now.end{background:#185950}
#now.end td:nth-child(4){color:#ffe0a2;text-decoration:underline;text-underline-offset:5px}
#now td.missing{color:var(--mint);background:#326a68}
.controls{padding:15px 20px;background:#0a2a30}
.row{justify-content:space-between;font-size:15px}.row output{font-weight:700;color:var(--yellow)}
.transport{gap:13px;margin:9px 0}
.transport input{min-width:0;flex:1;accent-color:var(--yellow);cursor:pointer;height:28px;margin:0}
.transport button{background:transparent;color:inherit;font-size:14px;padding:8px 11px;min-height:39px;border-color:#62999d}
.transport button:hover:enabled{color:white;background:#23555c;border-color:#9bd2cd}
#play{background:var(--mint);color:#102f34;border-color:transparent;min-width:116px}#play:hover{background:#c9fff4}
.controls p{color:#b4d2d7;font-size:13px}
.right{display:grid;gap:14px}
.card,.given,details{border-radius:16px;background:var(--bg);border:1px solid var(--line);padding:19px 21px}
.given{background:var(--soft);padding:15px 21px}
.measured{font-size:21px;font-weight:650;display:flex;align-items:center;gap:10px;margin-top:3px}
.dash{border-top:3px dashed var(--tone);width:29px}
nav{display:flex;gap:4px;padding-bottom:15px;border-bottom:1px solid var(--line)}
nav button{flex:1;padding:6px;min-height:35px;font-size:14px;background:transparent;gap:6px;border-color:transparent}
nav b{border-radius:50%;width:22px;height:22px;display:grid;place-items:center;flex:none;border:1px solid var(--line);font-size:12px}
nav [aria-current=step]{background:var(--soft);color:var(--accent);border-color:var(--accent)}nav [aria-current=step] b{color:var(--bg);background:var(--accent);border-color:transparent}
.card h2{margin-top:16px}#prompt{color:var(--dim)}
#options{display:grid;gap:8px;margin-top:15px}
#options button{justify-content:start;padding:10px 12px;text-align:left;gap:10px;font-weight:550;font-size:15px}
#options button:before{content:'';border:1.5px solid var(--dim);width:13px;height:13px;border-radius:50%;flex:none}
#options button[aria-pressed=true]:before{background:currentColor;box-shadow:inset 0 0 0 3px var(--bg)}
#options button.bad{border-color:var(--warn);background:var(--hint);color:var(--warn)}
#message,#away{font-size:15px;padding:12px 14px;background:var(--soft);border-radius:10px;margin-top:14px}
#message.bad{background:var(--hint);color:var(--warn)}#message:empty{display:none}
#restore{display:block;margin:10px 0 0;color:var(--accent)}
.foot{margin-top:17px;border-top:1px solid var(--line);padding-top:12px;flex-wrap:wrap;gap:6px}.foot .primary{margin-left:auto}
#fraction{display:flex;align-items:center;gap:12px;justify-content:center;margin-top:15px;background:var(--soft);border-radius:10px;padding:13px 10px;font-size:17px}
.frac{display:grid;text-align:center;gap:4px}.frac span:first-child{border-bottom:1px solid currentColor;padding-bottom:4px}
.entry{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin-top:16px;font-weight:600}
.entry input{flex:1;width:90px;min-width:62px;background:var(--paper);color:var(--ink);border:1px solid var(--line);border-radius:8px;padding:8px;text-align:center;font-size:17px}.entry button{color:var(--accent)}
details{padding-block:0;margin:11px 0;color:var(--dim);font-size:15px}
summary{font-weight:650;cursor:pointer;color:var(--ink);padding:14px 0}
details p{max-width:95ch;margin:0 0 16px}

@media(max-width:1090px){.grid{grid-template-columns:1.4fr 1fr;gap:13px}.card{padding:15px}.controls{padding:13px}tbody th{padding-left:9px;font-size:14px}.labels{font-size:15px}nav button{font-size:13px;gap:4px;padding:5px}table{font-size:16px}}
@media(max-width:940px){.grid{grid-template-columns:1fr}.right{gap:10px}.labels{font-size:17px}.lead{font-size:16px;margin-bottom:14px}.intro{margin:15px 0 10px}}
@media(max-width:580px){

.intro{gap:4px}.lead{font-size:14px}.over{font-size:11px;letter-spacing:1.1px}.title{font-size:29px}.intro button{font-size:14px;padding-block:4px;min-height:31px}
.top{padding:11px 13px;font-size:14px}#phase{font-size:13px}
.labels{font-size:clamp(11px,3vw,16px);padding:13px 0 15px}
.labels .axis,.ruler,.mark span{font-size:12px}
#bars{height:132px;margin-bottom:12px}
table{font-size:clamp(13px,3.8vw,16px)}th,tbody th{font-size:clamp(11px,3.2vw,14px);padding:8px 0}tbody th{padding-left:6px;overflow-wrap:anywhere;hyphens:auto}
.controls{padding:11px}.row{font-size:14px}.transport{gap:7px}.transport button{padding:6px;min-height:36px;font-size:13px}#play{min-width:95px}.controls p{font-size:12px}
.given,.card,details{padding-inline:14px}.given{padding-block:11px}.measured{font-size:18px}.foot button{font-size:14px}
.entry button{padding-inline:8px}.entry{gap:6px;font-size:15px}.card h2{font-size:25px}#fraction{font-size:16px}
}
@media(max-width:400px){.labels{font-size:2.86vw}.labels .eq .op{font-size:1.18em}nav button{font-size:12px;flex-direction:column}.model{--first:22%}.entry button{flex-basis:100%}}

.labels .eq .op{left:-3%}
.labels .plus:last-child .op{left:3%}
@media(max-width:580px){
.labels{display:flex;justify-content:center;gap:2.1vw;padding:13px 3px 22px;font-size:clamp(13px,3.8vw,18px)}
.labels .axis{display:none}
.labels>div{display:flex;align-items:center;gap:2.1vw}
.labels .op{position:static;transform:none;font-size:1em}
.labels .eq .op{font-size:1.25em}
.ruler span:first-child:before{content:'mol/L';display:block;font-size:10px;position:relative;bottom:15px}
#rowname{hyphens:manual}
.transport{display:grid;grid-template-columns:1fr 1fr;gap:5px 9px;margin:6px 0}
.transport input{grid-row:1;grid-column:1/3;width:100%}
}
@media(min-width:941px) and (max-width:1010px){.labels{font-size:14px}}

.experiment{background:transparent;container-type:inline-size}
@container(max-width:890px){.grid{grid-template-columns:1fr}}
@media print{:host{display:none!important}}
</style>
<div class="experiment">
<div class="intro"><div><div class="over">Interaktive Konzentrationstabelle</div><h2 class="title">Ein Messwert, vier Konzentrationen</h2></div><button id="restart" class="ghost">↺ Neu starten</button></div>
<p class="lead">Je <b>0,40 mol</b> Methansäure und Methanol reagieren bei konstantem Volumen von <b>0,50 L</b>. Zu Beginn sind weder Ester noch Wasser im Gemisch.</p>
<div class="grid">
<section class="model" aria-label="Animierte Konzentrationstabelle">
<div class="top"><b>Estergleichgewicht</b><span id="phase">Start</span></div>
<div class="plot">
<div class="labels" aria-label="Methansäure plus Methanol im Gleichgewicht mit Methansäuremethylester und Wasser"><div class="axis">c in<br>mol/L</div><div>HCOOH</div><div class="plus"><span class="op">+</span>CH₃OH</div><div class="eq"><span class="op">⇌</span>HCOOCH₃</div><div class="plus"><span class="op">+</span>H₂O</div></div>
<div id="bars" aria-hidden="true">
<div class="ruler"><span>0,80</span><span>0,60</span><span>0,40</span><span>0,20</span><span>0,00</span></div>
<div class="track"><div class="column"></div></div>
<div class="track"><div class="column"></div></div>
<div class="track product"><div class="column"></div><div class="mark"><span>0,48</span></div></div>
<div class="track product"><div class="column"></div></div>
</div>
</div>
<table aria-label="Konzentrationen in Mol pro Liter"><colgroup><col class="first"><col><col><col><col></colgroup>
<thead><tr><th scope="col">mol/L</th><th scope="col">Säure</th><th scope="col">Alkohol</th><th scope="col">Ester</th><th scope="col">Wasser</th></tr></thead>
<tbody><tr><th scope="row">Start</th><td>0,80</td><td>0,80</td><td>0,00</td><td>0,00</td></tr>
<tr id="change"><th scope="row">Änderung</th><td></td><td></td><td></td><td></td></tr>
<tr id="now"><th scope="row" id="rowname">Aktuell</th><td></td><td></td><td></td><td></td></tr></tbody></table>
<div class="controls">
<div class="row"><label for="slider">Zunahme von c(Ester)</label><output id="value" for="slider"></output></div>
<div class="transport"><button id="play">▶ Abspielen</button><input id="slider" type="range" min="0" max="48" step="1" value="0" aria-label="Zunahme der Esterkonzentration in mol pro Liter"><button id="end">Zum Messwert</button></div>
<p>Die Animation zeigt die Stoffbilanz. Die Abspieldauer ist frei gewählt.</p>
</div>
</section>
<div class="right">
<div class="given"><div class="over">Messwert im Gleichgewicht</div><div class="measured"><span class="dash"></span>c(Ester) = 0,48 mol/L</div></div>
<section class="card">
<nav aria-label="Aufgabenschritte"><button data-step="0"><b>1</b>Vorhersage</button><button data-step="1"><b>2</b>Bilanz</button><button data-step="2"><b>3</b>MWG</button></nav>
<h2 id="title"></h2>
<p id="prompt"></p>
<div id="options" role="group" aria-labelledby="title"></div>
<div id="fraction" hidden><span>K<sub>c</sub> = </span><span class="frac"><span>c(Ester) · c(Wasser)</span><span>c(Säure) · c(Alkohol)</span></span></div>
<form id="answer" hidden><div class="entry"><label id="fieldlabel" for="number"></label><input id="number" inputmode="decimal" type="text" autocomplete="off" placeholder="?" maxlength="14"><span id="unit">mol/L</span><button type="submit">Prüfen</button></div></form>
<div id="away" hidden>Die letzte Zeile zeigt gerade einen Zwischenstand. <button id="restore">Gleichgewicht anzeigen</button></div>
<div id="message" aria-live="polite"></div>
<div class="foot"><button id="hint" class="ghost">Hinweis</button><button id="next" class="primary">Bilanz abspielen →</button></div>
</section>
</div>
</div>
<details><summary>Wie komme ich von der Stoffmenge zur Konzentration?</summary><p>Für Säure und Alkohol gilt zu Beginn jeweils <b>c₀ = n₀ / V = 0,40 mol / 0,50 L = 0,80 mol/L</b>. Das Volumen bleibt in diesem Modell konstant. Deshalb lassen sich die Stoffmengenverhältnisse aus der Reaktionsgleichung direkt auf die Konzentrationsänderungen übertragen.</p></details>
<details><summary>Warum geht auch Wasser ins Massenwirkungsgesetz ein?</summary><p>Alle vier Stoffe bilden hier eine homogene Mischung. Die Konzentration des Wassers ändert sich bei der Reaktion. Daher steht c(Wasser) im Zähler neben c(Ester). Für K<sub>c</sub> setzt du die Konzentrationen im Gleichgewicht ein.</p></details>
</div>`;

const $=id=>root.getElementById(id);
const all=s=>Array.from(root.querySelectorAll(s));
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const fmt=i=>(i/100).toFixed(2).replace('.',',');
const tasks=[
 {title:'Was ändert sich mit dem Ester?',prompt:'Aus Methansäure und Methanol entstehen Ester und Wasser. Was erwartest du, wenn die Esterkonzentration steigt?',
 options:['Säure und Alkohol nehmen ab. Wasser nimmt zu.','Säure und Alkohol nehmen ab. Wasser bleibt gleich.','Säure nimmt ab. Alkohol und Wasser nehmen zu.'],
 replies:['Genau. Für jedes Mol Ester werden je ein Mol Säure und Alkohol verbraucht. Gleichzeitig entsteht ein Mol Wasser.','Wasser steht auf der Produktseite neben dem Ester. Zu Beginn ist noch kein Wasser im Gemisch.','Methanol steht links vom Reaktionspfeil. Bei der Esterbildung wird es verbraucht.'],
 hint:'Lies die Gleichung von links nach rechts. Welche Stoffe werden verbraucht, welche entstehen?',
 solution:'Die beiden Edukte nehmen ab, die beiden Produkte nehmen zu. Alle vier Koeffizienten sind 1.'},
 {title:'Wie viel Säure bleibt übrig?',prompt:'Im Gleichgewicht liegt die Esterkonzentration bei 0,48 mol/L. Ergänze den fehlenden Wert für die Säure in der letzten Zeile.',
 hint:'Die Säure startet bei 0,80 mol/L. Addiere die Änderung mit ihrem Vorzeichen zum Startwert.',
 solution:'0,80 mol/L − 0,48 mol/L = 0,32 mol/L. Auch vom Alkohol bleiben 0,32 mol/L übrig, weil beide mit derselben Konzentration starten und gleich viel verbraucht wird.'},
 {title:'Wie groß ist die Gleichgewichtskonstante?',prompt:'Setze die vier Werte aus der Gleichgewichtszeile ein. Die Produkte stehen im Zähler, die Edukte im Nenner.',
 hint:'Multipliziere oben die beiden Produktkonzentrationen und unten die beiden Eduktkonzentrationen. Teile erst dann die Ergebnisse.',
 solution:'(0,48 · 0,48) / (0,32 · 0,32) = 2,25. Die Einheiten kürzen sich hier heraus. Der Wert gilt für diese Reaktion bei der betrachteten Temperatur.'}
];
let step=0,x=0,frame=0,choice=-1,help=0,answers;
const blank=()=>({input:'',done:false,feedback:'',bad:false});
const bars=all('.column'),changes=all('#change td'),current=all('#now td');
function halt(){
 clearTimeout(frame);frame=0;
 $('play').textContent=x===48?'↻ Abspielen':x===0?'▶ Abspielen':'▶ Weiter';
}
function paint(n){
 x=Math.max(0,Math.min(48,Math.round(n)));
 const end=x===48,masked=step===1&&end&&!answers[1].done;
 $('slider').value=x;$('slider').setAttribute('aria-valuetext',fmt(x)+' mol/L');
 $('value').textContent=fmt(x)+' mol/L';
 $('phase').textContent=end?'Gleichgewicht':x?'Zwischenstand':'Start';
 $('phase').classList.toggle('end',end);
 $('rowname').textContent=end?'Gleich\u00adgewicht':'Aktuell';
 $('now').classList.toggle('end',end);
 const values=[80-x,80-x,x,x];
 values.forEach((v,i)=>{
  bars[i].style.height=(v/80*100)+'%';
  changes[i].textContent=(x?(i<2?'−':'+'):'')+fmt(x);
  current[i].textContent=i===0&&masked?'?':fmt(v);
  current[i].classList.toggle('missing',i===0&&masked);
 });
 $('end').disabled=end;
 $('away').hidden=step===0||end;
 $('away').firstChild.textContent=frame?'Verfolge, wie sich die vier Werte gemeinsam ändern. ':x?'Die letzte Zeile zeigt einen Zwischenstand. ':'Die letzte Zeile zeigt die Startwerte. ';
 $('answer').hidden=step===0||!end;
 $('fraction').hidden=step!==2||!end;
 $('message').hidden=step!==0&&!end;
 $('hint').hidden=step!==0&&!end;
 $('next').disabled=step!==0&&(!end||!answers[step].done);
 if(!frame)halt()
}
function animate(){
 halt();if(x===48)paint(0);
 if(reduced.matches){paint(48);return}
 const start=performance.now(),from=x;
 $('play').textContent='Ⅱ Pause';
 function tick(){
  const target=from+Math.floor((performance.now()-start)/85);
  if(target>=48){halt();paint(48);return}
  paint(target);frame=setTimeout(tick,32)
 }
 frame=setTimeout(tick,32);paint(from);
}
function feedback(){
 const a=answers[step],task=tasks[step];
 $('message').textContent=help===1?task.hint:a.feedback;
 $('message').classList.toggle('bad',a.bad&&help!==1);
 $('hint').textContent=help===1&&!a.done?'Lösung zeigen':help===1?'Hinweis ausblenden':'Hinweis';
 $('next').textContent=['Bilanz abspielen →','Weiter zum MWG →','Noch einmal ↺'][step];
 $('next').disabled=step!==0&&(x!==48||!a.done);
}
function showTask(){
 const task=tasks[step],a=answers[step];
 all('[data-step]').forEach((el,i)=>{if(i===step)el.setAttribute('aria-current','step');else el.removeAttribute('aria-current')});
 $('title').textContent=task.title;
 if(step===2)$('title').innerHTML='Wie groß ist K<sub>c</sub>?';
 $('prompt').textContent=task.prompt;
 $('options').hidden=step!==0;
 $('options').replaceChildren();
 if(!step)task.options.forEach((v,i)=>{
  const b=document.createElement('button');b.textContent=v;b.dataset.choice=i;
  b.setAttribute('aria-pressed',String(choice===i));
  b.classList.toggle('bad',choice===i&&i!==0);
  $('options').append(b)
 });
 $('fieldlabel').innerHTML=step===1?'c(Säure) =':'K<sub>c</sub> =';
 $('unit').hidden=step!==1;
 $('number').value=a.input;
 paint(x);feedback()
}
function toStep(n,play=false){
 halt();step=n;help=0;x=n&&!play?48:0;showTask();
 if(play){
  const area=root.querySelector('.model');
  if(area.getBoundingClientRect().top<0)area.scrollIntoView({block:'start'});
  animate()
 }
}
function reset(scroll=true){
 answers=tasks.map(blank);choice=-1;toStep(0);
 if(scroll)host.scrollIntoView()
}
$('options').onclick=e=>{
 const b=e.target.closest('button');if(!b)return;
 choice=Number(b.dataset.choice);help=0;
 const a=answers[0];a.done=choice===0;a.bad=!a.done;a.feedback=tasks[0].replies[choice];
 showTask();$('options').children[choice].focus({preventScroll:true})
};
$('number').oninput=()=>{
 const a=answers[step];a.input=$('number').value;a.done=false;a.bad=false;a.feedback='';help=0;paint(x);feedback()
};
$('answer').onsubmit=e=>{
 e.preventDefault();if(!step||x!==48)return;
 const a=answers[step],raw=$('number').value.trim().replace(',','.'),v=Number(raw);
 help=0;a.done=false;a.input=$('number').value;
 if(!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw)||!Number.isFinite(v))a.feedback='Gib einen Zahlenwert ohne Einheit ein. Komma oder Punkt sind möglich.';
 else if(Math.abs(v-(step===1 ? .32 : 2.25))<1e-8){a.done=true;a.feedback='Richtig. '+tasks[step].solution}
 else if(step===1)a.feedback=v===.48?'0,48 mol/L ist die verbrauchte Konzentration. Gesucht ist der Rest.':v>=.8?'Die Säure wird verbraucht. Ihr Wert muss kleiner werden als der Startwert.':'Rechne mit der Säurespalte. Wie viel bleibt von 0,80 mol/L nach der Abnahme übrig?';
 else a.feedback=Math.abs(v-1.5)<.001?'Du hast nur ein Konzentrationspaar berücksichtigt. Im Zähler und im Nenner stehen jeweils zwei Faktoren.':Math.abs(v-4/9)<.01?'Prüfe die Richtung des Bruchs. Die Produkte gehören nach oben.':'Verwende die Konzentrationen im Gleichgewicht und klammere den gesamten Nenner ein.';
 a.bad=!a.done;paint(x);feedback()
};
$('hint').onclick=()=>{
 const a=answers[step];
 if(help===0)help=1;
 else if(a.done)help=0;
 else{
  help=0;a.done=true;a.bad=false;a.feedback='Lösung · '+tasks[step].solution;
  if(step)a.input=step===1?'0,32':'2,25';else choice=0;
  showTask()
 }
 feedback()
};
$('next').onclick=()=>step===2?reset():toStep(step+1,step===0);
$('slider').oninput=e=>{halt();paint(+e.target.value);feedback()};
$('play').onclick=()=>{if(frame){halt();paint(x);feedback()}else animate()};
$('end').onclick=$('restore').onclick=()=>{halt();paint(48);feedback()};
all('[data-step]').forEach(el=>el.onclick=()=>toStep(+el.dataset.step));
$('restart').onclick=()=>reset();

function pause(){if(frame){halt();paint(x);feedback()}}
function visibility(){if(document.hidden)pause()}
const example=host.nextElementSibling;
let previous=false;
function printView(){pause();previous=example.open;example.open=true}
function restore(){example.open=previous}
document.addEventListener('visibilitychange',visibility);
window.addEventListener('pagehide',pause);
window.addEventListener('beforeprint',printView);
window.addEventListener('afterprint',restore);
reset(false);
return ()=>{
 halt();
 document.removeEventListener('visibilitychange',visibility);
 window.removeEventListener('pagehide',pause);
 window.removeEventListener('beforeprint',printView);
 window.removeEventListener('afterprint',restore);
};
}
customElements.define('sc-konzentration',class extends HTMLElement{
 connectedCallback(){this.dispose=mount(this,this.shadowRoot||this.attachShadow({mode:'open'}))}
 disconnectedCallback(){this.dispose?.();this.dispose=null}
});
})();
