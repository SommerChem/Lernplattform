'use strict';

// Eigene Trainingsfälle. Die Kennungen gehören zu den gespeicherten Entwürfen.
const abiturKomplexe = [
  {
    "id": "K01",
    "titel": "Die Alanin-Charge",
    "frage": "Reicht der Drehwinkel für die Freigabe?",
    "kapitel": "A01–A05",
    "situation": "Ein Betrieb kauft Alanin für einen stereoselektiven Prozess ein. Mindestens 90,0 % des Alanins müssen die L-Konfiguration besitzen. Das Labor legt ein Polarimeterprotokoll vor. Im Pulver könnte zusätzlich Glycin stecken.",
    "material": [
      {
        "titel": "Zwei Referenzen",
        "text": "X und Y sind Fischer-Projektionen von Alanin in der ungeladenen Schreibweise. Zum Vergleich liegt Glycin als H₂N–CH₂–COOH vor. Im Polarimeter wird stark sauer gemessen. Für die überwiegende Form sind dann die Aminogruppe protoniert und die Carboxygruppe undissoziiert.",
        "tabelle": null,
        "bild": "fischer",
        "quelle": "Eigene Modellangaben"
      },
      {
        "titel": "Messbuch",
        "text": "Alle Lösungen im selben sauren, achiralen Medium, 20 °C, 589 nm, Schichtlänge l = 2,00 dm. X und Y enthalten jeweils 50,0 g/L des reinen Isomers. Der Blindwert ist ein konstanter additiver Geräteversatz. Korrigierter Winkel α = Anzeige − Blindwert. Im linearen Modell addieren sich die Beiträge k · l · β der einzelnen Isomere. β ist die jeweilige Massenkonzentration in g/L. Glycin liefert keinen Drehbeitrag.",
        "tabelle": [
          [
            "Ansatz",
            "Anzeige in °"
          ],
          [
            "Medium allein",
            "+0,04"
          ],
          [
            "X",
            "+1,44"
          ],
          [
            "Y",
            "−1,36"
          ],
          [
            "Lieferprobe P",
            "+1,16"
          ],
          [
            "Mischung R",
            "+0,04"
          ]
        ],
        "bild": null,
        "quelle": "Eigene Kalibrierung, keine Tabellenwerte. Größen nach IUPAC Gold Book O04313."
      },
      {
        "titel": "Einwaage und Kontrollanalyse",
        "text": "Für P wurden 5,00 g Pulver auf 100,0 mL aufgefüllt. Außer den beiden Alaninformen ist nur Glycin möglich. Eine zweite, alaninspezifische Methode erfasst beide Isomere zusammen. Ihr Ergebnis begrenzt β(Alanin) in P auf 46,0 bis 50,0 g/L. Für die Freigabe ist außerdem ein Fehler bis ±0,03° im bereits korrigierten Winkel von P einzurechnen. Referenzen und l gelten als exakt. Alle Kombinationen innerhalb der Grenzen sind zunächst zu prüfen. Für R ist die Zusammensetzung unbekannt. Die Gesamtmenge Alanin verteilt sich auf zwei Formen. Prüfe, wie ihre Summe und ihre Differenz mit dem Messwert zusammenhängen. Die Zuordnung gilt für den Alaninanteil allein. Zwischenwerte liegen auf einer Geraden.",
        "tabelle": [
          [
            "L-Anteil am Alanin",
            "Differenz (L − D) in % des Alanins"
          ],
          [
            "50 %",
            "0 %"
          ],
          [
            "75 %",
            "50 %"
          ],
          [
            "100 %",
            "100 %"
          ]
        ],
        "bild": null,
        "quelle": "Eigene Modellangaben"
      }
    ],
    "teile": [
      {
        "titel": "Die Vergleichsstoffe",
        "bezug": "1",
        "frage": "Beschreibe für X aus M1 die vier Gruppen am zentralen Kohlenstoffatom und die räumliche Konvention der Projektion. Gib die Konfigurationen von X und Y an.",
        "hinweis": "Richte die Carboxygruppe nach oben aus. Welche beiden Bindungen weisen zu dir?",
        "loesung": "X trägt –COOH oben, –CH₃ unten, –NH₂ links und H rechts. Die waagerechten Bindungen weisen zum Betrachter, die senkrechten nach hinten. In dieser Ausrichtung ist X mit der Aminogruppe links L-Alanin und Y mit der Aminogruppe rechts D-Alanin.",
        "raster": [
          [
            2,
            "Vier Gruppen mit Positionen, je zwei 1 BE"
          ],
          [
            1,
            "Horizontale nach vorn"
          ],
          [
            1,
            "Vertikale nach hinten"
          ],
          [
            1,
            "X als L"
          ],
          [
            1,
            "Y als D"
          ]
        ],
        "alternative": "Auch eine korrekt beschriftete Keilstrichdarstellung mit expliziter D/L-Zuordnung gilt.",
        "felder": [],
        "id": "A14-K01-a",
        "afb": "I",
        "be": 6,
        "ziel": "Fischer-Kreuz räumlich lesen",
        "minuten": 12
      },
      {
        "titel": "Chiralität im Messmedium",
        "bezug": "1",
        "frage": "Gib für Alanin und Glycin die vorherrschenden Strukturformeln mit Ladungen im Medium aus M1 an. Beschreibe an beiden Formeln das Merkmal, das für Chiralität hier entscheidend ist.",
        "hinweis": "Prüfe, wie oft derselbe Substituent am tetraedrischen C vorkommt.",
        "loesung": "H₃N⁺–CH(CH₃)–COOH und H₃N⁺–CH₂–COOH tragen jeweils die Ladungszahl +1. Beim Alanin bleiben vier verschiedene Substituenten am tetraedrischen C erhalten. Seine Spiegelbilder sind nicht deckungsgleich. Glycin hat dort zwei H-Atome und ist achiral.",
        "raster": [
          [
            2,
            "Alanin mit korrekter Protonierung und Ladung"
          ],
          [
            2,
            "Glycin mit korrekter Protonierung und Ladung"
          ],
          [
            1,
            "Vier verschiedene Gruppen und Chiralität"
          ],
          [
            1,
            "Zwei H und Achiralität"
          ]
        ],
        "alternative": "Eine andere Orientierung des Kohlenstoffgerüsts ist gleichwertig.",
        "felder": [],
        "id": "A14-K01-b",
        "afb": "I",
        "be": 6,
        "ziel": "Chiralität trotz Protonierung prüfen",
        "minuten": 12
      },
      {
        "titel": "Kalibrierung",
        "bezug": "12",
        "frage": "Ermittle die beiden vorzeichenbehafteten Faktoren k aus M1 und M2 mit Einheit. Erkläre, was der Vergleich über die Beziehung zwischen Konfiguration und Drehvorzeichen aussagt.",
        "hinweis": "Bereinige jede Anzeige einzeln. Der gemeinsame Nenner ist l · β.",
        "loesung": "Die Winkel sind +1,44° − 0,04° = +1,40° und −1,36° − 0,04° = −1,40°. Division durch 2,00 dm · 50,0 g/L liefert k(X) = +0,0140 und k(Y) = −0,0140 in °·L/(dm·g). Die beiden Enantiomere drehen unter gleichen achiralen Bedingungen entgegengesetzt gleich stark. Dass gerade X positiv dreht, folgt aus dieser Kalibrierung. L oder D legt das Vorzeichen nicht allgemein fest.",
        "raster": [
          [
            2,
            "Beide korrigierten Winkel"
          ],
          [
            1,
            "Quotient"
          ],
          [
            1,
            "Beide Faktoren mit Einheit"
          ],
          [
            1,
            "Gegenläufigkeit bei gleichen Bedingungen"
          ],
          [
            1,
            "Grenze der D/L-Aussage"
          ]
        ],
        "alternative": "Ein Ansatz mit g/mL und ±14,0 °·mL/(dm·g) ist äquivalent. Vertauschte Namen aus a nur dort werten.",
        "felder": [],
        "id": "A14-K01-c",
        "afb": "II",
        "be": 6,
        "ziel": "Drehung kalibrieren",
        "minuten": 14
      },
      {
        "titel": "Zusammensetzung von P",
        "bezug": "23",
        "frage": "Berechne aus M2 und M3 zunächst ohne Fehlergrenzen für eine glycinfreie Probe die Massenkonzentrationen beider Alaninformen und den L-Anteil am Alanin. Prüfe das Freigabekriterium für diesen Fall. Prüfe deine Werte durch Einsetzen.",
        "hinweis": "Stelle eine Gleichung für die Summe und eine für die Differenz der Konzentrationen auf.",
        "loesung": "Die Summe ist 5,00 g / 0,1000 L = 50,0 g/L. Der Winkel +1,12° entspricht 1,12/1,40 = 0,800 der X-Referenz. Wegen der entgegengesetzten Beiträge gilt β(L) − β(D) = 0,800 · 50,0 g/L = 40,0 g/L. Addition beider Gleichungen ergibt 2 β(L) = 90,0 g/L. Also liegen 45,0 g/L L- und 5,0 g/L D-Alanin vor. 45,0/50,0 = 0,900. Mit 90,0 % wäre die Grenze gerade erreicht. Die Rückprobe liefert 45,0 + 5,0 = 50,0 g/L und 0,0140 · 2,00 · (45,0 − 5,0) = 1,12 als Winkel in Grad.",
        "raster": [
          [
            1,
            "Summe aus Einwaage und Volumen mit Rückprobe"
          ],
          [
            1,
            "Korrigierter Winkel"
          ],
          [
            2,
            "Differenzansatz und Wert"
          ],
          [
            1,
            "Beide Einzelwerte"
          ],
          [
            1,
            "Anteil am Alanin"
          ],
          [
            1,
            "Grenzentscheidung"
          ]
        ],
        "alternative": "Auch über x + (1 − x) = 1 und 2x − 1 = 0,8. Ein konsequent genutzter falscher Faktor aus c kostet keine erneute Ansatz-BE. Interpolation in der Tabelle mit erklärtem Bezug zur Kalibrierung ist gleichwertig.",
        "felder": [
          {
            "id": "wert",
            "titel": "L-Anteil in % · eine Nachkommastelle",
            "soll": 90
          }
        ],
        "id": "A14-K01-d",
        "afb": "II",
        "be": 7,
        "ziel": "Zusammensetzung erschließen",
        "minuten": 16
      },
      {
        "titel": "Eine Anzeige wie beim Blindwert",
        "bezug": "123",
        "frage": "Deute den Befund für R in M2. Entwickle zwei verschiedene Rezepturen mit je 50,0 g/L Gesamtgehalt aus den Stoffen in M1, die dazu passen. Plane mithilfe von M3 eine zweite Messung zur Unterscheidung mit erwarteten Ergebnissen.",
        "hinweis": "Welche Stoffe können einen Nullbeitrag auch auf verschiedene Weise liefern?",
        "loesung": "Nach Abzug des Versatzes bleibt 0,00°. 25,0 g/L X und 25,0 g/L Y kompensieren sich. 50,0 g/L reines Glycin liefern ebenfalls null. Die alaninspezifische Analyse ergibt im ersten Fall 50,0 g/L, im zweiten 0 g/L. Eine andere Schichtlänge allein würde beide Nullsignale erhalten.",
        "raster": [
          [
            1,
            "Null nach Korrektur"
          ],
          [
            2,
            "Zwei konkrete Rezepturen"
          ],
          [
            1,
            "Kompensation gegen fehlende Chiralität"
          ],
          [
            1,
            "Selektives Verfahren"
          ],
          [
            1,
            "Getrennte Vorhersagen"
          ]
        ],
        "alternative": "Auch ein gleichteiliges Alaninpaar mit zusätzlichem Glycin und passender Konzentrationsbilanz ist zulässig.",
        "felder": [],
        "id": "A14-K01-e",
        "afb": "II",
        "be": 6,
        "ziel": "Nullsignal auf Eindeutigkeit prüfen",
        "minuten": 14
      },
      {
        "titel": "Entscheidung mit Fehlergrenzen",
        "bezug": "23",
        "frage": "Beurteile die Freigabe von P mit allen Grenzen aus M2 und M3. Leite den kleinsten und größten möglichen L-Anteil her und ermittle, wie groß der angezeigte Zentralwert mindestens sein müsste, damit alle zulässigen Fälle bestehen. Gib für beide Grenzfälle Winkel und Gesamtgehalt an. Runde Anteile auf eine Nachkommastelle in Prozent.",
        "hinweis": "Welches Verhältnis ergibt sich aus dem korrigierten Winkel und der Kalibrierung? Halte zunächst den Winkel fest und erhöhe den Alaningehalt. Wie ändert sich der L-Anteil? Prüfe dann den Einfluss des Winkelfehlers.",
        "loesung": "Die Drehbeiträge von L und D sind entgegengesetzt. Der korrigierte Winkel ist daher proportional zur Differenz Δ = β(L) − β(D). Teilt man sie durch die Summe S = β(L) + β(D), erhält man den relativen L-Überschuss. Da S + Δ = 2β(L) ist, gilt für den L-Anteil x(L) = ½(1 + Δ/S). Aus der Kalibrierung folgt Δ = α · 50,0 g/L / 1,40°.\n\nFür α zwischen 1,09° und 1,15° erhält man 38,93 bis 41,07 g/L. Beide liegen unter der kleinsten Summe. Die untere Grenze entsteht bei kleinstem Winkel und S = 50,0 g/L, also 88,9 %. Die obere entsteht bei größtem Winkel und S = 46,0 g/L, also 94,6 %. Glycin verringert bei festem Winkel den Nenner.\n\nEine Freigabe ist nicht abgesichert. Im ungünstigsten Fall muss Δ mindestens 0,800 · 50,0 g/L betragen. Das erfordert α ≥ 1,12° auch nach Abzug der Unsicherheit. Die Anzeige muss daher mindestens 1,12° + 0,03° + 0,04° = 1,19° betragen. Schon der mögliche Fall mit 50,0 g/L Alanin und 1,09° unterschreitet die Vorgabe.",
        "raster": [
          [
            2,
            "Anteil aus Summe und Differenz"
          ],
          [
            1,
            "Winkelintervall"
          ],
          [
            1,
            "Begründete Extremkombinationen"
          ],
          [
            2,
            "Beide Anteilsgrenzen"
          ],
          [
            1,
            "Freigabeurteil"
          ],
          [
            1,
            "Mindestwinkel netto"
          ],
          [
            1,
            "Anzeige mit Unsicherheit und Versatz"
          ]
        ],
        "alternative": "Eine vollständige Eckwerttabelle ist gleichwertig. Bei falscher Nullkorrektur die logisch richtige Wahl der Extremfälle separat würdigen.",
        "felder": [],
        "id": "A14-K01-f",
        "afb": "III",
        "be": 9,
        "ziel": "Aus der Drehung auf den L-Überschuss schließen und die Freigabe prüfen",
        "minuten": 22,
        "uebung": {
          "auftrag": "Betrachte die glycinfreie Probe aus d). Beurteile die Aussage „Die Probe dreht die Polarisationsebene zu 80 % so stark wie X. Also sind 80 % des Alanins L-Alanin.“ Erkläre dann, wie sich bei gleicher Drehung ein geringerer Alaningehalt auf den L-Anteil auswirkt.",
          "zusatz": "Die Rechnung mit den Extremwerten und der Mindestanzeige ist beim Üben ein Zusatz.",
          "weg": [
            "Nach Abzug des Blindwerts erhält man für P +1,12° und für X +1,40°. In diesem Medium dreht L-Alanin nach rechts, D-Alanin gleich stark nach links. Das folgt aus der Kalibrierung. Die Bezeichnung L allein verrät die Drehrichtung nicht.",
            "Bei gleichem Alaningehalt ist 1,12°/1,40° = 0,80 der relative Überschuss von L über D. Von 100 Alaninteilchen bleiben nach dem paarweisen Ausgleich 80 L-Teilchen übrig. Die übrigen 20 sind 10 L und 10 D. Der L-Anteil beträgt also 90 %.",
            "Glycin trägt nichts zur Drehung bei. Bei gleicher Drehung bleibt die Differenz der Massenkonzentrationen gleich. Verteilt sie sich auf weniger Alanin, steigen der relative Überschuss und damit der L-Anteil."
          ]
        }
      }
    ],
    "ziel": "Entscheide anhand von Referenzen und Messunsicherheit, ob die Charge den geforderten L-Anteil sicher erreicht."
  },
  {
    "id": "K02",
    "titel": "Ein Spülbad für zwei Lastfälle",
    "frage": "Welche Mischung hält den pH-Wert im Zielbereich?",
    "kapitel": "A05, A07",
    "situation": "Nach dem Reinigen eines Messkopfs können Säure- oder Laugenreste in ein Spülbad gelangen. Eine Werkstatt erwägt zwei Glycinrezepturen. Die Titration einer Stammlösung dient zur Kontrolle des verfügbaren Vorrats.",
    "material": [
      {
        "titel": "Glycin in Wasser",
        "text": "Schreibe H₂G⁺, HG und G⁻ für die drei aufeinanderfolgenden Formen des freien Glycins. pKₛ₁ = 2,34 und pKₛ₂ = 9,60 bei 25 °C. Ideal verdünntes Rechenmodell mit pK<sub>W</sub> = 14,00. Für ein Pufferpaar gilt pH = pKₛ + lg(n(Base)/n(Säure)) bei gemeinsamem Volumen. Nutze das Verhältnis der Stoffmengen nach der Neutralisation, sofern beide Partner in ausreichender Menge verbleiben.",
        "tabelle": null,
        "bild": null,
        "quelle": "Qing et al., Chem. Rev. 122 (2022), Tab. 1, Glycine, DOI 10.1021/acs.chemrev.1c00757. Wasserprodukt und Puffergleichung nach IQB, PDF S. 10–12 und 52."
      },
      {
        "titel": "Kontrolle des Vorrats",
        "text": "50,00 mL wässrige Glycinlösung ohne Säurezusatz werden bei 25 °C mit Natronlauge der Konzentration 0,1000 mol/L titriert. Eine unabhängige Bestimmung lokalisiert den stöchiometrischen Äquivalenzpunkt bei 50,00 mL. HG wird formal bis G⁻ umgesetzt. Für die Kurve wurden beide Gleichgewichte und die Autoprotolyse berücksichtigt. Zwischengeraden dienen der Orientierung.",
        "tabelle": [
          [
            "V(NaOH) in mL",
            "pH"
          ],
          [
            "0,00",
            "5,98"
          ],
          [
            "5,00",
            "8,65"
          ],
          [
            "12,50",
            "9,12"
          ],
          [
            "25,00",
            "9,60"
          ],
          [
            "37,50",
            "10,07"
          ],
          [
            "45,00",
            "10,52"
          ],
          [
            "49,00",
            "10,99"
          ],
          [
            "50,00",
            "11,14"
          ],
          [
            "51,00",
            "11,29"
          ],
          [
            "55,00",
            "11,71"
          ],
          [
            "60,00",
            "11,97"
          ]
        ],
        "bild": "kurve",
        "quelle": "Eigene Rechnung mit den Werten aus M1. Volumina additiv."
      },
      {
        "titel": "Anforderungen an das Bad",
        "text": "Jedes Bad enthält insgesamt 5,00 mmol Glycin in 100,0 mL, formal verteilt wie angegeben. Es trifft entweder 0,50 mmol H₃O⁺ oder 1,50 mmol OH⁻ ein, jeweils bei vernachlässigbarer Volumenänderung. Der pH-Wert muss vorher und nach jeder einzelnen Belastung zwischen 9,15 und 10,00 einschließlich liegen. Plane mit der Puffernäherung. Rechenhilfe für die Grenzwerte im Bad mit insgesamt 5,00 mmol. Ist r das Verhältnis n(G⁻)/n(HG) nach einer Belastung, dann liegen danach 5,00 mmol · r/(1 + r) als G⁻ vor.",
        "tabelle": [
          [
            "Bad",
            "HG in mmol",
            "G⁻ in mmol"
          ],
          [
            "A",
            "2,50",
            "2,50"
          ],
          [
            "B",
            "3,00",
            "2,00"
          ]
        ],
        "bild": null,
        "quelle": "Eigene Modellangaben"
      }
    ],
    "teile": [
      {
        "titel": "Protonenstufen",
        "bezug": "1",
        "frage": "Stelle die drei Glycinformen aus M1 als Halbstrukturformeln mit Ladungen dar. Formuliere beide aufeinanderfolgenden Protolysen in Wasser und gib die jeweils abgebende Gruppe an.",
        "hinweis": "Verfolgst du den Weg zu höherem pH, verliert das Teilchen schrittweise Protonen.",
        "loesung": "H₂G⁺ steht für H₃N⁺–CH₂–COOH, HG für H₃N⁺–CH₂–COO⁻ und G⁻ für H₂N–CH₂–COO⁻. Zuerst gibt die Carboxygruppe ein Proton ab. H₂G⁺ + H₂O ⇌ HG + H₃O⁺. Danach folgt die Ammoniumgruppe. HG + H₂O ⇌ G⁻ + H₃O⁺.",
        "raster": [
          [
            3,
            "Je Form mit Ladungen 1 BE"
          ],
          [
            2,
            "Je ausgeglichene Protolyse 1 BE"
          ],
          [
            1,
            "Beide Donorgruppen in Reihenfolge"
          ]
        ],
        "alternative": "Vollständige Strukturformeln in den Gleichungen genügen.",
        "felder": [],
        "id": "A14-K02-a",
        "afb": "I",
        "be": 6,
        "ziel": "Protonenabgabe lokalisieren",
        "minuten": 12
      },
      {
        "titel": "Das Titrationsprotokoll",
        "bezug": "2",
        "frage": "Beschreibe die Kurve in M2 mit Start, mittlerem Abschnitt, Umgebung des Äquivalenzpunkts und Ende. Gib Volumen und pH am Halbäquivalenzpunkt an.",
        "hinweis": "Beziehe Änderungen auf die Volumenschritte. Die Abstände der Messpunkte sind verschieden.",
        "loesung": "Die Kurve steigt von pH 5,98 bis 5 mL bereits auf 8,65. Im flacheren Mittelteil nimmt der pH zwischen 12,50 und 37,50 mL nur um 0,95 zu. Von 49 bis 51 mL sind es 0,30 in nur 2 mL, der Anstieg ist lokal steiler. Danach flacht er wieder ab, bei 60 mL liegt pH 11,97 vor. Bei 25,00 mL, der halben Äquivalenzmenge, liest man 9,60 ab.",
        "raster": [
          [
            1,
            "Start mit frühem Anstieg"
          ],
          [
            1,
            "Flacherer Mittelabschnitt mit Daten"
          ],
          [
            1,
            "Lokaler Anstieg um 50 mL"
          ],
          [
            1,
            "Ende mit Wert"
          ],
          [
            2,
            "Halbvolumen und pH je 1 BE"
          ]
        ],
        "alternative": "Auch Steigungen aus benachbarten geeigneten Intervallen gelten.",
        "felder": [],
        "id": "A14-K02-b",
        "afb": "I",
        "be": 6,
        "ziel": "Kurvenabschnitte beschreiben",
        "minuten": 12
      },
      {
        "titel": "Vom Verbrauch zur Konzentration",
        "bezug": "12",
        "frage": "Berechne die ursprüngliche Konzentration aus M2. Erkläre mit M1, weshalb hier ein Äquivalent Lauge genügt und der pH am Äquivalenzpunkt über 7 liegt.",
        "hinweis": "Unterscheide die formal eingesetzte Form von der vollständig protonierten Form. Was macht G⁻ mit Wasser?",
        "loesung": "Die Stammlösung enthält überwiegend das Zwitterion. Für HG + OH⁻ → G⁻ + H₂O wird ein Äquivalent benötigt. Die Lösung enthält kein zusätzliches Säureäquivalent. n = 0,1000 mol/L · 0,05000 L = 0,005000 mol. Bezogen auf das Ausgangsvolumen ergibt das 0,1000 mol/L. G⁻ + H₂O ⇌ HG + OH⁻ erzeugt Hydroxid-Ionen. Der gemessene basische Bereich passt dazu.",
        "raster": [
          [
            1,
            "Ausgangsform"
          ],
          [
            1,
            "Reaktion mit Lauge und Verhältnis"
          ],
          [
            1,
            "Stoffmenge"
          ],
          [
            1,
            "Konzentration im Ausgangsvolumen"
          ],
          [
            1,
            "Basenreaktion"
          ],
          [
            1,
            "Folgerung für pH"
          ]
        ],
        "alternative": "Mit c₁V₁ = c₂V₂ bei begründetem 1:1-Verhältnis gleichwertig.",
        "felder": [
          {
            "id": "wert",
            "titel": "Ausgangskonzentration in mol/L · vier Nachkommastellen",
            "soll": 0.1
          }
        ],
        "id": "A14-K02-c",
        "afb": "II",
        "be": 6,
        "ziel": "Anfangskonzentration ermitteln",
        "minuten": 14
      },
      {
        "titel": "Wozu die vollständige Kurve?",
        "bezug": "12",
        "frage": "Berechne nach M1 für 37,50 mL Lauge aus M2 den pH mit der Puffernäherung. Vergleiche mit dem Tabellenwert und prüfe, ob man dasselbe Vorgehen mit den formalen Mengen bei 50,00 mL einsetzen darf. Verwende bei Bedarf 5,00 mmol Glycin.",
        "hinweis": "Erstelle nach Zugabe zuerst die Bilanz beider Partner. Prüfe den Nenner am Äquivalenzpunkt.",
        "loesung": "3,750 mmol OH⁻ bilden formal 3,750 mmol G⁻. 5,00 − 3,75 = 1,25 mmol HG bleiben. Damit pH ≈ 9,60 + lg(3,75/1,25) = 10,0771 ≈ 10,08. M2 liefert 10,07. Die Differenz von rund 0,01 passt zur vernachlässigten Rückreaktion mit Wasser. Bei pH 10,07 entsprechen freie OH⁻ in 87,50 mL nur rund 0,010 mmol gegenüber 1,25 mmol HG. Am Äquivalenzpunkt wäre die formale HG-Menge null, der Quotient undefiniert. Dort muss man die Basenreaktion mit Wasser berücksichtigen. Das Gleichgewicht enthält weiterhin etwas HG.",
        "raster": [
          [
            1,
            "Zugegebene Menge"
          ],
          [
            1,
            "Beide Partner bilanziert"
          ],
          [
            1,
            "Passender pKₛ und Verhältnis"
          ],
          [
            1,
            "pH mit Rechnung"
          ],
          [
            1,
            "Quantitativer Vergleich"
          ],
          [
            1,
            "Plausibilität der Näherung"
          ],
          [
            1,
            "Nullnenner und erforderliches Gleichgewicht"
          ]
        ],
        "alternative": "Eine Abschätzung über die Größenordnung genügt. Die Gleichung mit Gleichgewichtskonzentrationen vom Einsetzen formaler Mengen unterscheiden.",
        "felder": [],
        "id": "A14-K02-d",
        "afb": "II",
        "be": 7,
        "ziel": "Näherung prüfen",
        "minuten": 16
      },
      {
        "titel": "Symmetrischer Vorrat",
        "bezug": "13",
        "frage": "Formuliere die Abfangreaktionen für beide Lastfälle in M3. Ermittle mit M1 die beiden resultierenden pH-Werte für A und beurteile A einschließlich des Startwerts.",
        "hinweis": "Berechne die Belastungen an zwei frischen Portionen. Jede Umsetzung verändert Zähler und Nenner.",
        "loesung": "G⁻ + H₃O⁺ → HG + H₂O und HG + OH⁻ → G⁻ + H₂O. Anfangs ist pH ≈ 9,60. Nach Säure liegt das Verhältnis G⁻/HG bei 2,00/3,00 und der pH bei 9,60 + lg(2/3) ≈ 9,42. Nach Lauge sind es 4,00/1,00 und 9,60 + lg 4 ≈ 10,20. A scheitert an der Laugenlast.",
        "raster": [
          [
            2,
            "Je Reaktion 1 BE"
          ],
          [
            1,
            "Ausgangswert"
          ],
          [
            2,
            "Je Last mit Bilanz und pH 1 BE"
          ],
          [
            1,
            "Urteil anhand der Grenzen"
          ]
        ],
        "alternative": "Alternativ direkt mit Konzentrationen bei gleichem Endvolumen rechnen. Ein vertauschtes Verhältnis bei konsequenter Fortsetzung einmal berücksichtigen.",
        "felder": [],
        "id": "A14-K02-e",
        "afb": "II",
        "be": 6,
        "ziel": "Lasten getrennt bilanzieren",
        "minuten": 14
      },
      {
        "titel": "Spielraum für die Dosierung",
        "bezug": "13",
        "frage": "Beurteile B aus M3. Leite mit M1 für beliebige Mischungen mit 5,00 mmol Gesamtmenge den gesamten zulässigen Bereich der anfänglichen G⁻-Menge her. Prüfe, ob B eine Dosierabweichung von ±0,10 mmol bei gleichbleibender Summe sicher verkraftet. Rechne von beiden Grenzwerten nach der Belastung auf den jeweiligen Anfangswert zurück. Vergleiche vor dem Runden.",
        "hinweis": "Setze x für die Basenmenge in mmol. Wandle jede pH-Grenze in einen Grenzwert des Quotienten um. Nutze dessen Monotonie.",
        "loesung": "Bei B gilt anfangs 9,60 + lg(2/3) ≈ 9,42. Säure führt zu 9,60 + lg(1,50/3,50) ≈ 9,23 und Lauge zu 9,60 + lg(3,50/1,50) ≈ 9,97. B besteht nominell.\n\nFür die anfängliche Basenmenge x in mmol ist der Quotient nach Säure (x − 0,50)/(5,50 − x), nach Lauge (x + 1,50)/(3,50 − x). Beide steigen mit x und der Startwert liegt dazwischen.\n\nDie Quotienten müssen unten mindestens r = 10^(−0,45) und oben höchstens s = 10^(0,40) betragen. Umstellen liefert x ≥ 0,50 + 5r/(1 + r) ≈ 1,809 und x ≤ 5s/(1 + s) − 1,50 ≈ 2,076.\n\nBeide Partner bleiben im ganzen Bereich in Mengen über 1 mmol vorhanden. Selbst bei pH 10 entsprechen freie OH⁻ in 100 mL nur 0,010 mmol. Die Näherung ist für die Planung plausibel. 1,90 mmol passt, 2,10 mmol überschreitet die Obergrenze. B ist bei dieser Toleranz nicht verlässlich. Gegenprobe für den größten Ansatz mit 2,10 mmol G⁻ nach Laugenzugabe. 9,60 + lg(3,60/1,40) ≈ 10,010 liegt knapp über 10,00.",
        "raster": [
          [
            2,
            "Drei pH-Werte und nominelles Urteil"
          ],
          [
            2,
            "Je Lastquotient 1 BE"
          ],
          [
            1,
            "Monotonie und Einschluss des Startwerts"
          ],
          [
            2,
            "Je begründete Rückrechnung einer Grenze 1 BE"
          ],
          [
            1,
            "Zulässiges Intervall mit Einheit"
          ],
          [
            1,
            "Toleranzprüfung"
          ]
        ],
        "alternative": "Numerische Grenzsuche mit Begründung und hinreichender Genauigkeit gilt. Bei einem falschen Grenzwert die korrekte Intervallprüfung erhalten.",
        "felder": [],
        "id": "A14-K02-f",
        "afb": "III",
        "be": 9,
        "ziel": "Dosiertoleranz bewerten",
        "minuten": 22,
        "uebung": {
          "auftrag": "Vergleiche zwei Dosierungen für Bad B mit anfangs 1,90 oder 2,10 mmol G⁻. Ergänze jeweils mit HG auf 5,00 mmol. Berechne den pH am Anfang und nach jeder der beiden Belastungen aus M3. Entscheide, welche Dosis alle drei Bedingungen erfüllt. Vergleiche vor dem Runden.",
          "zusatz": "Das vollständige Dosierintervall ist beim Üben ein Zusatz.",
          "weg": [
            "Starte für jede Belastung mit dem frischen Bad. Säure wandelt 0,50 mmol G⁻ in HG um. Lauge setzt 1,50 mmol HG zu G⁻ um. Setze jeweils die verbleibenden Mengen in pH = 9,60 + lg(n(G⁻)/n(HG)) ein.",
            "Bei 1,90 mmol G⁻ ergeben sich aus 1,90/3,10 am Anfang, 1,40/3,60 nach Säure und 3,40/1,60 nach Lauge die pH-Werte 9,387, 9,190 und 9,927. Alle drei liegen im Bereich von 9,15 bis 10,00.",
            "Bei 2,10 mmol G⁻ liefern 2,10/2,90, 1,60/3,40 und 3,60/1,40 entsprechend 9,460, 9,273 und 10,010. Es bleibt weniger HG zum Abfangen der Lauge. Der letzte Wert überschreitet 10,00. Von den beiden Dosen passt nur 1,90 mmol."
          ]
        }
      }
    ],
    "ziel": "Prüfe, welche Glycinmischung den pH bei Säure- und Laugenzutritt im Sollbereich hält."
  },
  {
    "id": "K03",
    "titel": "Die wandernde Mitte",
    "frage": "Wo lässt sich Glycin sicher auffangen?",
    "kapitel": "A01, A05, A06, A13",
    "situation": "Ein Fraktionssammler soll Glycin aus einem Gemisch dreier freier Aminosäuren isolieren. Beim Probelauf liegt kein Fleck am Start. Die Bedienerin vermutet einen falsch eingestellten pH-Wert. Ein neutraler Marker liefert eine zweite Erklärung.",
    "material": [
      {
        "titel": "Die drei Stoffe",
        "text": "Grundgerüst H₂N–CH(R)–COOH. Glycin (Gly) hat R = H, Glutaminsäure (Glu) R = –CH₂–CH₂–COOH, Lysin (Lys) R = –(CH₂)₄–NH₂. Die Tabelle gibt die pKₛ-Werte nach steigender Größe an. Bei jeder Stufe sinkt die Ladungszahl um eins. Für den isoelektrischen Punkt pI genügt hier der Mittelwert der beiden Stufen um die insgesamt neutrale Form.",
        "tabelle": [
          [
            "Stoff",
            "Stufe 1",
            "Stufe 2",
            "Stufe 3"
          ],
          [
            "Gly",
            "2,34",
            "9,60",
            "–"
          ],
          [
            "Glu",
            "2,19",
            "4,25",
            "9,67"
          ],
          [
            "Lys",
            "2,18",
            "8,95",
            "10,53"
          ]
        ],
        "bild": null,
        "quelle": "Freie Aminosäuren bei 25 °C nach Qing et al., Chem. Rev. 122 (2022), Tab. 1, DOI 10.1021/acs.chemrev.1c00757."
      },
      {
        "titel": "Probelauf mit dem Sollwert pH 5,97",
        "text": "Nach 12 min bei 25 °C sind auf einem Vergleichsstreifen drei Zonen nach Entwicklung mit Ninhydrin blauviolett. Die Positionen bezeichnen Zonenmitten. Links liegt die Kathode (−), rechts die Anode (+). Positive Wege zeigen nach rechts. Ein ungeladener, separat sichtbarer Marker folgt nur der Flüssigkeit. Diese verschiebt alle Zonen gleich. Der Eigenweg im Feld ist die beobachtete Verschiebung abzüglich des Markerwegs. Es gibt keine Adsorption. Bei pH unterhalb des pI ist die mittlere Ladung positiv, oberhalb negativ. Der Sollwert des Puffers ist pH 5,97. Auf einem Kontrollstreifen bleibt der reine Puffer nach Erwärmen mit Ninhydrin farblos. Eine Glycinreferenz wird blauviolett.",
        "tabelle": [
          [
            "Signal",
            "Position in mm"
          ],
          [
            "Start",
            "0"
          ],
          [
            "I",
            "−19"
          ],
          [
            "II",
            "+5"
          ],
          [
            "III",
            "+23"
          ],
          [
            "Marker",
            "+5"
          ]
        ],
        "bild": "lauf",
        "quelle": "Eigene Modellangaben"
      },
      {
        "titel": "Fester Ausschnitt",
        "text": "Im Sammellauf wird ein unbehandelter Streifen von −1,0 bis +11,0 mm ausgeschnitten. Wählbar sind 6, 9 oder 12 min. Alle nominellen Wege aus M2 wachsen proportional zur Zeit. Gegenüber diesen Werten kann die Flüssigkeit je Lauf alle Zonen gemeinsam um bis zu 2,0 mm in beide Richtungen verschieben. Die halbe Zonenbreite beträgt bei 6 min 2,0 mm, bei 9 min 2,5 mm und bei 12 min 3,0 mm. Ziel ist die kürzeste sichere Laufzeit. Glycin muss vollständig enthalten sein, die anderen Zonen dürfen den Ausschnitt nicht einmal berühren.",
        "tabelle": null,
        "bild": null,
        "quelle": "Eigene Modellangaben"
      }
    ],
    "teile": [
      {
        "titel": "Die Randbedingungen",
        "bezug": "12",
        "frage": "Gib für die drei Stoffe in M1 die vorherrschenden Halbstrukturformeln bei pH 5,97 (M2) an. Nenne jeweils die Gesamtladung dieser Form.",
        "hinweis": "Vergleiche den pH mit den Stufenwerten. Beachte beide Enden jeder Seitenkette.",
        "loesung": "Gly liegt überwiegend als H₃N⁺–CH₂–COO⁻ vor, z = 0. Für Glu folgt H₃N⁺–CH(CH₂–CH₂–COO⁻)–COO⁻ mit z = −1. Bei Lys ergibt H₃N⁺–CH((CH₂)₄–NH₃⁺)–COO⁻ die Ladungszahl +1. Die Angaben betreffen einzelne Hauptformen.",
        "raster": [
          [
            3,
            "Je vollständige Struktur 1 BE"
          ],
          [
            3,
            "Je zutreffende Ladung 1 BE"
          ]
        ],
        "alternative": "Eindeutig definierte Restabkürzungen mit ausgewiesener Protonierung gelten. Eine aus einer falschen Struktur richtig summierte Ladung als Rechenschritt anerkennen.",
        "felder": [],
        "id": "A14-K03-a",
        "afb": "I",
        "be": 6,
        "ziel": "Gruppenladungen bestimmen",
        "minuten": 12
      },
      {
        "titel": "Was zeigt das Papier?",
        "bezug": "2",
        "frage": "Beschreibe M2 als Beobachtungsprotokoll mit Polung, Lage und Farbe. Nenne das Strukturmerkmal, auf das die Färbung hier anspricht, und die Funktion des Markers. Beziehe die beiden Farbkontrollen ein.",
        "hinweis": "Verzichte im Protokoll auf Stoffnamen für I bis III.",
        "loesung": "Die Kathode liegt links, die Anode rechts. Nach 12 min erscheint links vom Start eine blauviolette Zone bei −19 mm, rechts erscheinen zwei bei +5 und +23 mm. Der Marker liegt ebenfalls bei +5 mm. Ninhydrin spricht hier auf primäre Aminofunktionen an. Der Marker zeigt den Transport der Flüssigkeit an. Der Puffer liefert keine sichtbare Eigenreaktion, die Glycinprobe zeigt, dass der Nachweis anspricht. Die Farbe allein trennt die Stoffe nicht.",
        "raster": [
          [
            1,
            "Polung"
          ],
          [
            2,
            "Alle drei Positionen einschließlich Vorzeichen"
          ],
          [
            1,
            "Farbe mit beiden Kontrollbefunden"
          ],
          [
            1,
            "Primäre Aminofunktion"
          ],
          [
            1,
            "Marker als Bezug für Flüssigkeit"
          ]
        ],
        "alternative": "Eine beschriftete Skizze mit erklärender Legende ist gleichwertig.",
        "felder": [],
        "id": "A14-K03-b",
        "afb": "I",
        "be": 6,
        "ziel": "Beobachtung von Zuordnung trennen",
        "minuten": 12
      },
      {
        "titel": "Drei Neutralpunkte",
        "bezug": "1",
        "frage": "Ermittle die drei pI-Werte aus M1 und begründe die Auswahl der jeweiligen Stufen über die Ladungsfolgen.",
        "hinweis": "Beginne mit allen protonierbaren Gruppen in der protonierten Form.",
        "loesung": "Gly durchläuft +1, 0, −1. Die erste und zweite Stufe begrenzen das Zwitterion, also pI ≈ (2,34 + 9,60)/2 = 5,97. Glu durchläuft +1, 0, −1, −2 und liefert (2,19 + 4,25)/2 = 3,22. Lys beginnt bei +2, danach folgen +1, 0 und −1. Daher (8,95 + 10,53)/2 = 9,74. Die weiter entfernten Stufen werden näherungsweise vernachlässigt.",
        "raster": [
          [
            3,
            "Je zutreffende Ladungsfolge 1 BE"
          ],
          [
            3,
            "Je begründeter Mittelwert mit Ergebnis 1 BE"
          ]
        ],
        "alternative": "Eine Speziesachse mit markierten Nachbarstufen ersetzt die Listen.",
        "felder": [
          {
            "id": "wert",
            "titel": "pI von Glu · zwei Nachkommastellen",
            "soll": 3.22
          }
        ],
        "id": "A14-K03-c",
        "afb": "II",
        "be": 6,
        "ziel": "Ladungsnull eingrenzen",
        "minuten": 14
      },
      {
        "titel": "Wanderung im Bezugssystem",
        "bezug": "12",
        "frage": "Werte M2 mit M1 aus. Ermittle die Eigenwege und ordne alle Zonen begründet zu. Beurteile die Vermutung der Bedienerin. Schlage eine unabhängige Prüfung des pH-Werts vor.",
        "hinweis": "Beispiel mit anderen Werten. Bei +8 mm für die Zone und +3 mm für den Marker bleiben +5 mm Eigenweg. Nutze anschließend die Polung.",
        "loesung": "I hat den Eigenweg −19 − 5 = −24 mm. Es wandert zur Kathode, passt also zu positivem Lys. II hat +5 − 5 = 0 mm. Das passt zu Gly am pI. III legt +23 − 5 = +18 mm zur Anode zurück, passend zu Glu mit negativer mittlerer Ladung. Die Verschiebung von II ist schon durch den Flüssigkeitstransport erklärbar. Sie belegt keinen pH-Fehler, garantiert aber auch keine exakte Kalibrierung. Prüfe den Laufpuffer mit einem bei 25 °C kalibrierten pH-Meter vor und nach dem Lauf. Der Marker erfasst die Strömung, keine pH-Änderung.",
        "raster": [
          [
            3,
            "Je korrigierter Weg 1 BE"
          ],
          [
            3,
            "Je Zuordnung mit Feld- oder Ladungsgrund 1 BE"
          ],
          [
            1,
            "Urteil mit unabhängiger pH-Kontrolle"
          ]
        ],
        "alternative": "Auch der direkte Vergleich der Lage relativ zum Marker gilt. Verschobene pI-Werte aus c folgerichtig berücksichtigen.",
        "felder": [],
        "id": "A14-K03-d",
        "afb": "II",
        "be": 7,
        "ziel": "Markerweg abziehen",
        "minuten": 16
      },
      {
        "titel": "Eine weitere Substanz",
        "bezug": "12",
        "frage": "Eine als L-Lysin etikettierte Flasche könnte D-Lysin enthalten. Beide haben in diesem achiralen System gleiche pKₛ-Werte und gleiche Beweglichkeit. Erkläre mit M1 und M2, was eine Zumischung im Laufbild und im Farbnachweis ändern könnte. Plane eine gezielte Unterscheidung der beiden reinen Isomere.",
        "hinweis": "Suche eine Messgröße, die sich bei Spiegelung umkehrt. Nimm eine bekannte Referenz hinzu.",
        "loesung": "Die Enantiomere besitzen hier dieselbe mittlere Ladung und Beweglichkeit. Sie überlagern sich in I. Beide tragen primäre Aminogruppen, daher bleibt die Farbe blauviolett. Bei mehr Stoff könnte das Signal stärker werden, ohne dass daraus D oder L folgt. Gleiche Konzentrationen in gleichem Lösungsmittel bei gleicher Temperatur, Wellenlänge und Schichtlänge mit einer reinen L-Referenz polarimetrisch vergleichen. Bei von null verschiedener Drehung zeigt D den entgegengesetzten Drehsinn.",
        "raster": [
          [
            2,
            "Überlagerung mit Begründung"
          ],
          [
            1,
            "Gemeinsame Nachweisgruppe"
          ],
          [
            1,
            "Signalstärke und Aussagegrenze"
          ],
          [
            1,
            "Kontrollierter Vergleich"
          ],
          [
            1,
            "Trennendes Kriterium mit Referenz"
          ]
        ],
        "alternative": "Eine validierte chirale Trennung mit beiden Standards ist gleichwertig.",
        "felder": [],
        "id": "A14-K03-e",
        "afb": "II",
        "be": 6,
        "ziel": "Trennverfahren auswählen",
        "minuten": 14
      },
      {
        "titel": "Das kürzeste sichere Zeitfenster",
        "bezug": "23",
        "frage": "Leite mit M2 und M3 die kürzeste sichere Laufzeit her. Zeige den Einfluss aller Unsicherheiten und ermittle für diese Laufzeit, um wie viel die gemeinsame Abweichung über 2,0 mm hinaus höchstens anwachsen dürfte.",
        "hinweis": "Erweitere jedes nominelle Zentrum in beide Richtungen um Halbbreite plus maximalen Versatz. Prüfe beide Kanten.",
        "loesung": "Bei 6 min liegt die Mitte von II bei 2,5 mm. Mit ±(2,0 + 2,0) mm reicht die Zone im Extrem bis −1,5 mm, also zu weit links.\n\nBei 9 min ergeben 0,75-mal die Wege −14,25, 3,75 und 17,25 mm. Mit ±4,5 mm liegen die möglichen Hüllen bei [−18,75, −9,75], [−0,75, 8,25] und [12,75, 21,75] mm. Nur die mittlere liegt im Ausschnitt, und zwar vollständig. Damit genügen 9 min.\n\nDie kleinste Reserve beträgt links an II 0,25 mm. Rechts an II sind es 2,75 mm, bei III 1,75 mm und bei I 8,75 mm. Die gemeinsame Abweichung darf bis ±2,25 mm betragen. Die Zielzone darf die Kante erreichen. Bei 12 min läge II zwischen 0 und 10 mm, I höchstens bei −14 mm und III mindestens bei 18 mm. Auch dieser Lauf wäre sicher, dauert aber länger.",
        "raster": [
          [
            2,
            "Ausschluss von 6 min mit Rechnung"
          ],
          [
            1,
            "Zentren für 9 min"
          ],
          [
            1,
            "Kombination beider Unsicherheiten"
          ],
          [
            3,
            "Je eine korrekte Zonenhülle oder entscheidende Kante 1 BE"
          ],
          [
            1,
            "Kürzeste Zeit"
          ],
          [
            1,
            "Limitierende Reserve und Toleranz"
          ]
        ],
        "alternative": "Grenzfälle für beide Verschiebungsrichtungen einzeln zu prüfen ist gleichwertig. Ein gemeinsamer Skalierungsfehler ist von der richtigen Intervalllogik zu trennen.",
        "felder": [],
        "id": "A14-K03-f",
        "afb": "III",
        "be": 9,
        "ziel": "Sammelfenster absichern",
        "minuten": 22,
        "uebung": {
          "auftrag": "Die Tabelle zeigt, wie weit jede Zone im ungünstigsten Fall nach links oder rechts reichen kann. Breite und Flüssigkeitsversatz sind schon berücksichtigt. Wähle die kürzeste sichere Laufzeit. Begründe deine Wahl an den Rändern des Ausschnitts aus M3 für alle drei Zonen.",
          "tabelle": [
            [
              "Zeit in min",
              "I in mm",
              "II in mm",
              "III in mm"
            ],
            [
              "6",
              "−13,5 bis −5,5",
              "−1,5 bis 6,5",
              "7,5 bis 15,5"
            ],
            [
              "9",
              "−18,75 bis −9,75",
              "−0,75 bis 8,25",
              "12,75 bis 21,75"
            ],
            [
              "12",
              "−24 bis −14",
              "0 bis 10",
              "18 bis 28"
            ]
          ],
          "zusatz": "Beim Üben kannst du als Zusatz die Grenzbahnen selbst herleiten und die Reserve bestimmen.",
          "weg": [
            "Der Ausschnitt reicht von −1,0 bis +11,0 mm. Bei 6 min kann Glycin (II) links bis −1,5 mm reichen. Dann fehlt ein Teil. Bei einem Versatz nach links kann außerdem III in den Ausschnitt gelangen.",
            "Bei 9 min liegt II von −0,75 bis 8,25 mm vollständig darin. I reicht höchstens bis −9,75 mm, III beginnt frühestens bei 12,75 mm. Keine der beiden Fremdzonen berührt den Ausschnitt.",
            "Auch bei 12 min passt II ganz hinein und die Fremdzonen bleiben draußen. Die kürzeste sichere Zeit ist daher 9 min."
          ]
        }
      }
    ],
    "ziel": "Unterscheide Flüssigkeitsbewegung und elektrische Wanderung, um Glycin sicher abzutrennen."
  },
  {
    "id": "K04",
    "titel": "Die zweite Fraktion",
    "frage": "Lohnt es sich, den Niederschlag aufzuarbeiten?",
    "kapitel": "A08, A10, A11",
    "situation": "Eine Enzymlösung wurde bei einem Transport zu warm. Ein Teil des Proteins fällt aus. Die Anlage benötigt mindestens 70 % der ursprünglichen Gesamtaktivität und mindestens 70 U pro mg im zurückgeführten Material. Die Werkstatt kann den Überstand allein oder zusammen mit der aufgearbeiteten zweiten Fraktion nutzen.",
    "material": [
      {
        "titel": "Kontaktkarte des Modellenzyms",
        "text": "Das aktive Dimer enthält zwei gleiche Ketten A und B mit je 120 Resten. Die Reihenfolge beginnt jeweils mit Gly–Ser–Leu. Pro Kette gibt es eine α-Helix, einen unpolaren Kern und eine Disulfidbrücke zwischen Cys18 und Cys81. In der Grenzfläche liegen einander die geladenen Seitenketten von Lys42 in A und Glu73 in B gegenüber. Erst beide Ketten zusammen bilden eine passende Bindungstasche. Es gibt keine kovalente Verknüpfung zwischen den Ketten.",
        "tabelle": [
          [
            "Kontakt",
            "Lage"
          ],
          [
            "C=O an 24 ⋯ H–N an 28",
            "Rückgrat in A"
          ],
          [
            "Leu3 neben Val84",
            "Kern von A"
          ],
          [
            "Lys42 neben Glu73",
            "A neben B"
          ]
        ],
        "bild": null,
        "quelle": "Eigene Modellangaben"
      },
      {
        "titel": "Bilanz nach dem Trennen",
        "text": "Eine Portion der reinen Enzymlösung K wird 10 min bei 65 °C gehalten und auf 25 °C abgekühlt. Nach Zentrifugieren werden der klare Überstand U und die zweite Fraktion getrennt geprüft. Gleichartige Parallelansätze liefern entweder direkt wieder dispergierten Niederschlag N oder nach langsamer Rücklösung die Fraktion R. N und R sind Alternativen. Alle Zahlen beziehen sich auf vollständige Fraktionen. Die Aktivitätseinheit U bedeutet hier 1 µmol Produkt pro Minute bei 25 °C, pH 7 und Substratüberschuss. Blindwerte sind abgezogen. Aktivitäten sind im Modell additiv, Streuung stört den Test nicht. Der Blindansatz enthält Substrat und Puffer ohne Enzym. Unbehandeltes K dient als aktive Referenz.",
        "tabelle": [
          [
            "Fraktion",
            "Masse in mg",
            "Aktivität in U"
          ],
          [
            "K vor Wärme",
            "10,0",
            "1000"
          ],
          [
            "U",
            "6,0",
            "480"
          ],
          [
            "N",
            "4,0",
            "40"
          ],
          [
            "R",
            "4,0",
            "240"
          ]
        ],
        "bild": null,
        "quelle": "Eigene Modellangaben"
      },
      {
        "titel": "Strukturprüfung",
        "text": "Nach Auftrennung zu Einzelketten zeigt jede Fraktion nur eine Bande wie die intakte Vergleichskette. Massenänderungen unter 2 % und geringe Beimengungen wären nicht erkennbar. Ein zweites Verfahren misst schonend den Anteil der Proteinmasse in Dimeren. Es unterscheidet passende und fehlgeformte Dimere nicht. Eine Sonde für die native Bindungstasche ist verfügbar. Ihr Signal ist proportional zur Zahl passender Taschen.",
        "tabelle": [
          [
            "Probe",
            "Dimeranteil in %"
          ],
          [
            "K",
            "100"
          ],
          [
            "U",
            "90"
          ],
          [
            "N",
            "20"
          ],
          [
            "R",
            "80"
          ]
        ],
        "bild": null,
        "quelle": "Eigene Modellangaben"
      }
    ],
    "teile": [
      {
        "titel": "Vier Ebenen",
        "bezug": "1",
        "frage": "Beschreibe die vier Strukturebenen anhand je eines konkreten Befunds aus M1. Gib die Art der Verknüpfung zwischen benachbarten Resten und die stabilisierende Wechselwirkung in der Helix an.",
        "hinweis": "Verfolge den Weg von der Sequenz über lokale Abschnitte und die ganze Kette zum Verband.",
        "loesung": "Die Primärstruktur ist die Reihenfolge der Reste, hier beginnend mit Gly–Ser–Leu. Peptidbindungen verbinden benachbarte Reste. Die α-Helix ist eine lokale Sekundärstruktur mit Wasserstoffbrücken-Wechselwirkungen zwischen C=O und H–N des Rückgrats, etwa 24 und 28. Die Tertiärstruktur beschreibt die räumliche Faltung einer Kette mit Kern und innerer Disulfidbrücke. Die Quartärstruktur umfasst die Anordnung von A und B zum Dimer.",
        "raster": [
          [
            4,
            "Je Ebene mit Beispiel 1 BE"
          ],
          [
            1,
            "Peptidbindung"
          ],
          [
            1,
            "Wasserstoffbrücken-Wechselwirkungen im Rückgrat"
          ]
        ],
        "alternative": "Auch die gemeinsame Tasche kann als konkreter Beleg für die Quartärstruktur dienen.",
        "felder": [],
        "id": "A14-K04-a",
        "afb": "I",
        "be": 6,
        "ziel": "Strukturebenen belegen",
        "minuten": 12
      },
      {
        "titel": "Messungen auseinanderhalten",
        "bezug": "23",
        "frage": "Beschreibe die Verteilung von Masse und Aktivität nach dem Trennen in M2 und die Veränderungen zwischen N und R einschließlich der Strukturbefunde aus M3. Bleibe bei den Beobachtungen.",
        "hinweis": "N und R stammen aus Parallelansätzen. Führe für beide dieselben Größen auf.",
        "loesung": "Von 10,0 mg entfallen 6,0 mg auf U und 4,0 mg auf N. Gegenüber 1000 U in K werden 480 U in U und 40 U in N gemessen. R enthält ebenfalls 4,0 mg, aber 240 U. Der Dimeranteil steigt im Vergleich von 20 auf 80 %. Bei der Einzelkettenprüfung bleibt die Lage der einen Bande gleich. N und R sind nicht zu addieren.",
        "raster": [
          [
            1,
            "Massenverteilung"
          ],
          [
            1,
            "Aktivität von K und U"
          ],
          [
            1,
            "Aktivitäten N und R"
          ],
          [
            1,
            "Gleiche Masse und alternative Ansätze"
          ],
          [
            1,
            "Dimeranteile"
          ],
          [
            1,
            "Einzelkettenbefund"
          ]
        ],
        "alternative": "Eine Vergleichstabelle mit eindeutigen Bezugsgrößen genügt.",
        "felder": [],
        "id": "A14-K04-b",
        "afb": "I",
        "be": 6,
        "ziel": "Fraktionen vergleichen",
        "minuten": 12
      },
      {
        "titel": "Warum kann die Funktion verloren gehen?",
        "bezug": "13",
        "frage": "Erkläre mit zwei unterschiedlichen Kontakten aus M1, wie Wärme die Aktivität verringern kann. Beurteile anhand von M3 die These, alle Ketten seien in kurze Peptide zerlegt worden.",
        "hinweis": "Unterscheide Änderungen der Wechselwirkungen von einer Reaktion am Peptidrückgrat.",
        "loesung": "Wärme verstärkt die Bewegung. Störungen der Wasserstoffbrücken-Wechselwirkungen im Rückgrat können die Helix und dadurch die Faltung verschieben. Auch der Abstand zwischen –NH₃⁺ von Lys und –COO⁻ von Glu kann wachsen. Die elektrostatische Anziehung an der Grenzfläche nimmt dann ab. Die Ketten können sich trennen oder die Tasche verformen. Das mindert die Substratbindung. Für eine vollständige Hydrolyse wären viele Peptidbindungen unter Wasseraufnahme zu spalten. Nur kurze Fragmente passen nicht zur Bande auf Höhe der intakten Kette. Einzelne kleine Veränderungen bleiben möglich.",
        "raster": [
          [
            2,
            "Zwei Kontakte samt Störung"
          ],
          [
            1,
            "Räumliche Folge"
          ],
          [
            1,
            "Bezug zur Funktion"
          ],
          [
            1,
            "Hydrolyse gegenüber Denaturierung"
          ],
          [
            1,
            "Bandenbefund und Nachweisgrenze"
          ]
        ],
        "alternative": "Auch Exposition unpolarer Bereiche mit Aggregation ist als begründete Alternative möglich. Keine zwingende Öffnung der S–S-Brücken unterstellen.",
        "felder": [],
        "id": "A14-K04-c",
        "afb": "II",
        "be": 6,
        "ziel": "Wärmefolgen erklären",
        "minuten": 14
      },
      {
        "titel": "Abnahme der beiden Verfahren",
        "bezug": "2",
        "frage": "Berechne aus M2 für U allein und U mit R die Aktivitätsausbeute und die Aktivität je mg. Beurteile beide Verfahren nach den zwei Anforderungen. Vergleiche zusätzlich mit der Rückgabe von U und N.",
        "hinweis": "Addiere zuerst Aktivitäten und Massen getrennt. Der Mittelwert zweier spezifischer Aktivitäten wäre hier ungewichtet.",
        "loesung": "Die Ausbeute bezieht sich auf 1000 U. U allein liefert 480/1000 = 48 % und 480 U / 6,0 mg = 80 U/mg. Die spezifische Aktivität reicht, die Gesamtausbeute nicht. U + R liefert (480 + 240) U = 720 U bei 10,0 mg, also 72 % und 72 U/mg. Beide Kriterien sind erfüllt. U + N ergäbe nur 520 U, 52 % und 52 U/mg. Die Aufarbeitung lohnt unter diesen Vorgaben.",
        "raster": [
          [
            2,
            "Ausbeute und spezifische Aktivität von U"
          ],
          [
            1,
            "Urteil zu U"
          ],
          [
            2,
            "Beide Werte für U mit R"
          ],
          [
            1,
            "Urteil zu U mit R"
          ],
          [
            1,
            "Gegenprobe U mit N"
          ]
        ],
        "alternative": "Alternativ ist eine massengewichtete Mittelung möglich. Korrekte Grenzvergleiche bei Rechenfehler separat werten.",
        "felder": [
          {
            "id": "wert",
            "titel": "Ausbeute von U mit R in % · ganzzahlig",
            "soll": 72
          }
        ],
        "id": "A14-K04-d",
        "afb": "II",
        "be": 7,
        "ziel": "Zwei Anforderungen prüfen",
        "minuten": 16
      },
      {
        "titel": "Sind alle Dimere gleich aktiv?",
        "bezug": "23",
        "frage": "Prüfe mit M2 und M3 quantitativ die Hypothese, dass jedes Dimer wie in K arbeitet und alles übrige Protein inaktiv ist. Vergleiche U, N und R.",
        "hinweis": "Berechne zuerst die Dimer-Masse in jeder Fraktion und verwende die spezifische Aktivität von K.",
        "loesung": "K liefert 1000 U / 10,0 mg = 100 U/mg Dimer. Damit wären für U 6,0 · 0,90 · 100 U = 540 U, für N 4,0 · 0,20 · 100 U = 80 U und für R 4,0 · 0,80 · 100 U = 320 U zu erwarten. Beobachtet werden 480, 40 und 240 U. Die Hypothese überschätzt alle drei Werte. Ein Dimer kann beispielsweise eine verzogene Tasche tragen. Die Daten beweisen diese Ursache nicht.",
        "raster": [
          [
            1,
            "Referenzwert"
          ],
          [
            3,
            "Je zutreffende Prognose 1 BE"
          ],
          [
            1,
            "Vergleich mit Beobachtungen"
          ],
          [
            1,
            "Urteil und mögliche Ursache"
          ]
        ],
        "alternative": "Über gemessene Aktivität je mg Dimer erhält man rund 88,9, 50 und 75 U/mg. Das führt zum selben Urteil.",
        "felder": [],
        "id": "A14-K04-e",
        "afb": "II",
        "be": 6,
        "ziel": "Dimerhypothese widerlegen",
        "minuten": 14
      },
      {
        "titel": "Ein Störstoff oder ein Strukturproblem?",
        "bezug": "123",
        "frage": "Ein löslicher Stoff könnte den Umsatz reversibel hemmen, ohne Dimeranteil oder Sondensignal zu verändern. Plane mit M1, M2 und M3 einen Versuch, der diesen Fall von einer verformten Tasche in R trennt. Ein Filter hält das Enzym vollständig zurück und lässt den vermuteten Hemmstoff passieren. Gib Kontrollen, erwartete Muster und eine verbleibende Grenze an. Zeige auch, woran du einen Effekt des Waschens selbst erkennen würdest.",
        "hinweis": "Übertrage das Filtrat auf frisches Enzym. Prüfe getrennt, ob die Taschenzahl pro Dimer und der Umsatz zusammenpassen.",
        "loesung": "R aufteilen. Einen Teil unbehandelt lassen, den anderen durch wiederholten Pufferaustausch am Filter von kleinen Stoffen befreien. K gleich behandeln. Parallel gleiche Mengen frisches K mit R-Filtrat oder Kontrollfiltrat aus K versetzen. Volumen, pH, Temperatur, Substrat und Enzymmasse angleichen. Aktivität sowie Dimeranteil messen, zusätzlich Sondensignal auf die Dimer-Masse beziehen.\n\nBei einem reversiblen freien Hemmstoff verliert frisches K mit R-Filtrat Aktivität, gewaschenes R gewinnt sie pro Dimer zurück, die Taschenzahl pro Dimer bleibt normal.\n\nBei stabil verformten Taschen wirkt das Filtrat nicht, R bleibt auch nach Waschen schwach und zeigt weniger passende Taschen pro Dimer.\n\nEin Mischbefund ist möglich. Der Waschschritt könnte selbst die Faltung verändern, daher auch unbehandelte Ansätze und Dimeranteile vergleichen. Verliert auch gewaschenes K gegenüber unbehandeltem K Aktivität, verändert bereits die Behandlung den Vergleich. Ein Ansatz ohne Enzym erfasst ein Signal des Filtrats selbst.",
        "raster": [
          [
            2,
            "Teilung und Pufferaustausch mit Kontrollbehandlung"
          ],
          [
            1,
            "Filtratübertrag mit Kontrolle"
          ],
          [
            1,
            "Konstante Bedingungen"
          ],
          [
            1,
            "Aktivität und Sonde je Dimer-Masse"
          ],
          [
            2,
            "Vorhersage für Hemmung mit Übertrag und Erholung"
          ],
          [
            1,
            "Vorhersage bei Formänderung"
          ],
          [
            1,
            "Aussagegrenze"
          ]
        ],
        "alternative": "Auch eine kontrollierte Verdünnungsreihe mit Rückzugabe des Filtrats ist möglich. Bei begründet verändertem Versuchsaufbau die zugehörigen Prognosen prüfen.",
        "felder": [],
        "id": "A14-K04-f",
        "afb": "III",
        "be": 9,
        "ziel": "Ursachen experimentell trennen",
        "minuten": 22
      }
    ],
    "ziel": "Verknüpfe Aktivität, Proteinmasse und Strukturmessungen, um eine Rückgewinnung zu beurteilen."
  },
  {
    "id": "K05",
    "titel": "Der violette Extrakt",
    "frage": "Belegen zwei Farbtests intaktes Protein?",
    "kapitel": "A08, A09, A12, A13",
    "situation": "Ein Anbieter bewirbt einen rot gefärbten Pflanzenextrakt E mit dem Satz „Zwei positive Tests beweisen unser intaktes, aktives Protein.“ Der Extrakt könnte auch kurze Peptide oder freie Aminosäuren enthalten. Das Prüflabor trennt Farbvergleich und Messung.",
    "material": [
      {
        "titel": "Ein möglicher Bindungsausschnitt",
        "text": "In einem Rechenmodell besitzt ein Peptid H₂L vor der Metallbindung die Nettoladung null. Zwei innere –C(=O)–NH– Gruppen können unter Mitwirkung von Cu²⁺ je ein Proton abgeben. Beide entstehenden N-Donoren derselben Kette koordinieren an ein Cu²⁺. Alle übrigen Kontakte des Metallions seien durch neutrale Partner besetzt. Die Ladungen der Endgruppen –NH₃⁺ und –COO⁻ gleichen sich im Modell aus. Hier wird nur die Protonenabgabe an den beiden Amidgruppen betrachtet. Wasserliganden und ihr Austausch werden in der formalen Bilanz ausgeblendet. Für die Bilanz nimmt jedes OH⁻ ein abgegebenes Proton auf. H₂L steht für die ganze Kette. Die Bilanz beschreibt ein vereinfachtes Modell.",
        "tabelle": [
          [
            "Stelle",
            "Form vor Kontakt"
          ],
          [
            "Aminoende",
            "–NH₃⁺"
          ],
          [
            "Inneres Amid",
            "–C(=O)–NH–"
          ],
          [
            "Nach Protonenabgabe",
            "–C(=O)–N⁻–"
          ]
        ],
        "bild": null,
        "quelle": "Eigener Modellausschnitt nach dem Bindungsprinzip in PMID 6250848. Keine Strukturmessung an E."
      },
      {
        "titel": "Zwei getrennte Probenreihen",
        "text": "Gleiche Endvolumina, Zeiten und Temperaturen innerhalb jeder Reihe. Ninhydrin nach Erwärmen, Biuret mit stabilisiertem alkalischem Kupfer(II)-Reagenz. Wasser dient als Blindprobe. Die intakte Referenz P besitzt zugängliche primäre Aminogruppen. H ist ihr vollständiges Hydrolysat aus freien primären α-Aminosäuren. E ohne Farbreagenz ist unter beiden Vergleichsbedingungen rot. Eine Färbung gilt nur dann als erkennbar, wenn sie sich im Vergleich mit dem passenden Blindansatz sichtbar abhebt. Die Sichtgrenze kann sich mit der Eigenfarbe ändern.",
        "tabelle": [
          [
            "Ansatz",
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
            "P",
            "blauviolett",
            "violett"
          ],
          [
            "H",
            "blauviolett",
            "blau"
          ],
          [
            "E",
            "rotviolett",
            "rotviolett"
          ]
        ],
        "bild": null,
        "quelle": "Eigene Beobachtungsreihe. Farben gelten für die gewählten Gehalte und Reagenzien."
      },
      {
        "titel": "Aufstockung im Biuret-Test",
        "text": "Absorbanz bei 545 nm, dimensionslos. A ist der Messwert nach Abzug des Reagenzienblindwerts. F erfasst separat die Eigenfarbe in passender kupferfreier Matrix. Nutzsignal S = A − F. Gleiche Endvolumina und gleiche Extraktmenge in beiden E-Ansätzen. +P bedeutet jeweils denselben Zusatz der Referenz. Die Wiederfindung ist der Signalzuwachs in E geteilt durch den in Wasser, angegeben in Prozent. Nur 90 bis 110 % erlauben hier die Nutzung der Wasserkalibrierung. Die Geräteantwort ist linear. Eine Größentrennung mit Vergleichsstandards und ein spezifischer Funktionstest für P stehen ebenfalls zur Verfügung.",
        "tabelle": [
          [
            "Ansatz",
            "A",
            "F"
          ],
          [
            "Wasser",
            "0,00",
            "0,00"
          ],
          [
            "Wasser + P",
            "0,30",
            "0,00"
          ],
          [
            "E",
            "0,42",
            "0,32"
          ],
          [
            "E + P",
            "0,60",
            "0,32"
          ]
        ],
        "bild": null,
        "quelle": "Eigene Modellangaben"
      }
    ],
    "teile": [
      {
        "titel": "Zwei Nachweisreaktionen",
        "bezug": "2",
        "frage": "Beschreibe für M2 beide Reagenzbedingungen, die Befunde bei Wasser und P und die jeweils angesprochene Struktur.",
        "hinweis": "Gib für jede Spalte den Ausgangsvergleich und die Zielfarbe getrennt an.",
        "loesung": "Nach Erwärmen mit Ninhydrin bleibt Wasser farblos, P wird blauviolett. Zugängliche primäre Aminogruppen können diesen Farbstoff liefern. Beim alkalischen Cu(II)-Test ist der Blindansatz blau und P violett. Geeignete Gruppen der Peptidkette wirken an der Komplexbildung mit Cu²⁺ mit.",
        "raster": [
          [
            2,
            "Je Reagenz samt Bedingung 1 BE"
          ],
          [
            2,
            "Je Vergleich Wasser und P 1 BE"
          ],
          [
            2,
            "Je passender Strukturbezug 1 BE"
          ]
        ],
        "alternative": "Auch die Bezeichnung Biuret-Reagenz mit Angabe der alkalischen Kupferlösung genügt.",
        "felder": [],
        "id": "A14-K05-a",
        "afb": "I",
        "be": 6,
        "ziel": "Nachweisbedingungen zuordnen",
        "minuten": 12
      },
      {
        "titel": "Woher stammt das Paar?",
        "bezug": "1",
        "frage": "Beschreibe an M1 das Prinzip der koordinativen Bindung. Gib Metallion, Zahl der beteiligten Peptidliganden, Zahl ihrer dargestellten Kontakte, Pfeilrichtung und die Verfügbarkeit eines freien Paars am –NH₃⁺ an.",
        "hinweis": "Zähle Molekül und Kontaktstellen getrennt.",
        "loesung": "Ein freies Elektronenpaar eines Donoratoms wird zum gemeinsamen Bindungspaar mit dem Akzeptor Cu²⁺. Ein Peptidligand stellt zwei N-Kontakte. Jeder Herkunftspfeil läuft von einem N zum Cu²⁺. Das vierbindige N des protonierten Aminoendes hat kein freies Elektronenpaar.",
        "raster": [
          [
            1,
            "Gemeinsames Paar von einem Partner"
          ],
          [
            1,
            "Cu²⁺ als Akzeptor"
          ],
          [
            1,
            "Ein Peptid"
          ],
          [
            1,
            "Zwei Kontakte"
          ],
          [
            1,
            "N → Cu"
          ],
          [
            1,
            "Kein freies Paar am –NH₃⁺"
          ]
        ],
        "alternative": "Zweizähniger Peptidligand gibt Zahl und Art der dargestellten Kontakte gebündelt an.",
        "felder": [],
        "id": "A14-K05-b",
        "afb": "I",
        "be": 6,
        "ziel": "Teilchen und Kontakte zählen",
        "minuten": 12
      },
      {
        "titel": "Ein Modell bilanzieren",
        "bezug": "1",
        "frage": "Formuliere mit M1 die gekoppelte formale Reaktion mit OH⁻. Erläutere die Ladungsbilanz und den Unterschied zwischen neutralem Amid-N und deprotoniertem Amid-N. Kennzeichne, was die Bilanz über den realen Farbkomplex offenlässt.",
        "hinweis": "Ergänze H₂L + Cu²⁺ + … OH⁻ → [CuL] + … H₂O. Prüfe an den zwei inneren N-Atomen, wo die Protonen fehlen.",
        "loesung": "H₂L + Cu²⁺ + 2 OH⁻ → [CuL] + 2 H₂O im verkürzten Modell. Zwei Protonen weniger ergeben L²⁻. Zusammen mit Cu²⁺ folgt Ladung null, ebenso links mit zwei OH⁻. Cu bleibt in Stufe +II. Im neutralen Amid ist das freie Paar am N über die Gruppe delokalisiert und für einen N-Kontakt weniger verfügbar. Nach Deprotonierung hat N in der gezeichneten Grenzform zwei freie Paare und kann eines zur Koordination beitragen. Die beiden gezeichneten Kontakte legen weder alle Partner am Metall noch die räumliche Anordnung des realen Komplexes fest.",
        "raster": [
          [
            2,
            "Reaktionspartner und Bilanz mit zwei Wasser"
          ],
          [
            1,
            "Ladung L²⁻"
          ],
          [
            1,
            "Gesamtladung und Cu-Stufe"
          ],
          [
            1,
            "Delokalisierung"
          ],
          [
            1,
            "Donorpaar in der deprotonierten Form und Modellgrenze"
          ]
        ],
        "alternative": "Zwei Teilgleichungen mit Deprotonierung und anschließender Bindung sind gleichwertig. Die Bilanz beschreibt allein M1.",
        "felder": [],
        "id": "A14-K05-c",
        "afb": "II",
        "be": 6,
        "ziel": "Formale Ladungen bilanzieren",
        "minuten": 14
      },
      {
        "titel": "Was bleibt nach Abzug der Eigenfarbe?",
        "bezug": "3",
        "frage": "Ermittle die vier Nutzsignale und die Wiederfindung aus M3. Beurteile die Wasserkalibrierung und erkläre, warum die Farbkorrektur allein das Problem nicht löst.",
        "hinweis": "Vergleiche die Zuwächse durch P, nicht die Signale der beiden aufgestockten Ansätze direkt.",
        "loesung": "S beträgt für Wasser 0,00, für Wasser + P 0,30, für E 0,42 − 0,32 = 0,10 und für E + P 0,60 − 0,32 = 0,28. Der Zusatz erhöht das Signal in E nur um 0,18, in Wasser um 0,30. Wiederfindung = 0,18/0,30 · 100 % = 60 %. Der Wert liegt unter 90 %. Die Wasserkalibrierung ist hier unzulässig. Ein konstanter Farbbeitrag wurde entfernt, aber die Matrix verändert auch die Antwort auf den Zusatz.",
        "raster": [
          [
            2,
            "Je zwei Nutzsignale 1 BE"
          ],
          [
            2,
            "Je Zuwachs 1 BE"
          ],
          [
            1,
            "Wiederfindung"
          ],
          [
            1,
            "Vergleich mit Akzeptanzfenster"
          ],
          [
            1,
            "Additive Farbe gegenüber veränderter Antwort"
          ]
        ],
        "alternative": "Da F je Paar konstant ist, liefert auch die Differenz der A-Werte den Zuwachs. Bei falschem Einzelwert folgerichtigen Quotienten anerkennen.",
        "felder": [
          {
            "id": "wert",
            "titel": "Wiederfindung in % · ganzzahlig",
            "soll": 60
          }
        ],
        "id": "A14-K05-d",
        "afb": "II",
        "be": 7,
        "ziel": "Matrixeinfluss prüfen",
        "minuten": 16
      },
      {
        "titel": "Hydrolyse als Gegenprobe",
        "bezug": "12",
        "frage": "Erkläre die Befunde für H im Vergleich zu P mit M1 und M2. Formuliere den lokalen Hydrolyseschritt in neutraler Schreibweise und grenze die Aussage einer blauen Biuret-Probe ein.",
        "hinweis": "Welche Gruppe entsteht bei jeder Spaltung zusätzlich? Welcher Zusammenhang der Bindungsstellen geht verloren?",
        "loesung": "–C(=O)–NH– + H₂O → –COOH + H₂N–. Die terminalen Striche stehen für die verbleibenden organischen Reste. P hat bereits freie Aminogruppen. H hat nach vollständiger Hydrolyse viele freie Aminogruppen und reagiert ebenfalls blauviolett mit Ninhydrin. H fehlen die Peptidgruppen für die in M1 skizzierte Anordnung. Im Biuret-Test bleibt H wie Glycin blau. Das schließt andere Cu-Kontakte oder Signale unter der Sichtgrenze nicht aus.",
        "raster": [
          [
            2,
            "Hydrolyse mit Wasser und Endgruppen"
          ],
          [
            1,
            "P mit freien Gruppen"
          ],
          [
            1,
            "H mit freien Gruppen"
          ],
          [
            1,
            "Wegfall der Peptidstellen"
          ],
          [
            1,
            "Aussagegrenze des negativen Farbvergleichs"
          ]
        ],
        "alternative": "Auch ein ausgeglichenes Dipeptidbeispiel ist geeignet.",
        "felder": [],
        "id": "A14-K05-e",
        "afb": "II",
        "be": 6,
        "ziel": "Hydrolyse mit Farbe verknüpfen",
        "minuten": 14
      },
      {
        "titel": "Gutachten für die Deklaration",
        "bezug": "123",
        "frage": "Beurteile die Werbeaussage anhand von M1, M2 und M3. Entwickle eine kontrollierte Prüfstrategie, die freie Aminosäuren, kurze Peptide und funktionsfähiges P unterscheiden kann. Lege fest, welcher Befund die Aussage stützen würde und was offenbliebe. Erkläre, wie du einen unauffälligen Farbtest in einer Fraktion absicherst.",
        "hinweis": "Ordne jeder Behauptung eine eigene Evidenz zu. Ein Farbumschlag hat eine andere Aussagekraft als eine Trennung oder ein Funktionstest.",
        "loesung": "Die Kontrollen zeigen die erwarteten Farben. E wirkt in beiden Reihen rotviolett, doch die rote Matrix überlagert die Farben. Selbst ein gesichertes Ninhydrinsignal könnte von freien Aminosäuren oder Peptidenden stammen. Das positive Restsignal im Cu-Test bei schlechter Wiederfindung beweist weder P noch genau die Anordnung aus M1. Auch kürzere Peptide können reagieren.\n\nE mit Glycin, einem bekannten kurzen Peptid und nativem P als getrennten Größenstandards auftrennen. Die Auflösung an einem Standardgemisch prüfen. Fraktionen gegen passende Blindwerte und einen P-Zusatz testen. Die kleinen Fraktionen mit Ninhydrin und Biuret vergleichen, bei Überlappung weiter trennen.\n\nIn der P-Fraktion den spezifischen Umsatz mit nativem P und inaktiviertem P vergleichen. Gleiche Größe und reproduzierbare Aktivität oberhalb des Negativwerts stützen aktives P. Koelution oder Veränderungen außerhalb der aktiven Stelle bleiben möglich. Die Werbung geht über die Befunde hinaus. Für jede unauffällige Fraktion einen zweiten Anteil mit wenig passender Referenz nahe der geprüften Sichtgrenze versetzen. Bleibt auch dieser farblich unauffällig, kann die Probe das Signal verdecken. Sonst lautet der Befund höchstens „unter diesen Bedingungen nicht nachgewiesen“. Für kurze Peptide auch einen Vergleich vor und nach Hydrolyse einbeziehen, da etwa ein Dipeptid im Biuret-Test unauffällig bleiben kann.",
        "raster": [
          [
            1,
            "Kontrollen und Eigenfarbe"
          ],
          [
            1,
            "Mehrdeutiges Ninhydrin"
          ],
          [
            1,
            "Cu-Signal mit Matrixgrenze"
          ],
          [
            1,
            "Keine eindeutige Komplexstruktur"
          ],
          [
            2,
            "Trennung mit drei Standards und Auflösungskontrolle"
          ],
          [
            1,
            "Fraktionsvergleich mit Blindwert und kleinem Kontrollzusatz"
          ],
          [
            1,
            "Funktion mit Positiv- und Negativkontrolle"
          ],
          [
            1,
            "Urteil mit verbleibender Grenze"
          ]
        ],
        "alternative": "Andere validierte Trennungen mit passenden Referenzen sind zulässig. Keine Zahlenkorrektur allein aus einer einzelnen Aufstockung verlangen.",
        "felder": [],
        "id": "A14-K05-f",
        "afb": "III",
        "be": 9,
        "ziel": "Werbeaussage prüfen",
        "minuten": 22
      }
    ],
    "ziel": "Prüfe, ob die Eigenfarbe des Extrakts und seine Wirkung auf die Messung ein Urteil über das Protein erlauben."
  },
  {
    "id": "K06",
    "titel": "Der vertauschte Peptidstandard",
    "frage": "Welche Sequenz gehört auf das Etikett?",
    "kapitel": "A01–A03, A08, A09, A13",
    "situation": "Zwei Etiketten für Referenzstoffe haben sich gelöst. Im Schrank stehen ein lineares Tetrapeptid und ein über seine Enden geschlossener Viererring. Beide enthalten dieselben vier Bausteine. Eine Probe Z soll neu beschriftet werden. Auch die Leserichtung der Sequenz ist wichtig.",
    "material": [
      {
        "titel": "Bausteinkarten",
        "text": "Die vollständige Hydrolyse ergibt gleiche Stoffmengen der vier Stoffe in der Tabelle. Jeder kommt pro Molekül genau einmal vor. Alle chiralen Bausteine haben L-Konfiguration. Schreibe freie Bausteine als H₂N–CH(R)–COOH. Nutze gerundete molare Massen in g/mol mit C = 12, H = 1, N = 14 und O = 16. Es gibt nur gewöhnliche Peptidbindungen zwischen Amino- und Carboxygruppen des Rückgrats. Die Seitenketten bleiben unverändert.",
        "tabelle": [
          [
            "Kürzel",
            "Name",
            "R"
          ],
          [
            "Gly",
            "Glycin",
            "H"
          ],
          [
            "Ala",
            "Alanin",
            "–CH₃"
          ],
          [
            "Ser",
            "Serin",
            "–CH₂OH"
          ],
          [
            "Val",
            "Valin",
            "–CH(CH₃)₂"
          ]
        ],
        "bild": null,
        "quelle": "Eigene Auswahl, für die Aufgabe ganzzahlig gerundete Atommassen nach CIAAW, Abridged Standard Atomic Weights, H, C, N und O."
      },
      {
        "titel": "Zwei unabhängige Befunde",
        "text": "Die molare Masse der ungeladenen Probe Z beträgt im Rundungsmodell 314 g/mol. Ein Endgruppentest markiert selektiv freie primäre Aminoenden. Die Reagenzienkontrolle ist negativ, die lineare Vergleichsprobe positiv und Z negativ. Bei vollständiger Hydrolyse einer zweiten Portion werden aus 62,8 mg Z alle Bausteine verlustfrei freigesetzt. Die lineare Referenz hat dieselbe Stoffmengenkonzentration wie Z. Ein mit dieser Referenz versetzter Anteil von Z reagiert positiv.",
        "tabelle": [
          [
            "Kandidat",
            "Verknüpfung"
          ],
          [
            "L",
            "offene Kette"
          ],
          [
            "R",
            "letzter Rest mit erstem verknüpft"
          ]
        ],
        "bild": null,
        "quelle": "Eigene Modellangaben"
      },
      {
        "titel": "Gerichtete Fragmente",
        "text": "Bei Teilhydrolyse bleiben einige benachbarte Reste als Dipeptide verbunden. Ein Verfahren liest diese vom freien Amino- zum freien Carboxyende. Es gibt keine Umlagerung. Ein fehlender Eintrag bedeutet keinen sicheren Ausschluss. Für den Ring wird die Folge ab Gly in Richtung der Peptidbindungen geschrieben. Andere Startpunkte ändern den Ring nicht. Zur Kontrolle kann man nach genau einer Spaltung alle linearen Tetrapeptide getrennt lesen. Jede der vier Bindungen ist grundsätzlich spaltbar. Nur für den Kontrollversuch nach Einfachspaltung gilt folgende Modellgrenze. Ab 5,0 % Stoffmengenanteil eines Rings in der Ausgangsprobe wird seine Viererfolge mit Gly am N-Ende sicher erfasst, sofern die Kontrollen im selben Gemischtyp gelingen.",
        "tabelle": [
          [
            "Nachweis",
            "Reihenfolge N → C"
          ],
          [
            "Fragment 1",
            "Gly–Ala"
          ],
          [
            "Fragment 2",
            "Ser–Val"
          ]
        ],
        "bild": null,
        "quelle": "Eigene Modellangaben"
      }
    ],
    "teile": [
      {
        "titel": "Stereochemische Karte",
        "bezug": "1",
        "frage": "Stelle L-Serin aus M1 in der Fischer-Projektion dar. Nenne die Seitenkettenfunktion. Beschreibe, warum weder Glycin noch das verzweigte C der Valin-Seitenkette ein weiteres Stereozentrum liefert.",
        "hinweis": "Ordne zuerst COOH und den Rest senkrecht an. Vergleiche am fraglichen C jeweils alle vier Bindungspartner.",
        "loesung": "Am Kreuz des L-Serins steht das zentrale C mit –COOH oben und –CH₂OH unten, –NH₂ links und H rechts. Die waagerechten Bindungen zeigen nach vorn. Die Seitenkette besitzt eine Hydroxygruppe. Glycin hat zwei gleiche H-Atome am zentralen C. Das verzweigte C des Valinrests trägt zwei gleiche Methylgruppen. Beide Stellen scheiden daher aus.",
        "raster": [
          [
            1,
            "COOH und CH₂OH senkrecht richtig"
          ],
          [
            1,
            "NH₂ links und H rechts"
          ],
          [
            1,
            "Zentrales C mit vier korrekt angeschlossenen Einfachbindungen"
          ],
          [
            1,
            "Hydroxygruppe"
          ],
          [
            1,
            "Zwei H bei Gly"
          ],
          [
            1,
            "Zwei Methylgruppen im Valinrest"
          ]
        ],
        "alternative": "Um 180° in der Papierebene gedrehte Projektionen sind gleichwertig.",
        "felder": [],
        "id": "A14-K06-a",
        "afb": "I",
        "be": 6,
        "ziel": "Stereozentren prüfen",
        "minuten": 12
      },
      {
        "titel": "Eine Verknüpfung",
        "bezug": "13",
        "frage": "Formuliere mit M1 und M3 die formale Bildung von Fragment 1 aus freien Bausteinen mit Halbstrukturformeln. Gib die Peptidgruppe und die beiden Enden an.",
        "hinweis": "Die Leserichtung beginnt am freien Aminoende. Zeige das kleine zweite Produkt.",
        "loesung": "H₂N–CH₂–COOH + H₂N–CH(CH₃)–COOH → H₂N–CH₂–C(=O)–NH–CH(CH₃)–COOH + H₂O. Die Peptidgruppe ist –C(=O)–NH–. Das N-Ende liegt bei Gly, das C-Ende bei Ala. Dies ist eine Kondensationsbilanz und beschreibt keinen spontanen Syntheseweg in Wasser.",
        "raster": [
          [
            1,
            "Edukte"
          ],
          [
            2,
            "Produktgerüst und richtige Richtung"
          ],
          [
            1,
            "Wasser"
          ],
          [
            1,
            "Peptidgruppe"
          ],
          [
            1,
            "Beide Enden"
          ]
        ],
        "alternative": "Die räumliche Konfiguration muss in der Kondensationsbilanz nicht erneut eingezeichnet werden.",
        "felder": [],
        "id": "A14-K06-b",
        "afb": "I",
        "be": 6,
        "ziel": "Dipeptid aufbauen",
        "minuten": 12
      },
      {
        "titel": "Molekülmasse und Kettenform",
        "bezug": "12",
        "frage": "Berechne aus M1 beide möglichen molaren Massen in M2 und ordne Z zu. Erkläre den unabhängigen Endgruppenbefund und seine Grenze.",
        "hinweis": "Zähle Verknüpfungen, nicht Bausteine. Berücksichtige beim Ringschluss eine weitere Kondensation.",
        "loesung": "Aus C₂H₅NO₂, C₃H₇NO₂, C₃H₇NO₃ und C₅H₁₁NO₂ folgen 75, 89, 105 und 117 g/mol, zusammen 386 g/mol. L hat drei Bindungen und damit 386 − 3 · 18 = 332 g/mol. R hat vier und damit 386 − 4 · 18 = 314 g/mol. Z passt zum Ring. Dort fehlt ein freies Aminoende. Die Kontrollen stützen das Testergebnis. Außerhalb dieser Auswahl könnte auch ein blockiertes Ende negativ reagieren. Der Zusatz in Z spricht gegen eine vollständige Unterdrückung der Reaktion durch die Probe. Ein sehr kleiner Anteil offener Ketten könnte dennoch unentdeckt bleiben.",
        "raster": [
          [
            1,
            "Bausteinmassen mit Ansatz"
          ],
          [
            1,
            "Summe"
          ],
          [
            1,
            "Lineare Bilanz"
          ],
          [
            1,
            "Ringbilanz und Zuordnung"
          ],
          [
            1,
            "Test mit Kontrollen"
          ],
          [
            1,
            "Aussagegrenze"
          ]
        ],
        "alternative": "Auch direkte Summenformeln nach Wasserabzug gelten. Falsche Einzelmasse bei sonst korrekter Bilanz einmal werten.",
        "felder": [
          {
            "id": "wert",
            "titel": "Molare Masse von L in g/mol · ganzzahlig",
            "soll": 332
          }
        ],
        "id": "A14-K06-c",
        "afb": "II",
        "be": 6,
        "ziel": "Ring und Kette unterscheiden",
        "minuten": 14
      },
      {
        "titel": "Wasseraufnahme",
        "bezug": "12",
        "frage": "Berechne für die zweite Portion aus M2 die Stoffmenge jedes Produkts, die aufgenommene Wassermasse und die Gesamtmasse der trockenen freien Aminosäuren. Kontrolliere die Bilanz unabhängig mit M1. Verwende für diesen Auftrag die Ringform.",
        "hinweis": "Das Öffnen des Rings ist bereits eine Hydrolyse, obwohl noch keine Einzelbausteine frei sein müssen.",
        "loesung": "n(Z) = 0,0628 g / (314 g/mol) = 0,000200 mol. Pro Baustein entstehen 0,200 mmol, zusammen 0,800 mmol. Vier Bindungen pro Ring verbrauchen 0,800 mmol Wasser. Mit 18 mg/mmol folgen 14,4 mg Wasser und 62,8 + 14,4 = 77,2 mg Produkte. Die direkte Summe lautet 0,200 mmol · (75 + 89 + 105 + 117) mg/mmol = 77,2 mg. Salze oder anhaftendes Lösungsmittel gehören nicht zur Modellmasse.",
        "raster": [
          [
            1,
            "Umrechnung und Stoffmenge Z"
          ],
          [
            1,
            "Je 0,200 mmol"
          ],
          [
            1,
            "Vier Hydrolysen"
          ],
          [
            1,
            "Wassermenge"
          ],
          [
            1,
            "Wassermasse"
          ],
          [
            1,
            "Gesamtmasse"
          ],
          [
            1,
            "Unabhängige Produktbilanz"
          ]
        ],
        "alternative": "Alternativ die Einzelmassen 15,0, 17,8, 21,0 und 23,4 mg addieren. Bei einer falschen Zahl von Spaltungen den korrekten Gegenweg separat werten.",
        "felder": [],
        "id": "A14-K06-d",
        "afb": "II",
        "be": 7,
        "ziel": "Massenbilanz schließen",
        "minuten": 16
      },
      {
        "titel": "Aus zwei Paaren wird ein Ring",
        "bezug": "23",
        "frage": "Leite aus M3 für den Ring aus M2 die Sequenz ab. Gib alle vier gerichteten Nachbarschaften an. Erkläre, weshalb eine zyklische Verschiebung und eine Umkehr unterschiedliche Folgen für die Identifikation haben.",
        "hinweis": "Zeichne Gly → Ala → … . Setze den zweiten Block so ein, dass am Schluss ein einziger Ring mit genau einem Nachfolger je Rest entsteht.",
        "loesung": "Gly wird von Ala gefolgt und Ser von Val. Die beiden Blöcke müssen in einem einzigen Ring verbunden sein. Ala führt daher zu Ser und Val zurück zu Gly. Die gerichteten Paare sind Gly–Ala, Ala–Ser, Ser–Val und Val–Gly. Das Etikett lautet cyclo(Gly–Ala–Ser–Val). Ein Start bei Ser ergäbe dieselben Kanten. Bei Umkehr folgte auf Gly dagegen Val, im Widerspruch zu Fragment 1.",
        "raster": [
          [
            2,
            "Beide belegten Richtungen"
          ],
          [
            1,
            "Beide ergänzten Kanten"
          ],
          [
            1,
            "Eindeutige Ringnotation"
          ],
          [
            1,
            "Startpunkt beliebig"
          ],
          [
            1,
            "Umkehr mit Gegenbeispiel"
          ]
        ],
        "alternative": "Auch ein gerichteter Kreis ist eindeutig. Ein konsequenter Richtungsfehler entwertet nicht zusätzlich die korrekte Verknüpfungslogik.",
        "felder": [],
        "id": "A14-K06-e",
        "afb": "II",
        "be": 6,
        "ziel": "Gerichtete Fragmente verbinden",
        "minuten": 14
      },
      {
        "titel": "Ein möglicher Mischstandard",
        "bezug": "123",
        "frage": "Das Labor zieht die Annahme einer einheitlichen Probe zurück. Es könnten zwei Ringsequenzen mit der Zusammensetzung aus M1 gemischt sein. Zeige mit zwei konkreten Ringen, wie M2 und beide Positivbefunde in M3 auch ohne den Ring aus e zustande kämen. Plane mit der Einfachspaltung aus M3 einen Unterscheidungstest mit konkreten Prognosen und einer Nachweisgrenze. Vergleiche ein Gemisch aus gleichen Stoffmengen mit einem Zusatz von nur 2,0 % eines zweiten Rings.",
        "hinweis": "Verteile die beiden beobachteten Paare auf zwei verschiedene Moleküle. Nutze anschließend Bruchstücke, die die Reihenfolge aller vier Reste verraten.",
        "loesung": "Ring U = cyclo(Gly–Ala–Val–Ser) enthält Gly–Ala, Ring V = cyclo(Gly–Ser–Val–Ala) enthält Ser–Val. Beide haben vier Bindungen, 314 g/mol, kein freies Aminoende und das gleiche vollständige Hydrolysat. Die zwei Positivbefunde müssen also nicht aus derselben Kette stammen.\n\nNach genau einer Spaltung die linearen Viererketten trennen und vollständig sequenzieren. Mit bekannten Ringen die Öffnung vor Gly und die Erfassung beider Varianten prüfen.\n\nIn der Teilmenge mit Gly am N-Ende liefert der einheitliche Ring Gly–Ala–Ser–Val, das Gemisch Gly–Ala–Val–Ser und Gly–Ser–Val–Ala. Andere Öffnungen zyklisch auf Gly umschreiben.\n\nZwei verschiedene zyklische Folgen belegen ein Gemisch. Eine einzelne Folge schließt einen Zusatz unter der Nachweisgrenze oder eine seltene Öffnung nicht aus. Prüfe mit einem Leeransatz auf Verschleppung und mit bekannten Mischungen an der 5,0-%-Grenze, ob auch die schwächere Folge erscheint. Bei gleichen Stoffmengen sind beide Folgen sicher zu erwarten. Bei 2,0 % kann die zweite Folge sichtbar sein, ihr Ausbleiben schließt den Zusatz aber nicht aus.",
        "raster": [
          [
            2,
            "Zwei passende andere Ringe"
          ],
          [
            1,
            "Jeweilige Herkunft der Fragmente"
          ],
          [
            1,
            "Gleiche Masse und Endgruppen"
          ],
          [
            1,
            "Einfachspaltung und Sequenzlesen"
          ],
          [
            1,
            "Geeignete Kontrolle"
          ],
          [
            2,
            "Prognosen für Reinstoff und Gemisch"
          ],
          [
            1,
            "Vergleich von 50 % und 2,0 % mit der Nachweisgrenze"
          ]
        ],
        "alternative": "Auch der vollständige Vergleich aller zyklisch normierten Öffnungsprodukte ist möglich. Andere Anfangsreste sind zulässig. Prognosen zum eigenen Ring aus e folgerichtig werten.",
        "felder": [],
        "id": "A14-K06-f",
        "afb": "III",
        "be": 9,
        "ziel": "Gemischhypothese testen",
        "minuten": 22
      }
    ],
    "ziel": "Bestimme Kettenform und Leserichtung aus mehreren Befunden und prüfe, ob auch ein Gemisch dazu passt."
  }
];
