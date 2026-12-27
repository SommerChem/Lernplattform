'use strict';

// Gleich ausgerichtete Projektionen. Bild und Textalternative lesen dieselben Plätze.
function vergleichsbilder(threonin) {
  const bilder=threonin ? [
    ['X',['H₂N','H'],['H','OH']], ['Y',['H₂N','H'],['HO','H']], ['Z',['H','NH₂'],['HO','H']]
  ] : [['Glycin',['H₂N','¹H']],['Farbpunkt',['H₂N','¹H']],['Austausch',['H₂N','²H']]];
  const unten=threonin?'CH₃':'¹H';
  const position=(x,y,t)=>`<text x="${x}" y="${y}">${t}</text>`;
  const svg=bilder.map(([name,...paare],i)=>{
    const y=threonin?157:115;
    return `<svg viewBox="0 0 142 ${y+15}" aria-hidden="true">
      ${position(71,12,name)}${position(71,38,'COOH')}
      <line x1="71" y1="51" x2="71" y2="${y-13}"/>
      ${paare.map(([links,rechts],j)=>{
        const h=76+40*j;
        return `<line x1="41" y1="${h}" x2="101" y2="${h}"/>${position(21,h,links)}${position(121,h,rechts)}`;
      }).join('')}
      ${!threonin && i===1?'<circle cx="121" cy="58" r="5" fill="#ec8842" stroke="currentColor"/>':''}
      ${position(71,y,unten)}</svg>`;
  }).join('');
  const alt=bilder.map(([name,...paare],i)=>name+' mit COOH oben und '+unten+' unten. '+
    paare.map(([l,r],j)=>'C'+(j+2)+', links '+l+', rechts '+r+(!threonin&&i===1?' mit Farbpunkt':'')+'.').join(' ')).join(' ');
  return {svg,alt,legende:threonin?'Gleiche Blickrichtung · C2 oben, C3 unten.':'Gleiche Blickrichtung · waagerecht nach vorn, senkrecht nach hinten. An der Kreuzung sitzt das zentrale C.'};
}

function stereoBild(id) {
  if(id==='isotop'||id==='threonin')return vergleichsbilder(id==='threonin');
  const {plaetze,alanin,drehen,struktur}=stereoGeometrie;
  let punkte=plaetze, namen=alanin, kreuz=true, alt, legende;
  switch(id) {
    case 'glycin':
      namen=['NH₂','COOH','H','H']; kreuz=false;
      alt='Glycin. NH₂ links vorn, COOH oben hinten, ein H unten hinten und ein H rechts vorn.';
      legende='Glycin · An zwei Ecken desselben Tetraeders steht H.';break;
    case 'alanin':
      kreuz=false;alt='Alanin. NH₂ links vorn, COOH oben hinten, CH₃ unten hinten, H rechts vorn.';
      legende='Alanin · Eine Methylgruppe besetzt den Platz, der bei Glycin ein zweites H trägt.';break;
    case 'spiegel':
      kreuz=false;punkte=plaetze.map(([x,y,z])=>[-x,y,z]);
      alt='Spiegelbild. NH₂ rechts vorn, COOH oben hinten, CH₃ unten hinten, H links vorn.';
      legende='Spiegelbild · Die Tiefen bleiben erhalten, die Seiten wechseln.';break;
    case 'halb':
      punkte=plaetze.map(p=>drehen(p,0,0,180));
      alt='Fischer-Kreuz: oben CH₃, rechts NH₂, unten COOH, links H.';
      legende='Fischer-Projektion auf dem gedrehten Blatt.';break;
    case 'valin':
      kreuz=false;namen=['NH₂','COOH','iPr','H'];punkte=plaetze.map(p=>drehen(p,0,0,-28));
      alt='Valin: COOH rechts oben hinten, iPr links unten hinten, NH₂ links oben vorn, H rechts unten vorn.';
      legende='Valin · iPr bezeichnet die Isopropylgruppe –CH(CH₃)₂.';break;
    case 'ethyl':
      kreuz=false;namen=['NH₂','COOH','Et','H'];punkte=plaetze.map(p=>drehen(p,0,0,90));
      alt='COOH links hinten, Et rechts hinten, NH₂ unten vorn, H oben vorn.';
      legende='Keilstrichansicht · Et steht für die Ethylgruppe.';break;
    case 'schraeg':
      kreuz=false;punkte=plaetze.map(([x,y,z])=>drehen([-x,y,z],0,0,30));
      alt='Alanin: COOH links oben hinten, CH₃ rechts unten hinten, NH₂ rechts oben vorn, H links unten vorn.';
      legende='Keilstrichansicht · Die Blickrichtung ist beibehalten, die Zeichnung liegt schräg.';break;
    default:
      alt='Fischer-Kreuz: oben COOH, rechts H, unten CH₃, links NH₂.';
      legende='Fischer-Projektion · Waagerechte Bindungen zeigen nach vorn, senkrechte nach hinten.';
  }
  return {svg:struktur(punkte,namen,alt,kreuz),alt,legende};
}

