(async()=>{
'use strict';
const r=await grundlagen.routen(),{id,title,goal,tasks}=lektion;
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],kurs=$('#kurs');
function sperre(){kurs.hidden=true;$('#hinweis').hidden=false;$('#hinweis').textContent='Dieses Kapitel oder diese Aufgabe ist nicht verfügbar.'}
if(!r.offen(id))return sperre();
const num=i=>id+'-'+String(i+1).padStart(2,'0');
const sub=n=>String(n).replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[d]);
const normal=s=>s.trim().replace(/[₀-₉]/g,c=>'₀₁₂₃₄₅₆₇₈₉'.indexOf(c));
const gcd=(a,b)=>b?gcd(b,a%b):a;
const elements='H Wasserstoff,N Stickstoff,O Sauerstoff,C Kohlenstoff,Co Cobalt,Na Natrium,K Kalium,Mg Magnesium,Ca Calcium,Al Aluminium,Fe Eisen,Cu Kupfer,Zn Zink,Ag Silber,F Fluor,Cl Chlor,Br Brom,I Iod,S Schwefel,P Phosphor';
const ions=[
 [1,'Na Natrium,K Kalium,NH₄ Ammonium,Ag Silber'],
 [2,'Mg Magnesium,Ca Calcium,Fe Eisen(II),Cu Kupfer(II),Zn Zink'],
 [3,'Al Aluminium,Fe Eisen(III)'],
 [-1,'F Fluorid,Cl Chlorid,Br Bromid,I Iod,OH Hydroxid,NO₃ Nitrat,HCO₃ Hydrogencarbonat,HSO₄ Hydrogensulfat,H₂PO₄ Dihydrogenphosphat,CH₃COO Acetat'],
 [-2,'O Oxid,S Sulfid,CO₃ Carbonat,SO₃ Sulfit,SO₄ Sulfat,HPO₄ Hydrogenphosphat'],
 [-3,'PO₄ Phosphat']
].flatMap(([z,s])=>s.split(',').map(p=>{const [f,name]=p.split(' ');return {z,f,name,ion:f+['','','²','³'][Math.abs(z)]+(z>0?'⁺':'⁻')}}));
const options=a=>a.map((v,i)=>`<option value="${i}">${v}</option>`).join('');
const amount=(label,k)=>`<label>${label} <input class="amount" inputmode="numeric" id="${k}" value="1"></label>`;
const count=v=>/^[1-9]\d?$/.test(v.trim())?Number(v):0;
const error='Gib in jedes Zahlenfeld eine ganze Zahl von 1 bis 99 ein.';
function vielfaches(v,target){
 const parts={KBr:['K','Br',1,1],MgCl2:['Mg','Cl',1,2],CaO:['Ca','O',1,1],Al2O3:['Al','O',2,3],'Mg(NO3)2':['Mg','(NO3)',1,2],'Ca3(PO4)2':['Ca','(PO4)',3,2],'(NH4)2SO4':['(NH4)','(SO4)',2,1]}[target];
 if(!parts)return false;
 const [a,b,x,y]=parts;
 return Array.from({length:98},(_,i)=>i+2).some(n=>v===a+(x*n)+b+(y*n))
}
const zusatz=lektion.material?['Molares Volumen · Vₘ = V/n bei gleichem p und T','Ideales Gas · pV = nRT','Gaskonstante · R ≈ 8,314462618 kPa·L/(mol·K)','Druck · 1 kPa = 10 hPa = 1000 Pa','Temperatur · T/K = ϑ/°C + 273,15','Massenanteil · w = m(Stoff)/m(Lösung)']:[];
const kurz=`<details class="panel" id="karte"><summary>Kurzkarte · Einheiten und Formeln</summary><label>Begriff oder Einheit suchen <input id="such" type="search"></label><div class="pairs">${['Volumen · 1 L = 1000 mL = 1 dm³','Masse · 1 g = 1000 mg','Stoffmenge · 1 mol = 1000 mmol = 10⁶ µmol','Molare Masse · M = m/n in g/mol','Masse · m = nM in g','Stoffmenge · n = m/M in mol','Teilchenzahl · N = n · N<sub>A</sub>','Avogadro-Konstante · N<sub>A</sub> ≈ 6,022 · 10²³ mol⁻¹','Konzentration · c = n/V in mol/L','Dichte · ρ = m/V in g/mL',...zusatz].map(t=>'<span>'+t+'</span>').join('')}</div></details>`;
const cards=`<details class="panel" id="karte"><summary>Nachschlagen · Symbole, Namen und Ladungen</summary>
<label>Name oder Formel suchen <input type="search" id="such" placeholder="z. B. Sulfat oder SO4"></label>
<h3>Elementsymbole</h3><div class="pairs">${elements.split(',').map(x=>{let [a,b]=x.split(' ');return '<span><b>'+a+'</b>'+b+'</span>'}).join('')}</div>
<h3>Ionen im Überblick</h3><div class="pairs">${ions.map(x=>`<span><b>${x.ion}</b> ${x.name}</span>`).join('')}</div>
<p>O²⁻ steht hier für einen Baustein im Gitter. In Wasser reagiert es zu Hydroxid-Ionen.</p><h3>In wässriger Lösung</h3><div class="pairs"><span><b>H₃O⁺</b> Oxonium</span></div>
<p>Elementare Moleküle unter üblichen Bedingungen · H₂, N₂, O₂, F₂, Cl₂, Br₂, I₂</p>
<p>Zahlwörter · mono (1), di (2), tri (3), tetra (4), penta (5). Vor „oxid“ entfällt bei pentoxid das a.</p>
<p>Typische Bindungszahlen in einfachen neutralen Molekülen · H 1, O 2, N 3, C 4. Bis zur vollen Außenschale fehlen diesen Atomen im einfachen Modell entsprechend viele Elektronen. Bindungspaare werden gemeinsam genutzt.</p></details>`;
// Rückwege verbinden jeweils die zum Auftrag passende Teilfertigkeit.
const verweise={
 B02:['03-01','03-10','03-08','03-10','04-14','03-07','04-12','04-08','03-12','03-09','04-19','03-08'],
 B03:['02-01','04-01','04-09','04-03','04-09','04-02','04-20','02-12','04-11','02-04','02-07','02-09'],
 B04:['03-02','03-02','02-06','03-12','03-06','02-07','03-02','02-08','03-05','03-01','03-09','02-07','02-01','02-05','03-06','02-07','02-08','02-01','02-11','03-07']
};
const zweck={
 B02:[
 'Du erkennst an der Ladung, welche Ionen sich ausgleichen können.',
 'Du liest ein Elementsymbol und setzt die richtige Ladung daran.',
 'Du erkennst, welche Atome zusammen ein Ion bilden.',
 'Du vermeidest eine Verwechslung, die die Sauerstoffbilanz verändern würde.',
 'Du verbindest einen Salznamen mit dem kleinsten Ionenverhältnis.',
 'Du bestimmst aus einer Ladung, wie viele Gegenionen nötig sind.',
 'Du unterscheidest eine neutrale Gruppe von der kleinsten Verhältnisformel.',
 'Du nutzt gemeinsame Vielfache, wenn sich die Ladungen nicht direkt teilen lassen.',
 'Du schreibst mehrere identische Ionen so, dass beim Zählen kein Atom verloren geht.',
 'Du kombinierst Ladungsausgleich und Gruppenindex in einer Salzformel.',
 'Du bestimmst aus der Salzformel, welches Eisen-Ion beteiligt ist.',
 'Du findest einen Ladungsfehler und grenzt zwei ähnliche Salznamen ab.'],
 B03:[
 'Du erkennst, wann Großschreibung die Stoffart verändert.',
 'Du unterscheidest Teilchenzahl und Anzahl gebundener Atome.',
 'Du zählst auch Atome, hinter denen keine Zahl steht.',
 'Du übersetzt Tiefzahlen in die Sprache der Stoffnamen.',
 'Du ordnest ein Zahlwort dem richtigen Element zu.',
 'Du nutzt Bindungszahlen als Kontrolle einer Molekülformel.',
 'Du erkennst, welche Atome ein Gruppenindex vervielfacht.',
 'Du hältst Ionenzahl, Atomzahl und Ladung auseinander.',
 'Du überprüfst die Atomzahl auch bei verschachtelten Faktoren.',
 'Du bestimmst die Gesamtladung mehrerer Teilchen.',
 'Du prüfst, was ein gekürztes Verhältnis über ein Molekül aussagt.',
 'Du vergleichst zwei Schreibweisen durch eine vollständige Teilchenbilanz.'],
 B04:[
 'Du bestimmst den Ausgangsbestand für eine Reaktionsbilanz.',
 'Du überträgst eine Teilchenzahl auf alle Atome der Formel.',
 'Du findest die beiden Chlorzahlen, die ausgeglichen werden müssen.',
 'Du vermeidest Zählfehler bei mehratomigen Ionen.',
 'Du gleichst eine Gleichung aus, ohne den Stoff zu ändern.',
 'Du leitest aus der Sauerstoffzahl den Metallbedarf ab.',
 'Du verknüpfst zwei Elementbilanzen zu einem Verhältnis.',
 'Du nutzt gemeinsame Vielfache, wenn eine Seite eine ungerade Atomzahl enthält.',
 'Du bestimmst den Sauerstoffbedarf aus zwei Produkten.',
 'Du prüfst, wie viele Sauerstoffatome auf Kohlenstoffmonoxid übergehen.',
 'Du vereinfachst eine Bilanz und kontrollierst sie danach unabhängig.',
 'Du erkennst gleichwertige Reaktionsverhältnisse.',
 'Du wechselst zwischen elementarem Halogen und Salzbaustein.',
 'Du überträgst den Lösungsweg auf ein anderes Halogen.',
 'Du leitest aus der Zerlegung das Verhältnis der entstehenden Gase ab.',
 'Du prüfst, wann keine zusätzlichen Faktoren nötig sind.',
 'Du erkennst eine falsche Produktformel trotz passender Atomzahlen.',
 'Du verfolgst die Ladung beim Übergang vom gelösten Ion zum Feststoff.',
 'Du entdeckst eine unvollständige Teilgleichung durch die Ladungsbilanz.',
 'Du erklärst den Säurebedarf und zeigst, welche Ionen tatsächlich reagieren.']
};
const zahl=s=>{
 const m=s.trim().replace(/−/g,'-').replace(/([⁺⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g,(_,p)=>'^'+[...p].map(c=>'+-0123456789'['⁺⁻⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)]).join('')).match(/^([+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+))(?:\s*(?:[eE]|[·×*x]\s*10\s*\^)\s*([+-]?\d+))?$/);
 if(!m)return NaN;
 const x=Number(m[1].replace(',','.')+'e'+(m[2]||0));
 return Number.isFinite(x)&&(x!==0||!/[1-9]/.test(m[1]))?x:NaN
};
const fmt=x=>x.toLocaleString('de-DE',{maximumSignificantDigits:6,useGrouping:false});
const numfield=([unit])=>unit?`<div class="bar"><label>Kontrollwert · ${unit} <input data-f="fieldZahl" autocomplete="off"></label><button class="numeric">Zahl prüfen</button></div><output hidden></output>`:'';
// Faktoren relativ zur Basiseinheit der jeweiligen Größenart.
const gruppen=[
 {Pa:1,hPa:100,kPa:1000,bar:100000},
 {'L/mol':1,'mL/mol':.001,'dm³/mol':1,'m³/mol':1000,'mL/mmol':1},
 {g:1,kg:1000,mg:.001,µg:1e-6},
 {L:1,l:1,mL:.001,ml:.001,'cm³':.001,'dm³':1,'m³':1000,µL:1e-6},
 {mol:1,mmol:.001,µmol:1e-6},
 {'mol/L':1,'mol/l':1,'mmol/mL':1,'mmol/L':.001,'µmol/L':1e-6},
 {'g/L':1,'mg/L':.001,'mg/mL':1,'g/mL':1000,'kg/L':1000,'kg/m³':1},
 {'g/mol':1,'kg/mol':1000,'mg/mmol':1}
];
function messwert(raw,unit){
 const eingabe=raw.trim().replace(/μ/g,'µ'),x=zahl(eingabe);
 if(Number.isFinite(x))return x;
 const g=gruppen.find(g=>Object.hasOwn(g,unit))||{[unit]:1};
 for(const k of Object.keys(g).sort((a,b)=>b.length-a.length)){
  if(eingabe.endsWith(k)){
   const v=zahl(eingabe.slice(0,-k.length));
   if(Number.isFinite(v)){
    const result=v*(g[k]/g[unit]);
    return result===0 && v!==0 ? NaN : result
   }
  }
 }
 return NaN
}
function pruefen(a,[unit,y]){
 if(!unit)return;
 const f=a.querySelector('[data-f=fieldZahl]'),out=a.querySelector('output');
 f.addEventListener('input',()=>out.hidden=true);
 a.querySelector('.numeric').onclick=()=>{
 const x=messwert(f.value,unit),diff=Math.abs(x-y),step=y===0?0:10**(Math.floor(Math.log10(y))-2);
 const passt=Number.isFinite(x)&&(y===0?x===0:x>0&&(diff<=y*1e-12||Array.from({length:10},(_,i)=>step/10**i).some(d=>Math.abs(x-Math.round(y/d+Number.EPSILON*(y/d))*d)<=y*1e-12)));
 window.lernabschluss?.proof(a,f,passt);
 out.hidden=false;
 out.textContent=!f.value.trim()?'Trage zuerst eine Zahl ein.':!Number.isFinite(x)?'Prüfe Zahlenformat und Einheit. Versuche nur die Zahl in der angegebenen Einheit.':y===0?(x===0?'Der Zahlenwert passt. Vergleiche Einheit und Begründung selbst.':'Prüfe, ob beide Edukte genau im erforderlichen Verhältnis vorliegen.'):x<=0?'In dieser Aufgabe ist der Wert positiv.':passt?'Der Zahlenwert passt. Vergleiche Einheit und Begründung selbst.':Math.abs(Math.abs(Math.log10(x/y))-3)<.002?'Prüfe den Faktor 1000 und die Zieleinheit.':'Prüfe Bezugsgröße, Einheit und Rechenweg.'
 }
}
const eingabe=(id,name,v)=>`<label>${name} <input class="amount" id="${id}" value="${v}"></label>`;
const menu=(id,name,values)=>`<label>${name} <select id="${id}">${values.map(v=>'<option>'+v+'</option>').join('')}</select></label>`;
const wert=k=>document.getElementById(k).value;
const lesen=k=>zahl(wert(k));
const positiv=(...xs)=>xs.every(x=>Number.isFinite(x)&&x>0);

function task([afb,min,ziel,q,h1,h2,sol,alt,form,eq,purpose,control],i){
 const next=['B'+(lektion.links || verweise[id])[i],'Passende Übung'],other=next[0].slice(0,3);
 const grafik=lektion.abbildung?.(i)||'';
 const key=num(i),link=r.link(other,next[0],{modul:'00',id,aufgabe:key,phase:'ueben'});
 return `<article id="${key}" tabindex="-1"><div class="meta">${key} · ${title} · AFB ${afb} · ${min} min</div>
 <h3>${lektion.titel?.[key] || ziel}</h3><p class="ziel">${purpose || zweck[id][i]}</p>${id==='B11'&&q.includes('<table')?'<p>'+q.replace('<table','</p><table'):'<p>'+q+'</p>'}
 ${control?numfield(control):""} ${form?`<div class="bar"><label>Formel${i===11?' zu a)':''} <input data-f="fieldFormel" autocomplete="off"></label><button class="check">Formel prüfen</button></div><output hidden></output>`:''}
 ${eq?lektion.felder(eq):''}
 <label>Dein Lösungsweg${id==='B11'?' · Begründe zuerst deinen Ansatz.':''}<textarea rows="3" data-f="fieldWeg"></textarea></label>
 <details><summary>Hilfe 1 · Einstieg</summary>${h1}<details><summary>Hilfe 2 · Nächster Schritt</summary>${h2}</details></details>
 <details class="answer"><summary>Musterlösung und Vergleich</summary><p>${sol}</p>${grafik}<p>Auch möglich · ${alt}.</p></details>
 <div class="printsol"><strong>Musterlösung</strong> · ${sol}${grafik} Auch möglich · ${alt}.</div>
 <details><summary>Eigene Notiz</summary><label>Was merkst du dir?<textarea rows="2" data-f="note"></textarea></label></details>
 <div class="bar"><label><input type="checkbox" data-f="done"> Bearbeitet</label><a href="#inhalt">Kapitelanfang ↑</a>
 ${link==='index.html'?'':`<a class="cross" href="${link}">${next[1]} · ${next[0]} →</a>`}</div></article>`
}
kurs.innerHTML=`<section class="hero"><div class="meta">Grundlagen · ${id}</div><h1>${title}</h1><p>${goal}</p>
<progress max="${tasks.length}" value="0" aria-label="Bearbeitete Aufgaben"></progress> <span id="stand"></span>
<div class="bar"><button id="lernen">Verstehen</button><button id="nach">Nachschlagen</button><button id="zum-check">Schnellcheck</button><button id="start">Üben ↓</button></div></section>
<section class="panel" id="lernenText" tabindex="-1">${lektion.text}</section>
${lektion.begriffe ? `<details class="panel" id="karte"><summary>Kurzkarte · Fachbegriffe</summary><label>Begriff suchen <input id="such" type="search"></label><div class="pairs">${lektion.begriffe.map(t=>'<span>'+t+'</span>').join('')}</div></details>` : lektion.links?kurz:cards}<section class="panel" id="modell"></section>
<section id="schnellcheck" aria-label="Schnellcheck" hidden><div data-check-host></div></section>
<div class="panel"><h2>Selbst üben</h2><p>Vergleiche deinen Weg mit der Musterlösung. Begründungen prüfst du selbst. ${lektion.begriffe?'Zeichne auf Papier und notiere hier deine Begründung oder Kontrollzahlen.':lektion.links?'Ohne Einheit gilt die angezeigte Einheit. Du kannst sie auch mitschreiben, etwa 25 mL oder gleichwertig 0,025 L. Komma, Punkt, 1,23e-4 oder 1,23 · 10⁻⁴ sind möglich. Runde erst am Ende auf mindestens drei gültige Ziffern oder nutze den ungerundeten Wert.':'Bei Formeln kannst du Tiefzahlen als normale Ziffern eingeben.'}</p>
<div class="bar"><button id="ohne">Aufgaben drucken</button><button id="mit">Mit Lösungen drucken</button></div>
<nav class="bar" aria-label="Aufgaben">${tasks.map((_,i)=>`<a href="#${num(i)}">${num(i)}</a>`).join('')}</nav></div>
${id==='B09'?'<p class="druckmodell">Rechne mit vollständigem Umsatz bis zur Begrenzung ohne Nebenreaktionen. Runde erst das Ergebnis auf mindestens drei gültige Ziffern.</p>':''}${lektion.material?`<p class="vorgabe">${lektion.material}</p>`:""}<div data-pane="ueben">${tasks.map(task).join('')}</div>
<div class="bar"><a href="index.html">← Zum Lernweg</a>${['B01','B02','B03','B04','B05','B06','B07','B08','B09','B10','B11','B12','B13','B14','B15','B16','B17','B18','B19','B20','B21'].filter(k=>k!==id&&r.offen(k)).map(k=>`<a href="${r.seite(k)}">${k} öffnen →</a>`).join('')}</div>`;
const back=r.rueckweg();
if(back!=='index.html'){
 const start=back.split('#')[1];
 const ort=start==='bilanzweg'?'zum Gleichungsweg':/^D[1-9]\d*$/.test(start)?'zum Selbstcheck '+start:
   start.startsWith('blatt')?'zum Lernzettel '+start.slice(-1):back.startsWith('../')?'zur Säure-Base-Aufgabe '+start:'zur Aufgabe '+start;
 $('#back').href=back;
 $('#back').textContent='← Zurück '+ort;
 const ziel=location.hash.slice(1);
 if(r.aufgaben(id).includes(ziel)){
   const a=$('#back').cloneNode(true);
   a.removeAttribute('id');
   a.className='quelle noprint';
   document.getElementById(ziel).querySelector('.meta').after(a);
 }
}
function stand(){
 const done=all('[data-f=done]:checked').length;
 $('progress').value=done;$('#stand').textContent=done+' von '+tasks.length+' bearbeitet';
 all('article').forEach(a=>{$('a[href="#'+a.id+'"]').textContent=(a.querySelector('[data-f=done]').checked?'✓ ':'')+a.id})
}
all('article').forEach((a,i)=>{
 const s=r.speicher(id,a.id);
 for(const f of a.querySelectorAll('[data-f]')){
  let key=f.dataset.f,prop=key==='done'?'checked':'value';
  f[prop]=s.lesen(key)??(prop==='checked'?false:'');
  f.oninput=()=>{
   const lk=window.lernabschluss;
   lk?.edit(0,a.id);
   if(key.startsWith('field') && key!=='fieldWeg') lk?.proof(a,f.closest('.bil')||f,false);
   s.sichern(key,f[prop]);if(key==='done')stand();if(key==='fieldFormel')a.querySelectorAll('output').forEach(o=>o.hidden=true)}
 }
 const btn=a.querySelector('.check'),f=a.querySelector('[data-f=fieldFormel]');
 if(btn)btn.onclick=()=>{
  const out=a.querySelector('output'),v=normal(f.value),target=normal(tasks[i][8]);
  window.lernabschluss?.proof(a,f,!!v && v===target);
  out.hidden=false;out.textContent=!v?'Trage zuerst eine Formel ein.':v===target?'Die Formel stimmt. Prüfe deinen Lösungsweg selbst.':vielfaches(v,target)?'Neutral, aber kürzbar. Teile beide Ionenanzahlen durch ihren größten gemeinsamen Teiler.':/[()]/.test(target)&&!v.includes('(')?'Prüfe die Klammer um das mehrfach benötigte Ion.':'Prüfe Großbuchstaben, Reihenfolge und Indizes. Gib nur die gesuchte Formel ein.'
 };
 if(tasks[i][11])pruefen(a,tasks[i][11]);
 if(tasks[i][9])lektion.binden(a,tasks[i][9],count,error,gcd)
});
stand();
$('#lernen').onclick=()=>{$('#lernenText').focus();$('#lernenText').scrollIntoView()};
$('#nach').onclick=()=>{$('#karte').open=true;$('#such').focus()};
$('#zum-check').onclick=()=>{location.hash='#schnellcheck';route()};
$('#start').onclick=()=>{location.hash=num(0);route()};
$('#such').oninput=e=>{
 const clean=x=>normal(x).replace(/−/g,'-').replace(/[²³⁺⁻]/g,c=>'23+-'['²³⁺⁻'.indexOf(c)]).replace(/[\s^]/g,'').toLowerCase();
 for(const x of all(lektion.material?'#karte .pairs span':'.pairs span'))x.hidden=!clean(x.textContent).includes(clean(e.target.value))
};
for(const k of ['mit','ohne'])$('#'+k).onclick=()=>{kurs.classList.toggle('solutions',k==='mit');window.print()};
window.addEventListener('afterprint',()=>kurs.classList.remove('solutions'));
const box=$('#modell');
if(id==='B02'){
 const list=z=>options(ions.filter(x=>x.z*z>0).map(x=>x.ion+' · '+x.name));
 box.innerHTML=`<h2>Wann gleichen sich die Ladungen aus?</h2><p>Wähle die Ionen, ändere ihre Anzahlen und vergleiche die Streifen. Ein Zeichen entspricht einer Elementarladung.</p>
 <div class="bar"><label>Kation <select id="pos">${list(1)}</select></label>${amount('Anzahl Kationen','p')}</div>
 <div class="bar"><label>Anion <select id="neg">${list(-1)}</select></label>${amount('Anzahl Anionen','m')}</div>
 <output id="sum"></output><button id="show">Verhältnisformel anzeigen</button><p id="result"></p>
 <small>Reines Zählmodell. Es sagt nicht voraus, ob sich ein solches Salz herstellen oder lösen lässt.</small>`;
 const show=()=>{
  const a=ions.filter(x=>x.z>0)[$('#pos').value],b=ions.filter(x=>x.z<0)[$('#neg').value],p=count($('#p').value),m=count($('#m').value),g=gcd(p,m),sum=p*a.z+m*b.z;
  const piece=(x,n)=>n===1?x.f:(/[A-Z].*[A-Z]/.test(x.f)?'('+x.f+')':x.f)+sub(n);
  $('#result').textContent='';$('#show').disabled=!p||!m||!!sum;
  $('#sum').innerHTML=!p||!m?error:`${p} · (+${a.z}) + ${m} · (−${-b.z}) = ${sum}<br><span class="stripe">${'+'.repeat(p*a.z)}<br>${'−'.repeat(-m*b.z)}</span><br>${sum?'Noch nicht neutral. Fehlende '+(sum>0?'negative':'positive')+' Ladungseinheiten · '+Math.abs(sum):g>1?'Neutral, aber kürzbar durch '+g+'.':'Neutral im kleinsten Verhältnis.'}`;
  $('#show').onclick=()=>$('#result').textContent='Kleinste Verhältnisformel im Modell · '+piece(a,p/g)+piece(b,m/g)
 };
 $('#neg').value=1;box.oninput=show;show()
}else if(id==='B03'){
 const cases=[['Al₂(SO₄)₃',0,{Al:[2,1],S:[1,3],O:[4,3]},'SO₄'],['SO₄²⁻',-2,{S:[1,1],O:[4,1]},'SO₄'],['Ca(NO₃)₂',0,{Ca:[1,1],N:[1,2],O:[3,2]},'NO₃'],['Ca(OH)₂',0,{Ca:[1,1],O:[1,2],H:[1,2]},'OH'],['(NH₄)₂CO₃',0,{N:[1,2],H:[4,2],C:[1,1],O:[3,1]},'NH₄']];
 box.innerHTML=`<h2>Zählfenster</h2><div class="bar"><label>Formel <select id="fall">${options(cases.map(c=>c[0]))}</select></label><label>Element oder Gruppe <select id="teil"></select></label>${amount('Vorfaktor','faktor')}</div><output id="sum"></output>`;
 const show=()=>{
  const [form,z,parts,group]=cases[$('#fall').value],factor=count($('#faktor').value);
  if($('#teil').dataset.form!==form){$('#teil').innerHTML=options([...Object.keys(parts),group]);$('#teil').dataset.form=form}
  const el=$('#teil').selectedOptions[0].textContent,[a,b]=parts[el]||[1,parts[group[0]][1]];
  $('#sum').textContent=factor?`${factor} × ${form} · Für ${el} gilt (Vorfaktor × Gruppenanzahl × Anzahl darin) = ${factor} × ${b} × ${a} = ${factor*b*a}. Gesamtladungszahl = ${factor} × (${z}) = ${factor*z}.`:error
 };box.oninput=show;show()
}else if(id==='B04')lektion.modell(box,count,error,gcd);
else lektion.modell(box,{eingabe,menu,wert,lesen,positiv,fmt});
if(typeof startTrainer==='function')startTrainer(lektion,{messwert,count,gcd});
function route(){
 kurs.hidden=false;$('#hinweis').hidden=true;
 const quick=$('#schnellcheck');
 quick.hidden=location.hash!=='#schnellcheck';
 if(!quick.hidden){
   if(location.pathname!==new URL(r.seite(id),location.href).pathname||!r.offen(id))return sperre();
   SommerCheck.mount(quick.firstElementChild,id,'#'+num(0),()=>{location.hash='inhalt';$('#lernen').click()});
   quick.tabIndex=-1;quick.focus({preventScroll:true});quick.scrollIntoView({block:'start'});return;
 }
 if(location.hash==='#inhalt'){$('#inhalt').focus();return}
 if(!r.oeffnen(id))sperre()
}
window.addEventListener('hashchange',route);route();
})();
