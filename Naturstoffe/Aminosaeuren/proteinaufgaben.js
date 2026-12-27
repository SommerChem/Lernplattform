'use strict';

const proteinAufgaben = [
  {
    "titel": "Welches Ende liegt links?",
    "frage": "Du vergleichst zwei Ketten anhand ihrer Primärstruktur. Rekonstruiere den Beginn zweier Globinketten.",
    "material": [
      "2DN2 · Die Liste läuft von Position 4 zurück zu Position 1. Kette A zeigt Pro–Ser–Leu–Val, Kette B Thr–Leu–His–Val. Position 1 trägt jeweils das freie N-Ende."
    ],
    "felder": [
      {
        "id": "wert",
        "titel": "b) Erste abweichende Position",
        "soll": 2
      }
    ],
    "teile": [
      {
        "frage": "Gib beide Abschnitte in der üblichen Leserichtung an.",
        "hinweis": "Welchen Eintrag liest du zuerst, wenn du am freien Aminoende beginnst?",
        "loesung": "Die Liste läuft rückwärts. Vom N-Ende aus liest man für A Val–Leu–Ser–Pro und für B Val–His–Leu–Thr. Die Abschnitte setzen sich jeweils Richtung C-Ende fort."
      },
      {
        "frage": "Bestimme die erste Abweichung und ordne sie einer Strukturebene zu.",
        "hinweis": "Vergleiche gleiche Positionsnummern.",
        "loesung": "Auf Val 1 folgt in A Leu 2, in B His 2. Die unterschiedliche Abfolge betrifft bereits die Primärstruktur."
      },
      {
        "frage": "Beurteile die Aussage, das gemeinsame Val belege dieselbe räumliche Faltung.",
        "hinweis": "Welche Informationen fehlen über die restliche Kette?",
        "loesung": "Ein übereinstimmender Rest legt weder die übrige Sequenz noch die Kontakte fest. Ähnliche Faltungen sind möglich. Zum Nachweis müsste man die räumlichen Verläufe der ganzen Ketten vergleichen."
      }
    ],
    "id": "A10-01"
  },
  {
    "titel": "Drei Drehachsen",
    "frage": "Du erklärst, wie ebene Peptidgruppen eine Schraube bilden können. Prüfe ein Modell aus starren Plättchen.",
    "material": [
      "Ein inneres Kettenstück lautet –NH–CH(R)–C(=O)–NH–CH(R′)–. Achse I liegt zwischen dem ersten N und CH, II zwischen CH und Carbonyl-C, III zwischen Carbonyl-C und dem folgenden N."
    ],
    "felder": [
      {
        "id": "wert",
        "titel": "a) Am stärksten gehemmte Drehung",
        "soll": "III",
        "optionen": [
          [
            "I",
            "I"
          ],
          [
            "II",
            "II"
          ],
          [
            "III",
            "III"
          ]
        ]
      }
    ],
    "teile": [
      {
        "frage": "Benenne die am stärksten gehemmte Drehachse und begründe die Wahl.",
        "hinweis": "Wo kann sich das freie Elektronenpaar des N mit dem Carbonylsystem überlappen?",
        "loesung": "III ist die Peptidbindung. Die Delokalisierung des freien Elektronenpaars am Amid-N verleiht C–N partiellen Doppelbindungscharakter. Verdrehen verringert die Überlappung."
      },
      {
        "frage": "Erläutere, wie aus annähernd ebenen Peptidgruppen eine Helix entstehen kann.",
        "hinweis": "Welche beiden Achsen können die Orientierung aufeinanderfolgender Ebenen ändern?",
        "loesung": "Drehungen um I und II ändern die relative Lage benachbarter Peptidebenen. Wiederholen sich geeignete Winkel, windet sich die Kette schraubenförmig. Dabei bleibt jede Peptidgruppe annähernd planar."
      },
      {
        "frage": "Korrigiere den Modellfehler „An I und II sind alle Winkelkombinationen gleich günstig“.",
        "hinweis": "Denke an das Volumen der Seitenketten.",
        "loesung": "Atome beanspruchen Raum. Bei manchen Kombinationen kommen sich Rückgrat oder Seitenketten zu nahe. Abstoßung macht diese Lagen ungünstig. Geeignete Winkel erlauben zusätzlich stabilisierende Wechselwirkungen, etwa zwischen C=O und H–N."
      }
    ],
    "id": "A10-02"
  },
  {
    "titel": "Welches Paar gehört zur Helix?",
    "frage": "Du erkennst das wiederkehrende Muster am Rückgrat. Prüfe ein Modell der α-Helix von Ubiquitin.",
    "material": [
      "Im Helixmuster liegt dem Carbonyl-O eines Restes die N–H-Gruppe vier Positionen weiter in Richtung C-Ende gegenüber. Der Ausschnitt umfasst die Reste 23 bis 34.",
      "Zur Wahl stehen die Rückgratgruppen der Reste 26, 27 und 28. Der Abstand vom O des Restes 23 zum Rückgrat-N von 27 beträgt rund 300 pm. Die H-Atome fehlen im Modell."
    ],
    "felder": [
      {
        "id": "partner",
        "titel": "b) Partner von Rest 23",
        "soll": 27
      }
    ],
    "teile": [
      {
        "frage": "Benenne die beiden Gruppen, die eine Wasserstoffbrücke ausbilden, und ordne Donor und Akzeptor zu.",
        "hinweis": "Welche Gruppe trägt das beteiligte H?",
        "loesung": "Die N–H-Gruppe des Rückgrats ist der Donor, das Carbonyl-O mit freien Elektronenpaaren der Akzeptor. Das Muster lautet C=O···H–N."
      },
      {
        "frage": "Ordne dem Carbonyl-O von Rest 23 den passenden Partner zu. Begründe deine Wahl.",
        "hinweis": "Folge der Kette in Richtung zunehmender Nummern.",
        "loesung": "23 + 4 = 27. Die N–H-Gruppe im Rückgrat von Rest 27 liegt dem O von Rest 23 gegenüber. Die Seitenkette von Rest 27 ist an diesem Muster nicht beteiligt."
      },
      {
        "frage": "Beurteile, ob eine einzige Abstandsangabe bereits eine ganze Helix belegt.",
        "hinweis": "Was müsste sich entlang der Kette wiederholen?",
        "loesung": "Der Abstand passt zu einer Wasserstoffbrücke. Die Lage des H-Atoms und damit die Ausrichtung sind offen. Eine Helix erkennt man an der wiederholten räumlichen Anordnung, etwa auch für 24 und 28, und am schraubenförmigen Kettenverlauf."
      }
    ],
    "id": "A10-03-helix"
  },
  {
    "titel": "Pfeile im Faltblatt",
    "frage": "Markiere die beiden benachbarten Stränge I und II in deiner Skizze. Zeichne die N→C-Pfeile in Richtung steigender Restnummern. Vergleiche ihre Laufrichtung.",
    "material": [
      "Die Zahlen gehören zu einer einzigen Ubiquitinkette."
    ],
    "felder": [
      {
        "id": "wert",
        "titel": "a) Richtung von III",
        "soll": "abwärts",
        "optionen": [
          [
            "aufwärts",
            "aufwärts"
          ],
          [
            "abwärts",
            "abwärts"
          ]
        ]
      }
    ],
    "teile": [
      {
        "frage": "Zeichne alle fünf N→C-Pfeile in Blattreihenfolge.",
        "hinweis": "Starte mit I. Übernimm bei gleicher Richtung den vorherigen Pfeil.",
        "loesung": "Von 10 zu 17 geht es in I aufwärts, von 1 zu 7 in II abwärts. Beide laufen antiparallel. Im Fünfermodell gilt I ↑, II ↓, III ↓, IV ↑, V ↓. III folgt II, dann wechselt die Richtung zweimal."
      },
      {
        "frage": "Ordne X und Y den Strangpaaren zu und vergleiche die Laufrichtungen.",
        "hinweis": "Welche Paarung enthält die Reste 4 und 67?",
        "loesung": "X liegt zwischen II (3) und I (15). Beide laufen antiparallel. Y liegt zwischen II (4) und III (67). Beide laufen parallel. In beiden Fällen können Wasserstoffbrücken zwischen Peptidgruppen benachbarter Stränge derselben Kette entstehen."
      },
      {
        "frage": "Erkläre, weshalb die Zahlenfolge 10, 1, 64, 40, 48 kein Fehler in der Sequenz ist.",
        "hinweis": "Verfolge gedanklich zuerst das Band und dann eine Querlinie durch das Blatt.",
        "loesung": "Die Zahlen bezeichnen Stranganfänge in räumlicher Blattreihenfolge. Entlang der Kette folgen die Anfänge 1, 10, 40, 48 und 64. Schleifen und weitere Abschnitte führen entfernte Sequenzbereiche zusammen."
      }
    ],
    "id": "A10-04",
    "abbildung": {
      "svg": "<svg viewBox=\"0 0 250 156\" aria-hidden=\"true\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"41\" y=\"29\" width=\"68\" height=\"122\" rx=\"14\"/><rect x=\"141\" y=\"29\" width=\"68\" height=\"122\" rx=\"14\"/><path d=\"M75 61V118 M175 61V118\"/></g><text x=\"75\" y=\"14\">I</text><text x=\"175\" y=\"14\">II</text><text x=\"75\" y=\"46\">17</text><text x=\"175\" y=\"46\">1</text><text x=\"75\" y=\"134\">10</text><text x=\"175\" y=\"134\">7</text></svg>",
      "alt": "Zwei benachbarte Stränge. Links I mit 17 oben und 10 unten. Rechts II mit 1 oben und 7 unten.",
      "legende": "Ausschnitt aus dem Faltblatt · links I, rechts II."
    },
    "stufe": {
      "ab": 0,
      "feld": true,
      "titel": "Wahlauftrag · Fünf Stränge im Modell mit Prüffeld",
      "material": [
        "Blattfolge von links nach rechts · I (10–17), II (1–7), III (64–72), IV (40–45), V (48–50). III läuft wie II. IV und V wechseln jeweils gegenüber ihrem linken Nachbarn die Richtung.",
        "Rückgratkontakt X verbindet 3 und 15, Kontakt Y verbindet 4 und 67."
      ]
    }
  },
  {
    "titel": "Wie halten zwei Seitenketten zusammen?",
    "frage": "Du ordnest einen Seitenkettenkontakt der richtigen Ebene zu. Prüfe, was die gestrichelte Linie im Modell belegt.",
    "material": [
      "In einer Ubiquitinkette liegen das O einer Asp-Seitenkette und das N einer Lys-Seitenkette rund 290 pm auseinander. Die Linie markiert ihren Abstand. Nimm –COO⁻ und –NH₃⁺ an. H-Atome sind ausgeblendet."
    ],
    "felder": [
      {
        "id": "ebene",
        "titel": "a) Ebene der Gesamtfaltung",
        "soll": "Tertiärstruktur",
        "optionen": [
          [
            "Primärstruktur",
            "Primärstruktur"
          ],
          [
            "Sekundärstruktur",
            "Sekundärstruktur"
          ],
          [
            "Tertiärstruktur",
            "Tertiärstruktur"
          ],
          [
            "Quartärstruktur",
            "Quartärstruktur"
          ]
        ]
      }
    ],
    "teile": [
      {
        "frage": "Ordne die Gesamtfaltung dieser Kette einer Strukturebene zu. Begründe.",
        "hinweis": "Zähle die beteiligten Ketten.",
        "loesung": "Die Anordnung aller Abschnitte und Seitenketten einer einzelnen Kette beschreibt ihre Tertiärstruktur. Zwei beteiligte Reste ergeben noch keine zwei Untereinheiten."
      },
      {
        "frage": "Erläutere den Kontakt bei angenommenem –COO⁻ und –NH₃⁺.",
        "hinweis": "Liegen die beiden Gruppen im Rückgrat oder an den Resten?",
        "loesung": "Carboxylat und Ammonium tragen entgegengesetzte Ladungen. Die Nähe ist mit einer anziehenden ionischen Wechselwirkung der Seitenketten vereinbar. Beide Reste gehören zu Kette A, daher ist dies ein möglicher Beitrag zur Tertiärstruktur."
      },
      {
        "frage": "Beurteile, ob damit zusätzlich eine Wasserstoffbrücke nachgewiesen ist.",
        "hinweis": "Welche Information fehlt über die N–H-Gruppe?",
        "loesung": "Eine N–H-Gruppe kann als Donor und das Carboxylat-O als Akzeptor wirken. Die O···N-Distanz ist damit vereinbar. Ohne die Richtung der N–H-Bindung ist die passende Ausrichtung aber nicht belegt. Die Linie zeigt auch keine kovalente Bindung."
      }
    ],
    "id": "A10-05-kontakt"
  },
  {
    "titel": "Zwei Schwefelatome reichen nicht",
    "frage": "Du unterscheidest eine kovalente Brücke von bloßer Nähe. Vergleiche zwei synthetische Ketten in einem Gedankenversuch.",
    "material": [
      "X enthält ausschließlich zwei Cys als Schwefelträger, Y ausschließlich zwei Met. Bei X verschwinden nach milder Oxidation beide freien Thiolgruppen. Die Masse eines einzelnen Kettenmoleküls sinkt um etwa zwei H-Atommassen. Die Zahl der Peptidbindungen bleibt gleich.",
      "Seitenketten zum Vergleich · Cys –CH₂–SH und Met –CH₂–CH₂–S–CH₃."
    ],
    "felder": [
      {
        "id": "wert",
        "titel": "b) Zahl abgegebener Elektronen pro gebildeter Brücke",
        "soll": 2
      }
    ],
    "teile": [
      {
        "frage": "Vergleiche die relevanten Seitenketten von Cys und Met.",
        "hinweis": "Suche in beiden Seitenketten eine S–H-Bindung.",
        "loesung": "Cys trägt –CH₂–SH, Met die Thioethergruppe in –CH₂–CH₂–S–CH₃. Nur Cys besitzt hier ein Thiol. Zwei Met liefern daher nicht auf demselben Weg eine Disulfidbrücke."
      },
      {
        "frage": "Formuliere die Oxidationshalbreaktion mit R und R′ für die beiden Kettenbereiche.",
        "hinweis": "Gleiche erst H, dann die Ladung aus.",
        "loesung": "R–SH + HS–R′ → R–S–S–R′ + 2 H⁺ + 2 e⁻. Zwei H-Atome fehlen im Produktmolekül. Zwei Elektronen gleichen die beiden positiven Ladungen aus. Der Elektronenakzeptor gehört zur zweiten Halbreaktion."
      },
      {
        "frage": "Deute die Befunde und grenze eine Verknüpfung zweier Ketten ab.",
        "hinweis": "Wie groß wäre ein Produkt aus zwei gleich langen Ketten?",
        "loesung": "Thiolbilanz und Masse passen zu einer kovalenten S–S-Brücke innerhalb von X. Sie schränkt die Faltung einer Kette ein. Ein kovalentes Dimer hätte ungefähr die doppelte Kettenmasse. Eine Brücke zwischen Untereinheiten könnte deren Zusammenhalt sichern. In beiden Fällen bleibt die Zahl der Peptidbindungen gleich."
      }
    ],
    "id": "A10-06"
  },
  {
    "titel": "Ein Protein, vier Ketten",
    "frage": "Du zählst die Ketten einer funktionsfähigen Einheit. Überprüfe die Beschriftung eines Hämoglobinmodells.",
    "material": [
      "Hämoglobin A · α-Ketten A und C mit je 141 Resten, β-Ketten B und D mit je 146 Resten. Je eine Hämgruppe, keine zyklischen Ketten. Eine Bildunterschrift behauptet „574 Reste, also 573 Peptidbindungen und acht Untereinheiten“.",
      "Das Bandmodell zeigt in B von Position 4 bis 16 eine α-Helix. In diesem Datensatz sind keine β-Faltblätter markiert."
    ],
    "felder": [
      {
        "id": "wert",
        "titel": "b) Peptidbindungen insgesamt",
        "soll": 570
      }
    ],
    "teile": [
      {
        "frage": "Bestimme die Zahl der Untereinheiten und der verschiedenen Kettentypen.",
        "hinweis": "Unterscheide eine Kette von einem an sie gebundenen Cofaktor.",
        "loesung": "A und C sind zwei α-Ketten, B und D zwei β-Ketten. Die biologische Einheit hat vier Proteinuntereinheiten aus zwei Typen. Die vier Hämgruppen sind Cofaktoren ohne eigene Peptidsequenz."
      },
      {
        "frage": "Prüfe die Bindungszahl auf zwei Wegen.",
        "hinweis": "Wie viele getrennte C-Enden besitzt das Tetramer?",
        "loesung": "2 · (141 − 1) + 2 · (146 − 1) = 280 + 290 = 570. Alternativ ergeben 2 · 141 + 2 · 146 = 574 Reste mit vier C-Enden 574 − 4 = 570. Für 573 müsste eine einzige durchgehende lineare Kette vorliegen."
      },
      {
        "frage": "Beurteile „Die β-Untereinheit besteht aus β-Faltblättern“ anhand der Strukturzuordnung.",
        "hinweis": "Welche Form hat der angegebene Abschnitt der β-Kette?",
        "loesung": "β bezeichnet den Globintyp. Der markierte Abschnitt ist eine α-Helix. Im Datensatz ist kein β-Faltblatt ausgewiesen. Der Kettenname legt die Sekundärstruktur nicht fest."
      }
    ],
    "id": "A10-07"
  },
  {
    "titel": "Welcher Rest passt in die Tasche?",
    "frage": "Du begründest, welche Seitenkette zur Umgebung passt. Prüfe eine Hypothese über das Innere eines wasserlöslichen Proteins.",
    "material": [
      "Eigenes Modell · In einer trockenen Tasche sitzt Leu zwischen Val und Ile. Eine Variante ersetzt Leu durch Ser, eine zweite durch Lys in der Form –NH₃⁺. Die Umgebung bleibt im ersten Vergleich starr. Es gibt dort keinen passenden polaren Partner.",
      "Seitenketten · Leu –CH₂–CH(CH₃)₂, Ser –CH₂–OH, Lys –(CH₂)₄–NH₃⁺. Val und Ile haben unpolare Kohlenwasserstoffreste."
    ],
    "felder": [
      {
        "id": "wert",
        "titel": "a) Seitenkette mit einer Hydroxygruppe",
        "soll": "Ser",
        "optionen": [
          [
            "Leu",
            "Leu"
          ],
          [
            "Ser",
            "Ser"
          ],
          [
            "Lys",
            "Lys"
          ]
        ]
      }
    ],
    "teile": [
      {
        "frage": "Ordne die drei möglichen Reste nach Art der Seitenkette ein.",
        "hinweis": "Betrachte nur den variablen Teil des Restes.",
        "loesung": "Leu hat eine unpolare Kohlenwasserstoffseite, Ser eine polare ungeladene –CH₂–OH-Gruppe und Lys hier eine positiv geladene Ammoniumgruppe am Ende seiner Kohlenstoffkette."
      },
      {
        "frage": "Erkläre, warum Leu unter den Annahmen günstig sein kann.",
        "hinweis": "Vergleiche Wasserzugang und unmittelbare Kontakte getrennt.",
        "loesung": "Dicht gepackte unpolare Gruppen ermöglichen viele London-Wechselwirkungen. Das Verbergen unpolarer Oberfläche verringert deren Kontakt mit Wasser. Ser verliert mögliche Wasserstoffbrücken mit Wasser, Lys zusätzlich günstige Hydratation der Ladung. Die starre Tasche bietet dafür keinen passenden Ausgleich."
      },
      {
        "frage": "Entwickle eine Gegenprobe zur Behauptung, Lys sei an jeder Position ungünstig.",
        "hinweis": "Welche zweite Position würdest du bei gleichem Lösungsmittel untersuchen?",
        "loesung": "Vergleiche Leu und Lys auch an einer wasserzugänglichen Position nahe einem Carboxylat. Halte pH, Temperatur und Salzgehalt konstant und vergleiche strukturell bestätigte Faltungen und deren Stabilität. Hydratation und eine mögliche Salzbrücke könnten Lys dort begünstigen. Ein solcher Befund widerlegte die allgemeine Aussage."
      }
    ],
    "id": "A10-08"
  },
  {
    "titel": "Wie viele Ketten bilden eine Einheit?",
    "frage": "Du prüfst die Zahl der Untereinheiten mit Messdaten. Entscheide, welche Teilchen zur biologischen Einheit gehören.",
    "material": [
      "Modellwerte bei gleichem pH und gleicher Temperatur. Jede einzelne Kette von P und Q hat die Masse 18 kDa. kDa ist hier die gemeinsame Masseneinheit. Es gibt keine zusätzlichen gebundenen Gruppen. In Lösung misst man für P bei zwei Konzentrationen jeweils (18 ± 1) kDa, für Q (72 ± 2) kDa.",
      "In einem Bild des Kristalls berühren sich zwei P-Ketten. Die dichte Packung im Kristall kann auch getrennte Moleküle in Kontakt bringen."
    ],
    "felder": [
      {
        "id": "wert",
        "titel": "a) Kettenzahl von Q nach der Massenbilanz",
        "soll": 4
      }
    ],
    "teile": [
      {
        "frage": "Ermittle die plausiblen Kettenzahlen aus den zentralen Messwerten.",
        "hinweis": "Bilde jeweils einen Quotienten mit der Einzelkettenmasse.",
        "loesung": "P ergibt 18 kDa / 18 kDa = 1, Q ergibt 72 kDa / 18 kDa = 4. Die Unsicherheiten reichen jeweils nicht bis zur nächsten ganzzahligen Kettenzahl."
      },
      {
        "frage": "Prüfe die Vermutung, dass P auch in Lösung überwiegend aus zwei zusammengehörenden Ketten besteht.",
        "hinweis": "Vergleiche die Masse zweier Ketten mit dem Messbereich in Lösung.",
        "loesung": "Zwei Ketten hätten 2 · 18 kDa = 36 kDa. Das liegt außerhalb von 17 bis 19 kDa. Die Daten sprechen in Lösung für einzelne Ketten. Die Berührung kann durch die dichte Packung im Kristall entstehen."
      },
      {
        "frage": "Prüfe die Behauptung, die Masse von Q belege dieselbe Quartärstruktur wie Hämoglobin.",
        "hinweis": "Welche räumliche Information geht bei der Massenmessung verloren?",
        "loesung": "Vier Ketten sind mit beiden Befunden vereinbar. Weder Kettentypen noch Orientierung oder Kontaktflächen folgen aus der Masse. Dafür braucht man Sequenzdaten und räumliche Daten der biologischen Einheit, etwa einen Strukturvergleich mit 2DN2."
      }
    ],
    "id": "A10-09"
  },
  {
    "titel": "Was zeigt die gestrichelte Linie?",
    "frage": "Du trennst in einer Bildlegende Beobachtung und Deutung. Redigiere eine Abbildungslegende für ein Fachposter.",
    "material": [
      "1UBQ · In Ansicht X sieht man nur ein Band. Y zeigt Rückgrat-O von Phe 4 und Rückgrat-N von Leu 67 in 2,82 Å Abstand. Z zeigt die Seitenketten von Asp 52 und Lys 27. H-Atome fehlen. Der Entwurf lautet „Drei Ansichten derselben kovalenten Brücke zwischen zwei Ketten“.",
      "Alle Ausschnitte stammen aus derselben Kette A von Ubiquitin. Die Stränge 1–7 und 64–72 laufen parallel. Gestrichelte Linien verbinden die für eine Abstandsmessung ausgewählten Atome. 1 Å = 100 pm."
    ],
    "felder": [
      {
        "id": "wert",
        "titel": "a) Ansicht für den Seitenkettenvergleich",
        "soll": "Z",
        "optionen": [
          [
            "X",
            "X"
          ],
          [
            "Y",
            "Y"
          ],
          [
            "Z",
            "Z"
          ]
        ]
      }
    ],
    "teile": [
      {
        "frage": "Ordne X, Y und Z je eine prüfbare Aussage zu.",
        "hinweis": "Unterscheide Bandverlauf, Rückgrat und Seitenkette.",
        "loesung": "X zeigt die Faltung einer Kette. Y zeigt die räumliche Nähe zweier Rückgratgruppen in parallelen Strängen. Z zeigt den möglichen ionischen Kontakt der Seitenketten bei passender Protonierung."
      },
      {
        "frage": "Erkläre, warum die große Differenz der Restnummern in Y mit einer Sekundärstruktur vereinbar ist.",
        "hinweis": "Welche Ordnung wiederholt sich quer zu den Strängen?",
        "loesung": "67 − 4 = 63 Sequenzschritte trennen die Reste. Die gefaltete Kette führt die Abschnitte 1–7 und 64–72 nebeneinander. Regelmäßige Rückgratkontakte zwischen den Strängen stabilisieren ein Faltblatt, auch wenn sie in der Sequenz weit auseinanderliegen."
      },
      {
        "frage": "Verfasse eine belastbare Ersatzlegende mit Aussagegrenze.",
        "hinweis": "Nenne Datensatz, Kette, Art des Abstands und eine fehlende Information.",
        "loesung": "„Ubiquitin 1UBQ, Kette A. Das Band zeigt die Gesamtfaltung. Der O···N-Abstand von 2,82 Å passt zu einer Wasserstoffbrücke im Blatt. Asp 52 und Lys 27 können über entgegengesetzte Ladungen wechselwirken. Die Linien markieren Abstände. H-Lagen und Protonierungszustände sind nicht direkt ablesbar.“ Beide Paare liegen innerhalb derselben Kette und belegen keine kovalente Querverknüpfung."
      }
    ],
    "id": "A10-10"
  }
];
