'use strict';

function stereoBild(id) {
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
    {id:'ueben',titel:'Üben',aufgaben:alle.slice(0,ersteVertiefung-1)},
    {id:'vertiefung',titel:'Vertiefung',aufgaben:alle.slice(ersteVertiefung-1)}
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
      <p>Bei Alanin sind alle vier Substituenten am tetraedrischen Kohlenstoffatom verschieden. Die zwei C-haltigen Gruppen sind an ihren weiteren Atomen unterscheidbar: das Carboxy-C ist an O gebunden, das Methyl-C an H. Das zentrale Kohlenstoffatom ist hier das einzige <strong>stereogene Zentrum</strong>. Bei Glycin besetzt H zwei Plätze. Sein Spiegelbild ist deshalb deckungsgleich.</p>
      <h3>Was ändert ein zweites Stereozentrum?</h3><p>Für jedes von n tetraedrischen Stereozentren gibt es zwei Konfigurationen. Daraus ergeben sich höchstens 2<sup>n</sup> Kombinationen. Bei Weinsäure, HOOC–CH(OH)–CH(OH)–COOH, gäbe die Zählregel vier. Da beide Kettenenden gleich sind, beschreiben zwei der vier Zeichnungen dieselbe meso-Form. Sie ist trotz ihrer beiden Stereozentren achiral. Die beiden anderen Formen bilden ein Enantiomerenpaar. Jede von ihnen und die meso-Form sind Diastereomere: gleiche Konstitution, verschiedene Konfiguration, keine Spiegelbildbeziehung.</p><p><a class="btn" href="#A02/modell">Modelle ausrichten und vergleichen →</a></p></article>`},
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
      <stereo-vergleich><p><strong>SVG-Ersatzansicht · Alanin und Spiegelbild</strong></p><div class="stereo-paar">${bild(stereoBild('alanin'))}${bild(stereoBild('spiegel'))}</div><p>Beim Ausrichten von NH₂ und COOH bleiben H und CH₃ vertauscht. Dieselbe Ausrichtung bringt beim Glycin H auf H.</p></stereo-vergleich>
    </article>
    <article class="sheet"><h2>Weinsäure · zwei Zentren, drei Stereoisomere</h2><p>Jede Kreuzung trägt H und OH. Waagerechte Bindungen zeigen nach vorn. Vergleiche die Formen durch Spiegeln und Drehen der gesamten Projektion.</p><weinsaeure-vergleich></weinsaeure-vergleich></article><details class="sheet"><summary>Alle Atome im 3D-Modell vergleichen</summary><p>Öffne beide Modelle. Drehe eines der Moleküle und hebe bei Bedarf dieselbe Gruppe in beiden hervor. Die Referenz verwendet idealisierte Atomkoordinaten des wwPDB. Für den Gegenpart wurden alle Atompositionen an derselben Ebene gespiegelt.</p>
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
    <article class="sheet revision"><h2>Zwei Kreuzungen bei Threonin</h2><div class="stereo-paar"><figure><figcaption>L-Threonin</figcaption>${doppelkreuz(["COOH","CH₃"],["NH₂","H"],["H","OH"])}</figure><figure><figcaption>L-allo-Threonin</figcaption>${doppelkreuz(["COOH","CH₃"],["NH₂","OH"],["H","H"])}</figure></div><p>Lies die Kette von COOH nach CH₃. An C2 steht NH₂ in beiden Zeichnungen links. Beide gehören zur L-Reihe der Aminosäuren. An C3 wechseln OH und H die Seite. Die Moleküle unterscheiden sich an einem ihrer zwei Stereozentren und sind Diastereomere. Das L allein legt hier die Konfiguration an C3 nicht fest.</p></article><article class="sheet revision"><h2>D/L, R/S und das Vorzeichen</h2>
    <p>D/L beschreibt die relative Konfiguration nach der Fischer-Konvention mit Glycerinaldehyd als historischem Bezug. R/S beschreibt die räumliche Reihenfolge der Gruppen nach den Prioritätsregeln von Cahn, Ingold und Prelog (CIP). Bei den Beispielen ordnet man zuerst die unmittelbar gebundenen Atome nach abnehmender Ordnungszahl. Bei Gleichstand vergleicht man die weiteren Bindungspartner. Zeigt die Gruppe mit Rang 4 nach hinten, bedeutet 1 → 2 → 3 im Uhrzeigersinn R, gegen den Uhrzeigersinn S. Zeigt 4 nach vorn, kehrt man die Ablesung um.</p>
    <p>Bei L-Alanin ergibt sich S, bei L-Cystein R. Die schwefelhaltige Seitenkette verändert die CIP-Rangfolge. Das optische Drehvorzeichen (+) oder (−) stammt aus einer Messung unter festgelegten Bedingungen. Weder D/L noch R/S liefern für sich genommen das Messvorzeichen.</p></article>`},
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
