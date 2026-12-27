'use strict';

const glycinTitration=(()=>{
  const daten=`<p><b>Ansatz S · angesäuert.</b> 2,00 mmol freies Glycin und 2,00 mmol HCl in Wasser auf zusammen 20,00 mL aufgefüllt. Damit jeweils 0,100 mol/L analytisch. Die starke Säure bringt 2,00 mmol Cl⁻ ein. Keine weitere Säure, keine Base vorgelegt.</p>
    <p><b>Ansatz F · frei.</b> 20,00 mL Glycinlösung mit 0,100 mol/L ohne Säure-, Basen- oder Salzzusatz. Beide Proben bei 25 °C. Titriere mit 0,100 mol/L NaOH, soweit nicht anders angegeben. Jedes mmol NaOH liefert ein mmol Na⁺ und ein mmol OH⁻.</p>`;
  const quelle=`<p>Freies Glycin bei 25 °C · pKₛ₁ = 2,34 und pKₛ₂ = 9,60 nach Qing et al., <i>Chem. Rev.</i> 2022, Tab. 1, DOI 10.1021/acs.chemrev.1c00757. K<sub>W</sub> = 1,0 · 10⁻¹⁴ mol²/L² nach IQB. Alle hier angegebenen Kurvenwerte sind eigene Modellwerte.</p>`;
  const formen=`<div class="ion-data"><div><b>H₂G⁺ · Kation</b>H₃N⁺–CH₂–COOH</div><div><b>HG · Zwitterion</b>H₃N⁺–CH₂–COO⁻</div><div><b>G⁻ · Anion</b>H₂N–CH₂–COO⁻</div></div>`;
  const bilanz=`<article class="sheet revision"><h2>Was berechnet das Labor?</h2>
    <p>Alle Punkte sind berechnet. Das Labor berücksichtigt beide Protolysestufen, freie Wasserionen, Natrium- und Chlorid-Ionen und das Gesamtvolumen. Es berechnet den pH, bei dem sich alle Ladungen ausgleichen. Du wertest die Kurve aus und prüfst die Näherungen aus Modul 02.</p>
    <p>Das Modell nimmt vollständige Dissoziation von HCl und NaOH, additive Volumina und ideale Konzentrationen bei 25 °C an. Änderungen der Ionenstärke oder CO₂ aus der Luft können reale Messwerte verschieben.</p>${quelle}</article>`;
  // Nur die angesäuerte Probe. Die Stützstellen um 20 mL erfassen den steilen Anstieg.
  const kurve=(()=>{
    const x=v=>34+5.8*v, y=p=>160-10*p;
    const werte=new Set(Array.from({length:451},(_,i)=>i/10));
    for(let i=-49;i<=49;i++)werte.add(20+i/100);
    const pH=v=>glycinLabor.punkt(v,.1,true).p;
    const linie=[...werte].sort((a,b)=>a-b).map(v=>x(v).toFixed(2)+' '+y(pH(v)).toFixed(2)).join('L');
    return `<figure class="gly-start">
      <svg viewBox="0 0 320 210" role="img" aria-label="Ansatz S. Bei 0 mL überwiegt das Kation, bei 20 mL das Zwitterion und bei 40 mL das Anion. Der pH steigt von 1,72 über 5,99 auf 11,05.">
      <g fill="currentColor" font-size="13">
      <text x="35" y="13">pH</text>
      ${[0,4,8,12,14].map(p=>`<text x="25" y="${y(p)+4}" text-anchor="end">${p}</text><path d="M34 ${y(p)}H295" stroke="currentColor" opacity=".19"/>`).join('')}
      <path d="M34 20V160H295" fill="none" stroke="currentColor"/>
      <path d="M${linie}" stroke="currentColor" stroke-width="2.4" fill="none"/>
      ${[0,20,40].map((v,i)=>`<path d="M${x(v)} ${y(pH(v))}V160" stroke="currentColor" stroke-dasharray="3 3"/>
      <circle cx="${x(v)}" cy="${y(pH(v))}" r="4.3" fill="var(--panel)" stroke="currentColor" stroke-width="2.5"/>
      <text x="${x(v)}" y="177" text-anchor="middle">${v}</text>
      <text x="${[42,110,256][i]}" y="${[116,94,34][i]}" font-size="16" font-weight="700">${['H₂G⁺','HG','G⁻'][i]}</text>`).join('')}
      <text x="165" y="201" text-anchor="middle">Zugabe von Natronlauge in mL</text></g></svg>
      <figcaption>Ansatz S · Die Kreise markieren die jeweils häufigste Form bei 0, 20 und 40 mL.</figcaption></figure>`;
  })();
  const start=`<article class="sheet revision"><div class="over">Ansatz S · angesäuertes Glycin</div>
    <h2>Welche Glycinform überwiegt an den drei Punkten?</h2>
    <p>Wir geben Natronlauge (0,100 mol/L) zu einer angesäuerten Glycinlösung. Lies die Kurve von links nach rechts. An welcher Gruppe fehlt nach jeder Stufe ein Proton?</p>
    ${kurve}
    <div class="ion-data"><div><b>0 mL · Kation H₂G⁺</b>H₃N⁺–CH₂–COOH<br>pH 1,72 · z = +1</div><div><b>20 mL · Zwitterion HG</b>H₃N⁺–CH₂–COO⁻<br>pH 5,99 · z = 0</div><div><b>40 mL · Anion G⁻</b>H₂N–CH₂–COO⁻<br>pH 11,05 · z = −1</div></div>
    <p>Beim ersten Schritt gibt vor allem die Carboxygruppe ein Proton ab, beim zweiten die Ammoniumgruppe. Wie in <a href="#A05">A05</a> sind mehrere Formen gleichzeitig vorhanden. Die pH-Werte stammen aus dem Modell bei 25 °C.</p>
    <p class="ion-equation">H₂G⁺ + OH⁻ ⇌ HG + H₂O<br>HG + OH⁻ ⇌ G⁻ + H₂O</p></article>`;
  const vergleich=`<article class="sheet revision"><h2>Warum sind 20 mL einmal genug und einmal erst die Hälfte?</h2>
    <p><b>S mit Säure.</b> In 20,00 mL sind 2,00 mmol Glycin und 2,00 mmol HCl vorgelegt. 20,00 mL Lauge liefern 0,100 mmol/mL · 20,00 mL = 2,00 mmol OH⁻. Damit ist die zugesetzte Säure formal ausgeglichen. Es überwiegt HG. Noch einmal 20,00 mL setzen formal das gesamte HG zu G⁻ um.</p>
    <p><b>F ohne Säure.</b> Wir lösen 2,00 mmol Glycin ohne HCl und füllen mit Wasser auf 20,00 mL auf. Bereits am Start überwiegt HG. Nach 20,00 mL derselben Lauge überwiegt G⁻. Der pH liegt bei 11,14. G⁻ reagiert als Base mit Wasser zu HG und OH⁻.</p>
    <p>Das Ende einer stöchiometrischen Stufe heißt <b>Äquivalenzpunkt (ÄP)</b>. Seine Lage folgt aus den Stoffmengen. Bei S liegen die ÄP bei 20 und 40 mL, bei F gibt es mit Lauge nur einen bei 20 mL.</p>
    <p><b>Selbsttest.</b> Kannst du für beide Ansätze bei 20 mL die Hauptform begründen? Prüfe dich im <a href="#A07/modell">Labor</a>. Damit kannst du <a href="#A08">zu A08 weitergehen</a>.</p></article>`;
  const info=start+vergleich+`<article class="sheet revision"><h2>Warum steigt der pH um 30 mL nur langsam?</h2>
    <p>In S steigt der pH von 29 auf 30 mL nur von 9,51 auf 9,60. HG fängt zugegebenes OH⁻ ab. Sein Partner G⁻ kann Protonen von H₃O⁺ aufnehmen. Beide sind reichlich vorhanden. Nahe 20 mL überwiegt HG so stark, dass die beiden geladenen Formen kaum vorhanden sind. Hier genügen 0,20 mL für den Sprung von pH 4,68 auf 7,30.</p>
    <p>Aus <a href="../../SaeureBase/pufferrechnung.html">S12 · Pufferrechnung</a> kennst du die Beziehung für die Gleichgewichtskonzentrationen. In derselben Lösung kürzt sich das gemeinsame Volumen im Verhältnis.</p>
    <p class="ion-equation">pH = pKₛ + lg[c(Base)/c(Säure)]</p>
    <p>H₂G⁺/HG puffert um pKₛ₁ = 2,34 und HG/G⁻ um pKₛ₂ = 9,60. Als Orientierung dient pKₛ ± 1. Wie viel Säure oder Base der Puffer abfangen kann, hängt von den Mengen ab.</p>
    <p><b>Für die Näherung</b> rechnest du zuerst aus, wie viel nach vollständigem Umsatz der Zugabe übrig bliebe. Verwende diese Vorbilanz nur, wenn beide Partner vorliegen und freie H₃O⁺, OH⁻ und die dritte Glycinform im Vergleich zu beiden Mengen wenig ausmachen. Am ÄP darf keine formale Null in den Quotienten. Prüfe dort die Reaktion mit Wasser.</p>
    <p><a href="#A07/beispiele">Rechne mit S bei 25 mL</a> · <a href="../../SaeureBase/titration.html">Wiederhole die Kurvenauswertung in S17</a></p></article>
    <article class="sheet revision"><h2>Ist bei halber Zugabe gleich viel von beiden Formen da?</h2>
    <p>Der stöchiometrische Halbäquivalenzpunkt (HÄP) liegt auf halber Volumenstrecke einer Stufe. Bei S sind das 10 und 30 mL. Vergleiche für die erste Stufe die beiden Marken im <a href="#A07/vertiefung/A07-08-kurve">Kurvenauftrag</a>.</p>
    <details><summary>Modellvergleich · 8,69 oder 10,00 mL?</summary>
    <p>Bei rund 8,69 mL sind H₂G⁺ und HG gleich häufig. Daher ist pH ≈ pKₛ₁ = 2,34. Bei 10,00 mL ist die Hälfte der vorgelegten Säuremenge formal neutralisiert. Das Modell liefert aber pH 2,44.</p>
    <p>Schon beim Start gibt H₂G⁺ Protonen an Wasser ab. Etwa 81 % liegen als H₂G⁺ und 19 % als HG vor. Bei 10,00 mL sind noch 0,110 mmol H₃O⁺ frei. Daher liegen statt formal je 1,00 mmol rund 0,890 mmol H₂G⁺ und 1,110 mmol HG vor.</p></details>
    <details><summary>Modellvergleich · Wie nahe liegt ÄP 1 am pI?</summary>
    <p>Am <a href="#A06">pI von Glycin</a> (5,97) sind H₂G⁺ und G⁻ gleich häufig. Am ersten ÄP von S gleichen sich Na⁺ und Cl⁻ aus. Da mehr H₃O⁺ als OH⁻ vorliegt, muss etwas mehr G⁻ als H₂G⁺ vorliegen. Der pH ist mit 5,99 etwas höher als der pI.</p></details>
    <details><summary>Ansätze und Datenquelle</summary>${daten}${quelle}</details></article>`;
  const beispiele=`<article class="sample"><div class="over">Durchgearbeitetes Beispiel</div><h2>Wie bestimmst du den pH nach 25,00 mL?</h2><p>Ansatz S · Je 2,00 mmol Glycin und HCl in zusammen 20,00 mL. Die Natronlauge hat c = 0,100 mol/L. Nutze pKₛ₂ = 9,60.</p>
    <ol><li><b>Stufe finden.</b> In S sind 0,100 mmol/mL · 25,00 mL = 2,500 mmol NaOH zugegeben. Nach Ausgleich von 2,00 mmol HCl bleiben formal 0,500 mmol zum Umsetzen von HG.</li>
    <li><b>Partner bilanzieren.</b> Aus 2,00 mmol HG entstehen 0,500 mmol G⁻, 1,500 mmol HG bleiben. Beide Mengen verteilen sich auf 45,00 mL. Im Verhältnis kürzt sich das gemeinsame Volumen.</li>
    <li><b>pH schätzen.</b> Mehr HG als G⁻ spricht für einen Wert unter 9,60. Mit dem zweiten Paar erhältst du pH ≈ 9,60 + lg(0,500/1,500) = 9,1229… ≈ 9,12.</li>
    <li><b>Näherung testen.</b> c(OH⁻) ≈ 10<sup>9,123 − 14</sup> mol/L ≈ 1,33 · 10⁻⁵ mol/L. In 0,04500 L sind das 0,00060 mmol, nur rund 0,12 % der kleineren Menge. Bei diesem hohen pH sind auch H₃O⁺ und H₂G⁺ vernachlässigbar. Das Labor bestätigt 9,12.</li></ol>${quelle}</article>
    <article class="sample"><div class="over">Angeleitetes Beispiel</div><h2>Was ändert die doppelte Laugenkonzentration?</h2>
    <p>Titriere S mit 0,200 mol/L NaOH. Finde das Volumen für die gleiche formale Zusammensetzung wie oben. Entscheide, ob auch die Konzentrationen gleich bleiben. Kontrolliere den pH im <a href="#A07/modell">Labor</a>.</p>
    <details><summary>Hinweis</summary><p>Halte die Stoffmenge der Base fest. Welche Größe kürzt sich nur beim Bilden eines Verhältnisses?</p></details>
    <details class="loesungsweg"><summary>Musterlösung</summary><p>v = 2,500 mmol/(0,200 mmol/mL) = 12,50 mL. Die formalen Mengen bleiben 0,500 und 1,500 mmol. In 32,50 mL liegen formal 0,0154 und 0,0462 mol/L vor, zuvor 0,0111 und 0,0333 mol/L. Das Verhältnis bleibt 1/3, damit pH ≈ 9,12. Beim kleineren Volumen sinkt die geschätzte freie OH⁻-Menge auf 1,33 · 10⁻⁵ mol/L · 0,03250 L ≈ 0,00043 mmol. Die übrigen kleinen Beiträge bleiben vernachlässigbar. Das Labor zeigt ebenfalls 9,12. Unveränderte Näherungswerte garantieren keine exakt gleichen pH-Werte.</p></details></article>`;
  const material=`<article class="sheet"><h2>Material · Zwei Glycinproben</h2>${daten}${formen}${quelle}<p>Rechne mit additiven Volumina und idealen Konzentrationen. Trage Zahlen ohne Einheit ein, gerundet wie am Feld angegeben. Vergleiche deine Herleitung anschließend mit der Musterlösung.</p><a href="#A07/modell">Zum Titrationslabor →</a></article>`;
  return [
    {id:'information',titel:'Information & Wiederholung',text:info},
    {id:'beispiele',titel:'Beispiele',text:beispiele},
    {id:'modell',titel:'Titrationslabor',text:`<article class="sheet"><div class="over">Glycin · 25 °C</div><h2>Wie verändert die Startform die Kurve?</h2><p>Starte mit S (HCl) und 0,100 mol/L NaOH. Vergleiche bei 0, 20 und 40 mL die Hauptformen. Stelle wieder 20 mL ein. Sage voraus, welche Form ohne HCl überwiegt, und wechsle dann zu F.</p><glycin-labor></glycin-labor></article><article class="sheet"><h2>Proben und Kurzzeichen</h2>${daten}${formen}<p>Die stärkere Maßlösung enthält 0,200 mol/L NaOH. In beiden Fällen zeigt die Achse das zugegebene Volumen der Lösung.</p></article>${bilanz}`},
    {id:'ueben',titel:'Üben',text:'<article class="sheet"><h2>Beginne mit „Zwei Flaschen, derselbe Messpunkt“</h2><p><a href="#A07/ueben/A07-03">Vergleiche die Formen bei 20 mL.</a> Für die Pufferrechnung geht es danach zu <a href="#A07/ueben/A07-04">„Ein Puffer nimmt Lauge auf“</a>. Die Wahlrechnungen dienen der Modellkontrolle. Alle Übungen in A07 sind freiwillig. Für den Gruppenabschluss genügen die Kernaufgaben in A05 und A06.</p></article>'+material,aufgaben:titrationsAufgaben.slice(0,7)},
    {id:'vertiefung',titel:'Vertiefung',text:'<fruehere-antworten gruppe="A07/vertiefung"></fruehere-antworten>'+material,aufgaben:titrationsAufgaben.slice(7)}
  ];
})();
