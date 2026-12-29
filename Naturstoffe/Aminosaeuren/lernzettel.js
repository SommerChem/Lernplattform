'use strict';

const lernzettel03 = (() => {
  // Jede Doppelsektion bleibt auch bei einem Direkteinstieg vollständig druckbar.
  function aufklappen(id, titel, inhalt, frage = '') {
    return `
      <div class="lz-abruf">
        ${frage ? `<p id="frage-${id}">${frage}</p>` : ''}
        <button type="button" aria-controls="text-${id}" aria-expanded="false"
          ${frage ? `aria-describedby="frage-${id}"` : ''}>${titel}</button>
      </div>
      <div id="text-${id}" class="lz-inhalt">${inhalt}</div>`;
  }
  const teile = [
    {
      id:'aufbau', titel:'Seitenketten und Chiralität', fach:[1,2,3], training:['T01','T02'], original:'2024-ht-ii-1-2',
      standard:'Bildungsplan · 3.4.4 (1), (2), (14)',
      text:`
      <p>Primäre α-Aminosäuren schreibt man ohne Formalladungen als <b>H₂N–CH(R)–COOH</b>. Die Aminogruppe sitzt am α-C-Atom neben der Carboxygruppe. Deren C zählt als C1. Alanin heißt 2-Aminopropansäure. Bei pH 7 überwiegt das Zwitterion H₃N⁺–CH(CH₃)–COO⁻ mit der Gesamtladung null.</p>
      <p><b>Rest R bei pH ≈ 7.</b> Alanin trägt –CH₃ (unpolar), Serin –CH₂OH (polar), Aspartat –CH₂–COO⁻ (negativ) und Lysin –(CH₂)₄–NH₃⁺ (positiv). Prüfe ionisierbare Seitenketten bei jedem pH neu.</p>
      ${aufklappen('aufbau', 'Fischer-Kreuz vergleichen', `
      <figure><svg viewBox="0 0 310 124" role="img" aria-label="Fischer-Projektionen von L-Alanin links und D-Alanin rechts. COOH oben, CH₃ unten. Die Aminogruppen weisen nach außen.">
        <path d="M75 26V80 M47 53H103 M235 26V80 M207 53H263" stroke="currentColor" stroke-width="2"/>
        <path d="M155 8V114" stroke="currentColor" stroke-dasharray="3 4"/>
        <g text-anchor="middle" fill="currentColor" font-size="16">
        <text x="75" y="20">COOH</text><text x="235" y="20">COOH</text>
        <text x="24" y="58">H₂N</text><text x="115" y="58">H</text><text x="195" y="58">H</text><text x="286" y="58">NH₂</text>
        <text x="75" y="96">CH₃</text><text x="235" y="96">CH₃</text>
        <text x="75" y="119" font-weight="bold">L-Alanin</text><text x="235" y="119" font-weight="bold">D-Alanin</text></g>
      </svg><figcaption>Fischer-Projektion mit COOH oben und CH₃ unten. Waagerechte Bindungen zeigen nach vorn, senkrechte nach hinten. NH₂ links ergibt L, rechts D.</figcaption></figure>
      <p>Vier verschiedene Gruppen am tetraedrischen C machen Alanin chiral. Die Spiegelbilder sind nicht deckungsgleich (Enantiomere). Glycin trägt dort zweimal H und hat keine D/L-Zuordnung.</p>
      <p><b>Übertragung auf L-Serin.</b> Unten steht –CH₂OH statt –CH₃. Die Aminogruppe bleibt links. Der Name lautet L-2-Amino-3-hydroxypropansäure. Bei pH 7 überwiegt H₃N⁺–CH(CH₂OH)–COO⁻.</p>`, 'Zeichne L-Alanin und sein Spiegelbild als Fischer-Kreuze. Vergleiche mit Glycin. Ersetze bei L-Alanin den Rest durch –CH₂OH. Benenne die Aminosäure und zeichne ihre Hauptform bei pH 7.')}
      <p><b>Beim Drehen aufpassen.</b> 90° vertauschen beim erneuten Lesen vorn und hinten. Eine Drehung um 180° in der Papierebene erhält die Konfiguration. Bringe COOH vor der Zuordnung wieder nach oben.</p>`
    },
    {
      id:'drehung', titel:'Optische Aktivität', fach:[4], training:['T03','K01'],
      standard:'Kursvertiefung · Polarimetrie mit Messdaten',
      text:`
      <p><b>Konfiguration und Messwert.</b> D und L beschreiben die Konfiguration. Aus der Fischer-Projektion folgt kein Drehsinn. Das Vorzeichen musst du messen oder nachschlagen. Ein Racemat enthält gleiche Mengen beider Enantiomere. Ihre Beiträge heben sich auf. Auch eine achirale Probe kann 0° liefern.</p>
      <p>Ein Polarimeter misst die Drehung der Schwingungsebene von linear polarisiertem Licht. Vergleiche bei gleicher Temperatur, Wellenlänge und gleichem Medium einschließlich pH.</p>
      ${aufklappen('drehung', 'Zusatz · Winkel berechnen', `
      <div class="lz-weg"><h3>Zwei Minima vergleichen</h3>
      <p>Vergleiche die beiden Dunkelstellungen nahe dem Nullpunkt. Ziehe den Blindwert vom Messwert der Probe ab.</p>
      <p><b>α = −6° − (+2°) = −8°</b><br>Vom Okular zur Quelle gesehen gegen den Uhrzeigersinn. Im Uhrzeigersinn zählt positiv.</p>
      <p>Im linearen Bereich verdoppelt die doppelte Rohrlänge bei gleicher Konzentration den Betrag. Dasselbe gilt für doppelte Konzentration bei gleicher Länge. Vergleiche eine Referenz unter identischen Bedingungen.</p></div>`, 'Die Dunkelstellung liegt mit Puffer bei +2°, mit der Probe bei −6°. Wie groß ist die korrigierte Drehung?')}`
    },
    {
      id:'ladung', titel:'Zwitterion, pI und Elektrophorese', fach:[5,6], training:['T04','T05','T06','K03'], original:'2020-nt-2-3-3',
      standard:'Säure-Base-Anwendung · 3.4.3 · pI und Elektrophorese als Kursvertiefung',
      text:`
      <p>Glycin als Ampholyt nimmt an COO⁻ ein H⁺ auf oder gibt an NH₃⁺ eines ab. Gegensätzliche Ladungen stabilisieren den Kristall. Beim Lösen richtet Wasser seine O-Seite zu NH₃⁺ und seine H-Seite zu COO⁻.</p>
      <figure><svg viewBox="0 0 308 142" role="img" aria-label="Glycin gibt stufenweise je ein Proton ab. Vom Kation über das Zwitterion zum Anion sinkt die Ladung von plus eins auf null und minus eins.">
        <g fill="currentColor" font-size="16">
        <text x="6" y="19">H₃N⁺–CH₂–COOH</text><text x="189" y="19">+1 · Kation</text>
        <text x="6" y="77">H₃N⁺–CH₂–COO⁻</text><text x="189" y="77">0 · Zwitterion</text>
        <text x="6" y="135">H₂N–CH₂–COO⁻</text><text x="189" y="135">−1 · Anion</text>
        <text x="50" y="47">− H⁺  ·  pKₛ₁ = 2,34</text><text x="50" y="105">− H⁺  ·  pKₛ₂ = 9,60</text></g>
        <path d="M26 27v28m-6-6 6 6 6-6 M26 85v28m-6-6 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2"/>
      </svg><figcaption>Von oben nach unten steigt der pH. Jede Abgabe von H⁺ senkt z um eins.</figcaption></figure>
      <p><b>Bei pH 7</b> überwiegt das Zwitterion mit z = 0. Anionen sind etwas häufiger als Kationen. Die mittlere Ladungszahl ist leicht negativ.</p>
      <p><b>Isoelektrischer Punkt.</b> Am pI ist die mittlere Ladungszahl null. Glycin-Kationen und -Anionen sind dann gleich häufig. Für freies Glycin im Kursmodell bei 25 °C gilt pI ≈ (2,34 + 9,60)/2 = <b>5,97</b>.</p>
      <p><b>Elektrophorese.</b> Unterhalb des pI wandert Glycin zur Kathode (−), oberhalb zur Anode (+). Am pI gibt es keine Eigenwanderung. Bei pH 7 erwartet man also eine schwache Bewegung zur Anode.</p>
      ${aufklappen('ladung', 'Wahlteil · Lysin und Markerbewegung', `
      <p><b>Nachbarregel.</b> Nutze die Übergänge um z = 0. Für Lysin (+2 → +1 → 0 → −1) gilt <span>pI ≈ (8,95 + 10,53)/2 = <b>9,74</b>.</span></p>
      <p><b>Strömung.</b> Eigenweg = Probenweg − Weg des neutralen Markers. Berücksichtige die Richtung. Liegen beide Wege zur Anode, 7 mm für die Probe und 2 mm für den Marker, bleiben 5 mm zur Anode.</p>`, 'Lysin gibt nacheinander bei pKₛ 2,18 / 8,95 / 10,53 Protonen ab. Welche zwei Werte brauchst du für den pI? Wie korrigierst du eine Strömung?')}`
    },
    {
      id:'puffer', titel:'Titration und Puffer', fach:[7], training:['T07','T08','K02'],
      standard:'Wahlteil nach S12 und S17 · Glycinmodell',
      text:`
      <p>H₂G⁺ ist das Kation, HG das Zwitterion und G⁻ das Anion. H₂G⁺/HG puffert um pH 2,34 und HG/G⁻ um pH 9,60. Die Säure fängt OH⁻ ab, die Base H₃O⁺. Bei gleichen Gleichgewichtskonzentrationen gilt im Modell pH = pKₛ, an der Stufenmitte nur näherungsweise.</p>
      ${aufklappen('puffer', 'Wahlteil · Glycinkurve, Rechnung und Feinwerte', `
      <div class="lz-weg"><h3>Ansatz S aus A07 · 25 °C</h3>
      <p>Bei 0 mL überwiegt H₂G⁺, bei 20 mL HG, bei 40 mL G⁻. Ohne HCl dominiert schon bei 20 mL G⁻.</p>
      <svg viewBox="0 0 310 120" role="img" aria-label="Ansatz S. Halbe Stufen bei 10 und 30 mL, Äquivalenzpunkte bei 20 und 40 mL. Kurve aus dem Glycinmodell.">
      <g fill="currentColor" font-size="13" text-anchor="middle">
      <path d="M30 7V88H290M26 47.4H30M26 6.8H30" fill="none" stroke="currentColor"/>
      <text x="12" y="12">14</text><text x="12" y="30">pH</text><text x="12" y="52">7</text><text x="12" y="92">0</text>
      <path d="M30.000 78.05L32.600 77.83L35.200 77.61L37.800 77.40L40.400 77.19L43.000 76.98L45.600 76.77L48.200 76.56L50.800 76.35L53.400 76.15L56.000 75.94L58.600 75.74L61.200 75.53L63.800 75.33L66.400 75.12L69.000 74.92L71.600 74.71L74.200 74.51L76.800 74.30L79.400 74.09L82.000 73.87L84.600 73.65L87.200 73.43L89.800 73.20L92.400 72.97L95.000 72.73L97.600 72.47L100.200 72.21L102.800 71.94L105.400 71.65L108.000 71.34L110.600 71.00L113.200 70.64L115.800 70.24L118.400 69.78L121.000 69.26L123.600 68.64L126.200 67.85L128.800 66.78L131.400 64.97L131.920 64.40L132.960 62.63L133.480 60.88L133.740 59.15L133.896 56.95L133.948 55.52L134.000 53.26L134.052 51.01L134.104 49.58L134.260 47.38L134.520 45.65L135.040 43.90L136.080 42.12L136.600 41.55L139.200 39.74L141.800 38.65L144.400 37.86L147.000 37.22L149.600 36.69L152.200 36.23L154.800 35.82L157.400 35.44L160.000 35.09L162.600 34.77L165.200 34.46L167.800 34.17L170.400 33.88L173.000 33.61L175.600 33.35L178.200 33.09L180.800 32.83L183.400 32.58L186.000 32.33L188.600 32.08L191.200 31.83L193.800 31.57L196.400 31.31L199.000 31.05L201.600 30.78L204.200 30.50L206.800 30.22L209.400 29.91L212.000 29.60L214.600 29.26L217.200 28.90L219.800 28.50L222.400 28.07L225.000 27.59L227.600 27.04L230.200 26.40L232.800 25.67L235.400 24.81L238.000 23.89L240.600 22.99L243.200 22.19L245.800 21.53L248.400 20.99L251.000 20.53L253.600 20.14L256.200 19.80L258.800 19.51L261.400 19.25L264.000 19.01L266.600 18.80L269.200 18.60L271.800 18.43L274.400 18.26L277.000 18.11L279.600 17.97L282.200 17.84L284.800 17.71L287.400 17.60L290.000 17.49" fill="none" stroke="currentColor" stroke-width="2"/><path d="M82.00 73.87V88" stroke="currentColor" stroke-dasharray="3 2"/><circle cx="82.00" cy="73.87" r="3" fill="currentColor"/><text x="82.00" y="102">10</text><path d="M134.00 53.26V88" stroke="currentColor" stroke-dasharray="3 2"/><circle cx="134.00" cy="53.26" r="3" fill="currentColor"/><text x="134.00" y="102">20</text><path d="M186.00 32.33V88" stroke="currentColor" stroke-dasharray="3 2"/><circle cx="186.00" cy="32.33" r="3" fill="currentColor"/><text x="186.00" y="102">30</text><path d="M238.00 23.89V88" stroke="currentColor" stroke-dasharray="3 2"/><circle cx="238.00" cy="23.89" r="3" fill="currentColor"/><text x="238.00" y="102">40</text>
      <text x="30" y="102">0</text><text x="290" y="102">50</text><text x="160" y="117">Zugabe NaOH-Lösung in mL</text>
      <text x="80" y="62">HÄP 1</text><text x="107" y="49">ÄP 1</text><text x="186" y="21">HÄP 2</text><text x="264" y="38">ÄP 2</text></g></svg>
      <p><b>Bei 25,00 mL</b> liefert die Lauge 0,100 mmol/mL · 25,00 mL = 2,500 mmol OH⁻. Bis zum ersten Äquivalenzpunkt (ÄP) sind formal 2,00 mmol OH⁻ nötig. Die weiteren 0,500 mmol setzen HG zu G⁻ um. HG + OH⁻ → G⁻ + H₂O.</p>
      <p>Formal 1,500 mmol HG und 0,500 mmol G⁻. Das gemeinsame Volumen kürzt sich.</p>
      <p>pH ≈ pKₛ₂ + lg[n(G⁻)/n(HG)] ≈ 9,60 + lg(0,500/1,500) ≈ <b>9,12</b>.</p></div>
      <p><b>Kontrolle.</b> Freies OH⁻ (rund 0,0006 mmol in 45 mL) und H₂G⁺ sind vernachlässigbar. Am ÄP keine formale Nullmenge in den Logarithmus einsetzen.</p>
      <p><b>Zusatz · Modellwerte.</b> Bei 8,69 mL sind H₂G⁺ und HG etwa gleich häufig, pH ≈ 2,34. Am ersten Halbäquivalenzpunkt (HÄP) bei 10,00 mL ist die Hälfte des ersten ÄP-Volumens erreicht. Freies H₃O⁺ spielt noch eine Rolle. Das Verhältnis weicht von 1 ∶ 1 ab, pH ≈ 2,44. Am ersten ÄP liegt der pH mit 5,99 nahe am pI (5,97).</p>`, '2,00 mmol Glycin und 2,00 mmol HCl in 20,00 mL werden mit 0,100-molarer NaOH titriert. Welches Paar puffert nach 25,00 mL Lauge?')}`
    },
    {
      id:'peptide', titel:'Peptidbindung und Sequenz', fach:[8,9], training:['T09','T10','T11','T12','K06'], original:'2020-nt-2-3-1',
      standard:'Bildungsplan · 3.4.4 (14), (15) · Ladung als Anwendung',
      text:`
      ${aufklappen('peptide', 'Bindung und Wasserbilanz vergleichen', `
      <p>Lies lineare Peptide mit freien Enden vom N- zum C-Ende. Gly–Ala beginnt mit H₂N–CH₂–, Ala–Gly mit H₂N–CH(CH₃)–. Die vollständige Hydrolyse liefert bei beiden Gly und Ala im Verhältnis 1 ∶ 1.</p>
      <div class="lz-weg"><h3>Gly–Ala · formale Kondensation</h3>
      <p>H₂N–CH₂–COOH + H₂N–CH(CH₃)–COOH<br>→ H₂N–CH₂–<strong>C(=O)–NH</strong>–CH(CH₃)–COOH + H₂O</p>
      <p>Das Carbonyl-C des Glycins bindet an das N des Alanins. Bilanziell bilden OH der Carboxygruppe und H der Aminogruppe Wasser. Die Formeln ohne Formalladungen zeigen die Verknüpfung. Bloßes Mischen in Wasser genügt für die Synthese nicht.</p>
      <p>Das freie Elektronenpaar am Amid-N ist über die Peptidgruppe delokalisiert. Dadurch hat die C–N-Bindung partiellen Doppelbindungscharakter. Die Gruppe ist weitgehend planar, die Drehung um diese Bindung eingeschränkt.</p></div>
      <p><b>Hydrolyse</b> spaltet die C–N-Bindung der Peptidgruppe. Formal ergänzt OH am Carbonyl-C des Glycins die Carboxygruppe und H am N des Alanins die Aminogruppe. Pro Spaltung wird ein H₂O verbraucht. Eine lineare Kette aus n Resten hat n − 1 Peptidbindungen, ein über die Enden geschlossener Ring hat n. 0,75 mmol Ala–Gly–Ala benötigen bei vollständiger Hydrolyse 2 · 0,75 mmol = <b>1,50 mmol H₂O</b>. Es entstehen 1,50 mmol Ala und 0,75 mmol Gly.</p>
      <p><b>Teilhydrolyse.</b> Ein Schnitt nach dem ersten Ala liefert Ala und Gly–Ala. Ein Schnitt nach Gly liefert Ala–Gly und Ala. Die Bruchstücke geben also Hinweise auf die Reihenfolge der Reste.</p>
      <h3>Gly–Ser im Inneren einer Kette</h3><figure class="lz-fig lz-structure"><svg role="img" aria-label="Innerer Abschnitt Gly–Ser. Das Carbonyl-C des Glycinrests und das N des Serinrests sind durch die fett eingezeichnete Peptidbindung verbunden." viewBox="0 0 316 130" xmlns="http://www.w3.org/2000/svg"><g font-family="Arial, sans-serif" font-size="12" fill="currentColor"><text x="78" y="16" text-anchor="middle" font-weight="700" font-size="12">Glycinrest</text><text x="238" y="16" text-anchor="middle" font-weight="700" font-size="12">Serinrest</text><path d="M14 24L150 24" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="none" opacity="0.5"/><path d="M158 24L303 24" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="none" opacity="0.5"/><text x="7" y="81" text-anchor="middle" font-weight="400" font-size="15">…</text><text x="39" y="81" text-anchor="middle" font-weight="400" font-size="15">NH</text><text x="80" y="81" text-anchor="middle" font-weight="400" font-size="15">CH₂</text><text x="127" y="81" text-anchor="middle" font-weight="400" font-size="15">C</text><path d="M125 67L125 55" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="none" opacity="1"/><path d="M129 67L129 55" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="none" opacity="1"/><text x="127" y="51" text-anchor="middle" font-weight="400" font-size="15">O</text><text x="180" y="81" text-anchor="middle" font-weight="400" font-size="15">NH</text><text x="224" y="81" text-anchor="middle" font-weight="400" font-size="15">CH</text><text x="271" y="81" text-anchor="middle" font-weight="400" font-size="15">C</text><path d="M269 67L269 55" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="none" opacity="1"/><path d="M273 67L273 55" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="none" opacity="1"/><text x="271" y="51" text-anchor="middle" font-weight="400" font-size="15">O</text><text x="308" y="81" text-anchor="middle" font-weight="400" font-size="15">…</text><path d="M14 76L25 76" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="none" opacity="1"/><path d="M53 76L63 76" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="none" opacity="1"/><path d="M97 76L119 76" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="none" opacity="1"/><path d="M135 76L166 76" fill="none" stroke="currentColor" stroke-width="3.8" stroke-dasharray="none" opacity="1"/><path d="M194 76L211 76" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="none" opacity="1"/><path d="M237 76L263 76" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="none" opacity="1"/><path d="M279 76L301 76" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="none" opacity="1"/><path d="M224 86L224 100" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="none" opacity="1"/><text x="235" y="116" text-anchor="middle" font-weight="400" font-size="15">CH₂OH</text><path d="M151 82L151 108" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="none" opacity="1"/><path d="M151 108L120 108" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="none" opacity="1"/><text x="115" y="112" text-anchor="end" font-weight="700" font-size="12">Peptidbindung</text></g></svg><figcaption>Die Kette läuft an beiden Seiten weiter. Die dicke Linie markiert die C–N-Bindung innerhalb der Peptidgruppe –C(=O)–NH–.</figcaption></figure>`, 'Zeichne Gly–Ala ohne Formalladungen. Welche Bindung wird hydrolysiert? Wo bleiben OH und H aus dem Wasser? Zeichne danach den inneren Ausschnitt …–Gly–Ser–… und markiere die Peptidbindung.')}
      <p><b>Ladung.</b> Bei pH 6 überwiegen im Modell –NH₃⁺ und –COO⁻ an den Enden. Die häufigste Form von Gly–Ala hat dann z = 0, die von Gly–Ala–Lys wegen der zusätzlichen –NH₃⁺-Gruppe z = +1. Amidgruppen bleiben neutral. Bei pH = pKₛ liegen beide Formen der betreffenden Gruppe gleich häufig vor.</p>`
    },
    {
      id:'faltung', titel:'Proteinstruktur und Denaturierung', fach:[10,11], training:['T13','T14','T15','K04'], original:'2022-ht-ii-1-3',
      standard:'Bildungsplan · 3.4.4 (18), (19)',
      text:`
      <ol>
      <li><b>Primärstruktur</b> bezeichnet die Sequenz der kovalent verknüpften Reste einer Kette.</li>
      <li><b>Sekundärstruktur</b> umfasst α-Helix und β-Faltblatt. Wasserstoffbrücken-Wechselwirkungen zwischen C=O und N–H des Rückgrats stabilisieren diese Anordnungen. In der Helix liegen die Kontakte innerhalb einer gewundenen Kette, im Faltblatt zwischen benachbarten Strängen. Diese können zur selben Kette gehören.</li>
      <li><b>Tertiärstruktur</b> beschreibt die gesamte Faltung einer Kette. In Wasser sammeln sich unpolare Reste oft im Inneren. Elektrostatische Wechselwirkungen, Wasserstoffbrücken- und London-Wechselwirkungen sowie kovalente Disulfidbrücken zwischen Cysteinresten können die Faltung stabilisieren.</li>
      <li><b>Quartärstruktur</b> beschreibt die Anordnung mehrerer Ketten, etwa zweier α- und zweier β-Ketten im adulten Hämoglobin A. Eine einzelne gefaltete Ubiquitinkette hat bereits eine Tertiärstruktur.</li>
      </ol>
      <h3>Welche Gruppen stabilisieren die Sekundärstruktur?</h3><figure class="lz-fig lz-structure"><svg role="img" aria-label="Zwei Ausschnitte des Peptidrückgrats. Zwischen dem Carbonyl-O oben und dem H der unteren N–H-Gruppe ist eine Wasserstoffbrücke gestrichelt markiert." viewBox="0 0 309 130" xmlns="http://www.w3.org/2000/svg"><g font-family="Arial, sans-serif" font-size="12" fill="currentColor"><text x="108" y="25" text-anchor="middle" font-weight="400" font-size="15">C</text><path d="M106 29L106 38" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="none" opacity="1"/><path d="M110 29L110 38" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="none" opacity="1"/><text x="108" y="52" text-anchor="middle" font-weight="400" font-size="15">O</text><text x="154" y="25" text-anchor="middle" font-weight="400" font-size="15">NH</text><text x="66" y="25" text-anchor="middle" font-weight="400" font-size="15">CH</text><text x="28" y="25" text-anchor="middle" font-weight="400" font-size="15">…</text><path d="M36 20L53 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="none" opacity="1"/><path d="M80 20L100 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="none" opacity="1"/><path d="M116 20L140 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="none" opacity="1"/><path d="M168 20L182 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="none" opacity="1"/><text x="190" y="25" text-anchor="middle" font-weight="400" font-size="15">…</text><path d="M66 29L66 39" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="none" opacity="1"/><text x="66" y="54" text-anchor="middle" font-weight="400" font-size="15">R</text><text x="108" y="116" text-anchor="middle" font-weight="400" font-size="15">N</text><text x="108" y="89" text-anchor="middle" font-weight="400" font-size="15">H</text><path d="M108 101L108 93" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="none" opacity="1"/><text x="154" y="116" text-anchor="middle" font-weight="400" font-size="15">C</text><path d="M152 102L152 93" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="none" opacity="1"/><path d="M156 102L156 93" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="none" opacity="1"/><text x="154" y="89" text-anchor="middle" font-weight="400" font-size="15">O</text><text x="190" y="116" text-anchor="middle" font-weight="400" font-size="15">…</text><text x="66" y="116" text-anchor="middle" font-weight="400" font-size="15">CH</text><text x="28" y="116" text-anchor="middle" font-weight="400" font-size="15">…</text><path d="M36 111L53 111" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="none" opacity="1"/><path d="M80 111L100 111" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="none" opacity="1"/><path d="M116 111L146 111" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="none" opacity="1"/><path d="M162 111L182 111" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="none" opacity="1"/><path d="M66 101L66 91" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="none" opacity="1"/><text x="66" y="86" text-anchor="middle" font-weight="400" font-size="15">R′</text><path d="M108 56L108 75" fill="none" stroke="currentColor" stroke-width="2.4" stroke-dasharray="3 3" opacity="1"/><path d="M117 65L166 65" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="none" opacity="0.6"/><text x="170" y="69" text-anchor="start" font-weight="700" font-size="13">Wasserstoffbrücke</text></g></svg><figcaption>Das O einer Carbonylgruppe zieht das positiv polarisierte H einer anderen N–H-Gruppe an. Die gestrichelte Linie zeigt diese Wechselwirkung.</figcaption></figure><h3>Wie verändert Säure die Faltung?</h3><figure class="lz-fig lz-structure"><svg role="img" aria-label="Aspartat und Lysin. Nach Protonierung der Carboxylatgruppe zur Carboxygruppe entfällt die Anziehung zwischen den entgegengesetzten Ladungen." viewBox="0 0 300 117" xmlns="http://www.w3.org/2000/svg"><g font-family="Arial, sans-serif" font-size="12" fill="currentColor"><text x="4" y="17" text-anchor="start" font-weight="700" font-size="13">Vor dem Ansäuern</text><text x="4" y="79" text-anchor="start" font-weight="700" font-size="13">Nach Protonenaufnahme</text><text x="107" y="41" text-anchor="end" font-weight="400" font-size="15">–CH₂–COO⁻</text><text x="163" y="41" text-anchor="start" font-weight="400" font-size="15">⁺H₃N–(CH₂)₄–</text><text x="107" y="104" text-anchor="end" font-weight="400" font-size="15">–CH₂–COOH</text><text x="163" y="104" text-anchor="start" font-weight="400" font-size="15">⁺H₃N–(CH₂)₄–</text><path d="M110 36L159 36" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 3" opacity="1"/><text x="127" y="106" text-anchor="middle" font-weight="400" font-size="10"></text></g></svg><figcaption>Links der Aspartatrest, rechts der Lysinrest. Nach der Protonierung von –COO⁻ entfällt der ionische Kontakt.</figcaption></figure><p>Fällt eine solche Anziehung weg, kann sich die räumliche Struktur ändern. Verformt sich das aktive Zentrum eines Enzyms, kann das Substrat schlechter binden. Auch Hitze kann die Faltung verändern. Bei reiner Denaturierung bleibt die Sequenz erhalten.</p>
      ${aufklappen('faltung', 'Versuch auswerten', `
      <p>Miss nach Rückkehr zu pH 7 bei gleicher Temperatur, Enzym- und Substratmenge. Ziehe zuerst die Blindwerte ab. Teile den Wert der Probe durch den der zeitgleichen unbehandelten Kontrolle.</p>
      <table class="lz-messung"><caption>Aktivität in µmol/min nach Abzug der Blindwerte</caption><thead><tr><th scope="col">Zeitpunkt</th><th scope="col">Probe</th><th scope="col">Kontrolle</th><th scope="col">Anteil</th></tr></thead><tbody>
      <tr><th scope="row">Vor der Säurezugabe</th><td>10</td><td>10</td><td>100 %</td></tr>
      <tr><th scope="row">Wieder bei pH 7</th><td>3</td><td>10</td><td>30 %</td></tr>
      <tr><th scope="row">20 min später</th><td>6</td><td>8</td><td>75 %</td></tr></tbody></table>
      <p>Die Funktion erholt sich teilweise. Nach 20 min sind 6/8 = 75 % der zeitgleichen Kontrolle erreicht, aber nur 6/10 = 60 % des eigenen Ausgangswertes. Ob sich das Enzym zurückgefaltet hat, bleibt offen. Trübung allein belegt weder Hydrolyse noch bleibenden Funktionsverlust.</p>`, 'Nach dem Ansäuern sinkt die Aktivität. Wie prüfst du, ob sich das Enzym bei pH 7 wieder erholt?')}`
    },
    {
      id:'komplex', titel:'Koordinative Bindung', fach:[12], training:['T16','K05'],
      standard:'Bildungsplan · 3.4.4 (17) · Biuret als Beispiel',
      text:`
      <p><b>Beobachtung beim Biuret-Test.</b> Wasser mit Reagenz bleibt blau, Albumin mit Reagenz wird violett.</p>
      <p><b>Erklärung.</b> Ein Donoratom einer Peptidgruppe stellt dem Kupfer(II)-Ion ein freies Elektronenpaar für eine koordinative Bindung zur Verfügung. Die veränderte Umgebung beeinflusst die Lichtabsorption.</p>
      <div class="lz-weg"><h3>Woher stammt das Paar?</h3>
      <p>…–C(=O)–N⁻(:)–… zeigt ein ausgewähltes freies Paar am deprotonierten Amid-N. Bei <b>N → Cu(II)</b> stellt N beide Elektronen für die gemeinsame Bindung bereit. N–Cu lässt die Herkunft offen. Kupfer bleibt in Stufe +II. Es findet hier keine Reduktion statt.</p></div>
      ${aufklappen('komplex', 'Anwendung · Kontakte, Protonenabgabe und Ladung', `
      <p><b>Nein.</b> In N₁ → Cu(II) ← N₂ können beide N-Atome zur selben Peptidkette gehören. Dann bindet ein Ligand über zwei Donoratome. Die räumliche Anordnung bleibt offen.</p>
      <h3>Welches Teilchen nimmt H⁺ auf?</h3>
      <p>Beim neutralen Amid ist das Elektronenpaar delokalisiert. Cu(II) kann die Protonenabgabe an OH⁻ begünstigen. Die Kette bleibt intakt.</p>
      <p><b>Formale Teilbilanz im Komplexmodell.</b> Die Gleichung berücksichtigt den Einfluss von Cu(II) nur indirekt. Freies Amid wird durch Lauge allein kaum deprotoniert.<br>–C(=O)–NH– + OH⁻ ⇌ –C(=O)–N⁻– + H₂O</p>
      <p><b>Ladung</b> · Addiere die Ladungen des Metallions und aller Liganden je einmal. Dafür brauchst du die vollständige Zusammensetzung.</p>`, 'Sind zwei Donoratome immer zwei Liganden?')}`
    },
    {
      id:'nachweise', titel:'Ninhydrin und Biuret', fach:[13], training:['T17','T18'], original:'2024-ht-ii-1-1',
      standard:'Bildungsplan · 3.4.4 (16), (17)',
      text:`
      <p>Trage eine Schutzbrille und beachte die Versuchsanweisung. Notiere Eigenfarbe und Trübung. Verwende getrennte Ansätze mit gleichem Probenvolumen. Vergleiche bei gleicher Zeit und Temperatur mit Wasser plus Reagenzien (Blindprobe), Positiv- und Negativkontrolle.</p>
      ${aufklappen('nachweise', 'Kontrollen und Deutung vergleichen', `
      <h3>Ninhydrin · zugängliche Aminogruppen</h3>
      <p>Beim Erwärmen mit Ninhydrin bildet Glycin einen blauvioletten Farbstoff (Ruhemanns Purpur). Geprüfte Kochsalzlösung bleibt wie die Blindprobe nahezu farblos. Viele freie α-Aminosäuren mit primärer Aminogruppe reagieren so. Auch freie Aminogruppen von Peptiden können reagieren.</p>
      <h3>Biuret · geeignete Peptidgruppen</h3>
      <p>Beim Schulversuch mit Natronlauge und Kupfer(II)-sulfat-Lösung färbt sich die Albuminprobe violett. Halte die Reihenfolge der Versuchsanweisung ein. Wasser und die geprüfte Glycinlösung bleiben blau. Geeignete Peptidgruppen bilden farbige Komplexe. Als Faustregel genügen oft zwei Peptidbindungen in einer Kette, also ab einem Tripeptid. Sequenz und Konzentration beeinflussen die Farbe.</p>
      <p><b>Kontrolle.</b> Wiederhole die Reihe bei falscher Kontrollfarbe oder auffälligem Blindwert. Bei Eigenfarbe vergleiche unter gleichen Bedingungen ohne farbbildende Komponente. Verdünnte Proben können unauffällig bleiben. Die Farben allein belegen weder Reinheit noch Stoffmenge.</p>
      <div class="lz-weg"><h3>Zwei Beobachtungen zusammen auswerten</h3>
      <p>Ninhydrin blauviolett, Biuret blau. Bei gültigen Kontrollen passt das zu Glycin oder einem Dipeptid mit freiem N-Ende. Vollständige Hydrolyse spaltet alle Peptidbindungen und legt Aminogruppen frei. Bei bloßer Denaturierung kann der Biuret-Test positiv bleiben, weil die Peptidbindungen erhalten sind.</p></div>
      <h3>Vom Protein zu den Bausteinen</h3><p>Nach vollständiger Hydrolyse trennst du die Aminosäuren durch <a href="../../SaeureBase/lernzettel.html#s14">Dünnschichtchromatografie (S14)</a>. Mit Ninhydrin machst du geeignete Aminosäuren sichtbar. Vergleiche Laufstrecken mit Referenzen auf derselben Platte. Gleicher R<sub>f</sub>-Wert ist ein Hinweis. Die ursprüngliche Reihenfolge der Reste lässt sich daraus nicht rekonstruieren.</p>`, 'Ninhydrin wird blauviolett, Biuret bleibt blau. Was zeigen die Kontrollen? Was folgt für die Probe und wie trennst du ein Hydrolysat?')}`
    }
  ];

  const code = n => 'A' + String(n).padStart(2,'0');
  const karte = t => `<article class="sheet lz-karte" data-teil="${t.id}">
    <div class="over">${t.fach.map(code).join(' · ')}</div>
    <h2 tabindex="-1">${t.titel}</h2><p class="lz-plan">${t.standard}</p>
    ${t.text}
    <nav aria-label="Weiterarbeiten zu ${t.titel}">
      ${t.fach.map(n=>`<a href="#${code(n)}">${code(n)}</a> <a href="#${code(n)}/ueben">${code(n)} üben</a>`).join(' ')}
      ${t.training.map(id=>`<a href="#A14/${id}">A14 · ${id}</a>`).join(' ')}
      ${t.original ? `<a href="#A15/${t.original}">A15 · Fundstelle</a>` : ''}
      <a href="#lernzettel/uebersicht">↑ Übersicht</a>
    </nav></article>`;

  const html = `<lernblatt-chemie>
    <h2 class="lz-druck">03 · Aminosäuren, Peptide und Proteine</h2>
    <p class="lz-druck lz-rat">Decke die Antworten unter den Fragen ab. Beginne mit A01–A03 und A08–A13. A05–A06 wenden Säure-Base-Wissen an. Polarimetrie, pI, Elektrophorese und die Glycinkurve sind Kursvertiefungen.</p>
    <div class="sheet lz-index">
      <h2 tabindex="-1">Themen auf einen Blick</h2>
      <p class="lz-start">Nimm Papier und Stift. <a href="#lernzettel/aufbau">Zeichne L-Alanin</a>, <a href="#lernzettel/peptide">spalte Gly–Ala</a> und <a href="#lernzettel/nachweise">beurteile eine Probe</a>. Vergleiche erst danach.</p>
      <p>Beginne mit A01–A03 und A08–A13. Die Hinweise zum Bildungsplan zeigen dir den Kernstoff. Für die Kursvertiefungen nutzt du vorgegebene Messwerte und Modelle. A14 führt zum eigenen Training, A15 zu Fundstellen für den Kurs in itslearning.</p>
      <div class="lz-suche"><label>Abschnitte durchsuchen<input type="search" placeholder="z. B. Zwitterion"></label>
      <button type="button">Alle zeigen</button><button type="button" class="btn">Alles drucken</button></div>
      <button class="lz-alles" type="button">Vollständig lesen</button>
      <p role="status"></p>
      <nav aria-label="Themen des Lernzettels">${teile.map((t,i)=>`<a href="#lernzettel/${t.id}">${i+1} · ${t.titel}</a>`).join('')}</nav>
    </div>
    ${teile.map(karte).join('')}
  </lernblatt-chemie>`;

  const suche = s => s.normalize('NFKC').toLowerCase().replace(/α/g,'alpha').replace(/β/g,'beta').replace(/ₛ/g,'s').replace(/[‐‑–-]/g,' ').replace(/\s+/g,' ').trim();
  // Nur für Sprünge innerhalb des Dokuments, bei Reload wieder geschlossen.
  const offenImBlatt = new Set();
  customElements.define('lernblatt-chemie',class extends HTMLElement {
    connectedCallback() {
      const feld = this.querySelector('input');
      const karten = [...this.querySelectorAll('article')];
      const links = this.querySelectorAll('.lz-index nav a');
      const knoepfe = [...this.querySelectorAll('.lz-abruf button')];
      const alles = this.querySelector('.lz-alles');
      const komplett = () => knoepfe.every(k => k.getAttribute('aria-expanded') === 'true');
      function beschriften() {
        alles.textContent = komplett() ? 'Antworten und Zusätze schließen' : 'Vollständig lesen';
      }
      function umschalten(k, offen) {
        const id = k.getAttribute('aria-controls');
        if (offen) offenImBlatt.add(id);
        else offenImBlatt.delete(id);
        k.setAttribute('aria-expanded', String(offen));
      }
      knoepfe.forEach(k => {
        umschalten(k, offenImBlatt.has(k.getAttribute('aria-controls')));
        k.onclick = () => {
          umschalten(k, k.getAttribute('aria-expanded') !== 'true');
          beschriften();
        };
      });
      beschriften();
      alles.onclick = () => {
        const offen = !komplett();
        feld.value = '';
        filter();
        knoepfe.forEach(k => umschalten(k, offen));
        beschriften();
      };
      const filter = () => {
        const begriffe = suche(feld.value).split(' ');
        let zahl = 0;
        karten.forEach((k,i)=>{
          const inhalt = suche(k.textContent);
          const passt = begriffe.every(b=>inhalt.includes(b));
          k.classList.toggle('lz-aus',!passt);
          links[i].hidden = !passt;
          if(passt) zahl++;
        });
        this.querySelector('[role=status]').textContent = zahl ? zahl+' von '+karten.length+' Abschnitten'+(feld.value.trim() ? ' · Die Suche umfasst auch geschlossene Abschnitte.' : '') : 'Kein Treffer. Versuche ein kürzeres Stichwort.';
      };
      feld.addEventListener('input',filter);
      const [alle,druck] = this.querySelectorAll('.lz-suche button');
      alle.onclick = () => { feld.value=''; filter(); feld.focus(); };
      druck.onclick = () => window.print();
      filter();
      const id = location.hash.split('/')[1];
      const ziel = karten.find(k=>k.dataset.teil===id) || this.querySelector('.lz-index');
      const springe = () => {
        if(!this.isConnected) return;
        ziel.querySelector('h2').focus({preventScroll:true});
        ziel.scrollIntoView({block:'start',behavior:'instant'});
      };
      if(id) setTimeout(springe,0);
      this.addEventListener('click', event=>{
        const link = event.target.closest('a');
        if(link && link.hash===location.hash) {
          event.preventDefault();
          if (ziel.classList.contains('lz-aus')) { feld.value = ''; filter(); }
          springe();
        }
      });
    }
  });
  return [{id:'uebersicht',titel:'Lernzettel',text:html}, ...teile.map(({id,titel})=>({id,titel,imMenue:false,text:html}))];
})();
