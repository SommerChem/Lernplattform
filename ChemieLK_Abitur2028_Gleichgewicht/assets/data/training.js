cases.push(...[
  {
    "id": "ester",
    "title": "Was verrät die Säureprobe?",
    "focus": "Estergleichgewicht · Datenauswertung",
    "time": 30,
    "intro": "Ein Labor untersucht die reversible Bildung von Methansäuremethylester. Kann eine frühe Probe als Grundlage für die Prozessplanung dienen?",
    "materials": [
      [
        "M1",
        "Proben aus einem verschlossenen Ansatz",
        "<p>Modellversuch bei konstantem T und V. Säure und Methanol starten mit je 0,84 mol/L, Ester und Wasser fehlen. Eine Analysenmethode erfasst selektiv die verbliebene Methansäure. Die Unsicherheit jedes Konzentrationswertes beträgt ±0,01 mol/L.</p><p class=\"equation\">HCOOH + CH₃OH ⇌ HCOOCH₃ + H₂O</p><div class=\"table-wrap\"><table><caption>Synthetische Messreihe</caption><thead><tr><th scope=\"col\">Zeit / min</th><th scope=\"col\">0</th><th scope=\"col\">4</th><th scope=\"col\">8</th><th scope=\"col\">16</th><th scope=\"col\">32</th><th scope=\"col\">48</th></tr></thead><tbody><tr><th scope=\"row\">c(Säure) / (mol/L)</th><td>0,84</td><td>0,55</td><td>0,39</td><td>0,31</td><td>0,30</td><td>0,30</td></tr></tbody></table></div>"
      ],
      [
        "M2",
        "Zwei Prozessvorschläge",
        "<p>Vorschlag A sieht bei gleicher Temperatur und gleichen Anfangsmengen einen wirksameren Katalysator vor. Vorschlag B entfernt nach Erreichen des Plateaus einen Teil des Esters selektiv. Volumenänderungen seien vernachlässigbar. Ziel ist, aus derselben Säuremenge insgesamt mehr Ester zu gewinnen.</p>"
      ]
    ],
    "parts": [
      {
        "id": "abi-ester-a",
        "afb": 1,
        "title": "a) Verlauf beschreiben",
        "prompt": "Beschreibe die Konzentrationsentwicklung und belege den Übergang zum Plateau mit M1. Nenne zusätzlich die Kennzeichen des dynamischen Gleichgewichts auf Stoff- und Teilchenebene.",
        "rubric": [
          [
            1,
            "Teilkriterium 1 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 2 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 3 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 4 · Punkte aus der Kursbesprechung"
          ],
          [
            2,
            "Teilkriterium 5 · Punkte aus der Kursbesprechung"
          ]
        ]
      },
      {
        "id": "abi-ester-b",
        "afb": 2,
        "title": "b) Gleichgewicht quantifizieren",
        "prompt": "Berechne aus den letzten beiden Messpunkten alle Gleichgewichtskonzentrationen und Kc. Erläutere, weshalb Wasser im MWG berücksichtigt wird.",
        "rubric": [
          [
            1,
            "Teilkriterium 1 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 2 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 3 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 4 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 5 · Punkte aus der Kursbesprechung"
          ]
        ]
      },
      {
        "id": "abi-ester-c",
        "afb": 2,
        "title": "c) Probenzeit prüfen",
        "prompt": "Ein Mitarbeiter verwendet den 4-min-Wert als Gleichgewichtswert. Beurteile das Vorgehen anhand von M1 und erkläre die Netto-Reaktionsrichtung nach Minute 4.",
        "rubric": [
          [
            1,
            "Teilkriterium 1 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 2 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 3 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 4 · Punkte aus der Kursbesprechung"
          ]
        ]
      },
      {
        "id": "abi-ester-d",
        "afb": 3,
        "title": "d) Verfahren beurteilen",
        "prompt": "Beurteile die Vorschläge aus M2 am genannten Ziel. Unterscheide Esterkonzentration im Reaktor und insgesamt gewonnene Estermenge.",
        "rubric": [
          [
            1,
            "Teilkriterium 1 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 2 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 3 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 4 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 5 · Punkte aus der Kursbesprechung"
          ]
        ]
      }
    ]
  },
  {
    "id": "ammoniak",
    "title": "Welchen Betriebspunkt wählen?",
    "focus": "Ammoniaksynthese · Technikbewertung",
    "time": 30,
    "intro": "Ein Werk vergleicht drei Betriebsweisen desselben Reaktors. Im nächsten Monat gelten eine Lieferverpflichtung und eine Grenze für die Kompressionsarbeit.",
    "materials": [
      [
        "M1",
        "Daten des Reaktors",
        "<p>Je Versuch strömen 100 mol N₂/min und 300 mol H₂/min ohne Produkt ein. Der Umsatz ist der Anteil des eintretenden N₂, der reagiert. Es gelten die angegebenen stationären Modellwerte. Die Gleichgewichtsspalte bezieht sich jeweils auf den gleichen Zulauf.</p><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Variante</th><th scope=\"col\">T / °C</th><th scope=\"col\">p / bar</th><th scope=\"col\">N₂-Umsatz im Gleichgewicht</th><th scope=\"col\">N₂-Umsatz tatsächlich</th><th scope=\"col\">Kompressionsarbeit¹</th></tr></thead><tbody><tr><th scope=\"row\">A</th><td>400</td><td>150</td><td>46 %</td><td>18 %</td><td>3,0</td></tr><tr><th scope=\"row\">B</th><td>450</td><td>150</td><td>33 %</td><td>25 %</td><td>3,0</td></tr><tr><th scope=\"row\">C</th><td>450</td><td>200</td><td>39 %</td><td>30 %</td><td>4,4</td></tr></tbody></table></div><p>¹ Vergleichbare Energieeinheiten pro Minute. In allen Varianten wird derselbe Katalysator eingesetzt.</p>"
      ],
      [
        "M2",
        "Auftrag und Stoffkreislauf",
        "<p>Gefordert sind mindestens 48 mol NH₃ pro Minute am Reaktorausgang. Maximal 3,5 Energieeinheiten pro Minute stehen für die Kompression zur Verfügung. Nach dem Reaktor wird das Gas gekühlt, NH₃ abgetrennt und Restgas zurückgeleitet. Für den Vergleich in M1 ist die Zusammensetzung am Reaktoreintritt festgelegt.</p>"
      ]
    ],
    "parts": [
      {
        "id": "abi-hb-a",
        "afb": 1,
        "title": "a) Stoffströme darstellen",
        "prompt": "Formuliere die Synthesegleichung mit Aggregatzuständen. Beschreibe die Funktion von Kühler und Rückführung aus M2. Nenne außerdem den thermischen Charakter der Hinreaktion, einen typischen Katalysator und eine Verwendung des Produkts.",
        "rubric": [
          [
            1,
            "Teilkriterium 1 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 2 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 3 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 4 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 5 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 6 · Punkte aus der Kursbesprechung"
          ]
        ]
      },
      {
        "id": "abi-hb-b",
        "afb": 2,
        "title": "b) Temperaturvergleich erklären",
        "prompt": "Vergleiche A und B unter Verwendung beider Umsatzspalten. Erkläre die gegenläufige Entwicklung.",
        "rubric": [
          [
            1,
            "Teilkriterium 1 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 2 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 3 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 4 · Punkte aus der Kursbesprechung"
          ]
        ]
      },
      {
        "id": "abi-hb-c",
        "afb": 2,
        "title": "c) Produktionsraten berechnen",
        "prompt": "Berechne die tatsächliche NH₃-Produktion pro Minute für A, B und C. Begründe anhand der Gasstoffmengen, warum C einen höheren Gleichgewichtsumsatz als B erlaubt.",
        "rubric": [
          [
            1,
            "Teilkriterium 1 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 2 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 3 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 4 · Punkte aus der Kursbesprechung"
          ]
        ]
      },
      {
        "id": "abi-hb-d",
        "afb": 3,
        "title": "d) Betriebsweise beurteilen",
        "prompt": "Wähle einen Betriebspunkt nach M2 und untersuche die Entscheidung, falls die Grenze für Kompressionsarbeit auf 4,5 steigt. Als weiteres Ziel soll dann die Arbeit pro mol NH₃ minimiert werden. Ersatzwerte für die Raten: 36, 50 und 60 mol/min.",
        "rubric": [
          [
            1,
            "Teilkriterium 1 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 2 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 3 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 4 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 5 · Punkte aus der Kursbesprechung"
          ]
        ]
      }
    ]
  },
  {
    "id": "fluorid",
    "title": "Bleibt das Spülwasser klar?",
    "focus": "Fällung · Stoffbilanz · Nachweisgrenze",
    "time": 30,
    "intro": "Zwei getrennte Spülwasserströme enthalten Calcium- bzw. Fluorid-Ionen. Vor dem Zusammenführen soll die mögliche Bildung eines Feststoffs abgeschätzt werden.",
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
      ]
    ],
    "parts": [
      {
        "id": "abi-salz-a",
        "afb": 1,
        "title": "a) Gleichgewicht formulieren",
        "prompt": "Formuliere die Lösungsgleichung mit Phasen sowie den Ausdruck für das Löslichkeitsprodukt. Erläutere die Rolle des Bodenkörpers. Beschreibe die Orientierung der Wasserdipole an den beiden Ionensorten.",
        "rubric": [
          [
            1,
            "Teilkriterium 1 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 2 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 3 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 4 · Punkte aus der Kursbesprechung"
          ],
          [
            2,
            "Teilkriterium 5 · Punkte aus der Kursbesprechung"
          ]
        ]
      },
      {
        "id": "abi-salz-b",
        "afb": 2,
        "title": "b) Mischung auswerten",
        "prompt": "Berechne aus M1 die beiden Ionenkonzentrationen unmittelbar nach dem Mischen und entscheide, ob eine Fällung begünstigt ist.",
        "rubric": [
          [
            1,
            "Teilkriterium 1 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 2 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 3 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 4 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 5 · Punkte aus der Kursbesprechung"
          ]
        ]
      },
      {
        "id": "abi-salz-c",
        "afb": 2,
        "title": "c) Beobachtung erklären",
        "prompt": "Erkläre die in M2 beschriebene Zeitfolge. Begründe, weshalb du für das frisch gemischte Spülwasser die Gleichung c(F⁻) = 2 · c(Ca²⁺) nicht voraussetzen darfst.",
        "rubric": [
          [
            1,
            "Teilkriterium 1 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 2 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 3 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 4 · Punkte aus der Kursbesprechung"
          ]
        ]
      },
      {
        "id": "abi-salz-d",
        "afb": 3,
        "title": "d) Vorbehandlung beurteilen",
        "prompt": "Beurteile rechnerisch die Maßnahme in M2. Erkläre auch, was sich dadurch an der gesamten Fluoridmenge ändert. Verwende bei Bedarf als Ersatzwert das ursprüngliche Ionenprodukt 1,44 · 10⁻⁹ mol³/L³.",
        "rubric": [
          [
            1,
            "Teilkriterium 1 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 2 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 3 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 4 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 5 · Punkte aus der Kursbesprechung"
          ]
        ]
      }
    ]
  },
  {
    "id": "gasprobe",
    "title": "Zwei unbekannte Störungen",
    "focus": "Gasgleichgewicht · Diagrammdiagnose",
    "time": 30,
    "intro": "Eine Messanlage registriert zwei Eingriffe in dasselbe Gasgleichgewicht. Das Protokoll mit den Ventilstellungen ist verloren gegangen.",
    "materials": [
      [
        "M1",
        "Zeitverlauf zweier unabhängiger Versuche",
        "<p>Bei beiden Versuchen startet das ideale Gasgemisch im selben Gleichgewicht: 2 A(g) ⇌ A₂(g). Nur isotherme Volumenänderung oder Temperaturänderung bei festem Volumen kommen infrage. Vor und nach jedem Eingriff ist das Gefäß stofflich geschlossen. Die beiden Endpunkte sind Gleichgewichte.</p><div class=\"exam-plot\"></div><div class=\"table-wrap\"><table><caption>Synthetische, gerundete Modellwerte. Beim Versuch II wurde erwärmt, falls die Störung thermisch war.</caption><thead><tr><th scope=\"col\">Versuch · Zustand</th><th scope=\"col\">c(A) / (mol/L)</th><th scope=\"col\">c(A₂) / (mol/L)</th></tr></thead><tbody><tr><th scope=\"row\">I und II · vorher</th><td>0,20</td><td>0,20</td></tr><tr><th scope=\"row\">I · sofort danach</th><td>0,40</td><td>0,40</td></tr><tr><th scope=\"row\">I · neues Plateau</th><td>0,30</td><td>0,45</td></tr><tr><th scope=\"row\">II · sofort danach</th><td>0,20</td><td>0,20</td></tr><tr><th scope=\"row\">II · neues Plateau</th><td>0,30</td><td>0,15</td></tr></tbody></table></div>"
      ],
      [
        "M2",
        "Deutung aus dem Schichtbuch",
        "<p>„Bei beiden Versuchen endet c(A) bei 0,30 mol/L. Deshalb muss derselbe Gleichgewichtszustand vorliegen. Die Grafik zeigt außerdem für Versuch I den genauen Zeitpunkt des ersten Teilchenstoßes.“</p>"
      ]
    ],
    "parts": [
      {
        "id": "abi-gas-a",
        "afb": 1,
        "title": "a) Befunde beschreiben",
        "prompt": "Beschreibe mithilfe von M1 Sprung und nachfolgenden Verlauf beider Konzentrationen in Versuch I. Beschreibe auch Versuch II und gib für beide Versuche an, woran das Endniveau erkennbar ist.",
        "rubric": [
          [
            1,
            "Teilkriterium 1 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 2 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 3 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 4 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 5 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 6 · Punkte aus der Kursbesprechung"
          ]
        ]
      },
      {
        "id": "abi-gas-b",
        "afb": 2,
        "title": "b) Konstanten bestimmen",
        "prompt": "Berechne Kc vor dem Eingriff sowie an den Endpunkten der Versuche I und II. Ordne beiden Versuchen den Eingriff zu.",
        "rubric": [
          [
            1,
            "Teilkriterium 1 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 2 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 3 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 4 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 5 · Punkte aus der Kursbesprechung"
          ]
        ]
      },
      {
        "id": "abi-gas-c",
        "afb": 2,
        "title": "c) Thermischen Charakter ableiten",
        "prompt": "Leite aus Versuch II ab, ob die Bildung von A₂ exotherm oder endotherm verläuft. Gib die erwartete Wirkung eines Katalysators auf das neue Plateau an.",
        "rubric": [
          [
            1,
            "Teilkriterium 1 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 2 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 3 · Punkte aus der Kursbesprechung"
          ]
        ]
      },
      {
        "id": "abi-gas-d",
        "afb": 3,
        "title": "d) Aussagekraft beurteilen",
        "prompt": "Beurteile beide Aussagen in M2 anhand von M1. Gib an, welche zusätzliche Art von Information zur Untersuchung einzelner Ereignisse nötig wäre.",
        "rubric": [
          [
            1,
            "Teilkriterium 1 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 2 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 3 · Punkte aus der Kursbesprechung"
          ],
          [
            1,
            "Teilkriterium 4 · Punkte aus der Kursbesprechung"
          ]
        ]
      }
    ]
  }
]);
