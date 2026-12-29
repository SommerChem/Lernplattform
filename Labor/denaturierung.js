
'use strict';
// A11 · Enzym E. Die Modellwerte entsprechen der Datentafel aus dem Faltungsmodell.
function createDenaturationLab(){
const area=document.getElementById('dn');

const $=id=>document.getElementById('dn-'+id),L=$('left'),R=$('right');
const samples=[
 {id:'K',name:'Kontrolle',pre:'25 °C · pH 7',v:[12,12],T:[96,96]},
 {id:'P',name:'Säure',pre:'25 °C · pH 3',v:[4,11],T:[96,96]},
 {id:'H',name:'Wärme',pre:'70 °C · pH 7',v:[3,2],T:[48,36]}
];
const fmt=x=>x.toFixed(1).replace('.',','),reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const btn=(a,t,c='',extra='')=>'<button data-act="'+a+'" class="'+c+'" '+extra+'>'+t+'</button>';
const primary=(a,t,dis=false)=>btn(a,t,'primary next',dis?'disabled':'');
const choice=(opts,n=-1)=>'<div class="answers">'+opts.map((t,i)=>btn('pick'+i,'<b>'+('ABC'[i])+'</b><span>'+t+'</span>','','aria-pressed="'+(i===n)+'"')).join('')+'</div>';
const fb='<div id="dn-fb" class="feedback" role="status"></div>';
const bar=(title,badge)=>'<div class="bar row"><h2>'+title+'</h2><span class="tag">'+badge+'</span></div>';
const fresh=()=>({step:0,draft:"",hyp:-1,light:false,rate:false,ratio:false,later:false,judged:false,verdict:-1,model:false,which:1,time:0});
let g=fresh(),free=fresh(),open=false,s=g,anim=0,turn=0,phase=0,drag=null;
const timed=t=>t?'Nach 30 min':'Sofort nach Rückkehr';
const hypotheses=['P und K sind gleich aktiv.','P ist weniger aktiv als K.','P ist aktiver als K.'];
function glass(t,show){
 let head='<svg viewBox="0 0 624 318" role="img" aria-label="K und P zeigen die schwarze Linie gleich scharf. Bei H erscheint sie '+(t?'noch blasser':'verschwommen')+'.">'+
 `<defs>
 <linearGradient id="dn-wall" x2="0" y2="1"><stop stop-color="#ecf4f1"/><stop offset="1" stop-color="#c0d7d4"/></linearGradient>
 <linearGradient id="dn-metal" x2="0" y2="1"><stop stop-color="#f8ffff"/><stop offset=".13" stop-color="#c1d9d7"/><stop offset=".24" stop-color="#729597"/><stop offset=".85" stop-color="#476b71"/><stop offset="1" stop-color="#21414a"/></linearGradient>
 <linearGradient id="dn-rail" x2="0.08" y2="1"><stop stop-color="#385d61"/><stop offset="1" stop-color="#112f36"/></linearGradient>
 <linearGradient id="dn-glass"><stop stop-color="#395964" stop-opacity=".85"/><stop offset=".035" stop-color="#b6d7da"/><stop offset=".085" stop-color="#fff" stop-opacity=".94"/><stop offset=".17" stop-color="#fff" stop-opacity=".19"/><stop offset=".38" stop-color="#fff" stop-opacity=".01"/><stop offset=".68" stop-color="#c2e8ec" stop-opacity=".04"/><stop offset=".91" stop-color="#577879" stop-opacity=".34"/><stop offset=".955" stop-color="#fff" stop-opacity=".86"/><stop offset="1" stop-color="#436571"/></linearGradient>
 <linearGradient id="dn-water"><stop stop-color="#8cb9bd"/><stop offset=".27" stop-color="#daf2ef"/><stop offset=".7" stop-color="#e0f6f1"/><stop offset="1" stop-color="#75a6ac"/></linearGradient>
 <linearGradient id="dn-fog"><stop stop-color="#c0d0d1"/><stop offset=".3" stop-color="#fafbef"/><stop offset=".71" stop-color="#f8faf2"/><stop offset="1" stop-color="#b9ccce"/></linearGradient>
 <linearGradient id="dn-bench" x2="0" y2="1"><stop stop-color="#afd0cc"/><stop offset=".3" stop-color="#e7eddf"/><stop offset="1" stop-color="#c6d9d4"/></linearGradient>
 <pattern id="dn-grid" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0V22" stroke="#719e9c" opacity=".23" fill="none"/></pattern>
 <filter id="dn-soft" x="-35%" y="-150%" width="170%" height="400%"><feGaussianBlur stdDeviation="5"/></filter>
 <filter id="dn-cloud" filterUnits="userSpaceOnUse" x="-47" y="106" width="94" height="68"><feGaussianBlur stdDeviation="${t?8:5}"/></filter>
 <g id="dn-bolt"><circle r="7" fill="#132f35"/><circle r="5" fill="#a3b8b2"/><path d="M-3 -3L3 3" stroke="#425760" stroke-width="2"/></g>
 </defs><rect width="624" height="318" fill="url(#dn-wall)"/><rect width="624" height="243" fill="url(#dn-grid)"/><rect y="241" width="624" height="80" fill="url(#dn-bench)"/><ellipse cx="312" cy="292" rx="283" ry="12" fill="#284c4e" filter="url(#dn-soft)" opacity=".37"/>
 <rect x="22" y="58" width="580" height="152" rx="10" stroke="#769597" fill="#e1ebe7"/><rect x="28" y="64" width="568" height="139" rx="6" fill="#fdfcf4"/><path d="M33 140H591" stroke="#1b2b30" stroke-width="8"/>
 <path d="M46 190H578L604 235H20Z" fill="url(#dn-metal)" stroke="#668487"/>`;
 samples.forEach(({id,T},i)=>{
 const x=104+i*208,cloud=i===2;
 head+=`<g transform="translate(${x} 0)">
 <ellipse cy="220" rx="64" ry="11" fill="#1d363c"/><ellipse cy="220" rx="57" ry="8" fill="#0c202a"/>
 <path d="M-50 29V214 Q-50 225 0 225 T50 214V29Z" fill="#e0f3f2" fill-opacity=".29" stroke="#648c95" stroke-width="1.8"/>
 <path d="M-47 90V213 Q-47 223 0 223 T47 213V90Z" fill="url(#dn-${cloud?'fog':'water'})"/>
 <path d="M-47 140H47" stroke="#17282e" stroke-width="${cloud?11:8}" opacity="${cloud?(t?.25:.46):.98}" ${cloud?'filter="url(#dn-cloud)"':''}/>
 <ellipse cy="90" rx="47" ry="6" fill="${cloud?'#f4f5ea':'#bddfda'}" stroke="#92b3b0"/><path d="M-44 90Q0 100 44 90" fill="none" stroke="#fffeef" stroke-width="2"/>
 <path d="M-50 29V214 Q-50 225 0 225 T50 214V29Z" fill="url(#dn-glass)"/>
 <ellipse cy="29" rx="53" ry="7" fill="#cfe2e2" fill-opacity=".65" stroke="#628691" stroke-width="1.8"/><ellipse cy="29" rx="48" ry="5" fill="#85a6aa" fill-opacity=".35" stroke="white" stroke-width="1.5"/>
 <path d="M-35 42V201M38 43V68" stroke="white" stroke-width="3" opacity=".77" stroke-linecap="round"/>
 ${Array.from({length:8},(_,j)=>'<path d="M44 '+(52+j*10)+'h-'+(j%2?7:13)+'" stroke="#52787a" stroke-width="1.5"/>').join('')}
 ${show?'<rect x="-45" y="161" width="90" height="39" rx="7" fill="#133c43" stroke="#97bcb2"/><text y="188" fill="#bcffe7" style="font:600 23px ui-monospace,Menlo,monospace">'+T[t]+' %</text>':''}
 </g>`
 });
 return head+`<rect x="20" y="231" width="584" height="60" rx="9" fill="url(#dn-rail)" stroke="#19373d"/><path d="M23 235H601" stroke="#84a4a3" stroke-width="3"/><use href="#dn-bolt" x="42" y="261"/><use href="#dn-bolt" x="582" y="261"/>`+samples.map((a,i)=>'<g transform="translate('+(104+208*i)+' 262)"><rect x="-28" y="-19" width="56" height="38" rx="6" fill="#f5f2df"/><text y="8" fill="#16383c" style="font-weight:750;font-size:23px">'+a.id+'</text></g>').join('')+'</svg>'
}
function measurement(t){
 return '<div class="measure"><div class="row"><b>Anfangsrate v</b><small>in µmol/min</small></div>'+samples.map(a=>'<div class="mbar"><b>'+a.id+'</b><div class="track"><i style="width:'+a.v[t]*100/12+'%"></i>'+(t?'<i class="previous" style="width:'+a.v[0]*100/12+'%"></i>':'')+'</div><strong>'+a.v[t]+'</strong></div>').join('')+'<small>'+(t?'Strich am Balken · Wert sofort nach Rückkehr. ':'')+'K ist der Bezugswert für die Aktivität.</small></div>'
}
function bench(t=0,animate=false){
 L.innerHTML=bar('Enzym E',timed(t))+'<div class="scene">'+glass(t,s.light)+'</div><div class="metrics">'+samples.map(a=>'<div><b>'+a.id+' · '+a.name+'</b><span>'+a.pre+'</span></div>').join('')+'</div><div class="caption">Nach <b>10 Minuten</b> unter den angegebenen Bedingungen bringen wir alle Proben auf <b>25 °C und pH 7</b>. Ab dieser Rückkehr messen wir die Zeit.'+(s.light?' Die Werte im Glas zeigen die Transmission T.':'')+'</div>'+(s.rate?measurement(t):'')+benchGuide()
}
function benchGuide(){
 let text='';
 if(!s.light)text='<div class="labnote"><span>1</span><p><b>Ausgangslage.</b> Alle drei Portionen stammen aus derselben Enzymlösung. Anfangs waren sie gleich klar und gleich aktiv.</p></div><div class="labnote"><span>2</span><p><b>Beobachtung.</b> Betrachte die schwarze Linie hinter den Gefäßen. Wo sind ihre Ränder scharf, wo verschwimmen sie?</p></div>';
 else if(!s.rate)text='<b>Was bedeutet Transmission?</b><p>Die Transmission T gibt an, welcher Anteil des Lichts im Vergleich zur Blindprobe am Detektor ankommt. Je mehr Licht zur Seite gestreut wird, desto kleiner ist T.</p>'+lightHelp;
 else if(s.step===2)text=timeHelp;
 else text='<b>So liest du die Balken</b><p>Die Länge zeigt die Anfangsrate v. Bei K entstehen zu Beginn 12 Mikromol Produkt pro Minute. Mikromol (µmol) ist eine Einheit der Stoffmenge.</p>'+rateHelp+(open?lightHelp+timeHelp:'');
 return '<div class="introBox">'+text+'</div>'
}
function log(){
 $('log').hidden=!s.light||s.step===2;
 if(!s.light)return;
 let html='<table><caption>Transmission T in % · Anfangsrate v in µmol/min · Messungen bei 25 °C und pH 7</caption><thead><tr><th>Probe</th><th>T sofort</th><th>v sofort</th>'+(s.later?'<th>T 30 min</th><th>v 30 min</th>':'')+'</tr></thead><tbody>';
 samples.forEach(a=>{html+='<tr><th scope="row">'+a.id+' · '+a.name+'</th><td>'+a.T[0]+'</td><td>'+(s.rate?a.v[0]:'–')+'</td>'+(s.later?'<td>'+a.T[1]+'</td><td>'+a.v[1]+'</td>':'')+'</tr>'});
 $('data').innerHTML=html+'</tbody></table>';
}


function help(title,body){
 return '<details class="help"><summary>'+title+'</summary><div>'+body+'</div></details>'
}
const startHelp=help('Was macht das Enzym mit dem Substrat?',
 '<p>Das Enzym E ist ein Protein. Durch die Faltung seiner Kette entsteht eine Stelle, an der der Ausgangsstoff, das <b>Substrat</b>, binden kann. Diese Stelle heißt <b>aktives Zentrum</b>. Dort beschleunigt E die Umwandlung des Substrats zum Produkt.</p>'+
 '<div class="scheme">E + Substrat ⇌ E·Substrat → E + Produkt</div>'+
 '<p>Das Produkt löst sich. Das Enzym kann erneut ein Substrat binden. Je häufiger dieser Vorgang in der gesamten Probe pro Minute abläuft, desto größer ist ihre Aktivität.</p>'+
 '<p>Überlege für deine Vermutung, ob sich aus der Sichtbarkeit der Linie ableiten lässt, wie gut das Substrat noch bindet.</p>');
const controlHelp=help('Wozu brauchen wir K?',
 '<p>K zeigt, wie das Enzym nach zehn Minuten und denselben Arbeitsschritten ohne Ansäuern oder Erhitzen arbeitet.</p><p>Vergleiche P mit K, um den Einfluss der Säure zu untersuchen. Für den Einfluss der Wärme vergleichst du H mit K. Zwischen P und H unterscheiden sich gleich zwei Bedingungen. So könntest du den Effekt einer einzelnen Bedingung nicht zuordnen.</p>');
const lightHelp=help('Wie liest man die Prozentwerte?',
 '<p>Das Messgerät vergleicht die Lichtintensität hinter der Probe mit der hinter einer passenden Lösung ohne Enzym. Diese <b>Blindprobe</b> liefert den Bezugswert von 100 %.</p><p>Erreicht bei der Blindprobe eine Lichtintensität von 100 Einheiten den Detektor und bei H eine von 48 Einheiten, beträgt die Transmission von H 48 %. In diesem Modell lenken Teilchen einen Teil des Lichts zur Seite ab.</p><p>Die Prozentzahl gehört zum <b>Licht</b>. Welche Messgröße würde stattdessen zeigen, wie schnell die Reaktion abläuft?</p>');
const rateHelp=help('Warum messen wir gleich zu Beginn?',
 '<p>Zum Start erhalten die Proben dieselbe Substratkonzentration. Später könnte in einer Probe bereits viel mehr Substrat verbraucht sein. Das würde den Vergleich erschweren.</p><p>Für die <b>Anfangsrate</b> betrachten wir ein kurzes Zeitintervall direkt nach der Zugabe. Entstehen zum Beispiel in 15 Sekunden 2 µmol Produkt, entspricht das anfangs 8 µmol pro Minute. Die Rate muss über eine ganze Minute nicht konstant bleiben.</p>');
const mathHelp=help('Rechenhilfe in drei Schritten',
 '<p><b>1 · Bezugswert finden</b><br>Welche Rate hätte P, wenn die Probe genauso aktiv wäre wie K? Diese Rate entspricht 100 %. Lies dazu den Balken von K ab.</p>'+
 help('2 · Beispiel mit anderen Zahlen',
 '<p>Eine Probe bildet anfangs 6 µmol pro Minute, ihre Kontrolle 10 µmol. Teile die Rate der Probe durch die Rate der Kontrolle. Die gleichen Einheiten kürzen sich.</p><div class="scheme">6 ÷ 10 = 0,6 &nbsp; → &nbsp; 60 %</div><p>Gesucht ist die verbleibende Aktivität. Der Verlust läge hier bei 40 %.</p>')+
 help('3 · Die Werte von P und K einsetzen',
 '<p>Die Probe P liefert 4 µmol/min und K liefert 12 µmol/min.</p><div class="scheme">Anteil in % = (4 ÷ 12) · 100</div><p>Runde erst das Endergebnis. Prüfe, ob es zur Länge des blauen Balkens passt.</p>'));
const timeHelp=help('Warum frische Parallelproben?',
 '<p>Für jede Behandlung wurden zwei gleiche Portionen vorbereitet. Die erste erhält sofort nach der Rückkehr zu pH 7 und 25 °C Substrat. Die zweite wartet 30 Minuten unter diesen Bedingungen und erhält erst dann Substrat.</p><p>So vergleichst du zwei <b>Anfangsraten</b>. Würdest du die erste Reaktion einfach weiterlaufen lassen, könnten Substratverbrauch und angesammeltes Produkt die spätere Rate beeinflussen.</p>');
const judgeHelp=help('Wie prüfe ich eine Aussage?',
 '<p><b>Beschreiben.</b> Lies für P erst beide Werte von T und dann beide Werte von v. Was ändert sich, was bleibt gleich? Wiederhole das für H.</p><p><b>Vergleichen.</b> Wie weit liegt jede Rate nach 30 Minuten noch von K entfernt?</p><p><b>Begrenzen.</b> Für Wörter wie „exakt“, „alle“ und „dauerhaft“ brauchst du besonders starke Belege. Welche Eigenschaft wurde direkt gemessen? Wann endete die Beobachtung?</p>');
function differences(){
 return '<table class="delta"><caption>Direkt nach der Rückkehr → nach 30 min</caption><thead><tr><th>Probe</th><th>T in %</th><th>v in µmol/min</th></tr></thead><tbody>'+samples.map(a=>'<tr><th scope="row">'+a.id+' · '+a.name+'</th><td>'+a.T.join(' → ')+'</td><td>'+a.v.join(' → ')+'</td></tr>').join('')+'</tbody></table>'
}
const reading=[
 ['Was zeigt die Kontrolle?', 'Die Kontrolle bleibt bei pH 7 und 25 °C. Beobachte die gestrichelte Linie. Sie steht für die mögliche Anziehung zwischen zwei entgegengesetzt geladenen Seitenketten.', 'Bei K bleiben die Werte gleich. Eine allgemeine Abnahme der Aktivität allein durch die Wartezeit würde auch K betreffen. Kleine Bewegungen und Formänderungen der Proteine sind trotzdem möglich.'],
 ['Wie könnte Säure die Faltung ändern?', 'Wähle „Behandlung“ und vergleiche mit „Vorher“. Achte auf das Minuszeichen an der blauen Gruppe. Was passiert mit der Anziehung zur gelben Gruppe?', 'Eine Carboxylatgruppe kann im Sauren ein Proton aufnehmen. Sie trägt danach keine negative Ladung mehr. Die ionische Anziehung zur positiv geladenen Ammoniumgruppe entfällt. Dadurch können sich Kettenabschnitte verschieben.','<div class="scheme">R–COO⁻ + H₃O⁺ ⇌ R–COOH + H₂O</div><p>R steht für den übrigen Molekülteil. Bei pH 7 kann die Gruppe wieder negativ geladen sein, obwohl die beiden Abschnitte noch weit auseinanderliegen.</p><p>Vergleiche „Rückkehr“ und „+ 30 min“. Eine Rückfaltung zur funktionsfähigen Form heißt <b>Renaturierung</b>. Auch eine nachlassende Hemmung könnte den Anstieg der Rate erklären. Die Messwerte allein entscheiden das nicht.</p>'],
 ['Wie könnte Wärme die Trübung erklären?', 'Vergleiche „Vorher“ und „Rückkehr“. Wo liegen die gelben Bereiche zunächst? Zu welcher Kette gehört der Bereich, den sie später berühren?', 'Beim Erwärmen bewegen sich Kettenabschnitte stärker. Wasserstoffbrücken können sich lösen und neu bilden. Dadurch können zuvor im Inneren liegende unpolare Bereiche mit Wasser in Kontakt kommen.', '<p>Lagern sich unpolare Bereiche verschiedener Moleküle zusammen, verkleinert sich ihre Kontaktfläche mit Wasser. Das Zusammenlagern der Moleküle heißt <b>Aggregation</b>. Die zwei Ketten zeigen einen möglichen ersten Kontakt. Größere Verbände können Licht streuen.</p><p>Die Trübung passt zu solchen Verbänden. Sie belegt für sich genommen keine Ausfällung. Dafür müsste sich eine feste Phase abtrennen. Auch über eine spätere Erholung nach mehr als 30 Minuten liegen keine Daten vor.</p>']
];
const proteinHelp=help('Denaturierung oder Spaltung der Kette?',
 '<p>Ein Protein ist <b>nativ</b>, wenn es in seiner funktionsfähigen räumlichen Struktur vorliegt. Geht diese Struktur teilweise oder weitgehend verloren, spricht man von <b>Denaturierung</b>. Dabei können sich die Faltung der Kette und die Anordnung mehrerer Untereinheiten ändern.</p><p>Die Reihenfolge der Aminosäurereste bleibt bei reiner Denaturierung erhalten. Deshalb bleiben die Bänder im Modell durchgehend. Eine Spaltung der Peptidbindungen durch Wasser wäre eine Hydrolyse.</p><p>Für die Funktion müssen auch die Ladungen am aktiven Zentrum stimmen. Schon ein veränderter Ladungszustand kann die Aktivität verringern, selbst wenn die Faltung erhalten bleibt.</p>');
function modelGuide(){
 const a=samples[s.which],q=reading[s.which];
 $('caseInfo').innerHTML='<div class="notice"><b>'+a.name+' · '+a.pre+'</b><p>Direkt nach der Rückkehr → nach 30 min</p><div class="stats"><span>v &nbsp; '+a.v.join(' → ')+' µmol/min</span><span>T &nbsp; '+a.T.join(' → ')+' %</span></div></div>'+
 '<div class="focus"><b>'+q[0]+'</b><p>'+q[1]+'</p></div><p>'+q[2]+'</p>'+
 (q[3]?help(s.which===1?'Protonenübertragung und Rückfaltung':'Von der Anlagerung zur Trübung',q[3]):controlHelp)+proteinHelp;
}
function conclusion(){
 return '<div class="summaryBlock"><h3>Deine Antwort auf die Leitfrage</h3><p>Erkläre in drei Sätzen, warum die Enzymaktivität trotz klarer Lösung gering sein kann. Belege deine Antwort mit den Werten von K und P. Kennzeichne, was du nur vermutest.</p>'+
 '<textarea id="dn-draft" rows="4" aria-label="Eigene Antwort zur Leitfrage" placeholder="K und P …"></textarea><small>Wenn du den Versuch neu beginnst oder die Seite neu lädst oder schließt, wird der Entwurf gelöscht. Vergleiche ihn selbst mit der Beispielantwort.</small>'+
 help('Satzanfänge für deine Erklärung','<p>„Obwohl beide Proben …, bildet P …“</p><p>„Eine mögliche Erklärung auf Teilchenebene ist … Dadurch könnte das Substrat …“</p><p>„Die erneute Messung nach 30 Minuten zeigt … Offen bleibt …“</p>')+
 help('Mit einer Beispielantwort vergleichen','<p><b>Befund.</b> K und P lassen jeweils 96 % des Lichts durch, aber P bildet zunächst nur 4 statt 12 µmol Produkt pro Minute.</p><p><b>Deutung.</b> Durch das Ansäuern könnte sich die Anordnung von Seitenketten am aktiven Zentrum verändert haben, sodass das Substrat schlechter bindet oder ungünstig für die Reaktion ausgerichtet ist.</p><p><b>Grenze.</b> Der Anstieg auf 11 µmol/min nach 30 Minuten zeigt eine weitgehende Erholung der Funktion, lässt aber offen, ob die ursprüngliche Faltung vollständig zurückgekehrt ist.</p>')+'</div>'
}

function transfer(){
 return help('Selbsttest · Führt Erhitzen immer zur Trübung?',
 '<p>Eine weitere Probe wurde kurz erwärmt. Sie ist klar, ihre Anfangsrate ist aber auf die Hälfte des Kontrollwerts gesunken. Ein Mitschüler meint, die Faltung müsse noch intakt sein, weil keine Trübung sichtbar ist. Wie beurteilst du das?</p>'+
 help('Denkanstoß','<p>Was erkennst du mit bloßem Auge, wenn nur eine einzelne Seitenkette am aktiven Zentrum ihre Lage verändert? Überlege, was für eine sichtbare Lichtstreuung nötig wäre.</p>')+
 help('Begründung vergleichen','<p>Die klare Lösung liefert keinen Beleg für eine intakte Faltung. Das aktive Zentrum könnte verändert sein, ohne dass große lichtstreuende Verbände entstehen. Auch der Aktivitätsverlust allein beweist keine Denaturierung. Dafür bräuchte man zusätzliche Informationen zur Struktur.</p>'))
}
const stages=['Vermuten','Messen','Urteilen','Erklären'];
function task(h,html){
 R.innerHTML=(open?'':'<div class="stage">'+stages.map((a,i)=>'<span class="'+(s.step===i?'now':s.step>i?'done':'')+'">'+(i+1)+' · '+a+'</span>').join('')+'</div>')+'<div class="padded stack"><h2>'+h+'</h2>'+html+'</div><div class="foot row">'+(s.model?btn('results','← Messwerte','subtle'):'<small>'+(open?'Freier Vergleich':'Modellversuch · A11')+'</small>')+btn('reset','Neu beginnen','subtle')+'</div>'
}
function msg(html,yes=false){$('fb').className='feedback '+(yes?'good':'warn');$('fb').innerHTML=html}
function mark(n){R.querySelectorAll('.answers button').forEach((el,i)=>el.setAttribute('aria-pressed',i===n))}
const compareBtns=()=>'<div class="actions">'+['Sofort','Nach 30 min'].map((n,i)=>btn('time'+i,n,'','aria-pressed="'+(s.time===i)+'"')).join('')+'</div>';
function draw(ani=false){
 stop();log();
 if(s.model){return explain()}
 if(open&&s.step!==2){
 bench(s.time,ani);
 task('Was möchtest du vergleichen?','<p>Untersuche, wie sich Klarheit und Aktivität nach der Vorbehandlung verändern. Wähle zunächst eine Messung. Vergleiche K und P. Untersuche anschließend, wie sich H von K unterscheidet.</p><div class="actions">'+btn('light',s.light?'✓ Transmission':'Transmission','','aria-pressed="'+s.light+'"')+btn('measure',s.rate?'✓ Aktivität':'Aktivität','','aria-pressed="'+s.rate+'"')+'</div><p class="muted">Beim Aktivitätstest wird die Transmission der Vergleichsproben vorab mitgemessen. Die Anfangsrate wird unabhängig von der Trübung ermittelt.</p>'+(s.rate?compareBtns()+'<div class="notice">'+(s.time?'Frische Parallelproben nach 30 Minuten Wartezeit. Vergleiche die Werte mit dem ersten Test.':'Vergleiche P und H mit der zeitgleichen Kontrolle K. Was kannst du aus der Klarheit über die Aktivität ableiten?')+'</div>':'')+(s.later?primary('evaluate','Befunde auswerten →'):'')+primary('guide','Zum Leitversuch'));
 return
 }
 bench(s.time,ani);
 if(s.step===0&&!s.light){
 task('Was vermutest du?','<p>Das Enzym E beschleunigt die Umwandlung eines Substrats in ein Produkt. Je mehr Produkt unter gleichen Bedingungen pro Minute entsteht, desto aktiver ist die Probe.</p>'+startHelp+'<div class="focus"><b>Vergleiche K und P</b>Die Kontrolle K und die zuvor angesäuerte Probe P sehen gleich klar aus. Jetzt haben beide pH 7. Bilden sie auch gleich schnell Produkt?</div>'+choice(hypotheses,s.hyp)+primary('light','Lichtdurchlässigkeit messen →',s.hyp<0)+'<small>Deine Vermutung wird noch nicht bewertet. Überlege, welche Beobachtung für sie spricht.</small>'+controlHelp);
 }else if(!s.rate){
 task('Welche Messung fehlt?','<p>Bei K und P kommen jeweils <b>96 %</b> des Vergleichslichts an, bei H nur <b>48 %</b>. Damit hast du die unterschiedliche Klarheit in Zahlen ausgedrückt.</p><div class="notice"><small>Deine Vermutung</small><p>'+hypotheses[s.hyp]+'</p></div><p><b>Woran kannst du prüfen, ob E in P noch genauso schnell arbeitet wie in K?</b></p>'+choice(['Die Lichtdurchlässigkeit genauer messen.','Bei gleicher Substratkonzentration die anfängliche Produktbildung vergleichen.','Nur der trüben Probe mehr Substrat geben.'])+fb+'<div id="dn-next"></div>');
 }else if(s.step===1){
 task('Wie aktiv ist P im Vergleich zu K?','<p>Lies die Anfangsraten von K und P ab. Die Kontrolle ist dein Bezugswert. Ihre Aktivität entspricht 100 %. Die Prozentwerte in den Gefäßen beziehen sich weiterhin auf das Licht.</p><div class="notice"><small>Deine Vermutung</small><p>'+hypotheses[s.hyp]+'</p></div><label for="dn-ratio">Wie viel Prozent der Kontrollaktivität erreicht P? Runde auf eine Nachkommastelle.</label><form class="calculation" id="dn-calc"><input type="text" inputmode="decimal" id="dn-ratio" autocomplete="off" maxlength="12" placeholder="Wert"><span>%</span><button class="primary" type="submit">Prüfen</button></form>'+fb+mathHelp+'<div id="dn-next"></div>');
 $('calc').onsubmit=e=>{e.preventDefault();ratio()};
 $('ratio').oninput=()=>{$('fb').textContent='';$('next').innerHTML='';s.ratio=false}
 if(s.ratio){$('ratio').value='33,3';ratio()}
 }else{
 task('Was zeigen die Messwerte?','<p>Vergleiche die Messungen an frischen Parallelproben. Der Pfeil zeigt jeweils die Veränderung in 30 Minuten. T steht für die Lichtdurchlässigkeit, v für die Anfangsrate.</p>'+differences()+compareBtns()+'<small>Wähle den Zeitpunkt für die Abbildung. In der Ansicht nach 30 Minuten markiert der Strich am Balken den ersten Messwert.</small><p><b>Welche Aussage kannst du mit diesen Daten belegen?</b></p>'+choice(['Die Säureprobe erreicht wieder exakt ihre ursprüngliche Struktur.','P gewinnt bei unveränderter Klarheit einen Großteil der Aktivität zurück. H bleibt im Vergleich zur Kontrolle wenig aktiv.','Alle Enzymmoleküle in H sind dauerhaft entfaltet.'],s.verdict)+fb+'<div id="dn-next"></div>'+judgeHelp+(open?btn('compare','Weiter vergleichen','subtle'):''));
 if(s.verdict!==-1)judge(s.verdict)
 }
}
function ratio(){
 const raw=$('ratio').value.trim().replace(/\s*%$/,'').replace(',','.');
 if(!/^\d+(\.\d+)?$/.test(raw)){msg('Gib einen Zahlenwert ein, zum Beispiel mit Dezimalkomma.');return}
 if(+raw!==33.3){msg(+raw===96?'96 % ist die Transmission. Vergleiche die Werte der Balken unter den Gefäßen.':Math.abs(+raw-66.67)<.5?'Das entspricht ungefähr dem Verlust. Welcher Anteil bleibt von 100 % übrig?':Math.abs(+raw-.333)<.01?'Das ist ungefähr der Anteil als Dezimalzahl. Multipliziere ihn vor dem Runden mit 100.':+raw===300?'Du hast den Quotienten umgekehrt. Die kleinere Rate von P gehört in den Zähler.':Math.abs(+raw-33.333)<.5?'Runde das Ergebnis auf genau eine Nachkommastelle.':'Setze die 12 µmol/min der Kontrolle gleich 100 %. Wie groß ist der Anteil von 4 µmol/min?');return}
 R.querySelectorAll('details.help').forEach(el=>el.open=false);
 s.ratio=true;msg('<strong>Richtig · 33,3 % der Kontrolle</strong>'+(s.hyp===1?'Deine Vermutung passt zu den Daten. ':'Deine Vermutung war anders. Nun kannst du sie anhand der Raten korrigieren. ')+'P und K sind gleich klar. P bildet mit 4 statt 12 µmol/min nur ein Drittel so viel Produkt pro Minute. Das sagt noch nichts darüber aus, welcher Anteil der einzelnen Enzymmoleküle aktiv ist.',true);
 $('next').innerHTML='<div class="focus" style="margin-bottom:12px"><b>Erholt sich die Aktivität?</b>Die übrigen Parallelproben warten 30 Minuten bei pH 7 und 25 °C. Überlege vor dem zweiten Test, wie sich die Rate bei P entwickeln könnte.</div>'+primary('wait','Nach 30 min erneut messen →')
}
function judge(n){
 mark(n);s.verdict=n;s.judged=n===1;
 $('next').innerHTML='';
 if(!s.judged){msg(n===0?'11 µmol/min liegen nahe am Kontrollwert. Die Messung zeigt, was das Enzym leistet. Überlege, ob du die Lage der einzelnen Seitenketten aus dieser Rate ablesen kannst.':'H bildet weiterhin Produkt. Auch nach 30 Minuten ist die Rate niedrig. Was weißt du über spätere Zeitpunkte oder die genaue Form aller Moleküle?');return}
 msg('<strong>Die Funktion von P erholt sich weitgehend.</strong>Die Rate von P steigt von 4 auf 11 µmol/min bei konstant 96 % Transmission. Die Rate von H fällt von 3 auf 2 µmol/min. Die Probe wird trüber. Wie die Ketten räumlich angeordnet sind, haben wir dabei nicht gemessen.',true);
 $('next').innerHTML=primary('model','Mögliche Erklärung im Modell ansehen →')
}
function pick(n){
 mark(n);
 if(!s.light){s.hyp=n;R.querySelector('[data-act=light]').disabled=false;return}
 if(!s.rate){
 $('next').innerHTML='';
 if(n!==1){msg(n===0?'Transmission beschreibt, wie viel Licht durch die Lösung gelangt. Woran würdest du erkennen, wie schnell das Enzym arbeitet?':'Dann unterscheiden sich die Testbedingungen. Halte die Substratkonzentration für alle Proben gleich.');return}
 msg('<strong>Damit kannst du die Aktivität vergleichen.</strong>Alle Proben erhalten die gleiche Substratkonzentration. Das Gerät erfasst, wie schnell direkt danach Produkt entsteht. Der Blindwert ohne Enzym wird abgezogen. So erhältst du die Anfangsrate v.',true);
 $('next').innerHTML=primary('measure','Enzymaktivität messen →')
 }else judge(n)
}
function topModel(){if(innerWidth<=810||$('layout').getBoundingClientRect().top<0)$('layout').scrollIntoView({block:'start'})}
function mode(x){
 open=x;s=open?free:g;
 $('guided').setAttribute('aria-pressed',!open);$('free').setAttribute('aria-pressed',open);draw()
}
$('guided').onclick=()=>mode(false);$('free').onclick=()=>mode(true);
area.addEventListener('click',e=>{
 const b=e.target.closest('button[data-act]');if(!b)return;
 const a=b.dataset.act;
 if(a.startsWith('pick'))return pick(+a.slice(4));
 if(a==='explore'){free.model=false;free.step=1;mode(true);topModel();return}
 if(a==='guide'){mode(false);topModel();return}
 if(a==='reset'){if(open)free=fresh();else g=fresh();mode(open);topModel();return}
 if(a==='light'){s.light=true;s.step=1}
 if(a==='measure'){s.light=true;s.rate=true;s.step=1}
 if(a==='wait'){s.step=2;s.time=1;s.later=true}
 
 if(a.startsWith('time')){s.time=+a.slice(4);if(s.time)s.later=true;bench(s.time,true);log();R.querySelectorAll('[data-act^=time]').forEach((el,i)=>el.setAttribute('aria-pressed',i===s.time));if(open&&s.step!==2)draw(true);if(innerWidth<=810)topModel();return}
 if(a==='evaluate'){s.step=2;s.ratio=true}
 if(a==='compare'){s.judged=false;s.step=1;s.verdict=-1}
 if(a==='model'&&s.verdict===1){s.model=true;s.step=3;s.which=1;phase=0;turn=0}
 if(a==='results'){s.model=false;s.step=2}
 if(s.model&&a!=='model')return control(a);
 draw(a==='measure'||a==='wait');topModel()
});


const phases=['Vorher','Behandlung','Rückkehr','+ 30 min'];
const notes=[
['Die Kontrollprobe bleibt bei 25 °C und pH 7. Gezeigt ist eine mögliche Ausgangsfaltung.','Auch K wird umgefüllt und genauso lange aufbewahrt. Dabei bleiben Temperatur und pH-Wert konstant.','Die Anfangsrate beträgt 12 µmol/min. Die Transmission beträgt 96 %.','Beide Werte bleiben gleich. Kleine Änderungen der Struktur bleiben trotzdem möglich.'],
['Eine negativ geladene Carboxylatgruppe und eine positiv geladene Ammoniumgruppe können sich anziehen.','Bei pH 3 kann –COO⁻ ein Proton aufnehmen. Aus –COO⁻ wird –COOH. Die ionische Anziehung zu –NH₃⁺ entfällt an dieser Stelle.','Bei pH 7 kann die Carboxygruppe wieder ein Proton abgeben. Die ursprüngliche Faltung könnte sich langsamer einstellen. P ist klar, die Rate liegt bei 4 µmol/min.','Die Rate steigt auf 11 µmol/min. Eine teilweise Rückfaltung wäre eine Erklärung. Auch eine vorübergehende Hemmung könnte nachlassen.'],
['Zwei gefaltete Enzymmoleküle. Die gelben Bereiche liegen größtenteils im Inneren der jeweiligen Faltung.','Bei 70 °C können sich stabilisierende Wechselwirkungen wie Wasserstoffbrücken verändern. Unpolare Bereiche können zugänglich werden.','Freigelegte unpolare Bereiche verschiedener Ketten können sich zusammenlagern. Größere Verbände können Licht streuen. H lässt weniger Licht durch.','Die Probe ist trüber und wenig aktiv. Die Werte passen zu Aggregation. Sie belegen weder eine vollständige Entfaltung noch eine dauerhafte Inaktivierung.']
];
function explain(){
 L.innerHTML=bar('Mögliche Faltung','3D-Schema')+'<div class="model"><canvas id="dn-protein" width="1248" height="700" role="img"></canvas><div class="legend" id="dn-legend"></div></div><div class="padded stack"><div class="steps">'+phases.map((p,i)=>btn('phase'+i,p)).join('')+'</div><div class="tools">'+btn('play','Abspielen')+'<input type="range" min="0" max="3" step="0.01" value="0" id="dn-clock" aria-label="Zeit im Strukturmodell">'+btn('turn','↻ 30°','','aria-label="Modell um 30 Grad drehen"')+'</div><div class="actionrow"><small>Zum Drehen waagerecht ziehen.</small>'+btn('orient','Ansicht zurücksetzen','subtle')+'</div><div id="dn-note" class="readout"></div><div class="focus"><b>Vom Modell zur Funktion</b>Durch die Faltung können auch weit voneinander entfernte Abschnitte einer Kette gemeinsam das aktive Zentrum bilden. Verschieben sie sich, kann das Substrat schlechter binden oder ungünstig für die Reaktion liegen. Das kann die Rate senken, auch wenn die Lösung klar bleibt.</div><small>Die Darstellung zeigt eine mögliche Faltung. Das aktive Zentrum selbst ist hier nicht eingezeichnet. Abstände und Zeitverlauf sind schematisch.</small>'+transfer()+'</div>';
 task('Was könnte sich verändert haben?','<div class="actions">'+samples.map((a,i)=>btn('case'+i,a.id+' · '+a.name,'','aria-pressed="'+(s.which===i)+'"')).join('')+'</div><div id="dn-caseInfo"></div>'+conclusion()+(open?'':primary('explore','Proben frei vergleichen →')));
 $('draft').value=s.draft;
 $('draft').oninput=e=>{s.draft=e.target.value};
 const c=$('protein');c.onpointerdown=e=>{drag=[e.clientX,turn];c.setPointerCapture(e.pointerId)};
 c.onpointermove=e=>{if(drag){turn=drag[1]+(e.clientX-drag[0])*.012;paint()}};
 c.onlostpointercapture=c.onpointerup=c.onpointercancel=()=>{drag=null};
 $('clock').oninput=e=>{stop();phase=+e.target.value;paint()};
 caseInfo();paint()
}
function caseInfo(){
 modelGuide();
 $('legend').innerHTML='<span><i style="background:#66dfc4"></i>Polypeptidkette</span>'+(s.which===2?'<span><i style="background:#8ac2ff"></i>Zweite Kette</span><span><i style="background:#ffc761"></i>Unpolarer Bereich</span>':'<span><i style="background:#ffc761"></i>–NH₃⁺</span><span><i style="background:#86ceff"></i>–COO⁻ / –COOH</span>');
 R.querySelectorAll('[data-act^=case]').forEach((el,i)=>el.setAttribute('aria-pressed',i===s.which))
}
const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>clamp(x)**2*(3-2*clamp(x));
function stop(){clearInterval(anim);anim=0;drag=null;if($('clock'))L.querySelector('[data-act=play]').textContent='Abspielen'}
function control(a){
 if(a==='turn'){turn+=Math.PI/6;paint();return}
 if(a==='orient'){turn=0;paint();return}
 if(a==='play'){
 if(anim){stop();return}
 if(reduced()){phase=phase>=3?0:Math.floor(phase)+1;paint();return}
 if(phase>=3)phase=0;
 let last=performance.now();L.querySelector('[data-act=play]').textContent='Pause';
 anim=setInterval(()=>{const now=performance.now();phase=Math.min(3,phase+Math.min(80,now-last)/3800);last=now;paint();if(phase>=3)stop()},33);return
 }
 stop();
 if(a.startsWith('phase'))phase=+a.slice(5);
 if(a.startsWith('case')){s.which=+a.slice(4);phase=turn=0;caseInfo();if(innerWidth<=810)topModel()}
 paint()
}
function paint(){
 const cv=$('protein');if(!cv)return;
 const ctx=cv.getContext('2d');ctx.setTransform(2,0,0,2,0,0);ctx.clearRect(0,0,624,350);
 const heat=s.which===2,acid=s.which===1,part=Math.min(3,Math.floor(phase+.45));
 const unfold=acid?.69*ease((phase-.25)/.75)-.16*ease(phase-1)-.49*ease(phase-2):heat?.76*ease(phase):0;
 const proton=acid&&phase>=.35&&phase<1.55,objects=[],labels=[];
 const C=Math.cos,S=Math.sin;
 function project([x,y,z]){
 const a=x*C(turn)+z*S(turn),b=z*C(turn)-x*S(turn),k=900/(900-b);
 return [312+a*k,172+y*k,b,k]
 }
 function line(a,b,r,color){
 const p=project(a),q=project(b);
 objects.push({d:(p[2]+q[2])/2,draw(){
 ctx.lineCap='round';
 for(const [w,lit,offset] of [[r+1.6,18,0],[r,32,0],[r*.78,47,-.09],[r*.44,64,-.21],[r*.17,77,-.32]]){
 ctx.lineWidth=w*(p[3]+q[3]);ctx.strokeStyle='hsl('+color+',58%,'+(lit+Math.max(-9,Math.min(8,p[2]*.12)))+'%)';
 ctx.beginPath();ctx.moveTo(p[0],p[1]+offset*r);ctx.lineTo(q[0],q[1]+offset*r);ctx.stroke()
 }
 }})
 }
 function bead(location,r,clr,label){
 const p=project(location);r*=p[3];
 objects.push({d:p[2]+r,draw(){
 let gr=ctx.createRadialGradient(p[0]-.32*r,p[1]-.38*r,0,p[0],p[1],r);
 gr.addColorStop(0,'#fff');gr.addColorStop(.4,clr);gr.addColorStop(1,clr==='#ffcb6a'?'#ad5c15':'#325d98');
 ctx.fillStyle=gr;ctx.beginPath();ctx.arc(p[0],p[1],r,0,Math.PI*2);ctx.fill()
 }});
 if(label)labels.push([p,label]);
 }
 function chain(index){
 const side=index===0?-1:1,fac=heat?.59:1;
 const spread=heat?side*(151-32*ease(phase-1)):0;
 function map(p){return [spread+p[0]*fac,p[1]*fac+8,p[2]*fac]}
 function arm(a){
 const ang=a*unfold,rot=([x,y,z])=>map([a*59+(x-a*59)*C(ang)-(y-55)*S(ang),55+(x-a*59)*S(ang)+(y-55)*C(ang),z]);
 const pts=[];
 for(let j=0;j<=110;j++){
 let t=j/110,b=5.5*Math.PI*t;
 pts.push(rot([a*(59+39*Math.sin(t*Math.PI)+26*S(b)),55-138*t+13*S(b),26*C(b)]))
 }
 const anchor=rot([a*55,-28,20]),near=rot([a*21,-37,25]);
 pts.push(rot([a*56,-99,-24]),rot([a*25,-73,-8]),anchor);
 if(!heat){
 line(anchor,near,5,170);bead(near,13,a<0?'#ffcb6a':'#96d8ff',a<0?'–NH₃⁺':proton?'–COOH':'–COO⁻')
 }else if(a===-side){
 const center=rot([a*(74+67*ease(phase)), -43, 18]);
 line(pts[88],center,5,40);
 for(let j=0;j<4;j++)bead([center[0]+Math.cos(j*1.57)*6,center[1]+Math.sin(j*1.57)*7,center[2]+3],8,'#ffcb6a')
 }
 return pts
 }
 const pts=arm(-1).reverse();
 for(let i=1;i<90;i++){const t=i/90;pts.push(map([-59+118*t,55+44*S(Math.PI*t)+15*S(4*Math.PI*t),26*C(4*Math.PI*t)]))}
 pts.push(...arm(1));
 for(let j=1;j<pts.length;j++)line(pts[j-1],pts[j],fac*9.5,index?210:168)
 }
 chain(0);if(heat)chain(1);
 objects.sort((a,b)=>a.d-b.d);objects.forEach(o=>o.draw());
 if(!heat){
 if(!proton&&unfold<.15){
 ctx.strokeStyle='#ffefa5';ctx.lineWidth=2;ctx.setLineDash([4,4]);ctx.beginPath();ctx.moveTo(...labels[0][0].slice(0,2));ctx.lineTo(...labels[1][0].slice(0,2));ctx.stroke();ctx.setLineDash([])
 }
 labels.forEach(([p,str],j)=>{
 const x=j?522:102,y=45;
 ctx.strokeStyle='#e2f6f7';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(x,y+14);ctx.stroke();
 ctx.fillStyle='#102e38';ctx.fillRect(x-54,y-17,108,33);ctx.fillStyle=j?'#ace0ff':'#ffce87';ctx.font='bold 22px -apple-system, sans-serif';ctx.textAlign='center';ctx.fillText(str,x,y+8)
 })
 }
 ctx.font='600 17px -apple-system,sans-serif';ctx.textAlign='center';ctx.fillStyle='#c2e6df';ctx.fillText(heat?phase<.55?'Zwei gefaltete Ketten':phase<1.45?'Unpolare Bereiche werden zugänglich':phase<1.9?'Die Ketten nähern sich':'Kontakt zwischen unpolaren Bereichen':proton?'Carboxygruppe protoniert':unfold<.15?'Ionische Anziehung möglich':'Geladene Gruppen auf Abstand',312,326);
 $('clock').value=phase;if($('note').dataset.scene!==s.which+'-'+part){$('note').dataset.scene=s.which+'-'+part;$('note').innerHTML='<b>'+samples[s.which].name+' · '+phases[part]+'</b>'+notes[s.which][part]}cv.setAttribute('aria-label',samples[s.which].name+' · '+notes[s.which][part]);
 L.querySelectorAll('[data-act^=phase]').forEach((b,i)=>b.setAttribute('aria-pressed',i===part));
 if(reduced())L.querySelector('[data-act=play]').textContent='Einzelschritt'
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});



draw();
return {suspend:stop};
}
