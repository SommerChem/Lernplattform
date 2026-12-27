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
      <p>Bei einer primären α-Aminosäure in der ungeladenen Schreibweise <strong>H₂N–CH(R)–COOH</strong> sitzt die Aminogruppe am α-C-Atom, direkt neben der Carboxygruppe. Beim Benennen zählt deren C als C1. Alanin ist 2-Aminopropansäure. In Wasser hängt die Protonierung vom pH ab.</p>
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
      <p>Vier verschiedene Gruppen am tetraedrischen C machen Alanin chiral. Die Spiegelbilder sind nicht deckungsgleich (Enantiomere). Glycin trägt dort zweimal H und hat keine D/L-Zuordnung.</p>`, 'Zeichne L-Alanin und sein Spiegelbild als Fischer-Kreuze. Vergleiche mit Glycin. Ist sein Spiegelbild deckungsgleich?')}
      <p><b>Denkfehler.</b> Nach 90° wechseln beim erneuten Lesen als Fischer-Kreuz vorn und hinten. Eine Drehung um 180° in der Papierebene erhält die Konfiguration.</p>`
    },
    {
      id:'drehung', titel:'Optische Aktivität', fach:[4], training:['T03','K01'],
      standard:'Kursvertiefung · Polarimetrie mit Messdaten',
      text:`
      <p><b>Konfiguration und Messwert.</b> D und L beschreiben die Konfiguration. Aus der Fischer-Projektion folgt kein Drehsinn. Das Vorzeichen musst du messen oder nachschlagen. Ein Racemat enthält gleiche Mengen beider Enantiomere. Ihre Beiträge heben sich auf. Auch eine achirale Probe kann 0° liefern.</p>
      <p>Ein Polarimeter misst, um welchen Winkel sich die Schwingungsebene linear polarisierten Lichts dreht. Bestimme den Nullpunkt mit dem Lösungsmittel und vergleiche nur bei gleicher Temperatur, Wellenlänge und gleichem Medium einschließlich pH.</p>
      ${aufklappen('drehung', 'Zusatz · Winkel berechnen', `
      <div class="lz-weg"><h3>Zwei Minima vergleichen</h3>
      <p>Analysator jeweils bis zum dunkelsten Punkt drehen. Blindwert mit Puffer +2°, Probe −6°.</p>
      <p><b>α = −6° − (+2°) = −8°</b><br>Vom Okular zur Quelle gesehen gegen den Uhrzeigersinn. Im Uhrzeigersinn zählt positiv.</p>
      <p>Im linearen Bereich verdoppelt die doppelte Rohrlänge bei gleicher Konzentration den Betrag. Dasselbe gilt für doppelte Konzentration bei gleicher Länge. Vergleiche eine Referenz unter identischen Bedingungen.</p></div>`)}`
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
      <p><b>Bei pH 7</b> überwiegt das Zwitterion mit z = 0. Weil Anionen etwas häufiger sind als Kationen, ist die mittlere Ladungszahl leicht negativ.</p>
      <p><b>Isoelektrischer Punkt.</b> Am pI ist die mittlere Ladungszahl null. Glycin-Kationen und -Anionen sind dann gleich häufig. Für freies Glycin im Kursmodell bei 25 °C gilt pI ≈ (2,34 + 9,60)/2 = <b>5,97</b>.</p>
      <p><b>Elektrophorese.</b> Unter dem pI zur Kathode (−), darüber zur Anode (+), am pI keine Eigenwanderung.</p>
      ${aufklappen('ladung', 'Wahlteil · Lysin und Markerbewegung', `
      <p><b>Nachbarregel.</b> Nutze die Übergänge um z = 0. Für Lysin (+2 → +1 → 0 → −1) gilt <span>pI ≈ (8,95 + 10,53)/2 = <b>9,74</b>.</span></p>
      <p><b>Strömung.</b> Eigenweg = Probenweg − Weg des neutralen Markers. Vorzeichen beachten (A06-08 vor K03).</p>`)}`
    },
    {
      id:'puffer', titel:'Titration und Puffer', fach:[7], training:['T07','T08','K02'],
      standard:'Wahlweg A07 nach S12 und S17 · Glycinmodell',
      text:`
      <p>H₂G⁺/HG puffert um 2,34 und HG/G⁻ um 9,60. Die Säure fängt OH⁻ ab, die Base H₃O⁺. Bei gleichen Gleichgewichtskonzentrationen gilt im Modell pH = pKₛ, an der Stufenmitte nur näherungsweise.</p>
      ${aufklappen('puffer', 'Wahlteil · Glycinkurve, Rechnung und Feinwerte', `
      <div class="lz-weg"><h3>Ansatz S aus A07 · 25 °C</h3>
      <p>Je 2,00 mmol Glycin und HCl in zusammen 20,00 mL. Mit 0,100 mol/L NaOH überwiegt bei 0 mL H₂G⁺, bei 20 mL HG, bei 40 mL G⁻. Ohne HCl (F) dominiert schon bei 20 mL G⁻.</p>
      <svg viewBox="0 0 310 120" role="img" aria-label="Ansatz S. Halbe Stufen bei 10 und 30 mL, Äquivalenzpunkte bei 20 und 40 mL. Kurve aus dem Glycinmodell.">
      <g fill="currentColor" font-size="13" text-anchor="middle">
      <path d="M30 7V88H290M26 47.4H30M26 6.8H30" fill="none" stroke="currentColor"/>
      <text x="12" y="12">14</text><text x="12" y="30">pH</text><text x="12" y="52">7</text><text x="12" y="92">0</text>
      <path d="M30.00 78.05L32.60 77.83L35.20 77.61L37.80 77.40L40.40 77.19L43.00 76.98L45.60 76.77L48.20 76.56L50.80 76.35L53.40 76.15L56.00 75.94L58.60 75.74L61.20 75.53L63.80 75.33L66.40 75.12L69.00 74.92L71.60 74.71L74.20 74.51L76.80 74.30L79.40 74.09L82.00 73.87L84.60 73.65L87.20 73.43L89.80 73.20L92.40 72.97L95.00 72.73L97.60 72.47L100.20 72.21L102.80 71.94L105.40 71.65L108.00 71.34L110.60 71.00L113.20 70.64L115.80 70.24L118.40 69.78L121.00 69.26L123.60 68.64L126.20 67.85L128.80 66.78L131.40 64.97L131.92 64.40L132.96 62.63L133.48 60.88L133.74 59.15L133.90 56.95L133.95 55.52L134.00 53.26L134.05 51.01L134.10 49.58L134.26 47.38L134.52 45.65L135.04 43.90L136.08 42.12L136.60 41.55L139.20 39.74L141.80 38.65L144.40 37.86L147.00 37.22L149.60 36.69L152.20 36.23L154.80 35.82L157.40 35.44L160.00 35.09L162.60 34.77L165.20 34.46L167.80 34.17L170.40 33.88L173.00 33.61L175.60 33.35L178.20 33.09L180.80 32.83L183.40 32.58L186.00 32.33L188.60 32.08L191.20 31.83L193.80 31.57L196.40 31.31L199.00 31.05L201.60 30.78L204.20 30.50L206.80 30.22L209.40 29.91L212.00 29.60L214.60 29.26L217.20 28.90L219.80 28.50L222.40 28.07L225.00 27.59L227.60 27.04L230.20 26.40L232.80 25.67L235.40 24.81L238.00 23.89L240.60 22.99L243.20 22.19L245.80 21.53L248.40 20.99L251.00 20.53L253.60 20.14L256.20 19.80L258.80 19.51L261.40 19.25L264.00 19.01L266.60 18.80L269.20 18.60L271.80 18.43L274.40 18.26L277.00 18.11L279.60 17.97L282.20 17.84L284.80 17.71L287.40 17.60L290.00 17.49" fill="none" stroke="currentColor" stroke-width="2"/><path d="M82.00 73.87V88" stroke="currentColor" stroke-dasharray="3 2"/><circle cx="82.00" cy="73.87" r="3" fill="currentColor"/><text x="82.00" y="102">10</text><path d="M134.00 53.26V88" stroke="currentColor" stroke-dasharray="3 2"/><circle cx="134.00" cy="53.26" r="3" fill="currentColor"/><text x="134.00" y="102">20</text><path d="M186.00 32.33V88" stroke="currentColor" stroke-dasharray="3 2"/><circle cx="186.00" cy="32.33" r="3" fill="currentColor"/><text x="186.00" y="102">30</text><path d="M238.00 23.89V88" stroke="currentColor" stroke-dasharray="3 2"/><circle cx="238.00" cy="23.89" r="3" fill="currentColor"/><text x="238.00" y="102">40</text>
      <text x="30" y="102">0</text><text x="290" y="102">50</text><text x="160" y="117">Zugabe NaOH-Lösung in mL</text>
      <text x="80" y="62">HÄP 1</text><text x="107" y="49">ÄP 1</text><text x="186" y="21">HÄP 2</text><text x="264" y="38">ÄP 2</text></g></svg>
      <p><b>Bei 25,00 mL</b> liefert die Lauge 0,100 mmol/mL · 25,00 mL = 2,500 mmol OH⁻. Nach Ausgleich der HCl bleiben 0,500 mmol für HG + OH⁻ → G⁻ + H₂O.</p>
      <p>Formal 1,500 mmol HG und 0,500 mmol G⁻. Das gemeinsame Volumen kürzt sich.</p>
      <p>pH ≈ pKₛ₂ + lg[n(G⁻)/n(HG)] ≈ 9,60 + lg(0,500/1,500) ≈ <b>9,12</b>.</p></div>
      <p><b>Kontrolle.</b> Freies OH⁻ (rund 0,0006 mmol in 45 mL) und H₂G⁺ sind vernachlässigbar. Am ÄP keine formale Nullmenge in den Logarithmus einsetzen.</p>
      <p><b>Ablesen.</b> Bei 8,69 mL sind H₂G⁺ und HG etwa gleich häufig. Erster HÄP bei pH ≈ 2,44, erster ÄP bei pH ≈ 5,99 nahe dem pI (5,97).</p>`)}`
    },
    {
      id:'peptide', titel:'Peptidbindung und Sequenz', fach:[8,9], training:['T09','T10','T11','T12','K06'], original:'2020-nt-2-3-1',
      standard:'Bildungsplan · 3.4.4 (14), (15) · Ladung als Anwendung',
      text:`
      ${aufklappen('peptide', 'Bindung und Wasserbilanz vergleichen', `
      <p>Lies vom freien N- zum freien C-Ende. Gly–Ala beginnt mit H₂N–CH₂–, Ala–Gly mit H₂N–CH(CH₃)–. Die vollständige Hydrolyse liefert bei beiden Gly und Ala im Verhältnis 1 ∶ 1.</p>
      <div class="lz-weg"><h3>Gly–Ala · formale Kondensation</h3>
      <p>H₂N–CH₂–COOH + H₂N–CH(CH₃)–COOH<br>→ H₂N–CH₂–<strong>C(=O)–NH</strong>–CH(CH₃)–COOH + H₂O</p>
      <p>Das Carbonyl-C des Glycins bindet an das N des Alanins. Bilanziell bilden OH der Carboxygruppe und H der Aminogruppe Wasser. Die neutralen Formeln zeigen die Verknüpfung. Bloßes Mischen in Wasser genügt für die Synthese nicht.</p>
      <p>Das freie Elektronenpaar am Amid-N ist über die Peptidgruppe delokalisiert. Dadurch hat die C–N-Bindung partiellen Doppelbindungscharakter. Die Gruppe ist weitgehend planar, die Drehung um diese Bindung eingeschränkt.</p></div>
      <p><b>Hydrolyse</b> spaltet die C–N-Bindung der Peptidgruppe. Formal ergänzt OH am Carbonyl-C des Glycins die Carboxygruppe und H am N des Alanins die Aminogruppe. Pro Spaltung wird ein H₂O verbraucht. Eine lineare Kette aus n Resten hat n − 1 Peptidbindungen, ein über die Enden geschlossener Ring hat n. 0,75 mmol Ala–Gly–Ala benötigen bei vollständiger Hydrolyse 2 · 0,75 mmol = <b>1,50 mmol H₂O</b>. Bilanz ergibt 1,50 mmol Ala und 0,75 mmol Gly.</p>`, 'Zeichne Gly–Ala in der ungeladenen Schreibweise. Trenne die Peptidbindung durch Hydrolyse. Wo bleiben OH und H aus dem Wasser?')}
      <p><b>Ladung</b> Bei pH 6 überwiegen im Modell –NH₃⁺ und –COO⁻ an den Enden. Gly–Ala hat dann z = 0, Gly–Ala–Lys mit zusätzlichem –NH₃⁺ hat z = +1. Amidgruppen bleiben neutral. Bei pH = pKₛ beide Gruppenformen berücksichtigen.</p>`
    },
    {
      id:'faltung', titel:'Proteinstruktur und Denaturierung', fach:[10,11], training:['T13','T14','T15','K04'], original:'2022-ht-ii-1-3',
      standard:'Bildungsplan · 3.4.4 (18), (19)',
      text:`
      <ol>
      <li><b>Primärstruktur</b> bezeichnet die Sequenz der kovalent verknüpften Reste einer Kette.</li>
      <li><b>Sekundärstruktur</b> umfasst α-Helix und β-Faltblatt. Wasserstoffbrücken-Wechselwirkungen zwischen C=O und N–H des Rückgrats stabilisieren diese Anordnungen.</li>
      <li><b>Tertiärstruktur</b> beschreibt die gesamte Faltung einer Kette. In Wasser sammeln sich unpolare Reste oft im Inneren. Elektrostatische Wechselwirkungen, Wasserstoffbrücken- und London-Wechselwirkungen sowie kovalente Disulfidbrücken zwischen Cysteinresten können die Faltung stabilisieren.</li>
      <li><b>Quartärstruktur</b> beschreibt die Anordnung mehrerer Ketten, etwa zweier α- und zweier β-Ketten im adulten Hämoglobin A. Eine einzelne gefaltete Ubiquitinkette hat bereits eine Tertiärstruktur.</li>
      </ol>
      <h3>Wie belegt man einen Funktionsverlust?</h3>
      ${aufklappen('faltung', 'Versuch auswerten', `
      <p>Miss bei gleichem pH, gleicher Temperatur, Enzym- und Substratmenge. Ziehe die Blindwerte ab. Vergleiche jeweils mit der zeitgleichen Kontrolle. Beispiel in µmol/min vor Ansäuern 10/10 = 100 %, zurück bei pH 7 sofort 3/10 = 30 %, nach 20 min 6/8 = 75 %. Die Funktion erholt sich teilweise. Aus dem Aktivitätsverlust allein folgt keine irreversible Denaturierung.</p>
      <p><b>Grenze</b> Protonierung kann ionische Kontakte stören. Verändert sich die Faltung des aktiven Zentrums, kann das Substrat schlechter binden. Auch Hitze kann die Faltung verändern. Bei reiner Denaturierung bleibt die Sequenz erhalten. Trübung allein belegt weder Hydrolyse noch bleibenden Funktionsverlust.</p>`, 'Nach dem Ansäuern sinkt die Aktivität. Wie prüfst du, ob sich das Enzym bei pH 7 wieder erholt?')}`
    },
    {
      id:'komplex', titel:'Koordinative Bindung', fach:[12], training:['T16','K05'],
      standard:'Bildungsplan · 3.4.4 (17) · Biuret als Beispiel',
      text:`
      <p><b>Beobachtung beim Biuret-Test.</b> Wasser mit Reagenz bleibt blau, Albumin mit Reagenz wird violett.</p>
      <p><b>Erklärung.</b> Peptidgruppen können an Cu(II) binden. Die veränderte Umgebung beeinflusst die Lichtabsorption.</p>
      <div class="lz-weg"><h3>Woher stammt das Paar?</h3>
      <p>…–C(=O)–N⁻(:)–… zeigt ein ausgewähltes freies Paar am deprotonierten Amid-N. Bei <b>N → Cu(II)</b> stellt N beide Elektronen für die gemeinsame Bindung bereit. N–Cu lässt die Herkunft offen. Kupfer bleibt in Stufe +II. Es findet hier keine Reduktion statt.</p></div>
      ${aufklappen('komplex', 'Anwendung · Protonenabgabe, Kontakte und Ladung', `
      <h3>Welches Teilchen nimmt H⁺ auf?</h3>
      <p>Am neutralen Amid ist das Paar delokalisiert. Cu(II) kann die Protonenabgabe begünstigen. OH⁻ nimmt H⁺ auf. Die Kette bleibt intakt.</p>
      <p><b>Formale Teilbilanz</b><br>–C(=O)–NH– + OH⁻ ⇌ –C(=O)–N⁻– + H₂O</p>
      <p><b>Kontakte</b> · N₁ → Cu(II) ← N₂ kann zwei Kontakte derselben Kette zeigen. Dann ist sie ein Ligand. Die Raumform bleibt offen.</p>
      <p><b>Ladung</b> · Addiere die Ladungen des Metallions und aller Liganden je einmal. Dafür brauchst du die vollständige Zusammensetzung.</p>`)}`
    },
    {
      id:'nachweise', titel:'Ninhydrin und Biuret', fach:[13], training:['T17','T18'], original:'2024-ht-ii-1-1',
      standard:'Bildungsplan · 3.4.4 (16), (17)',
      text:`
      <p>Arbeite nach Versuchsanweisung mit Schutzbrille. Notiere Eigenfarbe und Trübung. Nutze je Probe zwei getrennte Ansätze mit gleichem Probenvolumen. Vergleiche in jeder Reihe bei gleicher Zeit und Temperatur zuerst Wasser mit Reagenzien (Blindprobe), Positiv- und Negativkontrolle.</p>
      ${aufklappen('nachweise', 'Kontrollen und Deutung vergleichen', `
      <h3>Ninhydrin · zugängliche Aminogruppen</h3>
      <p>Beim Erwärmen mit Ninhydrin bildet Glycin einen blauvioletten Farbstoff (Ruhemanns Purpur). Geprüfte Kochsalzlösung bleibt wie die Blindprobe nahezu farblos. Viele freie α-Aminosäuren mit primärer Aminogruppe reagieren so. Auch freie Aminogruppen von Peptiden können reagieren.</p>
      <h3>Biuret · geeignete Peptidgruppen</h3>
      <p>Das blaue alkalische Cu(II)-Reagenz wird mit Albumin violett. Wasser und die geprüfte Glycinlösung bleiben blau. Geeignete Peptidgruppen bilden farbige Komplexe. Als Faustregel genügen oft zwei Peptidbindungen in einer Kette, also ab einem Tripeptid. Sequenz und Konzentration beeinflussen die Farbe.</p>
      <p><b>Grenze</b> Wiederhole die Reihe bei falscher Kontrollfarbe oder auffälligem Blindwert. Bei Eigenfarbe vergleiche unter gleichen Bedingungen ohne farbbildende Komponente. Verdünnte Proben können unauffällig bleiben. Die Farben allein belegen weder Reinheit noch Stoffmenge.</p>
      <div class="lz-weg"><h3>Zwei Beobachtungen zusammen auswerten</h3>
      <p>Ninhydrin blauviolett, Biuret blau. Bei gültigen Kontrollen passt das zu Glycin oder einem Dipeptid mit freiem N-Ende. Vollständige Hydrolyse spaltet alle Peptidbindungen und legt Aminogruppen frei. Bei bloßer Denaturierung kann der Biuret-Test positiv bleiben.</p></div>`, 'Eine Probe wird mit Ninhydrin blauviolett und bleibt beim Biuret-Test blau. Welche Farben erwartest du bei den Kontrollen? Was kannst du dann über die Probe sagen?')}`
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
    <div class="sheet lz-index">
      <h2 tabindex="-1">Themen auf einen Blick</h2>
      <p class="lz-start">Nimm Papier und Stift. <a href="#lernzettel/aufbau">Zeichne L-Alanin</a>, <a href="#lernzettel/peptide">spalte Gly–Ala</a> und <a href="#lernzettel/nachweise">beurteile eine Probe</a>. Vergleiche erst danach.</p>
      <p>„Bildungsplan“ kennzeichnet direkte Anforderungen im Leistungsfach. Für die Kursvertiefungen nutzt du vorgegebene Messwerte und Modelle. A14 führt zum eigenen Training, A15 zu Fundstellen für den Kurs in itslearning.</p>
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
