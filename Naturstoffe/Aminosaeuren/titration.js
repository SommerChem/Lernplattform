'use strict';

const glycinTitration=(()=>{
  const daten=`<p><b>Ansatz S · angesäuert.</b> 2,00 mmol freies Glycin und 2,00 mmol HCl in Wasser auf zusammen 20,00 mL aufgefüllt. Damit jeweils 0,100 mol/L analytisch. Die starke Säure bringt 2,00 mmol Cl⁻ ein. Keine weitere Säure, keine Base vorgelegt.</p>
    <p><b>Ansatz F · frei.</b> 20,00 mL Glycinlösung mit 0,100 mol/L ohne Säure-, Basen- oder Salzzusatz. Beide Proben bei 25 °C. Titriere mit 0,100 mol/L NaOH, soweit nicht anders angegeben. Jedes mmol NaOH liefert ein mmol Na⁺ und ein mmol OH⁻.</p>`;
  const quelle=`<p>Freies Glycin bei 25 °C · pKₛ₁ = 2,34 und pKₛ₂ = 9,60 nach Qing et al., <i>Chem. Rev.</i> 2022, Tab. 1, DOI 10.1021/acs.chemrev.1c00757. K<sub>W</sub> = 1,0 · 10⁻¹⁴ mol²/L² nach IQB. Alle hier angegebenen Kurvenwerte sind eigene Modellwerte.</p>`;
  const formen=`<div class="ion-data"><div><b>H₂G⁺ · Kation</b>H₃N⁺–CH₂–COOH</div><div><b>HG · Zwitterion</b>H₃N⁺–CH₂–COO⁻</div><div><b>G⁻ · Anion</b>H₂N–CH₂–COO⁻</div></div>`;
  const bilanz=`<article class="sheet revision"><h2>Wie entsteht ein Kurvenpunkt?</h2>
    <p>Wir rechnen im idealen Konzentrationsmodell. HCl und NaOH dissoziieren vollständig, die Volumina addieren sich. Die Rechnung vernachlässigt Aktivitätskorrekturen, CO₂-Aufnahme und Temperaturänderungen. Die Ionenstärke ändert sich während der Zugabe. Deshalb können reale Messwerte abweichen.</p>
    <ol><li><b>Verdünnen.</b> Bei Zugabe v ist V = 20,00 mL + v. Die Stoffbilanz lautet c(H₂G⁺) + c(HG) + c(G⁻) = 2,00 mmol/V. Für c(Na⁺) gilt c(NaOH) · v/V, für c(Cl⁻) in S gilt 2,00 mmol/V, in F null. mmol/mL und mol/L haben denselben Zahlenwert.</li>
    <li><b>Verteilen.</b> Setze probeweise einen pH ein. Zu einem Teil HG gehören 10<sup>2,34 − pH</sup> Teile H₂G⁺ und 10<sup>pH − 9,60</sup> Teile G⁻. Teile jedes Gewicht durch die Summe der drei Gewichte und multipliziere mit der Gesamtkonzentration. So erhältst du alle drei Konzentrationen.</li>
    <li><b>Wasser einbeziehen.</b> c(H₃O⁺) = 10<sup>−pH</sup> mol/L und c(OH⁻) = K<sub>W</sub>/c(H₃O⁺). Die Autoprotolyse zählt auch bei ausgeglichenen Zuschauerionen.</li>
    <li><b>Ladungen prüfen.</b> Der passende pH erfüllt die Gleichung</li></ol>
    <p class="ion-equation">c(H₃O⁺) + c(Na⁺) + c(H₂G⁺) = c(OH⁻) + c(Cl⁻) + c(G⁻)</p>
    <p>Ist die linke Seite größer, erhöhe den Probe-pH. Dabei sinken die positiven und steigen die negativen Beiträge. Das Labor halbiert das Suchintervall zwischen 0 und 14 wiederholt und zeichnet den berechneten pH über v. Dieses Verfahren gilt auch am Start, an beiden ÄP und bei Überschuss.</p>${quelle}</article>`;
  const info=`<article class="sheet revision"><div class="over">Materialgestützte Anwendung · Glycin</div>
    <h2>Warum steigt der pH bei gleicher Zugabe einmal kaum und einmal sprunghaft?</h2>
    <p>In Probe S hebt 1,00 mL Natronlauge den pH von 9,51 auf 9,60, wenn du bei 29,00 mL beginnst. Zwischen 19,90 und 20,10 mL genügt schon ein Fünftel dieser Zugabe für einen Anstieg von 4,68 auf 7,30. Was fängt das Hydroxid im ersten Fall ab?</p>${daten}${quelle}</article>
    <article class="sheet revision"><h2>Welche Gruppe gibt ein Proton ab?</h2>
    <p>Erinnere dich an <a href="#A05">A05</a>. Die Ladungsfolge +1 → 0 → −1 ergibt sich aus zwei aufeinanderfolgenden Protonenabgaben. G⁻ steht für das Glycinat-Ion. Die vorangestellten H in HG und H₂G⁺ zählen die zusätzlich gebundenen Protonen.</p>${formen}
    <p class="ion-equation">H₂G⁺ + OH⁻ ⇌ HG + H₂O<br>HG + OH⁻ ⇌ G⁻ + H₂O</p>
    <p>Erst gibt überwiegend die Carboxygruppe, dann die Ammoniumgruppe ein Proton ab. Auch H₃O⁺ reagiert mit OH⁻ zu Wasser. In S ist ein Proton pro Glycin zusätzlich eingebracht. Schon am Start liegen durch Protolyse rund 81 % H₂G⁺ und 19 % HG vor. Die formale Stoffmengenrechnung zählt eingebrachte Protonen unabhängig davon, ob sie gerade an Glycin oder Wasser gebunden sind.</p></article>
    <article class="sheet revision"><h2>Wo liegen die Stufen auf der Volumenachse?</h2>
    <p>Ein Äquivalent Base entspricht hier 2,00 mmol NaOH für 2,00 mmol Glycin. Mit 0,100 mmol/mL benötigst du dafür 20,00 mL. Ein Äquivalenzpunkt (ÄP) ist durch den stöchiometrischen Umsatz einer Stufe bestimmt. Der stöchiometrische Halbäquivalenzpunkt (HÄP) liegt auf halber Volumenstrecke dieser Stufe.</p>
    <div class="ion-data"><div><b>S · 10,00 und 20,00 mL</b>Bei 10,00 mL liegt HÄP 1. Bei 20,00 mL gleicht die zugeführte Base genau die vorgelegte HCl aus (ÄP 1). Formal bleibt HG.</div>
    <div><b>S · 30,00 und 40,00 mL</b>Bei 30,00 mL ist die zweite Stufe halb (HÄP 2), bei 40,00 mL ganz umgesetzt (ÄP 2). Formal bleibt G⁻.</div>
    <div><b>F · 10,00 und 20,00 mL</b>Hier startest du formal mit HG. Nur die Stufe zu G⁻ bleibt für die Titration mit Base.</div></div>
    <p>Am letzten ÄP reagiert G⁻ als Base mit Wasser zu HG und OH⁻. Deshalb liegt der pH über 7. Danach wächst der Beitrag überschüssiger Lauge. Prüfe, ob er gegenüber der Basenreaktion schon dominiert. Der größte messbare Anstieg kann je nach Stufe und Messabstand unterschiedlich deutlich sein.</p></article>
    <article class="sheet revision"><h2>Wann puffert die Probe?</h2>
    <p>Bei 29,00 mL stehen in S noch reichlich HG und G⁻ zur Verfügung. HG fängt OH⁻ ab, G⁻ bindet zugeführte Protonen. Das Verhältnis ändert sich wenig. Nahe 20,00 mL fehlen dagegen nennenswerte Mengen beider geladener Partner. Schon wenig Lauge verschiebt den pH stark.</p>
    <p>Für ein konjugiertes Paar folgt aus dem Massenwirkungsgesetz im Konzentrationsmodell</p>
    <p class="ion-equation">pH = pKₛ + lg[c(Base)/c(Säure)]</p>
    <p>Der pKₛ kennzeichnet die jeweilige Stufe. Der pH beschreibt die aktuelle Lösung. Bei gleichen Gleichgewichtskonzentrationen ist pH = pKₛ. Ein Verhältnis von 0,1 bis 10 ergibt als Faustbereich pKₛ ± 1, hier 1,34–3,34 und 8,60–10,60. Wie viel Säure oder Base aufgenommen werden kann, hängt auch von den verfügbaren Mengen ab.</p>
    <p><b>Vorsicht beim Einsetzen.</b> Du darfst Gleichgewichtsmengen durch stöchiometrische Restmengen annähern, wenn beide Partner vorliegen und freie H₃O⁺, OH⁻ und die dritte Form gegenüber beiden Mengen wenig ausmachen. Bei rechnerisch aufgebrauchtem Partner wechsle zur Bilanz. Am ersten HÄP von S sind noch 0,110 mmol H₃O⁺ vorhanden. Statt je 1,00 mmol erhältst du rund 0,890 mmol H₂G⁺ und 1,110 mmol HG. Damit ist pH ≈ 2,44. Schon bei 8,69 mL sind die beiden etwa gleich häufig.</p>
    <h3>Ist ÄP 1 der isoelektrische Punkt?</h3>
    <p>Aus <a href="#A06">A06</a> kennst du den pI = (2,34 + 9,60)/2 = 5,97. Hier sind H₂G⁺ und G⁻ gleich häufig. Am ÄP 1 von S gleichen sich Na⁺ und Cl⁻ aus. Bei pH 5,97 gäbe es aber mehr H₃O⁺ als OH⁻. Die Ladungsbilanz erfordert einen kleinen Überschuss an G⁻ und liefert pH 5,99. Die Nähe zum pI ist eine Näherung. F erreicht bei demselben Volumen bereits pH 11,14.</p>
    <a href="#A07/modell">Vergleiche S und F im Titrationslabor →</a></article>${bilanz}`;
  const beispiele=`<article class="sample"><div class="over">Durchgearbeitetes Beispiel</div><h2>Wie bestimmst du den pH nach 25,00 mL?</h2>${daten}
    <ol><li><b>Stufe finden.</b> In S sind 0,100 mmol/mL · 25,00 mL = 2,500 mmol NaOH zugegeben. Nach Ausgleich von 2,00 mmol HCl bleiben formal 0,500 mmol zum Umsetzen von HG.</li>
    <li><b>Partner bilanzieren.</b> Aus 2,00 mmol HG entstehen 0,500 mmol G⁻, 1,500 mmol HG bleiben. Beide Mengen verteilen sich auf 45,00 mL. Im Verhältnis kürzt sich das gemeinsame Volumen.</li>
    <li><b>pH schätzen.</b> Mehr HG als G⁻ spricht für einen Wert unter 9,60. Mit dem zweiten Paar erhältst du pH ≈ 9,60 + lg(0,500/1,500) = 9,1229… ≈ 9,12.</li>
    <li><b>Näherung testen.</b> c(OH⁻) ≈ 10<sup>9,123 − 14</sup> mol/L ≈ 1,33 · 10⁻⁵ mol/L. In 0,04500 L sind das 0,00060 mmol, nur rund 0,12 % der kleineren Menge. c(H₃O⁺) liegt unter 10⁻⁹ mol/L. H₂G⁺ relativ zu HG macht 10<sup>2,34 − 9,123</sup> ≈ 1,65 · 10⁻⁷ aus. Die Bilanz bestätigt pH 9,1222… und damit dieselbe Rundung.</li></ol>${quelle}</article>
    <article class="sample"><div class="over">Angeleitetes Beispiel</div><h2>Was ändert die doppelte Laugenkonzentration?</h2>
    <p>Titriere S mit 0,200 mol/L NaOH. Finde das Volumen für die gleiche formale Zusammensetzung wie oben. Entscheide, ob auch die Konzentrationen gleich bleiben. Kontrolliere den pH im <a href="#A07/modell">Labor</a>.</p>
    <details><summary>Hinweis</summary><p>Halte die Stoffmenge der Base fest. Welche Größe kürzt sich nur beim Bilden eines Verhältnisses?</p></details>
    <details class="loesungsweg"><summary>Musterlösung</summary><p>v = 2,500 mmol/(0,200 mmol/mL) = 12,50 mL. Die formalen Mengen bleiben 0,500 und 1,500 mmol. In 32,50 mL liegen formal 0,0154 und 0,0462 mol/L vor, zuvor 0,0111 und 0,0333 mol/L. Das Verhältnis bleibt 1/3, damit pH ≈ 9,12. Beim kleineren Volumen sinkt die geschätzte freie OH⁻-Menge auf 1,33 · 10⁻⁵ mol/L · 0,03250 L ≈ 0,00043 mmol. Die übrigen kleinen Beiträge bleiben vernachlässigbar. Das Labor zeigt ebenfalls 9,12. Unveränderte Näherungswerte garantieren keine exakt gleichen pH-Werte.</p></details></article>`;
  const material=`<article class="sheet"><h2>Material · Zwei Glycinproben</h2>${daten}${formen}${quelle}<p>Rechne mit additiven Volumina und idealen Konzentrationen. Trage Zahlen ohne Einheit ein, gerundet wie am Feld angegeben. Vergleiche deine Herleitung anschließend mit der Musterlösung.</p><a href="#A07/modell">Zum Titrationslabor →</a></article>`;
  return [
    {id:'information',titel:'Information & Wiederholung',text:info},
    {id:'beispiele',titel:'Beispiele',text:beispiele},
    {id:'modell',titel:'Titrationslabor',text:`<article class="sheet"><div class="over">Glycin · 25 °C</div><h2>Wo schneiden sich die Kurven der Ladungsformen?</h2><p>Vergleiche 8,69 und 10,00 mL im Startansatz. Ordne dann unter dem Diagramm die Stufen zu.</p><glycin-labor></glycin-labor></article><article class="sheet"><h2>Proben und Kurzzeichen</h2>${daten}${formen}<p>Die stärkere Maßlösung enthält 0,200 mol/L NaOH. In beiden Fällen zeigt die Achse das zugegebene Volumen der Lösung.</p></article>${bilanz}`},
    {id:'ueben',titel:'Üben',text:material,aufgaben:titrationsAufgaben.slice(0,7)},
    {id:'vertiefung',titel:'Vertiefung',text:material,aufgaben:titrationsAufgaben.slice(7)}
  ];
})();
