'use strict';

const peptidKapitel=(()=>{
  const daten=`<article class="sheet"><h2>Welche Gruppen zählen bei welchem pH?</h2>
  <div class="ion-data"><div><b>N-Ende · 8,00</b>–NH₃⁺ ⇌ –NH₂ + H⁺</div><div><b>C-Ende · 3,67</b>–COOH ⇌ –COO⁻ + H⁺</div>
  <div><b>Glu · 4,25</b>–CH₂–CH₂–COOH ⇌ –CH₂–CH₂–COO⁻ + H⁺</div><div><b>Lys · 10,40</b>–(CH₂)₄–NH₃⁺ ⇌ –(CH₂)₄–NH₂ + H⁺</div></div>
  <p>H⁺ steht kurz für die Protonenabgabe an Wasser. Vergleiche den pH mit jedem pKₛ einzeln. Unter dem pKₛ überwiegt links die protonierte Form, darüber rechts die deprotonierte. Bei Gleichheit sind beide Formen dieses Zentrums gleich häufig.</p>
  <p>Die pKₛ-Werte stammen aus Messungen an Alanin-Modellpentapeptiden mit gezielt blockierten Endgruppen bei 25 °C in 0,1 mol/L KCl (Thurlkill et al., <i>Protein Science</i> 2006, PMID 16597822). Wir übertragen sie näherungsweise auf unabhängige Zentren. Nachbarladungen, Sequenz und Lösungsmittel können die Werte verändern. Es sind keine Messwerte für die hier gebauten Sequenzen.</p>
  <p>Das Modell betrachtet intakte, unverzweigte Peptide mit freien Enden. Gly und Ala haben hier keine titrierbare Seitenkette. Peptidgruppen bleiben neutral. An den pH-Rändern betrachten wir nur die Protonierung, keine zeitabhängige Spaltung. Gegenionen und Puffer sind ausgeblendet.</p></article>`;
  const weg=`<article class="sheet"><h2>Wann entsteht tatsächlich ein Peptid?</h2>
  <p>Eine Peptidbindung entsteht beim Mischen freier Aminosäuren in Wasser bei Raumtemperatur nicht in nennenswertem Umfang von selbst. Häufig liegen Zwitterionen vor. Ein protoniertes Amino-N hat kein freies Elektronenpaar für den Angriff, und eine OH-Gruppe lässt sich vom Carboxyl-C nur schwer direkt als OH⁻ ablösen.</p>
  <p><b>Vergleich mit der Zelle.</b> Am Ribosom wird die als Ester an tRNA gebundene und damit aktivierte Peptidkette auf die Aminogruppe des nächsten Bausteins übertragen.</p><details><summary>Wahlaufgabe 09 · Wie läuft die Übertragung ab?</summary><p> Am Ribosom ist die wachsende Kette über eine Esterbindung an eine Träger-RNA (tRNA) gebunden. Das Amino-N des nächsten, ebenfalls an tRNA gebundenen Bausteins greift am Carbonyl-C des Esters an. Die bisherige Träger-tRNA wird frei. Bei diesem Übertragungsschritt wird kein Wasser abgespalten. Der Vergleich mit freien Bausteinen bleibt als Stoffbilanz nützlich.</p>
  </details><p><b>Spaltung.</b> Eine geeignete Peptidase beschleunigt die Hydrolyse bei passendem pH und passender Temperatur. Auch längeres Erhitzen mit wässriger Säure ermöglicht die Spaltung. Ein Katalysator senkt die Aktivierungsbarriere. Im sauren Medium werden zusätzlich Aminogruppen protoniert. Prüfe deshalb, ob die Aufgabe Ionen oder ungeladene Bilanzformeln verlangt.</p></article>`;
  const info8=`<article class="sheet revision"><div class="over">Von zwei Bausteinen zu einer Bindung</div><h2>Warum entstehen aus einem Teilchen zwei?</h2>
  <p>Nach der vollständigen Hydrolyse eines reinen Dipeptids findet man gleich viel Glycin und Alanin. Damit kennst du die Bausteine im Verhältnis 1 ∶ 1. Die Reihenfolge bleibt offen. Um die Stelle der Spaltung zu finden, lies die Formel von Glycylalanin (Gly–Ala).</p>
  <p class="pep-math">H₂N–CH₂–<mark>C(=O)–NH</mark>–CH(CH₃)–COOH</p>
  <p>Suche das N direkt neben einem Carbonyl-C. Die Bindung zwischen diesen beiden Atomen heißt <b>Peptidbindung</b>. Sie ist eine Amidbindung. Die markierte <b>Peptidgruppe</b> umfasst hier zusätzlich das O und das H. Das N links ist Teil einer freien Aminogruppe. Es ist an CH₂ gebunden.</p>
  <p><b>Leserichtung N → C.</b> Links bleibt die Aminogruppe von Gly frei, rechts die Carboxygruppe von Ala. Vertauschst du die Partner, entsteht Ala–Gly mit einer anderen Verknüpfung.</p><p class="pep-math">H₂N–CH(CH₃)–<mark>C(=O)–NH</mark>–CH₂–COOH</p><p>Die Formeln geben die Verknüpfung an. Wir verwenden Glycin und ansonsten L-Bausteine. Die räumliche Konfiguration und die bei einem bestimmten pH überwiegenden Ionen sind in den ungeladenen Bilanzformeln ausgeblendet.</p></article>
  <article class="sheet revision"><h2>Wie passt ein Wasser in die Lücke?</h2>
  <p class="pep-math">H₂N–CH₂–C(=O)–OH + H₂N–CH(CH₃)–COOH<br>→ H₂N–CH₂–C(=O)–NH–CH(CH₃)–COOH + H₂O</p>
  <ol><li><b>Kondensation.</b> Ordne dem Wasser formal OH aus der Carboxygruppe von Gly und ein H der Aminogruppe von Ala zu. Das Carbonyl-O bleibt beim ersten Baustein. Eine C–N-Bindung schließt die Lücke. Die eingebauten Bausteine heißen Reste.</li>
  <li><b>Hydrolyse.</b> Lies die Gleichung rückwärts. Trenne die C–N-Bindung der Peptidgruppe. Ergänze OH am Carbonyl-C und H am N. Ein Wasser wird verbraucht.</li>
  <li><b>Kontrolle.</b> Das Carbonyl-C hat wieder die Bindungsordnungssumme vier. Das neutrale N hat drei Bindungen und ein freies Elektronenpaar. Insgesamt stehen auf jeder Seite fünf C, zwölf H, zwei N und vier O. Die Zuordnung ist eine formale Bilanz. Einen realen Atomaustausch mit dem Lösungsmittel erfasst sie nicht.</li></ol>
  <a href="#A08/modell">Verfolge die Atome in beiden Richtungen →</a></article>${weg}
  <article class="sheet revision"><h2>Was verrät die kurze C–N-Bindung?</h2>
  <p>Ein Strukturvergleich ergibt etwa 147 pm im Amin und 132 pm in der Peptidgruppe (Klett, S. 197, B2, gerundete Vergleichswerte). Die kürzere Bindung ist schwerer zu drehen. Das freie Elektronenpaar des Amid-N kann mit dem π-System der Carbonylgruppe wechselwirken. Die beteiligten p-Orbitale überlappen besonders gut bei paralleler Ausrichtung.</p>
  <p class="pep-math">–C(=O)–NH– ↔ –C(–O⁻)=N⁺H–</p>
  <details><summary>Wahlaufgabe 06 · Elektronenpaare und Oktett prüfen</summary><p>In der linken Grenzformel besitzt O zwei freie Paare und N eines. Zeichne das N-Paar als zusätzliche Bindung zum C und gleichzeitig das π-Paar der C=O-Bindung als drittes freies Paar am O. So bleibt das Oktett am C erhalten. Rechts hat N vier Bindungen und die Formalladung +1. O hat eine Bindung und die Formalladung −1. Zusammen bleibt die Gruppe neutral.</p></details>
  <p>Beide Grenzformeln beschreiben dieselbe delokalisierte Elektronenverteilung. Die ungeladene Formel trägt stärker bei, da sie ohne Ladungstrennung auskommt. Der Mesomeriepfeil ↔ bedeutet kein chemisches Gleichgewicht ⇌.</p>
  <p>Die C–N-Bindung hat partiellen Doppelbindungscharakter. Eine Verdrehung verringert die Überlappung und kostet Energie. Carbonyl-C, O, Amid-N, dessen H und die beiden benachbarten α-C-Atome liegen hier annähernd in einer Ebene. Um die angrenzenden Einfachbindungen ist mehr Bewegung möglich. Deshalb dürfen aufeinanderfolgende Ebenen verschieden orientiert sein.</p></article>`;
  const ex8=`<article class="sample"><div class="over">Durchgearbeitetes Beispiel</div><h2>Was entsteht bei einem einzigen Schnitt?</h2>
  <p>0,75 mmol Ala–Gly–Ala werden ausschließlich hinter dem ersten Ala-Rest gespalten. Gesucht sind die Fragmente und der Wasserverbrauch.</p>
  <ol><li>Von zwei Peptidbindungen wird nur eine gespalten. Das ist eine Teilhydrolyse. Markiere die erste Amidbindung in H₂N–CH(CH₃)–C(=O) <b>│</b> NH–CH₂–C(=O)–NH–CH(CH₃)–COOH.</li>
  <li>Das erste Fragment erhält OH und wird zu H₂N–CH(CH₃)–COOH. Das zweite erhält H und wird zu H₂N–CH₂–C(=O)–NH–CH(CH₃)–COOH. Damit entstehen Ala und Gly–Ala im Verhältnis 1 zu 1.</li>
  <li>Pro Kette wird eine Bindung gespalten. 1 · 0,75 mmol = 0,75 mmol Wasser werden verbraucht. Es entstehen je 0,75 mmol beider Produkte. Kontrolle der Restemenge · 3 · 0,75 mmol = 1 · 0,75 mmol + 2 · 0,75 mmol = 2,25 mmol. Ein Amid bleibt pro Dipeptid erhalten.</li></ol></article>
  <article class="sample"><div class="over">Angeleitetes Beispiel</div><h2>Was ändert ein Schnitt an anderer Stelle?</h2><p>Spalte dieselbe Probe stattdessen nur hinter Gly. Zeichne die Produkte. Wie viel Wasser benötigt die anschließende vollständige Hydrolyse zusätzlich?</p>
  <details><summary>Hinweis</summary><p>Setze den Schnitt in Ala–Gly–Ala diesmal hinter den zweiten Rest. Welches Carbonyl-C erhält OH?</p></details>
  <details class="loesungsweg"><summary>Musterlösung</summary><p>OH ergänzt den Gly-Rest, H das N des letzten Ala-Rests. Es entstehen H₂N–CH(CH₃)–C(=O)–NH–CH₂–COOH und H₂N–CH(CH₃)–COOH, also Ala–Gly und Ala. Die 0,75 mmol Ala–Gly enthalten noch je eine Bindung. Zusätzlich werden 0,75 mmol H₂O verbraucht, insgesamt 1,50 mmol. Die Endprodukte sind 1,50 mmol Ala und 0,75 mmol Gly.</p></details></article>`;
  const info9=`<article class="sheet revision"><div class="over">Sequenz und Eigenschaften</div><h2>Gleiches Hydrolysat, gleicher Stoff?</h2>
  <p>Aus zwei Proben erhältst du nach vollständiger Hydrolyse jeweils gleich viel Gly und Ala. Vergleiche die ursprünglichen Ketten.</p>
  <p class="pep-math">Gly–Ala · H₂N–CH₂–C(=O)–NH–CH(CH₃)–COOH<br>Ala–Gly · H₂N–CH(CH₃)–C(=O)–NH–CH₂–COOH</p>
  <p>Beginne am freien Aminoende (N-Terminus) und folge dem Rückgrat bis zum freien Carboxyende (C-Terminus). Orientiere dich auch bei gedrehter Zeichnung an den Gruppen. „Frei“ bedeutet hier, dass die Gruppe keine Peptidbindung bildet. Sie kann geladen sein.</p>
  <p>In Gly–Ala trägt der erste Rest H als Seitenkette, in Ala–Gly trägt er CH₃. Die Summenformel C₅H₁₀N₂O₃ ist gleich, doch die Bindungspartner unterscheiden sich. Solche Sequenzisomere sind Konstitutionsisomere. Ein vollständiger Abbau löscht die Reihenfolge. Eine Teilhydrolyse kann zusammenhängende Abschnitte erhalten.</p><a href="#A09/modell">Kehre die Folge im Baukasten um →</a></article>
  <article class="sheet revision"><h2>Welche Bindungen zählen?</h2><p>Baue aus freien Aminosäuren eine einzige offene, unverzweigte Kette ohne weitere Verknüpfungen. Der erste Rest braucht noch keine Bindung. Jeder weitere fügt eine hinzu. Für n Reste entstehen n−1 Peptidbindungen und formal n−1 Wassermoleküle. Bei vollständiger Hydrolyse werden ebenso viele benötigt.</p>
  <p>Bei einem Kopf-Schwanz-Ring kommt eine Bindung hinzu. Bei zwei getrennten offenen Ketten mit insgesamt n Resten entstehen nur n−2 Bindungen. Zähle im Zweifel die tatsächlich verknüpften Paare. Eine Umkehrung ergibt nur bei veränderter Folge ein neues Peptid. Gly–Ala–Gly bleibt gleich.</p></article>
  <article class="sheet revision"><h2>Vom Rückgrat zur Wasserhülle</h2><p>Trenne drei Arten von Gruppen. Die beiden freien Enden können Protonen abgeben oder aufnehmen. Im Rückgrat sind die Amid-N-Atome durch Mesomerie viel weniger basisch als Amino-N-Atome. Seitenketten können weitere Zentren beisteuern, etwa Glu und Lys. Eine zusätzliche Aminogruppe von Lys ist kein zweiter N-Terminus.</p>
  <p>Carbonyl-O kann Wasserstoffbrücken von Wasser aufnehmen, die N–H-Gruppe kann sie spenden. Geladene Gruppen ermöglichen zusätzlich Ion-Dipol-Wechselwirkungen. Auch eine insgesamt neutrale Struktur kann deshalb stark hydratisiert sein. Aus der Zahl der Ladungen allein folgt keine Löslichkeit. Dazu tragen auch Wechselwirkungen der Teilchen untereinander bei.</p></article>${daten}
  <article class="sheet revision"><h2>Welche Ladung zeichne ich?</h2>
  <p>Markiere zuerst N- und C-Ende und dann die Seitenketten mit Säure- oder Basengruppen. Streiche die Amidgruppen aus deiner Ladungsbilanz. Nutze wie in <a href="#A05">A05</a> für jede freie Gruppe den Vergleich von pH und pKₛ. Die Werte für ein Peptid stehen hier in der Übersicht.</p>
  <p><b>Grenzfall.</b> Bei pH 8,00 ist das N-Ende im Modell gleich häufig –NH₃⁺ oder –NH₂. Zeichne beide Möglichkeiten mit dem vorherrschenden –COO⁻ am C-Ende. Bei Gly–Ala erhältst du so z = 0 oder z = −1. Ein einzelnes Teilchen hat eine ganzzahlige Ladungszahl. Eine Probe kann mehrere Teilchenarten enthalten.</p>
  <a href="#A09/beispiele">Vergleiche zuerst die Endgruppen, dann die Seitenketten →</a></article>`;
  const ex9=`<article class="sample"><div class="over">Durchgearbeitetes Beispiel</div><h2>Wie bindet Gly–Ala Wasser, obwohl sich die Ladungen ausgleichen?</h2>
  <p>Gly–Ala in Wasser bei pH 6,00. Modellwerte für das N-Ende 8,00 und das C-Ende 3,67.</p><ol>
  <li>Gly trägt das freie N-Ende, Ala das freie C-Ende. H und CH₃ sind die Seitenketten. Das N neben dem Carbonyl-C im Inneren gehört zur Amidgruppe.</li>
  <li>6,00 liegt unter 8,00. Daher überwiegt –NH₃⁺. 6,00 liegt über 3,67. Daher überwiegt –COO⁻. Für die häufigste Form gilt z = (+1) + (−1) = 0.</li></ol>
  <p class="pep-math">H₃N⁺–CH₂–C(=O)–NH–CH(CH₃)–COO⁻</p>
  <p>Die beiden Ladungen sitzen an verschiedenen Orten. Wasser richtet seine O-Seite zum positiven Ende und seine H-Seite zum negativen Ende aus. Diese Ion-Dipol-Wechselwirkungen stabilisieren die Wasserhülle.</p></article>
  <article class="sample"><div class="over">Angeleitetes Beispiel</div><h2>Was ändert sich, wenn Lys hinzukommt?</h2><p>Verlängere Gly–Ala am C-Ende um Lys. Bestimme das neue C-Ende, die Zahl der Peptidbindungen und z der vorherrschenden Form bei pH 6,00. Die Lys-Seitenkette hat den Modellwert pKₛ = 10,40.</p>
  <details><summary>Hinweis</summary><p>Markiere in Lys zuerst die Aminogruppe am α-C-Atom. Welche der beiden Aminogruppen bleibt nach der Verknüpfung frei?</p></details>
  <details class="loesungsweg"><summary>Musterlösung</summary><p>Das bisherige C-Ende von Ala bildet mit der Aminogruppe am α-C-Atom von Lys die zweite Peptidbindung. Ein weiteres H₂O entsteht formal. Das C-Ende liegt jetzt an Lys.</p>
  <p class="pep-math">H₃N⁺–CH₂–C(=O)–NH–CH(CH₃)–C(=O)–NH–CH[(CH₂)₄–NH₃⁺]–COO⁻</p>
  <p>Die Endgruppen liefern wie zuvor +1 und −1. Weil 6,00 kleiner als 10,40 ist, liegt die freie Aminogruppe der Lys-Seite überwiegend protoniert vor. Also z = +1 − 1 + 1 = +1.</p></details>
  <a href="#A09/ueben">Jetzt an einer gedrehten Struktur selbst prüfen →</a></article>`;
  const mechanismus=`<details class="sheet peptid-zusatz"><summary><strong>Freiwillige Vertiefung · Mechanismus der Peptidbildung</strong></summary>
    <peptid-mechanismus></peptid-mechanismus></details>`;
  function chapter(id,info,examples,model,tasks,n){
    const material=`<article class="sheet"><h2>Arbeitsgrundlage</h2><p>Verwende freie Enden und lineare, unverzweigte α-Peptide, sofern die Aufgabe nichts anderes angibt. Formeln ohne Ladungen dienen der Stoffbilanz. Rechne mit den angegebenen Modelldaten. Gib nur den gerundeten Zahlenwert ohne Einheit ein. Begründe deine weiteren Entscheidungen in den Notizen.</p><a href="#${id}/modell">Zum Modell →</a></article>`+(id==='A09'?daten:'');
    return [{id:'information',titel:'Information & Wiederholung',text:info},{id:'beispiele',titel:'Beispiele',text:examples},
      {id:'modell',titel:id==='A08'?'Peptidbindung':'Peptidbaukasten',text:model},
      {id:'ueben',titel:'Üben',aufgaben:tasks.slice(0,n),
        // Nur die Darstellung ordnen. Der Lernstand und die Gruppenfolge verwenden weiter aufgaben.
        anzeigefolge:id==='A08'?[0,2,4,1,3,5].map(i=>tasks[i]):undefined,
        text:material+(id==='A08'?`<article class="sheet"><h2>Erst zeichnen, dann wählen</h2><p>Markiere die Peptidbindung. Zeichne dann <a href="#A08/ueben/A08-03">beide Hydrolyseprodukte</a> und prüfe <a href="#A08/ueben/A08-05">die Wasserbilanz</a>.</p><p>Danach kannst du unabhängig wählen. Verfolge <a href="#A08/ueben/A08-02">ein Atom</a> oder ermittle <a href="#A08/ueben/A08-04">die Produktmengen</a>. Für die Mesomerie gibt es die <a href="#A08/ueben/A08-06">Oktettprüfung</a>, für die Synthese den <a href="#A08/vertiefung/A08-09">Estervergleich</a>.</p></article>`:'')},
      {id:'vertiefung',titel:'Vertiefung',text:`<fruehere-antworten gruppe="${id}/vertiefung"></fruehere-antworten>`+material+(id==='A08'?mechanismus:''),aufgaben:tasks.slice(n)}];
  }
  return {
    A08:chapter('A08',info8,ex8,`<peptid-animation></peptid-animation>
    ${mechanismus}
    <article class="sheet"><details><summary>Mesomerie und schrittweise Strukturformeln</summary>
    <p>Vergleiche die beiden Grenzformeln der Peptidgruppe. Mit „Bildung“ und „Hydrolyse“ kannst du die Reaktionsbilanz noch einmal in Einzelbildern untersuchen.</p>
    <peptid-labor mesomerie></peptid-labor></details>
    <p><a href="#A08/ueben/A08-03">Zur Zeichnung der Hydrolyseprodukte →</a></p></article>${weg}`,peptidAufgaben.slice(0,9),6),
    A09:chapter('A09',info9,ex9,`<article class="sheet"><div class="over">Peptidbaukasten</div><h2>Was ändert sich beim Vertauschen der Reste?</h2><p>Vergleiche Gly–Ala mit Ala–Gly. Ersetze Ala durch Lys. Sage z bei pH 6,00 voraus. Wähle anschließend pH 8,00 und wechsle zwischen den beiden Formen des N-Endes. Welche Gruppe ändert sich?</p><peptid-labor bau></peptid-labor></article>${daten}`,peptidAufgaben.slice(9),6)
  };
})();
