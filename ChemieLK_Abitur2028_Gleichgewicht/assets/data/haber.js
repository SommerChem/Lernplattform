addChapter({
  "practiceCount": 7,
  "id": "haber-bosch",
  "short": "Haber-Bosch",
  "title": "Haber-Bosch-Verfahren",
  "topic": "Gleichgewicht im technischen Prozess",
  "intro": "Warum arbeitet eine Ammoniakanlage heiß und unter Druck, obwohl Abkühlen die Ammoniakbildung begünstigt?",
  "lab": "haber",
  "symbol": "NH₃",
  "reading": "<section class=\"reading\"><h3>Wie viel Ammoniak kann aus dem Frischgas entstehen?</h3><p class=\"equation\">N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g)</p><p>Ein Mol N₂ verbraucht bei vollständiger Umsetzung drei Mol H₂ und liefert zwei Mol NH₃. Aus 100 mol N₂ und 300 mol H₂ wären daher höchstens 200 mol NH₃ möglich. Diese Menge ist der Bezugswert für die Ausbeute. Im Reaktor läuft auch die Rückreaktion ab. Wie in <a href=\"#kapitel/grundlagen/wiederholen\">G 01</a> sind im Gleichgewicht beide Raten gleich.</p><p class=\"hideprint\"><a href=\"#kapitel/haber-bosch/wiederholen/anlage\">Zur animierten Ammoniakanlage →</a></p></section>\n<section class=\"example\"><span class=\"kicker\">Musterbeispiel</span><h3>Welchen Betriebspunkt legt das Modell nahe?</h3><p>Der Ansatz enthält zu Beginn nur die beiden Edukte im Verhältnis 1 : 3. Die Tabelle zeigt drei Einstellungen des Modelllabors. Der Anfangsratenindex ist das Verhältnis der Anfangsrate zur Anfangsrate bei 450 °C und 150 bar und hat keine Einheit.</p><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Temperatur</th><th scope=\"col\">Druck</th><th scope=\"col\">Gleichgewichtsausbeute</th><th scope=\"col\">Anfangsratenindex</th></tr></thead><tbody><tr><td>400 °C</td><td>150 bar</td><td>46 %</td><td>0,50</td></tr><tr><td>450 °C</td><td>150 bar</td><td>33 %</td><td>1,00</td></tr><tr><td>450 °C</td><td>200 bar</td><td>39 %</td><td>1,33</td></tr></tbody></table></div><p><strong>Druck vergleichen.</strong> Bei 450 °C steigt die NH₃-Menge im Gleichgewicht von 0,33 · 200 mol = 66 mol auf 0,39 · 200 mol = 78 mol. Beim Verdichten verschiebt sich das Gleichgewicht zur Seite mit der kleineren Gasstoffmenge (<a href=\"#kapitel/le-chatelier/wiederholen\">G 03</a>). Die Gleichgewichtskonstante behält bei gleicher Temperatur ihren Wert (<a href=\"#kapitel/mwg/wiederholen\">G 02</a>). Höherer Druck kostet Verdichterarbeit.</p><p><strong>Temperatur vergleichen.</strong> Bei 150 bar liefert das kältere Gemisch im Gleichgewicht 0,46 · 200 mol = 92 mol NH₃. Abkühlen begünstigt die exotherme Synthese. Bei 450 °C entstehen anfangs pro Zeit doppelt so viele NH₃-Moleküle wie bei 400 °C. Bleibt das Gas nur kurz im Reaktor, kann die schnellere Bildung entscheidend sein. Welche Temperatur mehr Produkt pro Stunde liefert, lässt sich durch Messen des NH₃-Austrags bei gleichem Frischgasstrom entscheiden.</p></section>\n<section class=\"reading\" id=\"anlage\" tabindex=\"-1\"><h3>Wo bleibt der Stickstoff nach dem Reaktor?</h3><p class=\"hideprint\">Verfolge das gelb markierte Stickstoffatom durch zwei Umläufe. Wähle einen Apparat, um seine Funktion zu erkunden.</p><sc-haber-bosch><p>Die Kompaktansicht unten zeigt beide Durchgänge.</p></sc-haber-bosch><details class=\"hb-compact\"><summary>Kompaktansicht · Die beiden Umläufe vergleichen</summary><p>Eine Portion aus 100 mol N₂ und 300 mol H₂ durchläuft die Anlage zweimal. Jeweils 20 % des eintretenden N₂ reagieren. Das Modell trennt NH₃ vollständig ab und führt das Restgas verlustfrei zurück.</p><label for=\"flow-pass\">Welche Mengen durchlaufen die Anlage?</label> <select id=\"flow-pass\"><option value=\"1\">Erster Umlauf</option><option value=\"2\">Zweiter Umlauf</option></select><div id=\"flow-diagram\"></div><p>Folge einem Stickstoffatom im Fließbild. Frischgas und Rückgas gelangen über den Verdichter in den Reaktor. Am eisenbasierten Katalysator laufen Hin- und Rückreaktion über einen Weg mit geringerer Aktivierungsbarriere. So kann das Gas während seiner Verweilzeit näher an die Gleichgewichtszusammensetzung gelangen. Die erreichbare Gleichgewichtsausbeute bleibt gleich.</p><p>Verlässt das Atom den Reaktor in NH₃, kann es nach dem Kühlen unter Druck im flüssigen Produktstrom abgezogen werden. Verbleibt es in N₂, gelangt es mit dem H₂ im Rückgas erneut zum Reaktor. Die Abtrennung senkt den NH₃-Anteil im zurückgeführten Gas.</p></details></section>\n<section class=\"example\"><span class=\"kicker\">Angeleitetes Beispiel</span><h3>Eine Frischgasportion auf zwei Umläufen verfolgen</h3><p>Verfolge 100 mol N₂ mit 300 mol H₂. Bei jedem Durchlauf reagieren 20 % des jeweils eintretenden N₂. Im Rechenmodell wird das gebildete NH₃ vollständig abgetrennt und das Restgas verlustfrei zurückgeführt. Beide Umläufe zusammen dauern im Ausgangsfall 12 min.</p><details><summary>Produktstrom beider Umläufe vergleichen</summary><label for=\"flow-duration\">Gesamtdauer beider Umläufe</label> <select id=\"flow-duration\"><option value=\"12\">12 min</option><option value=\"24\">24 min</option></select><p id=\"flow-rate\" role=\"status\"></p></details><section class=\"teilaufgabe\"><h4>a) Den ersten Austritt bilanzieren</h4><p>Welche Stoffmengen verlassen den Reaktor?</p><details class=\"hinweis\"><summary>Hinweis zu a</summary><div><p>Bestimme zuerst den N₂-Verbrauch. Nutze anschließend die Koeffizienten 1, 3 und 2.</p></div></details><details class=\"loesungsweg\"><summary>Lösungsweg zu a</summary><div><p>Es reagieren 0,20 · 100 mol = 20 mol N₂ mit 60 mol H₂ zu 40 mol NH₃. Am Austritt liegen 80 mol N₂, 240 mol H₂ und 40 mol NH₃ vor.</p></div></details></section><section class=\"teilaufgabe\"><h4>b) Die Gesamtnutzung bestimmen</h4><p>Welcher Anteil der ursprünglichen Stickstoffmenge steckt nach dem zweiten Durchlauf im Produkt?</p><details class=\"hinweis\"><summary>Hinweis zu b</summary><div><p>Für den zweiten Durchlauf ist die N₂-Menge im Rückgas dein Bezugswert.</p></div></details><details class=\"loesungsweg\"><summary>Lösungsweg zu b</summary><div><p>Im zweiten Umlauf reagieren 0,20 · 80 mol = 16 mol N₂ zu 32 mol NH₃. Von den ursprünglichen 100 mol N₂ sind insgesamt 36 mol umgesetzt, die Gesamtnutzung beträgt 36 %. Pro Durchlauf beträgt der Umsatz weiterhin 20 %.</p></div></details></section><section class=\"teilaufgabe\"><h4>c) Die mittlere Produktion berechnen</h4><p>Wie groß ist der mittlere NH₃-Produktstrom über die 12 min? Würde eine doppelte Umlaufdauer bei identischen Umsätzen die Gesamtnutzung verändern?</p><details class=\"hinweis\"><summary>Hinweis zu c</summary><div><p>Addiere die beiden Produktmengen und beziehe sie auf die gesamte Zeit.</p></div></details><details class=\"loesungsweg\"><summary>Lösungsweg zu c</summary><div><p>(40 + 32) mol / 12 min = 6,0 mol/min. Bei 24 min wären es 3,0 mol/min. In beiden Fällen wurden 36 % des eingesetzten N₂ genutzt. Für eine reale kontinuierliche Anlage misst man den Produktstrom am Abscheider.</p></div></details></section><p><a href=\"#kapitel/haber-bosch/ueben/u4-haber\">Selbst anwenden · Ausbeute oder Durchsatz? →</a></p></section>\n<section class=\"reading\"><h3>Vom Labor zur Düngemittelproduktion</h3><p>Fritz Haber zeigte, wie sich Ammoniak aus den Elementen katalytisch unter Druck synthetisieren lässt. Carl Bosch und sein Team überführten das Verfahren in den industriellen Maßstab. Dafür waren unter anderem druckbeständige Apparaturen und ein dauerhaft nutzbarer Katalysator nötig.</p><p>Ammoniak liefert gebundenen Stickstoff für Düngemittel. Das unterstützt hohe Ernteerträge. Überschüssiger Stickstoff kann als Nitrat ins Grundwasser gelangen. Bei konventioneller Wasserstoffgewinnung aus Erdgas fällt CO₂ an. Die Bewertung hängt damit auch von der Herkunft des Wasserstoffs und der Düngung ab.</p></section>\n<aside class=\"note\"><strong>Merke</strong><p>Der Umsatz pro Durchlauf bezieht den N₂-Verbrauch auf den Reaktoreintritt, die Gesamtnutzung auf das Frischgas. Die Gleichgewichtsausbeute vergleicht die NH₃-Menge im Gleichgewicht mit dem stöchiometrischen Maximum. Für die Produktion pro Zeit brauchst du zusätzlich eine Zeitangabe oder einen gemessenen Stoffstrom.</p></aside>",
  "tasks": [
    {
      "id": "hb-stoech",
      "afb": 1,
      "title": "Die Synthesegleichung nutzen",
      "prompt": "Zu 2,40 mol N₂ soll genau die stöchiometrisch passende H₂-Menge bereitstehen. Berechne diese und die maximal aus dem Ansatz bildbare NH₃-Menge.",
      "fields": [
        {
          "label": "n(H₂)",
          "value": 7.2,
          "unit": "mol",
          "tip": "Die Gleichung verlangt drei mol Wasserstoff je mol Stickstoff.",
          "tolerance": 0.015,
          "type": "number"
        },
        {
          "label": "theoretisch maximales n(NH₃)",
          "value": 4.8,
          "unit": "mol",
          "tip": "Zwei mol Ammoniak entstehen je mol vollständig umgesetztem N₂.",
          "tolerance": 0.015,
          "type": "number"
        }
      ],
      "hints": [
        "Lies die Koeffizienten.",
        "Setze n(N₂) als Bezug."
      ],
      "worked": "<details class=\"loesungsweg\"><summary>a) Passende H₂-Menge</summary><div><p>Für 1 mol N₂ braucht man 3 mol H₂. Der Ansatz erfordert n(H₂) = 3 · 2,40 mol = 7,20 mol.</p></div></details><details class=\"loesungsweg\"><summary>b) Maximal mögliche NH₃-Menge</summary><div><p>Pro mol N₂ können 2 mol NH₃ entstehen. Bei vollständigem Umsatz beträgt das Maximum 2 · 2,40 mol = 4,80 mol. Der tatsächliche Gleichgewichtsumsatz kann geringer sein.</p></div></details>"
    },
    {
      "id": "hb-fluss",
      "afb": 1,
      "title": "Prozessstufen zuordnen",
      "prompt": "Ordne jedem Anlagenteil seine Funktion zu.",
      "fields": [
        {
          "label": "Verdichter",
          "options": [
            "Druck erhöhen",
            "Ammoniak kondensieren",
            "Einstellzeit verkürzen durch Katalyse"
          ],
          "answer": 0,
          "tip": "Hier wird Arbeit am Gasgemisch verrichtet.",
          "type": "select"
        },
        {
          "label": "Kühler und Abscheider",
          "options": [
            "H₂ verflüssigen",
            "flüssiges NH₃ gewinnen",
            "N₂ im Katalysator binden"
          ],
          "answer": 1,
          "tip": "Bei den gewählten Bedingungen lässt sich NH₃ kondensieren.",
          "type": "select"
        },
        {
          "label": "Rückführung",
          "options": [
            "Frischgas ersetzen und ablassen",
            "Restgas erneut nutzen",
            "Gleichgewichtskonstante erhöhen"
          ],
          "answer": 1,
          "tip": "Betrachte die noch ungenutzten Edukte.",
          "type": "select"
        }
      ],
      "hints": [
        "Folge im Schema dem Frischgas.",
        "Wann wird aus einem Gas ein Flüssigkeitsstrom?"
      ],
      "worked": "<details class=\"loesungsweg\"><summary>a) Verdichter</summary><div><p>Arbeit am Gasgemisch erhöht den Druck. Die Kompression begünstigt die NH₃-Seite mit der kleineren Gasstoffmenge.</p></div></details><details class=\"loesungsweg\"><summary>b) Kühler und Abscheider</summary><div><p>Beim Abkühlen unter Druck kondensiert NH₃. Im Abscheider verlässt es die Anlage als flüssiger Produktstrom.</p></div></details><details class=\"loesungsweg\"><summary>c) Rückführung</summary><div><p>Gasförmiges N₂ und H₂ gelangen zurück zum Reaktoreintritt. Dadurch wird ein größerer Teil des eingesetzten Frischgases über mehrere Durchläufe genutzt.</p></div></details>"
    },
    {
      "id": "hb-geschichte",
      "afb": 1,
      "title": "Vom Labor zur Anlage",
      "prompt": "Stelle die Beiträge von Haber und Bosch dar und erläutere eine Folge für die Landwirtschaft.",
      "fields": [],
      "hints": [
        "Unterscheide Syntheseprinzip und technische Umsetzung.",
        "Welche Hürde entsteht beim Übergang zur Großanlage?"
      ],
      "worked": "<details class=\"loesungsweg\"><summary>a) Synthese im Labor</summary><div><p>Haber zeigte, dass N₂ und H₂ unter Druck an einem Katalysator Ammoniak bilden.</p></div></details><details class=\"loesungsweg\"><summary>b) Großtechnische Umsetzung</summary><div><p>Bosch und sein Team überführten die Synthese in einen kontinuierlichen Hochdruckprozess. Dafür mussten unter anderem geeignete Werkstoffe für die druckbelasteten Apparaturen gefunden werden.</p></div></details><details class=\"loesungsweg\"><summary>c) Landwirtschaftliche Folge</summary><div><p>Ammoniak ist ein Ausgangsstoff für Stickstoffdünger. Dadurch steht Pflanzen mehr gebundener Stickstoff für ihr Wachstum zur Verfügung und die Ernteerträge können steigen.</p></div></details>"
    },
    {
      "id": "hb-diagramm",
      "afb": 2,
      "title": "Ausbeutekurven lesen",
      "prompt": "Im Modelllabor direkt unter dem Auftrag sind Ausbeutekurven für 100, 150 und 200 bar dargestellt. Vergleiche bei 450 °C die Gleichgewichtsausbeuten für 100 und 200 bar. Begründe den Unterschied.",
      "fields": [],
      "hints": [
        "Halte die Temperatur fest.",
        "Lies am gleichen x-Wert beide y-Werte."
      ],
      "worked": "<details class=\"loesungsweg\"><summary>a) Ablesen und vergleichen</summary><div><p>Bei 450 °C liest man für 100 bar 24 % und für 200 bar 39 % ab. Die Differenz beträgt 39 − 24 = 15 Prozentpunkte.</p></div></details><details class=\"loesungsweg\"><summary>b) Den Druckeffekt erklären</summary><div><p>Aus 1 mol N₂ und 3 mol H₂ entstehen 2 mol NH₃. Kompression bei gleicher Temperatur begünstigt damit die NH₃-Seite mit der kleineren Gasstoffmenge.</p></div></details>"
    },
    {
      "id": "hb-ausbeute",
      "afb": 2,
      "title": "Wie lässt sich die Ammoniakausbeute steigern?",
      "prompt": "<p class=\"equation\">N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g)</p>Die Bildung von Ammoniak ist exotherm. Ausgangspunkt sind 450 °C und 150 bar. Es wird jeweils nur eine Bedingung geändert. Sage für alle drei Fälle die Wirkung auf die Gleichgewichtsausbeute voraus. Überprüfe Temperatur und Druck einzeln im Modell und begründe den Katalysatoreffekt mit den Reaktionsraten.",
      "fields": [
        {
          "label": "Temperatur auf 400 °C senken",
          "options": [
            "Ausbeute sinkt",
            "Ausbeute steigt",
            "Ausbeute bleibt gleich"
          ],
          "answer": 1,
          "tip": "Welche Richtung wird durch Abkühlen begünstigt?",
          "type": "select"
        },
        {
          "label": "Druck auf 200 bar erhöhen",
          "options": [
            "Ausbeute sinkt",
            "Ausbeute steigt",
            "Ausbeute bleibt gleich"
          ],
          "answer": 1,
          "tip": "Zähle die gasförmigen Anteile auf beiden Seiten.",
          "type": "select"
        },
        {
          "label": "Bei gleichem Druck und gleicher Temperatur aktiveren Katalysator einsetzen",
          "options": [
            "Ausbeute sinkt",
            "Ausbeute steigt",
            "Ausbeute bleibt gleich"
          ],
          "answer": 2,
          "tip": "Unterscheide das Erreichen des Gleichgewichts von seiner Lage.",
          "type": "select"
        }
      ],
      "hints": [
        "Betrachte jeden Eingriff einzeln.",
        "Die Hinreaktion gibt Wärme ab und verringert die Gasstoffmenge."
      ],
      "worked": "<details class=\"loesungsweg\"><summary>a) Abkühlen</summary><div><p>Bei 150 bar steigt die Gleichgewichtsausbeute im Modell von 33 % auf 46 %. Abkühlen begünstigt die exotherme Hinreaktion.</p></div></details><details class=\"loesungsweg\"><summary>b) Verdichten</summary><div><p>Bei 450 °C erhöht die Kompression auf 200 bar die Gleichgewichtsausbeute von 33 % auf 39 %. Die Produktseite enthält weniger gasförmige Teilchen.</p></div></details><details class=\"loesungsweg\"><summary>c) Aktiverer Katalysator</summary><div><p>Ein aktiverer Katalysator beschleunigt Hin- und Rückreaktion. Das Gemisch erreicht bei gleichem Druck und gleicher Temperatur dieselbe Gleichgewichtsausbeute schneller.</p></div></details>"
    },
    {
      "id": "hb-kompromiss",
      "afb": 2,
      "title": "Welche Temperatur würdest du wählen?",
      "prompt": "Eine Anlage arbeitet bei 150 bar. Die Schichtleitung erwägt zwei Temperaturen. Im Modell ist die Anfangsrate bei 450 °C als Vergleichswert 1,00 gesetzt.<div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Betriebsbedingung</th><th scope=\"col\">400 °C</th><th scope=\"col\">450 °C</th></tr></thead><tbody><tr><th scope=\"row\">Gleichgewichtsausbeute</th><td>46 %</td><td>33 %</td></tr><tr><th scope=\"row\">Relative Anfangsrate</th><td>0,50</td><td>1,00</td></tr></tbody></table></div><p>Empfiehl eine der Temperaturen, wenn das Gas nur kurz im Reaktor bleibt. Wäge den Vorteil deiner Wahl gegen einen Nachteil ab. Welche zusätzliche Messgröße brauchst du, um die Wahl im Betrieb zu überprüfen?</p>",
      "fields": [],
      "hints": [
        "Lies Ausbeute und Anfangsrate getrennt.",
        "Bei kurzer Verweilzeit kann das Gas den Reaktor vor Erreichen des Gleichgewichts verlassen."
      ],
      "worked": "<details class=\"loesungsweg\"><summary>a) Eine Temperatur empfehlen und abwägen</summary><div><p>Bei 450 °C ist die relative Anfangsrate mit 1,00 doppelt so groß wie bei 400 °C mit 0,50. Bei kurzer Verweilzeit spricht dies für einen Versuch bei 450 °C. Die Gleichgewichtsausbeute fällt dabei von 46 % auf 33 %. Die Anfangsrate allein bestimmt den Umsatz am Austritt noch nicht.</p></div></details><details class=\"loesungsweg\"><summary>b) Die Wahl überprüfen</summary><div><p>Miss den abgetrennten NH₃-Stoffstrom in mol/min unter beiden Bedingungen bei vergleichbarem Gasdurchsatz. Ein höherer gemessener Austrag bei 400 °C würde diese Betriebsweise stützen.</p></div></details>"
    },
    {
      "id": "u4-haber",
      "title": "Ausbeute oder Durchsatz?",
      "afb": 2,
      "fields": [],
      "prompt": "<p>Bei gleichem Druck und Einsatzgemisch liefert ein Modellreaktor bei 400 °C im Gleichgewicht einen NH₃-Stoffmengenanteil von 24 % und bei 480 °C von 15 %. Die Zeiten bis zum vergleichbaren Annäherungsgrad sind 120 s bzw. 30 s.</p><section class=\"teilaufgabe\"><h3>a) Einstieg</h3><p>Erkläre den Unterschied zwischen den beiden NH₃-Stoffmengenanteilen.</p><details class=\"hinweis\"><summary>Hinweis zu a</summary><div><p>Welche Reaktionsrichtung wird beim Erwärmen begünstigt?</p></div></details><details class=\"loesungsweg\"><summary>Lösungsweg zu a</summary><div><p>Die Bildung von NH₃ ist exotherm. Wärmezufuhr begünstigt die endotherme Rückreaktion. Deshalb sinkt bei höherer Temperatur der NH₃-Anteil im Gleichgewicht.</p></div></details></section><section class=\"teilaufgabe\"><h3>b) Anwendung</h3><p>Vergleiche beide Betriebsweisen anhand von Anteils-Prozentpunkten pro Sekunde als grober Modellkennzahl.</p><details class=\"hinweis\"><summary>Hinweis zu b</summary><div><p>Setze für jede Temperatur ihren eigenen Gleichgewichtsanteil und ihre eigene Zeit ein.</p></div></details><details class=\"loesungsweg\"><summary>Lösungsweg zu b</summary><div><p>Für 400 °C ergibt sich 24 Prozentpunkte / 120 s = 0,20 Prozentpunkte/s. Für 480 °C sind es 15 Prozentpunkte / 30 s = 0,50 Prozentpunkte/s. Die zweite Kennzahl ist 2,5-mal so groß. Sie gewichtet auch die kürzere Zeit.</p></div></details></section><section class=\"teilaufgabe\"><h3>c) Transfer</h3><p>Erkläre zwei Grenzen dieser Kennzahl und nenne eine passende zusätzliche Messgröße.</p><details class=\"hinweis\"><summary>Hinweis zu c</summary><div><p>Welche Stoffmenge strömt in einer Sekunde tatsächlich aus? Welche Größe müsste man dafür messen?</p></div></details><details class=\"loesungsweg\"><summary>Lösungsweg zu c</summary><div><p>Für den NH₃-Stoffstrom muss der NH₃-Anteil am Austritt mit dem gesamten ausströmenden Stoffstrom multipliziert werden. Außerdem wird hier der Gleichgewichtsanteil eingesetzt, obwohl bei endlicher Verweilzeit nur ein Teil der Annäherung erreicht ist. Zudem sagen Gleichgewichtswerte wenig über reale Verweilzeiten und Energiebedarf aus. Für die Planung sind etwa kg NH₃ pro Stunde und Energiebedarf je kg Produkt zu messen.</p></div></details></section>",
      "worked": "",
      "hints": [
        "Welche Richtung der Reaktion nimmt Wärme auf?",
        "Teile den jeweiligen Gleichgewichtsanteil in Prozent durch die zugehörige Zeit. Welche Angabe fehlt für einen Stoffstrom?"
      ]
    },
    {
      "id": "hb-strom",
      "afb": 3,
      "title": "Lohnt sich mehr Druck für das Werk?",
      "prompt": "Ein Werk will mehr Ammoniak für die Düngemittelproduktion gewinnen. Bei 450 °C stehen zwei Betriebsweisen zur Wahl. Die Stromwerte für die Verdichtung sind vereinfachte Beispieldaten.<div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Betriebsweise</th><th scope=\"col\">A</th><th scope=\"col\">B</th></tr></thead><tbody><tr><th scope=\"row\">Druck</th><td>150 bar</td><td>200 bar</td></tr><tr><th scope=\"row\">Gleichgewichtsausbeute</th><td>33 %</td><td>39 %</td></tr><tr><th scope=\"row\">Verdichterstrom je Tonne NH₃</th><td>100 kWh</td><td>130 kWh</td></tr></tbody></table></div><ol><li>Vergleiche den Gewinn an Gleichgewichtsausbeute mit dem zusätzlichen Strombedarf je Tonne.</li><li>Empfiehl A oder B für ein Werk mit knappem erneuerbarem Strom. Begründe mit beiden Daten und nenne eine Bedingung, unter der du anders entscheiden würdest.</li></ol>",
      "fields": [],
      "hints": [
        "Berechne für beide Größen die Differenz.",
        "Prozentpunkte beschreiben den Abstand zwischen zwei Prozentwerten."
      ],
      "worked": "<details class=\"loesungsweg\"><summary>a) Ausbeute und Energiebedarf</summary><div><p>Die Ausbeute steigt um 39 − 33 = 6 Prozentpunkte. Der spezifische Strombedarf nimmt um (130 − 100) kWh/t NH₃ = 30 kWh/t NH₃ zu.</p></div></details><details class=\"loesungsweg\"><summary>b) Betriebsweise beurteilen</summary><div><p>Bei knappem Strom spricht der geringere Bedarf je Tonne für A. B kann sich bei Überschussstrom lohnen, wenn zusätzlich ein höherer NH₃-Austrag pro Stunde gemessen wird. Die höhere Gleichgewichtsausbeute allein belegt diesen Mehrertrag noch nicht.</p></div></details>"
    },
    {
      "id": "hb-auswahl",
      "afb": 3,
      "title": "Einen Betriebspunkt beurteilen",
      "prompt": "Ein Werk braucht mindestens 28 mol NH₃/min. A liefert 27 bei 0,72 Energieeinheiten je mol, B liefert 30 bei 0,79, C liefert 32 bei 0,96. Beurteile die Wahl, wenn der spezifische Energieeinsatz minimiert werden soll. Prüfe, was eine Mindestproduktion von 31 mol/min ändert.",
      "fields": [],
      "hints": [
        "Prüfe erst die Nebenbedingung.",
        "Vergleiche die verbleibenden Optionen nach derselben Zielgröße."
      ],
      "worked": "<details class=\"loesungsweg\"><summary>a) Mindestens 28 mol/min</summary><div><p>A liefert nur 27 mol/min. B und C erreichen das Ziel. Mit 0,79 gegenüber 0,96 Energieeinheiten je mol NH₃ benötigt B weniger Energie je Mol Produkt.</p></div></details><details class=\"loesungsweg\"><summary>b) Mindestens 31 mol/min</summary><div><p>B liefert 30 mol/min und scheidet damit ebenfalls aus. Nur C erreicht mit 32 mol/min das neue Produktionsziel.</p></div></details>"
    },
    {
      "id": "hb-folgen",
      "afb": 3,
      "title": "Zwei Hebel für weniger Umweltbelastung",
      "prompt": "Ein Betrieb stellt den H₂-Bezug von Erdgasreformierung auf Elektrolyse mit erneuerbarem Strom um. Auf den belieferten Feldern bleibt ein Stickstoffüberschuss bestehen. Beurteile, welche Belastung die Umstellung verringern kann und welche zweite Maßnahme nötig wäre.",
      "fields": [],
      "hints": [
        "Trenne Herstellung und Anwendung.",
        "Wo entsteht bei der konventionellen Herstellung CO₂?"
      ],
      "worked": "<details class=\"loesungsweg\"><summary>a) Wasserstoffquelle</summary><div><p>Stammt der Wasserstoff aus Elektrolyse mit erneuerbarem Strom, können die mit der Erdgasreformierung verbundenen CO₂-Emissionen sinken.</p></div></details><details class=\"loesungsweg\"><summary>b) Stickstoffüberschuss</summary><div><p>Auf dem Feld kann überschüssiger Stickstoff als Nitrat ausgewaschen werden. Stimmen Düngemenge und Zeitpunkt mit dem Bedarf der Kultur überein, bleibt weniger überschüssiger Stickstoff zurück.</p></div></details>"
    }
  ]
});
