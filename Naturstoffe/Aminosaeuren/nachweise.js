'use strict';

const nachweise = (() => {
  const block=(rubrik,titel,inhalt,art='sheet revision')=>`<article class="${art} nw"><div class="over">${rubrik}</div><h2>${titel}</h2>${inhalt}</article>`;
  const beispiel=(titel,inhalt)=>block('Durchgearbeitetes Beispiel',titel,inhalt,'sample');
  const begleitet=(titel,auftrag,hilfe,weg)=>block('Angeleitetes Beispiel',titel,`<p>${auftrag}</p>
    <details><summary>Hinweis</summary><p>${hilfe}</p></details>
    <details class="loesungsweg"><summary>Musterlösung</summary><p>${weg}</p></details>`,'sample');
  const kapitel=(key,info,bsp,name,frage,text,ersatz,grenze)=>{
    const tasks=nachweisAufgaben[key];
    const guide='<article class="sheet"><h2>Dein Lösungsweg</h2><p>Bearbeite alle drei Teile. Halte deine Begründung im Notizfeld fest. Das Prüffeld kontrolliert nur das bezeichnete Teilergebnis. Gib Zahlen ohne Einheit in der verlangten Rundung ein. Vergleiche anschließend mit der Musterlösung.</p></article>';
    return [
      {id:'information',titel:'Information & Wiederholung',text:info},
      {id:'beispiele',titel:'Beispiele',text:bsp},
      {id:'modell',titel:name,text:block('Interaktives Modell · '+key,frage,`<p>${text}</p>
        <nachweis-labor data-kapitel="${key}"></nachweis-labor>
        <details open class="nw-fallback"><summary>Ersatzansicht · Vergleich ohne Grafik</summary>${ersatz}</details>`,'sheet')},
      {id:'ueben',titel:'Üben',text:key==='A12'?`<article class="sheet"><h2>Vom Elektronenpaar zur Bindung</h2><p>Beginne mit 01 und 02. Gehe für die Protonenabgabe direkt zu <a href="#A12/ueben/A12-04">04</a>. Die <a href="#A12/ueben/A12-03">Rechnung in 03</a> ist eine freiwillige Vertiefung.</p><p>Notiere deine Begründungen. Das Prüffeld erfasst nur das angegebene Teilergebnis. Vergleiche alle drei Antworten mit der Musterlösung.</p></article>`:guide,aufgaben:tasks.slice(0,grenze)},
      {id:'vertiefung',titel:'Vertiefung',text:(key==='A12'?'<fruehere-antworten gruppe="A12/vertiefung"></fruehere-antworten>':'')+guide,aufgaben:tasks.slice(grenze)}
    ];
  };
  const A12=kapitel('A12',
    block('Biuret-Reaktion','Warum wird die Albuminprobe violett?',`
      <p>Zwei farblose Proben erhalten dasselbe blaue, alkalische Biuret-Reagenz. Vergleiche die Farben nach gleicher Zeit.</p>
      <div class="nw-befund"><span>Wasser · blau</span><span>Albuminlösung · violett</span></div>
      <p><b>Beobachtung.</b> Nur der Ansatz mit dem Protein Albumin weicht vom Blau der Wasserprobe ab. Welche Stelle der Peptidkette könnte an ein Kupfer(II)-Ion binden?</p>
      <p><b>Deine Skizze.</b> Die gezeigte Peptidgruppe hat bereits ein Proton abgegeben. Die beiden Punkte stehen für ein freies Elektronenpaar. Übertrage den Ausschnitt, markiere das Paar und zeichne den Bindungspfeil zum Metallion.</p>
      <div class="dn-note nw-pair" role="img" aria-label="Kettenausschnitt R–C(=O)–N minus–R Strich. Am N ist ein freies Elektronenpaar markiert. Daneben ein Kupfer(II)-Ion.">
        <svg viewBox="0 0 270 112" aria-hidden="true">
          <g fill="currentColor" text-anchor="middle" font-size="19" font-weight="650">
            <text x="19" y="62">R</text><text x="69" y="62">C</text><text x="69" y="19">O</text>
            <text x="124" y="62">N</text><text x="138" y="45">−</text><text x="124" y="105">R′</text>
            <text x="231" y="62">Cu²⁺</text>
            <circle cx="148" cy="51" r="2.8"/><circle cx="148" cy="61" r="2.8"/>
          </g>
          <path d="M31 55H57 M66 25V43 M72 25V43 M81 55H112 M124 68V86" stroke="currentColor" stroke-width="2"/>
        </svg></div>
      <p>R und R′ stehen für die übrige Kette. Die Ladung am N ist die formale Ladung in der gezeigten Grenzform. Weitere Elektronenpaare und Bindungspartner des Kupfers sind ausgeblendet.</p>
      <details><summary>Hinweis zur Skizze</summary><p>Neben welchem Atom liegen die beiden Punkte? Dort beginnt dein Pfeil.</p></details>
      <details class="loesungsweg"><summary>Skizze und Begründung vergleichen</summary><p><b>N → Cu(II)</b> · Das N-Atom stellt beide Elektronen für das gemeinsame Bindungspaar bereit. Das Kupfer(II)-Ion ist der Bindungspartner. Der Pfeil zeigt vom N zum Kupferzentrum.</p></details>`)+
    block('Teilchenmodell','Wie erklärt die Bindung den Farbwechsel?',`
      <p>Die Peptidkette ist ein <b>Ligand</b>. Das N-Atom, das sein freies Elektronenpaar für die Bindung bereitstellt, heißt <b>Donoratom</b>. Diese gemeinsame Bindung heißt <b>koordinative Bindung</b>. Das Kupfer(II)-Ion bildet mit seinen Liganden einen <b>Komplex</b>.</p>
      <p>Schon im blauen Reagenz hat Cu(II) Bindungspartner. Tartrat hilft hier, Cu(II) in alkalischer Lösung zu halten. Geeignete Gruppen der Peptidkette können bisherige Bindungspartner verdrängen. Dadurch verändert sich die Absorption von sichtbarem Licht. Die Lösung erscheint violett.</p>
      <p class="dn-note">Die Farbe passt zu einer veränderten Umgebung des Kupfers. Welche Atome genau beteiligt sind, lässt sich an der Farbe allein nicht ablesen. Der Pfeil zeigt eine mögliche Bindung im Ausschnitt.</p>`)+
    block('Drei Vorgänge unterscheiden','Was passiert mit dem Elektronenpaar?',`
      <p><b>Koordination.</b> Bei N → Cu(II) stellt N das Paar für eine gemeinsame Bindung bereit. N–Cu zeigt dieselbe Bindung, lässt aber offen, von welchem Atom das Paar stammt.</p>
      <p><b>Protonenübertragung.</b> Beim neutralen Amid ist das Paar am N über die <a href="#A08/modell">Peptidgruppe</a> delokalisiert und für die Bindung an Cu(II) schlecht verfügbar. Bindet Cu(II) an eine benachbarte Gruppe, kann das die Protonenabgabe am Amid-N erleichtern. Eine Base nimmt H⁺ auf. Das Elektronenpaar der gelösten N–H-Bindung bleibt am N.</p>
      <p class="dn-note">…–C(=O)–NH–… + OH⁻ ⇌ …–C(=O)–N⁻–… + H₂O</p>
      <p>Das deprotonierte Amid-N kann nun ein Paar bereitstellen. Die C–N-Bindung bleibt erhalten. Cu(II) kann die deprotonierte Form stabilisieren. Die Bilanz legt weder eine zeitliche Reihenfolge noch eine vollständige Protonenabgabe aller Peptidgruppen fest.</p>
      <p><b>Redoxreaktion.</b> Dafür müssten sich Oxidationszahlen ändern. Bei der gezeigten Koordination bleibt Kupfer in der Oxidationsstufe +II. Der Bindungspfeil bedeutet keine Reduktion zu elementarem Kupfer.</p>
      <p><b>Zum Vergleich am Kettenanfang</b> · Bei R–NH₃⁺ hat N vier Bindungen und kein freies Paar. Nach R–NH₃⁺ + OH⁻ ⇌ R–NH₂ + H₂O besitzt das Amin-N ein verfügbares Paar. Im <a href="#A12/modell">Bindungsmodell</a> kannst du beide Stellen vergleichen.</p>`)+
    block('Modellgrenzen','Was bleibt außerhalb des Ausschnitts offen?',`
      <p>Ein Ligand kann an mehreren Stellen binden. Auch O-Atome kommen als Donoren infrage. Welche Stellen erreichbar sind, hängt unter anderem von Sequenz, Faltung und pH ab. Ein gezeichneter Winkel liefert keinen Messwert für die Raumstruktur.</p>
      <p><a href="#A12/ueben/A12-01">Erkläre zuerst einen Kontakt.</a> Wenn dir das gelingt, kannst du <a href="#A13">die Nachweise vergleichen</a> oder <a href="#A12/vertiefung/A12-07">eine Skizze kritisch prüfen</a>. Für Kontaktzahl und Ladung findest du ein <a href="#A12/beispiele">zusätzliches Rechenbeispiel</a>.</p>`),
    beispiel('Vom Farbbefund zum Bindungspfeil',`
      <p><b>Auftrag.</b> Der Blindansatz bleibt blau, die Albuminprobe wird violett. Erkläre den Befund mit der gegebenen Stelle …–C(=O)–N⁻–CH₂–… .</p>
      <p><b>1 · Stelle finden.</b> Das N ist hier deprotoniert. In dieser Grenzform hat es zwei Einfachbindungen und zwei freie Elektronenpaare. Für die gezeigte Bindung genügt eines davon.</p>
      <p><b>2 · Pfeil begründen.</b> Beide Elektronen des gemeinsamen Bindungspaars stammen vom N. Deshalb zeichne ich N → Cu(II). Die ganze Kette ist der Ligand.</p>
      <p><b>3 · Zur Farbe zurückkehren.</b> Die Bindung von Peptidgruppen verändert die Umgebung von Cu(II) und damit die Lichtabsorption. Das erklärt den Unterschied zum Blindansatz. Die genaue Struktur des Komplexes bleibt offen.</p>`)+
    begleitet('Welches Paar steht nach der Protonenabgabe bereit?','Am Kettenende wird aus R–NH₃⁺ mit OH⁻ die Form R–NH₂. Für diese Form siehst du N → Cu(II). Erkläre, wohin das Proton gelangt und wofür das Elektronenpaar verwendet wird.','Verfolge zuerst nur das H-Atom der gelösten N–H-Bindung. Bei welchem Atom bleiben die beiden Elektronen?','OH⁻ nimmt H⁺ auf und wird zu H₂O. Das bisherige Bindungspaar bleibt am N zurück. Es steht am Amin-N als freies Paar für die koordinative Bindung zur Verfügung. Am gemeinsamen Paar sind anschließend N und Cu beteiligt. Kupfer bleibt in der Oxidationsstufe +II.')+
    block('Freiwillige Vertiefung','Ein Ligand mit zwei Kontaktstellen',`
      <p>In einem Gedankenmodell binden eine Peptidkette L an zwei Stellen und zwei Wassermoleküle an je einer Stelle an dasselbe Kupferzentrum.</p>
      <p><b>Teilchen.</b> Die Kette bleibt ein Ligand. Mit den Wassermolekülen sind es 1 + 2 = 3 Liganden.</p>
      <p><b>Kontakte.</b> Zähle nun die Bindungen zum Kupferzentrum. Du erhältst 2 + 1 + 1 = 4 Kontakte. Die Winkel sind unbekannt.</p>
      <details><summary>Zusatzangaben für die Ladungsbilanz</summary><p>Die Liste ist vollständig. Gegeben sind Cu²⁺, L⁻ und zwei neutrale H₂O. Bestimme die Ladungszahl z der Einheit. Berücksichtige jedes Teilchen genau einmal.</p>
      <details class="loesungsweg"><summary>Rechnung vergleichen</summary><p>z = (+2) + (−1) + 2 · 0 = +1. Die Kette trägt trotz zweier Kontakte nur einmal −1 bei. Ein einfach negatives Gegenion außerhalb der Einheit würde die Ladung ausgleichen.</p></details></details>
      <p><a href="#A12/ueben/A12-03">Mit einer anderen Zusammensetzung üben</a></p>`,'sample'),
    'Bindungsmodell','Wann kann N ein Elektronenpaar bereitstellen?',
    'Starte am neutralen Aminoende. Zeichne das freie Paar und sage voraus, ob ein Kontakt möglich ist. Prüfe deine Begründung. Vergleiche dann Bindungspfeil und Strich. Wechsle zur Peptidgruppe und vergleiche die Formen mit und ohne Proton am N. R und R′ stehen für Kettenreste. Die Formen sind keinem festen pH-Wert zugeordnet.',
    `<p>Am Ende hat R–NH₃⁺ kein freies Paar am N. R–NH₂ hat eines. Im Inneren ist bei R–C(=O)–NH–R′ das Paar delokalisiert. Bei R–C(=O)–N⁻–R′ kann eines der formal zwei Paare als Donorpaar wirken.</p><p>Zeichne für die am N geeigneten Fälle einen Pfeil vom N zu Cu(II). Ersetze ihn durch einen Strich und erkläre, welche Information entfällt. Der Strich kennzeichnet die Bindung, der Pfeil zusätzlich die Herkunft beider Elektronen. Für die anderen Formen wird hier keine N-Bindung angesetzt. Aussagen über andere Stellen bleiben offen.</p>`,4);
  const A13=kapitel('A13',
    block('Eine Probe, zwei Fragen','Glycin und Albumin sehen gleich aus. Was trennt sie?',`
      <p>Nach dem Erwärmen mit Ninhydrin sind Glycin- und Albuminlösung blauviolett. Die Wasserprobe bleibt fast farblos. Mit frischen Portionen im Biuret-Test bleibt Glycin wie Wasser blau, Albumin wird violett. Warum unterscheiden sich die Proben erst in der zweiten Reihe?</p>
      <p>Bei der Bildung eines Peptids werden Amino- und Carboxygruppen verknüpft. Verfolge in <a href="#A09/modell">A09</a> die Enden. Bei einer offenen Kette kann eine freie Aminofunktion am Anfang bleiben. Hinzu kommen beispielsweise freie Aminogruppen von Lysinresten. „Frei“ bedeutet hier, dass die Gruppe nicht als Amid gebunden ist. Sie kann je nach pH protoniert vorliegen.</p>
      <p><b>Ninhydrin.</b> Beim Erwärmen entsteht mit Glycin ein blauvioletter Farbstoff. Auch Aminoenden und zugängliche primäre Aminogruppen von Lysinresten können reagieren. Deshalb beweist die Farbe allein keine freie Aminosäure.</p>
      <p><b>Strukturvergleich.</b> H₂N–CH₂–COOH und H₂N–CH₂–C(=O)–NH–CH₂–COOH sind hier ohne Zwitterionenschreibweise dargestellt. Beide haben links eine freie Aminogruppe. Das zweite N im Dipeptid gehört zur Peptidgruppe.</p>
      <p><b>Sonderfall im Modell.</b> Freies Prolin trägt eine sekundäre Aminogruppe im Ring. Die mitgeführte Prolinreferenz ergibt hier Gelb. Vergleiche eine gelbe Probe mit dieser Referenz, bevor du den Befund einordnest.</p>`)+
    block('Das zweite Reagenz','Was bedeutet ein blauer Ansatz?',`
      <p>Bei der <b>Biuret-Reaktion</b> vergleichst du mit dem Blau des alkalischen Cu(II)-Reagenzes. Violett spricht bei den hier ausgewählten Proben für die Bildung von Cu(II)-Komplexen mit geeigneten Peptidgruppen. Im <a href="#A12/modell">Bindungsmodell</a> tragen deprotonierte Amidgruppen Elektronenpaare bei.</p>
      <p class="dn-note">Schulische Faustregel für den typischen Violettvergleich · Suche mindestens zwei passend angeordnete Peptidbindungen in derselben Kette. Ein lineares Tripeptid besitzt zwei. Zwei getrennte Dipeptide liefern diese Anordnung nicht automatisch.</p>
      <p>Das ist keine scharfe Stoffgrenze. Aminosäuren und Dipeptide können ebenfalls Kupfer binden und blaue Signale liefern. Sequenz, Konzentration und Reaktionszeit beeinflussen den Befund. Blau bedeutet hier nur, dass kein typisches Violett erkennbar ist. Ein positiver Test identifiziert weder ein bestimmtes Protein noch seine native Faltung oder <a href="#A11">Funktion</a>.</p>`)+
    block('Vor dem Schulversuch','So planst du den Vergleich',`
      <p>Arbeite ausschließlich im betreuten Unterricht mit Schutzbrille nach der freigegebenen Versuchsanweisung. Auf Grundlage der Gefährdungsbeurteilung für die tatsächlichen Stoffe und Konzentrationen legt die Lehrkraft Reagenzien, Mengen, Wasserbadtemperatur, Zeiten, Schutzmaßnahmen und getrennte Entsorgung fest. Beachte besonders die alkalische Lösung und das heiße Wasserbad. Die Bildschirmdarstellung ersetzt keine praktische Durchführung.</p>
      <ol><li><b>Beschriften.</b> Lege für beide Tests eigene Reihen mit gleichen Probenvolumina an. Notiere vorab Eigenfarbe und Trübung. Verwende getrennte Pipetten. Plane Wiederholungen und eine Wasserblindprobe mit allen Reagenzien ein.</li>
      <li><b>Kontrollen festlegen.</b> Nutze bei Ninhydrin Glycin als positive und geprüfte Kochsalzlösung als negative Kontrolle. Für Biuret dienen Albumin und eine im Vorversuch blau bleibende Glycinlösung als Vergleich. Der Negativvergleich enthält einen gelösten Stoff. Die Reagenzblindprobe enthält nur Lösungsmittel und Reagenzien.</li>
      <li><b>Ninhydrin.</b> Gib Ninhydrinreagenz in die erste Reihe, mische und erwärme die offenen Gefäße nach Vorgabe im Wasserbad. Vergleiche alle nach derselben Zeit bei gleicher Temperatur mit dem hier nahezu farblosen Blindansatz.</li>
      <li><b>Biuret.</b> Mische die zweite Reihe separat mit dem bereitgestellten stabilisierten alkalischen Cu(II)-Reagenz. Lies nach der vereinbarten Zeit bei Raumtemperatur vor weißem Hintergrund ab. Eine andere Schulbuchvariante verwendet zuerst Natronlauge und dann Kupfer(II)-sulfat-Lösung. Auch bei Ninhydrin gibt es Varianten mit festem Reagenz oder einer Lösung sowie eine Anwendung auf Papier. Übertrage Mengen und Reihenfolge nicht zwischen Verfahren.</li></ol>
      <p>Protokolliere je Ansatz Probe, Volumina, Bedingungen, Zeit, Farbe vorher und nachher, Trübung und Abweichungen. Bei Eigenfarbe führe zusätzlich eine Probe ohne farbbildende Komponente bei sonst vergleichbaren Bedingungen mit. Ein Niederschlag oder starke Eigenfarbe kann den Vergleich verhindern.</p>`)+
    block('Auswertung','Drei getrennte Einträge',`
      <p><b>Beobachtung.</b> „U zeigt nach gleicher Zeit Violett, der Blindansatz bleibt blau.“ Nenne auch die beiden Kontrollfarben. Versagt eine Kontrolle, kläre die Ursache vor der Deutung.</p>
      <p><b>Schluss.</b> „Bei gültigen Kontrollen spricht das Violett in dieser Reihe für geeignete Peptidstrukturen.“ Kein sichtbares Signal kann auch an starker Verdünnung liegen.</p>
      <p><b>Teilchenmodell.</b> „Donoratome der Kette können Cu(II) koordinieren. Die veränderte Umgebung beeinflusst die Lichtabsorption.“ Bei Ninhydrin würdest du stattdessen die Bildung eines Farbstoffs erklären.</p>
      <p>Für Zahlenaufgaben steht die dimensionslose Absorbanz A für die Abschwächung von Licht bei fester Wellenlänge. Nur bei vorgegebener Additivität darfst du hier Hintergrundwerte direkt abziehen. Eine Farbe am Bildschirm liefert keinen Messwert.</p><p><b>Rechenweg mit Modellwerten.</b> Für eine Probe beträgt A mit Reagenz 0,38 und für den passenden Hintergrund 0,12. Bei additiven Beiträgen bleibt ΔA = 0,38 − 0,12 = 0,26. Beide Werte sind dimensionslos. Erst eine Vergleichsreihe zeigt, welche Konzentration dazu passen könnte.</p>`),
    beispiel('Ein violetter Test trotz Hydrolyse',`
      <p><b>Modellfall.</b> Ein lösliches Polypeptid aus Glycin und Alanin reagiert in beiden Tests. Nach vollständiger Hydrolyse und Angleichung von pH und Volumen zeigt es bei Ninhydrin weiter Blauviolett, bei Biuret nur Blau. Die Kontrollen entsprechen den Referenzen.</p>
      <p><b>1 · Farben zuordnen.</b> Blauviolett ist in der ersten Reihe ein Signal. In der zweiten entspricht Blau der Blindfarbe. Die zwei Ansätze haben verschiedene Ausgangsfarben.</p>
      <p><b>2 · Bindungen verfolgen.</b> Vorher kann ein freies Aminoende mit Ninhydrin reagieren. Nachher liegen viele freie Aminosäuren vor. Die Spaltung beseitigt die Folge von Peptidbindungen für das typische Biuret-Signal.</p>
      <p><b>3 · Schluss begrenzen.</b> Das passt zur Angabe einer vollständigen Spaltung. Ohne diese Angabe wären auch kurze Reststücke oder ein zu schwaches Signal denkbar.</p>`)+
    begleitet('Ein unerwarteter Blindwert','Unbekannte Lösung und Wasserblindprobe werden mit Ninhydrin blauviolett, die Glycinprobe ebenfalls. Ist damit eine freie Aminosäure in der unbekannten Lösung nachgewiesen? Plane die Wiederholung.','Überlege, wie eine benutzte Pipette die Blindprobe verändern könnte.','Schon der Blindansatz zeigt die Zielfarbe. Die Reihe ist nicht verwertbar. Wiederhole mit frischem Lösungsmittel, getrennten sauberen Geräten, neuer Reagenzportion sowie Positiv- und Negativkontrolle. Selbst bei korrekt reagierenden Kontrollen spräche ein Blauviolett nur für ninhydrinreaktive Gruppen.'),
    'Nachweislabor','Was verrät die Vergleichsreihe?',
    'Prüfe zuerst Blindprobe, Negativ- und Positivkontrolle. Vergleiche erst dann die Probe. Wechsle bei Glycin das Reagenz. Wiederhole mit Albumin und schalte die Panne ein. Welche Aussage musst du zurücknehmen? Alle Farben und Ausfälle sind didaktisch gesetzte Fälle, keine Messdaten. Alle Proben sind anfangs klar und farblos.',
    `<p>Vergleiche jeweils Ninhydrin nach Erwärmen mit Biuret nach Zugabe des blauen Reagenzes. Die Zeichen codieren nur den Farbeindruck.</p>
    <ul><li>○ fast farblos · ● blau · ◆ blauviolett · ▲ gelb · ★ violett</li>
    <li>Wasser und Kochsalzlösung · ○ und ●</li><li>Glycin, Gly–Gly und vollständig hydrolysiertes Gly–Gly · ◆ und ●</li>
    <li>Prolin · ▲ und ●</li><li>Albumin und lösliches denaturiertes Albumin · ◆ und ★</li></ul>
    <p>Positivproben sind Glycin (◆) und Albumin (★), Negativproben Kochsalzlösung (○) und Glycin (●). Wasser liefert die Blindfarbe. Bei der Panne bleiben alle Ansätze der betroffenen Reihe bei der Blindfarbe. Ohne positives Kontrollsignal lässt sich diese Reihe nicht auswerten.</p>
    <p>Begründe für beide Albuminproben, welche Gruppen reagieren können. Freie primäre Aminogruppen und geeignete Peptidgruppen bleiben im Modell zugänglich. Die Funktion ist aus den Farben nicht ablesbar.</p>`,5);
  return {A12,A13};
})();
