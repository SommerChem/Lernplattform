'use strict';

// Eigene Themenaufgaben. Teil-IDs sind zugleich die stabilen Entwurfsschlüssel.
const abiturThemen = [
  {
    "id": "T01",
    "gruppe": "Struktur und Stereochemie",
    "titel": "Drei Karten, eine Summenformel",
    "frage": "Wie eindeutig ist der Suchfilter im Stoffarchiv?",
    "situation": "Ein Archiv sucht eine chirale α-Aminosäure mit vier Kohlenstoffatomen. Die Karten zeigen nur die Verknüpfung.",
    "kapitel": "A01, A02",
    "zeit": 20,
    "material": [
      {
        "titel": "Kandidaten",
        "text": "Zähle vom Carboxyl-C als C1. Alle Karten zeigen die ungeladene Schreibweise. Weitere Isomere stehen hier nicht zur Wahl.",
        "quelle": "Eigene Modelldaten · Strukturkarten ohne Festlegung der Raumlage.",
        "bild": "",
        "tabelle": [
          [
            "Karte",
            "Halbstrukturformel"
          ],
          [
            "P",
            "HOOC–CH(NH₂)–CH₂–CH₃"
          ],
          [
            "Q",
            "HOOC–CH₂–CH(NH₂)–CH₃"
          ],
          [
            "R",
            "HOOC–C(NH₂)(CH₃)₂"
          ]
        ]
      }
    ],
    "teile": [
      {
        "id": "A14-T01-a",
        "titel": "Bausteine",
        "frage": "Gib die gemeinsame Summenformel an und benenne die beiden funktionellen Gruppen.",
        "hinweis": "Zähle auch die H-Atome an O und N.",
        "loesung": "Alle drei enthalten vier C, neun H, ein N und zwei O, also C₄H₉NO₂. –COOH ist die Carboxygruppe, –NH₂ die Aminogruppe.",
        "raster": [
          [
            1,
            "C₄H₉NO₂"
          ],
          [
            1,
            "Carboxygruppe"
          ],
          [
            1,
            "Aminogruppe"
          ]
        ],
        "alternative": "Eine Aufschlüsselung nach Gruppen mit korrekter Summe zählt ebenso.",
        "be": 3,
        "afb": "I",
        "bezug": "1",
        "felder": [],
        "ziel": "Atomzahlen und Gruppen erfassen",
        "minuten": 5
      },
      {
        "id": "A14-T01-b",
        "titel": "Suche",
        "frage": "Ordne die Karten nach Stellung der Aminogruppe und Chiralität. Begründe die Auswahl des Archivs. Nenne für jede Karte die entscheidenden Bindungspartner.",
        "hinweis": "Welche beiden Wege führen vom verzweigten C aus zu gleichen Gruppen?",
        "loesung": "P und R tragen die Aminogruppe an C2, Q an C3 und damit in β-Stellung. In P sind H, NH₂, COOH und Ethyl verschieden. In Q stehen H, NH₂, CH₃ und CH₂COOH am selben C. Beide sind chiral. R besitzt dort zwei gleiche Methylgruppen und sonst kein Stereozentrum. Nur P erfüllt beide Kriterien. Vergleiche dazu bei P und Q jeweils das C mit der Aminogruppe. Seine Position und seine vier Bindungspartner beantworten zwei verschiedene Fragen.",
        "raster": [
          [
            1,
            "P und R als α-Formen"
          ],
          [
            1,
            "Q als β-Form"
          ],
          [
            1,
            "vier verschiedene Partner bei P und Q"
          ],
          [
            1,
            "gleiche Methylgruppen in R"
          ],
          [
            1,
            "Auswahl P"
          ]
        ],
        "alternative": "Auch systematische Namen mit vollständiger Substituentenprüfung zählen. Eine falsche Nummerierung entwertet die Chiralitätsprüfung nicht.",
        "be": 5,
        "afb": "II",
        "bezug": "1",
        "felder": [],
        "ziel": "Position und Chiralität getrennt prüfen",
        "minuten": 10
      },
      {
        "id": "A14-T01-c",
        "titel": "Zweite Bestellung",
        "frage": "Beurteile, ob die Angabe „chiral“ allein unter diesen Karten P bestimmt und ob für die Bestellung von L-P die Karte P ausreicht.",
        "hinweis": "Trenne die Lage am Gerüst von der räumlichen Orientierung.",
        "loesung": "Q erfüllt ebenfalls „chiral“. Die Karte P legt nur die Konstitution fest. Erst die L-Angabe etwa über eine orientierte Fischer-Projektion schließt D-P aus.",
        "raster": [
          [
            1,
            "Gegenbeispiel Q"
          ],
          [
            1,
            "fehlende Konfiguration an P"
          ]
        ],
        "alternative": "Ein gezeichnetes Spiegelbildpaar von P kann den zweiten Einwand belegen.",
        "be": 2,
        "afb": "III",
        "bezug": "1",
        "felder": [],
        "ziel": "Eindeutigkeit beurteilen",
        "minuten": 5
      }
    ],
    "ziel": "Wähle anhand von Verknüpfung und räumlichem Bau die passende Struktur aus."
  },
  {
    "id": "T02",
    "gruppe": "Struktur und Stereochemie",
    "titel": "Zwei Kreuze im Laborbuch",
    "frage": "Können beide Einträge das L-Kennzeichen tragen?",
    "situation": "Für eine Aminosäure mit zwei Stereozentren sind zwei Zeichnungen erhalten. Die Freigabe erfordert dieselbe Konfiguration an beiden Zentren wie in X.",
    "kapitel": "A02, A03",
    "zeit": 20,
    "material": [
      {
        "titel": "Zwei Fischer-Projektionen",
        "text": "Oben steht jeweils COOH, unten CH₃. An C2 steht NH₂ links und H rechts. An C3 steht bei X links H und rechts OH, bei Y links OH und rechts H. Die D/L-Zuordnung dieser Aminosäure bezieht sich auf C2. Bei diesen verschiedenen Kettenenden entsteht das Spiegelbild durch Seitenwechsel an beiden Kreuzen. Ein Wechsel an nur einem Zentrum erzeugt ein anderes Stereoisomer, das kein Spiegelbild ist.",
        "quelle": "Eigene Modelldaten · Fischer-Konvention, Strukturen der 2-Amino-3-hydroxybutansäure.",
        "bild": "kreuze",
        "tabelle": null
      }
    ],
    "teile": [
      {
        "id": "A14-T02-a",
        "titel": "Raumlage",
        "frage": "Beschreibe die räumliche Bedeutung der beiden Linienrichtungen und gib die Konfiguration von X nach D/L an.",
        "hinweis": "Lies vom oberen Ende der Kette aus.",
        "loesung": "Die waagerechten Bindungen zeigen an jedem Kreuz nach vorn, die senkrechten nach hinten. Bei COOH oben und NH₂ links an C2 liegt X in der L-Reihe.",
        "raster": [
          [
            1,
            "horizontal vor"
          ],
          [
            1,
            "vertikal zurück"
          ],
          [
            1,
            "X ist L"
          ]
        ],
        "alternative": "Keile mit einer eindeutigen Blickrichtung sind gleichwertig.",
        "be": 3,
        "afb": "I",
        "bezug": "1",
        "felder": [],
        "ziel": "Fischer-Projektion räumlich deuten",
        "minuten": 5
      },
      {
        "id": "A14-T02-b",
        "titel": "Vier Möglichkeiten",
        "frage": "Stelle die beiden fehlenden Stereoisomere als Fischer-Projektionen dar und ordne alle vier zu Spiegelbildpaaren. Erkläre das Verhältnis von X zu Y.",
        "hinweis": "Spiegle beide Kreuze gleichzeitig. Notiere jeweils zuerst die linke Gruppe.",
        "loesung": "Bei gleichen Enden wie in M1 steht in X′ an C2 H links und NH₂ rechts, an C3 OH links und H rechts. Y′ hat an C2 H links und NH₂ rechts, an C3 H links und OH rechts. X/X′ und Y/Y′ sind Enantiomerenpaare. X und Y unterscheiden sich nur an C3 und sind Diastereomere. Verschiedene Kettenenden schließen eine Vertauschung der Enden durch innere Symmetrie aus. Bei X und Y bleibt die obere Zeile gleich, während die untere Zeile wechselt.",
        "raster": [
          [
            1,
            "X′ vollständig"
          ],
          [
            1,
            "Y′ vollständig"
          ],
          [
            1,
            "beide Spiegelbildpaare"
          ],
          [
            1,
            "nur C3 verschieden"
          ],
          [
            1,
            "kein Spiegelbild mit Begründung oder richtige Einordnung als Diastereomere"
          ]
        ],
        "alternative": "Eine beschriftete Links-rechts-Tabelle in Fischer-Orientierung ist gleichwertig. Vertauschte Namen bei richtigen Paaren sind unschädlich.",
        "be": 5,
        "afb": "II",
        "bezug": "1",
        "felder": [],
        "ziel": "Beide Zentren vergleichen",
        "minuten": 10
      },
      {
        "id": "A14-T02-c",
        "titel": "Etikett",
        "frage": "Beurteile die Freigabe allein anhand des Vermerks „L“ und entwickle eine eindeutige Ergänzung.",
        "hinweis": "Welche Zeile unterscheidet die beiden L-Formen?",
        "loesung": "Y ist ebenfalls L, erfüllt aber die zweite Vorgabe nicht. Ergänze „bei COOH oben OH an C3 rechts“ oder hinterlege die vollständige Projektion X.",
        "raster": [
          [
            1,
            "L lässt Y zu"
          ],
          [
            1,
            "eindeutige Festlegung an C3"
          ]
        ],
        "alternative": "Zwei korrekt zugeordnete absolute Konfigurationen reichen ebenfalls.",
        "be": 2,
        "afb": "III",
        "bezug": "1",
        "felder": [],
        "ziel": "Eine eindeutige Vorgabe formulieren",
        "minuten": 5
      }
    ],
    "ziel": "Prüfe, wie genau eine L-Angabe ein Molekül mit zwei Stereozentren festlegt."
  },
  {
    "id": "T03",
    "gruppe": "Struktur und Stereochemie",
    "titel": "Messung mit zwei Lichtfarben",
    "frage": "Welche Konzentrationen verbergen sich hinter einem kleinen Drehwinkel?",
    "situation": "Im Filtrat liegen zwei verschiedene optisch aktive Stoffe U und V in jeweils fester Konfiguration vor. Die Kalibrierung gilt nur für diese Formen.",
    "kapitel": "A04",
    "zeit": 25,
    "material": [
      {
        "titel": "Drehwinkel nach Nullabgleich",
        "text": "Bei 20 °C, 1,00 dm und gleichem Lösungsmittel werden je 1,00 g/L U oder V separat gemessen. Beiträge addieren sich proportional zur Massenkonzentration. Alle Winkel in Grad. Die letzte Spalte zeigt das Filtrat. Multipliziere in jeder Zeile die beiden Einzelwerte mit den Zahlenwerten der jeweiligen Konzentrationen in g/L und addiere die Beiträge.",
        "quelle": "Eigene Modelldaten · Fiktive Kalibrierung für 0 bis 5 g/L je Stoff. Lichtfarben durch Wellenlängen in nm festgelegt.",
        "bild": "",
        "tabelle": [
          [
            "nm",
            "U",
            "V",
            "Mix"
          ],
          [
            "590",
            "+0,40",
            "−0,20",
            "+0,60"
          ],
          [
            "480",
            "+0,60",
            "−0,10",
            "+1,30"
          ]
        ]
      }
    ],
    "teile": [
      {
        "id": "A14-T03-a",
        "titel": "Einflussgrößen",
        "frage": "Nenne zwei konstant gehaltene Messbedingungen und beschreibe den Effekt einer Verdopplung der Schichtlänge auf den korrigierten Winkel.",
        "hinweis": "Betrachte dieselbe Lösung bei derselben Lichtfarbe.",
        "loesung": "Temperatur und Lösungsmittel sind konstant. Im linearen Modell verdoppelt sich bei doppelter Schichtlänge der Betrag des Drehwinkels. Es gilt α′ = 2α bei unverändertem Vorzeichen.",
        "raster": [
          [
            1,
            "Temperatur"
          ],
          [
            1,
            "Lösungsmittel"
          ],
          [
            1,
            "doppelter Winkel bei gleichem Vorzeichen"
          ]
        ],
        "alternative": "Auch die ursprüngliche Schichtlänge zählt als eine der zwei Konstanten.",
        "be": 3,
        "afb": "I",
        "bezug": "1",
        "felder": [],
        "ziel": "Messbedingungen kontrollieren",
        "minuten": 5
      },
      {
        "id": "A14-T03-b",
        "titel": "Zwei Unbekannte",
        "frage": "Berechne die Massenkonzentrationen von U und V auf eine Nachkommastelle. Prüfe sie an beiden Anzeigen. Begründe anhand der Messwerte, warum du zwei voneinander unabhängige Messungen brauchst.",
        "hinweis": "u und v sind die Zahlenwerte der Massenkonzentrationen in g/L. Für die Drehwinkel in Grad gilt bei 590 nm zunächst 0,40u − 0,20v = 0,60 und bei 480 nm gilt 0,60u − 0,10v = 1,30. Vergleiche die Faktoren, mit denen sich die Beiträge von U und V ändern. Alternativ kannst du die Paare (2,0 | 1,0) und (2,5 | 2,0) an beiden Anzeigen prüfen.",
        "loesung": "Eine Anzeige lässt mehrere Zusammensetzungen zu. Bei 590 nm ergeben sowohl 2,0 g/L U und 1,0 g/L V als auch 2,5 g/L U und 2,0 g/L V genau +0,60°. Eine zweite Messung mit demselben Verhältnis der Beiträge könnte diese Paare nicht unterscheiden. Bei 480 nm steigt der Beitrag je g/L U auf das 1,5-Fache, während sich der Betrag für V halbiert. Damit sind die Messungen unabhängig. Das erste Paar liefert hier nur 1,20° − 0,10° = 1,10°.\n\nMit u und v als Zahlenwerten in g/L gilt für die Winkel in Grad bei 590 nm 0,40u − 0,20v = 0,60 und bei 480 nm 0,60u − 0,10v = 1,30. Zweimal die zweite Gleichung minus die erste ergibt 0,80u = 2,00, also u = 2,5. Aus 1,00 − 0,20v = 0,60 folgt v = 2,0. Damit β(U) = 2,5 g/L und β(V) = 2,0 g/L. Rückprobe bei 590 nm ergibt 1,00° − 0,40° = 0,60°, bei 480 nm 1,50° − 0,20° = 1,30°.",
        "raster": [
          [
            1,
            "Ansatz 590 nm"
          ],
          [
            1,
            "Ansatz 480 nm"
          ],
          [
            1,
            "Eindeutigkeit mit unterschiedlicher Gewichtung oder durch Vergleich beider Paare begründet"
          ],
          [
            1,
            "U mit Einheit"
          ],
          [
            1,
            "V mit Einheit"
          ],
          [
            1,
            "beide Rückproben"
          ]
        ],
        "alternative": "Einsetzen, Elimination, ein grafischer Schnittpunkt oder ein begründeter Paarvergleich sind gleichwertig. Eine nachvollziehbare Erklärung, warum nur ein Paar beide Messungen erfüllt, genügt. Einen Vorzeichenfehler beim Aufstellen nur dort abziehen.",
        "be": 6,
        "afb": "II",
        "bezug": "1",
        "felder": [
          {
            "id": "wert",
            "titel": "β(U) in g/L · eine Nachkommastelle",
            "soll": 2.5
          }
        ],
        "ziel": "Zwei Messwerte gemeinsam nutzen",
        "minuten": 13
      },
      {
        "id": "A14-T03-c",
        "titel": "Ersatzmessung",
        "frage": "Beurteile den Vorschlag, statt 480 nm bei 590 nm mit 2,00 dm zu messen. Belege dein Urteil durch ein zweites mögliches Konzentrationspaar.",
        "hinweis": "Welchen zusätzlichen Zusammenhang liefert das längere Rohr?",
        "loesung": "Bei 2,00 dm erhielte man 1,20°. Die zweite Gleichung ist ein Vielfaches der ersten. Auch 2,0 g/L U und 1,0 g/L V ergeben 0,80° − 0,20° = 0,60° und dann 1,20°. Die beiden Messungen bei 590 nm trennen die Beiträge nicht.",
        "raster": [
          [
            1,
            "Verdopplung"
          ],
          [
            1,
            "Abhängigkeit und Urteil"
          ],
          [
            1,
            "passendes anderes Paar"
          ]
        ],
        "alternative": "Jedes weitere zulässige Paar mit 2u − v = 3 zählt. Bei einem Rechenfehler in b genügt eine unabhängige Prüfung an M1.",
        "be": 3,
        "afb": "III",
        "bezug": "1",
        "felder": [],
        "ziel": "Eine Gegenprobe konstruieren",
        "minuten": 7
      }
    ],
    "ziel": "Finde heraus, welche zweite Messung die Anteile im Gemisch unterscheidbar macht."
  },
  {
    "id": "T04",
    "gruppe": "Ladung und Trennung",
    "titel": "Zwei Flüssigkeiten, zwei Stoffe",
    "frage": "Wie stark bevorzugt ein Aminosäurederivat die organische Phase?",
    "situation": "Für eine Trennung werden zwei Stoffe einzeln zwischen Wasser und einer wenig polaren, mit Wasser nicht mischbaren Flüssigkeit verteilt.",
    "kapitel": "A01, A05",
    "zeit": 20,
    "material": [
      {
        "titel": "Gleichgewicht bei 25 °C",
        "text": "Je 1,000 mmol Stoff, je Phase 20,0 mL. Keine Reaktion oder Verluste. P liegt im Modell als ⁺H₃N–CH₂–COO⁻ vor, Q als CH₃–C(=O)–NH–CH₂–C(=O)–OCH₃. Die Tabelle gibt den wässrigen Anteil in mmol an.",
        "quelle": "Eigene Modelldaten · Vorgegebene Hauptformen und Phasenvolumina. Keine realen Verteilungsdaten.",
        "bild": "",
        "tabelle": [
          [
            "Stoff",
            "n in Wasser"
          ],
          [
            "P",
            "0,980"
          ],
          [
            "Q",
            "0,400"
          ]
        ]
      }
    ],
    "teile": [
      {
        "id": "A14-T04-a",
        "titel": "Ladungsorte",
        "frage": "Gib die beiden formalen Ladungsorte in P und seine Gesamtladung an.",
        "hinweis": "Beachte die Zahl der N-Bindungen.",
        "loesung": "Die Ammoniumgruppe trägt +1, die Carboxylatgruppe insgesamt −1. Die Summe ist null.",
        "raster": [
          [
            1,
            "Ammonium +1"
          ],
          [
            1,
            "Carboxylat −1"
          ],
          [
            1,
            "Summe 0"
          ]
        ],
        "alternative": "Beschriftete Strukturformeln zählen ebenfalls.",
        "be": 3,
        "afb": "I",
        "bezug": "1",
        "felder": [],
        "ziel": "Innere Ladungen erkennen",
        "minuten": 5
      },
      {
        "id": "A14-T04-b",
        "titel": "Verteilung",
        "frage": "Berechne für beide Stoffe D = c(organisch) / c(wässrig) auf zwei signifikante Stellen. Erkläre den Unterschied auf Teilchenebene.",
        "hinweis": "Ermittle die fehlenden Stoffmengen durch Differenzbildung.",
        "loesung": "Organisch liegen 1,000 − 0,980 = 0,020 mmol P und 1,000 − 0,400 = 0,600 mmol Q vor. Gleiche Volumina kürzen sich. Mit den Modellzahlen ist D(P) = 0,02/0,98 ≈ 0,020 und D(Q) = 0,60/0,40 = 1,5, jeweils dimensionslos. Wasser stabilisiert P besonders durch Ion-Dipol-Wechselwirkungen. Q besitzt zwar polare Amid- und Estergruppen, aber keine formalen Ladungen und zusätzliche unpolare Gruppen. Das passt zum höheren organischen Anteil.",
        "raster": [
          [
            1,
            "beide Differenzen"
          ],
          [
            1,
            "Kürzen der Volumina"
          ],
          [
            1,
            "beide Verhältnisse"
          ],
          [
            1,
            "Hydratation von P"
          ],
          [
            1,
            "Strukturvergleich mit Q"
          ]
        ],
        "alternative": "Direkte Quotienten aus Konzentrationen sind gleichwertig. Bei vertauschtem Quotienten die Deutung getrennt prüfen.",
        "be": 5,
        "afb": "II",
        "bezug": "1",
        "felder": [
          {
            "id": "wert",
            "titel": "D von Q · zwei signifikante Stellen",
            "soll": 1.5
          }
        ],
        "ziel": "Verteilung und Hydratation verknüpfen",
        "minuten": 10
      },
      {
        "id": "A14-T04-c",
        "titel": "Ursache",
        "frage": "Beurteile die Behauptung, die Messung beweise den alleinigen Einfluss formaler Ladungen. Schlage einen gezielteren Vergleich vor. Halte dabei das Kohlenstoffgerüst konstant.",
        "hinweis": "Was ändert die Derivatisierung noch?",
        "loesung": "Auch Größe und unpolare Oberfläche ändern sich. Man könnte denselben Stoff in zwei definierten Protonierungszuständen bei kontrollierter Ionenstärke vergleichen und die Verteilung mit Blindproben prüfen. Das hält das Kohlenstoffgerüst konstant. Prüfe zum Beispiel dieselbe Aminosäure bei zwei pH-Werten mit gleicher Temperatur, denselben Lösungsmitteln und gleichen Phasenvolumina. Auch dann kann der Puffer die Verteilung mitbeeinflussen.",
        "raster": [
          [
            1,
            "konkrete weitere Variable"
          ],
          [
            1,
            "gezielter Vergleich"
          ]
        ],
        "alternative": "Auch eine abgestufte Reihe mit jeweils nur einer maskierten Gruppe und benannter Restunsicherheit zählt.",
        "be": 2,
        "afb": "III",
        "bezug": "1",
        "felder": [],
        "ziel": "Störgrößen erkennen",
        "minuten": 5
      }
    ],
    "ziel": "Prüfe, wie sich Ladungsorte auf die Verteilung zwischen zwei Flüssigkeiten auswirken."
  },
  {
    "id": "T05",
    "gruppe": "Ladung und Trennung",
    "titel": "Wenn ein Teilchen doppelt zählt",
    "frage": "Liegt die Probe schon am isoelektrischen Punkt?",
    "situation": "Ein Modell einer Aminosäure mit zusätzlicher basischer Gruppe unterscheidet vier Ladungsstufen. Für den pI ist die mittlere Ladungszahl null.",
    "kapitel": "A05, A06",
    "zeit": 20,
    "material": [
      {
        "titel": "Statistisches Modell",
        "text": "Die relativen Häufigkeiten entsprechen 100 Teilchen bei festem pH-Wert. Bei wachsendem pH fällt die mittlere Ladungszahl im betrachteten Bereich streng monoton. Die Häufigkeiten sind zunächst exakt. Für die mittlere Ladungszahl wird jede Ladungszahl mit der zugehörigen Anzahl multipliziert. Teile die Summe der Beiträge durch die Gesamtzahl.",
        "quelle": "Eigene Modelldaten · Didaktisch eng benachbarte Protolysebereiche, keine Zuordnung zu einer natürlichen Aminosäure.",
        "bild": "",
        "tabelle": [
          [
            "Ladungszahl z",
            "Anzahl"
          ],
          [
            "+2",
            "4"
          ],
          [
            "+1",
            "16"
          ],
          [
            "0",
            "60"
          ],
          [
            "−1",
            "20"
          ]
        ]
      }
    ],
    "teile": [
      {
        "id": "A14-T05-a",
        "titel": "Protonenfolge",
        "frage": "Gib die Ladungsfolge bei schrittweiser Deprotonierung der zweifach positiven Form an und nenne die Zahl der Übergänge sowie die Ladungsänderung je Schritt.",
        "hinweis": "Jeder Schritt gibt ein Proton ab.",
        "loesung": "Die Folge lautet +2 → +1 → 0 → −1. Drei Übergänge vermindern die Ladungszahl jeweils um eins.",
        "raster": [
          [
            1,
            "Folge"
          ],
          [
            1,
            "drei Übergänge"
          ],
          [
            1,
            "jeweils −1"
          ]
        ],
        "alternative": "Drei ladungsrichtige Protolysegleichungen genügen.",
        "be": 3,
        "afb": "I",
        "bezug": "1",
        "felder": [],
        "ziel": "Ladungswechsel zählen",
        "minuten": 5
      },
      {
        "id": "A14-T05-b",
        "titel": "Mittelwert",
        "frage": "Berechne die mittlere Ladungszahl auf zwei Nachkommastellen und leite die Lage des pH-Werts relativ zum pI ab. Erkläre den Fehler beim bloßen Zählen geladener Teilchen.",
        "hinweis": "Bilde getrennt die Summe der positiven und negativen Beiträge.",
        "loesung": "4 · 2 + 16 · 1 = 24 positive Einheiten stehen 20 negativen gegenüber. Der Mittelwert ist (24 − 20)/100 = +0,04. Je 20 positive und negative Teilchen täuschen einen Ausgleich vor, denn vier tragen je zwei Einheiten. Zum Nullpunkt muss der pH steigen. Es gilt pH &lt; pI. Der Wert +0,04 beschreibt das Gemisch. Kein einzelnes Teilchen muss diese Ladungszahl tragen.",
        "raster": [
          [
            1,
            "positive Summe"
          ],
          [
            1,
            "negative Summe"
          ],
          [
            1,
            "Normierung und Ergebnis"
          ],
          [
            1,
            "Fehler beim Zählen"
          ],
          [
            1,
            "Lage mit Richtung"
          ]
        ],
        "alternative": "Ein gewichteter Mittelwert aus Anteilen ist gleichwertig. Aus eigenem Mittelwert konsistent gefolgerte Lage anerkennen.",
        "be": 5,
        "afb": "II",
        "bezug": "1",
        "felder": [
          {
            "id": "wert",
            "titel": "Mittlere Ladungszahl · zwei Nachkommastellen",
            "soll": 0.04
          }
        ],
        "ziel": "Ladungen gewichten",
        "minuten": 10
      },
      {
        "id": "A14-T05-c",
        "titel": "Fehlzuordnung",
        "frage": "Prüfe, ob die Aussage „sicher unter dem pI“ bestehen bleibt, wenn höchstens zwei der als +2 gezählten Teilchen tatsächlich neutral sind.",
        "hinweis": "Betrachte den ungünstigsten erlaubten Fall.",
        "loesung": "Jede Korrektur vermindert die Summe um zwei. Bei zwei Korrekturen bleiben 4 − 4 = 0 Einheiten. Der pI selbst ist möglich, sicher ist nur pH ≤ pI.",
        "raster": [
          [
            1,
            "Extremfall mit Summe null"
          ],
          [
            1,
            "strenge Ungleichung verworfen"
          ]
        ],
        "alternative": "Die vollständige Liste +0,04, +0,02 und 0 mit Urteil genügt.",
        "be": 2,
        "afb": "III",
        "bezug": "1",
        "felder": [],
        "ziel": "Fehlzählungen prüfen",
        "minuten": 5
      }
    ],
    "ziel": "Entscheide aus der Verteilung der Ladungsstufen, auf welcher Seite des pI die Probe liegt."
  },
  {
    "id": "T06",
    "gruppe": "Ladung und Trennung",
    "titel": "Eine Bande kehrt zurück",
    "frage": "Weshalb treffen sich zwei Proben im selben Gelabschnitt?",
    "situation": "Eine Aminosäure mit pI = 6,5 wird gleichzeitig an zwei Stellen in einem Gel aufgetragen. Ein stabiler pH-Gradient bleibt auch während der Wanderung erhalten.",
    "kapitel": "A06",
    "zeit": 20,
    "material": [
      {
        "titel": "pH entlang der Strecke",
        "text": "Links liegt die positive Anode, rechts die negative Kathode. Die Tabelle zeigt einen linearen Verlauf. Bei pH unterhalb des pI ist die mittlere Ladung positiv, oberhalb negativ. Keine Strömung, Diffusion für die Lage der Bandenmitte vernachlässigt.",
        "quelle": "Eigene Modelldaten · Stationäres Modell. x wächst nach rechts, Abstände in cm.",
        "bild": "gradient",
        "tabelle": [
          [
            "x in cm",
            "pH"
          ],
          [
            "0",
            "4,0"
          ],
          [
            "2",
            "5,0"
          ],
          [
            "4",
            "6,0"
          ],
          [
            "6",
            "7,0"
          ],
          [
            "8",
            "8,0"
          ]
        ]
      }
    ],
    "teile": [
      {
        "id": "A14-T06-a",
        "titel": "Start",
        "frage": "Gib für x = 2 cm und x = 6 cm das Vorzeichen der mittleren Ladung und jeweils die Zielelektrode an.",
        "hinweis": "Beachte den Unterschied zwischen Ort und Ladung.",
        "loesung": "Bei 2 cm ist der pH 5,0 und die mittlere Ladung positiv. Die Probe wandert zur Kathode. Bei 6 cm ist der pH 7,0 und die mittlere Ladung negativ. Die Probe wandert zur Anode.",
        "raster": [
          [
            1,
            "beide Vorzeichen"
          ],
          [
            1,
            "Kathode bei 2 cm"
          ],
          [
            1,
            "Anode bei 6 cm"
          ]
        ],
        "alternative": "Richtungspfeile mit beschrifteten Polen und Ladungszeichen zählen.",
        "be": 3,
        "afb": "I",
        "bezug": "1",
        "felder": [],
        "ziel": "Ladung und Pol verbinden",
        "minuten": 5
      },
      {
        "id": "A14-T06-b",
        "titel": "Fokus",
        "frage": "Ermittle die Ruhelage der Bandenmitte und erkläre, was nach einer kleinen Verschiebung nach links oder rechts geschieht.",
        "hinweis": "Bestimme zuerst die pH-Änderung pro Zentimeter.",
        "loesung": "Der pH nimmt um 4,0 auf 8 cm zu, also um 0,50 pro cm. Für 6,5 ergibt sich x = (6,5 − 4,0)/(0,50 cm⁻¹) = 5,0 cm. Dort verschwindet die mittlere elektrische Drift. Links davon führt positive Ladung nach rechts, rechts davon negative nach links. Beide Störungen klingen ab.",
        "raster": [
          [
            1,
            "Steigung oder Intervall"
          ],
          [
            1,
            "Ort mit Einheit"
          ],
          [
            1,
            "Drift null"
          ],
          [
            1,
            "Rückkehr von links"
          ],
          [
            1,
            "Rückkehr von rechts"
          ]
        ],
        "alternative": "Grafische Interpolation mit beiden Rückstellrichtungen genügt. Die Stabilitätsbetrachtung auch bei falscher Interpolation werten.",
        "be": 5,
        "afb": "II",
        "bezug": "1",
        "felder": [
          {
            "id": "wert",
            "titel": "Ruhelage in cm · eine Nachkommastelle",
            "soll": 5.0
          }
        ],
        "ziel": "Rückkehr zur Ruhelage prüfen",
        "minuten": 10
      },
      {
        "id": "A14-T06-c",
        "titel": "Feldumkehr",
        "frage": "Beurteile die Stabilität bei vertauschten Elektroden und unverändert fixiertem Gradienten. Beschreibe für beide Seiten die Richtung relativ zur Ruhelage.",
        "hinweis": "Wo ändert sich die Ladung, wo nur die Kraft?",
        "loesung": "Bei 5,0 cm bleibt die mittlere Ladung null. Links werden positive Teilchen jetzt nach links gezogen, rechts negative nach rechts. Die Lage ist instabil, die Bande fokussiert nicht mehr. Beim Vertauschen der Pole bleibt der pH-Verlauf laut Vorgabe fest. Die Ladung am jeweiligen Ort bleibt deshalb gleich.",
        "raster": [
          [
            1,
            "Nullstelle bleibt"
          ],
          [
            1,
            "Störungen wachsen mit passender Richtung"
          ]
        ],
        "alternative": "Ein begründetes Gegenbeispiel durch eine beliebig kleine Auslenkung reicht für Instabilität.",
        "be": 2,
        "afb": "III",
        "bezug": "1",
        "felder": [],
        "ziel": "Polung als Einflussgröße untersuchen",
        "minuten": 5
      }
    ],
    "ziel": "Erkläre die Lage einer Bande aus pH-Verlauf und Polung."
  },
  {
    "id": "T07",
    "gruppe": "Puffer und Titration",
    "titel": "Der Puffer im Spülwasser",
    "frage": "Bleibt der pH bei beliebiger Verdünnung gleich?",
    "situation": "Ein Labor verdünnt einen Puffer aus dem Zwitterion Z und dem Natriumsalz der einfach negativen Form A⁻ einer Modellaminosäure. Das Rezept gibt für beide Lösungen denselben pH an.",
    "kapitel": "A05, A07",
    "zeit": 25,
    "material": [
      {
        "titel": "Zwei Ansätze",
        "text": "Z = ⁺H₃N–CH₂–COO⁻ und A⁻ = H₂N–CH₂–COO⁻. Je Ansatz gleiche eingesetzte Konzentrationen von Z und NaA. Ideales Modell eines Säure-Base-Paares ohne weitere Ionen außer Na⁺, H₃O⁺ und OH⁻. Bei 25 °C gelten pH = pKₛ + lg(c(A⁻)/c(Z)) mit Gleichgewichtswerten und pH + pOH = 14,00. Nutze als Modellwert pKₛ = 9,60. Für einfach geladene Ionen gilt hier, dass die Summe der Konzentrationen aller Kationen der Summe für alle Anionen entspricht. NaA liefert je Formeleinheit ein Na⁺.",
        "quelle": "Eigene Modelldaten · Gerundetes Rechenmodell, keine gemessenen pKₛ. Wasserprodukt und Pufferformel nach IQB-Formelsammlung, PDF S. 10–12 und 52.",
        "bild": "",
        "tabelle": [
          [
            "Ansatz",
            "je Komponente in mol·L⁻¹"
          ],
          [
            "P",
            "0,050"
          ],
          [
            "Q",
            "0,0000050"
          ]
        ]
      }
    ],
    "teile": [
      {
        "id": "A14-T07-a",
        "titel": "Reaktion mit Wasser",
        "frage": "Formuliere die Reaktion von A⁻ als Base mit Wasser und benenne beide konjugierten Paare.",
        "hinweis": "Welche Gruppe kann ein Proton aufnehmen?",
        "loesung": "A⁻ + H₂O ⇌ Z + OH⁻. Das Amin nimmt ein Proton auf. Die Säure-Base-Paare sind Z/A⁻ und H₂O/OH⁻.",
        "raster": [
          [
            1,
            "richtige Gleichung mit Ladungen"
          ],
          [
            1,
            "Z und A⁻"
          ],
          [
            1,
            "Wasser und Hydroxid"
          ]
        ],
        "alternative": "Die ausgeschriebene Strukturgleichung mit markierten Paaren zählt.",
        "be": 3,
        "afb": "I",
        "bezug": "1",
        "felder": [],
        "ziel": "Protonenübertragung darstellen",
        "minuten": 5
      },
      {
        "id": "A14-T07-b",
        "titel": "Plausibilitätsprobe",
        "frage": "Berechne den pH aus dem Einsatzverhältnis und die dazu nötige Hydroxidkonzentration. Vergleiche diese mit der eingesetzten A⁻-Konzentration beider Lösungen und beurteile die Näherung.",
        "hinweis": "Nimm für den ersten Schritt an, die Einwaage entspreche dem Gleichgewicht. Vergleiche dann die Größenordnungen.",
        "loesung": "Das Verhältnis 1 liefert pH ≈ 9,60, also pOH ≈ 4,40. Somit c(OH⁻) ≈ 10<sup>−4,40</sup> mol/L ≈ 3,98 · 10⁻⁵ mol/L. In P sind dies rund 0,080 % von 0,050 mol/L, die Verschiebung ist klein. In Q wäre es mit ungerundeten Zwischenwerten das 7,96-Fache der eingesetzten A⁻-Konzentration. Dort ist die Gleichsetzung mit den Einsatzwerten unhaltbar.",
        "raster": [
          [
            1,
            "Ansatz mit Verhältnis 1"
          ],
          [
            1,
            "pOH"
          ],
          [
            1,
            "Hydroxid mit Einheit"
          ],
          [
            1,
            "Anteil P"
          ],
          [
            1,
            "Faktor Q"
          ],
          [
            1,
            "unterschiedliche Gültigkeit"
          ]
        ],
        "alternative": "Ein Vergleich über die Basenkonstante ist gleichwertig. Mit eigenem pH die Größenordnungen folgerichtig prüfen.",
        "be": 6,
        "afb": "II",
        "bezug": "1",
        "felder": [
          {
            "id": "wert",
            "titel": "Faktor für Q · zwei Nachkommastellen",
            "soll": 7.96
          }
        ],
        "ziel": "Einsatz und Bedarf vergleichen",
        "minuten": 13
      },
      {
        "id": "A14-T07-c",
        "titel": "Ladungsprobe",
        "frage": "Widerlege den Rezeptwert für Q mit der Elektroneutralität und erkläre, welcher Schritt der Pufferrechnung versagt. Setze dafür alle Ionen in eine Ladungsbilanz ein. Ein genauer neuer pH-Wert ist nicht verlangt.",
        "hinweis": "Wie groß kann die Summe positiver Ladungsträger bei pH 9,60 sein?",
        "loesung": "Es gilt c(Na⁺) + c(H₃O⁺) = c(A⁻) + c(OH⁻). Bei pH 9,60 wären links nur 5,0 · 10⁻⁶ + 2,51 · 10⁻¹⁰ mol/L verfügbar. Schon OH⁻ allein verlangte 3,98 · 10⁻⁵ mol/L. Der Ansatz verletzt die Ladungsbilanz. Die Gleichung für Gleichgewichtswerte bleibt gültig, das eingesetzte Verhältnis 1 ist kein zulässiger Ersatz. Das ungeladene Z trägt zur Bilanz keine Nettoladung bei. Das Na⁺ aus dem Salz bleibt beim Verdünnen als Gegenion zu berücksichtigen.",
        "raster": [
          [
            1,
            "Ladungsbilanz"
          ],
          [
            1,
            "Widerspruch auch ohne A⁻"
          ],
          [
            1,
            "Einsatz- von Gleichgewichtswerten getrennt"
          ]
        ],
        "alternative": "Auch die Folgerung einer negativen A⁻-Konzentration aus der Bilanz zählt.",
        "be": 3,
        "afb": "III",
        "bezug": "1",
        "felder": [],
        "ziel": "Eine Näherung widerlegen",
        "minuten": 7,
        "uebung": {
          "auftrag": "Ordne die Teilchen nach ihrer Nettoladung. Nutze das Ergebnis aus b) für Q. Reichen die positiven Ladungen aus, um schon die Hydroxid-Ionen beim Rezeptwert auszugleichen? Erkläre, weshalb das Mischungsverhältnis hier in die Irre führt.",
          "tabelle": [
            [
              "Ladung",
              "Teilchen",
              "Worauf kommt es an?"
            ],
            [
              "+1",
              "Na⁺, H₃O⁺",
              "Na⁺ aus dem Salz und H₃O⁺ bei basischem pH"
            ],
            [
              "−1",
              "OH⁻, A⁻",
              "Vergleiche zuerst nur OH⁻."
            ],
            [
              "0",
              "Z",
              "Berücksichtige beide Gruppen im Zwitterion."
            ]
          ],
          "zusatz": "Die vollständige rechnerische Widerlegung ist beim Üben ein Zusatz.",
          "weg": [
            "Beim Rezeptwert bräuchte man laut b) fast achtmal so viele OH⁻-Ionen, wie Na⁺-Ionen aus dem Salz da sind. In der basischen Lösung gibt es viel zu wenige H₃O⁺-Ionen, um die Lücke zu schließen. A⁻ bringt weitere negative Ladung mit. Die Ladungen im Zwitterion gleichen sich aus.",
            "Eine Lösung muss insgesamt elektrisch neutral sein. Der Rezeptwert passt also nicht zu Q. Wenn A⁻ mit Wasser zu Z und OH⁻ reagiert, verändert sich das Verhältnis bei dieser Verdünnung erheblich. Die Puffergleichung benötigt das Verhältnis im Gleichgewicht."
          ]
        }
      }
    ],
    "ziel": "Teste mit einer Ladungsbilanz, wie weit eine Pufferrechnung bei Verdünnung trägt."
  },
  {
    "id": "T08",
    "gruppe": "Puffer und Titration",
    "titel": "Der versteckte Laugenverbrauch",
    "frage": "Wie lässt sich die Konzentration ohne separaten Blindversuch bestimmen?",
    "situation": "Eine Aminosäurelösung wird in verschiedenen Volumina vorgelegt. Jeder Ansatz enthält dieselbe zusätzliche Stoffmenge einer einprotonigen starken Säure.",
    "kapitel": "A07",
    "zeit": 25,
    "material": [
      {
        "titel": "Verbrauch bis zur Zielstufe",
        "text": "Bei 25 °C neutralisiert 1 mol OH⁻ genau 1 mol Zusatzsäure. Je Mol Aminosäure wird bis zur festgelegten Stufe zusätzlich genau 1 mol OH⁻ erfasst. Titrant mit c(NaOH) = 0,100 mol/L. Additive Verbräuche, Volumina in mL. Keine weiteren Verbraucher.",
        "quelle": "Eigene Modelldaten · Idealisierte stöchiometrische Endpunkte, keine Indikatorabweichung.",
        "bild": "",
        "tabelle": [
          [
            "Probe",
            "Lauge"
          ],
          [
            "5,00",
            "6,00"
          ],
          [
            "10,00",
            "10,00"
          ],
          [
            "15,00",
            "14,00"
          ]
        ]
      }
    ],
    "teile": [
      {
        "id": "A14-T08-a",
        "titel": "Messreihe",
        "frage": "Beschreibe die Änderung des Laugenvolumens bei jedem Schritt und gib die Beziehung zwischen Konzentration, Volumen und Stoffmenge an.",
        "hinweis": "Vergleiche benachbarte Zeilen.",
        "loesung": "Je 5,00 mL mehr Probe erfordern 4,00 mL zusätzliche Lauge. Bei konsistenten Einheiten gilt n = c · V.",
        "raster": [
          [
            1,
            "Probenschritt"
          ],
          [
            1,
            "Verbrauchsschritt"
          ],
          [
            1,
            "Stoffmengenformel"
          ]
        ],
        "alternative": "Eine beschriftete Steigungsrechnung mit Stoffmengenbezug genügt.",
        "be": 3,
        "afb": "I",
        "bezug": "1",
        "felder": [],
        "ziel": "Volumenänderungen beschreiben",
        "minuten": 5
      },
      {
        "id": "A14-T08-b",
        "titel": "Ausgleich",
        "frage": "Bestimme die Aminosäurekonzentration und die konstante Stoffmenge Zusatzsäure. Prüfe das Ergebnis an der mittleren Zeile.",
        "hinweis": "Subtrahiere zwei Verbräuche, bevor du den festen Anteil berechnest.",
        "loesung": "Der konstante Verbrauch fällt bei der Differenz weg. Δn = 0,100 mmol/mL · 4,00 mL = 0,400 mmol. Daher c = 0,400 mmol / 5,00 mL = 0,0800 mol/L. In der ersten Zeile bleiben 0,600 − 0,400 = 0,200 mmol Zusatzsäure. In der Mitte ergibt (0,800 + 0,200) mmol / (0,100 mmol/mL) = 10,0 mL.",
        "raster": [
          [
            1,
            "Differenz wegen konstanter Zugabe"
          ],
          [
            1,
            "Δn"
          ],
          [
            1,
            "Konzentration mit Einheit"
          ],
          [
            1,
            "Gesamtverbrauch in mmol"
          ],
          [
            1,
            "Zusatzmenge"
          ],
          [
            1,
            "Rückprobe"
          ]
        ],
        "alternative": "Gerade mit Steigung 0,800 und Achsenabschnitt 2,00 mL, jeweils in Stoffgrößen umgerechnet, ist gleichwertig. Falsche Steigung nur einmal belasten.",
        "be": 6,
        "afb": "II",
        "bezug": "1",
        "felder": [
          {
            "id": "wert",
            "titel": "Konzentration in mol/L · vier Nachkommastellen",
            "soll": 0.08
          }
        ],
        "ziel": "Konstanten Zusatz herausrechnen",
        "minuten": 13
      },
      {
        "id": "A14-T08-c",
        "titel": "Verfahrenswechsel",
        "frage": "Beurteile die Auswertbarkeit derselben Versuchsreihe, wenn die Zusatzsäure bereits in der Vorratslösung unbekannter Konzentration enthalten wäre. Entwickle eine Zusatzmessung. Prüfe auch, ob die Tabelle mit dieser geänderten Annahme vereinbar wäre.",
        "hinweis": "Wie skaliert jetzt der Säureanteil mit dem Probenvolumen?",
        "loesung": "Beide Beiträge wüchsen proportional zum entnommenen Volumen. Die Steigung erfasst dann nur die Summe der beiden Konzentrationen, ein konstanter Verbrauch entfällt. Die vorhandenen Werte mit positivem Achsenabschnitt passen dazu nicht. Eine unabhängige selektive Messung der Aminosäure etwa nach Trennung und Kalibrierung liefert einen Summanden und damit den anderen. Die Gerade der Tabelle schneidet die Volumenachse für den Verbrauch bei 2,00 mL. Ohne festen Zusatz müsste sie durch den Ursprung gehen.",
        "raster": [
          [
            1,
            "gemeinsame Proportionalität"
          ],
          [
            1,
            "fehlende Trennbarkeit und Konflikt mit Achsenabschnitt"
          ],
          [
            1,
            "selektive Zusatzmessung"
          ]
        ],
        "alternative": "Eine parallel angesetzte, gleich angesäuerte Vorratslösung ohne Aminosäure kann den Säureanteil liefern.",
        "be": 3,
        "afb": "III",
        "bezug": "1",
        "felder": [],
        "ziel": "Messplan auf Eindeutigkeit prüfen",
        "minuten": 7
      }
    ],
    "ziel": "Trenne den Verbrauch für die Aminosäure vom Verbrauch für eine zugesetzte Säure."
  },
  {
    "id": "T09",
    "gruppe": "Peptidchemie",
    "titel": "Zwei Wege zum selben Massenwert",
    "frage": "An welcher Aminogruppe wurde Glycin gebunden?",
    "situation": "Eine Probe enthält nur eines von zwei möglichen Kondensationsprodukten. Die Carboxygruppe des Glycins hat mit einer der beiden Aminogruppen des Lysins reagiert.",
    "kapitel": "A08, A09",
    "zeit": 20,
    "material": [
      {
        "titel": "Markierung vor der Spaltung",
        "text": "Glycin H₂N–CH₂–COOH. Lysin H₂N–CH[(CH₂)₄–NH₂]–COOH. Ein Marker bindet vollständig und nur an freie Aminogruppen und bleibt bei anschließender vollständiger Hydrolyse am jeweiligen N. Auf dem isolierten Lysin sitzt er nur am N neben der Carboxygruppe.",
        "quelle": "Eigene Modelldaten · Ungeladene Schreibweise, ideal selektiver Marker. Die Markierung verändert die Spaltbarkeit im Modell nicht.",
        "bild": "",
        "tabelle": null
      }
    ],
    "teile": [
      {
        "id": "A14-T09-a",
        "titel": "Reaktionstyp",
        "frage": "Benenne den Reaktionstyp, das abgespaltene Molekül und die entstehende funktionelle Gruppe.",
        "hinweis": "Betrachte den Übergang von –COOH und –NH₂ zu –CO–NH–.",
        "loesung": "Die Kondensation setzt formal ein Wassermolekül frei. Es entsteht eine Amidgruppe –C(=O)–NH–.",
        "raster": [
          [
            1,
            "Kondensation"
          ],
          [
            1,
            "H₂O"
          ],
          [
            1,
            "Amidgruppe"
          ]
        ],
        "alternative": "Eine beschriftete Reaktionsgleichung mit Typbezeichnung genügt.",
        "be": 3,
        "afb": "I",
        "bezug": "1",
        "felder": [],
        "ziel": "Bindungsbildung beschreiben",
        "minuten": 5
      },
      {
        "id": "A14-T09-b",
        "titel": "Bindungsort",
        "frage": "Stelle beide Produkte vor der Markierung als Halbstrukturformeln dar und leite die Struktur der Probe aus dem Befund ab. Markiere in beiden Entwürfen die freie Aminogruppe des Lysinrests.",
        "hinweis": "Das markierte N war vor dem Spalten frei.",
        "loesung": "Verknüpfung am α-C-Atom des Lysins über dessen Aminogruppe ergibt H₂N–CH₂–C(=O)–NH–CH[(CH₂)₄–NH₂]–COOH. Bei Verknüpfung über die Seitenkette entsteht H₂N–CH₂–C(=O)–NH–(CH₂)₄–CH(NH₂)–COOH. Nur im zweiten Produkt ist die Aminogruppe am α-C-Atom des Lysins frei und damit markierbar. Der unbekannte Stoff trägt die Amidbindung in der Seitenkette. Am Glycinrest bleibt in beiden Varianten ebenfalls eine Aminogruppe frei. Entscheidend ist deshalb der Ort des Markers am isolierten Lysin.",
        "raster": [
          [
            2,
            "erste Verknüpfung und freie Seitenkette"
          ],
          [
            2,
            "zweite Verknüpfung und freie Aminogruppe am α-C-Atom"
          ],
          [
            1,
            "Zuordnung aus der Markierung"
          ]
        ],
        "alternative": "Umgekehrt geschriebene Formeln oder Gerüstformeln mit denselben Bindungsorten genügen. Die Auswertung getrennt von einem Zeichenfehler werten.",
        "be": 5,
        "afb": "II",
        "bezug": "1",
        "felder": [],
        "ziel": "Markierung auswerten",
        "minuten": 10
      },
      {
        "id": "A14-T09-c",
        "titel": "Reihenfolge",
        "frage": "Beurteile die Aussagekraft einer Massenbestimmung am unmarkierten Produkt und einer Markierung erst nach der Hydrolyse.",
        "hinweis": "Welche Information geht beim Spalten verloren?",
        "loesung": "Beide Produkte enthalten dieselben Bausteine abzüglich H₂O und haben gleiche molare Masse. Nach der Spaltung sind in beiden Fällen beide Aminogruppen des Lysins frei. Keiner der beiden Tests bestimmt den ursprünglichen Bindungsort.",
        "raster": [
          [
            1,
            "gleiche Masse durch gleiche Bilanz"
          ],
          [
            1,
            "beide Stellen nach Hydrolyse frei"
          ]
        ],
        "alternative": "Ein Vergleich über die Summenformel C₈H₁₇N₃O₃ und das identische Markierungsmuster zählt.",
        "be": 2,
        "afb": "III",
        "bezug": "1",
        "felder": [],
        "ziel": "Informationsverlust begründen",
        "minuten": 5
      }
    ],
    "ziel": "Lokalisiere eine Amidbindung mithilfe einer Markierung vor der Spaltung."
  },
  {
    "id": "T10",
    "gruppe": "Peptidchemie",
    "titel": "Wie lang sind die Ketten?",
    "frage": "Belegt eine Endgruppenanalyse ein einheitliches Peptid?",
    "situation": "Eine Charge enthält nur lineare, unverzweigte Peptide aus Glycin und Alanin mit freien Enden. Es gibt keine freien Aminosäuren.",
    "kapitel": "A08, A09",
    "zeit": 25,
    "material": [
      {
        "titel": "Zwei Messungen derselben Probenmenge",
        "text": "Vor der Hydrolyse erfasst die Analyse 0,300 mmol freie Aminogruppen. Nach vollständiger Hydrolyse sind es 1,80 mmol. Alle primären Aminogruppen werden gleich erfasst. Ein Teilansatz gleicher Größe wird nur bis zu 0,750 mmol freien Aminogruppen gespalten.",
        "quelle": "Eigene Modelldaten · Quantitative Modellanalyse ohne Verluste oder Nebenreaktionen.",
        "bild": "",
        "tabelle": null
      }
    ],
    "teile": [
      {
        "id": "A14-T10-a",
        "titel": "Endgruppen",
        "frage": "Gib die Zahl freier Aminogruppen und die Zahl der Peptidbindungen einer linearen Kette aus n dieser Reste an. Beschreibe die Wirkung eines Schnitts auf die erste Zahl.",
        "hinweis": "Zähle die Verbindungen zwischen Nachbarn.",
        "loesung": "Jede Kette hat genau eine freie Aminogruppe und n − 1 Peptidbindungen. Jede Hydrolyse einer Bindung erzeugt eine weitere freie Aminogruppe.",
        "raster": [
          [
            1,
            "eine freie Gruppe"
          ],
          [
            1,
            "n − 1"
          ],
          [
            1,
            "Zunahme um eins"
          ]
        ],
        "alternative": "Eine beschriftete Skizze mit allgemeiner Zählregel zählt.",
        "be": 3,
        "afb": "I",
        "bezug": "1",
        "felder": [],
        "ziel": "Enden und Bindungen zählen",
        "minuten": 5
      },
      {
        "id": "A14-T10-b",
        "titel": "Spaltgrad",
        "frage": "Berechne die mittlere Restzahl je Ausgangskette, die Stoffmenge verbrauchten Wassers bei vollständiger Hydrolyse und den Anteil geschnittener Bindungen im Teilansatz.",
        "hinweis": "Subtrahiere die vor dem Versuch vorhandenen Endgruppen in beiden Ansätzen.",
        "loesung": "0,300 mmol Ketten enthalten 1,80 mmol Reste. Der Zahlenmittelwert beträgt 1,80/0,300 = 6,00 Reste je Kette. Insgesamt liegen 1,80 − 0,300 = 1,50 mmol Bindungen vor. Je Bindung wird ein H₂O benötigt, also 1,50 mmol. Im Teilansatz sind 0,750 − 0,300 = 0,450 mmol Bindungen gespalten. Der Anteil beträgt 0,450/1,50 = 0,300 = 30,0 %.",
        "raster": [
          [
            1,
            "Ketten- und Restmenge"
          ],
          [
            1,
            "Mittelwert"
          ],
          [
            1,
            "gesamte Bindungen"
          ],
          [
            1,
            "Wasser mit Verhältnis"
          ],
          [
            1,
            "Teilschnitte"
          ],
          [
            1,
            "Anteil"
          ]
        ],
        "alternative": "Eine Bilanz über die Zahl der neu entstandenen Ketten zählt. Bei falschem Nenner den Proportionsschritt separat werten.",
        "be": 6,
        "afb": "II",
        "bezug": "1",
        "felder": [
          {
            "id": "wert",
            "titel": "Gespaltene Bindungen in % · eine Nachkommastelle",
            "soll": 30.0
          }
        ],
        "ziel": "Spaltung bilanzieren",
        "minuten": 13
      },
      {
        "id": "A14-T10-c",
        "titel": "Gegenprobe",
        "frage": "Entwickle eine Mischung zweier Kettenlängen ohne Hexapeptid, die beide Grenzwerte liefert. Beurteile, ob der Teilansatz die Mischung ausschließt. Belege deine Entscheidung mit einer möglichen Zahl von Schnitten je Kette.",
        "hinweis": "Wähle Längen symmetrisch zum Mittel und prüfe die Schnittzahl.",
        "loesung": "Je 0,150 mmol Vierer- und Achterketten ergeben 0,300 mmol Ketten und 0,150 · (4 + 8) mmol = 1,80 mmol Reste. Beispielsweise ein Schnitt je Vierer- und zwei je Achterkette liefern 0,450 mmol zusätzliche Enden. Auch der Zwischenwert passt, ein einheitliches Hexapeptid ist nicht belegt. Die Probe ergibt dann 0,300 + 0,450 = 0,750 mmol freie Aminogruppen, genau wie beobachtet.",
        "raster": [
          [
            1,
            "zwei zulässige Längen mit Mengen"
          ],
          [
            1,
            "beide Grenzwerte"
          ],
          [
            1,
            "mögliche Schnitte und Urteil"
          ]
        ],
        "alternative": "Jede andere passende Verteilung mit nachgewiesener Schnittbilanz ist gleichwertig.",
        "be": 3,
        "afb": "III",
        "bezug": "1",
        "felder": [],
        "ziel": "Einen Mittelwert hinterfragen",
        "minuten": 7
      }
    ],
    "ziel": "Schließe aus freien Kettenenden auf Kettenlängen und Spaltungsgrad."
  },
  {
    "id": "T11",
    "gruppe": "Peptidchemie",
    "titel": "Unsichtbare Endgruppen",
    "frage": "Welche Veränderungen lassen sich trotz gleicher Gesamtladung unterscheiden?",
    "situation": "Eine Werkstatt prüft Varianten von Gly–Glu–Ala durch Elektrophorese und zwei zusätzliche Gruppenproben.",
    "kapitel": "A09, A06",
    "zeit": 20,
    "material": [
      {
        "titel": "Modifikationskarten",
        "text": "Bei pH 7 tragen das freie N-Ende +1, das freie C-Ende und die Glu-Seitenkette je −1. Eine Acetylierung am N-Ende bildet ein neutrales Amid, eine Amidierung am C-Ende ersetzt –COO⁻ durch –CONH₂. N-Test und C-Test reagieren jeweils ausschließlich auf das entsprechende freie Kettenende. Betrachte jeweils eine reine Variante in ruhender Flüssigkeit. Nur die Wanderungsrichtung wird erfasst.",
        "quelle": "Eigene Modelldaten · Ganzzahlige Hauptformen, keine Strömung. Die Seitenkette bleibt unverändert.",
        "bild": "",
        "tabelle": [
          [
            "Variante",
            "Änderung"
          ],
          [
            "U",
            "keine"
          ],
          [
            "N",
            "nur N-Ende"
          ],
          [
            "C",
            "nur C-Ende"
          ],
          [
            "D",
            "beide Enden"
          ]
        ]
      }
    ],
    "teile": [
      {
        "id": "A14-T11-a",
        "titel": "Ausgangskette",
        "frage": "Gib die geladenen Gruppen von U mit ihren Ladungen an.",
        "hinweis": "Unterscheide die beiden Carboxylate.",
        "loesung": "Das N-Ende trägt –NH₃⁺, das C-Ende –COO⁻ und die Glu-Seitenkette ein weiteres –COO⁻.",
        "raster": [
          [
            1,
            "N-Ende +1"
          ],
          [
            1,
            "C-Ende −1"
          ],
          [
            1,
            "Glu −1"
          ]
        ],
        "alternative": "Eine korrekt geladene Strukturformel reicht.",
        "be": 3,
        "afb": "I",
        "bezug": "1",
        "felder": [],
        "ziel": "Geladene Gruppen lokalisieren",
        "minuten": 5
      },
      {
        "id": "A14-T11-b",
        "titel": "Varianten",
        "frage": "Ermittle die vier Gesamtladungszahlen und ordne jeder Variante die Wanderungsrichtung im elektrischen Feld zu.",
        "hinweis": "Streiche jeweils den Beitrag des veränderten Endes.",
        "loesung": "U ergibt +1 − 1 − 1 = −1. N ergibt 0 − 1 − 1 = −2. C ergibt +1 + 0 − 1 = 0. D ergibt 0 + 0 − 1 = −1. U, N und D wandern zur positiven Anode, C zeigt im Modell keine gerichtete Drift. Auch C trägt geladene Gruppen. Die Beiträge von N-Ende und Seitenkette heben sich dort auf.",
        "raster": [
          [
            1,
            "U −1"
          ],
          [
            1,
            "N −2"
          ],
          [
            1,
            "C 0"
          ],
          [
            1,
            "D −1"
          ],
          [
            1,
            "Richtungen einschließlich C"
          ]
        ],
        "alternative": "Eine Ladungstabelle zählt. Richtungen aus eigenen Vorzeichen folgerichtig werten.",
        "be": 5,
        "afb": "II",
        "bezug": "1",
        "felder": [
          {
            "id": "wert",
            "titel": "Ladungszahl von N",
            "soll": -2.0
          }
        ],
        "ziel": "Wanderungsrichtungen zuordnen",
        "minuten": 10
      },
      {
        "id": "A14-T11-c",
        "titel": "Blindprobe",
        "frage": "Entwickle ein Verfahren, um die bei der Wanderungsrichtung nicht unterscheidbaren anionischen Varianten ohne Geschwindigkeitsmessung zu identifizieren. Begründe, ob ein einziger Ja-Nein-Test ausreicht.",
        "hinweis": "Ordne jeder Karte zwei Testergebnisse zu.",
        "loesung": "An getrennten Anteilen N-Test und C-Test durchführen. In dieser Reihenfolge ergibt U positiv/positiv, N negativ/positiv und D negativ/negativ. Ein einzelner binärer Test liefert nur zwei Ausgänge für drei Möglichkeiten.",
        "raster": [
          [
            1,
            "eindeutiges Testmuster"
          ],
          [
            1,
            "zwei Ausgänge reichen nicht"
          ]
        ],
        "alternative": "Auch eine gestufte Strategie, bei der nur die mehrdeutige Gruppe weiter getestet wird, zählt.",
        "be": 2,
        "afb": "III",
        "bezug": "1",
        "felder": [],
        "ziel": "Unterscheidende Tests auswählen",
        "minuten": 5
      }
    ],
    "ziel": "Kombiniere Wanderungsrichtung und Gruppenproben zur Zuordnung veränderter Peptidenden."
  },
  {
    "id": "T12",
    "gruppe": "Peptidchemie",
    "titel": "Zwei fast ebene Formen",
    "frage": "Ist die Umwandlung eine Spiegelung am α-C-Atom?",
    "situation": "Ein Winkelprotokoll zu einem Modellfilm zeigt eine Peptidgruppe zwischen zwei unveränderten chiralen Resten. Die Reihenfolge der Bindungspartner bleibt gleich.",
    "kapitel": "A08, A10",
    "zeit": 20,
    "material": [
      {
        "titel": "Winkel entlang der Amidbindung",
        "text": "Der Winkel ω beschreibt die Verdrehung der beiden benachbarten α-C-Atome um die Bindung C(=O)–N. Bei 0° liegen sie auf derselben Seite (cis), bei ±180° gegenüber (trans). Eine Form gilt hier bis 10° Abstand von einer dieser Lagen als annähernd planar. Gezeigt sind ausgewählte Bilder eines erzwungenen Übergangs. Im Modell stabilisiert die Verteilung des Elektronenpaars die planare Peptidgruppe. Bei starker Verdrehung nimmt diese Stabilisierung ab.",
        "quelle": "Eigene Modelldaten · Geometrische Modellwinkel, keine gemessenen Energien oder Häufigkeiten.",
        "bild": "",
        "tabelle": [
          [
            "Bild",
            "ω in °"
          ],
          [
            "A",
            "−176"
          ],
          [
            "B",
            "−92"
          ],
          [
            "C",
            "−6"
          ]
        ]
      }
    ],
    "teile": [
      {
        "id": "A14-T12-a",
        "titel": "Bindungsmodell",
        "frage": "Beschreibe die Rolle des freien Elektronenpaars am Amid-N für die Bindung und die Drehbarkeit.",
        "hinweis": "Welche benachbarte Mehrfachbindung ist beteiligt?",
        "loesung": "Das freie Elektronenpaar ist über N, Carbonyl-C und O delokalisiert. Dadurch erhält die C–N-Bindung partiellen Doppelbindungscharakter und ist nur eingeschränkt drehbar.",
        "raster": [
          [
            1,
            "Delokalisierung mit Carbonylgruppe"
          ],
          [
            1,
            "partieller Doppelbindungscharakter"
          ],
          [
            1,
            "eingeschränkte Drehbarkeit"
          ]
        ],
        "alternative": "Korrekte mesomere Grenzformeln mit erläuterten Folgen sind gleichwertig.",
        "be": 3,
        "afb": "I",
        "bezug": "1",
        "felder": [],
        "ziel": "Eingeschränkte Drehbarkeit erklären",
        "minuten": 5
      },
      {
        "id": "A14-T12-b",
        "titel": "Filmsequenz",
        "frage": "Vergleiche zuerst die räumliche Lage in A, B und C. Bestimme dann für jedes Bild den Abstand zur nächsten planaren Lage. Wende die 10°-Grenze an und erkläre, weshalb Bild B energetisch ungünstig sein dürfte.",
        "hinweis": "Blicke entlang der C–N-Bindung. Der durchgezogene Strich zeigt zum vorderen α-C-Atom, der gestrichelte zum hinteren. In welchem Bild weisen beide fast in dieselbe Richtung, in welchem fast genau entgegengesetzt?",
        "loesung": "In A zeigen die Bindungen zu den beiden α-C-Atomen fast in entgegengesetzte Richtungen. Der Abstand von −176° zu −180° beträgt 4° (annähernd trans). In C weisen sie fast in dieselbe Richtung. Von −6° bis 0° fehlen 6° (annähernd cis). Beide Abstände liegen unter 10°.\n\nIn B stehen die Richtungen fast senkrecht aufeinander. Von −92° bis 0° sind es 92°, bis −180° nur 88°. Auch der kleinere Abstand überschreitet 10°. Bei so starker Verdrehung ist das Elektronenpaar weniger über die Peptidgruppe delokalisiert. Dadurch fällt ein Teil der Stabilisierung weg und die Energie steigt.",
        "raster": [
          [
            1,
            "A mit Abstand"
          ],
          [
            1,
            "C mit Abstand"
          ],
          [
            1,
            "B mit Mindestabstand"
          ],
          [
            1,
            "geringere Delokalisierung bei Verdrehung"
          ],
          [
            1,
            "energetische Konsequenz"
          ]
        ],
        "alternative": "Eine beschriftete Skizze mit den drei Abständen und begründeter Energieaussage ist gleichwertig. Die Winkel liefern keine absoluten Energien.",
        "be": 5,
        "afb": "II",
        "bezug": "1",
        "felder": [],
        "ziel": "Winkel am Modell prüfen",
        "minuten": 10,
        "bildhilfe": "film",
        "winkelhilfe": "Vergleiche für jeden Winkel den Abstand zu 0° mit dem Abstand zu −180° oder +180°. Der kleinere Abstand zählt. Bis einschließlich 10° gilt die Lage hier als annähernd planar."
      },
      {
        "id": "A14-T12-c",
        "titel": "Diagnose",
        "frage": "Beurteile den Schluss „Aus trans wurde cis, also aus L wurde D“. Gib ein geeignetes Prüfkriterium an.",
        "hinweis": "Vergleiche die Achse von ω mit dem Ort des Stereozentrums.",
        "loesung": "Die Verdrehung um die Amidbindung kehrt kein tetraedrisches Zentrum um. Für einen L/D-Wechsel müsste die räumliche Reihenfolge der vier Substituenten am betreffenden α-C-Atom invertiert sein. Sie bleibt im Film gleich.",
        "raster": [
          [
            1,
            "Verdrehung von Inversion getrennt"
          ],
          [
            1,
            "örtliches Kriterium für Inversion"
          ]
        ],
        "alternative": "Ein Vergleich standardisiert ausgerichteter Fischer-Projektionen desselben Restes zählt.",
        "be": 2,
        "afb": "III",
        "bezug": "1",
        "felder": [],
        "ziel": "Konfigurationswechsel prüfen",
        "minuten": 5
      }
    ],
    "ziel": "Unterscheide die Lage an der Peptidbindung von der Konfiguration eines Restes."
  },
  {
    "id": "T13",
    "gruppe": "Proteinstruktur und Funktion",
    "titel": "Welche Seite zeigt zum Wasser?",
    "frage": "Wo verträgt eine Helix einen weiteren polaren Rest?",
    "situation": "Eine kurze Helix liegt an einer Grenzfläche. Eine Seite weist in eine unpolare Tasche, die andere ins Wasser. Die Helixachse liegt in Blickrichtung.",
    "kapitel": "A10, A01",
    "zeit": 20,
    "material": [
      {
        "titel": "Blick entlang der Achse",
        "text": "Im Helixrad liegt Position 1 oben bei 0°. Pro Rest geht es im Uhrzeigersinn um 100° weiter. Die Tasche umfasst die Richtungen von 300° über 0° bis 80° einschließlich. Sequenz 1 bis 8 lautet Leu–Ser–Ser–Leu–Leu–Ser–Ser–Leu. Leu trägt –CH₂–CH(CH₃)₂, Ser trägt –CH₂OH.",
        "quelle": "Eigene Modelldaten · Idealisiertes Helixrad, keine atomaren Abstände. Alle Positionen und die Sektorgrenzen sind im Text angegeben.",
        "bild": "rad",
        "tabelle": null
      }
    ],
    "teile": [
      {
        "id": "A14-T13-a",
        "titel": "Reste und Rückgrat",
        "frage": "Ordne die beiden Seitenketten nach ihrer Polarität ein und nenne die Wechselwirkung im Rückgrat, die eine α-Helix stabilisiert.",
        "hinweis": "Trenne die OH-Gruppe der Seitenkette von der Peptidgruppe.",
        "loesung": "Leu trägt einen unpolaren Kohlenwasserstoffrest, Ser eine polare Hydroxygruppe. Im Rückgrat bilden Carbonyl-O und N–H verschiedener Peptidgruppen Wasserstoffbrücken-Wechselwirkungen.",
        "raster": [
          [
            1,
            "Leu unpolar"
          ],
          [
            1,
            "Ser polar"
          ],
          [
            1,
            "Wasserstoffbrücken-Wechselwirkungen im Rückgrat"
          ]
        ],
        "alternative": "Auch die Zuordnung mit Donor- und Akzeptorstellen ist zulässig.",
        "be": 3,
        "afb": "I",
        "bezug": "1",
        "felder": [],
        "ziel": "Rückgrat und Seitenketten unterscheiden",
        "minuten": 5
      },
      {
        "id": "A14-T13-b",
        "titel": "Kontaktfläche",
        "frage": "Ordne am Helixrad die Reste der Tasche oder der Wasserseite zu. Erkläre, warum die Sequenz zur Grenzfläche passt. Belege die Zuordnung mit den acht Winkeln.",
        "hinweis": "Betrachte das Helixrad aus M1. Die beiden Randlinien gehören noch zur Tasche. Vergleiche die Seitenketten in diesem Sektor mit denen auf der Wasserseite. Welche Gruppen können mit Wasser Wasserstoffbrücken-Wechselwirkungen eingehen?",
        "loesung": "Zur unpolaren Tasche weisen die Leu-Reste 1, 4, 5 und 8. Ihre unpolaren Seitenketten können dort enge Kontakte eingehen. Zur Wasserseite weisen die Ser-Reste 2, 3, 6 und 7. Ihre OH-Gruppen können mit Wasser Wasserstoffbrücken-Wechselwirkungen eingehen.\n\nDie ersten vier Richtungen sind 0°, 100°, 200° und 300°. Position 4 liegt genau auf der eingeschlossenen Grenze. Für Position 5 folgt 300° + 100° − 360° = 40°. Weiter geht es mit 140°, 240° und 340°. Auch 340° liegt im Sektor, der über 0° verläuft.",
        "raster": [
          [
            1,
            "Winkel 1–4"
          ],
          [
            1,
            "Winkel 5–8"
          ],
          [
            1,
            "Sektorzuordnung"
          ],
          [
            1,
            "unpolare Kontakte"
          ],
          [
            1,
            "Hydratation von Ser"
          ]
        ],
        "alternative": "Ein beschriftetes Rad mit nachvollziehbarer Schrittfolge genügt. Nach einem Winkelfehler Zuordnungen konsistent werten.",
        "be": 5,
        "afb": "II",
        "bezug": "1",
        "felder": [],
        "ziel": "Winkel auf die Umgebung beziehen",
        "minuten": 10,
        "winkelhilfe": "Beginne oben bei 0° und gehe je Rest 100° im Uhrzeigersinn weiter. Ziehe bei jeder vollen Runde 360° ab. Prüfe Richtungen nahe 0° von beiden Seiten."
      },
      {
        "id": "A14-T13-c",
        "titel": "Verlängerung",
        "frage": "Beurteile die Wahl von Ser an Position 9. Gib eine Grenze der Vorhersage an. Vergleiche dazu die Lage mit beiden Sektorgrenzen.",
        "hinweis": "Beachte auch den Rand des definierten Sektors.",
        "loesung": "800° − 720° = 80°. Position 9 liegt gerade noch in der Tasche. Nach dem Modell ist Leu günstiger als Ser. Schon eine kleine Änderung der Helixorientierung könnte die Position ins Wasser verschieben. Die Lage am Rand ist für die Vorhersage unsicherer als die von Rest 1 mitten im Sektor.",
        "raster": [
          [
            1,
            "Randlage und Modellurteil"
          ],
          [
            1,
            "konkrete Grenze"
          ]
        ],
        "alternative": "Eine begründete Ser-Wahl bei explizit geänderter Orientierung und richtiger Angabe der Modelllage ist möglich.",
        "be": 2,
        "afb": "III",
        "bezug": "1",
        "felder": [],
        "ziel": "Randlage abwägen",
        "minuten": 5
      }
    ],
    "ziel": "Beurteile, wie Seitenketten an einer Grenzfläche angeordnet sind."
  },
  {
    "id": "T14",
    "gruppe": "Proteinstruktur und Funktion",
    "titel": "Nur eine Bande",
    "frage": "Wie viele Ketten stecken in einem Protein von 100 kDa?",
    "situation": "Ein Protein wird unter drei Bedingungen getrennt. Das Labor kennt die Masse jedes Teilchentyps, aber nicht die Zahl gleich schwerer Teilchen pro Bande.",
    "kapitel": "A10, A11",
    "zeit": 20,
    "material": [
      {
        "titel": "Massen aus dem Gel",
        "text": "N erhält den vollständigen Verband. D löst nur nichtkovalente Kontakte zwischen Ketten. R löst diese Kontakte und öffnet zusätzlich alle Disulfidbrücken. Keine Peptidspaltung. Gleiche Massen fallen zusammen, alle vorhandenen Massen werden erfasst. Jede Probe enthält denselben reinen Ausgangsstoff. Die angegebenen Massen sind gerundet und im Modell additiv. Kleine Änderungen durch Wasserstoffaufnahme werden vernachlässigt.",
        "quelle": "Eigene Modelldaten · Additive, ideal aufgelöste Modellmassen in kDa. Kleine Massenänderungen bei Reduktion bleiben unberücksichtigt.",
        "bild": "",
        "tabelle": [
          [
            "Bedingung",
            "Banden in kDa"
          ],
          [
            "N",
            "100"
          ],
          [
            "D",
            "50"
          ],
          [
            "R",
            "20 und 30"
          ]
        ]
      }
    ],
    "teile": [
      {
        "id": "A14-T14-a",
        "titel": "Zusammenhalt",
        "frage": "Nenne die beiden verknüpften Gruppen vor Bildung einer Disulfidbrücke, die entstehende Bindung und die Strukturebene der Anordnung mehrerer Ketten.",
        "hinweis": "Unterscheide eine kovalente Brücke von der räumlichen Organisation.",
        "loesung": "Zwei Thiolgruppen von Cysteinresten bilden bei Oxidation eine kovalente S–S-Bindung. Die Anordnung der Ketten im Verband ist die Quartärstruktur.",
        "raster": [
          [
            1,
            "zwei Cystein-Thiolgruppen"
          ],
          [
            1,
            "kovalente S–S-Bindung"
          ],
          [
            1,
            "Quartärstruktur"
          ]
        ],
        "alternative": "Eine beschriftete Strukturzeichnung mit Strukturebene zählt.",
        "be": 3,
        "afb": "I",
        "bezug": "1",
        "felder": [],
        "ziel": "Schwefelkontakte einordnen",
        "minuten": 5
      },
      {
        "id": "A14-T14-b",
        "titel": "Unterbau",
        "frage": "Leite aus allen drei Spuren die Zahl und Masse der Ketten je Ausgangsteilchen sowie die Mindestzahl zwischenkettiger Disulfidbrücken ab.",
        "hinweis": "Zerlege zuerst die 100 und dann jede 50 mit den erlaubten Bausteinen.",
        "loesung": "100/50 = 2 gleich schwere Einheiten bleiben nach D übrig. Eine 50er-Einheit kann aus 20 und 30 nur als 20 + 30 entstehen. Somit gibt es zwei 20er- und zwei 30er-Ketten, insgesamt vier. Je Paar muss mindestens eine S–S-Brücke die Trennung unter D verhindern. Mindestens zwei solche Brücken sind erforderlich. Eine einzelne Bande bei 50 kDa steht hier für eine Massenklasse. Erst der Vergleich mit den 100 kDa des Ausgangsteilchens liefert die Anzahl.",
        "raster": [
          [
            1,
            "zwei 50er-Einheiten"
          ],
          [
            1,
            "eindeutige Zerlegung"
          ],
          [
            1,
            "vier Ketten mit Massen"
          ],
          [
            1,
            "je Paar verbunden"
          ],
          [
            1,
            "Minimum zwei"
          ]
        ],
        "alternative": "Eine korrekte beschriftete Skizze mit Massenbilanz genügt. Mindestzahl anhand eigener Paarzahl werten.",
        "be": 5,
        "afb": "II",
        "bezug": "1",
        "felder": [
          {
            "id": "wert",
            "titel": "Mindestzahl zwischenkettiger Brücken",
            "soll": 2.0
          }
        ],
        "ziel": "Banden in Ketten übersetzen",
        "minuten": 10
      },
      {
        "id": "A14-T14-c",
        "titel": "Strukturbehauptung",
        "frage": "Prüfe, ob die Daten genau zwei Disulfidbrücken beweisen. Gib ein alternatives Bindungsmuster mit identischen Banden an.",
        "hinweis": "Würde eine zusätzliche Brücke im selben Paar die Masse der Einheit ändern?",
        "loesung": "Ein Paar könnte bei genügend Cysteinresten durch zwei Brücken und das zweite durch eine verbunden sein. D ergäbe weiter zweimal 50, R weiter 20 und 30. Das Gel zeigt die verbundenen Einheiten, die genaue Brückenzahl bleibt offen.",
        "raster": [
          [
            1,
            "mögliche Zusatzbrücke"
          ],
          [
            1,
            "unveränderte Spuren mit Urteil"
          ]
        ],
        "alternative": "Auch eine zusätzliche intramolekulare Brücke erklärt dieselben Spuren.",
        "be": 2,
        "afb": "III",
        "bezug": "1",
        "felder": [],
        "ziel": "Grenzen der Bandenauswertung erkennen",
        "minuten": 5
      }
    ],
    "ziel": "Erschließe aus drei Trennungen, wie viele Ketten mindestens durch S–S-Brücken verbunden sind."
  },
  {
    "id": "T15",
    "gruppe": "Proteinstruktur und Funktion",
    "titel": "Der schnellere Start",
    "frage": "Welche Temperatur liefert in sechs Minuten mehr Produkt?",
    "situation": "Zwei gleich große Enzymproben werden bei verschiedenen Temperaturen eingesetzt. Substrat ist stets im Überschuss. Die Verfahrenswahl soll möglichst viel Produkt bei möglichst geringem Heizbedarf liefern.",
    "kapitel": "A11",
    "zeit": 25,
    "material": [
      {
        "titel": "Produktbildung pro Minute",
        "text": "Die Punkte geben die momentane Rate v in µmol/min an. Zwischen Punkten verläuft v linear. Die Fläche unter der Kurve gibt die Produktmenge an. Für ein Intervall gilt Δn = (v links + v rechts) · Δt / 2. Gleicher Startwert der Produktmenge null. Der wärmere Ansatz benötigt mehr Heizenergie.",
        "quelle": "Eigene Modelldaten · Eigene Zeitreihen bei 30 und 55 °C. Keine Messung der Faltung.",
        "bild": "rate",
        "tabelle": [
          [
            "t in min",
            "30 °C",
            "55 °C"
          ],
          [
            "0",
            "6",
            "12"
          ],
          [
            "2",
            "6",
            "6"
          ],
          [
            "4",
            "6",
            "2"
          ],
          [
            "6",
            "6",
            "0"
          ]
        ]
      }
    ],
    "teile": [
      {
        "id": "A14-T15-a",
        "titel": "Verlauf",
        "frage": "Beschreibe die beiden Zeitreihen mit Anfangs- und Endwerten sowie dem gemeinsamen Messpunkt.",
        "hinweis": "Lies Raten und keine Bestandsmengen ab.",
        "loesung": "Bei 30 °C bleibt die Rate bei 6 µmol/min. Bei 55 °C fällt sie von 12 auf 0 µmol/min. Nach 2 min liegen beide bei 6 µmol/min.",
        "raster": [
          [
            1,
            "konstante Rate"
          ],
          [
            1,
            "Abnahme mit Grenzen"
          ],
          [
            1,
            "gemeinsamer Punkt"
          ]
        ],
        "alternative": "Eine beschriftete Tabelle mit beschriebenem Trend ist gleichwertig.",
        "be": 3,
        "afb": "I",
        "bezug": "1",
        "felder": [],
        "ziel": "Verläufe vergleichen",
        "minuten": 5
      },
      {
        "id": "A14-T15-b",
        "titel": "Ertrag",
        "frage": "Berechne die Produktmengen nach zwei und sechs Minuten und begründe die Verfahrenswahl für sechs Minuten anhand beider Ziele.",
        "hinweis": "Vergleiche die Flächen stückweise, auch wenn am Ende eine Rate null ist.",
        "loesung": "Bei 30 °C entstehen in 2 min 6 · 2 = 12 µmol und in 6 min 36 µmol. Bei 55 °C ergeben die drei Flächen (12 + 6) · 2/2 = 18 µmol, (6 + 2) · 2/2 = 8 µmol und (2 + 0) · 2/2 = 2 µmol. Damit liegen nach 2 min 18 µmol und nach 6 min 28 µmol vor. Der frühe Vorsprung geht verloren. Bei 30 °C erhält man nach 6 min 8 µmol mehr und benötigt weniger Heizenergie.",
        "raster": [
          [
            1,
            "beide Mengen bei 30 °C"
          ],
          [
            1,
            "erstes Intervall bei 55 °C"
          ],
          [
            1,
            "weitere Intervalle"
          ],
          [
            1,
            "Gesamtmenge mit Einheit"
          ],
          [
            1,
            "Ertragsvergleich"
          ],
          [
            1,
            "Heizbedarf und Wahl"
          ]
        ],
        "alternative": "Rechtecke und Dreiecke oder Integration sind gleichwertig. Eine Entscheidung mit eigenem Ertrag und expliziter Gewichtung beider Ziele anerkennen.",
        "be": 6,
        "afb": "II",
        "bezug": "1",
        "felder": [
          {
            "id": "wert",
            "titel": "Menge bei 55 °C nach 6 min in µmol",
            "soll": 28.0
          }
        ],
        "ziel": "Aus Raten Produktmengen ermitteln",
        "minuten": 13
      },
      {
        "id": "A14-T15-c",
        "titel": "Abkühlversuch",
        "frage": "Entwickle eine Kontrolle zur Prüfung auf bleibenden Aktivitätsverlust und beurteile, ob sich damit die Spaltung von Peptidbindungen beweisen lässt. Benenne eine geeignete Blindprobe.",
        "hinweis": "Gleiche vor der Nachmessung Temperatur und Substratangebot an.",
        "loesung": "Beide Proben nach 6 min auf 30 °C bringen, nach gleicher Erholungszeit mit gleicher Enzym-Ausgangsmenge in frischem Substrat bei gleichem pH erneut messen. Eine weiter niedrigere Anfangsrate der vorgewärmten Probe spricht für einen über die Wartezeit anhaltenden Verlust. Auch Fehlfaltung oder Aggregation wäre möglich. Für Kettenspaltung wären etwa kleinere Fragmente nachzuweisen. Ein gleich behandelter Ansatz ohne Enzym zeigt, ob sich auch ohne Enzym ein messbares Signal entwickelt.",
        "raster": [
          [
            1,
            "vergleichbarer Nachtest mit Blindprobe"
          ],
          [
            1,
            "Befund und zeitliche Grenze"
          ],
          [
            1,
            "Alternativursache oder direkter Spaltnachweis"
          ]
        ],
        "alternative": "Eine zeitlich gestaffelte Erholungskurve mit unbeheizter Vergleichsprobe und benannter Aussagegrenze zählt.",
        "be": 3,
        "afb": "III",
        "bezug": "1",
        "felder": [],
        "ziel": "Dauerhafte Wirkung prüfen",
        "minuten": 7
      }
    ],
    "ziel": "Entscheide anhand der Produktmenge, welche Temperatur für eine bestimmte Laufzeit sinnvoll ist."
  },
  {
    "id": "T16",
    "gruppe": "Komplexe und Nachweise",
    "titel": "Das Maximum der Mischungsreihe",
    "frage": "Wie viele Liganden kommen auf ein Metallion?",
    "situation": "Ein Modellversuch soll helfen, eine Deutung der Biuret-Färbung kritisch zu lesen. Verwendet wird ein separater neutraler Modellligand L mit zwei möglichen N-Donorstellen.",
    "kapitel": "A12",
    "zeit": 20,
    "material": [
      {
        "titel": "Mischungsreihe mit Cu²⁺",
        "text": "Die Summe der eingesetzten Stoffmengen beträgt stets 6,0 µmol, das Endvolumen 10,0 mL. Bei gleichem pH und 20 °C entstehe quantitativ nur eine signalgebende Komplexart. Das korrigierte Signal ist proportional zur Menge dieser Art. Der übrige Partner bleibt frei. Wasser kann weitere Plätze besetzen. Nutze als Arbeitshypothese eine Einheit mit einem Cu²⁺ und gleichartigen Liganden. Am Maximum seien beide Partner gerade verbraucht. Vergleiche für die anderen Ansätze, wie viele Einheiten mit jedem Partner möglich wären. Leerwerte der Einzelpartner sind abgezogen.",
        "quelle": "Eigene Modelldaten · Idealisierte Reihe, keine Formel eines Biuret-Komplexes. Signal in relativen Einheiten.",
        "bild": "",
        "tabelle": [
          [
            "Cu²⁺ in µmol",
            "L in µmol",
            "Signal"
          ],
          [
            "0",
            "6",
            "0"
          ],
          [
            "1",
            "5",
            "3"
          ],
          [
            "2",
            "4",
            "6"
          ],
          [
            "3",
            "3",
            "4,5"
          ],
          [
            "4",
            "2",
            "3"
          ],
          [
            "5",
            "1",
            "1,5"
          ],
          [
            "6",
            "0",
            "0"
          ]
        ]
      }
    ],
    "teile": [
      {
        "id": "A14-T16-a",
        "titel": "Elektronenpaar",
        "frage": "Benenne bei einem N-Kontakt Donor und Akzeptor und beschreibe die koordinative Bindung.",
        "hinweis": "Wo befindet sich das freie Elektronenpaar vor der Bindung?",
        "loesung": "Ein N-Atom von L stellt das freie Elektronenpaar bereit. Cu²⁺ ist der Akzeptor. Das Paar wird in der Bindung gemeinsam genutzt, beide Elektronen stammen formal vom Liganden.",
        "raster": [
          [
            1,
            "N als Donor"
          ],
          [
            1,
            "Cu²⁺ als Akzeptor"
          ],
          [
            1,
            "gemeinsames Paar aus einer Quelle"
          ]
        ],
        "alternative": "Ein beschrifteter Pfeil vom freien Paar zum Metall mit Erklärung genügt.",
        "be": 3,
        "afb": "I",
        "bezug": "1",
        "felder": [],
        "ziel": "Elektronenpaar zuordnen",
        "minuten": 5
      },
      {
        "id": "A14-T16-b",
        "titel": "Mengenmodell",
        "frage": "Leite das einfachste Verhältnis Cu zu L aus dem Maximum ab. Prüfe die Vorhersage des Signals für 1 und 3 µmol Cu²⁺ mit dem jeweils begrenzenden Partner.",
        "hinweis": "Bei 1 µmol Cu²⁺ und 5 µmol L bleibt im Verhältnis 1 zu 2 Ligand übrig. Nutze das Signal am Maximum als Maßstab und prüfe dann die zweite Mischung.",
        "loesung": "Am Maximum stehen 2 µmol Cu²⁺ und 4 µmol L bereit, also 1 zu 2. Im einfachsten Modell entstehen 2 µmol Einheiten, je µmol also 6/2 = 3 Signaleinheiten. Bei 1 µmol Cu²⁺ und 5 µmol L begrenzt das Metall auf 1 µmol, Signal 3. Bei je 3 µmol begrenzt L auf 3/2 = 1,5 µmol, Signal 4,5. Beide Werte stimmen. Die Messreihe prüft dieses Mengenmodell. Am Rand fehlt jeweils ein Partner, passend zum Signal null. Die Rechnung zählt keine Bindungen.",
        "raster": [
          [
            1,
            "Maximum und Verhältnis"
          ],
          [
            1,
            "Kalibrierung"
          ],
          [
            1,
            "Metallgrenze mit Signal"
          ],
          [
            1,
            "Ligandengrenze mit Menge"
          ],
          [
            1,
            "Signal und Vergleich"
          ]
        ],
        "alternative": "Ein proportional skaliertes Modell mit derselben Verhältnisformel oder die beiden Geraden der Grenzreagenzien zählen.",
        "be": 5,
        "afb": "II",
        "bezug": "1",
        "felder": [
          {
            "id": "wert",
            "titel": "Signal bei je 3 µmol · eine Nachkommastelle",
            "soll": 4.5
          }
        ],
        "ziel": "Begrenzenden Partner bestimmen",
        "minuten": 10
      },
      {
        "id": "A14-T16-c",
        "titel": "Übertragung",
        "frage": "Beurteile die Behauptung, das Maximum beweise vier N-Kontakte und diese Anordnung gelte auch für jede positive Biuret-Probe.",
        "hinweis": "Ligandenanzahl und Zahl genutzter Donorstellen sind verschiedene Größen.",
        "loesung": "Zwei L könnten je nur eine N-Stelle nutzen und Wasser könnte ergänzen. Auch zwei zweizähnige Liganden passen zur Mengenbilanz. Eine Aussage über die Zahl der N-Kontakte folgt nicht. Andere Peptidliganden, Protonierungszustände und Konkurrenz um Cu²⁺ verbieten eine universelle Übertragung.",
        "raster": [
          [
            1,
            "zwei mögliche Kontaktmuster"
          ],
          [
            1,
            "Grenze für Biuret begründet"
          ]
        ],
        "alternative": "Auch ein Modell mit drei N-Kontakten und einem Wassermolekül als Gegenbeispiel zur Viererbehauptung zählt.",
        "be": 2,
        "afb": "III",
        "bezug": "1",
        "felder": [],
        "ziel": "Kontakte von Liganden unterscheiden",
        "minuten": 5
      }
    ],
    "ziel": "Prüfe, welche Aussage über Liganden und Donorstellen aus einer Messreihe folgt."
  },
  {
    "id": "T17",
    "gruppe": "Komplexe und Nachweise",
    "titel": "Zu dunkel für die Skala",
    "frage": "Wie viel verrät ein Ninhydrin-Signal über eine unbekannte Probe?",
    "situation": "Ein Labor will eine klare unbekannte Lösung mit einem Glycinstandard vergleichen. Die Probe könnte auch Lysin mit zwei freien primären Aminogruppen enthalten.",
    "kapitel": "A13, A01",
    "zeit": 25,
    "material": [
      {
        "titel": "Kalibrierung und Verdünnung",
        "text": "Gleiche Reaktionszeit, Temperatur und Reagenzmenge. Das blindwertkorrigierte Signal bei 570 nm ist bis einschließlich 0,60 mmol/L Glycin linear, darüber gilt keine quantitative Kalibrierung. Die Anzeige endet bei 0,80. U/4 und U/8 bezeichnen Verdünnungen auf das Vier- bzw. Achtfache des Ausgangsvolumens. Im Modell liefern alle freien primären Aminogruppen denselben additiven Beitrag. Gemessen wird nach Erwärmen mit Ninhydrin. Ein Reagenzienblindwert und die Glycinstandards werden im selben Durchgang geprüft. Konzentrationen der Standards und Verdünnungsfaktoren gelten als exakt.",
        "quelle": "Eigene Modelldaten · Fiktive Signale und idealisierte Gleichantwort. Messprinzip nach Molecules 29 (2024), 3262, Einleitung und Tabelle 1.",
        "bild": "",
        "tabelle": [
          [
            "Lösung",
            "Signal"
          ],
          [
            "Glycin 0,00",
            "0,00"
          ],
          [
            "Glycin 0,30",
            "0,30"
          ],
          [
            "Glycin 0,60",
            "0,60"
          ],
          [
            "U",
            "0,80 am Anschlag"
          ],
          [
            "U÷4",
            "0,45"
          ],
          [
            "U÷8",
            "0,22"
          ]
        ]
      }
    ],
    "teile": [
      {
        "id": "A14-T17-a",
        "titel": "Protokoll",
        "frage": "Beschreibe die Anzeigen der drei Proben ohne Stoffzuordnung und nenne die vom Test erfasste Gruppe im Modell.",
        "hinweis": "Trenne die Anzeige am Anschlag von den beiden kleineren Werten.",
        "loesung": "U erreicht die Anzeigegrenze 0,80. Die Verdünnungen liefern 0,45 und 0,22. Das Modell erfasst freie primäre Aminogruppen.",
        "raster": [
          [
            1,
            "Anschlag"
          ],
          [
            1,
            "beide Verdünnungswerte"
          ],
          [
            1,
            "freie primäre Aminogruppen"
          ]
        ],
        "alternative": "Eine Wertetabelle mit markiertem Anschlag und Gruppenformel R–NH₂ zählt.",
        "be": 3,
        "afb": "I",
        "bezug": "1",
        "felder": [],
        "ziel": "Messbereich erkennen",
        "minuten": 5
      },
      {
        "id": "A14-T17-b",
        "titel": "Ergebnisbereich",
        "frage": "Berechne aus beiden Verdünnungen die Konzentrationen an Glycin-Äquivalenten in U. Prüfe, ob die Ergebnisse bei einem möglichen Signalfehler von jeweils ±0,01 vereinbar sind. Begründe den Ausschluss der Direktmessung. Gib die gemeinsame Spanne an.",
        "hinweis": "Prüfe erst den linearen Bereich. Multipliziere Messwert und Fehlergrenzen mit demselben Verdünnungsfaktor. Die beiden Intervalle müssen sich für eine gemeinsame Konzentration überschneiden.",
        "loesung": "0,60 mmol/L je 0,60 Signal entspricht 1,00 mmol/L je Signaleinheit. U÷4 ergibt 4 · 0,45 = 1,80 mmol/L, Bereich 1,76 bis 1,84. U÷8 ergibt 8 · 0,22 = 1,76 mmol/L, Bereich 1,68 bis 1,84. Die Bereiche überlappen von 1,76 bis 1,84 mmol/L. Die Direktmessung liegt außerhalb der Kalibrierung und am Anschlag. Aus ihr lässt sich kein genauer Wert ableiten. Die Verdünnung bringt die Signale in den geprüften Bereich. Durch das Zurückrechnen ist die Unsicherheit beim Faktor acht doppelt so groß wie beim Faktor vier.",
        "raster": [
          [
            1,
            "Kalibrierfaktor"
          ],
          [
            1,
            "Vierfachwert"
          ],
          [
            1,
            "Achtfachwert"
          ],
          [
            1,
            "beide Fehlerbereiche"
          ],
          [
            1,
            "Überlappung und Urteil"
          ],
          [
            1,
            "Grenze der Direktmessung"
          ]
        ],
        "alternative": "Eine gemeinsame Rückrechnung auf mögliche Signale mit nachgewiesener Überschneidung zählt. Fehler in der Verdünnungsrichtung nur einmal werten.",
        "be": 6,
        "afb": "II",
        "bezug": "1",
        "felder": [
          {
            "id": "wert",
            "titel": "Glycin-Äquivalente aus U÷4 in mmol/L · zwei Nachkommastellen",
            "soll": 1.8
          }
        ],
        "ziel": "Messfehler zurückrechnen",
        "minuten": 13
      },
      {
        "id": "A14-T17-c",
        "titel": "Deklaration",
        "frage": "Prüfe mit zwei verschiedenen reinen Lösungen, ob 1,80 mmol/L Glycin-Äquivalente eine eindeutige Stoffkonzentration belegen. Beurteile die Übertragbarkeit des Modells auf reale Messungen.",
        "hinweis": "Zähle die freien primären Aminogruppen pro Molekül.",
        "loesung": "1,80 mmol/L Glycin mit einer Gruppe und 0,90 mmol/L Lysin mit zwei Gruppen liefern im Modell je 1,80 mmol/L Gruppen. Weder Identität noch Molekülkonzentration sind eindeutig. Reale Farbausbeuten können stoff- und bedingungsabhängig sein. Für eine Stoffbestimmung braucht man Trennung und passende Einzelkalibrierungen.",
        "raster": [
          [
            1,
            "passende Reinstoffpaare mit Konzentrationen"
          ],
          [
            1,
            "Mehrdeutigkeit aus Gruppenzahl"
          ],
          [
            1,
            "Grenze oder Prüfung der Gleichantwort"
          ]
        ],
        "alternative": "Andere korrekt beschriebene primäre Amine mit verschiedener Gruppenzahl und passender Rechnung sind möglich.",
        "be": 3,
        "afb": "III",
        "bezug": "1",
        "felder": [],
        "ziel": "Stoffzuordnung hinterfragen",
        "minuten": 7
      }
    ],
    "ziel": "Prüfe mit Verdünnungen, welche Mengenangabe der Farbtest zulässt."
  },
  {
    "id": "T18",
    "gruppe": "Komplexe und Nachweise",
    "titel": "Auf welcher Seite bleibt die Farbe?",
    "frage": "Kann eine Probe trotz positiver Nachweise als frei von kleinen Aminen gelten?",
    "situation": "Eine Membran hält im Modell größere Peptide vollständig zurück. Kleine Amine passieren sie bei wiederholtem Waschen vollständig. Getestet wird an getrennten Anteilen erst nach der Trennung. Eine Charge darf nur freigegeben werden, wenn im Durchlauf kein Ninhydrin-Signal oberhalb der Sichtgrenze auftritt.",
    "kapitel": "A13, A12",
    "zeit": 20,
    "material": [
      {
        "titel": "Zwei Farbproben",
        "text": "Gleiche Testbedingungen und Endvolumina. Bei Ninhydrin gilt Blauviolett als positives Signal für zugängliche primäre Aminogruppen, bei Biuret Violett für geeignete Cu²⁺-Koordination im Alkalischen. Glycin ist die kleine Referenz, ein zurückgehaltenes Peptid mit freiem N-Ende die große. Die Referenzen wurden hier direkt getestet. Prüfe für die Kontrolle, ob die angenommene Trennung auch praktisch gelingt. Eine sichtbare Farbe kann erst ab einer Mindestmenge erwartet werden. Ninhydrin wird nach Erwärmen abgelesen.",
        "quelle": "Eigene Modelldaten · Eigene Farbprotokolle. Trennverhalten der Referenzen im realen Aufbau noch ungeprüft.",
        "bild": "",
        "tabelle": [
          [
            "Anteil",
            "Ninhydrin",
            "Biuret"
          ],
          [
            "Wasser",
            "farblos",
            "blau"
          ],
          [
            "Glycin",
            "blauviolett",
            "blau"
          ],
          [
            "Peptid",
            "blauviolett",
            "violett"
          ],
          [
            "Rückstand",
            "blauviolett",
            "violett"
          ],
          [
            "Durchlauf",
            "blauviolett",
            "blau"
          ]
        ]
      }
    ],
    "teile": [
      {
        "id": "A14-T18-a",
        "titel": "Beobachtung",
        "frage": "Beschreibe die Befunde von Rückstand und Durchlauf und vergleiche sie mit Wasser. Bleibe auf der Beobachtungsebene.",
        "hinweis": "Vergleiche je Spalte dieselben Farbwörter.",
        "loesung": "Beide Anteile werden mit Ninhydrin blauviolett, Wasser bleibt farblos. Mit Biuret wird der Rückstand violett. Der Durchlauf bleibt wie die Wasserprobe blau.",
        "raster": [
          [
            1,
            "Ninhydrinvergleich"
          ],
          [
            1,
            "Rückstand mit Biuret"
          ],
          [
            1,
            "Durchlauf und Wasser mit Biuret"
          ]
        ],
        "alternative": "Eine knapp kommentierte Gegenüberstellung der Farben zählt.",
        "be": 3,
        "afb": "I",
        "bezug": "1",
        "felder": [],
        "ziel": "Farben vergleichen",
        "minuten": 5
      },
      {
        "id": "A14-T18-b",
        "titel": "Schluss aus der Trennung",
        "frage": "Erkläre die vier Probensignale mithilfe der Referenzen und beurteile die Freigabe. Grenze die Identifizierung des kleinen Stoffes ein.",
        "hinweis": "Welche Gruppe kann auch am Ende einer langen Kette vorliegen?",
        "loesung": "Im Rückstand können freie N-Enden das Ninhydrin-Signal erzeugen. Geeignete Donorstellen der Peptidketten können Cu²⁺ koordinieren und die violette Farbe hervorrufen. Im Durchlauf spricht Blauviolett für kleine Moleküle mit primärer Aminogruppe. Blau bedeutet hier keinen sichtbaren positiven Biuret-Befund. Wie bei Glycin passt dieses Muster auch zu anderen kleinen primären Aminen. Das Ninhydrin-Signal im Durchlauf verletzt die Freigabebedingung.",
        "raster": [
          [
            1,
            "freie Gruppen im Rückstand"
          ],
          [
            1,
            "Koordination im Rückstand"
          ],
          [
            1,
            "beide Signale im Durchlauf"
          ],
          [
            1,
            "keine eindeutige Glycinbestimmung"
          ],
          [
            1,
            "Freigabe verweigert mit Grund"
          ]
        ],
        "alternative": "Auch zugängliche Lysinseitenketten erklären die Ninhydrin-Reaktion im Rückstand. Die Entscheidung direkt am Sichtkriterium werten.",
        "be": 5,
        "afb": "II",
        "bezug": "1",
        "felder": [],
        "ziel": "Freigaberegel anwenden",
        "minuten": 10
      },
      {
        "id": "A14-T18-c",
        "titel": "Kontrollplan",
        "frage": "Entwickle eine Kontrolle, die sowohl unvollständiges Auswaschen als auch Durchtritt großer Peptide erkennen lässt. Gib die jeweiligen Warnsignale an. Grenze ein, was ausbleibende Warnsignale belegen.",
        "hinweis": "Welche Referenz muss wirklich durch den Trennaufbau laufen?",
        "loesung": "Glycin und Referenzpeptid getrennt unter denselben Bedingungen durch zwei gleichartige Membranen führen. Ninhydrin-Farbe im gewaschenen Glycin-Rückstand warnt vor unvollständigem Austrag. Violette Biuret-Farbe im Peptid-Durchlauf zeigt einen Durchtritt oberhalb der Sichtgrenze. Die direkten Referenzen allein prüfen nur die Farbreaktion. Lasse auch Wasser den Aufbau durchlaufen. Prüfe an separaten Anteilen mit kleinen Referenzzusätzen, ob die Farben nahe der Sichtgrenze noch erkennbar sind. Ohne Warnsignal bleibt ein Fehler unter dieser Grenze möglich.",
        "raster": [
          [
            1,
            "Glycin durch Aufbau mit Warnsignal"
          ],
          [
            1,
            "Peptid durch Aufbau mit Warnsignal und Sichtgrenze"
          ]
        ],
        "alternative": "Eine Versuchsanordnung mit getrennt identifizierbaren Markern und entsprechenden Positivkontrollen ist ebenfalls möglich.",
        "be": 2,
        "afb": "III",
        "bezug": "1",
        "felder": [],
        "ziel": "Trennleistung kontrollieren",
        "minuten": 5
      }
    ],
    "ziel": "Prüfe mit zwei Farbreaktionen, ob eine Trennung das vorgegebene Ziel erreicht."
  }
];
