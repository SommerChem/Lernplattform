'use strict';

const lernzettel03 = (() => {
  // Jede Doppelsektion bleibt auch bei einem Direkteinstieg vollständig druckbar.
  const teile = [
    {
      id:'aufbau', titel:'Seitenketten und Chiralität', fach:[1,2,3], training:['T02'], original:'2024-ht-ii-1-2',
      standard:'Bildungsplan · 3.4.4 (1), (2), (14)',
      text:`
      <p>Bei einer primären α-Aminosäure in der ungeladenen Schreibweise <strong>H₂N–CH(R)–COOH</strong> sitzt die Aminogruppe am α-C-Atom, direkt neben der Carboxygruppe. Beim Benennen zählt deren C als C1. Alanin ist 2-Aminopropansäure. In Wasser hängt die Protonierung vom pH ab.</p>
      <p><b>Rest R bei pH ≈ 7.</b> Alanin trägt –CH₃ (unpolar), Serin –CH₂OH (polar), Aspartat –CH₂–COO⁻ (negativ) und Lysin –(CH₂)₄–NH₃⁺ (positiv). Prüfe ionisierbare Seitenketten bei jedem pH neu.</p>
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
      <p><b>Denkfehler</b> Eine Vierteldrehung der Fischer-Formel vertauscht vorn und hinten. Eine Drehung um 180° in der Papierebene erhält die Konfiguration.</p>`
    },
    {
      id:'drehung', titel:'Optische Aktivität', fach:[4], training:['T03','K01'],
      standard:'Kursvertiefung · Polarimetrie mit Messdaten',
      text:`
      <p>Ein Polarimeter misst, um welchen Winkel sich die Schwingungsebene linear polarisierten Lichts dreht. Bestimme den Nullpunkt mit dem Lösungsmittel und vergleiche nur bei gleicher Temperatur, Wellenlänge und gleichem Medium einschließlich pH.</p>
      <div class="lz-weg"><h3>Drehwinkel aus einer Einwaage</h3>
      <p>Modell P aus A04 im achiralen wässrigen Puffer bei pH 7,0 und 20 °C, Natrium-D-Linie (≈ 589 nm). Die spezifische Drehung gilt im betrachteten Konzentrationsbereich als konstant.</p>
      <p><b>α = [α]<sup>20</sup><sub>D</sub> · ℓ · β</b><br>β = m/V = 3,0 g / 75 mL = 0,040 g/mL fertige Lösung<br>ℓ = 15 cm = 1,5 dm<br>α = (+200 °·mL·g⁻¹·dm⁻¹) · 1,5 dm · 0,040 g/mL = <b>+12°</b></p>
      <p>Es bleibt die Einheit Grad. Bei halber Schichtlänge wären es +6°. Das Enantiomer Q liefert unter gleichen Bedingungen −12° bei voller Länge.</p></div>
      <p><b>Denkfehler</b> L gibt die Konfiguration an. Das Drehvorzeichen musst du messen oder nachschlagen. Ein Racemat enthält gleiche Mengen beider Enantiomere. Ihre Beiträge heben sich auf. Auch eine achirale Probe kann 0° liefern.</p>`
    },
    {
      id:'ladung', titel:'Zwitterion, pI und Elektrophorese', fach:[5,6], training:['T05','K03'], original:'2020-nt-2-3-3',
      standard:'Säure-Base-Anwendung · 3.4.3 · pI und Elektrophorese als Kursvertiefung',
      text:`
      <p>Glycin ist ein Ampholyt. Das Zwitterion kann am –COO⁻ ein Proton aufnehmen und an –NH₃⁺ eines abgeben. Entgegengesetzte Ladungen ermöglichen starke elektrostatische Wechselwirkungen im Kristall und erklären hohe Schmelz- bzw. Zersetzungstemperaturen.</p>
      <figure><svg viewBox="0 0 308 142" role="img" aria-label="Glycin gibt stufenweise je ein Proton ab. Vom Kation über das Zwitterion zum Anion sinkt die Ladung von plus eins auf null und minus eins.">
        <g fill="currentColor" font-size="16">
        <text x="6" y="19">H₃N⁺–CH₂–COOH</text><text x="189" y="19">+1 · Kation</text>
        <text x="6" y="77">H₃N⁺–CH₂–COO⁻</text><text x="189" y="77">0 · Zwitterion</text>
        <text x="6" y="135">H₂N–CH₂–COO⁻</text><text x="189" y="135">−1 · Anion</text>
        <text x="50" y="47">− H⁺  ·  pKₛ₁ = 2,34</text><text x="50" y="105">− H⁺  ·  pKₛ₂ = 9,60</text></g>
        <path d="M26 27v28m-6-6 6 6 6-6 M26 85v28m-6-6 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2"/>
      </svg><figcaption>Mit steigendem pH überwiegen nacheinander <span>H₃N⁺–CH₂–COOH</span>, <span>H₃N⁺–CH₂–COO⁻</span> und <span>H₂N–CH₂–COO⁻</span>. Je ein Proton geht an eine Base über. Alle Stufen sind umkehrbar.</figcaption></figure>
      <p><b>Isoelektrischer Punkt.</b> Bei mittlerer Nettoladung null sind beim freien Glycin Kation und Anion gleich häufig. Im Konzentrationsmodell bei 25 °C gilt pI = (2,34 + 9,60)/2 = <b>5,97</b>. Der Wert liegt zwischen beiden pKₛ-Werten. pI und pH sind dimensionslos.</p>
      <p><b>Welche Werte?</b> Wähle die beiden Stufen um die Nettoladung null. Lysin durchläuft +2 → +1 → 0 → −1. Mit den Daten aus A06 folgt näherungsweise (8,95 + 10,53)/2 = <b>9,74</b>. Die Stufe bei 2,18 liegt weit entfernt.</p>
      <p><b>Im elektrischen Feld</b> wandert Glycin bei pH 7 (über pI) im Mittel zur Anode (+), unterhalb des pI zur Kathode (−). Am pI entfällt die gerichtete elektrophoretische Wanderung im ruhenden Medium. Diffusion bleibt möglich.</p>`
    },
    {
      id:'puffer', titel:'Titration und Puffer', fach:[7], training:['T08','K02'],
      standard:'Bildungsplan · 3.4.3 · mehrstufiges Glycinmodell als Kursvertiefung',
      text:`
      <p>Markiere zuerst die Stoffmengenumsätze auf der Volumenachse. In einem Pufferbereich fängt die Säure zugesetztes OH⁻ ab, die konjugierte Base zugesetztes H₃O⁺. Bei gleichen Konzentrationen beider Partner gilt näherungsweise pH = pKₛ.</p>
      <div class="lz-weg"><h3>Ansatz S aus A07 · 25 °C</h3>
      <p>2,00 mmol Glycin und 2,00 mmol HCl in zusammen 20,00 mL. Natronlauge mit 0,100 mol/L liefert 0,100 mmol je mL. Die Äquivalenzpunkte liegen bei 20,00 und 40,00 mL, die halben Stufen bei 10,00 und 30,00 mL.</p>
      <p><b>Nach 25,00 mL</b> wurden 0,100 mmol/mL · 25,00 mL = 2,500 mmol OH⁻ zugegeben. Nach formalem Ausgleich der HCl setzen noch 0,500 mmol das Zwitterion HG um.</p>
      <p>HG + OH⁻ → G⁻ + H₂O<br>n(HG) ≈ 1,500 mmol und n(G⁻) ≈ 0,500 mmol.</p>
      <p><b>Henderson-Hasselbalch</b> mit gleichem Gesamtvolumen für beide Partner<br>pH ≈ pKₛ₂ + lg[c(G⁻)/c(HG)]<br>≈ 9,60 + lg(0,500 / 1,500) ≈ <b>9,12</b>.</p></div>
      <p><b>Kontrolle</b> Mehr HG als G⁻ ergibt pH unter 9,60. In 45,00 mL entsprechen die freien OH⁻ bei pH 9,12 nur etwa 0,00059 mmol (pK<sub>W</sub> ≈ 14). H₂G⁺ ist weit oberhalb von 2,34 vernachlässigbar. Das stützt die Stoffmengennäherung.</p>
      <p><b>Grenze</b> Am Äquivalenzpunkt keine formale Nullmenge in den Logarithmus einsetzen. Der pH am ersten Äquivalenzpunkt liegt hier nahe dem pI. Sie definiert ihn nicht.</p>`
    },
    {
      id:'peptide', titel:'Peptidbindung und Sequenz', fach:[8,9], training:['T09','K06'], original:'2020-nt-2-3-1',
      standard:'Bildungsplan · 3.4.4 (14), (15) · Ladung als Anwendung',
      text:`
      <p>Lies die Hauptkette vom freien Aminoende (N) zum freien Carboxyende (C). Im Beispiel erkennst du jeden Rest am Abschnitt <span>–NH–CH(R)–C(=O)–</span>. Verfolge dabei das Rückgrat, auch wenn eine Seitenkette eine weitere Aminogruppe trägt.</p>
      <div class="lz-weg"><h3>Gly–Ala · formale Kondensation</h3>
      <p>H₂N–CH₂–COOH + H₂N–CH(CH₃)–COOH<br>→ H₂N–CH₂–<strong>C(=O)–NH</strong>–CH(CH₃)–COOH + H₂O</p>
      <p>Das Carbonyl-C des Glycins bindet an das N des Alanins. Bilanziell bilden OH der Carboxygruppe und H der Aminogruppe Wasser. Die neutralen Formeln zeigen die Verknüpfung. Bloßes Mischen in Wasser genügt für die Synthese nicht.</p>
      <p>Das freie Elektronenpaar am Amid-N ist über die Peptidgruppe delokalisiert. Dadurch hat die C–N-Bindung partiellen Doppelbindungscharakter. Die Gruppe ist weitgehend planar, die Drehung um diese Bindung eingeschränkt.</p></div>
      <p><b>Hydrolyse</b> ergänzt am Carbonyl-C formal OH und am N ein H. Pro Spaltung wird ein H₂O verbraucht. Eine lineare Kette aus n Resten hat n − 1 Peptidbindungen. 0,75 mmol Ala–Gly–Ala benötigen bei vollständiger Hydrolyse 2 · 0,75 mmol = <b>1,50 mmol H₂O</b>. Bilanz ergibt 1,50 mmol Ala und 0,75 mmol Gly.</p>
      <p><b>Denkfehler</b> Gly–Ala und Ala–Gly ergeben dieselben Hydrolyseprodukte. Die vollständige Hydrolyse verrät die Sequenz nicht. Für die Ladung bei pH 7 zählen hier vor allem –NH₃⁺ und –COO⁻ an den Enden (Summe etwa null). Innere Amidgruppen zählen nicht als freie Aminogruppen.</p>`
    },
    {
      id:'faltung', titel:'Proteinstruktur und Denaturierung', fach:[10,11], training:['T14','K04'], original:'2022-ht-ii-1-3',
      standard:'Bildungsplan · 3.4.4 (18), (19)',
      text:`
      <ol>
      <li><b>Primärstruktur</b> bezeichnet die Sequenz der kovalent verknüpften Reste einer Kette.</li>
      <li><b>Sekundärstruktur</b> umfasst α-Helix und β-Faltblatt. Wasserstoffbrücken-Wechselwirkungen zwischen C=O und N–H des Rückgrats stabilisieren diese Anordnungen.</li>
      <li><b>Tertiärstruktur</b> beschreibt die gesamte Faltung einer Kette. In Wasser sammeln sich unpolare Reste oft im Inneren. Elektrostatische Wechselwirkungen, Wasserstoffbrücken- und London-Wechselwirkungen sowie kovalente Disulfidbrücken zwischen Cysteinresten können die Faltung stabilisieren.</li>
      <li><b>Quartärstruktur</b> beschreibt die Anordnung mehrerer Ketten, etwa zweier α- und zweier β-Ketten im adulten Hämoglobin A. Eine einzelne gefaltete Ubiquitinkette hat bereits eine Tertiärstruktur.</li>
      </ol>
      <h3>Wie belegt man einen Funktionsverlust?</h3>
      <p>Vergleiche eine erwärmte und eine unbehandelte Enzymprobe nach dem Abkühlen bei gleichem pH, gleicher Temperatur und gleicher Substratkonzentration. Eine geringere Reaktionsgeschwindigkeit spricht für Aktivitätsverlust. Hitze kann die Faltung und damit die Form des aktiven Zentrums verändern. Ein pH-Wechsel kann zusätzlich Ladungen und damit Wechselwirkungen verändern.</p>
      <p><b>Grenze</b> Bei Denaturierung bleibt die Sequenz meist erhalten. Trübung kann Aggregation anzeigen, belegt aber weder Peptidspaltung noch dauerhaften Funktionsverlust. Prüfe nach Rückkehr zu den Ausgangsbedingungen erneut auf Aktivität.</p>`
    },
    {
      id:'komplex', titel:'Koordinative Bindung', fach:[12], training:['T16','K05'],
      standard:'Bildungsplan · 3.4.4 (17) · Biuret als Beispiel',
      text:`
      <p>Ein Ligand stellt über ein Donoratom ein freies Elektronenpaar zur Verfügung. Das Metall-Kation wirkt als Elektronenpaarakzeptor. Beide Bindungselektronen stammen formal vom Liganden. Im Komplex gehört das Paar zur gemeinsamen Bindung.</p>
      <div class="lz-weg"><h3>So liest du den Donorpfeil</h3>
      <p><b>H₃N: → Cu²⁺</b> zeigt einen einzelnen Kontakt. Der Doppelpunkt steht für das freie Paar am N. Der Pfeil beginnt am N und endet am Kupferzentrum. Weitere Liganden der Lösung sind ausgeblendet.</p>
      <p>Beim Austausch neutraler Wasserliganden gegen neutrales NH₃ bleibt die Komplexladung +2. Die Oxidationszahl des Kupfers bleibt +II. Zähle für die Koordinationszahl direkt gebundene Donoratome. Ein mehrzähniger Ligand kann mehrere davon beitragen.</p></div>
      <h3>Übertragung auf die Peptidgruppe</h3>
      <p>Beim neutralen Amid ist das Elektronenpaar am N an der Delokalisierung beteiligt. In alkalischer Lösung kann die Koordination an Cu(II) die Protonenabgabe erleichtern. Eine Base nimmt das Proton auf.</p>
      <p><b>Formale Teilbilanz</b><br>–C(=O)–NH– + OH⁻ ⇌ –C(=O)–N⁻– + H₂O</p>
      <p>Das deprotonierte Amid-N kann nun ein Elektronenpaar zur Koordination beitragen. Ladung auf beiden Seiten −1. Die Kette bleibt intakt. Das Modell zeigt eine mögliche Bindungsstelle und legt keine eindeutige Gesamtstruktur des farbigen Komplexes fest.</p>`
    },
    {
      id:'nachweise', titel:'Ninhydrin und Biuret', fach:[13], training:['T17','T18'], original:'2024-ht-ii-1-1',
      standard:'Bildungsplan · 3.4.4 (16), (17)',
      text:`
      <p>Verwende getrennte Ansätze mit gleichem Probenvolumen. Notiere vor Zugabe der Reagenzien Eigenfarbe und Trübung. Vergleiche innerhalb jeder Reihe nach gleicher Zeit bei gleicher Temperatur mit einer Wasserblindprobe samt Reagenzien sowie einer Positiv- und einer Negativkontrolle.</p>
      <h3>Ninhydrin · zugängliche Aminogruppen</h3>
      <p>Beim Erwärmen mit Ninhydrin bildet Glycin einen blauvioletten Farbstoff (Ruhemanns Purpur). Geprüfte Kochsalzlösung bleibt wie die Blindprobe nahezu farblos. Viele freie α-Aminosäuren mit primärer Aminogruppe reagieren so. Auch freie Aminogruppen von Peptiden können reagieren.</p>
      <h3>Biuret · geeignete Peptidgruppen</h3>
      <p>Das blaue alkalische Cu(II)-Reagenz wird mit Albumin violett. Wasser und die geprüfte Glycinlösung bleiben blau. Geeignete Peptidgruppen bilden farbige Komplexe. Als Faustregel genügen oft zwei Peptidbindungen in einer Kette, also ab einem Tripeptid. Sequenz und Konzentration beeinflussen die Farbe.</p>
      <div class="lz-weg"><h3>Zwei Beobachtungen zusammen auswerten</h3>
      <p>Ninhydrin blauviolett, Biuret blau. Das passt etwa zu Glycin, aber auch zu einem Dipeptid mit freiem N-Ende. Bei vollständiger Hydrolyse eines Proteins verschwinden die Peptidbindungen und neue freie Aminogruppen entstehen. Bei bloßer Denaturierung kann der Biuret-Test positiv bleiben.</p></div>
      <p><b>Grenze</b> Bleibt die Albuminprobe blau, ist die Reihe nicht auswertbar. Auch bei gültigen Kontrollen kann eine zu geringe Konzentration ein Signal verdecken.</p>`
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
      <p>„Bildungsplan“ kennzeichnet direkte Anforderungen im Leistungsfach. Für die Kursvertiefungen nutzt du vorgegebene Messwerte und Modelle. A14 führt zum eigenen Training, A15 zu Fundstellen für den Kurs in itslearning.</p>
      <div class="lz-suche"><label>Abschnitte durchsuchen<input type="search" placeholder="z. B. Zwitterion"></label>
      <button type="button">Alle zeigen</button><button type="button" class="btn">Alles drucken</button></div>
      <p role="status"></p>
      <nav aria-label="Themen des Lernzettels">${teile.map((t,i)=>`<a href="#lernzettel/${t.id}">${i+1} · ${t.titel}</a>`).join('')}</nav>
    </div>
    ${teile.map(karte).join('')}
  </lernblatt-chemie>`;

  const suche = s => s.normalize('NFKC').toLowerCase().replace(/α/g,'alpha').replace(/β/g,'beta').replace(/ₛ/g,'s').replace(/[‐‑–-]/g,' ').replace(/\s+/g,' ').trim();
  customElements.define('lernblatt-chemie',class extends HTMLElement {
    connectedCallback() {
      const feld = this.querySelector('input');
      const karten = [...this.querySelectorAll('article')];
      const links = this.querySelectorAll('.lz-index a');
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
        this.querySelector('[role=status]').textContent = zahl ? zahl+' von '+karten.length+' Abschnitten' : 'Kein Treffer. Versuche ein kürzeres Stichwort.';
      };
      feld.addEventListener('input',filter);
      const [alle,druck] = this.querySelectorAll('button');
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
          springe();
        }
      });
    }
  });
  return [{id:'uebersicht',titel:'Lernzettel',text:html}, ...teile.map(({id,titel})=>({id,titel,imMenue:false,text:html}))];
})();
