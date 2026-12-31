window.SommerCheck=(()=>{
'use strict';
const R=SommerRunde, sets=new Map();
const paths={moon:'M20 14A9 9 0 0 1 10 3a9 9 0 1 0 10 11Z',sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',bolt:'M14 2 4 14h7l-1 8 10-12h-7Z',ok:'m4 12 5 5L20 6',next:'M4 12h16m-7-7 7 7-7 7',no:'M5 5l14 14M5 19 19 5',tip:'M9 18h6M10 21h4M9 15c0-3-4-3-4-7a7 6.5 0 1 1 14 0c0 4-4 4-4 7Z',retry:'M3 5v6h6M3 11a9 9 0 1 1 2 7',phone:'M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2M11 18h2',note:'M5 3h14v18H5zM9 8h6M9 12h6M9 16h3'};
function icon(name,n=19){return '<svg aria-hidden="true" width="'+n+'" height="'+n+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[name]+'"/></svg>'}
function note(title,quote){if(quote.startsWith('„'))return '<aside class="sample paper"><div class="material"><div class="kicker">'+icon('note',16)+'Aus dem Heft</div><h3>'+title+'</h3><blockquote>'+quote+'</blockquote></div></aside>';return '<aside class="sample paper"><div class="material"><div class="kicker">'+icon('note',16)+'Aus dem Heft</div><h3>'+title+'</h3><blockquote>„'+quote+'“</blockquote></div></aside>'}

function add(daten){
 for(const [id,liste] of Object.entries(daten)){
  if(sets.has(id))throw Error('Doppelter Schnellcheck '+id);
  const qs={};
  liste.forEach((q,i)=>{
   const ids=R.buchstaben(q.ans.length);
   const ans=Object.fromEntries(q.ans.map((a,j)=>[ids[j],a]));
   const richtig=ids.filter(k=>ans[k][1]);
   let mat=q.mat||'';
   const error=q.error||mat[2]==='note';
   if(Array.isArray(mat))mat=error?note(...mat):'<aside class="sample"><div class="material"><div class="kicker">Material</div><h3>'+mat[0]+'</h3><div class="given">'+mat[1]+'</div></div></aside>';
   qs[R.frage(id,i)]={...q,error,ids,ans,richtig,mat};
  });
  sets.set(id,qs);
 }
}
function mount(host,id,ueben,lesen){
 if(host.shadowRoot)return;
 const root=host.attachShadow({mode:'open'}),$=selector=>root.querySelector(selector);
 const qs=sets.get(id);
 if(!qs){root.textContent='Schnellcheck nicht geladen. Lade das Kapitel erneut.';return}
 const key='chemie-lk-2028:'+R.base+'schnellcheck:v1:'+id;
 root.innerHTML=`<style>:host{--ink:#163638;--sub:#486564;--line:#ccdad3;--bg:#f5f5ee;--card:#fffefa;--green:#09675b;--green2:#07554c;--mint:#e4f2e9;--bad:#993b26;--peach:#fff1e9;--gold:#805216;--amber:#faf0d7;--nav:#15393c;--dots:#bfd8ce;--wash:#edf5ef;--btn:#09675b;--on:#fff;--shade:0 6px 24px #19383708;color-scheme:light}
:host([data-nacht]){--ink:#edf5ee;--sub:#bed2cb;--line:#405d5a;--bg:#102428;--card:#193337;--green:#9be2c8;--green2:#c1f3dc;--mint:#214942;--bad:#ffbdab;--peach:#4b302d;--gold:#f2cb88;--amber:#463c2b;--nav:#0d2125;--dots:#365956;--wash:#203f40;--btn:#9be2c8;--on:#102428;color-scheme:dark}
*{box-sizing:border-box}
:host{margin:0;color:var(--ink);display:block;font:16px/1.48 "Avenir Next","Segoe UI","Helvetica Neue",Arial,sans-serif}
button,textarea,input{font:inherit;color:inherit}button,summary,label{cursor:pointer;touch-action:manipulation}
button{border:0;background:transparent;padding:0;display:inline-flex;align-items:center;justify-content:center;gap:8px;font-weight:650;min-height:44px;border-radius:9px}
button:disabled{cursor:default}
:focus-visible,summary:focus-visible{outline:3px solid #ca923d;outline-offset:3px}
h1,h2,h3,p,figure,dl,dd{margin:0}
svg{display:block;flex-shrink:0}
.wrap{width:min(1020px,calc(100% - 56px));margin:auto}
header{background:var(--nav);border-bottom:3px solid #c6a36a;color:white}
.row,.brand,header .wrap,.tools,.top,.actions,nav,.legend,.foot{display:flex;align-items:center}
header .wrap,.actions,.top,.foot{justify-content:space-between;gap:10px}
header .wrap{min-height:67px}
.brand{font-size:21px;font-weight:700;letter-spacing:-.7px;gap:10px}.brand>svg{width:37px}.brand i{font-style:normal;color:#efbc70}
.course{font-size:14px;color:#d4e4df;margin:0 auto 0 15px;border-left:1px solid #ffffff47;padding-left:23px}
.tools{gap:5px}.tools button{width:44px;color:#eff8f5}
.tools button:hover{background:#ffffff18}
.eyebrow,.kicker{color:var(--green);font-size:12px;letter-spacing:1.55px;font-weight:750;text-transform:uppercase}
.eyebrow{margin-top:26px}
h1{font:bold clamp(32px,4.2vw,48px)/1.12 Georgia,serif;letter-spacing:-.038em;margin:6px 0 18px}
nav{border-bottom:1px solid var(--line);gap:10px;margin-bottom:22px}
nav button{color:var(--sub);padding:0 17px;border-radius:8px 8px 0 0;font-size:15px}
nav [aria-current],nav button:hover{color:var(--green);background:var(--mint)}
nav [aria-current]{box-shadow:inset 0 -3px var(--green)}
.sheet{border:1px solid var(--line);border-radius:19px;background:var(--card);box-shadow:var(--shade);padding:26px 30px}
.top{font-size:14px;color:var(--sub);font-variant-numeric:tabular-nums}
.top b{color:var(--green);font-size:16px}.row{gap:8px}
.track{display:flex;gap:6px;margin:12px 0 25px}.track span{height:6px;border-radius:3px;background:var(--line);flex:1}
.track .now{background:var(--green)}.track .good{background:#53a981}.track .oops{background:#d79644}
.grid{display:grid;grid-template-columns:1.68fr 1fr;grid-template-areas:'question sample' 'choices sample' 'feedback feedback' 'act act';column-gap:34px;align-items:start}
.question{grid-area:question}.kicker{display:flex;gap:8px;align-items:center;letter-spacing:1px}
h2{font-size:clamp(22px,2.4vw,27px);line-height:1.24;letter-spacing:-.025em;font-weight:680;outline:none}
.question h2{margin:9px 0 17px}
.choices{grid-area:choices;display:grid;gap:10px}
.option{position:relative;display:flex;align-items:center;gap:13px;border:1.5px solid var(--line);border-radius:12px;padding:12px 15px;min-height:57px;font-weight:500;line-height:1.36;overflow-wrap:anywhere}
.option input{margin:0;width:21px;height:21px;appearance:none;border:1.7px solid var(--sub);border-radius:50%;flex:none;cursor:pointer;display:grid;place-content:center}
.option input[type=checkbox]{border-radius:5px}
.option input:checked{border-color:var(--btn);background:var(--btn)}
.option input:checked:after{content:'';width:9px;height:9px;border-radius:50%;background:var(--on)}
.option input[type=checkbox]:checked:after{width:10px;height:5px;border:solid var(--on);border-width:0 0 2px 2px;transform:translateY(-1px) rotate(-45deg);background:none;border-radius:0}
.option:has(:checked),.option.good{border-color:var(--green);box-shadow:inset 0 0 0 .5px var(--green);background:var(--mint)}
@media(hover:hover){.option:hover:not(.locked){border-color:var(--green)}.primary:enabled:hover{filter:brightness(.93)}.plain:hover{background:var(--mint)}}
.option.locked{cursor:default}.option.oops{border-color:var(--bad);color:var(--bad);background:var(--peach);box-shadow:none}.option.good{color:var(--green2)}
.option .flag{flex-shrink:0;display:flex;gap:4px;align-items:center;margin-left:auto;font-size:12px;font-weight:650}.flag span{white-space:nowrap}
.sample{grid-area:sample;align-self:stretch;border-radius:14px;overflow:hidden;background:var(--wash);border:1px solid var(--line);display:flex;flex-direction:column;justify-content:center}
.plot{flex:1;display:grid;place-items:center;background-image:radial-gradient(var(--dots) .85px, transparent 1px);background-size:13px 13px;min-height:176px;padding:8px}
.plot svg{width:100%;max-width:290px}
.datum{padding:16px 21px;border-top:1px solid var(--line)}
.datum strong{font-size:18px;line-height:1.3;display:block;margin-bottom:3px}.datum p{color:var(--sub);font-size:14px}
.material{padding:22px}.material h3{font-size:19px;margin:6px 0 14px;line-height:1.3}
.line{display:flex;justify-content:space-between;gap:7px;flex-wrap:wrap;border-top:1px solid var(--line);padding:10px 0;font-variant-numeric:tabular-nums}
.material p{font-size:14px;color:var(--sub);margin-top:8px}.paper{background:var(--amber)}
.paper .kicker{color:var(--gold)}.paper blockquote{margin:13px 0 0;font:italic 21px/1.5 Georgia,serif}
.actions{grid-area:act;margin-top:24px;padding-top:18px;border-top:1px solid var(--line);flex-wrap:wrap}
.primary{padding:11px 22px;background:var(--btn);color:var(--on);min-height:48px}
.primary:disabled{background:var(--wash);color:var(--sub);box-shadow:inset 0 0 0 1px var(--line)}
.plain{padding:8px 12px;color:var(--green)}
.feedback{grid-area:feedback;outline:none;scroll-margin:20px}
.notice{border-radius:12px;padding:16px 20px;margin-top:18px;background:var(--mint)}
.notice h3{display:flex;align-items:center;gap:8px;font-size:17px;color:var(--green2);margin-bottom:5px}
.notice.warn{background:var(--peach)}.warn h3{color:var(--bad)}
.notice.tip{background:var(--amber)}.tip h3{color:var(--gold)}
.notice p+p{margin-top:6px}.reaction{display:block;font-weight:650;margin:6px 0}
summary{font-weight:650;color:var(--green);padding:9px 0}
details{margin-top:8px}details[open] summary{margin-bottom:2px}
.foot{font-size:13px;color:var(--sub);padding:12px 2px 28px}.foot button{font-size:13px}
.content{max-width:780px;margin:auto}.content>p,.content h3{margin:14px 0 6px}
.content li{margin-bottom:8px}.content ol{padding-left:22px}
textarea{width:100%;border:1px solid var(--line);background:var(--bg);border-radius:10px;display:block;padding:12px;resize:vertical;min-height:95px;margin:10px 0}
.scorebar{height:10px;background:var(--line);border-radius:8px;overflow:hidden;margin:12px 0 18px}.scorebar div{background:var(--green);height:100%}
.review{border-top:1px solid var(--line);padding:2px 0}.review summary{display:flex;align-items:center;gap:10px;min-height:46px}.review summary:after{content:'+';margin-left:auto}.review[open] summary:after{content:'−'}.review p{margin:6px 0 14px}.review.miss summary{color:var(--bad)}
dialog{padding:24px;border:1px solid var(--line);border-radius:15px;background:var(--card);color:var(--ink);max-width:min(420px,92vw)}dialog::backdrop{background:#10282ea3}dialog p{margin-top:12px}
[hidden]{display:none!important}
@media(max-width:850px){.wrap{width:calc(100% - 32px)}.grid{column-gap:18px;grid-template-columns:1.55fr 1fr}.sheet{padding:20px}.option{font-size:15px;padding:10px;gap:10px}.material{padding:16px}.flag span{display:none}.course{font-size:13px}}
@media(max-width:720px){
.wrap{width:min(550px,calc(100% - 24px))}header .wrap{min-height:51px}.brand{font-size:19px;gap:6px}.brand>svg{width:30px}.course{display:none}
.eyebrow{font-size:10px;margin-top:14px;letter-spacing:1.1px}
h1{font-size:clamp(21px,6.45vw,32px);margin:4px 0 10px}
nav{gap:0;justify-content:space-between;margin-bottom:12px}nav button{padding:0 6px;font-size:clamp(12px,3.55vw,15px);gap:4px}nav svg{display:none}
.sheet{padding:15px;border-radius:14px}.grid{display:flex;flex-direction:column;align-items:stretch}
.sample{order:-1;flex-direction:row;align-items:center;justify-content:flex-start;border-radius:10px;margin-bottom:14px}
.plot{min-height:0;flex:0 0 37%;padding:4px}.plot svg{max-height:102px}.datum{flex:1;padding:9px 4px 9px 8px;border-top:0;border-left:1px solid var(--line)}
.datum strong{font-size:16px}.datum p{font-size:13px}.top,.top b{font-size:13px}.track{margin:8px 0 13px;gap:4px}.track span{height:5px}
.kicker{font-size:10.5px;letter-spacing:.7px;gap:6px}.question h2{font-size:20px;margin:5px 0 12px}
.choices{gap:8px}.option{min-height:50px;padding:10px 11px;font-size:15px}.option input{width:19px;height:19px}
.actions{margin-top:15px;padding-top:12px;gap:4px;font-size:15px}.primary{min-height:46px;padding:10px 15px}.plain{padding:8px}
.material{width:100%;padding:12px 14px}.material h3{font-size:16px;margin:3px 0 6px}.line{padding:4px 0;font-size:14px}.material p{font-size:13px;margin:5px 0 0}.paper blockquote{font-size:17px;margin-top:6px}
.notice{margin-top:12px;padding:13px;font-size:15px}.foot{font-size:11px}.foot button{font-size:12px}.foot .row{gap:5px}.foot .plain{padding:6px}.review summary{font-size:15px}.content{font-size:15px}
}
@media(max-width:360px){.sheet{padding:12px}.wrap{width:calc(100% - 16px)}nav button{padding:0 4px}.actions{font-size:14px}.plain{padding:6px}.primary{padding:10px}.foot svg{display:none}.option{font-size:14px}.top .row{gap:4px}}
h1,h2,.content,.material,.datum,.notice, .review,.row,.foot,.option>span:first-of-type{overflow-wrap:anywhere;min-width:0}
.grid>*{min-width:0}.choices{grid-template-columns:minmax(0,1fr)}.option>span:first-of-type{overflow-wrap:anywhere;min-width:0}.question h2{scroll-margin:20px}.foot{flex-wrap:wrap}
@media(max-width:720px){
  .plot svg{width:100%;height:auto}.option.locked .flag span{display:inline}
  .option.locked .flag{font-size:11px;gap:2px}.option.locked .flag svg{width:15px}
  .actions .primary:only-child,.actions .row+.primary{margin-left:auto}
  .actions .row:empty{display:none}
}
@media(max-width:360px){.actions .row+.primary{width:100%}.option.locked{flex-wrap:wrap}.option.locked .flag{margin-left:0}}

:host,:host([data-nacht]){--ink:var(--kurs-text);--sub:var(--kurs-sekund);--line:var(--kurs-linie);--card:var(--kurs-karte);--green:var(--kurs-akzent);--mint:var(--kurs-hell);--wash:color-mix(in srgb,var(--kurs-hell),var(--card) 35%);--dots:var(--kurs-linie);--green2:var(--ink);--btn:color-mix(in srgb,var(--kurs-akzent),#102428 28%);max-width:1020px;width:100%;margin:0 auto;min-width:0;scroll-margin:10px}
:host([data-nacht]){--btn:color-mix(in srgb,var(--kurs-akzent),white 23%)}
.grid.solo{display:block;max-width:740px;margin:auto}.option,.material,.datum,.review,.actions,.plot{min-width:0}
.material{line-height:1.55}.material .given{font-size:16px;color:var(--ink)}
.grid .question{align-self:start}.review .context{margin:10px 0}.review .sample{display:block}.review .datum{border:0}.review .material{padding:12px 16px}.sample .datum{hyphens:auto}
#feedback:focus-visible{outline:2px solid var(--green);outline-offset:3px}
@media(max-width:720px){.sample .datum strong{font-size:clamp(14px,4vw,16px)}.option.locked{display:grid;grid-template-columns:1fr}.option.locked .flag{margin-left:0}.foot{flex-wrap:wrap}.actions .row{flex-wrap:wrap}.actions button{max-width:100%}}
@media print{:host{display:none!important}}
</style>
<section class="sheet" id="page" aria-label="Schnellcheck"></section>
<div class="foot"><span class="row" id="status" role="status"></span><button class="plain" id="reset">Neu starten</button></div>
<dialog id="dialog" aria-labelledby="neu"><h2 id="neu">Schnellcheck neu starten?</h2><p>Nur deine Antworten und Ergebnisse in diesem Schnellcheck (${id}) werden zurückgesetzt.</p><form method="dialog" class="actions"><button class="plain" value="cancel" autofocus>Abbrechen</button><button class="primary" value="yes">Neu starten</button></form></dialog>`;
 let s=R.runde(qs),saved=null,blocked=false;
 try{
  saved=localStorage.getItem(key);
  if(saved!==null){const old=JSON.parse(saved);if(R.gueltig(old,qs))s=old;else blocked=true}
 }catch{blocked=true}
 function status(msg){$('#status').innerHTML=icon('phone',16)+msg}
 function save(){
  try{
   const store=window.lkSchreibspeicher();
   if(store.getItem(key)!==saved)return status('Anderer Stand im Browser. Bitte neu laden.');
   if(blocked)return status('Alter Stand unlesbar. Zum Speichern neu starten.');
   const raw=JSON.stringify(s);
   store.setItem(key,raw);saved=raw;status('Lokal gespeichert');
   if(s.pos===s.list.length)R.belohnung();
  }catch{status('Speichern nicht möglich. Nur auf dieser Seite verfügbar.')}
 }
 $('#reset').innerHTML=icon('retry',16)+'Neu starten';
 $('#reset').onclick=()=>{$('#dialog').returnValue='';$('#dialog').showModal()};
 $('#dialog').onclose=()=>{if($('#dialog').returnValue==='yes'){blocked=false;s=R.runde(qs);draw(true)}};
 function draw(focus=false,write=true){
  if(s.pos===s.list.length)results();else question();
  if(write)save();
  if(focus){$('#page h2').focus({preventScroll:true});host.scrollIntoView({block:'start'})}
 }
function question(){
const i=s.list[s.pos],q=qs[i],done=s.checked,right=done&&R.korrekt(q,s.pick),last=s.pos===s.list.length-1;
let kind=q.error&&!q.multi?'Fehler finden · eine Antwort':q.multi?'Mehrere Antworten richtig':'Eine Antwort richtig';
let options=s.order[s.pos].map(j=>{
const [txt,valid]=q.ans[j],picked=s.pick.includes(j);
let tag=done?(valid?(picked?'Richtig':'Fehlt'):(picked?'Falsch':'')):'';
return '<label class="option '+(done?'locked ':'')+(tag?(valid?'good':'oops'):'')+'">'+
(done?'':'<input type="'+(q.multi?'checkbox':'radio')+'" name="item" value="'+j+'" '+(picked?'checked':'')+'>')+
'<span>'+txt+'</span>'+(tag?'<span class="flag">'+icon(tag==='Fehlt'?'tip':valid?'ok':'no',19)+'<span>'+tag+'</span></span>':'')+'</label>'}).join('');
let missed=q.richtig.filter(j=>!s.pick.includes(j)).map(j=>q.ans[j]);
let bad=s.pick.filter(j=>!q.ans[j][1]);
let fb=done?'<div class="notice '+(right?'':'warn')+'"><h3>'+icon(right?'ok':'tip')+(right?'Richtig!':bad.length?'Noch nicht ganz':'Deine Auswahl ist noch unvollständig')+'</h3>'+
(right?'<p>'+q.why+'</p>':bad.map(j=>'<p>'+q.ans[j][2]+'</p>').join('')+(q.multi?missed.map(a=>'<p><b>Das fehlt noch</b> · '+a[2]+'</p>').join(''):'')+'<details><summary>Lösung mit Begründung</summary><p>'+q.why+'</p></details>')+'</div>':'';
$('#page').innerHTML=`<div class="top"><b>${s.attempts?'Wiederholung · ':''}Frage ${s.pos+1} von ${s.list.length}</b><span class="row">${s.attempts?icon('retry',16)+'Runde '+(s.attempts+1):''}</span></div>
<div class="track" aria-hidden="true">${s.list.map((id,k)=>'<span class="'+(k<s.pos||k===s.pos&&done?s.last[id]?'good':'oops':k===s.pos?'now':'')+'"></span>').join('')}</div>
<div class="grid ${q.mat?'':'solo'}">
<div class="question"><div class="kicker" id="kind">${icon(q.error&&!q.multi?'note':'bolt',15)}${kind}</div><h2 tabindex="-1" id="ask">${q.ask}</h2></div>
${q.mat}<div class="choices" role="${done||q.multi?'group':'radiogroup'}" aria-labelledby="ask" aria-describedby="kind">${options}</div>
<div class="feedback" tabindex="-1" id="feedback" role="region" aria-label="Rückmeldung">${fb}</div>
<div class="actions">${done?'<span class="row" style="color:var(--sub);font-size:13px">'+(right?'': 'Für die Wiederholung vorgemerkt')+'</span>':'<button class="plain" id="hint" aria-controls="feedback" aria-expanded="false">'+icon('tip')+'Hinweis</button>'}
<button class="primary" id="go" ${!done&&!s.pick.length?'disabled':''}>${done?(last?'Auswertung':'Nächste Frage')+icon('next'):'Antwort prüfen'+icon('ok')}</button></div></div>`;
const showHint=()=>{$('#feedback').innerHTML=s.hint?'<div class="notice tip"><h3>'+icon('tip')+'Hinweis</h3><p>'+q.hint+'</p></div>':'';$('#hint').setAttribute('aria-expanded',s.hint);$('#hint').innerHTML=icon('tip')+(s.hint?'Schließen':'Hinweis')};
if(!done){
showHint();
$('#hint').onclick=()=>{s.hint=!s.hint;showHint();save();if(s.hint)reveal()};
root.querySelectorAll('.option input').forEach(el=>el.onchange=()=>{
s.pick=[...root.querySelectorAll('.option input:checked')].map(e=>e.value);$('#go').disabled=!s.pick.length;save()});
}
$('#go').onclick=()=>{
if(!s.checked){
if(!s.pick.length)return;
R.pruefen(s,qs);draw();reveal()
}else{R.weiter(s);draw(true)}
}
}
function reveal(){
$('#feedback').focus({preventScroll:true});
let end=$('.actions').getBoundingClientRect().bottom;
if(end>innerHeight-12)window.scrollBy(0,Math.min(end-innerHeight+18,$('#feedback').getBoundingClientRect().top-10));
}
function results(){
const ids=R.rundenIds(s,qs);
let first=ids.filter(i=>s.first[i]).length,miss=ids.filter(i=>!s.last[i]),score=ids.length-miss.length;
$('#page').innerHTML=`<div class="content">
<div class="kicker">Auswertung · Schnellcheck</div>
<h2 tabindex="-1" style="margin-top:8px">${first} von ${ids.length} im ersten Versuch richtig</h2>
<div class="scorebar"><div style="width:${100*score/ids.length}%"></div></div>
${s.attempts?'<p><b>Nach der Wiederholung</b> · '+score+' von '+ids.length+' richtig. Du hast '+(score-first)+' weitere '+(score-first===1?'Frage':'Fragen')+' gelöst.</p>':''}
<p>${miss.length?'Wiederhole gezielt die markierten Fragen. Die Antworten werden neu gemischt.':'Alle Fragen gelöst. Probiere jetzt die offenen Aufgaben.'}</p>
${ids.map(i=>'<details class="review '+(s.last[i]?'':'miss')+'"><summary>'+icon(s.last[i]?'ok':'retry',17)+(ids.indexOf(i)+1)+' · '+qs[i].short+'</summary><b>'+qs[i].ask+'</b>'+(qs[i].mat?'<div class="context">'+qs[i].mat.replace(/<div class="plot">[\s\S]*?<\/svg><\/div>/,'')+'</div>':'')+'<p>'+qs[i].why+'</p></details>').join('')}
<div class="actions"><button id="review" class="plain">Zum Lerntext</button><button class="primary" id="again">${miss.length?icon('retry')+miss.length+(miss.length===1?' Frage':' Fragen')+' wiederholen':'Weiter zu Üben'+icon('next')}</button></div></div>`;
$('#again').onclick=()=>{if(!miss.length)return location.hash=ueben;s=R.runde(qs,miss,s);draw(true)};
$('#review').onclick=()=>{if(typeof lesen==='function')lesen();else location.hash=lesen};
if(miss.length){const b=document.createElement('button');b.textContent='Weiter zu Üben →';b.className='plain';b.onclick=()=>location.hash=ueben;$('#again').before(b)}
}

 status(blocked?'Speicherstand nicht lesbar':saved?'Lokal gespeichert':'Wird beim Bearbeiten gespeichert');
 draw(false,false);
}
const thema=()=>document.querySelectorAll('[data-sommercheck]').forEach(e=>e.toggleAttribute('data-nacht',document.documentElement.dataset.theme==='dark'));
new MutationObserver(thema).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
return {add,icon,note,mount(el,...args){el.dataset.sommercheck='';thema();mount(el,...args)}};
})();
