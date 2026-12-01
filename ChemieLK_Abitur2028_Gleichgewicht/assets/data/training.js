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
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu a</summary><div><p>Bis Minute 8 sinkt c(Säure) stark von 0,84 auf 0,39 mol/L, danach langsamer. Bei 32 und 48 min liegt sie bei 0,30 mol/L. Bereits der Wert bei 16 min ist im Rahmen der Unsicherheit mit dem Plateau vereinbar. Die Konzentrationen bleiben makroskopisch konstant. Auf Teilchenebene laufen Hin- und Rückreaktion mit gleichen, von null verschiedenen mittleren Raten weiter.</p></div></details>"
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
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu b</summary><div><p>Δc(Säure) = −0,54 mol/L. Es bleiben je 0,30 mol/L Säure und Methanol, es entstehen je 0,54 mol/L Ester und Wasser. Kc = 0,54²/0,30² = 3,24. Wasser ist veränderliche Reaktionskomponente des homogenen Gemischs.</p></div></details>"
      },
      {
        "id": "abi-ester-c",
        "afb": 2,
        "title": "c) Probenzeit prüfen",
        "prompt": "Ein Mitarbeiter verwendet den 4-min-Wert als Gleichgewichtswert. Beurteile das Vorgehen anhand von M1 und erkläre die Netto-Reaktionsrichtung nach Minute 4.",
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
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu c</summary><div><p>Nach Minute 4 sinkt die Säurekonzentration um weitere 0,25 mol/L. Das übersteigt die Messunsicherheit deutlich. Der Wert liegt vor dem Plateau und eignet sich nicht zur Ermittlung von Kc. Säure wird netto verbraucht, daher überwiegt die Hinreaktion.</p></div></details>"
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
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu d</summary><div><p>A erreicht das gleiche Plateau früher. Bei ausreichender Reaktionszeit liefert A pro Ansatz dieselbe Estermenge. Bei B sinkt c(Ester) sofort. Danach bildet sich aus verbliebenen Edukten weiterer Ester. Entnommener plus verbleibender Ester können zusammen die vorherige Estermenge übersteigen. Für das Mengenziel eignet sich B, sofern die Trennung tatsächlich selektiv gelingt.</p></div></details>"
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
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu c</summary><div><p>Je mol N₂ entstehen zwei mol NH₃. A: 2 · 100 · 0,18 = 36 mol/min. B: 50 mol/min. C: 60 mol/min. Bei gleicher Temperatur begünstigt Verdichten die Produktseite mit zwei statt vier stöchiometrischen Gasanteilen.</p></div></details>"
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
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu d</summary><div><p>Bei Grenze 3,5 ist nur B zulässig. A verfehlt die Liefermenge, C überschreitet die Arbeitsgrenze. Bei 4,5 erfüllen B und C beide Mindestbedingungen. Arbeit je mol: B 3,0/50 = 0,060, C 4,4/60 ≈ 0,073 Energieeinheiten/mol. Nach dem neuen Ziel bleibt B günstiger.</p></div></details>"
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
        "prompt": "Beschreibe mithilfe von M1 Sprung und nachfolgenden Verlauf beider Konzentrationen in Versuch I. Beschreibe auch Versuch II und gib für beide Versuche an, woran das Endniveau erkennbar ist.",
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
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu b</summary><div><p>Kc = c(A₂)/c(A)². Zunächst 0,20/0,20² = 5,0 L/mol. I: 0,45/0,30² = 5,0 L/mol. Die gleichzeitige Verdopplung beider Konzentrationen und der gleiche Kc-Wert passen zur isothermen Halbierung des Volumens. II: 0,15/0,30² ≈ 1,67 L/mol. Keine sofortigen Konzentrationssprünge und ein geändertes Kc passen zur Temperaturänderung bei festem V.</p></div></details>"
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
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu c</summary><div><p>Erwärmen begünstigt den Zerfall des Dimers, da c(A₂) sinkt. Zerfall ist endotherm, Dimerbildung exotherm. Der Katalysator beschleunigt beide Richtungen und ändert das neue Plateau bei festgehaltener Temperatur nicht.</p></div></details>"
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
    "intro": "Ein Betrieb will in einem geschlossenen Modellansatz mindestens 80 % der eingesetzten Säure umsetzen. Prüfe Rezeptur und Auswertungsmethode anhand zweier Messreihen.",
    "time": 45,
    "focus": "MWG · Stoffbilanz · Versuchsplanung",
    "materials": [
      [
        "M1",
        "Ansatz A bei konstanter Temperatur",
        "<p>Säure + Alkohol ⇌ Ester + Wasser, alle Komponenten bilden eine homogene Phase. Das Volumen bleibt konstant, anfangs sind keine Produkte vorhanden. Konzentrationen in mol/L.</p><table><tr><th>Probe</th><th>Säure</th><th>Alkohol</th><th>Ester</th><th>Wasser</th></tr><tr><th>Start</th><td>0,80</td><td>0,80</td><td>0</td><td>0</td></tr><tr><th>Nach 8 min</th><td>0,40</td><td>0,40</td><td>0,40</td><td>0,40</td></tr><tr><th>Plateau</th><td>0,25</td><td>0,25</td><td>0,55</td><td>0,55</td></tr></table>"
      ],
      [
        "M2",
        "Entscheidungen für den Folgeansatz",
        "<p>Bei gleicher Temperatur startet B mit 0,80 mol/L Säure und 1,60 mol/L Alkohol ohne Produkte. Zur Wahl stehen mehr Alkohol, ein wirksamerer Katalysator oder mehr Reaktionszeit. Aufarbeitungsenergie und Verbrauch sollen möglichst gering bleiben. Das Plateau in A ist an drei zeitlich getrennten Proben bestätigt.</p>"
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
        "prompt": "Berechne den MWG-Quotienten für beide Proben und erkläre, welcher Wert als Kc eingesetzt werden darf.",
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
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu b</summary><div><p>Q = c(Ester)c(Wasser)/[c(Säure)c(Alkohol)] beschreibt das momentane Verhältnis. Bei 8 min ist Q = 0,40²/0,40² = 1. Am Plateau ist Q = 0,55²/0,25² = 4,84. Nur der beständige Gleichgewichtszustand liefert hier Kc. Dass in der ersten Probe alle Werte gleich sind, genügt nicht.</p></div></details>"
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
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu d</summary><div><p>Gesucht ist y mit 4,84 = 0,64²/[0,16 · (y−0,64)]. Umstellen ergibt y = 0,64 + 0,64²/(4,84 · 0,16) = 1,169 mol/L. Rund 1,17 mol/L genügen unter den Modellannahmen, deutlich weniger als 1,60 mol/L.</p></div></details>"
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
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu e</summary><div><p>Alkoholüberschuss verschiebt bei unverändertem Kc den erreichbaren Umsatz. Zwei Ansätze mit gleichem Überschuss und unterschiedlicher Katalysatormenge bei gleicher Temperatur messen. Vergleiche Zeit bis zum Plateau und Endkonzentrationen. Ein guter Katalysator verkürzt die Einstellzeit. Für die Kostenentscheidung zusätzlich Alkoholrückgewinnung und Energieaufwand erfassen.</p></div></details>"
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
        "<p>Nach Zusammengeben der Lösungen liegen vor jeder Fällung rechnerisch 1,00 mmol/L Ca²⁺ vor. Das Volumen beträgt 1,00 L. K_L(CaCO₃) = 3,60 · 10⁻⁹ (mol/L)². Bei Dosierung A beträgt die anfängliche freie Carbonatkonzentration ebenfalls 1,00 mmol/L, bei B beträgt sie 1,20 mmol/L. Das Modell vernachlässigt zunächst Carbonatprotolyse und Komplexbildung.</p>"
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
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu b</summary><div><p>1:1-Fällung aus gleichen Mengen hinterlässt gleiche Konzentrationen. Beide sind √K_L = 6,00 · 10⁻⁵ mol/L = 0,0600 mmol/L. 94,0 % des Calciums fallen aus, doch die Restkonzentration überschreitet das Ziel.</p></div></details>"
      },
      {
        "id": "abi-kalkwasser-c",
        "title": "c) Den Überschuss berücksichtigen",
        "prompt": "Berechne die exakte Restkonzentration für B im Modell. Nutze mmol/L und beachte die Umrechnung von K_L.",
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
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu c</summary><div><p>K_L = 0,00360 (mmol/L)². Nach der Fällung ist freies Carbonat um 0,200 mmol/L höher konzentriert als Calcium. Für x = c(Ca²⁺) in mmol/L gilt x(x+0,200) = 0,00360. Die positive Lösung ist (−0,200 + √0,0544)/2 = 0,0166. B erfüllt das Ziel im Modell.</p></div></details>"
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
        "prompt": "Bestimme aus M2 die freie Carbonatkonzentration, die zum Messwert passen würde. Erläutere eine Ursache der Abweichung und schlage eine unabhängige Prüfung vor.",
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
        "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg zu e</summary><div><p>Bei Sättigung folgt c(CO₃²⁻) = 0,00360/0,0280 = 0,129 mmol/L. Das ist weniger freies Carbonat als in c). Protonierung zu HCO₃⁻ kann Carbonat binden und den Calciumrest erhöhen. Prüfe pH und anorganischen Gesamtkohlenstoff oder bestimme freies Carbonat unabhängig. Unter Betriebsbedingungen verfehlt B den Zielwert.</p></div></details>"
      }
    ]
  }
]);
