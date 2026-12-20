'use strict';
// Varianten besitzen weder Aufgaben-IDs noch Speicherfelder.
// Datenstand 1. Der Zahlensatz und die Auswahl bestimmen den ganzen Fall.
function startTrainer(lesson,{messwert,count,gcd}){
const id=lesson.id, templates=[];
function add(name,build){templates.push({name,build})}
const dec=(x,n=10)=>Number(x.toFixed(n)).toString().replace('.',',');
const fixed=(x,n)=>(Math.round((x+x*Number.EPSILON)*10**n)/10**n).toFixed(n).replace('.',',');
const sel=(a,i)=>a.map((v,k)=>`<option value="${k}" ${i===k?'selected':''}>${v}</option>`).join('');
const choose=(label,items,answer,way)=>({label,items,answer,way});
const qty=(label,unit,y,d,way,follow)=>({label,unit,y,d,way,follow});
const ratioData=[
 ['Aluminiumchlorid',['Al','Cl₂','AlCl₃'],[2,3,2]],
 ['Wasser',['H₂','O₂','H₂O'],[2,1,2]],
 ['Propan',['C₃H₈','O₂','CO₂','H₂O'],[1,5,3,4]],
 ['Neutralisation',['Ca(OH)₂','HCl','CaCl₂','H₂O'],[1,2,1,2]],
 ['Magnesium',['Mg','H₃O⁺','Mg²⁺','H₂','H₂O'],[1,2,1,1,2]],
 ['Ammoniak',['N₂','H₂','NH₃'],[1,3,2]]
];
const eq=(f,v)=>f.map((s,i)=>(i===2?' → ':i?' + ':'')+(v[i]===1?'':v[i]+' ')+s).join('');
function sums(data,v){
 const [cut,...items]=data;
 return [...new Set(items.flatMap(x=>Object.keys(x[1]))),'Ladung'].map(a=>{
  const z=[0,0];
  items.forEach(([,atoms,q=0],i)=>z[+(i>=cut)]+=v[i]*(a==='Ladung'?q:atoms[a]||0));
  return [a,...z]
 })
}
const balanceText=rows=>rows.map(([a,l,r])=>a+' · '+l+(l===r?' = ':' ≠ ')+r+(l===r?' ✓':a==='Ladung'?' · Ladungen verschieden':l>r?' · rechts fehlen '+(l-r):' · links fehlen '+(r-l))).join('<br>');
if(id==='B04')for(const [key,name,words,v,why] of [
 ['water','Wasserbildung','Wasserstoff + Sauerstoff → Wasser',[2,1,2],'Ein Sauerstoffmolekül liefert zwei O-Atome. Zwei Wassermoleküle erfordern vier H-Atome.'],
 ['chlor','Aluminiumchlorid','Aluminium + Chlor → Aluminiumchlorid',[2,3,2],'Cl kommt links paarweise und rechts in Dreiergruppen vor. Die kleinste gemeinsame Anzahl ist sechs.'],
 ['prop','Propanverbrennung','Propan + Sauerstoff → Kohlenstoffdioxid + Wasser (vollständige Verbrennung)',[1,5,3,4],'Mit einem Propanmolekül brauchst du drei CO₂ und vier H₂O. Dafür sind zehn O-Atome nötig.'],
 ['neutral','Calciumhydroxid mit Salzsäure','Calciumhydroxid + Chlorwasserstoff → Calciumchlorid + Wasser (Stoffgleichung in Lösung)',[1,2,1,2],'Zu einem Calcium gehören im Produkt zwei Chlorid-Ionen. Mit zwei HCl stehen insgesamt vier H-Atome zur Verfügung.'],
 ['net','Nettoneutralisation','Oxonium-Ion + Hydroxid-Ion → Wasser',[1,1,2],'Die beiden Ladungen heben sich im Verhältnis eins zu eins auf. Zusammen sind es vier H- und zwei O-Atome.'],
 ['ag','Silberchlorid-Fällung','Silber(I)-Ion + Chlorid-Ion → festes Silberchlorid',[1,1,1],'Ein einfach positiv und ein einfach negativ geladenes Ion ergeben zusammen eine neutrale Verhältnisgruppe.']
])add(name,()=>{
 const data=lesson.bilanzen[key],f=data.slice(1).map(x=>x[0]),rows=sums(data,v);
 return {data,f,v,goal:'Du unterscheidest die feste Zusammensetzung eines Stoffes von der Anzahl seiner Teilchen oder Formeleinheiten.',
 task:words+'. Schreibe zuerst alle Formeln auf Papier. Vergleiche sie anschließend und gleiche mit kleinsten ganzen Vorzahlen aus. Trage auch die Eins ein.',
 example:'3 O₂ enthalten 3 · 2 = 6 O-Atome.',head:'Formel → Vorzahl → Atomzahlen → Gesamtladung',
 hints:['Markiere zuerst '+f[0]+'. Seine Indizes bleiben unverändert.','Für jedes Element gilt links und rechts dieselbe Anzahl. Prüfe danach die Summe aus Vorzahl mal Ionenladung.',rows[0][0]+' auf der linken Seite · '+data.slice(1,3).map((x,i)=>v[i]+' · '+(x[1][rows[0][0]]||0)).join(' + ')+' = '+rows[0][1]+'.'],
 solution:why+'<p><b>'+eq(f,v)+'</b></p>'+balanceText(rows),
 alt:'Du kannst zuerst ein Vielfaches ausgleichen und anschließend alle Vorzahlen durch ihren größten gemeinsamen Teiler teilen.'}
});
if(id==='B08')for(const [name,f,v] of ratioData)add(name,(seed,level,[b,z,u])=>{
 const i=level===0?(seed%Math.floor(100/v[b])+1)*v[b]:seed%100+1;
 const unit=u?'mmol':'mol',x=i/(u?10:100),y=x*v[z]/v[b],a=fixed(x,u?1:2)+' '+unit;
 const verb=j=>j<2?'verbraucht':'gebildet';
 return {ratio:true,f,v,i,goal:'Du leitest aus der Gleichung einen Stoffmengenfaktor ab. Verwende nur verbrauchte oder neu gebildete Mengen.',
 task:eq(f,v)+'. Es werden '+a+' '+f[b]+' '+verb(b)+'. Markiere den Bezug. Bestimme den Bruch und berechne, wie viel '+f[z]+' '+verb(z)+' wird.',
 example:'Von 2 H₂ zu 1 O₂ · 0,10 mol H₂ × 1/2 = 0,05 mol O₂.',head:'Bezug → Zielvorzahl / Bezugsvorzahl → Umsatz',
 fields:[choose('Bezugsstoff',f,b,'Gegeben ist der Umsatz von '+f[b]+'.'),
 {label:'Zähler',integer:v[z]},{label:'Nenner',integer:v[b]},
 qty('Umsatz von '+f[z],unit,y,4,a+' × '+v[z]+'/'+v[b],p=>x*p[1]/p[2])],
 hints:['Welche Menge ist ausdrücklich als verbraucht oder gebildet angegeben?','Teile durch die Vorzahl des Bezugs und multipliziere mit der des Ziels.','Je Koeffizienteneinheit · '+a+' / '+v[b]+' ≈ '+dec(x/v[b],7)+' '+unit+'.'],
 alt:'Rückprobe mit dem Kehrwert '+v[b]+'/'+v[z]+' ergibt wieder '+a+'. Der Bruch gilt für Stoffmengen, für Massen brauchst du zusätzlich die molaren Massen.'}
});
// Randfälle 0 und 999, dazwischen reproduzierbare ganze Zahlen.
// Jede Berechnung beginnt mit derselben Genauigkeit wie die Angabe.
function pick(s,lo,hi,k=1){
 if(s===0||s===999)return s?hi:lo;
 return lo+((s*(37+2*k)+17*k*k+Math.floor(s/7)*k)%(hi-lo+1))
}
const form=(a,x,way)=>choose('Ansatz',a,a.indexOf(x),way);
function exactNumber(raw,expected){
 // Dezimale Mantisse ohne Rundung in eine ganze Ziffernfolge überführen.
 const m=raw.trim().replace(/−/g,'-').replace(/([⁺⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g,(_,p)=>'^'+[...p].map(c=>'+-0123456789'['⁺⁻⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)]).join('')).match(/^\+?(\d+)(?:[.,](\d+))?(?:\s*(?:[eE]|[·×*x]\s*10\s*\^)\s*([+-]?\d{1,3}))?$/);
 if(!m)return false;
 const a=(m[1]+(m[2]||'')).replace(/^0+/,''),e=+(m[3]||0)-(m[2]||'').length;
 return a.length+e===expected.length&&(e>=0?a+'0'.repeat(e)===expected:expected+'0'.repeat(-e)===a)
}
if(id==='B05'){
 const factors=[-6,-3,-2,-1,0,1,2,3,6].map(p=>10**p);
 for(const group of [{mg:-3,g:0,kg:3},{'µmol':-6,mmol:-3,mol:0},{mL:-3,L:0},{'cm³':0,mL:0},{kPa:3,hPa:2,Pa:0}]){
  for(const a in group)for(const b in group)if(a!==b)add(a+' → '+b,s=>{
   // Permutation der 999 · 7 möglichen Zahlenpaare. Beide Ränder bleiben direkt anwählbar.
   const j=s===0||s===6992?s:1+((s-1)*1000)%6991;
   const mant=j%999+1,e=Math.floor(j/999)-3,x=mant*10**e,d=group[a]-group[b],factor=10**d;
   const val=dec(x)+' '+a,f=dec(factor),cancel=f+' '+b+' / 1 '+a;
   return {goal:'Du änderst die Einheit und erkennst am Zahlenwert, ob die Umrechnung plausibel ist.',
    task:`Rechne ${val} in ${b} um. Wähle den Faktor und die Einheit im Nenner des Umrechnungsbruchs. Vergleiche beide Zahlenwerte.`,
    example:'2 kg · 1000 g / 1 kg = 2000 g. kg kürzt sich heraus.',head:'Ausgangswert → Umrechnungsbruch → Zahlenvergleich',
    fields:[choose('Faktor',factors.map(n=>dec(n)),factors.indexOf(factor),'1 '+a+' = '+f+' '+b),
     choose('Einheit im Nenner',[a,b].sort(),[a,b].sort().indexOf(a),a+' kürzt sich in '+val+' · ('+cancel+').'),
     qty('Zielwert',b,Number(mant+'e'+(e+d)),Math.max(0,-e-d),val+' · ('+cancel+')',p=>x*factors[p[0]]),
     choose('Neue Zahl im Vergleich',['kleiner','gleich','größer'],1+Math.sign(d),d===0?'Beide Einheiten sind gleich groß.':'Die Zieleinheit ist '+(d>0?'kleiner.':'größer.'))],
    hints:['Ausgangseinheit ist '+a+'.','Multipliziere mit einem Bruch vom Wert eins. Im Zähler steht '+b+'.','1 '+a+' = '+f+' '+b+'.'],
    alt:'Teile die neue Zahl durch '+f+'. Du erhältst wieder '+val+'.'}
  })
 }
 for(const rev of [false,true])add(rev?'Kelvin → Celsius':'Celsius → Kelvin',s=>{
  const t=pick(s,0,100),K=t+273.15,src=rev?dec(K)+' K':t+' °C',dest=rev?'°C':'K';
  return {goal:'Du berücksichtigst die verschiedenen Nullpunkte beider Skalen.',task:'Rechne '+src+' in '+dest+' um. Wähle zuerst die Verschiebung des Zahlenwerts.',
   example:'Bei 20 °C gilt T = (20 + 273,15) K = 293,15 K.',head:'Temperaturskala → Vorzeichen → neue Temperatur',
   fields:[choose('Verschiebung',['+273,15','−273,15','×1000'],+rev,'Die Schrittweite beider Skalen ist gleich.'),
    qty('Temperatur',dest,rev?t:K,2,'('+dec(rev?K:t)+(rev?' − ':' + ')+'273,15) '+dest)],
   hints:['0 °C entspricht 273,15 K.','T/K = ϑ/°C + 273,15.',rev?'ϑ/°C = '+dec(K)+' − 273,15.':'T/K = '+t+' + 273,15.'],
   alt:'Die Gegenrechnung mit umgekehrtem Vorzeichen muss '+src+' liefern.'}
 })
}
if(id==='B06')for(const [name,M,kind] of [['Mg',24.3,'Atome'],['CO₂',44,'Moleküle'],['NaCl',58.5,'Formeleinheiten'],['CaCl₂',111,'Formeleinheiten']]){
 for(const mode of [0,1,2,3])add(name+' · '+['n → m','m → n','n → N','N → n'][mode],s=>{
  const t=pick(s,1,200),n=t/1000,m=t*M/1000,N=String(t*6022)+'0'.repeat(17);
  const a=dec(n)+' mol',b=dec(m)+' g',y=dec(M)+' g/mol',sci=dec(t*6.022)+' · 10²⁰';
  const forms=['m = n · M','n = m / M','N = n · Nₐ','n = N / Nₐ'];
  const given=[t+' mmol',b,t+' mmol',sci+' '+kind][mode];
  const field=[qty('Masse','g',m,4,a+' · '+y),qty('Stoffmenge','mmol',t,3,b+' / ('+y+') = '+a),
   {label:'Anzahl der '+kind,exact:N,way:a+' · 6,022 · 10²³ mol⁻¹ = '+sci},
   qty('Stoffmenge','mmol',t,3,'('+sci+') / (6,022 · 10²³ mol⁻¹) = '+a)][mode];
  return {goal:'Du unterscheidest Masse, Stoffmenge und Anzahl der '+kind+'.',
   task:`Stoffkarte ${name} · M = ${y}. Verwende für diese Rechnung Nₐ = 6,022 · 10²³ mol⁻¹. Gegeben sind ${given}. Berechne ${['die Masse','die Stoffmenge','die Anzahl der '+kind,'die Stoffmenge'][mode]}.`,
   example:'2 mmol = 0,002 mol. Für M = 18 g/mol sind das 0,036 g.',head:'Größe → Beziehung → Einheit → Ergebnis',
   fields:[form(forms,forms[mode],mode<2?'M gibt die Masse je mol an.':'Nₐ gibt die Anzahl je mol an.'),field],
   hints:['Markiere die gegebene Größe · '+given+'.',mode<2?'M = m/n.':'Nₐ = N/n.',mode%2?'Der Divisor beträgt '+(mode===1?y:'6,022 · 10²³ mol⁻¹')+'.':t+' mmol = '+a+'.'],
   alt:'Probe über 1 mmol · '+dec(M)+' mg oder 6,022 · 10²⁰ '+kind+'. Multipliziert mit '+t+' ergibt das '+b+' bzw. '+sci+' '+kind+'.'}
 })
}
if(id==='B07'){
 for(const mode of [0,1,2,3])add(['NaCl · Konzentration','NaCl · Stoffmenge','Verdünnen · Aliquot','Verdünnen · Endvolumen'][mode],s=>{
  const c=pick(s,2,50)/100,V=pick(s,10,250,2),n=c*V,F=[2,4,5,10][pick(s,0,3,3)],A=V/F,C=c/F;
  const conc=dec(c)+' mol/L',vol=V+' mL',amount=dec(n)+' mmol',low=dec(C)+' mol/L',ali=dec(A)+' mL';
  let task,fields,hint,alt;
  const forms=['c = n / V','n = c · V','V₁ = c₂ · V₂ / c₁','V₂ = c₁ · V₁ / c₂'];
  if(mode<2){
   task=`Eine NaCl-Lösung hat ein Volumen von ${vol}. Gegeben ist ${mode?'c = '+conc:'n = '+amount}. Berechne ${mode?'die gelöste Stoffmenge':'die Stoffmengenkonzentration'}.`;
   fields=[qty('Volumen','L',V/1000,3,vol+' / 1000 mL pro L'),mode?qty('Stoffmenge','mmol',n,3,conc+' · '+dec(V/1000)+' L · 1000 mmol/mol',p=>c*p[1]*1000):qty('Konzentration','mol/L',c,4,amount+' / '+vol,p=>n/1000/p[1])];
   hint=vol+' = '+dec(V/1000)+' L.';alt='Mit 1 mol/L = 1 mmol/mL gilt '+dec(c)+' mmol/mL · '+vol+' = '+amount+'.'
  }else{
   task=`Verdünne eine NaCl-Lösung von ${conc} auf ${low} mit Wasser. ${mode===2?'Stelle '+vol+' her. Berechne das Aliquot der Stammlösung.':'Entnimm '+ali+'. Bestimme das Endvolumen.'} Gib auch die Stoffmenge im Messkolben an.`;
   const factor=qty('Verdünnungsfaktor','1',F,0,conc+' / ('+low+')');
   fields=[factor,mode===2?qty('Aliquot V₁','mL',A,3,vol+' / '+F,p=>V/p[1]):qty('Endvolumen V₂','mL',V,3,ali+' · '+F,p=>A*p[1]),
    qty('Stoffmenge','mmol',c*A,5,dec(c)+' mmol/mL · '+ali,p=>mode===2?c*p[2]:C*p[2])];
   hint='c₁/c₂ = '+F+'.';alt='In beiden Portionen gilt n = '+dec(c*A)+' mmol. Fülle das Aliquot von '+ali+' auf insgesamt '+vol+' auf. Lies am Messkolben das Gesamtvolumen ab.'
  }
  return {goal:mode<2?'Du beziehst die Stoffmenge auf das gesamte Lösungsvolumen.':'Du unterscheidest Entnahme und Endvolumen bei konstanter Salzmenge.',task,fields:[form(forms,forms[mode],mode<2?'Bezug ist das Volumen der Lösung.':'Wasser enthält hier kein zusätzliches Salz.'),...fields],
   example:'0,20 mol/L · 5 mL = 1 mmol. Nach Auffüllen auf 10 mL liegen 0,10 mol/L vor.',head:'Bezugsvolumen → Stoffmenge → Zielgröße',
   hints:[mode<2?'Markiere das Lösungsvolumen.':'Welche Portion enthält das gesamte übertragene Salz?',mode<2?'n = c · V.':'c₁V₁ = c₂V₂.',hint],alt}
 });
 add('B07 · Massenanteil und Dichte',s=>{
  const rev=s%2;
  return {goal:'Du trennst Lösungsmasse und Salzmasse.',task:'Für 200,0 mL NaCl-Lösung gelten ρ = 1,05 g/mL und M = 58,5 g/mol. '+(rev?'Sie enthält 10,5 g Salz. Berechne den Massenanteil in Prozent.':'Der Massenanteil beträgt 5,00 %. Berechne die Salzmasse.')+' Bestimme anschließend c.',
   example:'2 % von 50 g Lösung entsprechen 1 g Stoff.',head:'Lösungsmasse → Anteil → Stoffmenge → Konzentration',
   fields:[form(['m = ρ · V','m = V / ρ'],'m = ρ · V','Dichte mal Lösungsvolumen liefert die Masse der ganzen Lösung.'),
    qty('Masse der Lösung','g',210,1,'1,05 g/mL · 200,0 mL'),rev?qty('Massenanteil','%',5,2,'10,5 g / 210 g · 100 %',p=>1050/p[1]):qty('Salzmasse','g',10.5,2,'0,0500 · 210 g',p=>.05*p[1]),
    qty('Stoffmenge','mol',10.5/58.5,5,'10,5 g / (58,5 g/mol)',rev?null:p=>p[2]/58.5),
    qty('Konzentration','mol/L',52.5/58.5,3,'(10,5 g / (58,5 g/mol)) / 0,2000 L',p=>p[3]/.2)],
   hints:['ρ gilt für die ganze Lösung.','m(Salz) = w · ρ · V.','m(Lösung) = 1,05 g/mL · 200 mL = 210 g.'],alt:'Über einen Liter · 1050 g Lösung enthalten 52,5 g Salz. Teile durch 58,5 g/mol.'}
 });
 for(const rev of [false,true])add(rev?'Mischung · Teilvolumina':'Mischung · Zielkonzentration',s=>{
  const a=pick(s,1,8),k=pick(s,1,7,2),b=k>=a?k+1:k,A=pick(s,1,10,3)*10,B=pick(s,1,10,4)*10;
  const V=A+B,h=a*A+b*B,g=gcd(h,20*V),fraction=h/g+'/'+(20*V/g),ca=a/20,cb=b/20,n=h/20,C=n/V;
  const first=qty('Volumen A','mL',A,2,`(${fraction} − ${dec(cb)}) / (${dec(ca)} − ${dec(cb)}) · ${V} mL`);
  const steps=[qty('n aus A','mmol',A*ca,3,dec(ca)+' mmol/mL · '+A+' mL',rev?p=>ca*p[0]:null),
   qty('n aus B','mmol',B*cb,3,dec(cb)+' mmol/mL · '+B+' mL',rev?p=>cb*p[1]:null),
   qty('n gesamt','mmol',n,3,dec(A*ca)+' mmol + '+dec(B*cb)+' mmol',p=>rev?p[2]+p[3]:p[0]+p[1])];
  return {goal:'Du gewichtest die Konzentrationen mit den Volumina und prüfst, ob das Ergebnis zwischen den Ausgangswerten liegt.',
   task:`Zwei NaCl-Lösungen mit c(A) = ${dec(ca)} mol/L und c(B) = ${dec(cb)} mol/L werden gemischt. Die Volumina sind additiv. ${rev?'Die Mischung hat '+V+' mL und genau ('+fraction+') mol/L. Bestimme beide Teilvolumina und prüfe über die Stoffmengen.':'Mische '+A+' mL A mit '+B+' mL B. Berechne die Konzentration.'}`,
   fields:rev?[first,qty('Volumen B','mL',B,2,V+' mL − '+A+' mL',p=>V-p[0]),...steps]:[...steps,qty('Gesamtvolumen','mL',V,2,A+' mL + '+B+' mL'),qty('Konzentration','mol/L',C,4,dec(n)+' mmol / '+V+' mL',p=>p[2]/p[3])],
   example:'10 mL einer Lösung mit 0,10 mol/L tragen 1 mmol bei.',head:'Mengenbilanz → Volumenbilanz → Plausibilität',
   hints:['Beide Portionen liefern Salz.','c · V = c(A) · V(A) + c(B) · V(B).',rev?'Setze V(B) = '+V+' mL − V(A) ein. Löse nach V(A) auf.':'A liefert '+dec(A*ca)+' mmol.'],
   alt:`Mischungskreuz · V(A) / V(B) = |c − c(B)| / |c(A) − c| = ${A}/${B}. Aus ${dec(n)} mmol in ${V} mL folgt c ≈ ${dec(C,6)} mol/L, zwischen ${dec(ca)} und ${dec(cb)} mol/L.`}
 })
}
if(id==='B09'){
 add('Magnesium · Bedarf und Rest',s=>{
  const m=pick(s,1,10),a=pick(s,1,25,2),c=pick(s,0,1,3)?.5:.1,V=a/c,x=Math.min(m,a/2),lim=a<2*m?0:a>2*m?1:2;
  const eqn='Mg + 2 H₃O⁺ → Mg²⁺ + H₂ + 2 H₂O';
  return {goal:'Du bestimmst den Umsatz aus dem begrenzenden Vorrat und bilanzierst beide Reste getrennt.',
   task:`${eqn}. ${m} mmol Mg reagieren mit ${V} mL Säure, c(H₃O⁺) = ${fixed(c,3)} mol/L. Vollständiger Umsatz bis zur Begrenzung, keine Nebenreaktionen. Bestimme Bedarf, Angebot, beide Reste und das Volumen von trockenem H₂ bei 20 °C und 1013 hPa. Verwende den Schulwert Vₘ = 24,0 L/mol.`,
   fields:[qty('Bedarf an H₃O⁺ für alles Mg','mmol',2*m,1,'2 · '+m+' mmol'),
    qty('Angebot an H₃O⁺','mmol',a,1,fixed(c,3)+' mmol/mL · '+V+' mL'),
    choose('Vollständig verbraucht',['nur H₃O⁺','nur Mg','beide'],lim,'Angebot '+a+' mmol '+['<','>','='][lim]+' Bedarf '+2*m+' mmol.'),
    qty('Gebildeter Wasserstoff','mmol',x,1,lim===0?a+' mmol / 2':m+' mmol Mg · 1/1',p=>Math.min(p[0],p[1])/2),
    qty('Rest Mg','mmol',m-x,1,m+' mmol − '+dec(x)+' mmol',p=>m-p[3]),
    qty('Rest H₃O⁺','mmol',a-2*x,1,a+' mmol − 2 · '+dec(x)+' mmol',p=>p[1]-2*p[3]),
    qty('Gasvolumen','mL',24*x,1,dec(x)+' mmol · 24,0 mL/mmol',p=>24*p[3])],
   example:'3 mmol Mg benötigen 6 mmol H₃O⁺. Erst der Vergleich mit dem Angebot zeigt, ob alles Mg reagiert.',head:'Bedarf und Angebot → kleinerer Umsatz → beide Reste → Gas',
   hints:['Beziehe den Bedarf zuerst auf das gesamte Magnesium.','Pro mmol Mg werden 2 mmol H₃O⁺ verbraucht und 1 mmol H₂ gebildet.','Angebot · '+dec(c)+' mmol/mL · '+V+' mL = '+a+' mmol.'],
   alt:'Mögliche H₂-Mengen getrennt berechnen · Mg reicht für '+m+' mmol, die Säure für '+dec(a/2)+' mmol. Der kleinere Wert gilt. Bei Gleichheit bleiben beide Reste null.'}
 });
 for(const rev of [false,true])add(rev?'Maßanalyse · Konzentration':'Maßanalyse · Verbrauch',s=>{
  const c=pick(s,0,1)?.01:.005,V=pick(s,10,50,2),b=c*V,h=2*b,H=h/.05;
  const base=qty('n der Base','mmol',b,4,rev?dec(h)+' mmol / 2':fixed(c,4)+' mmol/mL · '+V+' mL',rev?p=>p[0]/2:null);
  const acid=qty('n der Salzsäure (HCl)','mmol',h,4,rev?'0,0500 mmol/mL · '+dec(H)+' mL':'2 · '+dec(b)+' mmol',rev?null:p=>p[0]*2);
  return {goal:'Du unterscheidest Probenvolumen und Bürettenverbrauch und begründest den Faktor zwei.',
   task:`Ca(OH)₂ + 2 HCl → CaCl₂ + 2 H₂O. ${V} mL klare Calciumhydroxid-Lösung werden mit HCl der Konzentration 0,0500 mol/L bis zum Äquivalenzpunkt titriert. ${rev?'Verbrauch '+dec(H)+' mL. Berechne die Konzentration der Probe.':'Die Probe hat c = '+fixed(c,4)+' mol/L. Bestimme den Verbrauch.'} Begründe den Faktor auf Papier.`,
   fields:rev?[acid,base,qty('c der Base','mol/L',c,4,dec(b)+' mmol / '+V+' mL',p=>p[1]/V)]:[base,acid,qty('HCl-Verbrauch','mL',H,2,dec(h)+' mmol / (0,0500 mmol/mL)',p=>p[1]/.05)],
   example:'0,10 mmol Ca(OH)₂ liefern 0,20 mmol OH⁻.',head:'Probe → Äquivalenzbedingung → gesuchte Größe',
   hints:['Die '+V+' mL beziehen sich auf die Base.','n(HCl) = 2 · n(Ca(OH)₂).',rev?'n(HCl) = '+dec(h)+' mmol.':'n(Ca(OH)₂) = '+dec(b)+' mmol.'],
   alt:'Pro Formeleinheit reagieren zwei Hydroxid-Ionen mit zwei Oxonium-Ionen. Direktprobe · 2 · '+fixed(c,4)+' mmol/mL · '+V+' mL = 0,0500 mmol/mL · '+dec(H)+' mL.'}
 })
}
if(id==='B10'){
 const R=8.314462618;
 for(const mode of [0,1,2,3,4,5])add(['Gasgesetz · Volumen','Gasgesetz · Stoffmenge','Gasgesetz · Druck','Gasgesetz · Temperatur','Schulwert · Volumen','Schulwert · Stoffmenge'][mode],s=>{
  const vm=mode>=4,n=pick(s,10,200)/1000,p=pick(s,95,110,2),T=pick(s,290,330,3);
  const V=vm?24*n:n*R*T/p;
  // Am Rand zur zulässigen Seite runden, weil bei p die Beziehung invers ist.
  const inward=mode===2?-1:1;
  const edge=[0,n,p,T][mode];
  const roundV=edge===[null,.010,95,290][mode]?inward:edge===[null,.200,110,330][mode]?-inward:0;
  const measured=(roundV>0?Math.ceil:roundV<0?Math.floor:Math.round)(V*10000)/10000;
  const a=fixed(n,3),v=dec(vm||mode===0?V:measured,vm?3:7),r=dec(R),names=['Volumen','Stoffmenge','Absolutdruck','Temperatur','Volumen','Stoffmenge'];
  // In inversen Gasfällen ist das gemessene Volumen selbst die Angabe.
  const vol=Number(v.replace(',','.'));
  const quantities=[v+' L',a+' mol',p+' kPa absolut',T+' K'];
  const given=vm?(mode===4?quantities[1]:quantities[0]):quantities.filter((_,i)=>i!==mode).join(', ');
  const forms=['V = nRT/p','n = pV/(RT)','p = nRT/V','T = pV/(nR)','V = n · Vₘ','n = V/Vₘ'];
  const ways=[a+' · '+r+' · '+T+' / '+p,p+' · '+v+' / ('+r+' · '+T+')',a+' · '+r+' · '+T+' / '+v,p+' · '+v+' / ('+a+' · '+r+')',a+' mol · 24,0 L/mol',v+' L / (24,0 L/mol)'];
  const answers=[V,p*vol/(R*T),n*R*T/vol,p*vol/(n*R),V,vol/24],units=['L','mol','kPa','K','L','mol'];
  const state=vm?'20 °C und 1013 hPa':'Kelvin und Absolutdruck';
  const np=mode===1?answers[1]:n,pp=mode===2?answers[2]:p,tp=mode===3?answers[3]:T;
  const check=vm?mode===4?qty('Rückprobe n','mol',n,5,v+' L / (24,0 L/mol)',x=>x[2]/24):qty('Rückprobe V','L',vol,5,a+' mol · 24,0 L/mol',x=>24*x[2]):
   [qty('Rückprobe n','mol',n,5,p+' · V / ('+r+' · '+T+')',x=>p*x[2]/(R*T)),
    qty('Rückprobe V','L',vol,5,'n · '+r+' · '+T+' / '+p,x=>x[2]*R*T/p),
    qty('Rückprobe V','L',vol,5,a+' · '+r+' · '+T+' / p',x=>n*R*T/x[2]),
    qty('Rückprobe V','L',vol,5,a+' · '+r+' · T / '+p,x=>n*R*x[2]/p)][mode];
  return {goal:'Du prüfst die Zustandsbedingungen und kontrollierst dein Ergebnis durch Rückrechnung.',
   task:'Trockenes ideales Gas · '+given+'. '+(vm?'Bei 20 °C und 1013 hPa absolut gilt hier der Schulwert Vₘ = 24,0 L/mol.':'Verwende pV = nRT mit R ≈ 8,314462618 J/(mol·K). Es gilt 1 J = 1 kPa·L = 1 Pa·m³.')+' Berechne die Größe „'+names[mode]+'“ und rechne zurück.',
   fields:[choose('Voraussetzung',vm?[state,'beliebiger Druck','beliebige Temperatur']:['Celsius und Überdruck',state,'Kelvin und Überdruck'],vm?0:1,vm?'Der Schulwert gehört zum angegebenen Zustand.':'T und p müssen absolut und positiv sein.'),
    form(vm?forms.slice(4):forms.slice(0,4),forms[mode],vm?'Vₘ = V/n.':'Rechne in mol, K, kPa und L. kPa·L kürzt sich mit J.'),
    qty(names[mode],units[mode],answers[mode],[5,6,3,3,5,6][mode],ways[mode]),check],
   example:vm?'1 mmol benötigt bei diesen Bedingungen 24,0 mL.':'100 kPa · 2 L = 200 J. Das entspricht 100000 Pa · 0,002 m³.',
   head:'Zustand → Beziehung → Einheiten → Rückprobe',
   hints:[vm?'Vergleiche den Zustand mit der Angabe zum molaren Volumen.':'Markiere die fehlende Größe. p und T sind absolute Größen.',vm?'Vₘ = V/n.':'Stelle pV = nRT vor dem Einsetzen um.',
    vm?'24,0 L/mol = 24,0 mL/mmol.':mode===0||mode===2?'nR = '+dec(n*R,9)+' J/K.':'pV ≈ '+dec(p*vol,8)+' J.'],
   alt:vm?'Bei gleichem Zustand sind V und n proportional. '+dec(n*1000)+' mmol entsprechen '+dec(vol*1000)+' mL.':'Probe in SI · '+dec(pp*1000,4)+' Pa · '+dec((mode===0?V:vol)/1000,12)+' m³ ≈ '+dec(np*R*tp,5)+' J. Auf der rechten Seite liefert nRT denselben Wert innerhalb der Rundung.'}
 })
}

if(!templates.length)return;
const kurs=document.querySelector('#kurs'),box=document.createElement('section');
box.id='trainer';box.className='panel';box.hidden=true;box.tabIndex=-1;
document.querySelector('#modell').after(box);
const launch=document.createElement('button');
launch.textContent='Freiwilliger Trainer ↓';launch.setAttribute('aria-controls','trainer');launch.setAttribute('aria-expanded','false');
document.querySelector('#start').after(launch);
const q=s=>box.querySelector(s),all=s=>[...box.querySelectorAll(s)];
const levels=['Mit Muster','Mit Rechenplan','Selbstständig'];
let type=0,level=0,seed=0,params=[0,1,0],c,code;
function resetSelection(){seed=id==='B08'?24:0;params=[0,1,0]}
resetSelection();
box.innerHTML=`<div class="meta">${id} · Freiwillig · Ohne Einfluss auf den Lernstand</div><h2>${({B04:'Gleichungen ausgleichen',B05:'Einheiten wechseln',B06:'Stoffportionen berechnen',B07:'Lösungen und Mischungen',B08:'Vom Bezug zum Ziel',B09:'Umsatz und Maßanalyse',B10:'Gase berechnen'})[id]}</h2>
<div class="trGrid"><label>Aufgabentyp<select id="trType">${sel(templates.map(t=>t.name),0)}</select></label><label>Unterstützung<select id="trLevel">${sel(levels,0)}</select></label></div>
<div id="trOptions"></div><div class="bar"><button id="trNext">${id==='B04'?'Nächste Gleichung':'Neue Zahlen'}</button><button id="trAgain">Noch einmal ohne Hilfe</button></div>
<details><summary>Kennung erneut öffnen</summary><div class="bar"><label>Kennung aus diesem Kapitel <input id="trCode" autocomplete="off"></label><button id="trLoad">Öffnen</button></div><p role="status" id="trWarn"></p></details>
<div id="trCase" tabindex="-1"></div><button id="trClose">Trainer schließen</button>`;
const print=document.createElement('div');print.id='trDruck';kurs.append(print);
window.addEventListener('afterprint',()=>kurs.classList.remove('trOnly'));
for(const k of ['mit','ohne'])document.getElementById(k).addEventListener('click',()=>kurs.classList.remove('trOnly'),true);
function focusCase(){q('#trCase').focus();q('#trCase').scrollIntoView()}
function show(noHelp=false){
 q('#trNext').textContent=id==='B04'?'Nächste Gleichung':id==='B07'&&type===4?'Rechenrichtung wechseln':'Neue Zahlen';
 const t=templates[type],dest=q('#trCase');
 q('#trType').selectedIndex=type;q('#trLevel').selectedIndex=level;
 q('#trWarn').textContent='';q('#trCode').value='';q('details').open=false;
 q('#trOptions').innerHTML='';print.innerHTML='';kurs.classList.remove('trOnly');
 c=t.build(seed,level,params);
 code=[id,1,type,level,seed,...(c.ratio?params:[])].join('-');
 if(c.ratio){
  const [b,z,u]=params;
  q('#trOptions').innerHTML=`<div class="trGrid">${['Gegeben','Gesucht','Einheit'].map((l,i)=>`<label>${l}<select class="trParam">${sel(i===2?['mol','mmol']:c.f,params[i])}</select></label>`).join('')}</div><button id="trSwap">Richtung tauschen</button><small id="trSwapNote" role="status"></small>`;
  all('.trParam').forEach((el,i)=>el.onchange=()=>{params[i]=el.selectedIndex;if(i===0&&level===0)seed%=Math.floor(100/c.v[params[0]]);show();all('.trParam')[i].focus()});
  q('#trSwap').onclick=()=>{
   const k=c.i*c.v[z]/c.v[b],valid=Number.isInteger(k)&&k<=100;
   params=[z,b,u];seed=valid?k/(level===0?c.v[z]:1)-1:0;show();
   q('#trSwapNote').textContent=valid?'Die bisherige Zielmenge ist jetzt gegeben.':'Neuer Ausgangswert, damit die Angabe im erlaubten Zahlenraster bleibt.';q('#trSwap').focus()
  };
  if(b===z){dest.innerHTML='<p role="status">Wähle zwei verschiedene Stoffe.</p>';q('#trSwap').disabled=true;return}
 }
 const fields=c.fields||[];
 const intro=`<p class="meta">${t.name} · ${code}</p><p class="ziel"><b>Dein Ziel</b> · ${c.goal}</p><h3>Auftrag</h3><p>${c.task}</p>`;
 const help=noHelp||level===2?'':`<p class="trNote">${level?'Rechenplan · '+c.head:'Muster · '+c.example}</p>`;
 const solution=(c.solution||'<ol>'+fields.map(f=>'<li>'+f.label+' · '+(f.items?f.items[f.answer]+' — '+f.way:f.integer?f.integer:f.way+(f.exact||Number(fixed(f.y,f.d).replace(',','.'))===f.y?' = ':' ≈ ')+'<b>'+result(f)+'</b>')+'</li>').join('')+'</ol>')+'<p><b>Anderer Weg oder Probe</b> · '+c.alt+'</p>';
 const answers=c.data?`<p>Nur ganze Vorzahlen von 1 bis 99. Die Formeln sind fest.</p><div class="bar">${c.f.map((a,i)=>`<label>${i===2?'→':i?'+':''} <input class="amount" inputmode="numeric" aria-label="Vorzahl für ${a}"> ${a}</label>`).join('')}</div><label><input id="trPic" type="checkbox"> Teilchenansicht anzeigen</label><div id="trView"></div>`:
 `<small>Ohne Einheit gilt die angezeigte Einheit. Du kannst gleichwertige Einheiten, Komma, Punkt und Zehnerpotenzen verwenden. Rechne ungerundet weiter. NK = Nachkommastellen.</small><div class="trGrid">${fields.map(f=>`<label>${fieldName(f)}${f.items?'<select><option value="">Bitte wählen</option>'+sel(f.items,-1)+'</select>':'<input autocomplete="off">'}<span></span></label>`).join('')}</div>`;
 dest.innerHTML=intro+(c.data?'<button id="trReveal">Formeln vergleichen</button>':'')+`<div id="trBody" ${c.data?'hidden':''}>${help}<div id="trAnswers">${answers}</div><button id="trCheck">Schritte prüfen</button><output hidden aria-live="polite"></output><div class="wege" id="trHints"></div><div class="bar"><button id="trHelp">Hilfe 1 von 3</button><button id="trSolve">Musterlösung zeigen</button></div><div class="ziel" id="trSolution" hidden>${solution}</div></div><div class="bar"><button id="trPaper">Fall drucken</button><button id="trFull">Mit Lösung drucken</button></div>`;
 const out=q('output'),inputs=all('#trAnswers input:not([type=checkbox]),#trAnswers select');
 if(c.data){
  q('#trReveal').onclick=()=>{q('#trReveal').hidden=true;q('#trBody').hidden=false;inputs[0].focus()};
  q('#trPic').onchange=picture
 }
 function picture(){
  const v=inputs.map(i=>count(i.value)),view=q('#trView');
  if(!q('#trPic').checked){view.innerHTML='';return}
  if(v.includes(0)){view.textContent='Ergänze zuerst alle gültigen Vorzahlen.';return}
  view.innerHTML=['Links','Rechts'].map((title,j)=>{
   const a=j?2:0,b=j?v.length:2,group=v.slice(a,b).reduce((x,y)=>x+y)>12;
   return '<p><b>'+title+'</b><br>'+c.f.slice(a,b).map((s,k)=>{
    const salt=['AlCl₃','CaCl₂','Ca(OH)₂','AgCl'].includes(s);
    return (`<span class="trIcon ${salt?'trSalt':''}">${group?v[a+k]+' × ':''}${s}</span>`).repeat(group?1:v[a+k])
   }).join(' + ')+'</p>'
  }).join('')+'<small>Zählschema. Gestrichelte Rahmen stehen für Verhältnisgruppen. Die Stoffgleichung zeigt keine Dissoziation. Ab 13 Symbolen pro Seite werden Gruppen zusammengefasst.</small>'
 }
 q('#trAnswers').oninput=()=>{out.hidden=true;all('#trAnswers span:not(.trIcon)').forEach(e=>e.textContent='');if(c.data)picture()};
 q('#trCheck').onclick=()=>{
  out.hidden=false;
  if(!c.data){out.textContent=grade(fields,inputs);return}
  const v=inputs.map(i=>count(i.value));
  if(v.includes(0)){out.textContent=inputs.some(i=>!i.value.trim())?'Noch offen. Trage auch Vorzahlen von 1 ein.':'Erlaubt sind nur ganze Zahlen von 1 bis 99.';return}
  const rows=sums(c.data,v),d=v.reduce(gcd);
  out.innerHTML=balanceText(rows)+'<br><b>'+(rows.some(([,l,r])=>l!==r)?'Noch nicht ausgeglichen.':d>1?'Richtig bilanziert, kürzbar durch '+d+'.':'Richtig und vollständig gekürzt.')+'</b>'
 };
 let h=0;
 q('#trHelp').onclick=()=>{q('#trHints').insertAdjacentHTML('beforeend','<p>Hilfe '+(h+1)+' · '+c.hints[h++]+'</p>');if(h===3){q('#trHelp').hidden=true;q('#trSolve').focus()}else q('#trHelp').textContent='Hilfe '+(h+1)+' von 3'};
 q('#trSolve').onclick=()=>{const el=q('#trSolution');el.hidden=!el.hidden;q('#trSolve').textContent=el.hidden?'Musterlösung zeigen':'Musterlösung schließen'};
 for(const k of ['trPaper','trFull'])q('#'+k).onclick=()=>{
  print.innerHTML=intro+(c.data?'<p>Ansatz und Bilanz</p>':'<ol>'+fields.map(f=>'<li class="trBlank">'+fieldName(f)+'</li>').join('')+'</ol>')+(k==='trFull'?'<h3>Musterlösung</h3>'+solution:'');
  kurs.classList.add('trOnly');window.print()
 }
}
function fieldName(f){return f.label+(f.unit==='1'?' · einheitenlos, exakt':f.unit?' · '+f.unit+' ('+f.d+' NK)':f.exact?' · exakt':'')}
function result(f){return f.exact||fixed(f.y,f.d)+(f.unit==='1'?'':' '+f.unit)}
function near(x,y,d){return Number.isFinite(x)&&Number.isFinite(y)&&(y===0?x===0:x>0&&Math.abs(x-y)<=.5*10**-d+Number.EPSILON*Math.abs(y)*4)}
function grade(fields,inputs){
 const raw=inputs.map(e=>e.value.trim()),p=fields.map((f,i)=>!raw[i]?NaN:f.unit?messwert(raw[i],f.unit==='1'?'dimensionslos':f.unit):Number(raw[i]));
 let correct=0;
 fields.forEach((f,i)=>{
  const x=p[i],el=inputs[i].nextElementSibling;
  let msg='';
  if(!raw[i])msg='Noch offen.';
  else if(f.items){if(x!==f.answer)msg='Prüfe die Zuordnung.'}
  else if(f.integer){
   if(![1,2].every(j=>raw[j]))msg='Bruch ergänzen.';
   else if(![1,2].every(j=>/^[1-9]\d{0,5}$/.test(raw[j])))msg='Positive ganze Zahlen bis 999999 einsetzen.';
   else if(p[1]*fields[2].integer!==p[2]*fields[1].integer)msg='Ziel oben, Bezug unten. Prüfe den Bruch.'
  }else if(f.exact){if(!exactNumber(raw[i],f.exact))msg='Prüfe die genaue Anzahl und den Exponenten.'}
  else if(!Number.isFinite(x))msg='Zahlenformat oder Einheit prüfen.';
  else if(x<0||x===0&&f.y!==0)msg='Hier ist ein positiver Wert nötig.';
  else if(f.unit==='1'&&x!==f.y)msg='Prüfe das Verhältnis der Konzentrationen.';
  else if(!near(x,f.y,f.d))msg=f.follow&&near(x,f.follow(p),f.d)?'Folgefehler · mit deinem Zwischenwert richtig gerechnet.':'Prüfe Ansatz, Einheit und Rundung.';
  el.className=msg?'':'ok';el.textContent=msg||'✓ Richtig';if(!msg)correct++
 });
 return correct+' von '+fields.length+' Schritten richtig. '+(correct===fields.length?'Vergleiche deinen Rechenweg mit der Lösung.':'Prüfe die markierten Schritte.')
}
q('#trType').onchange=e=>{type=e.target.selectedIndex;resetSelection();show()};
q('#trLevel').onchange=e=>{level=e.target.selectedIndex;resetSelection();show()};
q('#trNext').onclick=()=>{
 if(id==='B04')type=(type+1)%templates.length;
 else if(c.ratio)seed=(seed+1)%(level===0?Math.floor(100/c.v[params[0]]):100);
 else {
  const max=limit(type);
  do{seed=(seed+1)%max}while(templates[type].build(seed,level,params).task===c.task)
 }
 show();focusCase()
};
q('#trAgain').onclick=()=>{show(true);focusCase()};
function limit(k){return id==='B05'&&k<22?6993:id==='B07'&&+k===4?2:1000}
q('#trLoad').onclick=()=>{
 const raw=q('#trCode').value.trim(),a=raw.split('-'),[ch,ver,k,l,s,b,z,u]=a;
 if(ch!==id||ver!=='1'||!a.slice(2).every(x=>/^(0|[1-9]\d{0,3})$/.test(x))||!templates[k]||!(+l<=2)||!(+s<limit(k))||id==='B04'&&+s!==0||
 (id==='B08'?a.length!==8||!ratioData[k][1][b]||!ratioData[k][1][z]||b===z||+u>1||+s>=(+l===0?Math.floor(100/ratioData[k][2][b]):100):a.length!==5)){
 q('#trWarn').textContent='Prüfe Kennung und Kapitel.';return}
 type=+k;level=+l;seed=+s;params=id==='B08'?[+b,+z,+u]:[0,1,0];show();focusCase()
};
launch.onclick=()=>{box.hidden=false;launch.setAttribute('aria-expanded','true');if(!c)show();box.focus();box.scrollIntoView()};
q('#trClose').onclick=()=>{box.hidden=true;launch.setAttribute('aria-expanded','false');launch.focus()};
}
