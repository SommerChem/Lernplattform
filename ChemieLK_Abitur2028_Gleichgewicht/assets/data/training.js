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
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu a</summary><div><p>Bis Minute 8 sinkt c(Säure) stark von 0,84 auf 0,39 mol/L, danach langsamer. Bei 32 und 48 min liegt sie bei 0,30 mol/L. Bereits der Wert bei 16 min ist im Rahmen der Unsicherheit mit dem Plateau vereinbar. Die Konzentrationen bleiben makroskopisch konstant. Auf Teilchenebene laufen Hin- und Rückreaktion mit gleichen, von null verschiedenen mittleren Raten weiter. Die Messreihe zeigt nur, ab wann ein Plateau im Rahmen der Messunsicherheit erkennbar ist.</p></div></details>"
      },
      {
        "id": "abi-ester-b",
        "afb": 2,
        "title": "b) Gleichgewicht quantifizieren",
        "prompt": "Berechne aus den letzten beiden Messpunkten alle Gleichgewichtskonzentrationen und Kc. Erläutere, weshalb Wasser im MWG berücksichtigt wird.",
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
            "Kc = 3,24, ohne Einheit in dieser Konvention"
          ],
          [
            1,
            "Rolle des Wassers begründet"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu b</summary><div><p>Die beiden letzten Messpunkte liefern c(Säure) = 0,30 mol/L. Aus 0,84 − 0,30 = 0,54 mol/L Umsatz folgen je 0,30 mol/L Säure und Methanol sowie je 0,54 mol/L Ester und Wasser. Kc = c(Ester) · c(Wasser) / [c(Säure) · c(Methanol)] = (0,54 mol/L)²/(0,30 mol/L)² = 3,24. Die Einheiten kürzen sich. Wasser entsteht im homogenen Gemisch und seine Konzentration ändert sich.</p></div></details>"
      },
      {
        "id": "abi-ester-c",
        "afb": 2,
        "title": "c) Probenzeit prüfen",
        "prompt": "Ein Mitarbeiter verwendet den 4-min-Wert als Gleichgewichtswert. Überprüfe die Annahme anhand von M1 und erkläre die Netto-Reaktionsrichtung nach Minute 4.",
        "rubric": [
          [
            1,
            "Spätere Änderung quantitativ belegt"
          ],
          [
            1,
            "Messunsicherheit bzw. fehlendes Plateau gewürdigt"
          ],
          [
            1,
            "Folgerung für Kc"
          ],
          [
            1,
            "Ratenvergleich richtig erklärt"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu c</summary><div><p>Nach Minute 4 sinkt die Säurekonzentration um weitere 0,25 mol/L. Selbst bei entgegengesetzten Abweichungen beider Messwerte von je 0,01 mol/L bleiben mindestens 0,23 mol/L Unterschied. Der Wert liegt vor dem Plateau und eignet sich nicht zur Ermittlung von Kc. Säure wird netto verbraucht, daher überwiegt die Hinreaktion.</p></div></details>"
      },
      {
        "id": "abi-ester-d",
        "afb": 3,
        "title": "d) Verfahren beurteilen",
        "prompt": "Beurteile die Vorschläge aus M2 am genannten Ziel. Unterscheide Esterkonzentration im Reaktor und insgesamt gewonnene Estermenge.",
        "rubric": [
          [
            1,
            "Katalyse kinetisch begründet"
          ],
          [
            1,
            "Gleiche Gleichgewichtsausbeute bei A"
          ],
          [
            1,
            "Sprung und Nachbildung bei B"
          ],
          [
            1,
            "Gesamtmenge und Reaktorkonzentration unterschieden"
          ],
          [
            1,
            "Zielbezogenes Urteil mit Bedingung"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu d</summary><div><p>A beschleunigt Hin- und Rückreaktion. Das gleiche Plateau wird früher erreicht. Bei ausreichender Reaktionszeit liefert A pro Ansatz dieselbe Estermenge. Bei B sinkt c(Ester) sofort. Danach bildet sich aus verbliebenen Edukten weiterer Ester. Entnommener plus verbleibender Ester können zusammen die vorherige Estermenge übersteigen. Für das Mengenziel eignet sich B, sofern die Trennung tatsächlich selektiv gelingt.</p></div></details>"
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
        "id": "abi-hb-a",
        "afb": 1,
        "title": "a) Stoffströme darstellen",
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
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu a</summary><div><p>N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g). Durch Abkühlen kondensiert Ammoniak und kann als Flüssigkeit abgezogen werden. Nicht umgesetzter Stickstoff und Wasserstoff gelangen wieder in den Reaktor. Die Hinreaktion ist exotherm. Ein typischer Katalysator ist eisenbasiert. NH₃ dient unter anderem als Ausgangsstoff für Stickstoffdünger.</p></div></details>"
      },
      {
        "id": "abi-hb-b",
        "afb": 2,
        "title": "b) Temperaturvergleich erklären",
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
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu b</summary><div><p>Bei 150 bar sinkt der Gleichgewichtsumsatz beim Erwärmen von 46 auf 33 %, weil die Ammoniakbildung exotherm ist. Der tatsächliche Umsatz steigt von 18 auf 25 %. Die höhere Temperatur beschleunigt die Einstellung, sodass in der verfügbaren Verweilzeit mehr umgesetzt wird.</p></div></details>"
      },
      {
        "id": "abi-hb-c",
        "afb": 2,
        "title": "c) Produktionsraten berechnen",
        "prompt": "Berechne die tatsächliche NH₃-Produktion pro Minute für A, B und C. Begründe anhand der Gasstoffmengen, warum C einen höheren Gleichgewichtsumsatz als B erlaubt.",
        "rubric": [
          [
            1,
            "Allgemeiner Ansatz mit Faktor zwei"
          ],
          [
            1,
            "A korrekt mit Einheit"
          ],
          [
            1,
            "B und C korrekt mit Einheit"
          ],
          [
            1,
            "Druckwirkung über Gasstoffmengen begründet"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu c</summary><div><p>Je mol umgesetztem N₂ entstehen zwei mol NH₃. Mit 2 · 100 mol/min · Umsatz ergeben sich für A 36 mol/min (0,18), für B 50 mol/min (0,25) und für C 60 mol/min (0,30). Bei gleicher Temperatur begünstigt der höhere Druck die Produktseite: Pro Reaktionsumsatz entstehen 2 mol gasförmiges NH₃ aus insgesamt 4 mol gasförmigen Edukten.</p></div></details>"
      },
      {
        "id": "abi-hb-d",
        "afb": 3,
        "title": "d) Betriebsweise beurteilen",
        "prompt": "Wähle einen Betriebspunkt nach M2 und untersuche die Entscheidung, falls die Grenze für Kompressionsarbeit auf 4,5 steigt. Als weiteres Ziel soll dann die Arbeit pro mol NH₃ minimiert werden. Ersatzwerte für die Raten: 36, 50 und 60 mol/min.",
        "rubric": [
          [
            1,
            "A mit Liefermenge ausgeschlossen"
          ],
          [
            1,
            "C mit ursprünglicher Grenze ausgeschlossen und B gewählt"
          ],
          [
            1,
            "Neue zulässige Varianten bestimmt"
          ],
          [
            1,
            "Beide spezifischen Arbeitswerte richtig berechnet"
          ],
          [
            1,
            "Zielbezogen entschieden"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu d</summary><div><p>Bei Grenze 3,5 ist nur B zulässig. A liefert 36 mol/min und verfehlt damit die geforderten 48 mol/min. C überschreitet mit 4,4 Energieeinheiten/min die Arbeitsgrenze von 3,5. Bei 4,5 erfüllen B und C beide Mindestbedingungen. Arbeit je mol: B 3,0/50 = 0,060, C 4,4/60 ≈ 0,073 Energieeinheiten/mol. Nach dem neuen Ziel bleibt B günstiger.</p></div></details>"
      }
    ]
  },
  {
    "id": "fluorid",
    "title": "Bleibt das Spülwasser klar?",
    "focus": "Fällung · Stoffbilanz · Übersättigung",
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
            "Korrekte Gleichung mit Phasen und Ladungen"
          ],
          [
            1,
            "KL-Ausdruck mit Exponent"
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
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu a</summary><div><p>CaF₂(s) ⇌ Ca²⁺(aq) + 2 F⁻(aq). KL = c(Ca²⁺) · c(F⁻)². Der reine Feststoff liefert keinen variablen Konzentrationsterm. Solange Feststoff vorhanden ist, können Ionen an seiner Oberfläche ausgetauscht werden. Die polaren Wassermoleküle bilden Hydrathüllen. Die partiell negativ geladene Sauerstoffseite zeigt zum Calcium-Ion, die partiell positiv geladene Wasserstoffseite zum Fluorid-Ion.</p></div></details>"
      },
      {
        "id": "abi-salz-b",
        "afb": 2,
        "title": "b) Mischung auswerten",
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
            "Vergleich mit KL und Entscheidung"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu b</summary><div><p>V = 0,600 L. c(Ca²⁺) = 0,200 · 0,0030/0,600 = 0,0010 mol/L. c(F⁻) = 0,400 · 0,0018/0,600 = 0,0012 mol/L. Das Ionenprodukt beträgt 0,0010 · 0,0012² = 1,44 · 10⁻⁹ mol³/L³. Es ist 45-mal so groß wie KL. CaF₂ kann ausfallen.</p></div></details>"
      },
      {
        "id": "abi-salz-c",
        "afb": 2,
        "title": "c) Beobachtung erklären",
        "prompt": "Erkläre die in M2 beschriebene Zeitfolge. Begründe, weshalb du für das frisch gemischte Spülwasser die Gleichung c(F⁻) = 2 · c(Ca²⁺) nicht voraussetzen darfst.",
        "rubric": [
          [
            1,
            "Übersättigung vor sichtbarem Niederschlag"
          ],
          [
            1,
            "Zeitliche Verzögerung physikalisch gedeutet"
          ],
          [
            1,
            "Unabhängige Herkunft der Ionen"
          ],
          [
            1,
            "Stöchiometrie gilt für Änderungen"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu c</summary><div><p>Übersättigung beschreibt die thermodynamische Möglichkeit der Fällung. Keimbildung, Wachstum und Sichtbarkeit brauchen Zeit. Die gelösten Ionen stammen aus separat dosierten Strömen. Nur ihre durch CaF₂-Fällung verursachten Stoffmengenänderungen stehen im Verhältnis 2 : 1.</p></div></details>"
      },
      {
        "id": "abi-salz-d",
        "afb": 3,
        "title": "d) Vorbehandlung beurteilen",
        "prompt": "Beurteile rechnerisch die Maßnahme in M2. Erkläre auch, was sich dadurch an der gesamten Fluoridmenge ändert. Verwende bei Bedarf als Ersatzwert das ursprüngliche Ionenprodukt 1,44 · 10⁻⁹ mol³/L³.",
        "rubric": [
          [
            1,
            "Volumenfaktor vier"
          ],
          [
            1,
            "Kubische Änderung erklärt"
          ],
          [
            1,
            "Neuer Wert mit Einheit"
          ],
          [
            1,
            "Fällungsentscheidung begründet"
          ],
          [
            1,
            "Konzentration und Stoffmenge unterschieden"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu d</summary><div><p>Das Volumen steigt von 0,60 auf 2,40 L. Beide Konzentrationen betragen ein Viertel. Das Ionenprodukt sinkt um Faktor 4³ = 64 auf 2,25 · 10⁻¹¹ mol³/L³. Dieser Wert liegt unter KL. Unter den Modellbedingungen verhindert das die Fällung. Die Fluoridstoffmenge bleibt unverändert: Verdünnen entfernt kein Fluorid.</p></div></details>"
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
        "prompt": "Beschreibe mithilfe von M1 Sprung und nachfolgenden Verlauf beider Konzentrationen in Versuch I. Gib das Verhältnis der Beträge der Konzentrationsänderungen nach dem Sprung an. Beschreibe auch Versuch II und gib für beide Versuche an, woran das Endniveau erkennbar ist.",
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
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu a</summary><div><p>Beide Konzentrationen springen von 0,20 auf 0,40 mol/L. Danach sinkt c(A) stetig auf 0,30 mol/L. Gleichzeitig steigt c(A₂) auf 0,45 mol/L. Die nachfolgenden Änderungen stehen betragsmäßig im Verhältnis 2 : 1. In II springen die Konzentrationen zunächst nicht. Danach steigt c(A) auf 0,30 mol/L und c(A₂) fällt auf 0,15 mol/L. An beiden Endniveaus bleiben die makroskopischen Konzentrationen bei konstanten Bedingungen zeitlich konstant.</p></div></details>"
      },
      {
        "id": "abi-gas-b",
        "afb": 2,
        "title": "b) Konstanten bestimmen",
        "prompt": "Berechne Kc vor dem Eingriff sowie an den Endpunkten der Versuche I und II. Ordne beiden Versuchen den Eingriff zu.",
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
            "Versuch I aus Sprung und Kc identifiziert"
          ],
          [
            1,
            "Versuch II aus Kc und Verlauf identifiziert"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu b</summary><div><p>Kc = c(A₂)/c(A)². Zunächst 0,20/0,20² = 5,0 L/mol. I: 0,45/0,30² = 5,0 L/mol. Die gleichzeitige Verdopplung beider Konzentrationen und der gleiche Kc-Wert passen zur isothermen Halbierung des Volumens. II: 0,15/0,30² ≈ 1,67 L/mol. Keine sofortigen Konzentrationssprünge und ein geändertes Kc passen bei festem Volumen zur Erwärmung nach M1.</p></div></details>"
      },
      {
        "id": "abi-gas-c",
        "afb": 2,
        "title": "c) Thermischen Charakter ableiten",
        "prompt": "Leite aus Versuch II ab, ob die Bildung von A₂ exotherm oder endotherm verläuft. Gib die erwartete Wirkung eines Katalysators auf das neue Plateau an.",
        "rubric": [
          [
            1,
            "Richtung mit Material belegt"
          ],
          [
            1,
            "Vorzeichen für die Bildung abgeleitet"
          ],
          [
            1,
            "Katalysatorwirkung richtig erklärt"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu c</summary><div><p>Nach dem Erwärmen sinkt c(A₂) von 0,20 auf 0,15 mol/L, während c(A) steigt. Bei höherer Temperatur ist damit die endotherme Richtung begünstigt, hier der Zerfall des Dimers. Die Dimerbildung ist exotherm. Der Katalysator beschleunigt beide Richtungen und ändert das neue Plateau bei festgehaltener Temperatur nicht.</p></div></details>"
      },
      {
        "id": "abi-gas-d",
        "afb": 3,
        "title": "d) Aussagekraft beurteilen",
        "prompt": "Beurteile beide Aussagen in M2 anhand von M1. Gib an, welche zusätzliche Art von Information zur Untersuchung einzelner Ereignisse nötig wäre.",
        "rubric": [
          [
            1,
            "Übereinstimmenden Einzelwert eingeordnet"
          ],
          [
            1,
            "Unterschied anhand weiterer Messgröße belegt"
          ],
          [
            1,
            "Grenze der makroskopischen Auflösung erklärt"
          ],
          [
            1,
            "Geeignete weitere Information mit Bezug zur Frage"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu d</summary><div><p>Obwohl c(A) gleich endet, unterscheiden sich c(A₂), Kc und die äußeren Bedingungen. Damit liegen unterschiedliche Zustände vor. Ein makroskopisches Konzentrationsdiagramm mittelt über sehr viele Ereignisse. Ein erster Einzelstoß lässt sich daraus nicht ablesen. Dafür wären zeit- und teilchenaufgelöste Beobachtungen oder ein explizites Teilchenmodell mit gekennzeichneten Modellereignissen nötig.</p></div></details>"
      }
    ]
  },
  {
    "id": "esterprozess",
    "title": "Ein Estergleichgewicht für die Produktion auslegen",
    "intro": "Ein Betrieb will in einem geschlossenen Modellansatz mindestens 80 % der eingesetzten Säure umsetzen. Prüfe Rezeptur und Auswertungsmethode anhand der Messreihe zu A und der Vorgaben für B.",
    "time": 45,
    "focus": "MWG · Stoffbilanz · Versuchsplanung",
    "materials": [
      [
        "M1",
        "Ansatz A bei konstanter Temperatur",
        "<p>Säure + Alkohol ⇌ Ester + Wasser, alle Komponenten bilden eine homogene Phase. Das Volumen bleibt konstant, anfangs sind keine Produkte vorhanden. Für A und B gilt dasselbe Konzentrationsmodell. Konzentrationen in mol/L.</p><table><tr><th>Probe</th><th>Säure</th><th>Alkohol</th><th>Ester</th><th>Wasser</th></tr><tr><th>Start</th><td>0,80</td><td>0,80</td><td>0</td><td>0</td></tr><tr><th>Nach 8 min</th><td>0,40</td><td>0,40</td><td>0,40</td><td>0,40</td></tr><tr><th>Plateau</th><td>0,25</td><td>0,25</td><td>0,55</td><td>0,55</td></tr></table>"
      ],
      [
        "M2",
        "Entscheidungen für den Folgeansatz",
        "<p>Bei gleicher Temperatur und gleichem Volumen startet B mit 0,80 mol/L Säure und 1,60 mol/L Alkohol ohne Produkte. Zur Wahl stehen mehr Alkohol, ein wirksamerer Katalysator oder mehr Reaktionszeit. Aufarbeitungsenergie und Verbrauch sollen möglichst gering bleiben. Das Plateau in A ist an drei zeitlich getrennten Proben bestätigt.</p>"
      ]
    ],
    "parts": [
      {
        "id": "abi-esterprozess-a",
        "title": "a) Bestand und Umsatz",
        "prompt": "Begründe die Konzentrationsänderungen in M1 mit der Reaktionsgleichung. Berechne den Säureumsatz am Plateau.",
        "afb": 1,
        "rubric": [
          [
            2,
            "Änderung der vier Stoffmengen im Verhältnis 1:1:1:1 erklärt"
          ],
          [
            2,
            "Säureumsatz aus dem Verbrauch berechnet"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu a</summary><div><p>Jeder Umsatz verbraucht je ein Teilchen Säure und Alkohol und bildet je eines Ester und Wasser. 0,80 − 0,25 = 0,55 mol/L verbrauchte Säure entsprechen genau 0,55 mol/L gebildetem Ester. Der Säureumsatz beträgt 0,55/0,80 = 68,75 %.</p></div></details>"
      },
      {
        "id": "abi-esterprozess-b",
        "title": "b) Gleichgewicht erkennen",
        "prompt": "Berechne den MWG-Quotienten für die Probe nach 8 min und die Plateauprobe und erkläre, welcher Wert als Kc eingesetzt werden darf.",
        "afb": 2,
        "rubric": [
          [
            2,
            "Momentane Quotienten mit beiden Datensätzen berechnet"
          ],
          [
            3,
            "Plateau mit der Bedingung für Kc verknüpft"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu b</summary><div><p>Q = c(Ester)c(Wasser)/[c(Säure)c(Alkohol)] ist der Reaktionsquotient aus den momentanen Konzentrationen. Die Einheiten kürzen sich. Bei 8 min ist Q = 0,40²/0,40² = 1. Am Plateau ist Q = 0,55²/0,25² = 4,84. Nur der beständige Gleichgewichtszustand liefert hier Kc. Dass in der ersten Probe alle Werte gleich sind, genügt nicht.</p></div></details>"
      },
      {
        "id": "abi-esterprozess-c",
        "title": "c) Zielumsatz testen",
        "prompt": "Prüfe für B mit einer Stoffbilanz, in welche Richtung das System bei genau 80 % Umsatz reagieren würde.",
        "afb": 2,
        "rubric": [
          [
            2,
            "Rest- und Produktkonzentrationen bei 80 % bilanziert"
          ],
          [
            3,
            "Quotienten berechnet und Vorhersage zur Reaktionsrichtung begründet"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu c</summary><div><p>Bei 80 % sind 0,64 mol/L Säure umgesetzt. Übrig sind 0,16 mol/L Säure und 0,96 mol/L Alkohol. Beide Produktkonzentrationen sind 0,64 mol/L. Q = 0,64²/(0,16 · 0,96) = 2,67. Q liegt unter 4,84, also entsteht weiterer Ester. B überschreitet das Ziel im Gleichgewicht.</p></div></details>"
      },
      {
        "id": "abi-esterprozess-d",
        "title": "d) Die Mindestmenge bestimmen",
        "prompt": "Berechne die kleinste anfängliche Alkoholkonzentration, mit der 80 % Säureumsatz im Gleichgewicht erreichbar sind.",
        "afb": 3,
        "rubric": [
          [
            2,
            "Alkoholrest y − 0,64 angesetzt"
          ],
          [
            2,
            "MWG für den Zielumsatz aufgestellt"
          ],
          [
            2,
            "Mindestkonzentration mit Einheit bestimmt"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu d</summary><div><p>Gesucht ist die anfängliche Alkoholkonzentration y (Zahlenwert in mol/L). Am Zielpunkt verbleiben 0,16 mol/L Säure und (y − 0,64) mol/L Alkohol. Für genau 80 % im Gleichgewicht gilt 4,84 = 0,64²/[0,16 · (y − 0,64)]. Daraus folgt y = 0,64 + 0,64²/(4,84 · 0,16) = 1,1689… . Rund 1,17 mol/L genügen. Bei kleinerem Alkoholstartwert ist der Nenner am Zielpunkt kleiner und Q größer als Kc. Das Gleichgewicht liegt dann unter 80 % Umsatz.</p></div></details>"
      },
      {
        "id": "abi-esterprozess-e",
        "title": "e) Eine Empfehlung absichern",
        "prompt": "Empfiehl eine Änderung gegenüber A und formuliere einen Messplan, der kinetische und thermodynamische Wirkungen trennt.",
        "afb": 3,
        "rubric": [
          [
            2,
            "Thermodynamisch wirksame Änderung begründet"
          ],
          [
            2,
            "Versuchsvergleich mit kontrollierter Temperatur und getrennter Auswertung geplant"
          ],
          [
            1,
            "Aufarbeitungs- oder Energiekosten einbezogen"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu e</summary><div><p>Alkoholüberschuss verschiebt bei unverändertem Kc den erreichbaren Umsatz. Vergleiche A mit einem Ansatz mit Alkoholüberschuss bei gleicher Temperatur, gleichem Volumen, gleicher Säurekonzentration und gleicher Katalysatormenge. Der Vergleich der bestätigten Plateaus zeigt den Effekt auf den Umsatz. Wiederhole den Überschussansatz mit geändertem Katalysator. Nimm jeweils mehrere Proben bis zum Plateau. Der Katalysator verkürzt die Einstellzeit, das Plateau bleibt gleich. Für die Kostenentscheidung zusätzlich Alkoholrückgewinnung und Energieaufwand erfassen.</p></div></details>"
      }
    ]
  },
  {
    "id": "kalkwasser",
    "title": "Welche Dosierung entfernt Calcium?",
    "intro": "Eine Modellanlage soll Calcium als Carbonat ausfällen. Beurteile zwei Dosierungen und eine vereinfachte Auswertungsregel. Es zählen die freien Ionen im Gleichgewicht.",
    "time": 50,
    "focus": "Löslichkeitsprodukt · Massenbilanz · Modellkritik",
    "materials": [
      [
        "M1",
        "Wasserprobe und Zielwert",
        "<p>Nach Zusammengeben der Lösungen liegen vor jeder Fällung rechnerisch 1,00 mmol/L Ca²⁺ vor. Das Volumen beträgt 1,00 L. Im Modell gilt bei der Versuchstemperatur K_L(CaCO₃) = 3,60 · 10⁻⁹ (mol/L)². Bei Dosierung A beträgt die anfängliche freie Carbonatkonzentration ebenfalls 1,00 mmol/L, bei B beträgt sie 1,20 mmol/L. Das Modell vernachlässigt zunächst Carbonatprotolyse und Komplexbildung.</p>"
      ],
      [
        "M2",
        "Grenze und Prüfmessung",
        "<p>Die Restkonzentration von freiem Calcium soll höchstens 0,0200 mmol/L betragen. Eine Messung unter Betriebsbedingungen nach Dosierung B ergibt 0,0280 mmol/L freies Ca²⁺. Die Temperatur stimmt mit M1 überein. Unter diesen Bedingungen kann ein Teil des Carbonats als Hydrogencarbonat vorliegen.</p>"
      ]
    ],
    "parts": [
      {
        "id": "abi-kalkwasser-a",
        "title": "a) Eine Fällung vorhersagen",
        "prompt": "Formuliere das Lösungsgleichgewicht. Prüfe mithilfe des anfänglichen Ionenprodukts, ob A einen Niederschlag bildet.",
        "afb": 1,
        "rubric": [
          [
            1,
            "Lösungsgleichgewicht angegeben"
          ],
          [
            2,
            "Ionenprodukt berechnet und mit K_L verglichen"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu a</summary><div><p>CaCO₃(s) ⇌ Ca²⁺(aq) + CO₃²⁻(aq). Anfangs ist c(Ca²⁺) · c(CO₃²⁻) = (0,00100 mol/L)² = 1,00 · 10⁻⁶ (mol/L)². Es liegt über K_L. Die Fällung senkt das Produkt.</p></div></details>"
      },
      {
        "id": "abi-kalkwasser-b",
        "title": "b) Dosierung A bilanzieren",
        "prompt": "Bestimme für A die Restkonzentration, den gefällten Anteil und das Urteil zum Zielwert.",
        "afb": 2,
        "rubric": [
          [
            2,
            "Gleiche Restkonzentrationen begründet und berechnet"
          ],
          [
            2,
            "Fällungsanteil berechnet und Ziel geprüft"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu b</summary><div><p>1:1-Fällung aus gleichen Mengen hinterlässt gleiche Konzentrationen. Beide sind √K_L = 6,00 · 10⁻⁵ mol/L = 0,0600 mmol/L. Der gefällte Calciumanteil beträgt (1,00 − 0,0600)/1,00 = 0,940 = 94,0 %. Die Restkonzentration liegt über dem Zielwert 0,0200 mmol/L.</p></div></details>"
      },
      {
        "id": "abi-kalkwasser-c",
        "title": "c) Den Überschuss berücksichtigen",
        "prompt": "Berechne die exakte Restkonzentration für B im Modell. Nutze mmol/L, beachte die Umrechnung von K_L und prüfe den Zielwert aus M2.",
        "afb": 2,
        "rubric": [
          [
            2,
            "K_L korrekt in (mmol/L)² umgerechnet"
          ],
          [
            2,
            "Carbonatüberschuss im Ansatz berücksichtigt"
          ],
          [
            2,
            "Positive Lösung bestimmt und Ziel geprüft"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu c</summary><div><p>K_L = 0,00360 (mmol/L)². Nach der Fällung ist freies Carbonat um 0,200 mmol/L höher konzentriert als Calcium. Für x = c(Ca²⁺) in mmol/L gilt x(x+0,200) = 0,00360. Die positive Lösung liefert c(Ca²⁺) = (−0,200 + √0,0544)/2 mmol/L ≈ 0,0166 mmol/L. Die negative Wurzel scheidet aus. Damit liegt B im Modell unter 0,0200 mmol/L.</p></div></details>"
      },
      {
        "id": "abi-kalkwasser-d",
        "title": "d) Eine Rechenregel beurteilen",
        "prompt": "Eine Gruppe setzt nach der Fällung direkt c(CO₃²⁻) = 1,20 mmol/L ein. Prüfe das Ergebnis und erkläre den Fehler quantitativ.",
        "afb": 3,
        "rubric": [
          [
            2,
            "Ergebnis der vereinfachten Rechnung bestimmt"
          ],
          [
            2,
            "Carbonatverbrauch bilanziert"
          ],
          [
            1,
            "Richtung des Fehlers erklärt"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu d</summary><div><p>Die Gruppe erhält 0,00360/1,20 = 0,00300 mmol/L Ca²⁺. Tatsächlich werden bei der Fällung 1,00 − 0,0166 = 0,9834 mmol/L Carbonat verbraucht. Im Gleichgewicht verbleiben rund 0,2166 mmol/L. Mit der Anfangskonzentration im Nenner wird der Restcalciumwert stark unterschätzt.</p></div></details>"
      },
      {
        "id": "abi-kalkwasser-e",
        "title": "e) Messung und Modell vergleichen",
        "prompt": "Bestimme aus M2 die freie Carbonatkonzentration, die bei Sättigung mit CaCO₃ zum Messwert passen würde. Beurteile den gemessenen Calciumrest am Zielwert. Erläutere eine Ursache der Abweichung und schlage eine unabhängige Prüfung vor.",
        "afb": 3,
        "rubric": [
          [
            2,
            "Freie Carbonatkonzentration aus dem Messwert berechnet"
          ],
          [
            2,
            "Mögliche Abweichung vom Modell chemisch erklärt"
          ],
          [
            2,
            "Grenzwert beurteilt und unabhängige Messgröße gewählt"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu e</summary><div><p>Mit dem gegebenen K_L folgt bei Sättigung c(CO₃²⁻) = 0,00360/0,0280 mmol/L ≈ 0,129 mmol/L. Das liegt unter den für B modellierten 0,2166 mmol/L. Ein Teil des Carbonats kann durch Protonenaufnahme als HCO₃⁻ vorliegen. Dadurch sinkt die freie Carbonatkonzentration und bei konstantem K_L bleibt mehr freies Ca²⁺ in Lösung. Miss pH und gelösten anorganischen Gesamtkohlenstoff, um den freien Carbonatanteil unabhängig abzuschätzen. Der gemessene Calciumrest 0,0280 mmol/L überschreitet das Ziel 0,0200 mmol/L.</p></div></details>"
      }
    ]
  },
  {
    "id": "mutarotation",
    "title": "Glucose im Polarimeter",
    "focus": "Dynamik · Messsignale · Massenwirkungsgesetz",
    "time": 42,
    "intro": "Ein Qualitätslabor verfolgt die Umwandlung zweier gelöster Glucoseformen anhand der optischen Drehung. Ein schnellerer Messablauf soll dieselbe Gleichgewichtszusammensetzung liefern.",
    "chapters": [
      "grundlagen",
      "mwg",
      "le-chatelier"
    ],
    "materials": [
      [
        "M1",
        "Was der Drehwinkel misst",
        "<p>Gelöste α-D-Glucose (α) und β-D-Glucose (β) wandeln sich ineinander um. Die kurzlebige offenkettige Form wird im Zweiformenmodell in der Stoffbilanz vernachlässigt. Für das Modell gilt α(aq) ⇌ β(aq), mit c<sub>ges</sub> = c(α) + c(β).</p><p>Alle Messungen erfolgen bei 25 °C mit gleicher Küvettenlänge und Wellenlänge. Die optischen Beiträge addieren sich. Bei c<sub>ges</sub> = 0,100 mol/L ergeben die beiden hypothetischen reinen Formen +4,00° (α) und +1,00° (β). Die Winkelbeiträge ändern sich proportional zu den Konzentrationen. Der Leerwert ist abgezogen.</p><p>Die Kalibrierung, die Startwerte und die Zeitreihen sind synthetische Modelldaten. Für diese Kalibrierung hat der Drehwinkel die Form θ = 4,00° · c(α)/(0,100 mol/L) + 1,00° · c(β)/(0,100 mol/L).</p>"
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
        "id": "abi-mutarotation-a",
        "afb": 1,
        "title": "a) Verläufe vergleichen",
        "prompt": "Beschreibe mithilfe von M2 die Verläufe A und B mit Anfangs- und Plateauwert. Nenne die beiden Merkmale der Bruttoraten im dynamischen Gleichgewicht.",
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
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu a</summary><div><p>In A fällt der Winkel von +3,40° auf rund +2,20°. In B steigt er von +1,30° auf rund +2,20°. Beide Kurven flachen zum gleichen Plateau ab. Die Hin- und Rückreaktion laufen im Gleichgewicht weiter. Ihre mittleren Bruttoraten sind gleich groß und positiv.</p></div></details>"
      },
      {
        "id": "abi-mutarotation-b",
        "afb": 2,
        "title": "b) Gleichgewicht aus dem Signal bestimmen",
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
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu b</summary><div><p>Setze c(α) = 0,100 mol/L − c(β). Damit gilt im unverdünnten Ansatz θ = 4,00° − 3,00° · c(β)/(0,100 mol/L).</p><p>Bei θ = +2,20° ergibt sich c(β) = (4,00 − 2,20)/3,00 · 0,100 mol/L = 0,0600 mol/L. Aus der Bilanz folgt c(α) = 0,0400 mol/L.</p><p>Für α ⇌ β gilt K<sub>c</sub> = c(β)<sub>GGW</sub>/c(α)<sub>GGW</sub> = 0,0600/0,0400 = 1,50. Die identischen Konzentrationseinheiten kürzen sich. Gleichwertig ist die Rechnung über die beiden Anteile 0,60 und 0,40.</p></div></details>"
      },
      {
        "id": "abi-mutarotation-c",
        "afb": 2,
        "title": "c) Netto-Bildungsrate ermitteln",
        "prompt": "Berechne aus M1 und M2 für A die mittlere Netto-Bildungsrate von β von Minute 5 bis Minute 10. Deute das Vorzeichen und erkläre, welche Information über die Bruttoraten sich daraus gewinnen lässt.",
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
            "Differenz der Bruttoraten gedeutet und Einzelraten offengelassen"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu c</summary><div><p>Im unverdünnten A gilt für die Änderung Δc(β) = −Δθ · (0,100 mol/L)/(3,00°). Von Minute 5 zu Minute 10 sinkt θ von +2,93° auf +2,64°. Es folgt Δc(β) = +0,00967 mol/L.</p><p>Teile durch Δt = 5 min. Die mittlere Netto-Bildungsrate beträgt rund +1,9 · 10<sup>−3</sup> mol/(L·min). β nimmt zu. Da das Stoffmengenverhältnis 1 : 1 beträgt, ist die mittlere Hinrate um diesen Wert größer als die Rückrate. Aus der Differenz lassen sich die beiden Bruttoraten einzeln nicht bestimmen.</p></div></details>"
      },
      {
        "id": "abi-mutarotation-d",
        "afb": 2,
        "title": "d) Verdünnung erklären",
        "prompt": "Überprüfe die Aussage aus M3. Verwende den Reaktionsquotienten unmittelbar nach der Verdünnung und erkläre den gemessenen Winkel. Nutze bei Bedarf 0,0400 und 0,0600 mol/L für α und β vor dem Mischen.",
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
            "Q<sub>c</sub> = K<sub>c</sub> = 1,50 bei 25 °C"
          ],
          [
            1,
            "Keine Nettoverschiebung aus Q<sub>c</sub> hergeleitet"
          ],
          [
            1,
            "Halber Winkel aus der Konzentrationsabhängigkeit erklärt"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu d</summary><div><p>Das Volumen verdoppelt sich. Da unmittelbar beim Mischen die Stoffmengen der beiden Formen unverändert bleiben, ergeben sich c(α) = 0,0200 mol/L und c(β) = 0,0300 mol/L. Q<sub>c</sub> ist der Quotient der momentanen Konzentrationen. Er beträgt 0,0300/0,0200 = 1,50 und entspricht K<sub>c</sub> bei 25 °C. Das Modell sagt daher keine Verschiebung voraus.</p><p>Nach M1 halbieren sich beide Winkelbeiträge. 4,00° · 0,20 + 1,00° · 0,30 = +1,10°. Die Messung entspricht der Verdünnung bei gleichem Verhältnis der Formen.</p></div></details>"
      },
      {
        "id": "abi-mutarotation-e",
        "afb": 3,
        "title": "e) Beschleuniger beurteilen und Kontrolle planen",
        "prompt": "Beurteile anhand von M1 und M2, ob C mit einer rein katalytischen Wirkung vereinbar ist. Entwirf eine ergänzende Kontrolle aus der β-reichen Startmischung, die schnellere Einstellung und eine geänderte Gleichgewichtslage unterscheiden kann.",
        "rubric": [
          [
            1,
            "Vergleich 10 min in C mit 20 min in A bei gleichem Signal"
          ],
          [
            1,
            "Gleiches Plateau als gleiche Lage im Rahmen der Unsicherheit gedeutet"
          ],
          [
            1,
            "Katalyse beider Richtungen als vereinbar beurteilt"
          ],
          [
            1,
            "β-reiche Vergleichsansätze mit und ohne Beschleuniger"
          ],
          [
            1,
            "Temperatur, Startzusammensetzung und Messbedingungen kontrolliert"
          ],
          [
            1,
            "Schnellere Einstellung und verschobenes Plateau anhand der erwarteten Zeitreihen unterschieden"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu e</summary><div><p>C erreicht schon bei 10 min +2,36°, A diesen Wert erst bei 20 min. Beide erreichen +2,20°. Bei gleicher Kalibrierung bedeutet das dieselbe Gleichgewichtszusammensetzung. Die Messdaten passen daher zu einem Katalysator, der beide Richtungen beschleunigt und K<sub>c</sub> gleich lässt. Ein einzelner Startansatz beweist den Mechanismus nicht. Kleine Verschiebungen können innerhalb der Messunsicherheit liegen.</p><p>Setze zwei β-reiche Proben wie B an, eine mit Beschleuniger wie in C und eine ohne. Halte Startzusammensetzung, c<sub>ges</sub>, Temperatur und optische Messbedingungen gleich. Prüfe den Leerwert und zeichne beide Zeitreihen bis zu stabilen Endwerten auf. Bei einer rein katalytischen Wirkung steigt der Winkel mit Beschleuniger schneller zum gleichen Plateau. Ein reproduzierbar anderer Endwert außerhalb der Unsicherheit spricht für eine geänderte Zusammensetzung, sofern die Kalibrierung weiter gilt. Wiederholungen oder ein unabhängiger Nachweis der Anomeranteile stärken die Aussage.</p></div></details>"
      }
    ]
  },
  {
    "id": "kreislauf",
    "title": "Edelgas im Ammoniakkreislauf",
    "focus": "Haber-Bosch · Stoffströme · Betriebskriterien",
    "time": 45,
    "intro": "In das Frischgas gelangt Argon. Ein Teil des Restgases wird ausgeschleust. Die Anlage soll dabei möglichst viel Ammoniak abtrennen und den Argonanteil am Reaktoreintritt begrenzen.",
    "chapters": [
      "haber-bosch"
    ],
    "materials": [
      [
        "M1",
        "Stoffströme im Modellkreislauf",
        "<p>Frischgas und Rückgas bilden gemeinsam den Reaktorzulauf. Im Reaktor läuft N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g) ab. Die Hinreaktion ist exotherm. Argon reagiert im Modell nicht.</p><p>Der Kühler trennt das gebildete NH₃ vollständig ab. Aus dem verbleibenden Restgas wird der Anteil f ausgeschleust, der Anteil 1 − f wird zurückgeführt. Beide Teilströme haben dieselbe Zusammensetzung wie das Restgas. Argon verlässt das Modell nur mit dem Ausschleusstrom. Es werden stationäre Betriebszustände betrachtet: In der Anlage sammelt sich dann von keinem Stoff dauerhaft etwas an.</p>"
      ],
      [
        "M2",
        "Frischgas, Durchlaufumsatz und drei Ventilstellungen",
        "<p>Das Frischgas bringt 20,0 mol N₂, 60,0 mol H₂ und 1,00 mol Ar pro Minute ein. Der gemessene N₂-Umsatz je Reaktordurchlauf beträgt bei allen drei Modellvarianten x = 25,0 % des N₂ am Reaktoreintritt.</p><p>Temperatur und Gesamtdruck werden konstant gehalten. Der konstante Umsatz ist eine vereinfachende Modellvorgabe für diese Auswertung. Er ist weder eine Gleichgewichtsausbeute noch eine allgemeine Anlagenkennzahl.</p><div class=\"table-wrap\"><table id=\"kreislauf-ventile\"><caption>Vorgegebene Ventilstellungen</caption><thead><tr><th scope=\"col\">Variante</th><th scope=\"col\">f am Restgasteiler</th></tr></thead><tbody><tr><th scope=\"row\">A</th><td>10,0 %</td></tr><tr><th scope=\"row\">B</th><td>20,0 %</td></tr><tr><th scope=\"row\">C</th><td>30,0 %</td></tr></tbody></table></div>"
      ],
      [
        "M3",
        "Betriebsgrenzen und zusätzliches Argon",
        "<p>Gefordert sind mindestens 23,0 mol abgetrenntes NH₃ pro Minute und höchstens 3,00 mol-% Ar im gesamten Gas am Reaktoreintritt. Bei mehreren zulässigen Varianten soll die mit dem größten NH₃-Austrag gewählt werden.</p><p>Für eine Störung wird zunächst Stellung B beibehalten. Im Frischgas steigt der Ar-Strom auf 2,00 mol/min. Die N₂- und H₂-Frischgasströme bleiben gleich. Für die Rechnung gilt der Durchlaufumsatz weiterhin als konstant.</p>"
      ]
    ],
    "parts": [
      {
        "id": "abi-kreislauf-a",
        "afb": 1,
        "title": "a) Gaswege beschreiben",
        "prompt": "Beschreibe mithilfe von M1 den Weg von NH₃ und von nicht umgesetztem N₂ und H₂ nach dem Reaktor. Erkläre kurz den Zweck der Ausschleusung.",
        "rubric": [
          [
            1,
            "NH₃-Abtrennung durch Abkühlen und Kondensation"
          ],
          [
            1,
            "Rückführung eines Restgasanteils mit N₂ und H₂"
          ],
          [
            1,
            "Ausschleusung eines Teils des Restgases"
          ],
          [
            1,
            "Vermeiden der Ar-Anreicherung im Kreislauf"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu a</summary><div><p>Im Kühler wird NH₃ durch Kondensation aus dem Reaktionsgemisch abgetrennt. Der größere Restgasanteil trägt N₂ und H₂ in den Reaktor zurück. Der andere Teilstrom verlässt mit diesen Gasen auch die Anlage. Ohne Ausschleusung würde sich eingetragenes Argon fortlaufend anreichern, weil es weder reagiert noch im Kühler abgetrennt wird.</p></div></details>"
      },
      {
        "id": "abi-kreislauf-b",
        "afb": 2,
        "title": "b) Zulauf für Variante B bilanzieren",
        "prompt": "Leite aus M1 und M2 eine Bilanz für den N₂-Strom am Reaktoreintritt her. Berechne für B die Eintrittsströme von N₂, H₂ und Ar.",
        "rubric": [
          [
            1,
            "Nicht umgesetzter N₂-Anteil (1 − x) am Reaktoraustritt"
          ],
          [
            1,
            "Rücklaufanteil 1 − f richtig auf den Restgasstrom angewandt"
          ],
          [
            1,
            "N₂-Bilanz am Mischer oder über die Gesamtanlage"
          ],
          [
            1,
            "N₂-Zulauf 50,0 mol/min"
          ],
          [
            1,
            "H₂-Zulauf 150 mol/min mit Stöchiometriebegründung"
          ],
          [
            1,
            "Stationäre Ar-Bilanz an der Anlagengrenze"
          ],
          [
            1,
            "Ar-Zulauf 5,00 mol/min"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu b</summary><div><p>Bezeichne den N₂-Eintrittsstrom in mol/min mit F<sub>N₂</sub>. Nach der Reaktion verbleibt (1 − x)F<sub>N₂</sub>. Davon gelangt der Anteil 1 − f zurück. Am Mischer gilt F<sub>N₂</sub> = 20,0 mol/min + (1 − f)(1 − x)F<sub>N₂</sub>.</p><p>Für B folgt [1 − 0,800 · 0,750]F<sub>N₂</sub> = 20,0 mol/min. Damit ist F<sub>N₂</sub> = 50,0 mol/min. Das Frischgasverhältnis und der Verbrauch sind beide H₂ : N₂ = 3 : 1, und die Teilung ändert das Verhältnis nicht. Daher beträgt der H₂-Eintritt 150 mol/min.</p><p>Für Ar entspricht bei stationärem Betrieb der Frischgasstrom dem ausgeschleusten Strom. Ar bleibt im Reaktor und im Kühler unverändert. Damit gilt fF<sub>Ar</sub> = 1,00 mol/min, also F<sub>Ar</sub> = 5,00 mol/min. Gleichwertig ist die Gesamtbilanz der Anlage über Reaktion und Ausschleusung.</p></div></details>"
      },
      {
        "id": "abi-kreislauf-c",
        "afb": 2,
        "title": "c) Ammoniakaustrag und Argonanteil bestimmen",
        "prompt": "Berechne für alle drei Varianten den NH₃-Austrag in mol/min und den Ar-Stoffmengenanteil am Reaktoreintritt in mol-%. Verwende bei Bedarf F<sub>N₂</sub> = (20,0 mol/min)/(0,250 + 0,750f), F<sub>H₂</sub> = 3F<sub>N₂</sub> und F<sub>Ar</sub> = (1,00 mol/min)/f.",
        "rubric": [
          [
            1,
            "Austragsansatz 2xF<sub>N₂</sub>"
          ],
          [
            1,
            "Ar-Anteil bezogen auf alle drei Gase im Zulauf"
          ],
          [
            1,
            "Beide Ergebniswerte für A"
          ],
          [
            1,
            "Beide Ergebniswerte für B"
          ],
          [
            1,
            "Beide Ergebniswerte für C"
          ],
          [
            1,
            "Einheiten und konsistente Rundung"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu c</summary><div><p>Pro Minute werden 0,250F<sub>N₂</sub> umgesetzt und 2 · 0,250F<sub>N₂</sub> Ammoniak vollständig abgetrennt. Am Eintritt gibt es im Modell kein NH₃. Der Ar-Anteil ist F<sub>Ar</sub>/(F<sub>N₂</sub> + F<sub>H₂</sub> + F<sub>Ar</sub>).</p><div class=\"table-wrap\"><table id=\"kreislauf-ergebnisse\"><caption>Ergebnisse mit ungerundeten Zwischenwerten</caption><thead><tr><th scope=\"col\">Variante</th><th scope=\"col\">F<sub>N₂</sub> / (mol/min)</th><th scope=\"col\">NH₃ / (mol/min)</th><th scope=\"col\">Ar / mol-%</th></tr></thead><tbody><tr><th scope=\"row\">A</th><td>61,54</td><td>30,8</td><td>3,90</td></tr><tr><th scope=\"row\">B</th><td>50,0</td><td>25,0</td><td>2,44</td></tr><tr><th scope=\"row\">C</th><td>42,11</td><td>21,1</td><td>1,94</td></tr></tbody></table></div></div></details>"
      },
      {
        "id": "abi-kreislauf-d",
        "afb": 2,
        "title": "d) Ventilstellung auswählen",
        "prompt": "Wende beide Kriterien aus M3 auf A, B und C an. Wähle eine Stellung und erkläre, warum der NH₃-Austrag trotz konstantem Durchlaufumsatz von A nach C sinkt.",
        "rubric": [
          [
            1,
            "A wegen Argon ausgeschlossen"
          ],
          [
            1,
            "C wegen zu geringem Austrag ausgeschlossen"
          ],
          [
            1,
            "B anhand beider Werte gewählt"
          ],
          [
            1,
            "Sinkender N₂-Zulauf durch geringeren Rücklauf mit dem konstanten bezogenen Umsatz verknüpft"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu d</summary><div><p>A verfehlt mit 3,90 mol-% Ar die Obergrenze, obwohl der Produktaustrag ausreicht. C bleibt mit 1,94 mol-% unter der Ar-Grenze, liefert aber nur 21,1 mol/min NH₃. B erfüllt mit 25,0 mol/min und 2,44 mol-% beide Anforderungen.</p><p>Bei größerem f gehen mehr unverbrauchtes N₂ und H₂ mit dem Ausschleusstrom verloren. Der Rücklauf und damit der N₂-Zulauf werden kleiner. Dieselben 25,0 % beziehen sich auf einen kleineren Zulauf. Die absolute NH₃-Produktion sinkt.</p></div></details>"
      },
      {
        "id": "abi-kreislauf-e",
        "afb": 3,
        "title": "e) Störung und Gegenmaßnahme beurteilen",
        "prompt": "Beurteile die Weiterfahrt in B bei der Störung aus M3. Leite den größten zulässigen Ar-Frischgasstrom bei unveränderter Ventilstellung her. Schlage eine Maßnahme vor und gib an, was zur Freigabe am realen Betriebspunkt gemessen werden muss.",
        "rubric": [
          [
            1,
            "Ar-Zulauf 10,0 mol/min und Ar-Anteil 4,76 mol-%"
          ],
          [
            1,
            "Fortsetzung in B trotz ausreichenden NH₃-Austrags verworfen"
          ],
          [
            1,
            "Grenzgleichung mit variablem Gesamtstrom"
          ],
          [
            1,
            "Maximaler Ar-Frischgasstrom ≈ 1,237 mol/min oder zulässig abgerundete Grenze"
          ],
          [
            1,
            "Geeignete Maßnahme zur Einhaltung der Grenze bei unverändertem f"
          ],
          [
            1,
            "Tatsächlichen Ar-Anteil am Reaktoreintritt für die Freigabe bestimmt"
          ],
          [
            1,
            "Tatsächlichen NH₃-Austrag für die Freigabe bestimmt"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu e</summary><div><p>Bei f = 0,200 bringt ein Ar-Frischgasstrom von 2,00 mol/min stationär 10,0 mol/min Ar zum Reaktoreintritt. Im Modell bleiben F<sub>N₂</sub> = 50,0 mol/min und F<sub>H₂</sub> = 150 mol/min. NH₃ bleibt bei 25,0 mol/min, doch der Ar-Anteil steigt auf 10,0/210 = 4,76 mol-%. B ist so nicht zulässig.</p><p>An der Grenze gilt F<sub>Ar</sub>/(200 mol/min + F<sub>Ar</sub>) = 0,0300. Daraus folgen F<sub>Ar,max</sub> = 0,0300 · 200/(1 − 0,0300) mol/min ≈ 6,186 mol/min am Eintritt und höchstens 0,200 · F<sub>Ar,max</sub> ≈ 1,237 mol/min im Frischgas. Mit einer Einstellung auf Hundertstel sind 1,23 mol/min höchstens zulässig, weil 1,24 mol/min oberhalb des berechneten Grenzwerts liegen.</p><p>Man kann den Argonanteil im Frischgas senken, etwa durch Vermeiden einer Verunreinigung oder durch Austausch des betreffenden Zulaufs, bei gleichbleibendem N₂- und H₂-Strom. Zur Freigabe werden nach der Neueinstellung der tatsächliche Ar-Anteil am Reaktoreintritt und der abgetrennte NH₃-Strom gemessen. Der tatsächliche Umsatz und die Temperatur- oder Druckregelung dürfen im realen Betrieb vom Modell abweichen. Ein geeignetes anderes Vorgehen kann dieselben beiden Grenzwerte mit einer Stoffstrom- und Messbegründung absichern.</p></div></details>"
      }
    ]
  },
  {
    "id": "halogenidfenster",
    "title": "Bromid selektiv abtrennen",
    "focus": "Löslichkeitsprodukt · Temperatur · Messunsicherheit",
    "time": 43,
    "intro": "Ein Analyselabor prüft, ob Bromid aus einer chloridhaltigen Probe selektiv ausfallen kann. Die Temperatur und die einstellbare freie Silberionenkonzentration stehen zur Wahl.",
    "chapters": [
      "loeslichkeit"
    ],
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
        "Einstellungen der Regelung",
        "<p>Die Regelung garantiert nur, dass die tatsächliche freie Ag⁺-Konzentration im angegebenen Intervall liegt. Die Toleranz ist eine absolute Grenze. Alle Angebote sollen das Trennziel im gesamten Intervall erfüllen. Wenn mehrere geeignet sind, wird die niedrigere Temperatur bevorzugt, um weniger Heizenergie einzusetzen.</p><div class=\"table-wrap\"><table id=\"halogenid-regelung\"><caption>Sollwerte und garantierte Abweichung</caption><thead><tr><th scope=\"col\">Variante</th><th scope=\"col\">Temperatur</th><th scope=\"col\">c(Ag⁺) / (µmol/L)</th></tr></thead><tbody><tr><th scope=\"row\">A</th><td>25 °C</td><td>0,54 ± 0,20</td></tr><tr><th scope=\"row\">B</th><td>25 °C</td><td>0,54 ± 0,12</td></tr><tr><th scope=\"row\">C</th><td>45 °C</td><td>2,16 ± 0,30</td></tr></tbody></table></div>"
      ]
    ],
    "parts": [
      {
        "id": "abi-halogenidfenster-a",
        "afb": 1,
        "title": "a) Auflösungsgleichgewichte angeben",
        "prompt": "Formuliere für AgCl und AgBr je eine Auflösungsgleichung mit Aggregatzuständen. Gib die beiden Ausdrücke für K<sub>L</sub> an.",
        "rubric": [
          [
            1,
            "Auflösungsgleichung AgCl mit Ladungen und Aggregatzuständen"
          ],
          [
            1,
            "Auflösungsgleichung AgBr mit Ladungen und Aggregatzuständen"
          ],
          [
            1,
            "MWG für AgCl"
          ],
          [
            1,
            "MWG für AgBr"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu a</summary><div><p>AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq). Dafür gilt K<sub>L</sub>(AgCl) = c(Ag⁺) · c(Cl⁻) bei Sättigung.</p><p>AgBr(s) ⇌ Ag⁺(aq) + Br⁻(aq). Dafür gilt K<sub>L</sub>(AgBr) = c(Ag⁺) · c(Br⁻) bei Sättigung. Der reine Feststoff erscheint in beiden Ausdrücken mit Aktivität 1.</p></div></details>"
      },
      {
        "id": "abi-halogenidfenster-b",
        "afb": 2,
        "title": "b) Löslichkeitsprodukte bestimmen",
        "prompt": "Leite aus M1 K<sub>L</sub> für beide Salze bei beiden Temperaturen ab. Gib die Werte in (mol/L)² an und vergleiche die Temperaturabhängigkeit im Modell.",
        "rubric": [
          [
            1,
            "1 : 1-Stoffbilanz und K<sub>L</sub> = s²"
          ],
          [
            1,
            "Umrechnung in mol/L mit korrekter Einheit (mol/L)²"
          ],
          [
            1,
            "Beide K<sub>L</sub>-Werte bei 25 °C"
          ],
          [
            1,
            "Beide K<sub>L</sub>-Werte bei 45 °C"
          ],
          [
            1,
            "Faktor vier aus der Verdopplung von s begründet"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu b</summary><div><p>Aus einer Formeleinheit entsteht jeweils ein Ag⁺- und ein Halogenidion. In den einzeln angesetzten Lösungen sind daher beide Konzentrationen gleich s. Es gilt K<sub>L</sub> = s². 1 µmol/L entspricht 10<sup>−6</sup> mol/L.</p><div class=\"table-wrap\"><table id=\"halogenid-kl\"><caption>Löslichkeitsprodukte im Modell / (mol/L)²</caption><thead><tr><th scope=\"col\">Temperatur</th><th scope=\"col\">AgCl</th><th scope=\"col\">AgBr</th></tr></thead><tbody><tr><th scope=\"row\">25 °C</th><td>1,44 · 10<sup>−10</sup></td><td>3,60 · 10<sup>−13</sup></td></tr><tr><th scope=\"row\">45 °C</th><td>5,76 · 10<sup>−10</sup></td><td>1,44 · 10<sup>−12</sup></td></tr></tbody></table></div><p>Für beide Salze verdoppelt sich s von 25 auf 45 °C. Deshalb vervierfacht sich jedes Löslichkeitsprodukt.</p></div></details>"
      },
      {
        "id": "abi-halogenidfenster-c",
        "afb": 2,
        "title": "c) Eine Einzelmessung auswerten",
        "prompt": "Für die Probe aus M2 werden bei 25 °C tatsächlich 0,500 µmol/L freies Ag⁺ gemessen. Prüfe, welche Festphase sich bilden kann. Berechne die gefällte Bromidstoffmenge und den gefällten Bromidanteil. Falls nötig, nutze für AgCl und AgBr bei 25 °C 144 bzw. 0,360 (µmol/L)².",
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
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu c</summary><div><p>Mit den Ausgangskonzentrationen ergeben sich Q<sub>AgCl</sub> = 0,500 · 200 = 100 (µmol/L)² und Q<sub>AgBr</sub> = 0,500 · 20,0 = 10,0 (µmol/L)². Es gilt 100 &lt; 144 für AgCl und 10,0 &gt; 0,360 für AgBr. Das freie Ag⁺ wird auf dem gemessenen Wert gehalten. Es fällt AgBr, während Cl⁻ gelöst bleibt.</p><p>Mit vorhandenem AgBr-Feststoff gilt c(Br⁻)<sub>GGW</sub> = K<sub>L</sub>/c(Ag⁺) = 0,360/0,500 µmol/L = 0,720 µmol/L. Aus der Differenz folgt n(Br⁻)<sub>gefällt</sub> = (20,0 − 0,720) µmol/L · 0,500 L = 9,64 µmol. Der Anteil beträgt (20,0 − 0,720)/20,0 = 96,4 %.</p></div></details>"
      },
      {
        "id": "abi-halogenidfenster-d",
        "afb": 2,
        "title": "d) Zulässige Bereiche bestimmen",
        "prompt": "Leite für 25 °C und 45 °C den Bereich der freien Ag⁺-Konzentrationen her, in dem das Trennziel nach M2 erreicht wird. Nutze bei Bedarf für 45 °C 576 bzw. 1,44 (µmol/L)² für AgCl und AgBr.",
        "rubric": [
          [
            1,
            "Bromidrestgrenze 1,00 µmol/L"
          ],
          [
            1,
            "Mindestkonzentration aus dem AgBr-Löslichkeitsprodukt"
          ],
          [
            1,
            "Höchstkonzentration aus dem Ionenprodukt für AgCl"
          ],
          [
            1,
            "Vollständiger Bereich bei 25 °C"
          ],
          [
            1,
            "Vollständiger Bereich bei 45 °C"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu d</summary><div><p>Bei mindestens 95,0 % Fällung darf höchstens 0,050 · 20,0 µmol/L = 1,00 µmol/L Bromid gelöst bleiben. Aus c(Br⁻) = K<sub>L</sub>(AgBr)/c(Ag⁺) folgt die Untergrenze c(Ag⁺) ≥ K<sub>L</sub>(AgBr)/(1,00 µmol/L).</p><p>Chlorid bleibt vollständig gelöst, solange c(Ag⁺) · 200 µmol/L ≤ K<sub>L</sub>(AgCl). Daraus folgt die Obergrenze. Bei 25 °C liefern 0,360/1,00 und 144/200 den Bereich 0,360 bis 0,720 µmol/L. Bei 45 °C folgt analog aus 1,44/1,00 und 576/200 der Bereich 1,44 bis 2,88 µmol/L. Die Grenzen sind im Modell eingeschlossen.</p></div></details>"
      },
      {
        "id": "abi-halogenidfenster-e",
        "afb": 3,
        "title": "e) Regelung empfehlen und verschärftes Ziel prüfen",
        "prompt": "Beurteile die drei Angebote aus M3 und empfehle eine Einstellung. Prüfe danach, ob bei einer der beiden Temperaturen auch 99,0 % Bromidfällung bei vollständig gelöstem Chlorid möglich wären, selbst bei fehlerfreier Einstellung.",
        "rubric": [
          [
            1,
            "A anhand des gesamten Intervalls verworfen"
          ],
          [
            1,
            "B anhand des gesamten Intervalls bestätigt"
          ],
          [
            1,
            "C anhand des gesamten Intervalls bestätigt"
          ],
          [
            1,
            "B anhand des vorgegebenen Energiekriteriums empfohlen"
          ],
          [
            1,
            "Bromidrestgrenze 0,200 µmol/L bzw. gleichwertige Prüfung über maximalen Fällungsanteil"
          ],
          [
            1,
            "99-%-Ziel bei beiden Temperaturen quantitativ beurteilt"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu e</summary><div><p>A reicht von 0,34 bis 0,74 µmol/L und verletzt beide Grenzen seines Bereichs 0,360 bis 0,720 µmol/L. B reicht von 0,42 bis 0,66 µmol/L und liegt vollständig darin. Auch C liegt mit 1,86 bis 2,46 µmol/L im zugehörigen Bereich. Nach dem Energiekriterium ist B vorzuziehen.</p><p>Bei 99,0 % Fällung dürfen noch 0,200 µmol/L Br⁻ vorliegen. Daraus folgen Mindestwerte für freies Ag⁺ von 0,360/0,200 = 1,80 µmol/L bei 25 °C bzw. 1,44/0,200 = 7,20 µmol/L bei 45 °C. Beide übersteigen die jeweilige Obergrenze. Das Ziel ist in keinem Fall erreichbar.</p><p>Ein gleichwertiger Weg rechnet mit der größten Ag⁺-Konzentration ohne AgCl-Fällung. Bei ihr bleiben bei beiden Temperaturen 0,500 µmol/L Br⁻ gelöst. Die maximal erreichbare Abtrennung bei vollständig gelöstem Chlorid beträgt deshalb in beiden Fällen 97,5 %.</p></div></details>"
      }
    ]
  },
  {
    "id": "esteranalyse",
    "title": "Estergleichgewicht aus Titrationsdaten",
    "focus": "Esterbildung · Maßanalyse · Temperatur",
    "time": 50,
    "intro": "Eine Arbeitsgruppe bestimmt die Zusammensetzung eines Estergleichgewichts über den Säureverbrauch. Die Messdaten sollen eine Aussage zur Geschwindigkeit und zur Gleichgewichtslage ermöglichen.",
    "chapters": [
      "grundlagen",
      "mwg",
      "le-chatelier"
    ],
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
        "Zwischenstufen der säurekatalysierten Esterbildung",
        "<p>Modell A: Das Carbonyl-O der Ethansäure wird protoniert. Danach entsteht durch Anlagerung von Ethanol das tetraedrische Zwischenprodukt CH₃–C(OH)(OH)[O⁺(H)–CH₂CH₃].</p><p>Modell B: Das Carbonyl-O wird protoniert. Danach verlässt Wasser das Substrat, bevor sich Ethanol anlagert. Ein tetraedrisches Zwischenprodukt mit beiden OH-Gruppen und der neu gebundenen Ethoxy-Einheit tritt in der vorgeschlagenen Abfolge nicht auf.</p><p>Im vorgegebenen Mechanismusmodell bildet sich das tetraedrische Zwischenprodukt aus A vor der Wasserabspaltung. Protonenübertragungen können eine OH-Gruppe in eine abgehende H₂O-Gruppe überführen.</p>"
      ]
    ],
    "parts": [
      {
        "id": "abi-esteranalyse-a",
        "afb": 1,
        "title": "a) Stoffgleichungen formulieren",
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
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu a</summary><div><p>CH₃COOH + CH₃CH₂OH ⇌ CH₃COOCH₂CH₃ + H₂O. Veresterung und Hydrolyse sind Gegenreaktionen.</p><p>CH₃COOH(aq) + OH⁻(aq) → CH₃COO⁻(aq) + H₂O(l). Eine Ethansäure-Einheit gibt ein Proton ab und verbraucht ein Hydroxidion. Das Stoffmengenverhältnis ist 1 : 1.</p></div></details>"
      },
      {
        "id": "abi-esteranalyse-b",
        "afb": 2,
        "title": "b) Gleichgewichtskonzentrationen und K<sub>c</sub> bestimmen",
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
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu b</summary><div><p>Der korrigierte Verbrauch für die Ethansäure aus 2,00 mL beträgt 5,00 mL − 1,00 mL = 4,00 mL. Damit ist n(Ethansäure) = 0,100 mol/L · 0,00400 L = 0,400 mmol. Geteilt durch 0,00200 L ergibt das 0,200 mol/L.</p><p>Der Reaktionsfortschritt pro Volumen ist 0,600 − 0,200 = 0,400 mol/L. Nach 1 : 1 : 1 : 1-Bilanz bleiben 0,500 mol/L Ethanol. Je 0,400 mol/L Ester und Wasser sind entstanden.</p><p>Das vollständige MWG liefert K<sub>c</sub> = c(Ester)·c(Wasser)/[c(Ethansäure)·c(Ethanol)] = (0,400·0,400)/(0,200·0,500) = 1,60. Die Einheiten kürzen sich. Der Wassergehalt ändert sich in diesem homogenen Modell. Wasser ist kein reines Lösungsmittel mit konstantem Beitrag.</p></div></details>"
      },
      {
        "id": "abi-esteranalyse-c",
        "afb": 2,
        "title": "c) Temperatureinfluss auf die Geschwindigkeit auswerten",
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
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu c</summary><div><p>Die Differenz zum Startverbrauch ist nach M2 0,40 mL in A und 0,78 mL in B. Der konstante Blindwert kürzt sich bei der Differenz. Aus 0,100 mol/L Maßlösung und 2,00 mL Probenvolumen folgen 0,0200 bzw. 0,0390 mol/L verbrauchte Säure. Die 1 : 1-Bilanz liefert nach Division durch 1 min rund 0,020 bzw. 0,039 mol/(L·min) Netto-Esterbildung.</p><p>Der Faktor liegt bei 0,039/0,020 ≈ 1,95. Das ist innerhalb der Modellmessunsicherheit mit einer ungefähr verdoppelten Rate pro 10 K vereinbar. Bei höherer Temperatur hat ein größerer Teil der Zusammenstöße genügend Energie, um die Aktivierungsbarriere zu überwinden. Die ersten Intervallraten sind Näherungen für den Start und gehören zu diesem Modell.</p></div></details>"
      },
      {
        "id": "abi-esteranalyse-d",
        "afb": 3,
        "title": "d) Aussagekraft der Proben vergleichen",
        "prompt": "Beurteile die Deutung aus M3. Unterscheide die Aussagen zu Geschwindigkeit, Gleichgewichtslage und Probenbehandlung anhand von M1–M3. Plane eine gezielte Kontrolle für die Abweichung.",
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
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu d</summary><div><p>Die sofort bearbeitete A-Probe von Minute 12 benötigt 9,40 mL, die warm gehaltene 8,99 mL. Der Unterschied von 0,41 mL übersteigt den maximalen Differenzfehler von 0,04 mL. Der kleinere Verbrauch entspricht rund 0,021 mol/L weniger Ethansäure. Weiterlaufende Esterbildung im warmen, noch nicht eingestellten Ansatz ist eine plausible Erklärung.</p><p>Bei 12 min liegen die Werte noch oberhalb des späteren Plateaus. In A und B ergeben 180 und 240 min jeweils 5,00 mL. Die späten Werte sind damit bei beiden Temperaturen im Rahmen der Modellauflösung mit derselben Gleichgewichtszusammensetzung vereinbar. B erreicht den Plateaubereich früher bzw. nähert sich ihm an den früheren Messzeitpunkten schneller. Ein einzelner verzögerter Probenwert ist kein Gleichgewichtsnachweis.</p><p>Vergleiche wiederholt dieselben 12-min-Ansätze. Kühle einen Teil sofort, den anderen erst nach definierten zwei Minuten bei 25 °C. Verwende gleiche Probenvolumina, dieselbe Maßlösung und identische Auswertung. Weitere Verzögerungen oder ein unabhängiger Esternachweis können die Hypothese zusätzlich prüfen.</p></div></details>"
      },
      {
        "id": "abi-esteranalyse-e",
        "afb": 3,
        "title": "e) Mechanismus am Zwischenprodukt prüfen",
        "prompt": "Beurteile anhand von M4, welches Modell zum vorgegebenen Zwischenprodukt passt. Erkläre am Zwischenprodukt die Bildung der neuen C–O-Bindung und skizziere die Schritte bis zum Ester mit H⁺ als Katalysator.",
        "rubric": [
          [
            1,
            "Modell A mit tetraedrischer Adduktstruktur begründet"
          ],
          [
            1,
            "Freies Elektronenpaar des Ethanol-O und elektrophiles C korrekt zugeordnet"
          ],
          [
            1,
            "Neue C–O-Bindung und Öffnung der C=O-π-Bindung erklärt"
          ],
          [
            1,
            "Protonenübertragungen zur H₂O-Abgangsgruppe skizziert"
          ],
          [
            1,
            "Wasserabspaltung mit Carbonylrückbildung"
          ],
          [
            1,
            "Deprotonierung des Esters und Regeneration von H⁺"
          ]
        ],
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu e</summary><div><p>Das freie Elektronenpaar des Ethanol-O greift das elektrophilere C-Atom der protonierten Carbonylgruppe an. Die π-Elektronen der C=O-Bindung gehen zum O. Dadurch entsteht ein tetraedrisches C mit neuer C–O-Bindung zum Ethanolrest. Die ursprüngliche OH-Gruppe ist noch vorhanden, wie es Modell A erwarten lässt.</p><p>Durch Protonenübertragungen wird die über das angreifende O gebundene Gruppe neutral und eine OH-Gruppe wird zur abgehenden H₂O-Gruppe. Mit der Wasserabspaltung bildet sich die Carbonylgruppe des protonierten Esters zurück. Die abschließende Deprotonierung ergibt den Ester und regeneriert H⁺. Eine Elektronenpfeilskizze mit ausgeglichener Protonen- und Ladungsbilanz ist gleichwertig.</p></div></details>"
      }
    ]
  }
]);