function stereoUebungen(kapitel, ersteVertiefung) {
  const alle=stereoAufgaben.filter(t=>t.id.startsWith(kapitel+'-')).map(t=>
    t.grafik ? {...t,abbildung:stereoBild(t.grafik)} : t);
  return [
    {id:'ueben',titel:'Üben',text:kapitel==='A02' ? '<article class="sheet"><h2>Erst die Gruppen, dann die räumliche Lage</h2><p>Prüfe in <a href="#A02/ueben/A02-01">01</a> zuerst ohne Hilfe, ob Glycin und Alanin chiral sind. Sage vor der <a href="#A02/modell">Spiegelprobe</a> für beide die Deckung voraus. Prüfe deine Idee durch Ausrichten. Nutze das Modell auch für 05 und 06.</p></article>' : '<article class="sheet"><h2>Vier Plätze kontrollieren</h2><p>Zeichne auf Papier. Lies zuerst die Tiefe, richte dann das Modell aus und prüfe dein Kreuz auf dem Rückweg in der <a href="#A03/modell">Fischer-Werkstatt</a>.</p></article>',aufgaben:alle.slice(0,ersteVertiefung-1)},
    {id:'vertiefung',titel:'Vertiefung',text:kapitel==='A03' ? '<fruehere-antworten gruppe="A03/vertiefung"></fruehere-antworten>' : '<article class="sheet"><p>Schon <a href="#A02/ueben/A02-01">Glycin und Alanin</a> ohne Hilfe verglichen und die <a href="#A02/modell">Spiegelprobe</a> gemacht? Danach kannst du 07 und 08 unabhängig voneinander wählen.</p></article>' ,aufgaben:alle.slice(ersteVertiefung-1)}
  ];
}

