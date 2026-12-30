(()=>{
const {icon,note}=SommerCheck;
function meter(ph,salt,formula,c){
return '<aside class="sample"><div class="plot"><svg aria-hidden="true" viewBox="0 0 284 205" xmlns="http://www.w3.org/2000/svg">'+
`<defs><linearGradient id="glass"><stop stop-color="#b3d4d7" stop-opacity=".6"/><stop offset=".18" stop-color="#fff" stop-opacity=".84"/><stop offset=".66" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#b3d4d7" stop-opacity=".65"/></linearGradient><linearGradient id="water" x2="0" y2="1"><stop stop-color="#daeff5"/><stop offset="1" stop-color="#a1d1dc"/></linearGradient></defs>
<ellipse cx="145" cy="184" rx="131" ry="9" fill="#397f79" opacity=".14"/>
<g stroke="#234a4d" stroke-linejoin="round" stroke-linecap="round">
<path d="M66 58V44C66 0 218 0 218 39v12" fill="none" stroke-width="5"/>
<rect x="14" y="51" width="118" height="132" rx="14" fill="#113639" stroke-width="2"/>
<rect x="14" y="48" width="114" height="130" rx="13" stroke-width="2" fill="#35716c"/>
<rect x="22" y="58" width="98" height="67" rx="6" fill="#173a3d" stroke="none"/>
<rect x="26" y="62" width="90" height="59" rx="4" fill="#e2efd5" stroke="none"/>
<g fill="#183c38" stroke="none" font-family="Arial,sans-serif" font-weight="bold"><text x="34" y="80" font-size="15">pH</text><text x="108" y="80" text-anchor="end" font-size="12">25 °C</text>
<text x="71" y="111" text-anchor="middle" font-family="Menlo,monospace" font-size="30" letter-spacing="-2">${ph}</text></g>
<circle cx="42" cy="151" r="11" fill="#efbc70" stroke-width="2"/><path d="M42 144v6m-4-3a6 6 0 1 0 8 0" fill="none" stroke-width="1.8"/>
<rect x="70" y="143" width="18" height="15" rx="5" fill="#b9d8ce"/><rect x="94" y="143" width="18" height="15" rx="5" fill="#b9d8ce"/>
<path d="M160 97l-9-10h109v85q0 11-11 11h-78q-11 0-11-11Z" fill="url(#glass)" stroke="#508489" stroke-width="2"/>
<path d="M163 119h94v52q0 9-9 9h-76q-9 0-9-9Z" stroke="none" fill="url(#water)"/>
<ellipse cx="210" cy="119" rx="47" ry="4" fill="#e0f6f7" stroke="#77aab4"/>
<rect x="211" y="66" width="14" height="93" rx="6" fill="#e6efee" stroke-width="1.8"/>
<path d="M218 93v54" stroke="#57888d" stroke-width="3"/><circle cx="218" cy="158" r="5" fill="#577c81"/>
<rect x="207" y="43" width="22" height="34" fill="#245852" rx="5" stroke-width="2"/>
<path d="M209 68h18" stroke="#efbc70" stroke-width="5"/>
<path d="M164 119q46 8 92 0" stroke="#77aab4" fill="none"/>
<path d="M169 101v69m79-66h8m-5 12h5m-8 12h8m-5 12h5m-8 12h8m-5 12h5" stroke="white" stroke-width="3"/></g></svg></div>
<div class="datum"><strong>${salt}</strong><p>${formula} · ${c} mol/L</p><p>pH ${ph} bei 25 °C</p></div></aside>`}
function data(title,rows,foot=''){return '<aside class="sample"><div class="material"><div class="kicker">Material</div><h3>'+title+'</h3>'+rows.map(([x,y])=>'<div class="line"><span>'+x+'</span><b>'+y+'</b></div>').join('')+'<p>'+foot+'</p></div></aside>'}
const qs=[
{short:'Formiat als Base',ask:'Warum reagiert die Natriumformiat-Lösung alkalisch?',mat:meter('8,38','Natriumformiat','HCOONa','0,100'),
hint:'Zerlege HCOONa in seine Ionen. Welches davon kann ein Proton von H₂O aufnehmen?',
ans:[
['Formiat-Ionen nehmen Protonen von Wassermolekülen auf.',1,'HCOO⁻ ist die korrespondierende Base der Methansäure.'],
['Natrium-Ionen geben Protonen an Wasser ab.',0,'Na⁺ enthält keinen Wasserstoff. Zudem würde eine Protonenabgabe an Wasser H₃O⁺ bilden und den pH senken.'],
['Beim Lösen des Salzes werden direkt OH⁻-Ionen frei.',0,'Beim Lösen trennen sich Na⁺ und HCOO⁻. Anders als in NaOH sind im Salzkristall keine OH⁻-Ionen enthalten.'],
['Formiat-Ionen nehmen OH⁻-Ionen aus dem Wasser auf.',0,'Würden OH⁻-Ionen verbraucht, würde der pH sinken. Überlege, welches Teilchen ein Wassermolekül abgeben muss, damit OH⁻ zurückbleibt.']],
why:'Formiat nimmt ein Proton auf. Vom Wassermolekül bleibt dabei ein Hydroxid-Ion übrig. Dadurch steigt der pH.<span class="reaction">HCOO⁻ + H₂O ⇌ HCOOH + OH⁻</span>'},
{short:'Die saure Probe',multi:true,ask:'Welche Aussagen erklären den pH der Ammoniumchlorid-Lösung?',mat:meter('5,28','Ammoniumchlorid','NH₄Cl','0,0500'),
hint:'Suche ein Ion, das H₂O ein Proton übertragen kann. Welche beiden Teilchen entstehen dabei?',
ans:[
['NH₄⁺ gibt ein Proton an H₂O ab.',1,'NH₄⁺ wirkt als Säure. Bei der Protonenabgabe entsteht NH₃.'],
['Wasser reagiert hier als Brønsted-Base.',1,'H₂O nimmt ein Proton von NH₄⁺ auf. So entsteht H₃O⁺.'],
['Cl⁻ gibt ein Proton an H₂O ab.',0,'Cl⁻ besitzt kein abspaltbares Proton. Als korrespondierende Base der starken Säure HCl reagiert es auch nur vernachlässigbar mit Wasser.'],
['Jedes NH₄⁺-Ion überträgt sein Proton auf Wasser.',0,'NH₄⁺ ist eine schwache Säure. Bei vollständiger Umsetzung läge die H₃O⁺-Konzentration nahe 0,0500 mol/L und der pH bei etwa 1,30.']],
why:'Nur ein kleiner Teil der Ammonium-Ionen reagiert. Das reicht aus, um die H₃O⁺-Konzentration zu erhöhen.<span class="reaction">NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺</span>'},
{short:'Ladung und Säurewirkung',error:true,ask:'Wo liegt der Denkfehler?',mat:note('Eine KCl-Lösung bei 25 °C','K⁺ ist positiv geladen wie NH₄⁺. Also muss auch eine Kaliumchlorid-Lösung sauer sein.'),
hint:'Was ist laut Brønsted für eine Säure entscheidend? Vergleiche K⁺ und NH₄⁺.',
ans:[
['Aus der positiven Ladung allein folgt keine Säurewirkung.',1,'K⁺ und NH₄⁺ haben dieselbe Ladung, verhalten sich aber gegenüber Wasser unterschiedlich.'],
['KCl zerfällt in Wasser nur in neutrale Teilchen.',0,'Das Salz löst sich in K⁺- und Cl⁻-Ionen. Die Lösung ist insgesamt elektrisch neutral, die einzelnen Ionen sind geladen.'],
['Cl⁻ ist eine starke Base und bindet alle abgegebenen Protonen.',0,'Cl⁻ ist die extrem schwache korrespondierende Base der starken Säure HCl. Es nimmt in Wasser kaum Protonen auf.'],
['Gleich viele Kationen und Anionen ergeben immer pH 7.',0,'Auch NH₄Cl liefert gleich viele Kationen und Anionen. Trotzdem reagiert die Lösung sauer. Entscheidend ist das Verhalten der Ionen gegenüber Wasser.']],
why:'NH₄⁺ kann ein Proton abgeben. K⁺ selbst kann kein Proton an Wasser abgeben. Die Wassermoleküle in seiner Hydrathülle geben kaum Protonen ab. Auch Cl⁻ beeinflusst den pH kaum. Eine reine KCl-Lösung ist daher näherungsweise neutral.'},
{short:'Drei unbekannte Proben',ask:'Welche Probe enthält Natriumacetat?',mat:data('Drei Salzlösungen',[['Probe A','pH 7,00'],['Probe B','pH 8,88'],['Probe C','pH 5,13']],'NaCl, NH₄Cl und CH₃COONa in unbekannter Reihenfolge. Je 0,100 mol/L bei 25 °C.'),
hint:'Acetat ist die korrespondierende Base einer schwachen Säure. Wie wirkt sich seine Reaktion mit Wasser auf den pH aus?',
ans:[
['Probe A',0,'Der Wert 7,00 passt zu NaCl. Bei Natriumacetat wirkt das Acetat-Ion als Base.'],
['Probe B',1,'Nur Probe B ist alkalisch.'],
['Probe C',0,'Probe C ist sauer. Das passt zur Protonenabgabe von NH₄⁺ aus NH₄Cl. Acetat nimmt dagegen Protonen auf.'],
['Die Messwerte reichen zur Zuordnung nicht aus.',0,'Die drei Salze sind vorgegeben. Nur eines davon liefert ein Ion, dessen Basenwirkung den pH merklich über 7 anhebt.']],
why:'B enthält Natriumacetat. A enthält NaCl, C enthält NH₄Cl. Den erhöhten pH von B erklärt die Reaktion<span class="reaction">CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻</span>'},
{short:'pH oder pOH?',error:true,ask:'Wie korrigierst du die letzte Zeile?',mat:note('Natriumformiat bei 25 °C','c(OH⁻) ≈ 2,3714 · 10⁻⁶ mol/L<br>−lg(2,3714 · 10⁻⁶) ≈ 5,625<br>Also ist der pH etwa 5,63.'),
hint:'Für welchen Wert verwendest du die Hydroxid-Ionen-Konzentration? Bei 25 °C gilt pH + pOH ≈ 14,00.',
ans:[
['5,625 ist der pOH. Der pH beträgt etwa 8,38.',1,'Ziehe den pOH von 14,00 ab und runde den pH erst am Ende.'],
['5,625 ist der pH. Nur die Rundung ist falsch.',0,'Die Rundung ist hier nicht der entscheidende Schritt. Gerechnet wurde mit c(OH⁻). Der pH bezieht sich auf H₃O⁺.'],
['5,625 ist der pKᵦ-Wert des Formiat-Ions.',0,'Der pKᵦ-Wert beschreibt die Basenstärke. Hier wurde der negative dekadische Logarithmus des Zahlenwerts einer OH⁻-Konzentration berechnet.'],
['Der pH beträgt 6,00, weil die Zehnerpotenz −6 ist.',0,'Der Faktor 2,3714 beeinflusst den Logarithmus ebenfalls. Außerdem gehört die Konzentration zu OH⁻ und ergibt zunächst den pOH.']],
why:'Aus c(OH⁻) folgt der pOH. Bei 25 °C ergibt sich pH ≈ 14,00 − 5,625 = 8,375 ≈ 8,38. Der Wert über 7 passt zur Basenwirkung des Formiats.'},
{short:'Zwei Basen vergleichen',multi:true,ask:'Welche Aussagen treffen auf die beiden Lösungen zu?',mat:data('Natriumformiat und Natriumacetat',[['HCOOH','pKₛ = 3,75'],['CH₃COOH','pKₛ = 4,75']],'Getrennte Salzlösungen mit jeweils 0,050 mol/L bei 25 °C.'),
hint:'Berechne für beide Anionen pKᵦ ≈ 14,00 − pKₛ. Die stärkere Base hat den kleineren pKᵦ-Wert.',
ans:[
['Acetat ist die stärkere der beiden Basen.',1,'Für Acetat ist pKᵦ = 9,25 kleiner als für Formiat mit pKᵦ = 10,25.'],
['Die Natriumacetat-Lösung hat den höheren pH.',1,'Bei gleichem c₀ bildet Acetat mehr OH⁻ als Formiat.'],
['Formiat ist die stärkere Base, weil Methansäure die stärkere Säure ist.',0,'Je stärker eine Säure ist, desto schwächer ist ihre korrespondierende Base. Der Vergleich kehrt sich bei den Basen um.'],
['Beide Lösungen haben denselben pH, weil sie gleich viel Na⁺ enthalten.',0,'Na⁺ beeinflusst den pH hier kaum. Entscheidend sind die unterschiedlichen Basenstärken der Anionen.']],
why:'pKᵦ(Formiat) = 10,25 und pKᵦ(Acetat) = 9,25. Acetat nimmt bei gleicher Ausgangskonzentration in größerem Umfang Protonen von Wasser auf. Dadurch ist c(OH⁻) in der Acetatlösung höher.'},
{short:'Zwei wirksame Ionen',ask:'Welchen pH erwartest du für die Ammoniumacetat-Lösung?',mat:data('Ammoniumacetat',[['NH₄⁺','pKₛ = 9,25'],['CH₃COO⁻','pKᵦ = 9,25']],'0,100 mol/L bei 25 °C. Das Salz liefert beide Ionen im Verhältnis 1 ∶ 1.'),
hint:'Vergleiche die Säurestärke von NH₄⁺ mit der Basenstärke von CH₃COO⁻. Beachte auch die Stoffmengen.',
ans:[
['Etwa 7, weil sich Säure- und Basenwirkung hier ausgleichen.',1,'Beide Ionen liegen anfangs in gleichen Stoffmengen vor. Die angegebenen Konstanten sind gleich groß.'],
['Unter 7, weil nur NH₄⁺ mit Wasser reagiert.',0,'Die Säurewirkung von NH₄⁺ ist nur ein Teil der Erklärung. Acetat kann als Base Protonen aufnehmen.'],
['Über 7, weil nur Acetat mit Wasser reagiert.',0,'Auch NH₄⁺ reagiert mit Wasser. Es wirkt als Säure und beeinflusst den pH ebenfalls.'],
['Etwa 7, weil keines der beiden Ionen mit Wasser reagiert.',0,'Der Zahlenwert passt, die Begründung nicht. Sowohl NH₄⁺ als auch Acetat reagieren mit Wasser.']],
why:'NH₄⁺ wirkt als Säure, CH₃COO⁻ als Base. Bei gleichen Ausgangsmengen und gleich großen Werten für Kₛ und Kᵦ ist die Lösung im verwendeten Modell annähernd neutral. Auch bei pH 7 können also Protolysen stattfinden.'}
];
SommerCheck.add({S09:qs});
})();
