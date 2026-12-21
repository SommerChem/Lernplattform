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
      {id:'ueben',titel:'Üben',text:guide,aufgaben:tasks.slice(0,grenze)},
      {id:'vertiefung',titel:'Vertiefung',text:(key==='A12'?'<fruehere-antworten gruppe="A12/vertiefung"></fruehere-antworten>':'')+guide,aufgaben:tasks.slice(grenze)}
    ];
  };
  const A12=kapitel('A12',
    block('Biuret-Reaktion','Warum bleibt nur die Wasserprobe blau?',`
      <p>Vergleiche zwei farblose Lösungen. Zu Wasser und zu einer Proteinlösung kommt jeweils dasselbe blaue, alkalische Biuret-Reagenz. Der Wasseransatz bleibt blau, der Proteinansatz erscheint violett. Welche Rolle spielen die Peptidgruppen?</p>
      <p>In der Lösung ist Kupfer(II) schon vor dem Test von Bindungspartnern umgeben. Im hier gewählten Reagenz hilft Tartrat, Cu(II) in alkalischer Lösung zu halten. Kommen passende Peptidketten hinzu, können Gruppen der Kette an Kupferzentren binden und bisherige Partner verdrängen. Das Gemisch absorbiert andere Anteile des sichtbaren Lichts. Das durchgelassene Licht erscheint nun violett.</p>
      <p class="dn-note">Die Farbe ist eine Beobachtung. Der Austausch von Bindungspartnern ist eine Deutung. Für eine Zuordnung zu einem ganz bestimmten Teilchen reicht der Farbeindruck allein nicht.</p>`)+
    block('Teilchen und Symbole','Woher kommt das Bindungspaar?',`
      <p>Ein <b>Komplex</b> umfasst ein Zentralteilchen und die daran gebundenen Liganden. Hier ist das Metallzentrum Cu(II). Als <b>Ligand</b> kann ein Molekül oder Ion wirken, etwa eine Peptidkette mit geeigneten Bindungsstellen. Das unmittelbar beteiligte Atom im Liganden heißt <b>Donoratom</b>. Ein Ligand kann mit mehreren Donoratomen an dasselbe Zentrum binden.</p>
      <p class="dn-note"><b>N: &nbsp; + &nbsp; Cu(II) &nbsp; → &nbsp; N→Cu(II)</b><br>Symbolischer Ausschnitt. Der Doppelpunkt steht für ein ausgewähltes freies Elektronenpaar. Ladungen und übrige Bindungen sind hier ausgeblendet.</p>
      <p>Bei der Bildung einer <b>koordinativen Bindung</b> stellt das Donoratom beide Elektronen des gemeinsamen Bindungspaars bereit. Das Metallion nimmt das Paar als Bindungspartner an. Am kurzen Pfeil N→Cu liest du die Herkunft des Paars ab. Ein Strich N–Cu markiert denselben Kontakt, ohne diese Herkunft zu zeigen. Ein langer Reaktionspfeil zwischen zwei Zuständen hat eine andere Aufgabe.</p>
      <p>Das Metall wird dabei im Modell nicht reduziert. Die römische Zahl II bezeichnet die Oxidationsstufe. Cu²⁺ steht für das Ion bei der formalen Zerlegung. Die Gesamtladung eines Komplexes ergibt sich aus der Summe aller Ionen- und Ligandenladungen in der jeweils gebundenen Protonierungsform. Mehrere Kontakte eines Liganden vervielfachen seine Ladung nicht.</p>`)+
    block('Von A08 und A09 zur Koordination','Welches Stickstoffatom kann binden?',`
      <p><b>Am Kettenanfang</b> besitzt ein protoniertes –NH₃⁺ vier Bindungen am N. Das freie Paar der Aminogruppe ist in der Bindung zum Proton aufgegangen. Eine Base kann ein Proton aufnehmen. In der Form –NH₂ steht am N wieder ein freies Paar zur Verfügung.</p>
      <p class="dn-note">R–NH₃⁺ + OH⁻ ⇌ R–NH₂ + H₂O</p>
      <p><b>Im Rückgrat</b> ist die Situation anders. In der neutralen <a href="#A08/modell">Peptidgruppe</a> ist ein Elektronenpaar des N über das Amidsystem delokalisiert. Das erklärt den partiellen Doppelbindungscharakter. Ein neutrales Amid-N ist ein viel schlechterer Donor als ein Amin-N.</p>
      <p>Eine Koordination in der Nachbarschaft kann die Abgabe eines Protons am Amid-N begünstigen. Das Cu(II)-Zentrum stabilisiert durch Bindung die deprotonierte Form. Im alkalischen Milieu kann eine Base das Proton aufnehmen. Die folgende formale Bilanz zeigt nur die Änderung an einer Stelle.</p>
      <p class="dn-note">…–C(=O)–NH–… + OH⁻ ⇌ …–C(=O)–N⁻–… + H₂O</p>
      <p>Die negative Ladung ist hier in einer Grenzform am N eingetragen. Das deprotonierte Amid-N kann nun ein Paar zur Koordination beitragen. Auch bei dieser Änderung bleibt die Kette intakt. Das ist keine Hydrolyse. Die Darstellung legt weder die zeitliche Reihenfolge der Bindungsbildung und Protonenabgabe noch das Ausmaß der Deprotonierung fest.</p>`)+
    block('Grenzen des Modells','Was fehlt am Bildrand?',`
      <p>Vergleiche im <a href="#A12/modell">Bindungsmodell</a> das Ende mit einer inneren Gruppe. Ein Kontakt zeigt nur einen Ausschnitt. Weitere Donoren, auch O-Atome, sind möglich. Sequenz, pH, Verhältnis von Kupfer zu Peptid und Zugänglichkeit beeinflussen das Gemisch. Selbst bei Ovalbumin ließ sich der Befund nicht auf eine einzige Chelatstruktur zurückführen.</p>
      <p>Wie bei den <a href="#A10/modell">Proteinstrukturen</a> bräuchtest du für räumliche Aussagen geeignete Strukturdaten. Ohne sie liefert die Richtung eines Pfeils auf dem Papier keinen Bindungswinkel. Auch Zahl der Liganden und Gesamtladung bleiben ohne vollständige Zusammensetzung offen.</p>`),
    beispiel('Ein Ligand mit zwei Kontaktstellen',`
      <p><b>Auftrag.</b> Eine fiktive Einheit enthält genau ein Cu²⁺, einen Peptidliganden L⁻ mit zwei N-Kontakten zum selben Zentrum und zwei neutrale einzähnige Liganden. Ermittle Ligandenzahl, Kontakte und Ladung. Kann das auch aus nur einem gezeichneten N→Cu folgen?</p>
      <p><b>1 · Teilchen zählen.</b> L ist zweizähnig und bleibt trotz seiner zwei Kontakte ein Teilchen. Mit den beiden neutralen Liganden sind es drei Liganden.</p>
      <p><b>2 · Bindungen zählen.</b> Zwei Kontakte von L und je einer der beiden anderen ergeben 2 + 1 + 1 = 4 Kontakte zum Zentrum.</p>
      <p><b>3 · Ladung prüfen.</b> Die Liste ist vollständig. Daher gilt z = +2 − 1 + 2 · 0 = +1. Ein einfach negatives Gegenion außerhalb der Einheit würde die Ladung ausgleichen. Ein einzelner Pfeil verrät diese Bilanz nicht. Die Zahlen sind Rechenvorgaben für ein Gedankenmodell.</p>`)+
    begleitet('Ein Proton wechselt den Partner','Ein bereits über eine andere Stelle gebundener Ligand trägt eine innere –C(=O)–NH–Gruppe. Die gesamte Einheit hat zunächst z = +1. Das N gibt genau ein Proton an OH⁻ ab und bindet zusätzlich an Cu(II). Wie ändern sich Gesamtladung und Kontaktzahl? Was gilt für die Oxidationsstufe?','Bilanziere zuerst das Proton außerhalb der Einheit. Was passiert mit dem Bindungspaar der N–H-Bindung?','Die Einheit verliert H⁺, das Elektronenpaar bleibt zurück. Daher sinkt z von +1 auf 0. Mit OH⁻ entsteht H₂O, die Gesamtladung beider Seiten ist 0. Der neue Kontakt erhöht die Kontaktzahl um eins. Es kommt kein weiterer Ligand hinzu. Kupfer bleibt in Stufe +II.'),
    'Bindungsmodell','Wann kann N ein Elektronenpaar bereitstellen?',
    'Beginne beim protonierten Aminoende. Sage vor jedem Wechsel voraus, ob du einen Pfeil zum Cu-Zentrum zeichnen kannst. Prüfe die Vorhersage zuerst mit den Elektronenpaaren und dann mit dem Bindungspfeil. Vergleiche die Punkte mit der Darstellung am Metall. Die beiden Formen jeder Stelle sind Grenzfälle ohne fest zugewiesenen pH-Wert. In der Zeichnung steht R für einen Kettenrest, R′ für einen weiteren.',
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
