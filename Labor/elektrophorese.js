'use strict';
// A06 · freigegebener Leitversuch und freier Lauf. Zustand nur während des Laborbesuchs.
function createElectroLab(){
const area = document.getElementById('electro');

'use strict';
const $=id=>document.getElementById('el-'+id),fmt=(x,n=2)=>x.toFixed(n).replace('.',',').replace('-','−');
const aa=[['Glu','Glutaminsäure',3.22,1,[2.19,4.25,9.67]],['Gly','Glycin',5.97,1,[2.34,9.60]],['Lys','Lysin',9.74,2,[2.18,8.95,10.53]]];
const pos=['links','Start','rechts'],arr=['←','Start','→'],ys=[134,176,218,266];
function calc(ph,flip){
 return aa.map(([id,name,pi,start,pk])=>{
 let weight=1,total=1,z=start;
 pk.forEach((p,i)=>{weight*=10**(ph-p);total+=weight;z+=weight*(start-i-1)});
 z=ph===pi?0:z/total;
 const dx=(flip?1:-1)*73*z;
 return {id,name,pi,z,dx,d:Math.sign(dx),target:!z?'am Start':z>0?'zur Kathode (−)':'zur Anode (+)'};
 });
}
const create=free=>({free,ph:free?7:3.22,flip:false,step:0,pred:[null,null,null],phase:'plan',t:0,log:[],read:false,solved:false});
const modes=[create(false),create(true)];let s=modes[0],frame=0,last=0;
$('lanes').innerHTML=['Glu','Gly','Lys','Mix'].map((n,i)=>'<rect x="96" y="'+(ys[i]-15)+'" width="56" height="30" rx="6" fill="'+(i===3?'#1e5554':'#e0eae4')+'"/><text class="ref" x="124" y="'+(ys[i]+6)+'" style="fill:'+(i===3?'white':'#1e4d4b')+'">'+n+'</text><circle cx="310" cy="'+ys[i]+'" r="3" fill="none" stroke="#997746"/>').join('');
function dots(){
 const developed=s.phase==='result',moving=['run','pause'].includes(s.phase),rows=calc(s.ph,s.flip);
 const html=[];
 const point=(x,y)=>developed?'<ellipse cx="'+x+'" cy="'+y+'" rx="13" ry="15" fill="url(#el-stain)"/>':'<circle cx="'+x+'" cy="'+y+'" r="8" fill="#33b6a2" fill-opacity=".26" stroke="#16776e" stroke-width="2"/>';
 if(developed||((moving||s.phase==='ready')&&$('ghost').checked)){
 const xs=[];
 rows.forEach((r,i)=>{
 const x=310+r.dx*s.t;html.push(point(x,ys[i]));
 if(!xs.some(a=>Math.abs(a-x)<1))html.push(point(x,ys[3]));
 xs.push(x);
 });
 }
 $('dots').innerHTML=html.join('');$('progress').style.width=s.t*100+'%';
}
const action=(id,label,primary=false)=>'<button data-do="'+id+'" '+(primary?'class="primary"':'')+'>'+label+'</button>';
function bench(){
 const ph=s.phase,live=ph==='run',first=ph==='plan',res=ph==='result';
 const names=s.flip?['Anode (+)','Kathode (−)']:['Kathode (−)','Anode (+)'];
 ['L','R'].forEach((side,i)=>{
 const neg=(i===0)!==s.flip,c=neg?'#273a4d':'#c84631';
 $('wire'+side).setAttribute('stroke',c);$('pole'+side).style.color=c;$('name'+side).textContent=names[i];$('sign'+side).textContent=neg?'−':'+';
 });
 $('picture').textContent=names[0]+' links, '+names[1]+' rechts. '+(res?'Entwickelter Papierstreifen. '+calc(s.ph,s.flip).map(r=>r.id+' '+pos[1+r.d]).join(', ')+'. Sehr kleine Wege sind optisch kaum erkennbar.':'Drei Referenzen und eine Gemischspur.');
 $('display').textContent='pH '+fmt(s.ph);$('led').setAttribute('fill',live?'#10af70':'#869b99');
 $('power').textContent=live?'Spannung an':ph==='pause'?'Pausiert':'Spannung aus';
 $('stage').textContent=res?'Mit Ninhydrin entwickelt':first?'Proben aufgetragen':ph==='stain'?'Färbung läuft …':$('ghost').checked?'Modellansicht':'Ohne Färbung';
 $('state').textContent='Lauf '+(s.log.length+(res?0:1))+' · '+({plan:'Vorbereitung',ready:'Vorhersage steht',run:'Trennung',pause:'Pause',end:'Lauf beendet',stain:'Entwicklung',result:'Auswertung'})[ph];
 const captions={plan:s.free?'Wähle pH und Polung. Starte dann die Elektrophorese.':'Vergleiche die pI-Werte und trage im Versuchsplan deine Vorhersage für jede Spur ein.',ready:'Deine Vorhersage ist festgehalten. Schalte die Spannung ein und beobachte die drei Referenzspuren.',run:'Die Probe ist farblos. Die einblendbaren Kreise zeigen nur im Modell, wohin sich die Schwerpunkte verlagern.',pause:'Der Modelllauf ist unterbrochen. Du kannst die Modellspur ausblenden und den Lauf fortsetzen.',end:'Die Spannung ist ausgeschaltet. Auf dem Papier ist noch keine Farbe zu erkennen. Wie kannst du die Flecken sichtbar machen?',stain:'Der entnommene Streifen wird mit Ninhydrin behandelt und erwärmt.',result:'Vergleiche die Flecken der Mischung mit den drei Referenzen. Eng benachbarte Flecken können wie ein einziger aussehen.'};
 $('caption').textContent=captions[ph];
 const start=action('start','Spannung einschalten',true);
 $('actions').innerHTML=({plan:s.free?start:action('plan','Zur Vorhersage ↓',true),ready:start+action('edit','Ändern'),run:action('pause','Pause')+action('finish','Zum Laufende',true),pause:action('resume','Fortsetzen',true)+action('finish','Zum Laufende'),end:action('develop','Mit Ninhydrin entwickeln',true),stain:'',result:s.free?action('again','Neuer Lauf',true):action('plan','Zur Auswertung ↓',true)})[ph]+(ph!=='stain'&&ph!=='plan'&&ph!=='result'?action('cancel','Abbrechen'):'');
 dots();
}
function log(){
 $('count').textContent=s.log.length?'· '+s.log.length:'';
 $('log').innerHTML=!s.log.length?'Nach der Färbung wird hier jeder Lauf für den Vergleich festgehalten.':'<div class="record"><b>Puffer</b><b>Glu</b><b>Gly</b><b>Lys</b></div>'+s.log.slice().reverse().map((l,i)=>!s.free&&i===0&&s.phase==='result'&&!s.read?'<div class="note">Lauf '+s.log.length+' · Auswertung offen</div>':'<div class="record"><b>'+fmt(l.ph)+'<small>'+(l.flip?'+ links':'− links')+'</small></b>'+calc(l.ph,l.flip).map(r=>'<span>'+arr[r.d+1]+'<small>'+(!r.d?'pI':r.z>0?'positiv':'negativ')+'</small></span>').join('')+'</div>').join('')+'<p class="small">Richtung und mittlere Ladung im Modell. Die Pfeile geben keine Weglänge an.</p>';
}
const tip='<details><summary>Denkanstoß zum pI</summary><div>Unterhalb des isoelektrischen Punkts (pI) ist die mittlere Ladung positiv, oberhalb negativ. Welcher Pol zieht eine positive Ladung an? Am pI heben sich die Ladungsbeiträge im Mittel auf.</div></details>';
function plan(){
 const free=s.free;
 let text=free?'<h2>Dein Versuchsplan</h2><p>Verändere zunächst nur den pH-Wert. Wiederhole einen Lauf mit vertauschten Polen und vergleiche die Spuren.</p>':s.step===0?'<h2>Wohin wandern die drei?</h2><p>Im ersten Lauf hat der Puffer <b>pH 3,22</b>. Sage für jede Aminosäure die Richtung voraus. „Start“ bedeutet, dass es keine gerichtete Nettowanderung gibt.</p>':s.step===1?'<h2>Welcher Puffer passt?</h2><p>Wähle den pI der Aminosäure, die in der Mitte bleiben soll. Je eine andere soll nach links und rechts wandern.</p>':'<h2>Die Probe bei pH 7</h2><p>Bei pH 5,97 blieb Glycin am Start. Was erwartest du bei pH 7,00? Entscheide nach der <b>mittleren Ladung</b>, auch wenn der Weg winzig ist.</p>';
 if(free)text+='<div><div class="row"><label for="el-ph"><b>pH des Puffers</b></label><output class="scaleout" id="el-phout">'+fmt(s.ph)+'</output></div><input type="range" id="el-ph" min="1" max="13" step="0.01" value="'+s.ph+'"><div class="scale"><span>1 · sauer</span><span>7</span><span>basisch · 13</span></div></div>';
 if(free||s.step===1)text+='<div class="phbox">'+[3.22,5.97,9.74].map(p=>'<button data-ph="'+p+'" aria-pressed="'+(s.ph===p)+'">pH '+fmt(p)+'</button>').join('')+'</div>';
 if(free)return text+'<div class="note">'+aa.map(a=>'<div class="row"><b>'+a[1]+'</b><span>pI '+fmt(a[2])+'</span></div>').join('')+'</div><button data-do="flip" aria-pressed="'+s.flip+'">⇄ &nbsp; Pole tauschen</button>'+action('start','Spannung einschalten',true)+tip;
 text+='<div class="choices">'+aa.map(([id,name,pi],i)=>'<div class="choice"><div><b>'+name+'</b><small>'+id+' · pI '+fmt(pi)+'</small></div><div class="options" role="group" aria-label="'+name+'">'+arr.map((label,j)=>'<button data-i="'+i+'" data-j="'+(j-1)+'" class="'+(j===1?'mid':'')+'" aria-pressed="'+(s.pred[i]===j-1)+'" aria-label="'+name+' · '+['nach links zur Kathode','am Start','nach rechts zur Anode'][j]+'">'+label+'</button>').join('')+'</div></div>').join('')+'</div><div class="row small"><span>← Kathode (−)</span><span>Anode (+) →</span></div>';
 return text+'<button class="primary" id="el-lock" data-do="lock" '+(s.pred.includes(null)?'disabled':'')+'>'+lockText()+'</button>'+tip;
}
function lockText(){return s.pred.includes(null)?'Vorhersagen · '+s.pred.filter(x=>x!==null).length+' von 3':'Vorhersage festhalten →'}
function rows(rs){
 return '<div>'+rs.map((r,i)=>{
 const ok=s.pred[i]===r.d,micro=Math.abs(r.dx)<3&&r.d!==0;
 return '<div class="result"><div class="row"><b>'+r.id+' · '+arr[1+r.d]+' '+(r.d?r.target:'')+'</b>'+(s.free?'':'<span class="small '+(ok?'':'warn')+'">'+(ok?'✓ wie erwartet':'Dein Tipp war '+arr[s.pred[i]+1])+'</span>')+'</div><div class="small">pH '+fmt(s.ph)+(r.z>0?' &lt; ':r.z<0?' &gt; ':' = ')+'pI '+fmt(r.pi)+' · im Mittel '+(r.z>0?'positiv':r.z<0?'negativ':'neutral')+(micro?' · Weg kaum sichtbar':'')+'</div></div>'
 }).join('')+'</div>';
}
const gly='<details><summary>Teilchenebene von Glycin</summary><div><p class="formula"><b>H₃N⁺</b>–CH₂–<b>COO⁻</b></p><p>Das Zwitterion trägt gleichzeitig eine positive und eine negative Ladung. Daneben kommen Kationen und Anionen vor. Am pI sind ihre Anteile gleich groß. Bei pH 7 liegen etwas mehr Anionen als Kationen vor.</p></div></details>';
function outcome(){
 const rs=calc(s.ph,s.flip),goal=new Set(rs.map(r=>r.d)).size===3;
 let title=goal?'Das Gemisch ist getrennt':'Wohin sind sie gewandert?';
 let note=goal?'Glycin bleibt am Start. Glutaminsäure und Lysin wandern zu entgegengesetzten Polen.':s.ph===3.22?'Glutaminsäure bleibt am Start. Glycin und Lysin wandern beide zur Kathode. Die andere Seite bleibt frei.':s.ph===9.74?'Lysin bleibt am Start. Glutaminsäure und Glycin wandern beide zur Anode.':'Vergleiche für jede Aminosäure den pH-Wert mit ihrem pI. Die Flecken können sich überlappen.';
 if(!s.free&&s.step<2&&!s.read){
 return '<h2>Was zeigt das Papier?</h2><p>Vergleiche die drei Einzelspuren mit der gestrichelten Startlinie. Wo liegen die Mittelpunkte der violetten Flecken?</p><div class="response">'+['Einer am Start, zwei auf der linken Seite.','Je einer links, am Start und rechts.','Einer am Start, zwei auf der rechten Seite.'].map((a,i)=>'<button data-obs="'+i+'" aria-pressed="false">'+a+'</button>').join('')+'</div><div id="el-observed" role="status"></div><details><summary>Hilfe zum Ablesen</summary><div>Orientiere dich an der Mitte des Flecks, auch wenn sein Rand die Linie berührt. Prüfe jede Referenz einzeln. Im Gemisch können Flecken ineinander übergehen.</div></details>';
 }
 if(!s.free&&s.step===2){title='Stillstand oder sehr kleiner Weg?';note='Der Glycinfleck sieht fast so aus wie bei pH 5,97. Welche Erklärung passt zum Modell bei pH 7,00?'}
 let text=(!s.free&&s.step<2?'<div class="good note">✓ Du hast die Spuren richtig abgelesen.</div>':'')+'<h2>'+title+'</h2><p>'+note+'</p>';
 if(!s.free&&s.step===2){
 text+='<div class="response">'+['Bei pH 7 sind alle Aminosäuren im Mittel neutral.','Glycin ist überwiegend ein Zwitterion. Ein kleiner Überschuss an Anionen führt zu einer sehr schwachen Nettowanderung zur Anode.','Die Anode zieht die positive Gruppe des Zwitterions an.'].map((a,i)=>'<button data-ans="'+i+'" aria-pressed="false">'+a+'</button>').join('')+'</div><div id="el-reply" role="status"></div><div id="el-review" hidden>'+rows(rs)+gly+'</div>';
 }else{
 text+=rows(rs);
 if(s.free)text+='<div class="note">Die Seite hängt von der Polung ab. Der Zielpol richtet sich nach dem Vorzeichen der mittleren Ladung.</div>'+gly+action('again','Weiter experimentieren',true);
 else if(s.step===0)text+='<p class="note">Welche Aminosäure hat einen pI zwischen den beiden anderen Werten? Was würde bei diesem pH-Wert passieren?</p>'+action('second','Puffer selbst wählen →',true);
 else if(!goal)text+='<p class="note">Vergleiche die drei pI-Werte. Probiere einen Puffer, bei dem auf beiden Seiten des Startpunkts ein Fleck zu erwarten ist.</p>'+action('second','Anderen Puffer testen',true);
 else text+='<div class="note good">Bei pH 5,97 gleichen sich die Ladungen der Glycinteilchen im Mittel aus. Gilt das auch in neutraler Lösung?</div>'+action('third','Mit pH 7 vergleichen →',true);
 }
 return text;
}
function task(){
 $('steps').hidden=s.free;
 $('steps').innerHTML=['1 · Vorhersagen','2 · Trennen','3 · Erklären'].map((a,i)=>'<span class="'+(s.step===i?'now':s.step>i?'done':'')+'">'+a+'</span>').join('');
 const ph=s.phase;
 $('work').innerHTML=(ph==='plan'?plan():ph==='result'?outcome():'<h2>'+(ph==='ready'?'Bereit für den Versuch':ph==='end'||ph==='stain'?'Flecken sichtbar machen':'Beobachte den Lauf')+'</h2><p>'+(s.free?'Vergleiche beim Lauf die Bewegungen in den drei Referenzspuren mit der Mischung.':'Vergleiche nach der Färbung jede Referenzspur mit deiner Vorhersage. Achte auf die Position der Flecken im Gemisch.')+'</p><div class="note">'+aa.map(([id,n,pi],i)=>'<div class="row"><b>'+n+'</b><span>'+(s.free?'pI '+fmt(pi):arr[1+s.pred[i]])+'</span></div>').join('')+'</div><p class="small">Die Proben starten in der Mitte. Eine einzelne Spur enthält jeweils nur eine Aminosäure. In der untersten Spur starten alle drei zusammen.</p>')+'<div class="row small"><span>'+(s.free?'Freier Versuch':'Leitversuch')+'</span><button data-do="reset">Neu beginnen</button></div>';
 if(s.solved)answer(1);
}
function show(where){
 $('guided').setAttribute('aria-pressed',!s.free);$('free').setAttribute('aria-pressed',s.free);
 bench();task();log();
 if(where)jump(where);
}
function jump(where){
 const el=$(where);el.tabIndex=-1;el.focus({preventScroll:true});
 if(innerWidth<=860||el.getBoundingClientRect().top<0)el.scrollIntoView({block:'start'});
}
function answer(n){
 area.querySelectorAll('[data-ans]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.ans)===n));
 const ok=n===1;s.solved=ok;s.read=ok;log();
 $('reply').innerHTML=ok?'<div class="note good"><b>Richtig. Die Fleckposition allein reicht nicht aus.</b><br>Bei pH 7 ist die mittlere Ladungszahl von Glycin etwa −0,0025. Nur bei pH 5,97 ist sie im Modell null. Damit erfüllt pH 5,97 die Leitfrage.</div>':'<div class="note warn">'+(n===0?'Eine neutrale Lösung sagt noch nichts über die mittlere Ladung der Aminosäure aus. Vergleiche pH 7 mit dem pI von Glycin.':'Die Anode ist positiv. Prüfe, wie sich die Ladungen des ganzen Teilchens und die Anteile der verschiedenen Formen auswirken.')+'</div>';
 $('review').hidden=!ok;
 if(ok&&!$('explore'))$('review').insertAdjacentHTML('beforeend','<button class="primary" id="el-explore" data-do="explore" style="margin-top:12px">Jetzt frei experimentieren →</button>');
}
function stop(){clearInterval(frame);frame=0}
function tick(time){
 if(s.phase!=='run')return;
 if(last)s.t=Math.min(1,s.t+Math.min(100,time-last)/4600);
 last=time;dots();if(s.t>=1)finish();
}
function start(){stop();last=0;s.phase='run';show('bench');if(matchMedia('(prefers-reduced-motion: reduce)').matches)finish();else frame=setInterval(()=>tick(performance.now()),33)}
function finish(){stop();s.phase='end';s.t=1;show()}
function change(p){s.phase=p;show()}
function restart(step,ph){stop();Object.assign(s,{phase:'plan',step,ph,t:0,pred:[null,null,null],solved:false,read:false});show('task')}
function mode(i){
 if(s===modes[i])return;
 stop();if(s.phase==='run')s.phase='pause';
 s=modes[i];show();
}
function develop(){
 stop();s.phase='result';s.read=false;s.t=1;s.log.push({ph:s.ph,flip:s.flip});show();
}
function syncPh(v){
 s.ph=Number(v);
 if($('ph')){$('ph').value=v;$('phout').textContent=fmt(s.ph)}
 area.querySelectorAll('[data-ph]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.ph)===s.ph));
 bench();
}
$('ghost').onchange=bench;
$('guided').onclick=()=>mode(0);$('free').onclick=()=>mode(1);
$('work').addEventListener('input',e=>{if(e.target.id==='el-ph')syncPh(e.target.value)});
area.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const d=b.dataset;
 if(d.i!==undefined){
 s.pred[+d.i]=+d.j;b.parentElement.querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',el===b));$('lock').disabled=s.pred.includes(null);$('lock').textContent=lockText();
 }
 if(d.ph!==undefined){if(+d.ph!==s.ph&&!s.free){s.pred=[null,null,null];s.ph=+d.ph;show();area.querySelector('[data-ph="'+d.ph+'"]').focus({preventScroll:true})}else syncPh(d.ph)}
 if(d.obs!==undefined){
 const correct=[3.22,5.97,9.74].indexOf(s.ph);
 if(+d.obs===correct){s.read=true;show('task')}
 else{area.querySelectorAll('[data-obs]').forEach(x=>x.setAttribute('aria-pressed',x===b));$('observed').innerHTML='<p class="note warn">Schau noch einmal auf die Referenzen. Achte besonders auf den Glycinfleck und vergleiche seine Mitte mit der gestrichelten Linie.</p>'}
 }
 if(d.ans!==undefined)answer(+d.ans);
 switch(d.do){
 case 'lock':s.phase='ready';show('bench');break;
 case 'plan':jump('task');break;
 case 'edit':s.phase='plan';show('task');break;
 case 'flip':s.flip=!s.flip;bench();b.setAttribute('aria-pressed',s.flip);break;
 case 'start':case 'resume':start();break;
 case 'pause':stop();change('pause');break;
 case 'finish':finish();break;
 case 'develop':develop();break;
 case 'second':restart(1,s.ph);break;
 case 'third':restart(2,7);break;
 case 'cancel':case 'again':restart(s.step,s.ph);break;
 case 'reset':stop();s=modes[+s.free]=create(s.free);show('bench');break;
 case 'explore':mode(1);jump('bench');break;
 }
});
show();

function suspend(){
 if(s.phase==='run'){stop();change('pause')}
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)suspend()});
window.addEventListener('pagehide',suspend);
return {suspend};
}