const chiralitaet = [
  {id:'information',titel:'Information & Wiederholung',darstellung:bild=>`
    <article class="sheet revision">
      <h2>Was fehlt der Halbstrukturformel von Alanin?</h2>
      <p class="eq">H₂N–CH(CH₃)–COOH</p>
      <p>Die Formel aus A01 legt fest, welche Atome miteinander verbunden sind. Das mittlere CH trägt die Aminogruppe. Seine vier Einfachbindungen weisen annähernd zu den Ecken eines Tetraeders. Baust du zwei Alaninmodelle mit genau dieser Formel, kannst du die Gruppen auf zwei räumlich verschiedene Arten anordnen.</p>
      <p><strong>Eine Keilstrichzeichnung lesen.</strong> Das zentrale Kohlenstoffatom liegt am gemeinsamen Anfang der vier Bindungen. Eine einfache Linie liegt in der Zeichenebene. Ein voller Keil wird in Richtung der näheren Gruppe breiter. Ein gestrichelter Keil führt hinter die Zeichenebene. Die Zeichnungen verwenden wie A01 die ungeladene Form mit NH₂ und COOH.</p>
      <div class="stereo-paar">${bild(stereoBild('glycin'))}${bild(stereoBild('alanin'))}</div>
    </article>
    <article class="sheet revision"><h2>Konstitution und Konfiguration</h2><p>Alanin und 3-Aminopropansäure haben dieselbe Summenformel C₃H₇NO₂. In Alanin sitzt die Aminogruppe an C2, in H₂N–CH₂–CH₂–COOH an C3. Die unterschiedliche Verknüpfung der Atome macht sie zu Konstitutionsisomeren. Bei Stereoisomeren bleibt die Verknüpfung gleich. Die beiden Konfigurationen von Alanin gehen durch bloßes Drehen des Moleküls oder seiner Einfachbindungen nicht ineinander über.</p></article><article class="sheet revision"><h2>Der Spiegelbildtest</h2>
      <p>Halte deine linke Hand vor einen Spiegel. Das Bild sieht wie eine rechte Hand aus. Legst du beide Handflächen in dieselbe Richtung, zeigen die Daumen zu verschiedenen Seiten. Eine ähnliche Frage lässt sich für ein Molekül prüfen: Kann sein Spiegelbild durch Verschieben und Drehen so liegen, dass jede Gruppe auf der gleichartigen Gruppe liegt?</p>
      <p>Gelingt das, ist das Molekül <strong>achiral</strong>. Bleibt vollständige Deckung unmöglich, ist es <strong>chiral</strong>. Ein Paar solcher nicht deckungsgleichen Spiegelbilder heißt <strong>Enantiomerenpaar</strong>. Enantiomere gehören zu den Stereoisomeren: Sie haben dieselbe Verknüpfung der Atome und unterscheiden sich in der räumlichen Anordnung.</p>
      <p>Bei Alanin sind alle vier Substituenten am tetraedrischen Kohlenstoffatom verschieden. Die zwei C-haltigen Gruppen sind an ihren weiteren Atomen unterscheidbar: das Carboxy-C ist an O gebunden, das Methyl-C an H. Dieses asymmetrisch substituierte Kohlenstoffatom ist hier das einzige <strong>stereogene Zentrum</strong>. Bei Glycin besetzt H zwei Plätze. Sein Spiegelbild ist deshalb deckungsgleich.</p>
      <h3>So prüfst du ein Modell mit einem Zentrum</h3><ol><li>Nenne alle vier Gruppen am C-Atom. Zähle jedes direkt gebundene H einzeln.</li><li>Richte die Mittelpunkte und zwei verschiedene Bindungen zur Deckung aus. Prüfe nun die beiden übrigen Plätze.</li><li>Vergleiche die gedrehte Kopie, das Spiegelbild und zuletzt Glycin. Welche Beobachtung entscheidet in jedem Fall?</li></ol><p>Bei mehreren solchen Zentren musst du das ganze Molekül mit seinem Spiegelbild vergleichen. Die Betrachtung eines einzigen C-Atoms genügt dann nicht.</p><p><a class="btn" href="#A02/modell">Modelle ausrichten und vergleichen →</a></p></article>`},
  {id:'beispiele',titel:'Beispiele',darstellung:bild=>`
    <article class="sample"><div class="over">Durchgearbeitetes Beispiel</div><h2>Was bleibt beim Drehen gleich?</h2>
      <div class="stereo-paar">${bild(stereoBild('alanin'))}${bild(stereoBild('spiegel'))}</div>
      <ol><li>Vergleiche zuerst die Bindungspartner. In beiden Bildern trägt das zentrale Kohlenstoffatom dieselben vier Gruppen.</li>
      <li>Im Spiegelbild wechselt NH₂ von links nach rechts, bleibt aber vorn. Eine halbe räumliche Drehung um die senkrechte Achse bringt NH₂ auch nach rechts, dabei gerät es jedoch nach hinten. Diese Drehung erzeugt das Spiegelbild also nicht.</li>
      <li>Richte beide Modelle so aus, dass das zentrale Kohlenstoffatom, die Richtung zu NH₂ und die Richtung zu COOH zusammenfallen. Damit ist die räumliche Ausrichtung festgelegt. An den beiden übrigen Plätzen stehen nun H und CH₃ in umgekehrter Reihenfolge. Eine weitere Drehung würde die bereits ausgerichteten Bindungen wieder verschieben.</li></ol>
      <p>Die Anordnung aller vier verschiedenen Gruppen bleibt bei jeder echten Drehung erhalten. Die beiden Alaninmodelle sind Enantiomere.</p></article>
    <article class="sample"><div class="over">Angeleitetes Beispiel</div><h2>Was geschieht an denselben Plätzen bei Glycin?</h2>
      <p>Ersetze in beiden Alaninmodellen CH₃ durch H. Richte NH₂ und COOH wie zuvor aus. Sage voraus, was nun an jedem der übrigen Plätze liegt.</p>
      <details><summary>Hinweis · Die beiden H vergleichen</summary><p>Eine Platznummer im Modell macht aus gewöhnlichem Wasserstoff kein anderes Isotop.</p></details>
      <details class="loesungsweg"><summary>Musterlösung</summary><p>Die beiden übrigen Bindungen führen in beiden Modellen zu H. Legt man eines der H auf das jeweils andere H, decken sich alle vier Substituenten gleichzeitig. Das Spiegelbild von Glycin stellt dasselbe Molekül dar.</p></details></article>`},
  {id:'modell',titel:'Modellvergleich',darstellung:(bild,modellkarte)=>`
    <article class="sheet"><h2>Lassen sich die vier Gruppen überlagern?</h2>
      <p>Wähle ein Paar und drehe das rechte Tetraeder. Prüfe zuerst die beiden Bindungsrichtungen zu NH₂ und COOH. An welchen Plätzen stehen dann H und die Seitenkette? Volle Keile zeigen nach vorn, gestrichelte nach hinten. Die Gruppenansicht idealisiert Winkel und Bindungslängen.</p>
      <stereo-vergleich><p><strong>SVG-Ersatzansicht · Alanin und Spiegelbild</strong></p><div class="stereo-paar">${bild(stereoBild('alanin'))}${bild(stereoBild('spiegel'))}</div><p>Beim Ausrichten von NH₂ und COOH bleiben H und CH₃ vertauscht. Dieselbe Ausrichtung bringt beim Glycin H auf H.</p></stereo-vergleich><p><a href="#A02/ueben/A02-01">Zurück zum Gruppenvergleich</a> · <a href="#A02/vertiefung">Zu den Wahlaufgaben</a></p>
    </article>
    <details class="sheet"><summary>Modellgrenze nach A03 · Symmetrie bei Weinsäure</summary><p>Hier kannst du prüfen, wie zwei gleiche Kettenenden den Vergleich beeinflussen. Für den Spiegelbildtest an Alanin genügt das Modell oben.</p><p>Jede Kreuzung trägt H und OH. Waagerechte Bindungen zeigen nach vorn. Vergleiche die Formen durch Spiegeln und Drehen der gesamten Projektion.</p><weinsaeure-vergleich></weinsaeure-vergleich></details><details class="sheet"><summary>Alle Atome im 3D-Modell vergleichen</summary><p>Öffne beide Modelle. Drehe eines der Moleküle und hebe bei Bedarf dieselbe Gruppe in beiden hervor. Die Referenz verwendet idealisierte Atomkoordinaten des wwPDB. Für den Gegenpart wurden alle Atompositionen an derselben Ebene gespiegelt.</p>
      <div class="stereo-atompaare">${['l','d'].map(k=>modellkarte({id:k+'-alanin',titel:k.toUpperCase()+'-Alanin',frage:'Wo liegen NH₂, COOH, CH₃ und H um das zentrale Kohlenstoffatom?',alt:'SVG-Ersatzansicht: COOH oben, CH₃ unten, NH₂ '+(k==='l'?'links':'rechts')+', H gegenüber.',legende:'SVG-Ersatzansicht · Fischer-Projektion, waagerecht nach vorn und senkrecht nach hinten.',quelle:k==='l'?'wwPDB · CCD ALA':'Spiegelung der CCD-Referenz ALA',link:'https://www.rcsb.org/ligand/ALA'})).join('')}</div></details>`},
  ...stereoUebungen('A02',7)
];

