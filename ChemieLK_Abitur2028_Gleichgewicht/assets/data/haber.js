addChapter({
  "practiceCount": 6,
  "id": "haber-bosch",
  "short": "Haber-Bosch",
  "title": "Haber-Bosch-Verfahren",
  "topic": "Gleichgewicht im technischen Prozess",
  "intro": "Warum arbeitet eine Ammoniakanlage heiß und unter Druck, obwohl Abkühlen die Ammoniakbildung begünstigt?",
  "lab": "haber",
  "symbol": "NH₃",
  "reading": "<section class=\"reading\"><h3>Vom Stickstoff zum Dünger</h3><p class=\"equation\">N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g)</p><p>Fritz Haber zeigte, wie sich Ammoniak aus den Elementen katalytisch unter Druck synthetisieren lässt. Carl Bosch und sein Team überführten das Verfahren in den industriellen Maßstab. Dafür waren unter anderem druckbeständige Apparaturen und ein dauerhaft nutzbarer Katalysator nötig.</p><p>Ammoniak liefert gebundenen Stickstoff für Düngemittel. Das unterstützt hohe Ernteerträge. Überschüssiger Stickstoff kann als Nitrat ins Grundwasser gelangen. Bei konventioneller Wasserstoffgewinnung aus Erdgas fällt CO₂ an. Die Bewertung hängt damit auch von der Herkunft des Wasserstoffs und der Düngung ab.</p></section><section class=\"reading\"><h3>Drei Entscheidungen im Reaktor</h3><p><b>Druck.</b> Aus vier mol Gas entstehen gemäß Reaktionsgleichung zwei mol. Verdichten begünstigt die Produktseite und erfordert Kompressionsarbeit und druckfeste Anlagen.</p><p><b>Temperatur.</b> Die Hinreaktion ist exotherm. Eine niedrigere Temperatur erhöht die Gleichgewichtsausbeute, verlangsamt aber die Einstellung. Industrielle Anlagen arbeiten häufig im Bereich 400–500 °C.</p><p><b>Katalysator.</b> Ein eisenbasierter Katalysator ermöglicht einen Reaktionsweg mit geringerer Aktivierungsbarriere. Das Gemisch kann sich während der Verweilzeit stärker dem Gleichgewicht annähern.</p></section><section class=\"reading\"><h3>Der Weg der Gase</h3><div id=\"flow-diagram\"></div><p>Nach dem Reaktor kondensiert beim Kühlen unter Druck ein Teil des Ammoniaks. Flüssiges NH₃ wird abgezogen. Nicht umgesetzter Stickstoff und Wasserstoff werden mit Frischgas erneut in den Reaktor geführt. Im idealisierten Kreislauf werden Verluste vernachlässigt.</p></section><section class=\"example\"><span class=\"kicker\">Musterbeispiel</span><h3>Ein Durchlauf und zwei Durchläufe</h3><p>Zu 100 mol N₂ liegt genügend H₂ vor. Ein Durchlauf setzt im Modell 20 % des jeweils eintretenden N₂ um. Es entstehen 40 mol NH₃, 80 mol N₂ bleiben. Beim zweiten Durchlauf werden weitere 0,20 · 80 = 16 mol N₂ umgesetzt. Insgesamt sind 36 mol N₂ bzw. 36 % der ursprünglichen Menge umgesetzt und 72 mol NH₃ gebildet.</p></section><aside class=\"note\"><strong>Merke</strong><p>Gleichgewichtsausbeute ist der unter festgelegten Bedingungen erreichbare Anteil bei Gleichgewicht. Der tatsächliche Umsatz pro Durchlauf hängt zusätzlich von der Verweilzeit ab. Die Gesamtausbeute bezieht man auf das eingesetzte Frischgas.</p></aside>",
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
      ]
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
      ]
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
      ]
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
      ]
    },
    {
      "id": "hb-ausbeute",
      "afb": 2,
      "title": "Wie lässt sich die Ammoniakausbeute steigern?",
      "prompt": "<p class=\"equation\">N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g)</p>Die Bildung von Ammoniak ist exotherm. Ausgangspunkt sind 450 °C und 150 bar. Es wird jeweils nur eine Bedingung geändert. Sage die Wirkung auf die Gleichgewichtsausbeute voraus und prüfe deine Vorhersagen im Modell.",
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
      ]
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
      ]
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
      ]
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
      ]
    }
  ]
});
