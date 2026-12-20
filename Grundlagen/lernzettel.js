(async()=>{
  'use strict';
  const r=await grundlagen.routen();
  const by=id=>document.getElementById(id);
  if(!r.blatt){
    by('hinweis').textContent='Der Lernzettel ist noch nicht freigegeben.';
    by('retour').href=r.regel.aktiv?'index.html':'../index.html#modul00';
    if(!r.regel.aktiv) by('retour').textContent='← Zur Themenauswahl';
    return;
  }
  const inhalt=[
    ['Vom Ion zur Gleichung','Was ist fest vorgegeben, was darf ich ändern?',`
      <h3>1 · Ladungen lesen</h3>
      <p>Die hochgestellte Zahl mit Vorzeichen beschreibt die Ladung eines Ions. Bei einer einfachen Ladung entfällt die 1.</p>
      <table><thead><tr><th>Positive Ionen</th><th>Negative Ionen</th></tr></thead><tbody>
        <tr><td>Na⁺ Natrium · NH₄⁺ Ammonium</td><td>Cl⁻ Chlorid · OH⁻ Hydroxid</td></tr>
        <tr><td>Mg²⁺ Magnesium · Ca²⁺ Calcium</td><td>NO₃⁻ Nitrat · SO₄²⁻ Sulfat</td></tr>
        <tr><td>Al³⁺ Aluminium</td><td>O²⁻ Oxid · PO₄³⁻ Phosphat</td></tr>
      </tbody></table>
      <h3>2 · Ein neutrales Salz bilden</h3>
      <p>Suche das kleinste ganzzahlige Verhältnis mit Gesamtladung null. Ein Mg²⁺ braucht zwei Cl⁻. Die Verhältnisformel von Magnesiumchlorid ist MgCl₂.</p>
      <div class="merk"><b>Aluminiumsulfat · Al₂(SO₄)₃</b>
      <p>2 Al³⁺ und 3 SO₄²⁻ ergeben 2 · (+3) + 3 · (−2) = 0. Die 3 vervielfacht die ganze Sulfatgruppe. Eine Formeleinheit enthält 2 Al, 3 S und 3 · 4 = 12 O.</p>
      <p>Die Vorzahl in <b>2 Al₂(SO₄)₃</b> verdoppelt alle Anzahlen auf 4 Al, 6 S und 24 O.</p></div>
      <h3>3 · Eine Reaktion ausgleichen</h3>
      <p>Aluminium reagiert mit Chlor zu Aluminiumchlorid. Aus Al³⁺ und Cl⁻ folgt AlCl₃. Elementares Chlor liegt als Cl₂ vor. Für 6 Cl-Atome brauchst du 3 Cl₂ und 2 AlCl₃. Ergänze zuletzt das Aluminium.</p>
      <p class="formel">2 Al + 3 Cl₂ → 2 AlCl₃</p>
      <table><thead><tr><th>Bilanz</th><th>Links</th><th>Rechts</th></tr></thead><tbody>
        <tr><th>Vorzahlen</th><td>2 für Al, 3 für Cl₂</td><td>2 für AlCl₃</td></tr>
        <tr><th>Al-Atome</th><td>2 · 1 = 2</td><td>2 · 1 = 2</td></tr>
        <tr><th>Cl-Atome</th><td>3 · 2 = 6</td><td>2 · 3 = 6</td></tr>
        <tr><th>Gesamtladung</th><td>0</td><td>0</td></tr>
      </tbody></table>
      <p><b>Fehlerprobe</b> · AlCl₂ würde die Zusammensetzung ändern. Beim Ausgleichen veränderst du nur Vorzahlen. Prüfe jede Atomsorte und die Gesamtladung getrennt. Kürze gemeinsame Faktoren.</p>`],
    ['Vom Messwert zur Stoffmenge','Was steht im Nenner? Markiere zuerst den Bezug deiner Angabe.',`
      <h3>1 · Einheiten passend wählen</h3>
      <p>kilo (k) = 10³ · milli (m) = 10⁻³ · mikro (µ) = 10⁻⁶</p>
      <p>1 kg = 1000 g · 1 g = 1000 mg · 1 mmol = 1000 µmol<br>1 mL = 1 cm³ = 0,001 L. Für c in mol/L rechnest du 25 mL in 0,025 L um.</p>
      <h3>2 · Vom Wiegen oder Zählen zu n</h3>
      <p class="formel">n = m/M = N/N<sub>A</sub></p>
      <p>Teile die Masse m in g durch die molare Masse M in g/mol. Oder teile die Teilchenzahl N durch die Avogadro-Konstante N<sub>A</sub> ≈ 6,022 · 10²³ mol⁻¹. Benenne die Teilchen. 1 mol O₂ enthält 1 mol Moleküle und damit 2 mol O-Atome.</p>
      <h3>3 · Die richtige Größe auswählen</h3>
      <table><thead><tr><th>Größe</th><th>Zähler / Nenner für Stoff A in Lösung</th><th>Beispiel&shy;einheit</th></tr></thead><tbody>
        <tr><th>Dichte ρ</th><td>Masse der Lösung / Volumen der Lösung</td><td>g/mL</td></tr>
        <tr><th>Massen&shy;anteil w</th><td>Masse von A / Masse der Lösung</td><td>1 oder %</td></tr>
        <tr><th>Massen&shy;konzentration β</th><td>Masse von A / Volumen der Lösung</td><td>g/L</td></tr>
        <tr><th>Stoffmengen&shy;konzentration c</th><td>Stoffmenge von A / Volumen der Lösung</td><td>mol/L</td></tr>
      </tbody></table>
      <p>Für w steht in der IQB-Sammlung ω. Setze 5 % als 0,05 ein. Mit ρ in g/L und M in g/mol gilt β = w · ρ und c = β/M.</p>
      <h3>4 · Verdünnen im Messkolben</h3>
      <div class="merk"><b>Auf 100,0 mL auffüllen</b> bedeutet, dass die gesamte Lösung nach dem Auffüllen 100,0 mL einnimmt. Eine Zugabe von 100,0 mL Wasser wäre etwas anderes. Fülle bis zur Marke auf und mische gründlich.</div>
      <p>Ohne Reaktion oder Verlust bleibt die Stoffmenge der entnommenen Portion erhalten. Daher gilt c₁ · V₁ = c₂ · V₂.</p>
      <p><b>Hinweg</b> · 10,0 mL Stammlösung mit 0,500 mol/L enthalten 0,500 mol/L · 0,0100 L = 0,00500 mol. Nach dem Auffüllen gilt c₂ = 0,00500 mol / 0,1000 L = <b>0,0500 mol/L</b>.</p>
      <p><b>Rückweg</b> · Welche Portion brauchst du für dasselbe Ziel? V₁ = 0,0500 mol/L · 0,1000 L / (0,500 mol/L) = 0,0100 L = <b>10,0 mL</b>.</p>`],
    ['Vom Verhältnis zum Ergebnis','Welcher Stoff begrenzt die Reaktion und wie viel bleibt übrig?',`
      <h3>Vorzahlen gelten für umgesetzte Stoffmengen</h3>
      <p class="formel">2 Al + 3 Cl₂ → 2 AlCl₃</p>
      <p>Gesucht oben, Bezug unten. Aus 0,20 mol Al folgen 0,20 mol · <b>3/2</b> = 0,30 mol Cl₂ als Bedarf. Zurück ergeben 0,30 mol Cl₂ · <b>2/3</b> = 0,20 mol Al.</p>
      <h3>Sieben Schritte · Magnesium mit Salzsäure</h3>
      <p>Rechne mit vollständigem Umsatz bis zur Begrenzung ohne Nebenreaktionen. Im Modell entsteht je Mol HCl ein Mol H₃O⁺.</p>
      <ol>
        <li><b>Gleichung prüfen</b> · Mg + 2 H₃O⁺ → Mg²⁺ + H₂ + 2 H₂O<br>Je Seite 1 Mg, 6 H, 2 O und die Gesamtladung +2.</li>
        <li><b>Ordnen</b> · 1,215 g Mg mit M = 24,3 g/mol und 60,0 mL Säure mit c = 1,00 mol/L. Gesucht sind Mg-Restmasse und Gasvolumen.</li>
        <li><b>In mol umrechnen</b> · n(Mg) = 1,215 g / (24,3 g/mol) = 0,0500 mol.<br>n(H₃O⁺) = 1,00 mol/L · 0,0600 L = 0,0600 mol.</li>
        <li><b>Bedarf vergleichen</b> · 0,0500 mol Mg bräuchten 0,100 mol H₃O⁺. Die Säure begrenzt. Ihr Quotient 0,0600 mol / 2 ist kleiner als 0,0500 mol / 1.</li>
        <li><b>Umsatz bestimmen</b> · 0,0300 mol Mg reagieren zu 0,0300 mol H₂. Es bleiben 0,0500 mol − 0,0300 mol = 0,0200 mol Mg.</li>
        <li><b>Zielgrößen berechnen</b> · m(Rest) = 0,0200 mol · 24,3 g/mol = <b>0,486 g</b>.<br>V(H₂) = 0,0300 mol · 24,0 L/mol = <b>0,720 L</b> unter den unten genannten Bedingungen.</li>
        <li><b>Prüfen</b> · 0,729 g verbraucht + 0,486 g übrig = 1,215 g. Bei gleicher Säuremenge bringt noch mehr Mg kein zusätzliches Gas.</li>
      </ol>
      <h3>Drei Bilanzen unterscheiden</h3>
      <p><b>Verdünnen</b> · n bleibt gleich. <b>Mischen</b> · Ohne Verbrauch oder Verlust desselben Stoffs addierst du n₁ + n₂ und teilst für c durch das Endvolumen. Volumina nur bei vorgegebener Additivität addieren. <b>Reagieren</b> · Rest = Anfang − Verbrauch. Bei exakt passendem Verhältnis bleiben beide Eduktreste null.</p>
      <div class="merk"><b>Gaszustand prüfen</b> · Vₘ = V/n. Hier ist Vₘ = 24,0 L/mol bei 20 °C und 1013 hPa als Schulwert vorgegeben. Für ein ideales Gas gilt <b>pV = nRT</b> mit absolutem Druck p in Pa, V in m³, n in mol, T in K und R ≈ 8,314462618 J/(mol·K). T/K = ϑ/°C + 273,15. 1 m³ = 1000 L.</div>`],
    ['Vom Teilchen zur Eigenschaft','Welche Teilchen liegen vor, und was können sie bewegen?',`
      <h3>1 · Kern und Hülle zählen</h3>
      <p>Ordnungszahl Z = Protonenzahl. Massenzahl A = Protonen + Neutronen. Für ²³Na⁺ mit Z = 11 folgen 23 − 11 = 12 Neutronen und 11 − 1 = 10 Elektronen. Beim Bilden eines Ions bleibt der Kern gleich.</p>
      <h3>2 · Bindungsmodell und elektrische Leitung</h3>
      <table><thead><tr><th>Stoff</th><th>Zusammenhalt</th><th>Bewegliche Ladungen</th></tr></thead><tbody>
      <tr><td>NaCl</td><td>Entgegengesetzt geladene Ionen ziehen sich an.</td><td>Im Kristall ortsfest, in Schmelze und Lösung bewegliche Ionen.</td></tr>
      <tr><td>Kupfer</td><td>Positive Atomrümpfe und delokalisierte Elektronen.</td><td>Elektronen bewegen sich schon im festen Metall.</td></tr>
      <tr><td>Glucose</td><td>Gemeinsame Elektronenpaare im Molekül.</td><td>Neutrale Moleküle liefern beim Lösen kaum Ladungsträger.</td></tr></tbody></table>
      <h3>3 · Von der Lewis-Formel zur Form</h3>
      <p>Zähle Valenzelektronen und verteile bindende und freie Paare. Im Elektronenpaarabstoßungsmodell (EPA) halten die Bereiche am Zentralatom möglichst großen Abstand. Eine Doppelbindung zählt als ein Bereich.</p>
      <p><b>O=C=O</b> · Je zwei freie Paare an jedem O. Am C zwei Bereiche, linear (180°). Die Bindungsdipole heben sich auf.</p>
      <p><b>H–O–H</b> · Am O zwei bindende und zwei freie Paare. Vier Bereiche, gewinkeltes Molekül (etwa 104,5°). Die Bindungsdipole ergeben einen Gesamtdipol.</p>
      <div class="merk"><b>Kontaktpartner</b> · In O–H···O=C=O trifft ein positiv polarisiertes Wasser-H auf ein freies Elektronenpaar am CO₂-O. Eine Wasserstoffbrücke ist möglich. London-Kräfte wirken zwischen allen Molekülen.</div>
      <h3>4 · Den Weg vom Energieumsatz unterscheiden</h3>
      <svg viewBox="0 0 310 108" style="display:block;width:100%;max-width:330px;margin:auto" fill="currentColor" font-size="11" role="img" aria-label="Von 40 über 100 auf 10 Kilojoule. Hinbarriere 60, Rückbarriere 90 Kilojoule.">
      <path d="M24 13V90H302 M24 13L20 20M24 13L28 20M302 90L295 86M302 90L295 94 M37 62C98 62 100 20 154 20S214 83 280 83" stroke="currentColor" stroke-width="1.6" fill="none"/>
      <path d="M40 20H268M40 62H85M225 83H268" stroke="currentColor" stroke-dasharray="3 3"/>
      <path d="M65 20V62m-3 -5l3 5 3 -5M62 25l3 -5 3 5M254 20V83m-3 -5l3 5 3 -5M251 25l3 -5 3 5" stroke="currentColor" fill="none"/>
      <text x="1" y="10">E in kJ</text><text x="144" y="15">100</text><text x="36" y="76">40</text><text x="278" y="78">10</text><text x="46" y="44">60</text><text x="259" y="54">90</text><text x="100" y="104">Reaktionsverlauf</text></svg>
      <p>ΔE hin = 10 − 40 = −30 kJ, exotherm. Barrieren hin 100 − 40 = 60 kJ, zurück 100 − 10 = 90 kJ. Ein katalysierter Weg mit Gipfel bei 70 kJ senkt sie auf 30 und 60 kJ. ΔE bleibt gleich.</p>`],
    ['Was hat sich verändert?','Verfolge erst Teilchen, dann Bindungen. Prüfe am Ende Atome und Ladungen.',`
    <h3>1 · Proton oder Elektron?</h3>
    <p><b>NH₃ + H₃O⁺ → NH₄⁺ + H₂O</b> · Die Säure H₃O⁺ gibt ein Proton an die Base NH₃ ab. Am N kommt ein H dazu, die Ladung steigt um eins.</p>
    <p><b>Zn → Zn²⁺ + 2 e⁻</b> · Zink gibt Elektronen ab (Oxidation). Bei <b>Cu²⁺ + 2 e⁻ → Cu</b> nimmt das Ion sie auf (Reduktion). Beim Addieren fallen die Elektronen weg.</p>
    <h3>2 · Kette wählen und nummerieren</h3>
    <p>Längste Kette mit der Mehrfachbindung suchen. Meth-, Eth-, Prop-, But-, Pent-, Hex- für ein bis sechs C. Hier steht -an für einfache Bindungen, -en für C=C, -in für C≡C. Die Mehrfachbindung erhält die kleinste Positionszahl.</p>
    <div class="merk"><b>CH₃–CH₂–CH=CH₂</b> · Von rechts beginnt C=C bei 1. But-1-en und But-2-en liefern je mol bei vollständiger Verbrennung beide 4 mol CO₂ und 4 mol H₂O. Die Analyse verrät die Position nicht.</div>
    <h3>3 · Direkte Nachbarn lesen</h3>
    <p>Am gesättigten C zeigen –OH eine Alkoholgruppe und –NH₂ eine Aminogruppe. In –C(=O)–NH– gehört N zum Amid. –COOH zählt als eine Carboxygruppe.</p>
    <p>Am Carbonyl-C steht beim Aldehyd ein H (–CHO), beim Keton stehen zwei C. Im Ester führt –C(=O)–O– zum nächsten C.</p>
    <h3>4 · Bindungen vergleichen</h3>
    <table><thead><tr><th>Typ</th><th>Vorher → nachher · Änderungen unterstrichen</th></tr></thead><tbody>
    <tr><td>Substitution</td><td>CH₃<u>–H</u> + Cl₂ → CH₃<u>–Cl</u> + HCl unter Licht</td></tr>
    <tr><td>Addition</td><td>CH₂<u>=</u>CH₂ + H₂ → CH₃<u>–</u>CH₃</td></tr>
    <tr><td>Eliminierung</td><td>CH₃<u>–</u>CH₃ → CH₂<u>=</u>CH₂ + H₂</td></tr>
    <tr><td>Oxidation</td><td>CH₃<u>CH₂OH</u> + CuO → CH₃<u>CHO</u> + Cu + H₂O</td></tr>
    <tr><td>Veresterung</td><td>CH₃CO<u>OH</u> + HOCH₃ → CH₃CO<u>OCH₃</u> + H₂O</td></tr>
    <tr><td>Hydrolyse</td><td>CH₃CO<u>OCH₃</u> + H₂O → CH₃CO<u>OH</u> + HOCH₃</td></tr>
    </tbody></table><p>Die letzten zwei Zeilen zeigen die beiden Richtungen desselben säurekatalysierten Gleichgewichts. Auch bei der Alkoholoxidation entsteht Wasser. Suche deshalb die neue Estergruppe.</p>`]
  ];
  const box=document.querySelector('.blaetter');
  function druck(id){
    if(id) box.dataset.einzeln=id;
    else delete box.dataset.einzeln;
    window.print();
  }
  window.addEventListener('afterprint',()=>delete box.dataset.einzeln);
  by('gesamt').onclick=()=>druck();
  inhalt.forEach(([titel,frage,text],i)=>{
    const nr=i+1,id='blatt'+nr;
    const el=document.createElement('article');
    el.className='blatt';
    el.id=id;
    el.tabIndex=-1;
    el.setAttribute('aria-labelledby',id+'titel');
    box.querySelector('nav').insertAdjacentHTML('beforeend','<a href="#'+id+'">'+nr+' · '+titel+'</a>');
    el.innerHTML='<div class="blattzeile">Chemie LK · Grundlagen <b>Blatt '+nr+' / 5</b></div><h2 id="'+id+'titel">'+titel+'</h2><p class="frage">'+frage+'</p>'+text;
    const ziele=r.schritte(id);
    if(ziele.length){
      const p=document.createElement('p');
      p.className='ziele';
      p.append(nr>=4?'Üben':'Nachrechnen');
      for(const k of ziele){
        const a=document.createElement('a');
        a.href=r.hilfe(id,k);
        a.textContent=k;
        p.append(' · ',a);
      }
      el.append(p);
    }
    const fuss=document.createElement('div');
    fuss.className='blattzeile';
    fuss.textContent='Kepler-Gymnasium Pforzheim · Sommer';
    const b=document.createElement('button');
    b.textContent='Nur Blatt '+nr+' drucken';
    b.onclick=()=>druck(id);
    fuss.append(b);
    el.append(fuss);
    box.append(el);
  });
  box.insertAdjacentHTML('beforeend','<a href="index.html#zettel">← Zur Grundlagenübersicht</a>');
  by('hinweis').hidden=true;
  box.hidden=false;
  function fokus(){
    const el=by(location.hash.slice(1));
    if(el?.classList.contains('blatt')){el.focus();el.scrollIntoView({block:'start'});}
  }
  window.addEventListener('hashchange',fokus);
  fokus();
})();