const fischerProjektion = [
  {id:'information',titel:'Information & Wiederholung',darstellung:bild=>`
    <article class="sheet revision"><h2>Vom Tetraeder zum Kreuz</h2>
    <p>Ein Kreuz aus vier einfachen Linien könnte wie ein flaches Molekül aussehen. In der <strong>Fischer-Projektion</strong> ist jede dieser Linien eine Anweisung für die Tiefe. So lässt sich die Konfiguration eines Tetraeders auf Papier festhalten. Verwende weiterhin die ungeladene Schreibweise aus A01.</p>
    <ol><li><strong>Ausrichten.</strong> Drehe das Molekül, sodass COOH oben und die Seitenkette unten liegen. Beide Bindungen müssen von dir weg zeigen. Die Bindungen zu NH₂ und H weisen nun auf dich zu.</li>
    <li><strong>Übertragen.</strong> Zeichne das zentrale Kohlenstoffatom als Kreuzung. Setze jede Gruppe an genau die Stelle, die sie aus dieser Blickrichtung einnimmt. Waagerechte Linien stehen für vordere, senkrechte für hintere Bindungen.</li>
    <li><strong>Zuordnen.</strong> Prüfe am Stereozentrum noch einmal die Orientierung. Bei COOH oben und R unten kennzeichnet die Aminogruppe links die L-Form und rechts die D-Form. Glycin hat zwei gleiche H-Substituenten und erhält hier kein D/L-Zeichen.</li></ol>
    <div class="stereo-paar">${bild(stereoBild('alanin'))}${bild(stereoBild('L'))}</div>
    <p><a class="btn" href="#A03/modell">Keile in ein Fischer-Kreuz überführen →</a></p></article>
    <article class="sheet revision"><h2>Welche Drehungen sind auf dem Papier zulässig?</h2>
    <p>Bei einer <strong>180°-Drehung</strong> des gesamten Kreuzes bleiben waagerechte Bindungen waagerecht und senkrechte senkrecht. Es wechseln zwei Paare gleichzeitig den Platz. Die Konfiguration bleibt erhalten. Zum Ablesen von D/L bringst du COOH wieder nach oben. Auch 0° und 360° liefern die Ausgangskonfiguration.</p>
    <p>Nach einer <strong>90°- oder 270°-Drehung</strong> würden die vorher vorderen Bindungen beim erneuten Lesen als Fischer-Kreuz nach hinten zeigen. Eine solche Vierteldrehung kehrt die Konfiguration am dargestellten Zentrum um. Du kannst dagegen ein echtes Molekül im Raum beliebig drehen: Solange alle Gruppen gemeinsam mitwandern, bleibt seine Konfiguration erhalten.</p></article>
    <article class="sheet revision"><h2>Vom Kreuz zurück zum Modell</h2><p>Zeichne von der Kreuzung volle Keile zu den beiden seitlichen Gruppen und gestrichelte Keile nach oben und unten. Vergleiche mit der Vorlage. Stimmen auch nach dem Ausrichten alle vier Plätze und Tiefen? Wenn nur NH₂ und H die Seiten gewechselt haben, hast du das Spiegelbild gezeichnet.</p>
    <details><summary>Vergleich mit zwei vorgegebenen Kreuzungen</summary><div class="stereo-paar"><figure><figcaption>L-Threonin</figcaption>${doppelkreuz(["COOH","CH₃"],["NH₂","H"],["H","OH"])}</figure><figure><figcaption>L-allo-Threonin</figcaption>${doppelkreuz(["COOH","CH₃"],["NH₂","OH"],["H","H"])}</figure></div><p>An C2 steht NH₂ in beiden Zeichnungen links. Beide gehören zur L-Reihe. An C3 wechseln OH und H die Seite. Das L allein legt diese zweite Anordnung also nicht fest.</p></details>
    <h3>Bedeutet L linksdrehend?</h3><p>L beschreibt hier die Lage der Aminogruppe in der ausgerichteten Fischer-Projektion. Ob eine Probe Licht nach links (−) oder rechts (+) dreht, erfährst du durch eine Messung oder aus einer bekannten Referenz unter gleichen Bedingungen. <a href="#A04">Zur Messung</a></p></article>`},
  {id:'beispiele',titel:'Beispiele',darstellung:bild=>`
    <article class="sample"><div class="over">Durchgearbeitetes Beispiel</div><h2>Die Keilstrichzeichnung von Valin übersetzen</h2>
    ${bild(stereoBild('valin'))}<ol><li>Die gestrichelten Bindungen zu COOH und zur Isopropylgruppe (iPr) weisen nach hinten. NH₂ und H liegen vorn. Es genügt hier, das Modell um die Blickachse zu drehen.</li>
    <li>Drehe COOH aus seiner Lage rechts oben nach oben. iPr folgt nach unten, die Aminogruppe gelangt von links oben nach links und H nach rechts. Die Tiefe jeder Gruppe bleibt erhalten.</li>
    <li>Zeichne das Kreuz mit COOH oben, iPr unten, NH₂ links und H rechts. Die links stehende Aminogruppe in dieser Standardorientierung ergibt L-Valin.</li></ol></article>
    <article class="sample"><div class="over">Angeleitetes Beispiel</div><h2>Serin mit der Seitenkette oben</h2>
    <p>Ein Fischer-Kreuz trägt CH₂OH oben, COOH unten, H links und NH₂ rechts. Skizziere es und bringe es in eine Orientierung, in der du D/L ablesen kannst.</p>
    <details><summary>Hinweis · Die Orientierung korrigieren</summary><p>Suche eine Drehung des gesamten Blatts, bei der beide Achsen ihre Tiefenbedeutung behalten. Verfolge dabei auch die Aminogruppe.</p></details>
    <details class="loesungsweg"><summary>Musterlösung</summary><p>Eine 180°-Drehung bringt COOH nach oben und CH₂OH nach unten. NH₂ wandert gleichzeitig nach links und H nach rechts. Da die waagerechten Bindungen weiterhin nach vorn zeigen, ist die Konfiguration erhalten. Das Kreuz zeigt L-Serin.</p></details></article>`},
  {id:'modell',titel:'Fischer-Werkstatt',darstellung:bild=>`
    <article class="sheet"><h2>Dieselbe Konfiguration in vier Schritten</h2><p>Wähle eines der beiden Alaninmodelle. Verfolge NH₂ beim Ausrichten und sage vor dem letzten Schritt voraus, welches Enantiomer du siehst.</p>
    <fischer-werkstatt><p><strong>SVG-Ersatzansicht · Keile und Fischer-Kreuz</strong></p><div class="stereo-paar">${bild(stereoBild('alanin'))}${bild(stereoBild('L'))}</div><p>COOH und CH₃ zeigen nach hinten. Die Aminogruppe bleibt links vorn. Das Kreuz zeigt L-Alanin.</p></fischer-werkstatt></article>`},
  ...stereoUebungen('A03',8)
];
