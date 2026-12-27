'use strict';

const denaturierung = (() => {
  const info = `
  <article class="sheet revision">
    <div class="over">Vom Befund zur Struktur</div>
    <h2>Die Lösung bleibt klar. Arbeitet das Enzym noch?</h2>
    <p>Probe P und Kontrolle K stammen aus derselben Enzymlösung und hatten anfangs die gleiche Aktivität. P wurde kurz angesäuert und wieder auf pH 7 eingestellt. K blieb bei pH 7. Beide Lösungen sind klar. Unter gleichen Messbedingungen setzt P jetzt pro Minute nur ein Drittel der Substratmenge von K um.</p>
    <p>Erkläre den Unterschied. Was lässt sich aus dieser Messung über den Zustand des Enzyms schließen?</p>
    <p>Erinnere dich an <a href="#A10/modell">A10</a>. Die Faltung bringt auch weit voneinander entfernte Abschnitte einer Kette zusammen. In einem Enzym bilden solche Abschnitte häufig das <b>aktive Zentrum</b>. Dort muss ein Substrat passend gebunden und für die Reaktion ausgerichtet werden. Auch die Ladungen der beteiligten Gruppen müssen stimmen. Schon eine lokale Änderung kann den Umsatz senken.</p>
    <p>Ein Transportprotein wiederum muss seinen Partner aufnehmen und wieder abgeben können. So beeinflusst beim Hämoglobin die Anordnung der Untereinheiten, wie leicht Sauerstoff gebunden wird. Eine geordnete Bewegung zwischen funktionsfähigen Formen gehört hier zur Funktion.</p>
    <p class="dn-note"><b>Denaturierung</b> bedeutet, dass ein Protein seine native, funktionsgerechte räumliche Struktur teilweise oder weitgehend verliert. Dabei können sich die Tertiärstruktur, die Sekundärstruktur und bei mehreren Untereinheiten die Quartärstruktur ändern. Die Abfolge der Reste bleibt bei reiner Denaturierung erhalten.</p>
  </article>
  <article class="sheet revision">
    <div class="over">Wechselwirkungen und Bindungen</div>
    <h2>Was kann die Faltung verschieben?</h2>
    <p><b>pH-Wert.</b> Im Sauren kann eine Seitenkette ein Proton aufnehmen. Die Gleichung zeigt das für ein Carboxylat im Modell aus <a href="#A05">A05</a>.</p>
    <p class="dn-note">R–COO⁻ + H₃O⁺ ⇌ R–COOH + H₂O</p>
    <p>Damit fällt die ionische Anziehung zwischen –COO⁻ und –NH₃⁺ weg. Andere Wechselwirkungen wie Wasserstoffbrücken bleiben möglich. In basischer Umgebung kann umgekehrt eine Ammoniumgruppe ein Proton abgeben. Die lokale Umgebung entscheidet mit, bei welchem pH das geschieht. Ändert sich nur der Ladungszustand im aktiven Zentrum, kann die Aktivität auch ohne Denaturierung sinken.</p>
    <p><b>Wärme.</b> Kettenabschnitte bewegen sich stärker. Ein geordnetes Muster aus Wasserstoffbrücken kann sich lösen, andere Wasserstoffbrücken können etwa mit Wasser entstehen. Wird ein unpolarer Bereich zugänglich, kann er sich mit unpolaren Bereichen anderer Moleküle zusammenlagern. Temperatur, Dauer, Konzentration und Proteinart spielen zusammen.</p>
    <p><b>Umgebung.</b> Ethanol verändert das Lösungsmittel und damit die Konkurrenz um Wasserstoffbrücken und die Solvatation unpolarer Gruppen. Bei hoher Konzentration bestimmter Salze kann die Löslichkeit sinken, selbst wenn die Faltung weitgehend erhalten bleibt.</p>
    <p><b>Kovalente Bindungen.</b> Eine Disulfidbrücke verknüpft zwei Cys-Seitenketten. Eine Reduktion kann daraus zwei Thiolgruppen bilden. Erwärmen allein belegt diesen Redoxvorgang nicht. Auch eine geöffnete S–S-Brücke lässt die Peptidkette durchgehend. Bei einer <a href="#A08/modell">Hydrolyse</a> einer Peptidbindung entstehen dagegen ein neues Amino- und ein neues Carboxyende. Damit ist die durchgehende Primärstruktur verändert.</p>
  </article>
  <article class="sheet revision">
    <div class="over">Teilchen und sichtbare Folgen</div>
    <h2>Was verraten Flocken?</h2>
    <p>Beim Erhitzen wird durchsichtiges Eiklar weiß und fest. Auf Teilchenebene können sich veränderte Proteinmoleküle zu größeren Verbänden zusammenschließen. Diese <b>Aggregation</b> kann schon einsetzen, während die Probe noch klar erscheint. Größere Verbände streuen Licht. Ein zusammenhängendes Netz kann Wasser einschließen und ein Gel bilden.</p>
    <p>Trennt sich schwer lösliches Material als feste Phase von der Lösung, spricht man von <b>Ausfällung</b>. Sichtbare Flocken oder ein Bodensatz sprechen dafür. Eine bloße Trübung kann auch von fein verteilten Tröpfchen stammen. Durch Aussalzen gefälltes Protein kann sich nach Entfernen des Salzes wieder lösen und aktiv sein. Die Auflösung eines Niederschlags allein zeigt noch keine Rückfaltung.</p>
    <h3>Wann kehrt die Funktion zurück?</h3>
    <p>Sind die ursprünglichen Bedingungen wiederhergestellt, kann sich eine intakte Kette erneut nativ falten (<b>Renaturierung</b>). Das erfordert Zeit und geeignete Wechselwirkungen. Falsche Querverknüpfungen, chemische Veränderungen oder stabile Aggregate können den Rückweg blockieren. Bleibt die Aktivität nach 30 Minuten niedrig, gilt der Befund zunächst nur für dieses Zeitfenster. Steigt sie wieder, können auch eine Hemmung oder eine ungünstige Protonierung abgeklungen sein.</p>
  </article>
  <article class="sheet revision">
    <div class="over">Schulversuch · Vergleich und Kontrolle</div>
    <h2>Wie trennst du Beobachtung und Erklärung?</h2>
    <ol>
      <li><b>Lege eine Frage fest.</b> Zum Beispiel „Ändert eine höhere Vorbehandlungstemperatur die Klarheit einer Eiklarlösung nach dem Abkühlen?“ Notiere deine Vorhersage vor der Beobachtung.</li>
      <li><b>Plane den Vergleich.</b> Nutze im Unterricht die vorgegebene Versuchsanleitung. Vergleiche gleich große Portionen derselben Lösung mit einer unbehandelten Zeitkontrolle. Halte Dauer, pH, Konzentration, Gefäß und Beleuchtung gleich. Prüfe zusätzlich eine gleich behandelte Probe ohne Protein auf Eigenveränderungen.</li>
      <li><b>Protokolliere jede Wiederholung.</b> Erfasse Probe, Temperatur in °C, Dauer in min, pH, Zeitpunkt nach Rückkehr und den Blick auf eine schwarze Linie durch dieselbe Schichtdicke. Nutze feste Klassen wie „scharf“, „verschwommen“ und „verdeckt“. Notiere Flocken oder Bodensatz getrennt. Vergleiche mehrere unabhängige Ansätze und benenne Streuung.</li>
      <li><b>Werte aus.</b> „Die Linie ist nur bei der erwärmten Probe verdeckt“ ist eine Beobachtung. „Die Vorbehandlung verringert die Lichtdurchlässigkeit“ ist der Schluss aus dem kontrollierten Vergleich. „Freigelegte unpolare Bereiche begünstigen Aggregate“ ist eine mögliche Erklärung. Prüfe auch Blasen und Verunreinigungen.</li>
    </ol>
    <details class="loesungsweg"><summary>Zur Eingangsfrage · P und K</summary><p>Die Aktivität von P beträgt jetzt ein Drittel der Aktivität von K. Beim Ansäuern können sich Ladungen und damit Wechselwirkungen im Protein ändern. Bleibt das aktive Zentrum zunächst verformt, bindet oder reagiert das Substrat möglicherweise schlechter. Auch eine klare Lösung kann weniger aktives Enzym enthalten. Die Messung belegt weder eine bestimmte Strukturänderung noch eine irreversible Denaturierung. Vergleiche P und K nach weiterer Wartezeit erneut unter gleichen Bedingungen.</p></details>
    <p>Bei Eiklar erfasst du zunächst die Trübung. Für eine Funktionsaussage brauchst du eine zum Protein passende Messung. Vergleiche zum Beispiel die anfängliche Produktbildung eines Enzyms unter identischen Testbedingungen. Die digitale Übung ersetzt weder die Durchführung im Unterricht noch eine Strukturmessung.</p>
    <a href="#A11/beispiele">Zwei Messreihen auswerten →</a>
  </article>`;

  const beispiele = `
  <article class="sample">
    <div class="over">Durchgearbeitetes Beispiel · eigene Modellwerte</div>
    <h2>Wie viel Aktivität bleibt nach dem Erwärmen?</h2>
    <p>Gleiche Enzymportionen werden zehn Minuten bei pH 7 vorbehandelt. K bleibt bei 25 °C, W wird bei 60 °C gehalten. Danach starten separate Tests bei 25 °C, pH 7, mit gleicher Substratkonzentration und gleichem Endvolumen. In den ersten 2 min wächst die Produktmenge gleichmäßig. Die Blindprobe ohne Enzym liefert in beiden Ansätzen denselben additiven Hintergrund.</p>
    <div class="dn-note">Produktzunahme in 2 min · K 17,0 µmol · W 6,0 µmol · Blindprobe 1,0 µmol. Alle Proben sind klar.</div>
    <ol><li><b>Bezugsgröße wählen.</b> Verglichen wird die Anfangsrate v pro eingesetzter Portion. Der Blindwert entsteht auch ohne Enzym. Subtrahiere ihn vor dem Teilen durch die Zeit.</li>
    <li><b>Raten berechnen.</b> v(K) = (17,0 − 1,0) µmol / 2 min = 8,0 µmol/min. v(W) = (6,0 − 1,0) µmol / 2 min = 2,5 µmol/min.</li>
    <li><b>Auf die Kontrolle beziehen.</b> Restaktivität = v(W) / v(K) · 100 % = 2,5 / 8,0 · 100 % = 31,25 %, gerundet 31,3 %. Die Einheiten kürzen sich. Der Verlust beträgt gerundet 68,8 %. Beide Anteile sind einzeln gerundet. Vor dem Runden ergänzen sich 31,25 % und 68,75 % zu 100 %.</li>
    <li><b>Urteil begrenzen.</b> Die Probe ist weniger aktiv, obwohl sie klar ist. Eine veränderte Anordnung am aktiven Zentrum wäre plausibel. Auch kleine Aggregate oder ein Hemmstoff könnten den Umsatz senken. Ein zweiter Test nach längerer Wartezeit prüft die Erholung. Der Anteil vollständig entfalteter Moleküle ist unbekannt.</li></ol>
  </article>
  <article class="sample">
    <div class="over">Angeleitetes Beispiel · eigene Modellwerte</div>
    <h2>Erholt sich die Probe?</h2>
    <p>Vor dem Ansäuern haben beide Portionen dieselbe Aktivität. Die Tabelle zeigt die um Blindwerte korrigierten Anfangsraten in µmol/min. Verwende für jeden Messzeitpunkt frische Parallelproben. Alle Tests erfolgen bei 25 °C und pH 7.</p>
    <table class="dn-verlauf"><caption>Anfangsrate in µmol/min</caption><thead><tr><th scope="col">Zeitpunkt</th><th scope="col">Probe P</th><th scope="col">Kontrolle K</th></tr></thead>
    <tbody><tr><th scope="row">Vorher</th><td>10,0</td><td>10,0</td></tr><tr><th scope="row">Zurück bei pH 7</th><td>3,0</td><td>10,0</td></tr><tr><th scope="row">20 min später</th><td>6,0</td><td>8,0</td></tr></tbody></table>
    <p>Wähle zu jedem Test nach der Rückkehr die passende Kontrolle. Berechne die beiden relativen Aktivitäten und ihre Änderung in Prozentpunkten. Welche Aussage zur Struktur bleibt offen?</p>
    <details><summary>Hinweis</summary><p>Auch die Kontrolle altert. Schreibe für jeden Zeitpunkt einen eigenen Bruch. Vergleiche zusätzlich die absoluten Raten von P.</p></details>
    <details class="loesungsweg"><summary>Musterlösung</summary><p>Vorher gilt 10,0 / 10,0 · 100 % = 100 %. Sofort nach der Rückkehr ergeben 3,0 / 10,0 · 100 % = 30 %, nach 20 min ergeben 6,0 / 8,0 · 100 % = 75 %. Das sind 45 Prozentpunkte mehr. Mit der ersten Kontrolle ergäben sich nur 60 %. Die absolute Rate von P verdoppelt sich, die sinkende Kontrolle verstärkt die relative Zunahme. Die Funktion erholt sich teilweise. Ob sich das Protein zurückfaltet oder eine Hemmung wegfällt, entscheidet der Vergleich nicht.</p></details>
  </article>`;

  const modell = `<article class="sheet"><div class="over">Vorher und nachher · eigene Modellwerte</div>
    <h2>Gleiche Klarheit, gleiche Aktivität?</h2>
    <p>Vergleiche das fiktive Enzym E vor und nach zehn Minuten Vorbehandlung. Alle Funktionstests erfolgen bei 25 °C und pH 7. Vergleiche Säure und Wärme zuerst mit der Kontrolle K. Wechsle dann zu „Nach 30 min“. Bei welcher Probe erholt sich die Aktivität, obwohl sich die Klarheit nicht ändert?</p>
    <faltungs-vergleich></faltungs-vergleich>
    <details class="dn-data" open><summary>Datentafel und Ersatzansicht</summary>
      <p>Jedes Paar nennt zuerst die Anfangsrate v in µmol/min und dann die Transmission T in %. Die Ausgangsprobe liefert 12 und 96. Links steht der erste Test nach der Rückkehr, rechts der Test nach 30 min.</p>
      <ul><li><b>K · 25 °C, pH 7</b> · (12 | 96) → (12 | 96). Die Kontrolle bleibt stabil.</li>
      <li><b>P · 25 °C, pH 3</b> · (4 | 96) → (11 | 96). Ein vorübergehender Verlust ionischer Anziehung durch Protonierung könnte die Faltung stören. Die Funktion kehrt weitgehend zurück. Die Probe bleibt klar.</li>
      <li><b>H · 70 °C, pH 7</b> · (3 | 48) → (2 | 36). Ein verändertes Wasserstoffbrückenmuster kann unpolare Flächen zugänglich machen. Zusammenlagerung passt zur zunehmenden Trübung und geringen Aktivität.</li></ul>
      <p>Vergleiche jede Rate mit der zeitgleichen Kontrolle. Wo fällt weniger Licht durch die Probe? Prüfe, ob die Daten schon eine eindeutige räumliche Struktur festlegen.</p>
    </details>
    <details class="dn-method"><summary>Messprinzip und Modellgrenzen</summary>
      <p>Gleiche Ausgangsmenge E, gleiche Endvolumina, Salzgehalte und Substratkonzentrationen. Die Kontrollportion durchläuft dieselben Überführungsschritte. Frische Parallelportionen für jeden Zeitpunkt. v ist die um die jeweilige enzymfreie Blindprobe korrigierte anfängliche Produktbildung, unabhängig von der Trübung bestimmt.</p>
      <p>T = durchgelassene Lichtintensität / Intensität hinter der passenden Blindprobe · 100 %. Vergleich bei 600 nm und 1 cm Schichtdicke vor Substratzugabe. Farblose Proben, keine Blasen, keine zusätzliche Absorption angenommen. Daher deutet ein Rückgang hier auf stärkere Streuung. T misst weder die Größe noch die Zahl der Aggregate direkt.</p>
      <p>Alle Zahlen sind didaktisch gesetzt. Die Bänder symbolisieren mögliche Faltungen, keine Atompositionen oder gemessenen Strukturen. Die Zahl der gezeichneten Ketten ist willkürlich. Die Messwerte bestimmen weder die beteiligten Gruppen noch den Faltungsgrad. Die Messwerte gehören zum erfundenen Enzym E.</p>
    </details></article>`;
  const guide = `<article class="sheet"><h2>Vom Vergleich zum Urteil</h2><p>Halte Beobachtung, Schluss und Modell getrennt fest. Gib Zahlen ohne Einheit in der verlangten Rundung ein. Das Feld prüft nur ein Teilergebnis. Vergleiche die übrigen Antworten und deine Begründung anschließend mit der Musterlösung.</p></article>`;
  return [
    {id:'information',titel:'Information & Wiederholung',text:info},
    {id:'beispiele',titel:'Beispiele',text:beispiele},
    {id:'modell',titel:'Faltungsmodell',text:modell},
    {id:'ueben',titel:'Üben',text:guide,aufgaben:denaturierungsAufgaben.slice(0,5)},
    {id:'vertiefung',titel:'Vertiefung',text:guide,aufgaben:denaturierungsAufgaben.slice(5)}
  ];
})();
