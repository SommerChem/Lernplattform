// 6.19j · Getrennte IDs für aktuelle Aufgaben und archivierte Versuche.
const archivedCases = cases.splice(0);
cases.push(...[
  {
    "code": "T01",
    "id": "gg-t01",
    "title": "Wann lässt die Gasentwicklung nach?",
    "focus": "Reaktionsrate · Stoßtheorie",
    "intro": "Bei der Zersetzung von Wasserstoffperoxid entsteht Sauerstoff. Bedeutet ein schnellerer Start auch mehr Sauerstoff am Ende?",
    "chapters": [
      "grundlagen"
    ],
    "time": 45,
    "materials": [
      [
        "M1",
        "Gasvolumen im Kolbenprober",
        "<p>Eine verdünnte Wasserstoffperoxid-Lösung zerfällt mit einem Katalysator nach 2 H₂O₂(aq) → 2 H₂O(l) + O₂(g). Aus 50,0 mL Lösung wird der gesamte Sauerstoff aufgefangen. Für alle Volumenangaben gelten dieselben Messbedingungen mit V<sub>m</sub> = 24,0 L/mol. Das Lösungsvolumen bleibt praktisch konstant.</p><div class=\"table-wrap\"><table><caption>Modellmessung bei 20 °C</caption><thead><tr><th scope=\"col\">t in s</th><th scope=\"col\">0</th><th scope=\"col\">20</th><th scope=\"col\">40</th><th scope=\"col\">60</th><th scope=\"col\">80</th><th scope=\"col\">100</th><th scope=\"col\">120</th></tr></thead><tbody><tr><th scope=\"row\">V(O₂) in mL</th><td>0</td><td>36</td><td>54</td><td>63</td><td>67,5</td><td>69,8</td><td>70,9</td></tr></tbody></table></div><p>Bei vollständiger Umsetzung entstehen 72,0 mL Sauerstoff. Der feste Katalysator bleibt während der Messung wirksam.</p>"
      ],
      [
        "M2",
        "Eine zweite Messung",
        "<p>Bei 30 °C liefert ein ansonsten gleicher Ansatz nach 10 s bereits 36 mL Sauerstoff. Eine Schülerin vermutet, dass am Ende auch doppelt so viel Sauerstoff entsteht.</p>"
      ]
    ],
    "parts": [
      {
        "id": "gg-t01-a",
        "title": "a) Vom Messwert zur Kurve",
        "afb": 1,
        "prompt": "Zeichne das Volumen-Zeit-Diagramm zu M1. Beschreibe den Verlauf und gib an, woran du die Abnahme der Geschwindigkeit erkennst.",
        "rubric": [
          [
            1,
            "Achsen mit Größen und Einheiten"
          ],
          [
            1,
            "Geeignete Skalierung"
          ],
          [
            2,
            "Messpunkte und plausibler Verlauf"
          ],
          [
            1,
            "Zunahme mit abnehmender Steigung"
          ],
          [
            1,
            "Kleinere Volumenzunahmen in gleichen Zeiten"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu a</summary><div><figure class=\"gg-fig\"><svg viewBox=\"0 0 480 280\" role=\"img\" aria-label=\"Messpunkte mit Verbindungslinien zur Orientierung.\" xmlns=\"http://www.w3.org/2000/svg\"><g font-family=\"Arial, sans-serif\" font-size=\"13\" fill=\"#163545\" text-anchor=\"middle\"><text x=\"12\" y=\"18\" text-anchor=\"start\" font-weight=\"700\">V(O₂) in mL</text><text x=\"460\" y=\"242\" text-anchor=\"end\" font-weight=\"700\">t in s</text><path d=\"M63.0 37V200\" stroke=\"#dde7ec\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"63.0\" y=\"218\" text-anchor=\"middle\" font-weight=\"400\">0</text><path d=\"M128.83 37V200\" stroke=\"#dde7ec\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"128.83\" y=\"218\" text-anchor=\"middle\" font-weight=\"400\">20</text><path d=\"M194.67 37V200\" stroke=\"#dde7ec\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"194.67\" y=\"218\" text-anchor=\"middle\" font-weight=\"400\">40</text><path d=\"M260.5 37V200\" stroke=\"#dde7ec\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"260.5\" y=\"218\" text-anchor=\"middle\" font-weight=\"400\">60</text><path d=\"M326.33 37V200\" stroke=\"#dde7ec\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"326.33\" y=\"218\" text-anchor=\"middle\" font-weight=\"400\">80</text><path d=\"M392.17 37V200\" stroke=\"#dde7ec\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"392.17\" y=\"218\" text-anchor=\"middle\" font-weight=\"400\">100</text><path d=\"M458.0 37V200\" stroke=\"#dde7ec\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"458.0\" y=\"218\" text-anchor=\"middle\" font-weight=\"400\">120</text><path d=\"M63 200.0H458\" stroke=\"#d0dde4\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"55\" y=\"204.0\" text-anchor=\"end\" font-weight=\"400\">0</text><path d=\"M63 159.25H458\" stroke=\"#d0dde4\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"55\" y=\"163.25\" text-anchor=\"end\" font-weight=\"400\">18</text><path d=\"M63 118.5H458\" stroke=\"#d0dde4\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"55\" y=\"122.5\" text-anchor=\"end\" font-weight=\"400\">36</text><path d=\"M63 77.75H458\" stroke=\"#d0dde4\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"55\" y=\"81.75\" text-anchor=\"end\" font-weight=\"400\">54</text><path d=\"M63 37.0H458\" stroke=\"#d0dde4\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"55\" y=\"41.0\" text-anchor=\"end\" font-weight=\"400\">72</text><path d=\"M63 37V200H458\" stroke=\"#284e61\" stroke-width=\"1.6\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><path d=\"M63.0 200.0L128.83 118.5L194.67 77.75L260.5 57.38L326.33 47.19L392.17 41.98L458.0 39.49\" stroke=\"#006965\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><circle cx=\"63.0\" cy=\"200.0\" r=\"3\" fill=\"#006965\"/><circle cx=\"128.83\" cy=\"118.5\" r=\"3\" fill=\"#006965\"/><circle cx=\"194.67\" cy=\"77.75\" r=\"3\" fill=\"#006965\"/><circle cx=\"260.5\" cy=\"57.38\" r=\"3\" fill=\"#006965\"/><circle cx=\"326.33\" cy=\"47.19\" r=\"3\" fill=\"#006965\"/><circle cx=\"392.17\" cy=\"41.98\" r=\"3\" fill=\"#006965\"/><circle cx=\"458.0\" cy=\"39.49\" r=\"3\" fill=\"#006965\"/><path d=\"M65 264h29\" stroke=\"#006965\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"100\" y=\"268\" text-anchor=\"start\" font-weight=\"700\">20 °C</text></g></svg><figcaption>Messpunkte mit Verbindungslinien zur Orientierung.</figcaption></figure><p>Die Kurve steigt immer flacher an. In den ersten 20 s kommen 36 mL hinzu, in den nächsten 20 s nur noch 18 mL. Die Steigung und damit die Gasbildungsrate nehmen ab.</p></div></details>",
        "refs": [
          "M1"
        ]
      },
      {
        "id": "gg-t01-b",
        "title": "b) Geschwindigkeit bestimmen",
        "afb": 2,
        "prompt": "Berechne für die ersten 20 s die mittlere Bildungsrate des Sauerstoffs in mol/(L·s), bezogen auf das Lösungsvolumen. Ermittle daraus die mittlere Abnahmerate von H₂O₂ als positiven Betrag.",
        "rubric": [
          [
            1,
            "Volumen umgerechnet"
          ],
          [
            1,
            "Stoffmenge O₂"
          ],
          [
            1,
            "Bezug auf das Lösungsvolumen"
          ],
          [
            1,
            "Zeitintervall und Rate mit Einheit"
          ],
          [
            1,
            "Stöchiometriefaktor zwei"
          ],
          [
            1,
            "Abnahmerate H₂O₂ mit Einheit"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu b</summary><div><p>36 mL = 0,036 L. Es entstehen n(O₂) = 0,036 L / (24,0 L/mol) = 1,50 · 10⁻³ mol. Pro Liter Lösung und Sekunde sind das 1,50 · 10⁻³ mol / (0,0500 L · 20 s) = 1,50 · 10⁻³ mol/(L·s). Je mol O₂ werden zwei mol H₂O₂ verbraucht. Der Betrag der Abnahmerate beträgt also 3,00 · 10⁻³ mol/(L·s).</p></div></details>",
        "refs": [
          "M1"
        ]
      },
      {
        "id": "gg-t01-c",
        "title": "c) Zwei Einflüsse erklären",
        "afb": 2,
        "prompt": "Erkläre die abnehmende Geschwindigkeit in M1 und den schnelleren Start in M2 auf Teilchenebene.",
        "rubric": [
          [
            1,
            "Sinkende Konzentration"
          ],
          [
            1,
            "Seltenere Begegnungen mit dem Katalysator"
          ],
          [
            1,
            "Größere mittlere Bewegungsenergie bei höherer Temperatur"
          ],
          [
            1,
            "Größerer Anteil wirksamer Zusammenstöße"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu c</summary><div><p>Mit sinkender H₂O₂-Konzentration treffen pro Zeit weniger H₂O₂-Moleküle auf die aktiven Stellen des Katalysators. Bei höherer Temperatur bewegen sich Teilchen im Mittel schneller. Vor allem erreicht ein größerer Anteil der Zusammenstöße die für den Reaktionsweg erforderliche Aktivierungsenergie. Bei geeigneter Orientierung können mehr dieser Begegnungen zur Reaktion führen.</p></div></details>",
        "refs": [
          "M1",
          "M2"
        ]
      },
      {
        "id": "gg-t01-d",
        "title": "d) Die Vermutung prüfen",
        "afb": 3,
        "prompt": "Beurteile die Vermutung aus M2. Entwickle eine Kontrolle, mit der sich ein Temperatureffekt auf die gemessenen Gasvolumina ausschließen lässt.",
        "rubric": [
          [
            1,
            "Gleiche Stoffmenge in halber Zeit"
          ],
          [
            1,
            "Gleicher Endwert aus Eduktmenge begründet"
          ],
          [
            1,
            "Vollständige Umsetzung in beiden Ansätzen abwarten"
          ],
          [
            1,
            "Gleiche Gastemperatur und gleicher Druck vor Ablesen"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu d</summary><div><p>Für die ersten 36 mL halbiert sich die benötigte Zeit. Die mittlere Rate bis zu diesem Umsatz verdoppelt sich. Die gleiche Anfangsmenge H₂O₂ liefert bei vollständigem Umsatz nach der Gleichung jeweils dieselbe Stoffmenge O₂. Lasse beide Ansätze ausreagieren und bringe das jeweils vollständig aufgefangene Gas vor dem Vergleich auf dieselbe Temperatur und denselben Druck. So vergleichst du beide Endvolumina ohne den Einfluss der Wärmeausdehnung. Erwartet werden jeweils 72,0 mL.</p></div></details>",
        "refs": [
          "M1",
          "M2"
        ]
      }
    ]
  },
  {
    "code": "T02",
    "id": "gg-t02",
    "title": "Gleichgewicht trotz Austausch",
    "focus": "Modellversuch · Hin- und Rückreaktion",
    "intro": "Zwei Gefäße tauschen bei jedem Durchgang Wasser aus. Können die Füllstände konstant bleiben, obwohl weiter Wasser fließt?",
    "chapters": [
      "grundlagen"
    ],
    "time": 45,
    "materials": [
      [
        "M1",
        "Ein Durchgang",
        "<p>In A sind anfangs 90 mL Wasser, in B ist kein Wasser. Entnimm gleichzeitig 20 % des Inhalts von A und 10 % des Inhalts von B. Gib die entnommenen Portionen jeweils ins andere Gefäß. Wiederhole den Vorgang mit den neuen Füllständen. Rechne ohne Rundung.</p><figure class=\"gg-fig\"><svg viewBox=\"0 0 480 179\" role=\"img\" aria-label=\"Pro Runde werden die beiden Portionen aus den Füllständen zu Beginn dieser Runde bestimmt.\" xmlns=\"http://www.w3.org/2000/svg\"><g font-family=\"Arial, sans-serif\" font-size=\"13\" fill=\"#163545\" text-anchor=\"middle\"><path d=\"M25 25V144H131V25M349 25V144H455V25\" stroke=\"#284e61\" stroke-width=\"1.6\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><rect x=\"26\" y=\"46\" width=\"104\" height=\"97\" fill=\"#92d7d4\"/><text x=\"78\" y=\"100\" text-anchor=\"middle\" font-weight=\"700\">90 mL</text><text x=\"402\" y=\"100\" text-anchor=\"middle\" font-weight=\"400\">0 mL</text><text x=\"78\" y=\"164\" text-anchor=\"middle\" font-weight=\"400\">A</text><text x=\"402\" y=\"164\" text-anchor=\"middle\" font-weight=\"400\">B</text><path d=\"M148 58H332l-9 -6m9 6l-9 6M332 115H148l9 -6m-9 6l9 6\" stroke=\"#284e61\" stroke-width=\"1.6\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"240\" y=\"48\" text-anchor=\"middle\" font-weight=\"400\">20 % von A</text><text x=\"240\" y=\"105\" text-anchor=\"middle\" font-weight=\"400\">10 % von B</text></g></svg><figcaption>Pro Runde werden die beiden Portionen aus den Füllständen zu Beginn dieser Runde bestimmt.</figcaption></figure>"
      ],
      [
        "M2",
        "Ein späterer Zustand",
        "<p>Nach vielen Durchgängen liest eine Gruppe in A 30,0 mL und in B 60,0 mL ab. Die Gefäße sind auf 0,1 mL ablesbar. Ein Schüler behauptet, die Rückreaktion müsse jetzt doppelt so schnell sein wie die Hinreaktion.</p>"
      ]
    ],
    "parts": [
      {
        "id": "gg-t02-a",
        "title": "a) Den Versuch auswerten",
        "afb": 1,
        "prompt": "Führe zwei Runden mit zwei Messzylindern und zwei Pipetten durch oder simuliere die Übertragung rechnerisch. Lies vor jeder Übertragung beide Füllstände ab. Halte jeweils beide übertragenen Volumina und die neuen Füllstände tabellarisch fest. Nenne zwei Kennzeichen des dynamischen chemischen Gleichgewichts.",
        "rubric": [
          [
            1,
            "Übertragungen Runde eins"
          ],
          [
            1,
            "Füllstände Runde eins"
          ],
          [
            1,
            "Übertragungen Runde zwei"
          ],
          [
            1,
            "Füllstände Runde zwei"
          ],
          [
            1,
            "Konstante Konzentrationen"
          ],
          [
            1,
            "Fortlaufende Reaktionen mit gleichen Raten"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu a</summary><div><div class=\"table-wrap\"><table><caption>Alle Angaben in mL</caption><thead><tr><th scope=\"col\">Runde</th><th scope=\"col\">A → B</th><th scope=\"col\">B → A</th><th scope=\"col\">A danach</th><th scope=\"col\">B danach</th></tr></thead><tbody><tr><th scope=\"row\">1</th><td>18</td><td>0</td><td>72</td><td>18</td></tr><tr><th scope=\"row\">2</th><td>14,4</td><td>1,8</td><td>59,4</td><td>30,6</td></tr></tbody></table></div><p>In Runde zwei bleiben in A also 72 − 14,4 + 1,8 = 59,4 mL. Im dynamischen Gleichgewicht bleiben die Konzentrationen bei unveränderten Bedingungen konstant. Hin- und Rückreaktion laufen gleich schnell weiter.</p></div></details>",
        "refs": [
          "M1"
        ]
      },
      {
        "id": "gg-t02-b",
        "title": "b) Modell und Reaktion vergleichen",
        "afb": 2,
        "prompt": "Ordne die Füllstände und die pro Runde übertragenen Volumina den Größen bei A ⇌ B zu. Erkläre, wie sich die beiden Reaktionsgeschwindigkeiten vom Start bis zum Gleichgewicht verändern.",
        "rubric": [
          [
            1,
            "Füllstände als Stoffmengen"
          ],
          [
            1,
            "Transfer pro Runde als Geschwindigkeitsmaß"
          ],
          [
            1,
            "Anfangs keine Rückreaktion"
          ],
          [
            1,
            "Hinrate sinkt"
          ],
          [
            1,
            "Rückrate steigt"
          ],
          [
            1,
            "Angleichung bei von null verschiedenen Raten"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu b</summary><div><p>Die Füllstände stehen für Stoffmengen, bei festem Reaktionsvolumen damit auch für Konzentrationen. Die übertragenen Volumina je Runde entsprechen umgesetzten Mengen je Zeit. Anfänglich ist nur A vorhanden. Mit abnehmendem A-Bestand sinkt die Hinrate. Die zunächst verschwindende Rückrate nimmt mit wachsendem B-Bestand zu. Im Gleichgewicht sind beide gleich groß und positiv.</p></div></details>",
        "refs": [
          "M1"
        ]
      },
      {
        "id": "gg-t02-c",
        "title": "c) Die Behauptung prüfen",
        "afb": 2,
        "prompt": "Überprüfe die Behauptung in M2 rechnerisch. Erläutere, was die Genauigkeit der Messung für deine Schlussfolgerung bedeutet.",
        "rubric": [
          [
            1,
            "Hintransfer berechnet"
          ],
          [
            1,
            "Rücktransfer berechnet"
          ],
          [
            1,
            "Mengen und Raten unterschieden"
          ],
          [
            1,
            "Grenze der Ablesung"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu c</summary><div><p>0,20 · 30,0 mL = 6,0 mL und 0,10 · 60,0 mL = 6,0 mL. Beide Richtungen übertragen gleich viel pro Runde. Der doppelte Bestand in B bedeutet keine doppelte Rate. Die Messwerte passen zum Gleichgewicht. Sehr kleine Abweichungen bleiben bei der angegebenen Auflösung unentdeckt.</p></div></details>",
        "refs": [
          "M2"
        ]
      },
      {
        "id": "gg-t02-d",
        "title": "d) Eine Störung untersuchen",
        "afb": 3,
        "prompt": "Verschiebe bei den Füllständen aus M2 einmalig 9 mL aus B nach A. Entwickle eine Vorhersage für die nächste Runde und das spätere Verhältnis der Füllstände. Nenne eine Grenze des Modells.",
        "rubric": [
          [
            1,
            "Neuer Start 39 und 51 mL"
          ],
          [
            1,
            "Netto 2,7 mL von A nach B"
          ],
          [
            1,
            "Grenzverhältnis aus gleichem Austausch"
          ],
          [
            1,
            "Begründete Modellgrenze"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu d</summary><div><p>Nun liegen 39 und 51 mL vor. 7,8 mL fließen nach B und 5,1 mL zurück, netto also 2,7 mL nach B. Für gleiche Übertragungen gilt 0,20 · V(A) = 0,10 · V(B). Damit nähert sich V(A) : V(B) wieder 1 : 2. Die Übertragung in getrennten Runden bildet die fortlaufenden, statistisch verteilten Teilchenreaktionen nur vereinfacht ab. Auch der fehlende Stoffumbau ist eine sinnvolle Grenze.</p></div></details>",
        "refs": [
          "M1",
          "M2"
        ]
      }
    ]
  },
  {
    "code": "T03",
    "id": "gg-t03",
    "title": "Wie viel Ester entsteht?",
    "focus": "Stoffbilanz · Massenwirkungsgesetz",
    "intro": "Eine frühe Analyse und zwei späte Proben liefern unterschiedliche Werte. Welche eignen sich für die Planung eines zweiten Ansatzes?",
    "chapters": [
      "grundlagen",
      "mwg"
    ],
    "time": 45,
    "materials": [
      [
        "M1",
        "Proben aus einem verschlossenen Ansatz",
        "<p>Modellversuch bei konstantem T und V. Säure und Methanol starten mit je 0,84 mol/L, Ester und Wasser fehlen. Eine Analysenmethode erfasst selektiv die verbliebene Methansäure. Die Unsicherheit jedes Konzentrationswertes beträgt ±0,01 mol/L.</p><p class=\"equation\">HCOOH + CH₃OH ⇌ HCOOCH₃ + H₂O</p><div class=\"table-wrap\"><table><caption>Synthetische Messreihe</caption><thead><tr><th scope=\"col\">Zeit / min</th><th scope=\"col\">0</th><th scope=\"col\">4</th><th scope=\"col\">8</th><th scope=\"col\">16</th><th scope=\"col\">32</th><th scope=\"col\">48</th></tr></thead><tbody><tr><th scope=\"row\">c(Säure) / (mol/L)</th><td>0,84</td><td>0,55</td><td>0,39</td><td>0,31</td><td>0,30</td><td>0,30</td></tr></tbody></table></div>"
      ],
      [
        "M2",
        "Planung eines zweiten Ansatzes",
        "<p>Ein neuer Ansatz enthält anfangs jeweils 0,700 mol/L Methansäure und Methanol. Ester und Wasser fehlen. Das Gemisch bleibt homogen. Die Temperatur ist dieselbe wie in M1. Die Arbeitsgruppe möchte den Anteil umgesetzter Säure erhöhen.</p>"
      ]
    ],
    "parts": [
      {
        "id": "gg-t03-a",
        "title": "a) Verlauf beschreiben",
        "afb": 1,
        "prompt": "Beschreibe die Entwicklung der Säurekonzentration in M1 unter Berücksichtigung der Messunsicherheit. Nenne die Kennzeichen des dynamischen Gleichgewichts auf Stoff- und Teilchenebene.",
        "rubric": [
          [
            1,
            "Anfangstrend mit zwei Messwerten"
          ],
          [
            1,
            "Abflachen und Plateau mit Zeiten"
          ],
          [
            1,
            "Messunsicherheit für die zeitliche Abgrenzung berücksichtigt"
          ],
          [
            1,
            "Makroskopische Konstanz genannt"
          ],
          [
            2,
            "Fortlaufende Hin- und Rückreaktion (1), gleiche mittlere Raten (1)"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu a</summary><div><p>Bis Minute 8 sinkt c(Säure) stark von 0,84 auf 0,39 mol/L, danach langsamer. Bei 32 und 48 min liegt sie bei 0,30 mol/L. Bereits der Wert bei 16 min ist im Rahmen der Unsicherheit mit dem Plateau vereinbar. Die Konzentrationen bleiben makroskopisch konstant. Auf Teilchenebene laufen Hin- und Rückreaktion mit gleichen, von null verschiedenen mittleren Raten weiter. Die Messreihe zeigt nur, ab wann ein Plateau im Rahmen der Messunsicherheit erkennbar ist.</p></div></details>",
        "refs": [
          "M1"
        ]
      },
      {
        "id": "gg-t03-b",
        "title": "b) Gleichgewicht quantifizieren",
        "afb": 2,
        "prompt": "Berechne aus den letzten beiden Messpunkten alle Gleichgewichtskonzentrationen und K<sub>c</sub>. Erläutere, weshalb Wasser im MWG berücksichtigt wird.",
        "rubric": [
          [
            1,
            "Stoffbilanz mit 1 : 1 : 1 : 1"
          ],
          [
            1,
            "Vier Gleichgewichtskonzentrationen mit Einheit"
          ],
          [
            1,
            "Vollständiger MWG-Ausdruck"
          ],
          [
            1,
            "K<sub>c</sub> = 3,24, ohne Einheit in dieser Konvention"
          ],
          [
            1,
            "Rolle des Wassers begründet"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu b</summary><div><p>Die beiden letzten Messpunkte liefern c(Säure) = 0,30 mol/L. Aus 0,84 − 0,30 = 0,54 mol/L Umsatz folgen je 0,30 mol/L Säure und Methanol sowie je 0,54 mol/L Ester und Wasser. K<sub>c</sub> = c(Ester) · c(Wasser) / [c(Säure) · c(Methanol)] = (0,54 mol/L)²/(0,30 mol/L)² = 3,24. Die Einheiten kürzen sich. Wasser entsteht im homogenen Gemisch und seine Konzentration ändert sich.</p></div></details>",
        "refs": [
          "M1"
        ]
      },
      {
        "id": "gg-t03-c",
        "title": "c) Vom Zahlenwert zur Zusammensetzung",
        "afb": 2,
        "prompt": "Berechne die zu erwartenden Konzentrationen aller vier Stoffe in M2 im Gleichgewicht. Verwende bei Bedarf K<sub>c</sub> = 3,24.",
        "rubric": [
          [
            1,
            "Umsatz als Unbekannte"
          ],
          [
            1,
            "Beide Restkonzentrationen"
          ],
          [
            1,
            "Gleichung mit K<sub>c</sub>"
          ],
          [
            1,
            "Physikalisch sinnvolle Wurzel"
          ],
          [
            1,
            "Vier Werte mit Einheit"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu c</summary><div><p>Sei x die gebildete Esterkonzentration in mol/L als Zahlenwert. Dann beträgt die Wasserkonzentration ebenfalls x, beide Edukte haben den Zahlenwert 0,700 − x. Es gilt 3,24 = x²/(0,700 − x)². Da Konzentrationen positiv sind, folgt x/(0,700 − x) = 1,80. Auflösen ergibt 2,80x = 1,26 und damit x = 0,450. Es entstehen je 0,450 mol/L Ester und Wasser. Von Säure und Alkohol bleiben je 0,250 mol/L.</p></div></details>",
        "refs": [
          "M1",
          "M2"
        ]
      },
      {
        "id": "gg-t03-d",
        "title": "d) Eine Rezeptur prüfen",
        "afb": 3,
        "prompt": "Eine Gruppe erwartet durch gemeinsames Verdoppeln beider Anfangskonzentrationen in M2 einen höheren prozentualen Säureumsatz. Beurteile die Erwartung mithilfe des MWG und schlage eine wirksame Änderung vor. Das Konzentrationsmodell soll weiter gelten.",
        "rubric": [
          [
            1,
            "Umsatz als Anteil verstanden"
          ],
          [
            1,
            "Skalierung in Zähler und Nenner"
          ],
          [
            1,
            "Urteil bei gleicher Temperatur"
          ],
          [
            1,
            "Wirksame Alternative mit Begründung"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu d</summary><div><p>Beim Verdoppeln aller Gleichgewichtskonzentrationen vervierfachen sich Zähler und Nenner. Der Quotient bleibt 3,24 und die Stoffbilanz stimmt auch im verdoppelten Ansatz. Der Umsatz bleibt 0,450/0,700 = 0,900/1,400 ≈ 64,3 %. Erhöhe nur die Methanolkonzentration. Bei gleichem Säureumsatz wäre dann der Nenner größer. Bis zur erneuten Einstellung des Gleichgewichts wird weitere Säure umgesetzt. Auch eine selektive Produktentnahme ist geeignet.</p></div></details>",
        "refs": [
          "M2"
        ]
      }
    ]
  },
  {
    "code": "T04",
    "id": "gg-t04",
    "title": "Was geschah im Gasgefäß?",
    "focus": "Diagramme · Druck und Temperatur",
    "intro": "Ein Protokoll enthält zwei Messreihen zum selben Gasgemisch. Rekonstruiere die beiden Eingriffe und unterscheide die schnelle Änderung vom anschließenden Stoffumsatz.",
    "chapters": [
      "mwg",
      "le-chatelier"
    ],
    "time": 45,
    "materials": [
      [
        "M1",
        "Versuch I · Konzentrationsverlauf",
        "<p>In zwei getrennten Versuchen liegt anfangs dasselbe ideale Gasgemisch im Gleichgewicht vor. Es gilt 2 A(g) ⇌ A₂(g). Es wurde jeweils entweder bei konstanter Temperatur das Volumen verändert oder bei festem Volumen erwärmt. Es findet kein Stoffaustausch mit der Umgebung statt. Beide Eingriffe erfolgen bei t = 2. Die letzten Werte kennzeichnen jeweils das neue Gleichgewicht.</p><div class=\"exam-plot\"></div><div class=\"table-wrap\"><table><caption>Versuch I · Modellkonzentrationen in mol/L</caption><thead><tr><th scope=\"col\">Zeitpunkt</th><th scope=\"col\">c(A)</th><th scope=\"col\">c(A₂)</th></tr></thead><tbody><tr><th scope=\"row\">vorher</th><td>0,20</td><td>0,20</td></tr><tr><th scope=\"row\">direkt danach</th><td>0,40</td><td>0,40</td></tr><tr><th scope=\"row\">Endwert</th><td>0,30</td><td>0,45</td></tr></tbody></table></div>"
      ],
      [
        "M2",
        "Versuch II · Konzentrationsverlauf",
        "<figure class=\"gg-fig\"><svg viewBox=\"0 0 480 280\" role=\"img\" aria-label=\"Bei t = 2 kein Sprung. A steigt von 0,20 auf 0,30 mol/L, A₂ fällt von 0,20 auf 0,15 mol/L.\" xmlns=\"http://www.w3.org/2000/svg\"><g font-family=\"Arial, sans-serif\" font-size=\"13\" fill=\"#163545\" text-anchor=\"middle\"><text x=\"12\" y=\"18\" text-anchor=\"start\" font-weight=\"700\">c in mol/L</text><text x=\"460\" y=\"242\" text-anchor=\"end\" font-weight=\"700\">t in Modelleinheiten</text><path d=\"M63.0 37V200\" stroke=\"#dde7ec\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"63.0\" y=\"218\" text-anchor=\"middle\" font-weight=\"400\">0</text><path d=\"M112.38 37V200\" stroke=\"#dde7ec\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"112.38\" y=\"218\" text-anchor=\"middle\" font-weight=\"400\">1</text><path d=\"M161.75 37V200\" stroke=\"#dde7ec\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"161.75\" y=\"218\" text-anchor=\"middle\" font-weight=\"400\">2</text><path d=\"M211.12 37V200\" stroke=\"#dde7ec\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"211.12\" y=\"218\" text-anchor=\"middle\" font-weight=\"400\">3</text><path d=\"M260.5 37V200\" stroke=\"#dde7ec\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"260.5\" y=\"218\" text-anchor=\"middle\" font-weight=\"400\">4</text><path d=\"M309.88 37V200\" stroke=\"#dde7ec\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"309.88\" y=\"218\" text-anchor=\"middle\" font-weight=\"400\">5</text><path d=\"M359.25 37V200\" stroke=\"#dde7ec\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"359.25\" y=\"218\" text-anchor=\"middle\" font-weight=\"400\">6</text><path d=\"M408.62 37V200\" stroke=\"#dde7ec\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"408.62\" y=\"218\" text-anchor=\"middle\" font-weight=\"400\">7</text><path d=\"M458.0 37V200\" stroke=\"#dde7ec\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"458.0\" y=\"218\" text-anchor=\"middle\" font-weight=\"400\">8</text><path d=\"M63 200.0H458\" stroke=\"#d0dde4\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"55\" y=\"204.0\" text-anchor=\"end\" font-weight=\"400\">0</text><path d=\"M63 176.71H458\" stroke=\"#d0dde4\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"55\" y=\"180.71\" text-anchor=\"end\" font-weight=\"400\">0,05</text><path d=\"M63 153.43H458\" stroke=\"#d0dde4\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"55\" y=\"157.43\" text-anchor=\"end\" font-weight=\"400\">0,1</text><path d=\"M63 130.14H458\" stroke=\"#d0dde4\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"55\" y=\"134.14\" text-anchor=\"end\" font-weight=\"400\">0,15</text><path d=\"M63 106.86H458\" stroke=\"#d0dde4\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"55\" y=\"110.86\" text-anchor=\"end\" font-weight=\"400\">0,2</text><path d=\"M63 83.57H458\" stroke=\"#d0dde4\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"55\" y=\"87.57\" text-anchor=\"end\" font-weight=\"400\">0,25</text><path d=\"M63 60.29H458\" stroke=\"#d0dde4\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"55\" y=\"64.28999999999999\" text-anchor=\"end\" font-weight=\"400\">0,3</text><path d=\"M63 37.0H458\" stroke=\"#d0dde4\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"55\" y=\"41.0\" text-anchor=\"end\" font-weight=\"400\">0,35</text><path d=\"M63 37V200H458\" stroke=\"#284e61\" stroke-width=\"1.6\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><path d=\"M161.75 37V200\" stroke=\"#93581d\" stroke-width=\"1.8\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"3 4\"/><path d=\"M63.0 106.86L161.75 106.86L211.12 83.57L260.5 72.39L309.88 65.87L408.62 60.29L458.0 60.29\" stroke=\"#006965\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><circle cx=\"63.0\" cy=\"106.86\" r=\"3\" fill=\"#006965\"/><circle cx=\"161.75\" cy=\"106.86\" r=\"3\" fill=\"#006965\"/><circle cx=\"211.12\" cy=\"83.57\" r=\"3\" fill=\"#006965\"/><circle cx=\"260.5\" cy=\"72.39\" r=\"3\" fill=\"#006965\"/><circle cx=\"309.88\" cy=\"65.87\" r=\"3\" fill=\"#006965\"/><circle cx=\"408.62\" cy=\"60.29\" r=\"3\" fill=\"#006965\"/><circle cx=\"458.0\" cy=\"60.29\" r=\"3\" fill=\"#006965\"/><path d=\"M65 264h29\" stroke=\"#006965\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"100\" y=\"268\" text-anchor=\"start\" font-weight=\"700\">A</text><path d=\"M63.0 106.86L161.75 106.86L211.12 118.5L260.5 124.09L309.88 127.35L408.62 130.14L458.0 130.14\" stroke=\"#b14a16\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"8 4\"/><circle cx=\"63.0\" cy=\"106.86\" r=\"3\" fill=\"#b14a16\"/><circle cx=\"161.75\" cy=\"106.86\" r=\"3\" fill=\"#b14a16\"/><circle cx=\"211.12\" cy=\"118.5\" r=\"3\" fill=\"#b14a16\"/><circle cx=\"260.5\" cy=\"124.09\" r=\"3\" fill=\"#b14a16\"/><circle cx=\"309.88\" cy=\"127.35\" r=\"3\" fill=\"#b14a16\"/><circle cx=\"408.62\" cy=\"130.14\" r=\"3\" fill=\"#b14a16\"/><circle cx=\"458.0\" cy=\"130.14\" r=\"3\" fill=\"#b14a16\"/><path d=\"M203 264h29\" stroke=\"#b14a16\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"8 4\"/><text x=\"238\" y=\"268\" text-anchor=\"start\" font-weight=\"700\">A₂</text></g></svg><figcaption>Gerundete Modellwerte. Die senkrechte Markierung zeigt den Eingriff.</figcaption></figure><p>Im Protokoll steht die Vermutung, beide Versuche ergäben denselben Gleichgewichtszustand, weil c(A) am Ende übereinstimmt.</p>"
      ]
    ],
    "parts": [
      {
        "id": "gg-t04-a",
        "title": "a) Befunde beschreiben",
        "afb": 1,
        "prompt": "Beschreibe die Konzentrationsverläufe in M1 und M2 einschließlich der unmittelbaren Änderungen. Gib für Versuch I das Verhältnis der Beträge der Konzentrationsänderungen nach dem Sprung an.",
        "rubric": [
          [
            1,
            "Sprung beider Größen mit Werten"
          ],
          [
            1,
            "Beide Verläufe und Endwerte"
          ],
          [
            1,
            "Änderungsverhältnis erkannt"
          ],
          [
            1,
            "Versuch II ohne Sprung beschrieben"
          ],
          [
            1,
            "Verläufe und Endwerte von II"
          ],
          [
            1,
            "Zeitliche Konstanz am jeweiligen Endniveau"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu a</summary><div><p>Beide Konzentrationen springen von 0,20 auf 0,40 mol/L. Danach sinkt c(A) stetig auf 0,30 mol/L. Gleichzeitig steigt c(A₂) auf 0,45 mol/L. Die nachfolgenden Änderungen stehen betragsmäßig im Verhältnis 2 : 1. In II springen die Konzentrationen zunächst nicht. Danach steigt c(A) auf 0,30 mol/L und c(A₂) fällt auf 0,15 mol/L. An beiden Endniveaus bleiben die makroskopischen Konzentrationen bei konstanten Bedingungen zeitlich konstant.</p></div></details>",
        "refs": [
          "M1",
          "M2"
        ]
      },
      {
        "id": "gg-t04-b",
        "title": "b) Konstanten bestimmen",
        "afb": 2,
        "prompt": "Berechne K<sub>c</sub> vor dem Eingriff sowie an den Endpunkten der Versuche I und II. Ordne beiden Versuchen den Eingriff zu.",
        "rubric": [
          [
            1,
            "Ausdruck und Ausgangswert"
          ],
          [
            1,
            "Endwert I mit Einheit"
          ],
          [
            1,
            "Endwert II mit Einheit"
          ],
          [
            1,
            "Versuch I aus Sprung und K<sub>c</sub> identifiziert"
          ],
          [
            1,
            "Versuch II aus K<sub>c</sub> und Verlauf identifiziert"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu b</summary><div><p>K<sub>c</sub> = c(A₂)/c(A)². Zunächst 0,20/0,20² = 5,0 L/mol. I: 0,45/0,30² = 5,0 L/mol. Die gleichzeitige Verdopplung beider Konzentrationen und der gleiche K<sub>c</sub>-Wert passen zur isothermen Halbierung des Volumens. II: 0,15/0,30² ≈ 1,67 L/mol. Keine sofortigen Konzentrationssprünge und ein geändertes K<sub>c</sub> passen bei festem Volumen zur Erwärmung nach M1.</p></div></details>",
        "refs": [
          "M1",
          "M2"
        ]
      },
      {
        "id": "gg-t04-c",
        "title": "c) Thermischen Charakter ableiten",
        "afb": 2,
        "prompt": "Leite den thermischen Charakter der Dimerbildung ab. Erkläre die Wirkung eines Katalysators auf die Einstellung und Lage des Gleichgewichts. Prüfe die Vermutung aus M2.",
        "rubric": [
          [
            1,
            "Richtung mit Messwert belegt"
          ],
          [
            1,
            "Exotherme Dimerbildung abgeleitet"
          ],
          [
            1,
            "Beschleunigung beider Richtungen"
          ],
          [
            1,
            "Unveränderte Endwerte"
          ],
          [
            1,
            "Vermutung mit zweiter Messgröße widerlegt"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu c</summary><div><p>Nach dem Erwärmen sinkt c(A₂) von 0,20 auf 0,15 mol/L, während c(A) steigt. Bei höherer Temperatur ist damit die endotherme Richtung begünstigt, hier der Zerfall des Dimers. Die Dimerbildung ist exotherm. Der Katalysator beschleunigt beide Richtungen und ändert das neue Plateau bei festgehaltener Temperatur nicht. Die Vermutung ist falsch. Bei gleichem c(A) unterscheiden sich c(A₂) mit 0,45 und 0,15 mol/L sowie die Werte von K<sub>c</sub>.</p></div></details>",
        "refs": [
          "M1",
          "M2"
        ]
      },
      {
        "id": "gg-t04-d",
        "title": "d) Vom Konzentrations- zum Ratendiagramm",
        "afb": 3,
        "prompt": "Skizziere für Versuch I die Geschwindigkeiten der beiden Reaktionen über die Zeit und begründe den Verlauf. Im Modell ist die Hinrate proportional zu c(A)² und die Rückrate proportional zu c(A₂). Vergleiche die Raten jeweils bezogen auf den Reaktionsumsatz.",
        "rubric": [
          [
            1,
            "Gleiche Ausgangsraten und Achsen"
          ],
          [
            1,
            "Sprünge um Faktor vier und zwei"
          ],
          [
            1,
            "Gegenläufige Annäherung"
          ],
          [
            1,
            "Neues gemeinsames Niveau oberhalb des alten begründet"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu d</summary><div><figure class=\"gg-fig\"><svg viewBox=\"0 0 480 280\" role=\"img\" aria-label=\"Schematische Raten. Die gestrichelte Kurve liegt am Anfang und Ende auf der durchgezogenen.\" xmlns=\"http://www.w3.org/2000/svg\"><g font-family=\"Arial, sans-serif\" font-size=\"13\" fill=\"#163545\" text-anchor=\"middle\"><text x=\"12\" y=\"18\" text-anchor=\"start\" font-weight=\"700\">Rate relativ zum Start</text><text x=\"460\" y=\"242\" text-anchor=\"end\" font-weight=\"700\">t in Modelleinheiten</text><path d=\"M63.0 37V200\" stroke=\"#dde7ec\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"63.0\" y=\"218\" text-anchor=\"middle\" font-weight=\"400\">0</text><path d=\"M112.38 37V200\" stroke=\"#dde7ec\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"112.38\" y=\"218\" text-anchor=\"middle\" font-weight=\"400\">1</text><path d=\"M161.75 37V200\" stroke=\"#dde7ec\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"161.75\" y=\"218\" text-anchor=\"middle\" font-weight=\"400\">2</text><path d=\"M211.12 37V200\" stroke=\"#dde7ec\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"211.12\" y=\"218\" text-anchor=\"middle\" font-weight=\"400\">3</text><path d=\"M260.5 37V200\" stroke=\"#dde7ec\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"260.5\" y=\"218\" text-anchor=\"middle\" font-weight=\"400\">4</text><path d=\"M309.88 37V200\" stroke=\"#dde7ec\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"309.88\" y=\"218\" text-anchor=\"middle\" font-weight=\"400\">5</text><path d=\"M359.25 37V200\" stroke=\"#dde7ec\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"359.25\" y=\"218\" text-anchor=\"middle\" font-weight=\"400\">6</text><path d=\"M408.62 37V200\" stroke=\"#dde7ec\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"408.62\" y=\"218\" text-anchor=\"middle\" font-weight=\"400\">7</text><path d=\"M458.0 37V200\" stroke=\"#dde7ec\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"458.0\" y=\"218\" text-anchor=\"middle\" font-weight=\"400\">8</text><path d=\"M63 200.0H458\" stroke=\"#d0dde4\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"55\" y=\"204.0\" text-anchor=\"end\" font-weight=\"400\">0</text><path d=\"M63 167.4H458\" stroke=\"#d0dde4\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"55\" y=\"171.4\" text-anchor=\"end\" font-weight=\"400\">1</text><path d=\"M63 134.8H458\" stroke=\"#d0dde4\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"55\" y=\"138.8\" text-anchor=\"end\" font-weight=\"400\">2</text><path d=\"M63 102.2H458\" stroke=\"#d0dde4\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"55\" y=\"106.2\" text-anchor=\"end\" font-weight=\"400\">3</text><path d=\"M63 69.6H458\" stroke=\"#d0dde4\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"55\" y=\"73.6\" text-anchor=\"end\" font-weight=\"400\">4</text><path d=\"M63 37.0H458\" stroke=\"#d0dde4\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"55\" y=\"41.0\" text-anchor=\"end\" font-weight=\"400\">5</text><path d=\"M63 37V200H458\" stroke=\"#284e61\" stroke-width=\"1.6\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><path d=\"M161.75 37V200\" stroke=\"#93581d\" stroke-width=\"1.8\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"3 4\"/><path d=\"M63.0 167.4L161.75 167.4L161.75 69.6L211.12 104.68L260.5 117.59L309.88 122.67L408.62 126.65L458.0 126.65\" stroke=\"#006965\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><path d=\"M65 264h29\" stroke=\"#006965\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"100\" y=\"268\" text-anchor=\"start\" font-weight=\"700\">Hinreaktion</text><path d=\"M63.0 167.4L161.75 167.4L161.75 134.8L211.12 130.07L260.5 128.12L309.88 127.3L408.62 126.65L458.0 126.65\" stroke=\"#b14a16\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"8 4\"/><path d=\"M203 264h29\" stroke=\"#b14a16\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"8 4\"/><text x=\"238\" y=\"268\" text-anchor=\"start\" font-weight=\"700\">Rückreaktion</text></g></svg><figcaption>Schematische Raten. Die gestrichelte Kurve liegt am Anfang und Ende auf der durchgezogenen.</figcaption></figure><p>Vor der Kompression sind beide Raten gleich. Sofort verdoppeln sich beide Konzentrationen. Die Hinrate steigt auf das Vierfache, die Rückrate auf das Doppelte. Während A verbraucht wird, sinkt die Hinrate und die Rückrate steigt durch neu gebildetes A₂. Am Ende gilt (0,30/0,20)² = 0,45/0,20 = 2,25. Eine qualitativ richtige Skizze genügt.</p></div></details>",
        "refs": [
          "M1"
        ]
      }
    ]
  },
  {
    "code": "T05",
    "id": "gg-t05",
    "title": "Welcher Betriebspunkt passt?",
    "focus": "Ammoniaksynthese · Ausbeute und Durchsatz",
    "intro": "Ein Werk muss eine Liefermenge einhalten. Wie unterscheiden sich die theoretisch erreichbare Ausbeute und die tatsächliche Produktion?",
    "chapters": [
      "le-chatelier",
      "haber-bosch"
    ],
    "time": 45,
    "materials": [
      [
        "M1",
        "Daten des Reaktors",
        "<p>Je Versuch strömen 100 mol N₂/min und 300 mol H₂/min ohne Produkt ein. Der Umsatz ist der Anteil des eintretenden N₂, der reagiert. Es gelten die angegebenen stationären Modellwerte. Die Verweilzeiten sind für den Temperaturvergleich A/B vergleichbar. Die Gleichgewichtsspalte bezieht sich jeweils auf den gleichen Zulauf.</p><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Variante</th><th scope=\"col\">T / °C</th><th scope=\"col\">p / bar</th><th scope=\"col\">N₂-Umsatz im Gleichgewicht</th><th scope=\"col\">N₂-Umsatz tatsächlich</th><th scope=\"col\">Kompressionsarbeit¹</th></tr></thead><tbody><tr><th scope=\"row\">A</th><td>400</td><td>150</td><td>46 %</td><td>18 %</td><td>3,0</td></tr><tr><th scope=\"row\">B</th><td>450</td><td>150</td><td>33 %</td><td>25 %</td><td>3,0</td></tr><tr><th scope=\"row\">C</th><td>450</td><td>200</td><td>39 %</td><td>30 %</td><td>4,4</td></tr></tbody></table></div><p>¹ Vergleichbare Energieeinheiten pro Minute. In allen Varianten wird derselbe Katalysator eingesetzt.</p>"
      ],
      [
        "M2",
        "Auftrag und Stoffkreislauf",
        "<p>Gefordert sind mindestens 48 mol NH₃ pro Minute am Reaktorausgang. Maximal 3,5 Energieeinheiten pro Minute stehen für die Kompression zur Verfügung. Nach dem Reaktor wird das Gas gekühlt, NH₃ abgetrennt und Restgas zurückgeleitet. Für den Vergleich in M1 ist die Zusammensetzung am Reaktoreintritt festgelegt.</p>"
      ]
    ],
    "parts": [
      {
        "id": "gg-t05-a",
        "title": "a) Stoffströme darstellen",
        "afb": 1,
        "prompt": "Formuliere die Synthesegleichung mit Aggregatzuständen. Beschreibe die Funktion von Kühler und Rückführung aus M2. Nenne außerdem den thermischen Charakter der Hinreaktion, einen typischen Katalysator und eine Verwendung des Produkts.",
        "rubric": [
          [
            1,
            "Ausgeglichene Gleichung mit Phasen"
          ],
          [
            1,
            "Kondensation und Abtrennung"
          ],
          [
            1,
            "Rückführung der Edukte"
          ],
          [
            1,
            "Hinreaktion exotherm"
          ],
          [
            1,
            "Eisenbasierter Katalysator"
          ],
          [
            1,
            "Zutreffende Verwendung"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu a</summary><div><p>N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g). Durch Abkühlen kondensiert Ammoniak und kann als Flüssigkeit abgezogen werden. Nicht umgesetzter Stickstoff und Wasserstoff gelangen wieder in den Reaktor. Die Hinreaktion ist exotherm. Ein typischer Katalysator ist eisenbasiert. NH₃ dient unter anderem als Ausgangsstoff für Stickstoffdünger.</p></div></details>",
        "refs": [
          "M2"
        ]
      },
      {
        "id": "gg-t05-b",
        "title": "b) Temperaturvergleich erklären",
        "afb": 2,
        "prompt": "Vergleiche A und B unter Verwendung beider Umsatzspalten. Erkläre die gegenläufige Entwicklung.",
        "rubric": [
          [
            1,
            "Konstanten Druck und steigendes T erkannt"
          ],
          [
            1,
            "Gleichgewichtswerte und exotherme Richtung"
          ],
          [
            1,
            "Tatsächliche Umsätze belegt"
          ],
          [
            1,
            "Kinetik und Verweilzeit verknüpft"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu b</summary><div><p>Bei 150 bar sinkt der Gleichgewichtsumsatz beim Erwärmen von 46 auf 33 %, weil die Ammoniakbildung exotherm ist. Der tatsächliche Umsatz steigt von 18 auf 25 %. Die höhere Temperatur beschleunigt die Einstellung, sodass in der verfügbaren Verweilzeit mehr umgesetzt wird.</p></div></details>",
        "refs": [
          "M1"
        ]
      },
      {
        "id": "gg-t05-c",
        "title": "c) Produktionsraten berechnen",
        "afb": 2,
        "prompt": "Berechne die tatsächliche NH₃-Produktion pro Minute für A, B und C. Begründe anhand der Gasstoffmengen, warum C einen höheren Gleichgewichtsumsatz als B erlaubt. Erläutere für B die Bedeutung der Differenz zwischen den Umsatzspalten.",
        "rubric": [
          [
            1,
            "Ansatz mit Faktor zwei"
          ],
          [
            1,
            "A mit Einheit"
          ],
          [
            1,
            "B und C mit Einheit"
          ],
          [
            1,
            "Anzahl der gasförmigen Teilchen verglichen"
          ],
          [
            1,
            "Druckwirkung erklärt"
          ],
          [
            1,
            "Abstand zum Gleichgewichtsumsatz in B richtig gedeutet"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu c</summary><div><p>Je mol umgesetztem N₂ entstehen zwei mol NH₃. Mit 2 · 100 mol/min · Umsatz ergeben sich für A 36 mol/min (0,18), für B 50 mol/min (0,25) und für C 60 mol/min (0,30). Bei gleicher Temperatur begünstigt der höhere Druck die Produktseite: Pro Reaktionsumsatz entstehen 2 mol gasförmiges NH₃ aus insgesamt 4 mol gasförmigen Edukten.</p><p>25 % statt 33 % bedeuten acht Prozentpunkte Abstand. Die Verweilzeit genügt unter diesen Bedingungen nicht zur vollständigen Gleichgewichtseinstellung.</p></div></details>",
        "refs": [
          "M1"
        ]
      },
      {
        "id": "gg-t05-d",
        "title": "d) Zwei Ziele gegeneinander abwägen",
        "afb": 3,
        "prompt": "Wähle anhand von M2 eine zulässige Variante. Die Grenze steigt anschließend auf 4,5 Energieeinheiten pro Minute. Die Werksleitung will sowohl die Produktion maximieren als auch die Kompressionsarbeit je mol NH₃ minimieren. Beurteile, ob eine Variante beide Ziele gleichzeitig erfüllt. Begründe, wie du entscheiden würdest. Die Lieferpflicht gilt weiterhin. Ersatzwerte für A, B, C sind 36, 50 und 60 mol/min.",
        "rubric": [
          [
            1,
            "B mit beiden Ausschlussgründen"
          ],
          [
            1,
            "C für maximale Produktion"
          ],
          [
            1,
            "Spezifischer Aufwand für B und C"
          ],
          [
            1,
            "Zielkonflikt und eigene Priorität begründet"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu d</summary><div><p>A unterschreitet 48 mol/min, C überschreitet zunächst 3,5 Einheiten/min. Nur B erfüllt beide Grenzen. Nach der Änderung liefert C mit 60 mol/min am meisten. Bei B beträgt der Aufwand 3,0/50 = 0,060 Einheiten/mol, bei C dagegen 4,4/60 ≈ 0,073 Einheiten/mol. Keine Variante erreicht beide Ziele zugleich. Da die Lieferpflicht bereits erfüllt ist, würde ich mit B den Aufwand je mol klein halten und auf 10 mol/min zusätzliche Produktion verzichten. Bei begründetem Vorrang der Lieferreserve ist C ebenfalls vertretbar.</p></div></details>",
        "refs": [
          "M1",
          "M2"
        ]
      }
    ]
  },
  {
    "code": "T06",
    "id": "gg-t06",
    "title": "Bleibt das Spülwasser klar?",
    "focus": "Löslichkeitsprodukt · Mischung und Fällung",
    "intro": "Zwei klare Wasserströme treffen zusammen. Beurteile, ob eine Verdünnung die Bildung von Calciumfluorid verhindert.",
    "chapters": [
      "loeslichkeit"
    ],
    "time": 45,
    "materials": [
      [
        "M1",
        "Analyse der getrennten Ströme",
        "<div class=\"table-wrap\"><table><caption>Modellwerte bei 25 °C</caption><thead><tr><th scope=\"col\">Strom</th><th scope=\"col\">Volumen</th><th scope=\"col\">Relevantes Ion</th><th scope=\"col\">Konzentration</th></tr></thead><tbody><tr><th scope=\"row\">A</th><td>200 mL</td><td>Ca²⁺</td><td>3,0 · 10⁻³ mol/L</td></tr><tr><th scope=\"row\">B</th><td>400 mL</td><td>F⁻</td><td>1,8 · 10⁻³ mol/L</td></tr></tbody></table></div><p>Die Gegenionen bleiben in Lösung. Volumina sind additiv. Für CaF₂ gilt im Modell K<sub>L</sub> = 3,2 · 10⁻¹¹ mol³/L³. Weitere Gleichgewichte werden vernachlässigt.</p>"
      ],
      [
        "M2",
        "Test im Becherglas",
        "<p>Direkt nach dem Mischen ist die Probe klar, nach einigen Minuten bildet sich eine Trübung. Zur Vorbehandlung wird erwogen, den Strömen vor dem Zusammenführen insgesamt 1,80 L ionenfreies Wasser zuzusetzen. Die Stoffmengen aus M1 bleiben dabei gleich.</p>"
      ],
      [
        "M3",
        "Eine Referenzprobe",
        "<p>In anfangs reinem Wasser lösen sich im Modell bei 25 °C bis zur Sättigung 15,6 mg CaF₂ je Liter Lösung. M(CaF₂) = 78,0 g/mol. Ein Feststoffrest bleibt zurück. Bis bei einer Fällung sichtbare Kristalle entstehen, müssen sich zunächst kleine Kristallkeime bilden und wachsen.</p>"
      ]
    ],
    "parts": [
      {
        "id": "gg-t06-a",
        "title": "a) Gleichgewicht formulieren",
        "afb": 1,
        "prompt": "Formuliere die Lösungsgleichung mit Phasen sowie den Ausdruck für das Löslichkeitsprodukt. Erläutere die Rolle des Bodenkörpers. Beschreibe die Orientierung der Wasserdipole an den beiden Ionensorten.",
        "rubric": [
          [
            1,
            "Korrekte Gleichung mit Phasen und Ladungen"
          ],
          [
            1,
            "K<sub>L</sub>-Ausdruck mit Exponent"
          ],
          [
            1,
            "Festphase und Austausch erläutert"
          ],
          [
            1,
            "Hydrathüllen aus polaren Molekülen"
          ],
          [
            2,
            "Passende Dipolseite am Kation (1) und am Anion (1)"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu a</summary><div><p>CaF₂(s) ⇌ Ca²⁺(aq) + 2 F⁻(aq). K<sub>L</sub> = c(Ca²⁺) · c(F⁻)². Der reine Feststoff liefert keinen variablen Konzentrationsterm. Solange Feststoff vorhanden ist, können Ionen an seiner Oberfläche ausgetauscht werden. Die polaren Wassermoleküle bilden Hydrathüllen. Die partiell negativ geladene Sauerstoffseite zeigt zum Calcium-Ion, die partiell positiv geladene Wasserstoffseite zum Fluorid-Ion.</p></div></details>",
        "refs": [
          "M1",
          "M3"
        ]
      },
      {
        "id": "gg-t06-b",
        "title": "b) Vom Salz zu den Ionen",
        "afb": 2,
        "prompt": "Überprüfe den Wert von K<sub>L</sub> in M1 mithilfe der Massenangabe aus M3. Begründe, weshalb sich das dabei verwendete Verhältnis der Ionenkonzentrationen nicht auf die Mischung aus M1 übertragen lässt.",
        "rubric": [
          [
            1,
            "Masse in Gramm und molare Löslichkeit"
          ],
          [
            1,
            "Beide Ionenkonzentrationen"
          ],
          [
            1,
            "Exponent richtig angewandt"
          ],
          [
            1,
            "Wert mit Einheit verglichen"
          ],
          [
            1,
            "Getrennte Herkunft der Ionen"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu b</summary><div><p>Aus 0,0156 g/L geteilt durch 78,0 g/mol folgen 2,00 · 10⁻⁴ mol/L gelöstes CaF₂. Jede gelöste Formeleinheit liefert ein Ca²⁺ und zwei F⁻. Also gilt K<sub>L</sub> = 2,00 · 10⁻⁴ · (4,00 · 10⁻⁴)² (mol/L)³ = 3,20 · 10⁻¹¹ (mol/L)³, passend zu M1. In der Mischung kommen die Ionen unabhängig voneinander hinzu. Nur die durch Fällung verursachten Stoffmengenänderungen stehen im Verhältnis 1 zu 2.</p></div></details>",
        "refs": [
          "M1",
          "M3"
        ]
      },
      {
        "id": "gg-t06-c",
        "title": "c) Mischung auswerten",
        "afb": 2,
        "prompt": "Berechne aus M1 die beiden Ionenkonzentrationen unmittelbar nach dem Mischen und entscheide, ob eine Fällung begünstigt ist.",
        "rubric": [
          [
            1,
            "Gesamtvolumen und Verdünnungsansatz"
          ],
          [
            1,
            "Calcium richtig"
          ],
          [
            1,
            "Fluorid richtig"
          ],
          [
            1,
            "Ionenprodukt mit Einheit"
          ],
          [
            1,
            "Vergleich mit K<sub>L</sub> und Entscheidung"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu c</summary><div><p>V = 0,600 L. c(Ca²⁺) = 0,200 · 0,0030/0,600 = 0,0010 mol/L. c(F⁻) = 0,400 · 0,0018/0,600 = 0,0012 mol/L. Das Ionenprodukt beträgt 0,0010 · 0,0012² = 1,44 · 10⁻⁹ mol³/L³. Es ist 45-mal so groß wie K<sub>L</sub>. CaF₂ kann ausfallen.</p></div></details>",
        "refs": [
          "M1"
        ]
      },
      {
        "id": "gg-t06-d",
        "title": "d) Vorbehandlung beurteilen",
        "afb": 3,
        "prompt": "Erkläre die verzögerte Trübung. Die Anlage soll sowohl eine Fällung beim Zusammenführen verhindern als auch die pro Charge abgeführte Fluoridmenge vermindern. Beurteile den Vorschlag aus M2 für beide Ziele und entwickle bei Bedarf eine Alternative. Als Ersatzwert für das ursprüngliche Ionenprodukt kannst du 1,44 · 10⁻⁹ mol³/L³ verwenden.",
        "rubric": [
          [
            1,
            "Verzögerte Trübung trotz Übersättigung erklärt"
          ],
          [
            1,
            "Verdünnungsfaktor und dritte Potenz"
          ],
          [
            1,
            "Neues Ionenprodukt mit Schlussfolgerung"
          ],
          [
            1,
            "Fluoridbilanz und begründete Alternative"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu d</summary><div><p>Die Mischung ist übersättigt. Keimbildung und Wachstum bis zur sichtbaren Trübung benötigen Zeit.</p><p>Das Volumen steigt von 0,60 auf 2,40 L. Beide Konzentrationen betragen ein Viertel. Das Ionenprodukt sinkt um Faktor 4³ = 64 auf 2,25 · 10⁻¹¹ mol³/L³. Dieser Wert liegt unter K<sub>L</sub>. Unter den Modellbedingungen verhindert das die Fällung. Die Fluoridstoffmenge bleibt unverändert: Verdünnen entfernt kein Fluorid.</p><p>Für das zweite Ziel müsste Fluorid vorher abgetrennt werden, etwa mit einem geeigneten Ionenaustauscher. Das senkt auch das Ionenprodukt beim nachfolgenden Mischen. Alternativ lässt sich Fluorid in einem getrennten Schritt kontrolliert als CaF₂ fällen und der Feststoff abfiltrieren.</p></div></details>",
        "refs": [
          "M1",
          "M2",
          "M3"
        ]
      }
    ]
  },
  {
    "code": "A01",
    "id": "gg-a01",
    "title": "Ein Aromastoff im Labor",
    "focus": "Veresterung · Titration · Reaktionsmechanismus",
    "intro": "Ethansäureethylester trägt zum Geruch vieler Früchte bei. Eine Arbeitsgruppe untersucht, wie schnell er entsteht und ob eine höhere Temperatur die Ausbeute verbessert.",
    "chapters": [
      "grundlagen",
      "mwg",
      "le-chatelier"
    ],
    "time": 95,
    "materials": [
      [
        "M1",
        "Reaktionsansatz und Messprinzip",
        "<p>Ethansäure reagiert mit Ethanol zu Ethansäureethylester und Wasser. In jedem verschlossenen Modellansatz gelten anfänglich c(Ethansäure) = 0,600 mol/L und c(Ethanol) = 0,900 mol/L. Ester und Wasser sind im Ansatz anfangs in vernachlässigbarer Menge vorhanden. Im homogenen Konzentrationsmodell bleiben die Volumina und die sonstigen Bedingungen konstant.</p><p>Zu jeder Zeit wird eine gesonderte, gleich angesetzte Probe verwendet. Das Modell unterstellt, dass schlagartiges Kühlen und anschließendes sofortiges Titrieren die Zusammensetzung bezüglich der Esterbildung konservieren. Je 2,00 mL des Ansatzes werden mit Natronlauge (0,100 mol/L) bis zur vollständigen Neutralisation der Ethansäure titriert. Eine Blindprobe bei beiden Temperaturen benötigt 1,00 mL Maßlösung für die mitgeführte Katalysatorsäure. Das Modell vernachlässigt Esterhydrolyse während der Messung.</p>"
      ],
      [
        "M2",
        "Bürettenprotokoll bei zwei Temperaturen",
        "<p>Die Werte geben den Verbrauch der Natronlauge ab der jeweiligen Anfangsmarke an. A wurde bei 25 °C, B bei 35 °C geführt. Alle anderen Anfangsbedingungen waren gleich. Modellmesswerte mit einer Unsicherheit von ±0,02 mL pro Verbrauch. Die letzten beiden Zeitpunkte wurden als Plateau bestätigt.</p><div class=\"table-wrap\"><table id=\"esteranalyse-titration\"><caption>Verbrauch an Natronlauge / mL</caption><thead><tr><th scope=\"col\">Reaktionszeit / min</th><th scope=\"col\">A · 25 °C</th><th scope=\"col\">B · 35 °C</th></tr></thead><tbody><tr><th scope=\"row\">0</th><td>13,00</td><td>13,00</td></tr><tr><th scope=\"row\">1</th><td>12,60</td><td>12,22</td></tr><tr><th scope=\"row\">2</th><td>12,22</td><td>11,53</td></tr><tr><th scope=\"row\">12</th><td>9,40</td><td>7,47</td></tr><tr><th scope=\"row\">30</th><td>6,86</td><td>5,46</td></tr><tr><th scope=\"row\">180</th><td>5,00</td><td>5,00</td></tr><tr><th scope=\"row\">240</th><td>5,00</td><td>5,00</td></tr></tbody></table></div>"
      ],
      [
        "M3",
        "Abweichende Probenbehandlung",
        "<p>Eine Zusatzprobe A wird bei Minute 12 aus dem 25-°C-Ansatz genommen, bleibt vor dem Kühlen jedoch zwei Minuten bei 25 °C stehen. Ihr Verbrauch beträgt 8,99 mL. Ein Protokoll deutet den niedrigeren Wert als Hinweis auf ein zweites Gleichgewicht in A.</p>"
      ],
      [
        "M4",
        "Sauerstoff als Spur",
        "<p>Bei einem Markierungsversuch wird Ethanol eingesetzt, dessen Sauerstoffatom als ¹⁸O markiert ist. Nach kurzer Zeit findet sich die Markierung im Ester zwischen Carbonyl-C und Ethylgruppe. Ein nachträglicher Austausch von Sauerstoffatomen wird im Modell ausgeschlossen. Du kannst die Reste CH₃ und CH₂CH₃ als R und R′ schreiben.</p>"
      ]
    ],
    "parts": [
      {
        "id": "gg-a01-a",
        "title": "a) Stoffgleichungen formulieren",
        "afb": 1,
        "prompt": "Formuliere die Gleichung der umkehrbaren Esterbildung und die Ionengleichung für die Neutralisation der Ethansäure. Gib das Stoffmengenverhältnis von Ethansäure zu OH⁻ bei der Neutralisation an.",
        "rubric": [
          [
            1,
            "Edukte der Veresterung vollständig"
          ],
          [
            1,
            "Produkte und Reversibilität korrekt"
          ],
          [
            1,
            "Ausgeglichene Ionengleichung der Neutralisation"
          ],
          [
            1,
            "Stoffmengenverhältnis 1 : 1"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu a</summary><div><p>CH₃COOH + CH₃CH₂OH ⇌ CH₃COOCH₂CH₃ + H₂O. Veresterung und Hydrolyse sind Gegenreaktionen.</p><p>CH₃COOH(aq) + OH⁻(aq) → CH₃COO⁻(aq) + H₂O(l). Eine Ethansäure-Einheit gibt ein Proton ab und verbraucht ein Hydroxidion. Das Stoffmengenverhältnis ist 1 : 1.</p></div></details>",
        "refs": [
          "M1"
        ]
      },
      {
        "id": "gg-a01-b",
        "title": "b) Die Analyse vorbereiten",
        "afb": 1,
        "prompt": "Skizziere einen beschrifteten Aufbau für die Titration aus M1 mit Phenolphthalein. Beschreibe, wie du die Teilprobe abmisst und den Verbrauch bestimmst. Nenne die Funktion der Blindprobe und die beiden Kennzeichen des dynamischen Gleichgewichts.",
        "rubric": [
          [
            1,
            "Bürette mit Maßlösung und Hahn"
          ],
          [
            1,
            "Probengefäß mit Indikator korrekt angeordnet"
          ],
          [
            1,
            "Vollpipette mit Pipettierhilfe"
          ],
          [
            1,
            "Umschlag unter Schwenken"
          ],
          [
            1,
            "Differenz der Bürettenstände"
          ],
          [
            1,
            "Verbrauch durch Katalysatorsäure"
          ],
          [
            1,
            "Konstante Konzentrationen"
          ],
          [
            1,
            "Fortlaufende gleich schnelle Hin- und Rückreaktion"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu b</summary><div><figure class=\"gg-fig\"><svg viewBox=\"0 0 465 238\" role=\"img\" aria-label=\"Bürette mit Natronlauge und Hahn über einem Erlenmeyerkolben mit Probe, auf einem Stativ befestigt.\" xmlns=\"http://www.w3.org/2000/svg\"><g font-family=\"Arial, sans-serif\" font-size=\"13\" fill=\"#163545\" text-anchor=\"middle\"><path d=\"M20 220H220V226H20ZM43 220V13H49V220M49 57H142M49 63H142M132 10V115L139 123V150H143V123L150 115V10M128 130H155M150 125V135M122 156H134V174L99 211Q98 218 106 218H176Q185 218 181 211L148 174V156H161\" stroke=\"#284e61\" stroke-width=\"1.6\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><path d=\"M133 38H149V114L142 122H140L133 114Z\" fill=\"#aedcfa\"/><path d=\"M116 195H165L180 212Q181 216 175 216H107Q100 216 103 212Z\" fill=\"#72cfbd\"/><path d=\"M133 17h7\" stroke=\"#284e61\" stroke-width=\"1.6\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><path d=\"M133 25h7\" stroke=\"#284e61\" stroke-width=\"1.6\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><path d=\"M133 33h7\" stroke=\"#284e61\" stroke-width=\"1.6\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><path d=\"M133 41h7\" stroke=\"#284e61\" stroke-width=\"1.6\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><path d=\"M133 49h7\" stroke=\"#284e61\" stroke-width=\"1.6\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><path d=\"M133 57h7\" stroke=\"#284e61\" stroke-width=\"1.6\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><path d=\"M133 65h7\" stroke=\"#284e61\" stroke-width=\"1.6\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><path d=\"M133 73h7\" stroke=\"#284e61\" stroke-width=\"1.6\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><path d=\"M133 81h7\" stroke=\"#284e61\" stroke-width=\"1.6\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><path d=\"M133 89h7\" stroke=\"#284e61\" stroke-width=\"1.6\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><path d=\"M133 97h7\" stroke=\"#284e61\" stroke-width=\"1.6\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><path d=\"M133 105h7\" stroke=\"#284e61\" stroke-width=\"1.6\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><path d=\"M133 113h7\" stroke=\"#284e61\" stroke-width=\"1.6\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><path d=\"M151 44H215M156 130H215M171 202H215\" stroke=\"#284e61\" stroke-width=\"1.6\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"225\" y=\"40\" text-anchor=\"start\" font-weight=\"700\">Bürette mit NaOH(aq)</text><text x=\"225\" y=\"58\" text-anchor=\"start\" font-weight=\"400\">0,100 mol/L</text><text x=\"225\" y=\"134\" text-anchor=\"start\" font-weight=\"400\">Hahn</text><text x=\"225\" y=\"194\" text-anchor=\"start\" font-weight=\"700\">Erlenmeyerkolben</text><text x=\"225\" y=\"211\" text-anchor=\"start\" font-weight=\"400\">Probe und Indikator</text></g></svg><figcaption>Während der Zugabe schwenken. Die Bürettenspitze bleibt oberhalb der Flüssigkeit.</figcaption></figure><p>Mit Vollpipette und Pipettierhilfe 2,00 mL der gekühlten Probe abmessen. Wenige Tropfen Phenolphthalein zugeben. Anfangsstand ablesen und unter Schwenken bis zur ersten kurz beständigen blassrosa Färbung titrieren. Endstand minus Anfangsstand ergibt den Verbrauch. Die Blindprobe erfasst den Anteil für die Katalysatorsäure. Im dynamischen Gleichgewicht bleiben die Konzentrationen konstant, da Hin- und Rückreaktion gleich schnell weiterlaufen.</p></div></details>",
        "refs": [
          "M1"
        ]
      },
      {
        "id": "gg-a01-c",
        "title": "c) Gleichgewichtskonzentrationen und K<sub>c</sub> bestimmen",
        "afb": 2,
        "prompt": "Berechne aus M1 und dem Plateau von A in M2 die vier Gleichgewichtskonzentrationen und K<sub>c</sub>. Erkläre, weshalb Wasser in den Ansatz eingeht.",
        "rubric": [
          [
            1,
            "1,00 mL Blindwert korrekt abgezogen"
          ],
          [
            1,
            "Neutralisation liefert 0,400 mmol Ethansäure"
          ],
          [
            1,
            "0,200 mol/L mit dem Volumen der Ausgangsprobe"
          ],
          [
            1,
            "Reaktionsfortschritt 0,400 mol/L"
          ],
          [
            1,
            "Ethanolrest und beide Produktkonzentrationen richtig"
          ],
          [
            1,
            "Vollständiger MWG-Ansatz"
          ],
          [
            1,
            "K<sub>c</sub> = 1,60 mit Einheitenkürzung"
          ],
          [
            1,
            "Veränderlichen Wasseranteil im Modell erläutert"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu c</summary><div><p>Der korrigierte Verbrauch für die Ethansäure aus 2,00 mL beträgt 5,00 mL − 1,00 mL = 4,00 mL. Damit ist n(Ethansäure) = 0,100 mol/L · 0,00400 L = 0,400 mmol. Geteilt durch 0,00200 L ergibt das 0,200 mol/L.</p><p>Der Reaktionsfortschritt pro Volumen ist 0,600 − 0,200 = 0,400 mol/L. Nach 1 : 1 : 1 : 1-Bilanz bleiben 0,500 mol/L Ethanol. Je 0,400 mol/L Ester und Wasser sind entstanden.</p><p>Das vollständige MWG liefert K<sub>c</sub> = c(Ester)·c(Wasser)/[c(Ethansäure)·c(Ethanol)] = (0,400·0,400)/(0,200·0,500) = 1,60. Die Einheiten kürzen sich. Der Wassergehalt ändert sich in diesem homogenen Modell. Wasser ist kein reines Lösungsmittel mit konstantem Beitrag.</p></div></details>",
        "refs": [
          "M1",
          "M2"
        ]
      },
      {
        "id": "gg-a01-d",
        "title": "d) Temperatureinfluss auf die Geschwindigkeit auswerten",
        "afb": 2,
        "prompt": "Berechne für A und B die mittlere Netto-Bildungsrate des Esters in der ersten Minute. Vergleiche den Faktor mit der RGT-Faustregel und erkläre die Zunahme auf Teilchenebene.",
        "rubric": [
          [
            1,
            "Volumendifferenzen 0,40 und 0,78 mL"
          ],
          [
            1,
            "Stöchiometrie und Probenvolumen richtig berücksichtigt"
          ],
          [
            1,
            "Beide Intervallraten mit Einheit"
          ],
          [
            1,
            "Verhältnis rund 1,95"
          ],
          [
            1,
            "Mit der RGT-Faustregel für 10 K verglichen"
          ],
          [
            1,
            "Größerer Anteil wirksamer Zusammenstöße mit Bezug zur Aktivierungsbarriere"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu d</summary><div><p>Die Differenz zum Startverbrauch ist nach M2 0,40 mL in A und 0,78 mL in B. Der konstante Blindwert kürzt sich bei der Differenz. Aus 0,100 mol/L Maßlösung und 2,00 mL Probenvolumen folgen 0,0200 bzw. 0,0390 mol/L verbrauchte Säure. Die 1 : 1-Bilanz liefert nach Division durch 1 min rund 0,020 bzw. 0,039 mol/(L·min) Netto-Esterbildung.</p><p>Der Faktor liegt bei 0,039/0,020 ≈ 1,95. Das ist innerhalb der Modellmessunsicherheit mit einer ungefähr verdoppelten Rate pro 10 K vereinbar. Bei höherer Temperatur hat ein größerer Teil der Zusammenstöße genügend Energie, um die Aktivierungsbarriere zu überwinden. Die ersten Intervallraten sind Näherungen für den Start und gehören zu diesem Modell.</p></div></details>",
        "refs": [
          "M1",
          "M2"
        ]
      },
      {
        "id": "gg-a01-e",
        "title": "e) Die neue Bindung erklären",
        "afb": 2,
        "prompt": "Formuliere den Mechanismus der säurekatalysierten Veresterung mit Strukturformeln. Zeichne Elektronenpaarpfeile für den nucleophilen Angriff und die Wasserabspaltung. Erkläre anhand von M4, welches O-Atom in der neuen C–O-Bindung steckt, und begründe die katalytische Rolle der Säure.",
        "rubric": [
          [
            1,
            "Aktivierung durch Protonierung"
          ],
          [
            1,
            "Nucleophiler Angriff und Öffnen der π-Bindung mit Pfeilen"
          ],
          [
            1,
            "Tetraedrisches Zwischenprodukt und Protonenübertragung"
          ],
          [
            1,
            "Abspaltung und Rückbildung der Carbonylgruppe mit Pfeilen"
          ],
          [
            1,
            "Deprotonierung und Regeneration"
          ],
          [
            1,
            "Markierung schlüssig zugeordnet"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu e</summary><div><p><b>1 · Protonierung.</b> Das Carbonyl-O nimmt ein Proton auf. R steht für CH₃, R′ für CH₂CH₃. Die beiden Grenzformeln beschreiben dasselbe aktivierte Ion. Die Carbokation-Grenzform macht den Elektronenmangel am C deutlich.</p><figure class=\"gg-fig\"><svg viewBox=\"0 0 360 140\" role=\"img\" aria-label=\"Protonierte Carbonsäure mit positiver Formalladung am Carbonyl-O. In der zweiten Grenzform liegt die positive Formalladung am C-Atom. Beide beschreiben dasselbe Teilchen.\" xmlns=\"http://www.w3.org/2000/svg\"><g font-family=\"Arial, sans-serif\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\"><text x=\"74\" y=\"67\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\">C</text><path d=\"M48 62L65 62\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><text x=\"39\" y=\"67\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\">R</text><path d=\"M72 36L72 52\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><path d=\"M76 36L76 52\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><text x=\"74\" y=\"31\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\">O</text><circle cx=\"64\" cy=\"24\" r=\"1.2\"/><circle cx=\"64\" cy=\"28\" r=\"1.2\"/><text x=\"84\" y=\"18\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\">+</text><path d=\"M83 26L98 26\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><text x=\"106\" y=\"31\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\">H</text><path d=\"M74 71L74 89\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><text x=\"74\" y=\"104\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\">O</text><circle cx=\"64\" cy=\"97\" r=\"1.2\"/><circle cx=\"64\" cy=\"101\" r=\"1.2\"/><circle cx=\"72\" cy=\"109\" r=\"1.2\"/><circle cx=\"76\" cy=\"109\" r=\"1.2\"/><path d=\"M83 99L98 99\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><text x=\"106\" y=\"104\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\">H</text><text x=\"274\" y=\"67\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\">C</text><path d=\"M248 62L265 62\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><text x=\"239\" y=\"67\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\">R</text><path d=\"M274 36L274 52\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><text x=\"274\" y=\"31\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\">O</text><circle cx=\"264\" cy=\"24\" r=\"1.2\"/><circle cx=\"264\" cy=\"28\" r=\"1.2\"/><circle cx=\"272\" cy=\"16\" r=\"1.2\"/><circle cx=\"276\" cy=\"16\" r=\"1.2\"/><path d=\"M283 26L298 26\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><text x=\"306\" y=\"31\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\">H</text><text x=\"286\" y=\"57\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\">+</text><path d=\"M274 71L274 89\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><text x=\"274\" y=\"104\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\">O</text><circle cx=\"264\" cy=\"97\" r=\"1.2\"/><circle cx=\"264\" cy=\"101\" r=\"1.2\"/><circle cx=\"272\" cy=\"109\" r=\"1.2\"/><circle cx=\"276\" cy=\"109\" r=\"1.2\"/><path d=\"M283 99L298 99\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><text x=\"306\" y=\"104\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\">H</text><path d=\"M150 62L199 62\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><path d=\"M199 62L192.8 65.2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><path d=\"M199 62L192.8 58.8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><path d=\"M199 62L150 62\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><path d=\"M150 62L156.2 58.8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><path d=\"M150 62L156.2 65.2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><text x=\"74\" y=\"132\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\">Ladung am O</text><text x=\"275\" y=\"132\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\">Carbokation-Grenzform</text></g></svg><figcaption>Grenzformeln der protonierten Carbonsäure.</figcaption></figure><p><b>2 · Nucleophiler Angriff.</b> Ein freies Elektronenpaar des Alkohol-O bildet die neue C–O-Bindung. Das π-Elektronenpaar der C=O-Bindung geht an das O.</p><figure class=\"gg-fig\"><svg viewBox=\"0 0 360 118\" role=\"img\" aria-label=\"Aus dem freien Elektronenpaar des Alkohol-O entsteht eine Bindung zum Carbonyl-C. Das π-Elektronenpaar der C=O-Bindung geht zum O. Im Zwischenprodukt ist das Alkohol-O positiv geladen.\" xmlns=\"http://www.w3.org/2000/svg\"><g font-family=\"Arial, sans-serif\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\"><defs><marker id=\"mp1\" viewBox=\"0 0 6 6\" refX=\"5.6\" refY=\"3\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path d=\"M0 0L6 3L0 6Z\" fill=\"var(--lz-ink,currentColor)\"/></marker></defs><text x=\"52\" y=\"67\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\">C</text><path d=\"M26 62L43 62\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><text x=\"17\" y=\"67\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\">R</text><path d=\"M50 36L50 52\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><path d=\"M54 36L54 52\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><text x=\"52\" y=\"31\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\">O</text><circle cx=\"42\" cy=\"24\" r=\"1.2\"/><circle cx=\"42\" cy=\"28\" r=\"1.2\"/><text x=\"62\" y=\"18\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\">+</text><path d=\"M61 26L76 26\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><text x=\"84\" y=\"31\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\">H</text><path d=\"M52 71L52 89\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><text x=\"52\" y=\"104\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\">O</text><circle cx=\"42\" cy=\"97\" r=\"1.2\"/><circle cx=\"42\" cy=\"101\" r=\"1.2\"/><circle cx=\"50\" cy=\"109\" r=\"1.2\"/><circle cx=\"54\" cy=\"109\" r=\"1.2\"/><path d=\"M61 99L76 99\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><text x=\"84\" y=\"104\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\">H</text><text x=\"87\" y=\"67\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\">+</text><text x=\"118\" y=\"67\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\">O</text><circle cx=\"108\" cy=\"60\" r=\"1.2\"/><circle cx=\"108\" cy=\"64\" r=\"1.2\"/><circle cx=\"116\" cy=\"52\" r=\"1.2\"/><circle cx=\"120\" cy=\"52\" r=\"1.2\"/><path d=\"M127 62L140 62\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><text x=\"144\" y=\"67\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\">R′</text><path d=\"M118 71L118 86\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><text x=\"118\" y=\"99\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\">H</text><path d=\"M106 59 Q86 33 60 58\" fill=\"none\" stroke=\"var(--lz-ink,currentColor)\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" marker-end=\"url(#mp1)\"/><path d=\"M49 44 C20 44 24 12 49 15\" fill=\"none\" stroke=\"var(--lz-ink,currentColor)\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" marker-end=\"url(#mp1)\"/><path d=\"M185 62L208 62\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><path d=\"M208 62L201.8 65.2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><path d=\"M208 62L201.8 58.8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><text x=\"255\" y=\"67\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\">C</text><path d=\"M229 62L246 62\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><text x=\"220\" y=\"67\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\">R</text><path d=\"M255 36L255 52\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><text x=\"255\" y=\"31\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\">O</text><circle cx=\"245\" cy=\"24\" r=\"1.2\"/><circle cx=\"245\" cy=\"28\" r=\"1.2\"/><circle cx=\"253\" cy=\"16\" r=\"1.2\"/><circle cx=\"257\" cy=\"16\" r=\"1.2\"/><path d=\"M264 26L279 26\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><text x=\"287\" y=\"31\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\">H</text><path d=\"M255 71L255 89\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><text x=\"255\" y=\"104\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\">O</text><circle cx=\"245\" cy=\"97\" r=\"1.2\"/><circle cx=\"245\" cy=\"101\" r=\"1.2\"/><circle cx=\"253\" cy=\"109\" r=\"1.2\"/><circle cx=\"257\" cy=\"109\" r=\"1.2\"/><path d=\"M264 99L279 99\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><text x=\"287\" y=\"104\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\">H</text><path d=\"M264 62L288 62\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><text x=\"297\" y=\"67\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\">O</text><circle cx=\"295\" cy=\"52\" r=\"1.2\"/><circle cx=\"299\" cy=\"52\" r=\"1.2\"/><text x=\"307\" y=\"54\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\">+</text><path d=\"M306 62L319 62\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><text x=\"323\" y=\"67\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\">R′</text><path d=\"M301 70L313 83\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><text x=\"319\" y=\"95\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\">H</text></g></svg><figcaption>Rechts trägt das angreifende O drei Bindungen und eine positive Ladung.</figcaption></figure><p><b>3 · Protonenübertragung.</b> Über das Lösungsmittel entsteht zunächst R–C(OH)₂–OR′. Eine OH-Gruppe wird protoniert. Sie kann nun als H₂O austreten.</p><figure class=\"gg-fig\"><svg viewBox=\"0 0 360 139\" role=\"img\" aria-label=\"Ein freies Elektronenpaar am oberen O bildet die π-Bindung zum C. Das Elektronenpaar der unteren C–O-Bindung geht an das O der Abgangsgruppe. Wasser und der protonierte Ester entstehen.\" xmlns=\"http://www.w3.org/2000/svg\"><g font-family=\"Arial, sans-serif\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\"><defs><marker id=\"mp2\" viewBox=\"0 0 6 6\" refX=\"5.6\" refY=\"3\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path d=\"M0 0L6 3L0 6Z\" fill=\"var(--lz-ink,currentColor)\"/></marker></defs><text x=\"51\" y=\"67\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\">C</text><path d=\"M25 62L42 62\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><text x=\"16\" y=\"67\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\">R</text><path d=\"M51 36L51 52\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><text x=\"51\" y=\"31\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\">O</text><circle cx=\"41\" cy=\"24\" r=\"1.2\"/><circle cx=\"41\" cy=\"28\" r=\"1.2\"/><circle cx=\"49\" cy=\"16\" r=\"1.2\"/><circle cx=\"53\" cy=\"16\" r=\"1.2\"/><path d=\"M60 26L75 26\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><text x=\"83\" y=\"31\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\">H</text><path d=\"M51 71L51 89\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><text x=\"51\" y=\"104\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\">O</text><circle cx=\"41\" cy=\"97\" r=\"1.2\"/><circle cx=\"41\" cy=\"101\" r=\"1.2\"/><path d=\"M60 99L75 99\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><text x=\"83\" y=\"104\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\">H</text><text x=\"39\" y=\"90\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\">+</text><path d=\"M51 108L51 118\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><text x=\"51\" y=\"131\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\">H</text><path d=\"M60 62L84 62\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><text x=\"93\" y=\"67\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\">O</text><circle cx=\"91\" cy=\"52\" r=\"1.2\"/><circle cx=\"95\" cy=\"52\" r=\"1.2\"/><circle cx=\"91\" cy=\"72\" r=\"1.2\"/><circle cx=\"95\" cy=\"72\" r=\"1.2\"/><path d=\"M102 62L115 62\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><text x=\"119\" y=\"67\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\">R′</text><path d=\"M39 26 Q21 40 47 45\" fill=\"none\" stroke=\"var(--lz-ink,currentColor)\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" marker-end=\"url(#mp2)\"/><path d=\"M51 79 Q76 73 57 91\" fill=\"none\" stroke=\"var(--lz-ink,currentColor)\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" marker-end=\"url(#mp2)\"/><path d=\"M164 62L191 62\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><path d=\"M191 62L184.8 65.2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><path d=\"M191 62L184.8 58.8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><text x=\"248\" y=\"67\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\">C</text><path d=\"M222 62L239 62\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><text x=\"213\" y=\"67\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\">R</text><path d=\"M246 36L246 52\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><path d=\"M250 36L250 52\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><text x=\"248\" y=\"31\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\">O</text><circle cx=\"238\" cy=\"24\" r=\"1.2\"/><circle cx=\"238\" cy=\"28\" r=\"1.2\"/><text x=\"258\" y=\"18\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\">+</text><path d=\"M257 26L272 26\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><text x=\"280\" y=\"31\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\">H</text><path d=\"M257 62L281 62\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><text x=\"290\" y=\"67\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\">O</text><circle cx=\"288\" cy=\"52\" r=\"1.2\"/><circle cx=\"292\" cy=\"52\" r=\"1.2\"/><circle cx=\"288\" cy=\"72\" r=\"1.2\"/><circle cx=\"292\" cy=\"72\" r=\"1.2\"/><path d=\"M299 62L312 62\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><text x=\"316\" y=\"67\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\">R′</text><text x=\"282\" y=\"111\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\">+  H₂O</text></g></svg><figcaption>4 · Das Carbonyl bildet sich zurück, während Wasser austritt.</figcaption></figure><p><b>5 · Deprotonierung.</b> Der protonierte Ester gibt ein Proton ab. Es entstehen R–C(=O)–OR′ und die katalysierende Säure. Das ¹⁸O aus dem Alkohol bleibt an R′ und ist nun auch an das Carbonyl-C gebunden. Der Abgang des Alkohol-O als Wasser wäre mit der Markierung unvereinbar.</p></div></details>",
        "refs": [
          "M1",
          "M4"
        ]
      },
      {
        "id": "gg-a01-f",
        "title": "f) Aussagekraft der Proben vergleichen",
        "afb": 3,
        "prompt": "Beurteile die Deutung aus M3. Unterscheide die Aussagen zu Geschwindigkeit, Gleichgewichtslage und Probenbehandlung anhand von M1–M3. Plane eine gezielte Kontrolle für die Abweichung. Berechne auch die Konzentrationsdifferenz der beiden A-Proben und gib an, welches Ergebnis deine Erklärung stützen würde.",
        "rubric": [
          [
            1,
            "Differenz 0,41 mL über der kombinierten Unsicherheit"
          ],
          [
            1,
            "Weiterreaktion vor Kühlung schlüssig mit geringerer Säuremenge verknüpft"
          ],
          [
            1,
            "12-min-Messungen vom Plateau abgegrenzt"
          ],
          [
            1,
            "Gleiche Plateaus im Rahmen der Auflösung und schnellere Annäherung B unterschieden"
          ],
          [
            1,
            "Sofortkühlung und definierte Verzögerung als Kontrollpaar"
          ],
          [
            1,
            "Vergleichsbedingungen und Wiederholung geeignet festgelegt"
          ],
          [
            1,
            "Unterschied in der Säurekonzentration berechnet"
          ],
          [
            1,
            "Entscheidungskriterium für die Kontrolle formuliert"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu f</summary><div><p>Die sofort bearbeitete A-Probe von Minute 12 benötigt 9,40 mL, die warm gehaltene 8,99 mL. Der Unterschied von 0,41 mL übersteigt den maximalen Differenzfehler von 0,04 mL. Der kleinere Verbrauch entspricht 0,100 mol/L · 0,41 mL / 2,00 mL = 0,0205 mol/L weniger Ethansäure. Weiterlaufende Esterbildung im warmen, noch nicht eingestellten Ansatz ist eine plausible Erklärung.</p><p>Bei 12 min liegen die Werte noch oberhalb des späteren Plateaus. In A und B ergeben 180 und 240 min jeweils 5,00 mL. Die späten Werte sind damit bei beiden Temperaturen im Rahmen der Modellauflösung mit derselben Gleichgewichtszusammensetzung vereinbar. B nähert sich ihm an den früheren Messzeitpunkten schneller. Ein einzelner verzögerter Probenwert ist kein Gleichgewichtsnachweis.</p><p>Vergleiche wiederholt dieselben 12-min-Ansätze. Kühle einen Teil sofort, den anderen erst nach definierten zwei Minuten bei 25 °C. Verwende gleiche Probenvolumina, dieselbe Maßlösung und identische Auswertung. Weitere Verzögerungen oder ein unabhängiger Esternachweis können die Hypothese zusätzlich prüfen.</p><p>Ein systematisch kleinerer Verbrauch nach der Verzögerung, der bei längerer Wartezeit weiter sinkt, stützt das Weiterreagieren. Wann genau ein Plateau erreicht ist, folgt aus den wenigen Zeitpunkten nicht.</p></div></details>",
        "refs": [
          "M1",
          "M2",
          "M3"
        ]
      }
    ]
  },
  {
    "code": "A02",
    "id": "gg-a02",
    "title": "Ammoniak für die Landwirtschaft",
    "focus": "Gasgleichgewicht · Anlagentechnik · Bewertung",
    "intro": "Eine Düngemittelfabrik prüft eine Änderung der Betriebsbedingungen. Wie hängen Ausbeute, Produktionsgeschwindigkeit und die Folgen für Mensch und Umwelt zusammen?",
    "chapters": [
      "grundlagen",
      "le-chatelier",
      "haber-bosch"
    ],
    "time": 95,
    "materials": [
      [
        "M1",
        "Messreihen zum Gleichgewicht",
        "<p>Ein Gemisch aus N₂ und H₂ im Stoffmengenverhältnis 1 zu 3 enthält anfangs kein NH₃. Die Kurven gehören zu 100, 150 und 200 bar. Aufgetragen ist der prozentuale Anteil des anfangs vorhandenen Stickstoffs, der im Gleichgewicht umgesetzt ist.</p><figure class=\"gg-fig\"><svg viewBox=\"0 0 480 280\" role=\"img\" aria-label=\"Bei 400, 425, 450, 475 und 500 °C beträgt der Umsatz in Prozent in Reihe I 53, 46, 39, 33, 27. In II 46, 39, 33, 27, 22. In III 36, 30, 24, 19, 15.\" xmlns=\"http://www.w3.org/2000/svg\"><g font-family=\"Arial, sans-serif\" font-size=\"13\" fill=\"#163545\" text-anchor=\"middle\"><text x=\"12\" y=\"18\" text-anchor=\"start\" font-weight=\"700\">N₂-Umsatz in %</text><text x=\"460\" y=\"242\" text-anchor=\"end\" font-weight=\"700\">Temperatur in °C</text><path d=\"M63.0 37V200\" stroke=\"#dde7ec\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"63.0\" y=\"218\" text-anchor=\"middle\" font-weight=\"400\">400</text><path d=\"M161.75 37V200\" stroke=\"#dde7ec\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"161.75\" y=\"218\" text-anchor=\"middle\" font-weight=\"400\">425</text><path d=\"M260.5 37V200\" stroke=\"#dde7ec\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"260.5\" y=\"218\" text-anchor=\"middle\" font-weight=\"400\">450</text><path d=\"M359.25 37V200\" stroke=\"#dde7ec\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"359.25\" y=\"218\" text-anchor=\"middle\" font-weight=\"400\">475</text><path d=\"M458.0 37V200\" stroke=\"#dde7ec\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"458.0\" y=\"218\" text-anchor=\"middle\" font-weight=\"400\">500</text><path d=\"M63 200.0H458\" stroke=\"#d0dde4\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"55\" y=\"204.0\" text-anchor=\"end\" font-weight=\"400\">0</text><path d=\"M63 172.83H458\" stroke=\"#d0dde4\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"55\" y=\"176.83\" text-anchor=\"end\" font-weight=\"400\">10</text><path d=\"M63 145.67H458\" stroke=\"#d0dde4\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"55\" y=\"149.67\" text-anchor=\"end\" font-weight=\"400\">20</text><path d=\"M63 118.5H458\" stroke=\"#d0dde4\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"55\" y=\"122.5\" text-anchor=\"end\" font-weight=\"400\">30</text><path d=\"M63 91.33H458\" stroke=\"#d0dde4\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"55\" y=\"95.33\" text-anchor=\"end\" font-weight=\"400\">40</text><path d=\"M63 64.17H458\" stroke=\"#d0dde4\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"55\" y=\"68.17\" text-anchor=\"end\" font-weight=\"400\">50</text><path d=\"M63 37.0H458\" stroke=\"#d0dde4\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"55\" y=\"41.0\" text-anchor=\"end\" font-weight=\"400\">60</text><path d=\"M63 37V200H458\" stroke=\"#284e61\" stroke-width=\"1.6\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><path d=\"M63.0 56.02L161.75 75.03L260.5 94.05L359.25 110.35L458.0 126.65\" stroke=\"#006965\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><circle cx=\"63.0\" cy=\"56.02\" r=\"3\" fill=\"#006965\"/><circle cx=\"161.75\" cy=\"75.03\" r=\"3\" fill=\"#006965\"/><circle cx=\"260.5\" cy=\"94.05\" r=\"3\" fill=\"#006965\"/><circle cx=\"359.25\" cy=\"110.35\" r=\"3\" fill=\"#006965\"/><circle cx=\"458.0\" cy=\"126.65\" r=\"3\" fill=\"#006965\"/><path d=\"M65 264h29\" stroke=\"#006965\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"100\" y=\"268\" text-anchor=\"start\" font-weight=\"700\">I</text><path d=\"M63.0 75.03L161.75 94.05L260.5 110.35L359.25 126.65L458.0 140.23\" stroke=\"#b14a16\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"8 4\"/><circle cx=\"63.0\" cy=\"75.03\" r=\"3\" fill=\"#b14a16\"/><circle cx=\"161.75\" cy=\"94.05\" r=\"3\" fill=\"#b14a16\"/><circle cx=\"260.5\" cy=\"110.35\" r=\"3\" fill=\"#b14a16\"/><circle cx=\"359.25\" cy=\"126.65\" r=\"3\" fill=\"#b14a16\"/><circle cx=\"458.0\" cy=\"140.23\" r=\"3\" fill=\"#b14a16\"/><path d=\"M203 264h29\" stroke=\"#b14a16\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"8 4\"/><text x=\"238\" y=\"268\" text-anchor=\"start\" font-weight=\"700\">II</text><path d=\"M63.0 102.2L161.75 118.5L260.5 134.8L359.25 148.38L458.0 159.25\" stroke=\"#4a45a2\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"2 3\"/><circle cx=\"63.0\" cy=\"102.2\" r=\"3\" fill=\"#4a45a2\"/><circle cx=\"161.75\" cy=\"118.5\" r=\"3\" fill=\"#4a45a2\"/><circle cx=\"260.5\" cy=\"134.8\" r=\"3\" fill=\"#4a45a2\"/><circle cx=\"359.25\" cy=\"148.38\" r=\"3\" fill=\"#4a45a2\"/><circle cx=\"458.0\" cy=\"159.25\" r=\"3\" fill=\"#4a45a2\"/><path d=\"M341 264h29\" stroke=\"#4a45a2\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"2 3\"/><text x=\"376\" y=\"268\" text-anchor=\"start\" font-weight=\"700\">III</text></g></svg><figcaption>Modellwerte für drei konstante Drücke. Zwischenwerte sind grafisch abzuschätzen.</figcaption></figure>"
      ],
      [
        "M2",
        "Vom Labor zur Anlage",
        "<p>Fritz Haber wies im Labor nach, dass sich aus den Elementen unter Druck kontinuierlich Ammoniak gewinnen lässt. Carl Bosch und sein Team entwickelten die dafür benötigte Hochdrucktechnik und geeignete Werkstoffe für die industrielle Produktion.</p><figure class=\"gg-fig\"><svg viewBox=\"0 0 360 132\" role=\"img\" aria-label=\"Frisches Gas und Rückgas gelangen in den Reaktor. Hinter dem Reaktor wird Ammoniak durch Kühlen verflüssigt und abgetrennt. Übrige Gase gelangen zurück.\" xmlns=\"http://www.w3.org/2000/svg\"><g font-family=\"Arial, sans-serif\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\"><rect x=\"9\" y=\"34\" width=\"94\" height=\"52\" rx=\"7\" stroke=\"currentColor\" fill=\"none\" stroke-width=\"1.25\"/><text x=\"56\" y=\"55\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\">Frischgas</text><text x=\"56\" y=\"74\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"400\">N₂ + 3 H₂</text><path d=\"M103 60L144 60\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><path d=\"M144 60L137.8 63.2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><path d=\"M144 60L137.8 56.8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><rect x=\"145\" y=\"34\" width=\"90\" height=\"52\" rx=\"7\" stroke=\"currentColor\" fill=\"none\" stroke-width=\"1.25\"/><text x=\"190\" y=\"55\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\">Reaktor</text><text x=\"190\" y=\"74\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"400\">Eisen</text><path d=\"M235 60L262 60\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><path d=\"M262 60L255.8 63.2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><path d=\"M262 60L255.8 56.8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><rect x=\"263\" y=\"34\" width=\"87\" height=\"52\" rx=\"7\" stroke=\"currentColor\" fill=\"none\" stroke-width=\"1.25\"/><text x=\"306\" y=\"55\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\">Kühler</text><text x=\"306\" y=\"74\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"400\">Abscheider</text><path d=\"M307 34V13H123\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><path d=\"M123 13L123 58\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><path d=\"M123 58L119.8 51.8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><path d=\"M123 58L126.2 51.8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><circle cx=\"123\" cy=\"60\" r=\"2.4\"/><text x=\"59\" y=\"17\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\">Rückgas</text><text x=\"214\" y=\"27\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"400\">vor allem N₂ und H₂</text><path d=\"M307 86L307 108\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><path d=\"M307 108L303.8 101.8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><path d=\"M307 108L310.2 101.8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"none\" opacity=\"1\" /><text x=\"307\" y=\"124\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\">NH₃ (flüssig)</text><text x=\"15\" y=\"107\" text-anchor=\"start\" font-size=\"12\" font-weight=\"400\">Unter hohem Druck kondensiert</text><text x=\"15\" y=\"122\" text-anchor=\"start\" font-size=\"12\" font-weight=\"400\">beim Abkühlen Ammoniak.</text></g></svg><figcaption>Vereinfachtes Fließbild einer Syntheseanlage.</figcaption></figure><p>Bei 150 bar und gleicher Verweilzeit werden pro Durchlauf bei 400 °C tatsächlich 18 % des Stickstoffs umgesetzt, bei 450 °C sind es 25 %. Der Reaktoreintritt ist jeweils ammoniakfrei und enthält 100 mol N₂ und 300 mol H₂ pro Minute.</p>"
      ],
      [
        "M3",
        "Ein Fremdgas im Kreislauf",
        "<p>Mit dem Frischgas gelangt Argon in die Anlage. Es reagiert nicht und verlässt den Kühler vollständig im Restgas. Zwei Modellversuche beginnen im selben Gleichgewicht bei gleicher Temperatur. In Versuch A wird Argon bei festem Volumen zugegeben. In B lässt ein beweglicher Kolben das Volumen bei gleichem Gesamtdruck steigen. Für ideale Gase gilt pᵢ = nᵢRT/V.</p>"
      ],
      [
        "M4",
        "Zwei Angebote für den regionalen Einkauf",
        "<p>Stickstoffdünger kann Erträge sichern. Überschüssige Stickstoffverbindungen können Gewässer belasten. Für dieselbe Düngermenge stehen zwei Lieferwege zur Wahl. Die Klimabilanz umfasst hier ausschließlich die Herstellung bis zum Werkstor. Die Zahlen sind Modellwerte.</p><div class=\"table-wrap\"><table><caption>Geplanter Einkauf für 100 t NH₃-Äquivalent</caption><thead><tr><th scope=\"col\">Lieferweg</th><th scope=\"col\">H₂-Quelle</th><th scope=\"col\">CO₂-Äquivalente je t NH₃</th><th scope=\"col\">Kosten je t NH₃</th></tr></thead><tbody><tr><th scope=\"row\">X</th><td>Erdgas</td><td>2,0 t</td><td>400 €</td></tr><tr><th scope=\"row\">Y</th><td>Elektrolyse mit Windstrom</td><td>0,4 t</td><td>550 €</td></tr></tbody></table></div><p>Eine Genossenschaft erwägt, für die Mehrkosten bei der Bodenanalyse zu sparen. Diese Analyse dient der bedarfsgerechten Düngung.</p>"
      ]
    ],
    "parts": [
      {
        "id": "gg-a02-a",
        "title": "a) Die Synthese beschreiben",
        "afb": 1,
        "prompt": "Formuliere die Gleichung der Ammoniaksynthese mit Aggregatzuständen. Beschreibe die Funktionen von Katalysator, Kühler und Rückführung. Ordne Haber und Bosch ihre jeweiligen Beiträge zu.",
        "rubric": [
          [
            1,
            "Gleichung mit Phasen"
          ],
          [
            1,
            "Katalysator"
          ],
          [
            1,
            "Kondensation"
          ],
          [
            1,
            "Rückführung"
          ],
          [
            1,
            "Beitrag Haber"
          ],
          [
            1,
            "Beitrag Bosch"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu a</summary><div><p>N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g). Eisen beschleunigt die Gleichgewichtseinstellung. Im Kühler kondensiert NH₃ und lässt sich abtrennen. Nicht umgesetzte Edukte durchlaufen den Reaktor erneut. Haber realisierte die kontinuierliche Synthese im Labor. Bosch und sein Team lösten die Werkstoff- und Hochdruckprobleme beim Übergang zur Großproduktion.</p></div></details>",
        "refs": [
          "M2"
        ]
      },
      {
        "id": "gg-a02-b",
        "title": "b) Vom Molekül zum Dünger",
        "afb": 1,
        "prompt": "Zeichne die Lewis-Formel von NH₃ und beschreibe den räumlichen Bau nach dem Elektronenpaarabstoßungsmodell. Erläutere kurz die Bedeutung der Synthese für die Pflanzenernährung.",
        "rubric": [
          [
            1,
            "Drei N–H-Bindungen"
          ],
          [
            1,
            "Freies Elektronenpaar"
          ],
          [
            1,
            "Vier Elektronenpaarbereiche"
          ],
          [
            1,
            "Trigonal-pyramidaler Bau"
          ],
          [
            1,
            "Stickstoff aus der Luft gebunden"
          ],
          [
            1,
            "Pflanzenverfügbare Stickstoffverbindungen"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu b</summary><div><figure class=\"gg-fig\"><svg viewBox=\"0 0 240 106\" role=\"img\" aria-label=\"Drei Einfachbindungen und ein freies Elektronenpaar am Stickstoffatom.\" xmlns=\"http://www.w3.org/2000/svg\"><g font-family=\"Arial, sans-serif\" font-size=\"13\" fill=\"#163545\" text-anchor=\"middle\"><text x=\"120\" y=\"56\" text-anchor=\"middle\" font-weight=\"700\">N</text><text x=\"75\" y=\"56\" text-anchor=\"middle\" font-weight=\"400\">H</text><text x=\"165\" y=\"56\" text-anchor=\"middle\" font-weight=\"400\">H</text><text x=\"120\" y=\"92\" text-anchor=\"middle\" font-weight=\"400\">H</text><path d=\"M83 51H110M130 51H157M120 61V78M113 35H127\" stroke=\"#284e61\" stroke-width=\"1.6\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/></g></svg><figcaption>Lewis-Formel in der Zeichenebene.</figcaption></figure><p>Drei bindende und ein freies Elektronenpaar ordnen sich näherungsweise tetraedrisch an. Die drei H-Atome bilden mit dem N-Atom eine trigonale Pyramide. Die Synthese bindet Luftstickstoff, den die meisten Pflanzen nicht direkt nutzen können. Aus NH₃ entstehen Dünger, die Stickstoff etwa als Ammonium- oder Nitrat-Ionen bereitstellen.</p></div></details>",
        "refs": [
          "M4"
        ]
      },
      {
        "id": "gg-a02-c",
        "title": "c) Die Kurven entschlüsseln",
        "afb": 2,
        "prompt": "Ordne die drei Drücke den Kurven zu. Leite den thermischen Charakter der Hinreaktion ab. Ermittle bei 450 °C und 150 bar ausgehend von 100 mol N₂ und 300 mol H₂ die Stoffmengen aller drei Gase im Gleichgewicht.",
        "rubric": [
          [
            1,
            "Vier zu zwei Gasanteile"
          ],
          [
            1,
            "Druckbegründung"
          ],
          [
            1,
            "Alle Kurven zugeordnet"
          ],
          [
            1,
            "Temperaturtrend"
          ],
          [
            1,
            "Exotherme Richtung begründet"
          ],
          [
            1,
            "Umsatz aus Diagramm"
          ],
          [
            1,
            "Beide Eduktreste"
          ],
          [
            1,
            "NH₃-Stoffmenge"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu c</summary><div><p>Aus vier mol gasförmigen Edukten entstehen zwei mol Gas. Kompression bei konstanter Temperatur begünstigt die Produktseite. I entspricht 200 bar, II 150 bar und III 100 bar. Erwärmung senkt den Umsatz bei jedem Druck. Sie begünstigt die endotherme Rückreaktion, also ist die Synthese exotherm. Bei 450 °C zeigt II rund 33 %. Von 100 mol N₂ reagieren 33 mol mit 99 mol H₂ zu 66 mol NH₃. Es bleiben 67 mol N₂ und 201 mol H₂. Plausible Ableseabweichungen mit konsistenter Weiterrechnung zählen.</p></div></details>",
        "refs": [
          "M1"
        ]
      },
      {
        "id": "gg-a02-d",
        "title": "d) Eine Werksaussage prüfen",
        "afb": 2,
        "prompt": "„Wenn wir auf 400 °C abkühlen, gewinnen wir pro Minute mehr Ammoniak.“ Prüfe diese Aussage für M2 rechnerisch und erkläre den scheinbaren Widerspruch zu M1. Verwende bei Bedarf für 400 °C und 450 °C Gleichgewichtsumsätze von 46 % und 33 %.",
        "rubric": [
          [
            1,
            "Ansatz aus Umsatz und Faktor zwei"
          ],
          [
            1,
            "Ergebnis 36 mol/min"
          ],
          [
            1,
            "Ergebnis 50 mol/min"
          ],
          [
            1,
            "Vergleich mit beiden Gleichgewichtsumsätzen"
          ],
          [
            1,
            "Temperaturabhängige Geschwindigkeit"
          ],
          [
            1,
            "Verweilzeit und Urteil"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu d</summary><div><p>Bei 400 °C entstehen 2 · 100 · 0,18 = 36 mol NH₃ pro Minute, bei 450 °C 2 · 100 · 0,25 = 50 mol/min. Die Abkühlung würde die Produktion hier senken. Der Gleichgewichtsumsatz steigt zwar von 33 % auf 46 %, doch bei geringerer Temperatur erreichen weniger Teilchen die nötige Aktivierungsenergie. Innerhalb der verfügbaren Zeit bleibt der Umsatz weiter vom Gleichgewicht entfernt.</p></div></details>",
        "refs": [
          "M1",
          "M2"
        ]
      },
      {
        "id": "gg-a02-e",
        "title": "e) Argon zugeben",
        "afb": 2,
        "prompt": "Vergleiche die Auswirkungen beider Eingriffe in M3 auf die Partialdrücke der Reaktionspartner unmittelbar nach der Zugabe und auf die anschließende Gleichgewichtslage. Erkläre, weshalb ein Teil des Restgases ausgeschleust wird.",
        "rubric": [
          [
            1,
            "A unveränderte Partialdrücke"
          ],
          [
            1,
            "A keine Verschiebung"
          ],
          [
            1,
            "B kleinerer Partialdruck aller Reaktionspartner"
          ],
          [
            1,
            "B Seite mit mehr Gasteilchen"
          ],
          [
            1,
            "B mehr Edukte"
          ],
          [
            1,
            "Anreicherung verhindert"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu e</summary><div><p>In A bleiben nᵢ, T und V für jeden Reaktionspartner gleich. Trotz höherem Gesamtdruck ändern sich weder ihre Partialdrücke noch die Gleichgewichtslage. In B vergrößert sich V, also sinken alle drei Partialdrücke zunächst im gleichen Verhältnis. Die Expansion begünstigt die Seite mit mehr Gasteilchen. NH₃ zerfällt teilweise zu N₂ und H₂. Ohne Ausschleusung würde sich Ar im Kreislauf anreichern, weil es laufend zugeführt und weder umgesetzt noch kondensiert wird.</p></div></details>",
        "refs": [
          "M2",
          "M3"
        ]
      },
      {
        "id": "gg-a02-f",
        "title": "f) Eine Beschaffung bewerten",
        "afb": 3,
        "prompt": "Bewerte den Vorschlag, auf Y umzustellen und die Bodenanalyse zu streichen. Beziehe Zahlen aus M4 ein, benenne deine Wertmaßstäbe und entwickle eine begründete Alternative.",
        "rubric": [
          [
            1,
            "Kosten beider Wege"
          ],
          [
            1,
            "Emissionen beider Wege"
          ],
          [
            1,
            "Einsparung und Mehrkosten"
          ],
          [
            1,
            "Grenze der Bilanz"
          ],
          [
            1,
            "Ertrag oder Versorgung"
          ],
          [
            1,
            "Gewässerschutz und Bodenanalyse"
          ],
          [
            1,
            "Wertmaßstäbe abgewogen"
          ],
          [
            1,
            "Umsetzbare Alternative und Urteil"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu f</summary><div><p>Für 100 t kostet X 40 000 € und verursacht 200 t CO₂-Äquivalente. Y kostet 55 000 € und verursacht 40 t. 15 000 € Mehrkosten stehen 160 t vermiedenen Emissionen gegenüber. Für den Klimaschutz spricht Y. Die Bilanz endet aber am Werkstor. Ohne Bodenanalyse drohen Überdüngung und Nitrataustrag oder eine Unterversorgung mit Ertragseinbußen. Ich gewichte Gewässerschutz und verlässliche Erträge höher als die sofortige vollständige Umstellung. Ich würde die Analyse beibehalten und im verfügbaren Budget zunächst einen Teil über Y beziehen. Eine andere Gewichtung ist bei schlüssiger Abwägung gleichwertig.</p></div></details>",
        "refs": [
          "M4"
        ]
      }
    ]
  },
  {
    "code": "A03",
    "id": "gg-a03",
    "title": "Bromid aus Prozesswasser entfernen",
    "focus": "Fällung · Hydratation · Versuchsplanung",
    "intro": "Ein Labor prüft eine Trennung im kleinen Maßstab. Lässt sich Bromid nahezu vollständig aus einer chloridhaltigen Probe abtrennen, ohne dass Silberchlorid ausfällt?",
    "chapters": [
      "loeslichkeit"
    ],
    "time": 95,
    "materials": [
      [
        "M1",
        "Löslichkeit der Reinstoffe",
        "<p>AgCl und AgBr werden getrennt mit anfangs reinem Wasser ins Gleichgewicht gebracht. In jedem Ansatz bleibt ein Bodenkörper zurück. Die Tabelle gibt die Stoffmenge gelöster Salz-Formeleinheiten je Liter gesättigter Lösung (molare Löslichkeit s) an.</p><p>Die Werte sind synthetische Modellvorgaben für die angegebenen Temperaturen. Alle Lösungen sind idealisiert verdünnt. Komplexbildung, Mischkristalle und weitere Silberverbindungen bleiben im Modell unberücksichtigt.</p><div class=\"table-wrap\"><table id=\"halogenid-loeslichkeit\"><caption>Molare Löslichkeit s / (µmol/L)</caption><thead><tr><th scope=\"col\">Temperatur</th><th scope=\"col\">AgCl</th><th scope=\"col\">AgBr</th></tr></thead><tbody><tr><th scope=\"row\">25 °C</th><td>12,0</td><td>0,600</td></tr><tr><th scope=\"row\">45 °C</th><td>24,0</td><td>1,20</td></tr></tbody></table></div>"
      ],
      [
        "M2",
        "Probe und Trennziel",
        "<p>Nach allen Zugaben hat die Probe 0,500 L. Bezogen auf dieses Volumen liegen vor Beginn der Fällung 200 µmol/L Cl⁻ und 20,0 µmol/L Br⁻ vor. Die freie Ag⁺-Konzentration wird während der Einstellung nach Messwert geregelt. Verwende für die Gleichgewichtsauswertung den tatsächlich erreichten freien Ag⁺-Wert. Die Volumenänderung durch die Regelung wird vernachlässigt.</p><p>Das Ziel ist, mindestens 95,0 % des Bromids zu fällen, während Chlorid vollständig gelöst bleibt. Im Modell ist Q = K<sub>L</sub> für AgCl die Grenze ohne Nettofällung bei genau der Anfangskonzentration von Chlorid. Eine mögliche kinetische Verzögerung wird abgewartet. Die Feststoffe werden anschließend abgetrennt.</p>"
      ],
      [
        "M3",
        "Eine Messung bei 25 °C",
        "<p>Die Regelung hält die freie Silberionenkonzentration in der Probe auf 0,500 µmol/L. Nach ausreichender Wartezeit zeigt sich eine schwache Trübung. Eine zweite Gruppe vermutet, dass jede Trübung eine vollständige Entfernung beider Halogenide belegt.</p>"
      ],
      [
        "M4",
        "Untersuchung einer unbekannten Probe",
        "<p>Für einen Kontrollversuch stehen eine Probe mit unbekanntem Bromidgehalt, eine bromidfreie Vergleichslösung mit derselben Chloridkonzentration, ein Bromidstandard, Silbernitratlösung und ein Gerät zur Messung der freien Silberionenkonzentration zur Verfügung. Ein optischer Sensor erfasst die Trübung.</p><figure class=\"gg-fig\"><svg viewBox=\"0 0 480 205\" role=\"img\" aria-label=\"Eine Dosierleitung und zwei Sensoren reichen von oben in ein gerührtes Probengefäß.\" xmlns=\"http://www.w3.org/2000/svg\"><g font-family=\"Arial, sans-serif\" font-size=\"13\" fill=\"#163545\" text-anchor=\"middle\"><path d=\"M123 80V190H365V80M240 30V135M235 30V135M284 30V135M294 30V135M150 31H175V70L165 81V95M150 31V70L160 81V95\" stroke=\"#284e61\" stroke-width=\"1.6\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><rect x=\"124\" y=\"106\" width=\"240\" height=\"83\" fill=\"#c1e6f4\" opacity=\".6\"/><rect x=\"213\" y=\"175\" width=\"62\" height=\"8\" rx=\"4\" fill=\"#216d76\"/><text x=\"162\" y=\"21\" text-anchor=\"middle\" font-weight=\"400\">AgNO₃</text><text x=\"238\" y=\"21\" text-anchor=\"middle\" font-weight=\"400\">Ag⁺</text><path d=\"M295 45H324M276 179H378\" stroke=\"#284e61\" stroke-width=\"1.6\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"328\" y=\"49\" text-anchor=\"start\" font-weight=\"400\">Trübung</text><text x=\"381\" y=\"183\" text-anchor=\"start\" font-weight=\"400\">Rührstab</text><text x=\"242\" y=\"158\" text-anchor=\"middle\" font-weight=\"400\">Wasserprobe</text></g></svg><figcaption>Messplatz mit Dosierung, Ag⁺-Elektrode und Trübungssensor. Die Zugabe verändert das Volumen vernachlässigbar wenig.</figcaption></figure>"
      ]
    ],
    "parts": [
      {
        "id": "gg-a03-a",
        "title": "a) Lösung und Fällung",
        "afb": 1,
        "prompt": "Formuliere für beide Salze die Lösungsgleichgewichte mit Aggregatzuständen und gib jeweils den Ausdruck für das Löslichkeitsprodukt an. Beschreibe die Bedeutung des Bodenkörpers und die Bedingung für eine thermodynamisch begünstigte Fällung.",
        "rubric": [
          [
            1,
            "AgCl mit Phasen"
          ],
          [
            1,
            "AgBr mit Phasen"
          ],
          [
            1,
            "Ausdruck für AgCl"
          ],
          [
            1,
            "Ausdruck für AgBr"
          ],
          [
            1,
            "Bodenkörper in gesättigter Lösung"
          ],
          [
            1,
            "Ionenprodukt größer als Löslichkeitsprodukt"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu a</summary><div><p>AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq) und AgBr(s) ⇌ Ag⁺(aq) + Br⁻(aq). Bei Sättigung gilt jeweils K<sub>L</sub> = c(Ag⁺) · c(X⁻), wobei X⁻ für Cl⁻ beziehungsweise Br⁻ steht. Der Bodenkörper ermöglicht im Gleichgewicht ein fortlaufendes Lösen und Anlagern. Der reine Feststoff liefert keinen veränderlichen Konzentrationsterm. Eine Fällung ist bei einem Ionenprodukt oberhalb von K<sub>L</sub> begünstigt.</p></div></details>",
        "refs": [
          "M1"
        ]
      },
      {
        "id": "gg-a03-b",
        "title": "b) Wasser als Lösungsmittel",
        "afb": 1,
        "prompt": "Skizziere je zwei Wassermoleküle in der ersten Hydrathülle eines Silber-Ions und eines Bromid-Ions. Kennzeichne die Partialladungen. Beschreibe, wie die Hydrathüllen beim Lösen entstehen.",
        "rubric": [
          [
            1,
            "Gewinkelte Wassermoleküle"
          ],
          [
            1,
            "Partialladungen"
          ],
          [
            1,
            "O-Seite zum Kation"
          ],
          [
            1,
            "H-Seite zum Anion"
          ],
          [
            1,
            "Ion-Dipol-Wechselwirkung"
          ],
          [
            1,
            "Herauslösen und Umhüllen"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu b</summary><div><figure class=\"gg-fig\"><svg viewBox=\"0 0 460 165\" role=\"img\" aria-label=\"Zum Silber-Ion zeigt die Sauerstoffseite, zum Bromid-Ion die Wasserstoffseite.\" xmlns=\"http://www.w3.org/2000/svg\"><g font-family=\"Arial, sans-serif\" font-size=\"13\" fill=\"#163545\" text-anchor=\"middle\"><circle cx=\"115\" cy=\"92\" r=\"20\" fill=\"#cfe5ea\"/><text x=\"115\" y=\"97\" text-anchor=\"middle\" font-weight=\"700\">Ag⁺</text><path d=\"M65 92L41 61M65 92L41 123\" stroke=\"#284e61\" stroke-width=\"1.6\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><rect x=\"51\" y=\"83\" width=\"28\" height=\"18\" fill=\"white\"/><text x=\"65\" y=\"96\" text-anchor=\"middle\" font-weight=\"700\">Oδ⁻</text><text x=\"41\" y=\"57\" text-anchor=\"middle\" font-weight=\"400\">Hδ⁺</text><text x=\"41\" y=\"136\" text-anchor=\"middle\" font-weight=\"400\">Hδ⁺</text><path d=\"M165 92L189 61M165 92L189 123\" stroke=\"#284e61\" stroke-width=\"1.6\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><rect x=\"151\" y=\"83\" width=\"28\" height=\"18\" fill=\"white\"/><text x=\"165\" y=\"96\" text-anchor=\"middle\" font-weight=\"700\">Oδ⁻</text><text x=\"189\" y=\"57\" text-anchor=\"middle\" font-weight=\"400\">Hδ⁺</text><text x=\"189\" y=\"136\" text-anchor=\"middle\" font-weight=\"400\">Hδ⁺</text><circle cx=\"345\" cy=\"92\" r=\"20\" fill=\"#cfe5ea\"/><text x=\"345\" y=\"97\" text-anchor=\"middle\" font-weight=\"700\">Br⁻</text><path d=\"M268 92L292 61M268 92L292 123\" stroke=\"#284e61\" stroke-width=\"1.6\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><rect x=\"254\" y=\"83\" width=\"28\" height=\"18\" fill=\"white\"/><text x=\"268\" y=\"96\" text-anchor=\"middle\" font-weight=\"700\">Oδ⁻</text><text x=\"292\" y=\"57\" text-anchor=\"middle\" font-weight=\"400\">Hδ⁺</text><text x=\"292\" y=\"136\" text-anchor=\"middle\" font-weight=\"400\">Hδ⁺</text><path d=\"M422 92L398 61M422 92L398 123\" stroke=\"#284e61\" stroke-width=\"1.6\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><rect x=\"408\" y=\"83\" width=\"28\" height=\"18\" fill=\"white\"/><text x=\"422\" y=\"96\" text-anchor=\"middle\" font-weight=\"700\">Oδ⁻</text><text x=\"398\" y=\"57\" text-anchor=\"middle\" font-weight=\"400\">Hδ⁺</text><text x=\"398\" y=\"136\" text-anchor=\"middle\" font-weight=\"400\">Hδ⁺</text></g></svg><figcaption>Schematischer Ausschnitt aus beiden Hydrathüllen. Die Anzahl der Moleküle ist beispielhaft.</figcaption></figure><p>Die polaren Wassermoleküle richten sich an den Ionen aus. Zwischen den entgegengesetzt geladenen Bereichen wirken anziehende Ion-Dipol-Wechselwirkungen. Wassermoleküle können Ionen aus dem Kristallverband herauslösen und umgeben die gelösten Ionen als Hydrathülle.</p></div></details>",
        "refs": [
          "M1"
        ]
      },
      {
        "id": "gg-a03-c",
        "title": "c) Löslichkeitsprodukte bestimmen",
        "afb": 2,
        "prompt": "Leite aus M1 K<sub>L</sub> für beide Salze bei beiden Temperaturen ab. Gib die Werte in (mol/L)² an und vergleiche die Temperaturabhängigkeit im Modell.",
        "rubric": [
          [
            1,
            "Gleiche Ionenkonzentrationen in reinem Wasser"
          ],
          [
            1,
            "K<sub>L</sub> = s²"
          ],
          [
            1,
            "Umrechnung und Einheit"
          ],
          [
            1,
            "Beide Werte bei 25 °C"
          ],
          [
            1,
            "Beide Werte bei 45 °C"
          ],
          [
            1,
            "Faktor vier begründet"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu c</summary><div><p>Aus einer Formeleinheit entsteht jeweils ein Ag⁺- und ein Halogenidion. In den einzeln angesetzten Lösungen sind daher beide Konzentrationen gleich s. Es gilt K<sub>L</sub> = s². 1 µmol/L entspricht 10<sup>−6</sup> mol/L.</p><div class=\"table-wrap\"><table id=\"halogenid-kl\"><caption>Löslichkeitsprodukte im Modell / (mol/L)²</caption><thead><tr><th scope=\"col\">Temperatur</th><th scope=\"col\">AgCl</th><th scope=\"col\">AgBr</th></tr></thead><tbody><tr><th scope=\"row\">25 °C</th><td>1,44 · 10<sup>−10</sup></td><td>3,60 · 10<sup>−13</sup></td></tr><tr><th scope=\"row\">45 °C</th><td>5,76 · 10<sup>−10</sup></td><td>1,44 · 10<sup>−12</sup></td></tr></tbody></table></div><p>Für beide Salze verdoppelt sich s von 25 auf 45 °C. Deshalb vervierfacht sich jedes Löslichkeitsprodukt.</p></div></details>",
        "refs": [
          "M1"
        ]
      },
      {
        "id": "gg-a03-d",
        "title": "d) Eine Einzelmessung auswerten",
        "afb": 2,
        "prompt": "Prüfe für M3, welche Festphase sich bilden kann. Berechne die gefällte Bromidstoffmenge und den gefällten Anteil. Falls nötig, nutze für AgCl und AgBr bei 25 °C die Werte 144 und 0,360 (µmol/L)².",
        "rubric": [
          [
            1,
            "Ionenprodukt AgCl mit Vergleich zu K<sub>L</sub>"
          ],
          [
            1,
            "Ionenprodukt AgBr mit Vergleich zu K<sub>L</sub>"
          ],
          [
            1,
            "AgBr als einzige Festphase gefolgert"
          ],
          [
            1,
            "Bromidrest 0,720 µmol/L aus dem Sättigungsansatz"
          ],
          [
            1,
            "Gefällte Bromidmenge 9,64 µmol über das Probenvolumen"
          ],
          [
            1,
            "Anteil 96,4 % bezogen auf den Anfangsbestand"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu d</summary><div><p>Mit den Ausgangskonzentrationen ergeben sich Q<sub>AgCl</sub> = 0,500 · 200 = 100 (µmol/L)² und Q<sub>AgBr</sub> = 0,500 · 20,0 = 10,0 (µmol/L)². Es gilt 100 &lt; 144 für AgCl und 10,0 &gt; 0,360 für AgBr. Das freie Ag⁺ wird auf dem gemessenen Wert gehalten. Es fällt AgBr, während Cl⁻ gelöst bleibt.</p><p>Mit vorhandenem AgBr-Feststoff gilt c(Br⁻)<sub>GGW</sub> = K<sub>L</sub>/c(Ag⁺) = 0,360/0,500 µmol/L = 0,720 µmol/L. Aus der Differenz folgt n(Br⁻)<sub>gefällt</sub> = (20,0 − 0,720) µmol/L · 0,500 L = 9,64 µmol. Der Anteil beträgt (20,0 − 0,720)/20,0 = 96,4 %.</p></div></details>",
        "refs": [
          "M2",
          "M3"
        ]
      },
      {
        "id": "gg-a03-e",
        "title": "e) Die Grenzen der Trennung",
        "afb": 2,
        "prompt": "Leite bei 25 °C die kleinste und größte freie Silberionenkonzentration ab, mit der das Ziel in M2 erreicht wird. Prüfe, ob die Aussage der zweiten Gruppe zutrifft. Erkläre, wie sich die beiden Grenzen bei 45 °C verändern. Für die Weiterrechnung kannst du bei 45 °C mit 576 und 1,44 (µmol/L)² für AgCl und AgBr arbeiten.",
        "rubric": [
          [
            1,
            "Maximaler Bromidrest"
          ],
          [
            1,
            "Untergrenze aus AgBr"
          ],
          [
            1,
            "Zahlenwert mit Einheit"
          ],
          [
            1,
            "Obergrenze aus AgCl"
          ],
          [
            1,
            "Zahlenwert mit Einheit"
          ],
          [
            1,
            "Aussage zur Trübung widerlegt"
          ],
          [
            1,
            "Faktor vier begründet"
          ],
          [
            1,
            "Beide Grenzen bei 45 °C"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu e</summary><div><p>Von 20,0 µmol/L dürfen 5 %, also 1,00 µmol/L, gelöst bleiben. Bei AgBr-Sättigung muss c(Ag⁺) daher mindestens 0,360 / 1,00 = 0,360 µmol/L betragen. Für Chlorid gilt c(Ag⁺) · 200 µmol/L ≤ K<sub>L</sub>(AgCl). Die Obergrenze ist 144 / 200 = 0,720 µmol/L. Beide Grenzen sind im Modell eingeschlossen. Die Trübung zeigt Feststoffbildung, weder vollständige Fällung noch die Identität aller gefällten Ionen. In M3 bleibt das Chlorid gelöst und sogar etwas Bromid zurück. Bei 45 °C sind beide Löslichkeitsprodukte viermal so groß. Bei unveränderten Halogenidgrenzen ergibt sich der Bereich von 1,44 bis 2,88 µmol/L.</p></div></details>",
        "refs": [
          "M1",
          "M2",
          "M3"
        ]
      },
      {
        "id": "gg-a03-f",
        "title": "f) Ein Nachweis mit Grenzen",
        "afb": 3,
        "prompt": "Plane mit M4 einen Vergleich, der bei 25 °C Hinweise auf Bromid neben Chlorid liefert. Begründe die Wahl der freien Silberionenkonzentration und der Kontrollansätze. Beurteile die Aussagekraft eines klaren Ergebnisses auch rechnerisch.",
        "rubric": [
          [
            1,
            "Gleiche Probenbedingungen"
          ],
          [
            1,
            "Sinnvoller Ag⁺-Wert unter der AgCl-Grenze"
          ],
          [
            1,
            "Negativkontrolle"
          ],
          [
            1,
            "Positivkontrolle über der Schwelle"
          ],
          [
            1,
            "Wartezeit und Vergleich zur Ausgangstrübung"
          ],
          [
            1,
            "Erwartete Befunde"
          ],
          [
            1,
            "Rechnerische Nachweisgrenze des Modells"
          ],
          [
            1,
            "Begrenzte Aussage eines negativen Befunds"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu f</summary><div><p>Vergleiche gleiche Volumina der Probe und der bromidfreien Vergleichslösung. Versetze eine dritte, sonst gleiche Vergleichslösung mit Bromid auf beispielsweise 20,0 µmol/L. Miss die Ausgangstrübungen. Stelle unter Rühren bei 25 °C in allen drei Gefäßen 0,500 µmol/L freies Ag⁺ ein. Das liegt sicher unter 0,720 µmol/L. Warte jeweils bis zu einem stabilen Signal. Die Negativkontrolle sollte klar bleiben, die Positivkontrolle durch AgBr trüb werden. Eine Zunahme in der Probe spricht im Modell für Bromid. Unter diesen Bedingungen gilt bei Sättigung c(Br⁻) = 0,360 / 0,500 = 0,720 µmol/L. Bis zu dieser Konzentration kann Bromid vollständig gelöst bleiben. Auch sehr geringe Niederschlagsmengen können unter der Empfindlichkeit des Sensors liegen. Ein klares Ergebnis schließt Bromid also nicht aus. Andere begründete Einstellungen und passende Kontrollrechnungen sind gleichwertig.</p></div></details>",
        "refs": [
          "M1",
          "M2",
          "M4"
        ]
      }
    ]
  },
  {
    "code": "A04",
    "id": "gg-a04",
    "title": "Glucose im Polarimeter",
    "focus": "Messsignal · Dynamik · Modellkritik",
    "intro": "Ein Qualitätslabor möchte schneller entscheiden, ob sich die Zusammensetzung einer Glucoselösung noch ändert. Reicht dazu ein konstanter Drehwinkel?",
    "chapters": [
      "grundlagen",
      "mwg",
      "le-chatelier"
    ],
    "time": 95,
    "materials": [
      [
        "M1",
        "Was der Drehwinkel misst",
        "<p>Gelöste α-D-Glucose (α) und β-D-Glucose (β) wandeln sich ineinander um. Die kurzlebige offenkettige Form wird im Zweiformenmodell in der Stoffbilanz vernachlässigt. Für das Modell gilt α(aq) ⇌ β(aq), mit c<sub>ges</sub> = c(α) + c(β).</p><p>Alle Messungen erfolgen bei 25 °C mit gleicher Küvettenlänge und Wellenlänge. Die optischen Beiträge addieren sich. Bei c<sub>ges</sub> = 0,100 mol/L ergeben die beiden hypothetischen reinen Formen +4,00° (α) und +1,00° (β). Die Winkelbeiträge ändern sich proportional zu den Konzentrationen. Der Leerwert ist abgezogen.</p><p>Die Kalibrierung, die Startwerte und die Zeitreihen sind synthetische Modelldaten. Für diese Kalibrierung hat der Drehwinkel die Form θ = 4,00° · c(α)/(0,100 mol/L) + 1,00° · c(β)/(0,100 mol/L).</p><figure class=\"gg-fig\"><svg viewBox=\"0 0 465 120\" role=\"img\" aria-label=\"Polarisiertes Licht durchläuft die Probe. Am Analysator wird die Drehung gegenüber dem Leerwert gemessen.\" xmlns=\"http://www.w3.org/2000/svg\"><g font-family=\"Arial, sans-serif\" font-size=\"13\" fill=\"#163545\" text-anchor=\"middle\"><path d=\"M20 60H444l-8 -5m8 5l-8 5\" stroke=\"#284e61\" stroke-width=\"1.6\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><rect x=\"148\" y=\"36\" width=\"148\" height=\"48\" rx=\"6\" fill=\"#c6ebe9\" stroke=\"#1b6061\"/><text x=\"222\" y=\"65\" text-anchor=\"middle\" font-weight=\"400\">Glucoselösung</text><circle cx=\"81\" cy=\"60\" r=\"26\" fill=\"#f2f6fa\" stroke=\"#416881\"/><path d=\"M81 40L81 80\" stroke=\"#006965\" stroke-width=\"3\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><circle cx=\"365\" cy=\"60\" r=\"26\" fill=\"#f2f6fa\" stroke=\"#416881\"/><path d=\"M355 40L375 80\" stroke=\"#006965\" stroke-width=\"3\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"81\" y=\"108\" text-anchor=\"middle\" font-weight=\"400\">Polarisator</text><text x=\"222\" y=\"108\" text-anchor=\"middle\" font-weight=\"400\">Küvette</text><text x=\"365\" y=\"108\" text-anchor=\"middle\" font-weight=\"400\">Analysator</text><text x=\"408\" y=\"36\" text-anchor=\"middle\" font-weight=\"400\">θ</text></g></svg><figcaption>Vereinfachter Strahlengang, Drehung überhöht dargestellt.</figcaption></figure>"
      ],
      [
        "M2",
        "Zeitreihen aus drei geschlossenen Küvetten",
        "<p>A startet α-reich, B startet β-reich und C startet wie A. Alle drei Ansätze enthalten 0,100 mol/L Glucose insgesamt. Die Bedingungen sind bis auf einen Beschleuniger in C gleich. Ein Beitrag des Beschleunigers zur optischen Drehung wurde im Leerwert berücksichtigt.</p><p>Die als Plateau verwendeten späten Werte sind durch weitere Modellmessungen abgesichert. Die Unsicherheit beträgt ±0,01° je Messwert. Das Labor betrachtet das Plateau im Modell als Gleichgewicht.</p><div class=\"table-wrap\"><table id=\"polarimeter-daten\"><caption>Gemessener Drehwinkel θ / °</caption><thead><tr><th scope=\"col\">t / min</th><th scope=\"col\">A</th><th scope=\"col\">B</th><th scope=\"col\">C</th></tr></thead><tbody><tr><th scope=\"row\">0</th><td>+3,40</td><td>+1,30</td><td>+3,40</td></tr><tr><th scope=\"row\">5</th><td>+2,93</td><td>+1,65</td><td>+2,64</td></tr><tr><th scope=\"row\">10</th><td>+2,64</td><td>+1,87</td><td>+2,36</td></tr><tr><th scope=\"row\">20</th><td>+2,36</td><td>+2,08</td><td>+2,22</td></tr><tr><th scope=\"row\">40</th><td>+2,22</td><td>+2,18</td><td>+2,20</td></tr><tr><th scope=\"row\">60</th><td>+2,20</td><td>+2,20</td><td>+2,20</td></tr></tbody></table></div>"
      ],
      [
        "M3",
        "Verdünnungsprobe nach Einstellung des Gleichgewichts",
        "<p>Das Labor mischt einen Teil von Ansatz A nach Erreichen des Plateaus mit demselben Volumen Wasser. Temperatur, Wellenlänge und Küvettenlänge bleiben gleich. Die Volumina addieren sich im Modell. Der Drehwinkel beträgt unmittelbar danach +1,10° und bleibt im Rahmen der Unsicherheit konstant.</p><p>Im Laborprotokoll steht: „Der Winkel halbiert sich. Deshalb muss β unmittelbar nach der Verdünnung verstärkt gebildet werden.“</p>"
      ]
    ],
    "parts": [
      {
        "id": "gg-a04-a",
        "title": "a) Verläufe vergleichen",
        "afb": 1,
        "prompt": "Beschreibe mithilfe von M2 die Verläufe A und B mit Anfangs- und Plateauwert. Nenne zwei Kennzeichen der Geschwindigkeiten von Hin- und Rückreaktion im dynamischen Gleichgewicht.",
        "rubric": [
          [
            1,
            "A fällt mit Start- und Plateauwert aus M2"
          ],
          [
            1,
            "B steigt mit Start- und Plateauwert aus M2"
          ],
          [
            1,
            "Beide Reaktionen laufen im Gleichgewicht weiter"
          ],
          [
            1,
            "Die mittleren Bruttoraten sind gleich groß"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu a</summary><div><p>In A fällt der Winkel von +3,40° auf rund +2,20°. In B steigt er von +1,30° auf rund +2,20°. Beide Kurven flachen zum gleichen Plateau ab. Die Hin- und Rückreaktion laufen im Gleichgewicht weiter. Ihre mittleren Geschwindigkeiten der beiden Reaktionen sind gleich groß und positiv.</p></div></details>",
        "refs": [
          "M2"
        ]
      },
      {
        "id": "gg-a04-b",
        "title": "b) Messwerte darstellen",
        "afb": 1,
        "prompt": "Zeichne für A und C ein gemeinsames Drehwinkel-Zeit-Diagramm mit linearer Zeitachse. Gib die konstant gehaltenen optischen Messbedingungen und die Funktion des Leerwertes an.",
        "rubric": [
          [
            1,
            "Achsen mit Einheiten"
          ],
          [
            1,
            "Lineare Zeitskala"
          ],
          [
            1,
            "Messpunkte A"
          ],
          [
            1,
            "Messpunkte C"
          ],
          [
            1,
            "Verläufe unterscheidbar"
          ],
          [
            1,
            "Küvettenlänge"
          ],
          [
            1,
            "Wellenlänge"
          ],
          [
            1,
            "Leerwert erklärt"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu b</summary><div><figure class=\"gg-fig\"><svg viewBox=\"0 0 480 280\" role=\"img\" aria-label=\"Die ersten beiden Zeitabstände sind halb so groß wie der Abstand von 10 bis 20 min.\" xmlns=\"http://www.w3.org/2000/svg\"><g font-family=\"Arial, sans-serif\" font-size=\"13\" fill=\"#163545\" text-anchor=\"middle\"><text x=\"12\" y=\"18\" text-anchor=\"start\" font-weight=\"700\">Drehwinkel θ in °</text><text x=\"460\" y=\"242\" text-anchor=\"end\" font-weight=\"700\">t in min</text><path d=\"M63.0 37V200\" stroke=\"#dde7ec\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"63.0\" y=\"218\" text-anchor=\"middle\" font-weight=\"400\">0</text><path d=\"M128.83 37V200\" stroke=\"#dde7ec\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"128.83\" y=\"218\" text-anchor=\"middle\" font-weight=\"400\">10</text><path d=\"M194.67 37V200\" stroke=\"#dde7ec\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"194.67\" y=\"218\" text-anchor=\"middle\" font-weight=\"400\">20</text><path d=\"M260.5 37V200\" stroke=\"#dde7ec\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"260.5\" y=\"218\" text-anchor=\"middle\" font-weight=\"400\">30</text><path d=\"M326.33 37V200\" stroke=\"#dde7ec\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"326.33\" y=\"218\" text-anchor=\"middle\" font-weight=\"400\">40</text><path d=\"M392.17 37V200\" stroke=\"#dde7ec\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"392.17\" y=\"218\" text-anchor=\"middle\" font-weight=\"400\">50</text><path d=\"M458.0 37V200\" stroke=\"#dde7ec\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"458.0\" y=\"218\" text-anchor=\"middle\" font-weight=\"400\">60</text><path d=\"M63 200.0H458\" stroke=\"#d0dde4\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"55\" y=\"204.0\" text-anchor=\"end\" font-weight=\"400\">2</text><path d=\"M63 159.25H458\" stroke=\"#d0dde4\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"55\" y=\"163.25\" text-anchor=\"end\" font-weight=\"400\">2,4</text><path d=\"M63 118.5H458\" stroke=\"#d0dde4\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"55\" y=\"122.5\" text-anchor=\"end\" font-weight=\"400\">2,8</text><path d=\"M63 77.75H458\" stroke=\"#d0dde4\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"55\" y=\"81.75\" text-anchor=\"end\" font-weight=\"400\">3,2</text><path d=\"M63 37.0H458\" stroke=\"#d0dde4\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"55\" y=\"41.0\" text-anchor=\"end\" font-weight=\"400\">3,6</text><path d=\"M63 37V200H458\" stroke=\"#284e61\" stroke-width=\"1.6\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><path d=\"M63.0 57.38L95.92 105.26L128.83 134.8L194.67 163.33L326.33 177.59L458.0 179.62\" stroke=\"#006965\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><circle cx=\"63.0\" cy=\"57.38\" r=\"3\" fill=\"#006965\"/><circle cx=\"95.92\" cy=\"105.26\" r=\"3\" fill=\"#006965\"/><circle cx=\"128.83\" cy=\"134.8\" r=\"3\" fill=\"#006965\"/><circle cx=\"194.67\" cy=\"163.33\" r=\"3\" fill=\"#006965\"/><circle cx=\"326.33\" cy=\"177.59\" r=\"3\" fill=\"#006965\"/><circle cx=\"458.0\" cy=\"179.62\" r=\"3\" fill=\"#006965\"/><path d=\"M65 264h29\" stroke=\"#006965\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"none\"/><text x=\"100\" y=\"268\" text-anchor=\"start\" font-weight=\"700\">A</text><path d=\"M63.0 57.38L95.92 134.8L128.83 163.33L194.67 177.59L326.33 179.62L458.0 179.62\" stroke=\"#b14a16\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"8 4\"/><circle cx=\"63.0\" cy=\"57.38\" r=\"3\" fill=\"#b14a16\"/><circle cx=\"95.92\" cy=\"134.8\" r=\"3\" fill=\"#b14a16\"/><circle cx=\"128.83\" cy=\"163.33\" r=\"3\" fill=\"#b14a16\"/><circle cx=\"194.67\" cy=\"177.59\" r=\"3\" fill=\"#b14a16\"/><circle cx=\"326.33\" cy=\"179.62\" r=\"3\" fill=\"#b14a16\"/><circle cx=\"458.0\" cy=\"179.62\" r=\"3\" fill=\"#b14a16\"/><path d=\"M203 264h29\" stroke=\"#b14a16\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-dasharray=\"8 4\"/><text x=\"238\" y=\"268\" text-anchor=\"start\" font-weight=\"700\">C</text></g></svg><figcaption>Die ersten beiden Zeitabstände sind halb so groß wie der Abstand von 10 bis 20 min.</figcaption></figure><p>Küvettenlänge und Wellenlänge bleiben gleich. Der Leerwert korrigiert den Beitrag der übrigen Bestandteile einschließlich des Beschleunigers zur optischen Drehung.</p></div></details>",
        "refs": [
          "M1",
          "M2"
        ]
      },
      {
        "id": "gg-a04-c",
        "title": "c) Gleichgewicht aus dem Signal bestimmen",
        "afb": 2,
        "prompt": "Bestimme aus M1 und dem 60-min-Wert von A in M2 die Konzentrationen beider Formen und K<sub>c</sub>. Erkläre die Einheit.",
        "rubric": [
          [
            1,
            "c(α) + c(β) = 0,100 mol/L verwendet"
          ],
          [
            1,
            "Kalibriergleichung mit dem Plateauwert korrekt angesetzt"
          ],
          [
            1,
            "c(β) ≈ 0,0600 mol/L"
          ],
          [
            1,
            "c(α) ≈ 0,0400 mol/L"
          ],
          [
            1,
            "MWG als Quotient der Gleichgewichtskonzentrationen"
          ],
          [
            1,
            "K<sub>c</sub> ≈ 1,50 mit Begründung der Einheitenkürzung"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu c</summary><div><p>Setze c(α) = 0,100 mol/L − c(β). Damit gilt im unverdünnten Ansatz θ = 4,00° − 3,00° · c(β)/(0,100 mol/L).</p><p>Bei θ = +2,20° ergibt sich c(β) = (4,00 − 2,20)/3,00 · 0,100 mol/L = 0,0600 mol/L. Aus der Bilanz folgt c(α) = 0,0400 mol/L.</p><p>Für α ⇌ β gilt K<sub>c</sub> = c(β)<sub>GGW</sub>/c(α)<sub>GGW</sub> = 0,0600/0,0400 = 1,50. Die identischen Konzentrationseinheiten kürzen sich. Gleichwertig ist die Rechnung über die beiden Anteile 0,60 und 0,40.</p></div></details>",
        "refs": [
          "M1",
          "M2"
        ]
      },
      {
        "id": "gg-a04-d",
        "title": "d) Netto-Bildungsrate ermitteln",
        "afb": 2,
        "prompt": "Berechne für A die mittlere Netto-Bildungsrate von β von Minute 5 bis Minute 10. Deute das Vorzeichen und erkläre, was sich daraus über die Geschwindigkeiten der beiden Einzelreaktionen ableiten lässt.",
        "rubric": [
          [
            1,
            "Winkeldifferenz −0,29° aus M2"
          ],
          [
            1,
            "Konzentrationszunahme ≈ 0,00967 mol/L mit Kalibrierung"
          ],
          [
            1,
            "Netto-Bildungsrate ≈ +1,9 · 10<sup>−3</sup> mol/(L·min)"
          ],
          [
            1,
            "Positives Vorzeichen als Netto-Bildung erkannt"
          ],
          [
            1,
            "Differenz der Einzelraten gedeutet und Einzelwerte offengelassen"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu d</summary><div><p>Im unverdünnten A gilt für die Änderung Δc(β) = −Δθ · (0,100 mol/L)/(3,00°). Von Minute 5 zu Minute 10 sinkt θ von +2,93° auf +2,64°. Es folgt Δc(β) = +0,00967 mol/L.</p><p>Teile durch Δt = 5 min. Die mittlere Netto-Bildungsrate beträgt rund +1,9 · 10<sup>−3</sup> mol/(L·min). β nimmt zu. Da das Stoffmengenverhältnis 1 : 1 beträgt, ist die mittlere Hinrate um diesen Wert größer als die Rückrate. Aus der Differenz lassen sich die beiden Bruttoraten einzeln nicht bestimmen.</p></div></details>",
        "refs": [
          "M1",
          "M2"
        ]
      },
      {
        "id": "gg-a04-e",
        "title": "e) Verdünnung erklären",
        "afb": 2,
        "prompt": "Überprüfe die Aussage in M3 mithilfe des Verhältnisses c(β)/c(α) unmittelbar nach dem Mischen und der Kalibrierung. Nutze bei Bedarf 0,0400 und 0,0600 mol/L für α und β vor dem Mischen.",
        "rubric": [
          [
            1,
            "Volumen verdoppelt bei konstanten Stoffmengen"
          ],
          [
            1,
            "Sofortkonzentrationen 0,0200 und 0,0300 mol/L"
          ],
          [
            1,
            "Momentanes Verhältnis entspricht dem Gleichgewichtswert 1,50"
          ],
          [
            1,
            "Unveränderte Gleichgewichtslage hergeleitet"
          ],
          [
            1,
            "Halber Winkel aus der Konzentrationsabhängigkeit erklärt"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu e</summary><div><p>Das Volumen verdoppelt sich. Da unmittelbar beim Mischen die Stoffmengen der beiden Formen unverändert bleiben, ergeben sich c(α) = 0,0200 mol/L und c(β) = 0,0300 mol/L. Q<sub>c</sub> ist der Quotient der momentanen Konzentrationen. Er beträgt 0,0300/0,0200 = 1,50 und entspricht K<sub>c</sub> bei 25 °C. Das Modell sagt daher keine Verschiebung voraus.</p><p>Nach M1 halbieren sich beide Winkelbeiträge. 4,00° · 0,20 + 1,00° · 0,30 = +1,10°. Die Messung entspricht der Verdünnung bei gleichem Verhältnis der Formen.</p></div></details>",
        "refs": [
          "M1",
          "M3"
        ]
      },
      {
        "id": "gg-a04-f",
        "title": "f) Die Gegenrichtung untersuchen",
        "afb": 2,
        "prompt": "Bestimme für den Start von B die Konzentrationen beider Formen. Leite daraus die Richtung der Nettoreaktion ab und vergleiche mit M2.",
        "rubric": [
          [
            1,
            "Bilanz und Kalibrierung"
          ],
          [
            1,
            "Beide Startwerte"
          ],
          [
            1,
            "Vergleich mit Gleichgewichtsverhältnis"
          ],
          [
            1,
            "Richtung und Messsignal verknüpft"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu f</summary><div><p>Bei insgesamt 0,100 mol/L gilt c(β) = (4,00 − 1,30)/3,00 · 0,100 mol/L = 0,0900 mol/L und c(α) = 0,0100 mol/L. Das Verhältnis β zu α beträgt 9 und liegt über dem Gleichgewichtswert 1,50. Netto bildet sich α. Da α stärker dreht, nimmt der Drehwinkel wie in M2 zu.</p></div></details>",
        "refs": [
          "M1",
          "M2"
        ]
      },
      {
        "id": "gg-a04-g",
        "title": "g) Beschleuniger beurteilen und Kontrolle planen",
        "afb": 3,
        "prompt": "Beurteile anhand von M1 und M2, ob C mit einer rein katalytischen Wirkung vereinbar ist. Entwirf eine ergänzende Kontrolle aus der β-reichen Startmischung, die schnellere Einstellung und eine geänderte Gleichgewichtslage unterscheiden kann. Erläutere eine Grenze deines Nachweises.",
        "rubric": [
          [
            1,
            "Zeitvergleich an einem geeigneten Messwert"
          ],
          [
            1,
            "Plateaus verglichen"
          ],
          [
            1,
            "Messunsicherheit berücksichtigt"
          ],
          [
            1,
            "Katalyse beider Richtungen als vereinbar beurteilt"
          ],
          [
            1,
            "β-reiche Ansätze mit und ohne Zusatz"
          ],
          [
            1,
            "Bedingungen kontrolliert"
          ],
          [
            1,
            "Vorhersagen für beide Hypothesen"
          ],
          [
            1,
            "Grenze des Nachweises oder zusätzliche Absicherung"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu g</summary><div><p>C erreicht schon bei 10 min +2,36°, A diesen Wert erst bei 20 min. Beide erreichen +2,20°. Bei gleicher Kalibrierung bedeutet das dieselbe Gleichgewichtszusammensetzung. Die Messdaten passen daher zu einem Katalysator, der beide Richtungen beschleunigt und K<sub>c</sub> gleich lässt. Ein einzelner Startansatz beweist den Mechanismus nicht. Kleine Verschiebungen können innerhalb der Messunsicherheit liegen.</p><p>Setze zwei β-reiche Proben wie B an, eine mit Beschleuniger wie in C und eine ohne. Halte Startzusammensetzung, c<sub>ges</sub>, Temperatur und optische Messbedingungen gleich. Prüfe den Leerwert und zeichne beide Zeitreihen bis zu stabilen Endwerten auf. Bei einer rein katalytischen Wirkung steigt der Winkel mit Beschleuniger schneller zum gleichen Plateau. Ein reproduzierbar anderer Endwert außerhalb der Unsicherheit spricht für eine geänderte Zusammensetzung, sofern die Kalibrierung weiter gilt. Wiederholungen oder ein unabhängiger Nachweis der Anomeranteile stärken die Aussage.</p></div></details>",
        "refs": [
          "M1",
          "M2"
        ]
      }
    ]
  }
]);
