'use strict';

const stereoAufgaben = [
  {
    "id": "A02-01",
    "titel": "Vier Bindungen abzählen",
    "frage": "Du prüfst, ob vier Bindungen auch zu vier verschiedenen Gruppen führen.",
    "teile": [
      {
        "frage": "Nenne für Glycin (links) und Alanin (rechts) alle vier Gruppen am C-Atom neben der Carboxygruppe. Führe jedes H an diesem C einzeln auf.",
        "hinweis": "Schreibe auch das zweite H in CH₂ einzeln auf.",
        "loesung": "Glycin trägt NH₂, COOH, H und H. Alanin trägt NH₂, COOH, H und CH₃. Die beiden C-haltigen Gruppen unterscheiden sich in ihren weiteren Bindungspartnern."
      },
      {
        "frage": "Erkläre, bei welchem Molekül das zentrale Kohlenstoffatom ein stereogenes Zentrum ist.",
        "hinweis": "Zähle verschiedene Gruppen, nicht nur verschiedene Elementsymbole.",
        "loesung": "Bei Alanin sind alle vier Substituenten verschieden. Ihre tetraedrische Anordnung ermöglicht zwei nicht deckungsgleiche Spiegelbilder. Bei Glycin sind zwei Plätze mit H besetzt. Ein Vertauschen dieser H-Atome erzeugt dieselbe Struktur."
      }
    ],
    "felder": [
      {
        "id": "ergebnis",
        "titel": "Molekül mit stereogenem Zentrum",
        "optionen": [
          [
            "Glycin",
            "Glycin"
          ],
          [
            "Alanin",
            "Alanin"
          ],
          [
            "Beide",
            "Beide"
          ]
        ],
        "soll": "Alanin"
      }
    ],
    "material": [
      "Vergleiche H₂N–CH₂–COOH mit H₂N–CH(CH₃)–COOH."
    ]
  },
  {
    "id": "A02-02",
    "titel": "Wann ändert sich die Verknüpfung?",
    "frage": "Du unterscheidest eine andere Verknüpfung von einer anderen räumlichen Anordnung.",
    "teile": [
      {
        "frage": "Vergleiche P/Q und P/T nach Summenformel und Bindungsnachbarschaft.",
        "hinweis": "Nummeriere das Carboxy-C als C1 und suche das an N gebundene C.",
        "loesung": "Alle drei haben C₃H₇NO₂. In P und Q sitzt NH₂ an C2, die Bindungsnachbarschaften sind gleich. In T sitzt NH₂ an C3. Damit unterscheidet sich die Konstitution von P und T."
      },
      {
        "frage": "Ordne beiden Paaren einen Isomeriebegriff zu und begründe.",
        "hinweis": "Prüfe zuerst die Konstitution und erst dann die räumliche Anordnung.",
        "loesung": "P und Q sind Enantiomere und damit Stereoisomere. Sie haben dieselbe Konstitution und sind nicht deckungsgleiche Spiegelbilder. P und T sind Konstitutionsisomere. Eine Drehung oder Spiegelung kann die Aminogruppe nicht an ein anderes C-Atom binden."
      }
    ],
    "material": [
      "Probe P ist Alanin. Q ist sein räumliches Spiegelbild. Probe T hat die Formel H₂N–CH₂–CH₂–COOH."
    ]
  },
  {
    "id": "A02-03",
    "titel": "Ein Modell von der Rückseite ansehen",
    "frage": "Du verfolgst beim Drehen und Spiegeln auch die Tiefe der Gruppen.",
    "teile": [
      {
        "frage": "Gib für NH₂ und COOH die neue Lage samt Tiefe an.",
        "hinweis": "Verfolge einen Punkt links vor dem Bildschirm bei der halben Umdrehung.",
        "loesung": "NH₂ liegt rechts hinten. COOH bleibt oben, liegt jetzt aber vorn. Die Drehung kehrt links/rechts und vorn/hinten zugleich um, während die Höhe gleich bleibt."
      },
      {
        "frage": "Vergleiche das Ergebnis mit einer Spiegelung an einer senkrechten Ebene, die von vorn nach hinten verläuft.",
        "hinweis": "Welche Koordinate bleibt beim Spiegeln zusätzlich erhalten?",
        "loesung": "Diese Spiegelung vertauscht nur links und rechts. NH₂ läge rechts vorn und COOH oben hinten. Die Drehung liefert eine andere Ansicht desselben Alanins, die Spiegelung das andere Enantiomer."
      }
    ],
    "material": [
      "Ein Alaninmodell trägt links vorn NH₂ und rechts vorn H. COOH liegt oben hinten, CH₃ unten hinten. Drehe das Modell um 180° um die senkrechte Bildachse."
    ]
  },
  {
    "id": "A02-04",
    "titel": "Zwei benachbarte C-Atome in Serin",
    "frage": "Du prüfst jedes C-Atom einzeln, um ein stereogenes Zentrum zu finden.",
    "teile": [
      {
        "frage": "Prüfe das CH₂ und das CH jeweils auf ein stereogenes Zentrum.",
        "hinweis": "Ergänze die am C gebundenen H-Atome und betrachte jede Gruppe als Ganzes.",
        "loesung": "Das CH₂ trägt OH, die Gruppe CH(NH₂)–COOH und zweimal H. Es ist kein stereogenes Zentrum. Das CH trägt H, NH₂, COOH und CH₂OH. Diese vier Gruppen sind verschieden, deshalb ist dieses C stereogen."
      },
      {
        "frage": "Leite ab, wie viele Konfigurationen allein durch dieses Zentrum möglich sind.",
        "hinweis": "Fixiere zwei Gruppen und verteile die anderen beiden.",
        "loesung": "Bei festgehaltenen ersten beiden Gruppen gibt es zwei unterscheidbare Besetzungen der übrigen Plätze. Sie sind zueinander spiegelbildlich. Für Serin ergeben sich damit zwei Enantiomere."
      }
    ],
    "felder": [
      {
        "id": "ergebnis",
        "titel": "Zahl der Konfigurationen",
        "optionen": [
          [
            "1",
            "1"
          ],
          [
            "2",
            "2"
          ],
          [
            "4",
            "4"
          ]
        ],
        "soll": "2"
      }
    ],
    "material": [
      "Serin ist HO–CH₂–CH(NH₂)–COOH."
    ]
  },
  {
    "id": "A02-05",
    "titel": "Eine gedrehte Kopie erkennen",
    "frage": "Du zeigst durch Ausrichten, wann zwei Bilder dasselbe Molekül darstellen.",
    "teile": [
      {
        "frage": "Beschreibe einen überprüfbaren Befund, der zeigt, dass beide Ansichten dieselbe Konfiguration haben.",
        "hinweis": "Nutze „An NH₂ und COOH ausrichten“. Vergleiche danach auch die zwei übrigen Plätze.",
        "loesung": "Nach dem Ausrichten stehen NH₂ links vorn, COOH oben hinten, CH₃ unten hinten und H rechts vorn in beiden Bildern. Die Gruppen und ihre Tiefen stimmen gleichzeitig überein."
      },
      {
        "frage": "Beurteile die Aussage „Unterschiedliche Fotos beweisen unterschiedliche Konfigurationen“.",
        "hinweis": "Welche Veränderung am Modell genügte für das zweite Foto?",
        "loesung": "Schon eine starre Drehung verändert das Foto. Die gedrehte Kopie liefert ein Gegenbeispiel zur Aussage. Erst eine räumliche Zuordnung aller Gruppen und Bindungen erlaubt hier die Unterscheidung."
      }
    ],
    "material": [
      "Öffne im Modellvergleich „Alanin und seine gedrehte Kopie“. Die Gruppen stehen anfangs an unterschiedlichen Stellen im Bild."
    ]
  },
  {
    "id": "A02-06",
    "titel": "Zwei Gruppen reichen zum Ausrichten",
    "frage": "Du begründest am Modell, warum zwei übereinstimmende Gruppen noch keine Deckung beweisen.",
    "teile": [
      {
        "frage": "Protokolliere, welche Gruppen an den beiden anderen Plätzen stehen.",
        "hinweis": "Lies jeweils den unteren hinteren und den rechten vorderen Platz ab.",
        "loesung": "Unten hinten steht in der Referenz CH₃, im ausgerichteten Spiegelbild H. Rechts vorn steht in der Referenz H, im Spiegelbild CH₃. NH₂ und COOH decken sich."
      },
      {
        "frage": "Begründe, warum weiteres starres Drehen keine vollständige Deckung erzeugen kann.",
        "hinweis": "Welche Drehfreiheit bleibt, wenn zwei verschiedene, nicht parallele Bindungsrichtungen festliegen?",
        "loesung": "Liegen die beiden zentralen Kohlenstoffatome aufeinander, so legen die zwei nicht parallelen Richtungen zu NH₂ und COOH die Ausrichtung fest. Jede weitere wirksame Drehung würde mindestens eine dieser Richtungen ändern. Da H und CH₃ verschieden sind, bleibt vollständige Deckung unmöglich."
      }
    ],
    "material": [
      "Wähle im Modellvergleich Alanin und sein Spiegelbild. Richte beide an NH₂ und COOH aus."
    ]
  },
  {
    "id": "A02-07",
    "titel": "Eine Markierung am Glycin",
    "frage": "Du unterscheidest die Kennzeichnung am Modell von einer Änderung am Teilchen.",
    "teile": [
      {
        "frage": "Erläutere, was die Filzstiftmarkierung für die Chiralität des dargestellten Glycins bedeutet.",
        "hinweis": "Unterscheide die Kugel im Baukasten vom Atom, das sie darstellen soll.",
        "loesung": "Die Farbe macht eine Modellkugel verfolgbar. Beide Kugeln repräsentieren weiterhin gewöhnlichen Wasserstoff. Im dargestellten Glycin sind die beiden H chemisch gleichartig und das zentrale Kohlenstoffatom ist nicht stereogen."
      },
      {
        "frage": "Beurteile den Isotopenaustausch unter der Annahme, dass ²H an diesem Platz bleibt.",
        "hinweis": "Unterschiedliche Isotope lassen sich physikalisch unterscheiden.",
        "loesung": "Nach dem Austausch trägt das zentrale Kohlenstoffatom NH₂, COOH, ¹H und ²H. Die zwei Wasserstoffisotope sind unterscheidbar. Dadurch entstehen für das einfach deuterierte Molekül zwei spiegelbildliche Konfigurationen, obwohl die Elementfolge der Bindungspartner gleich ist."
      }
    ],
    "material": [
      "Zwei Modelle von Glycin tragen am zentralen Kohlenstoffatom je zwei H-Atome. Im ersten Versuch wird nur eine der H-Kugeln mit einem Filzstift markiert. Im zweiten Gedankenversuch ersetzt Deuterium (²H) eines der gewöhnlichen ¹H-Atome des Moleküls.",
      "Modellannahme · ¹H und ²H sind Isotope mit unterschiedlicher Masse. Sie zählen hier als verschiedene Substituenten."
    ]
  },
  {
    "id": "A02-08",
    "titel": "Zwei Zentren im selben Molekül",
    "frage": "Du prüfst an zwei vorgegebenen Zentren, ob ein vollständiges Spiegelbild vorliegt.",
    "teile": [
      {
        "frage": "Bestimme, welche Form das vollständige Spiegelbild von X ist.",
        "hinweis": "Eine Spiegelung betrifft die räumliche Anordnung an jedem Zentrum.",
        "loesung": "Z ist das Spiegelbild von X. Beide Zentren sind umgekehrt. Die unterschiedlichen Kettenenden COOH und CH₃ verhindern ein Vertauschen der beiden Zentren bei der Zuordnung."
      },
      {
        "frage": "Beurteile die Aussage „Alle Stereoisomere bilden Spiegelbildpaare miteinander“ am Paar X/Y.",
        "hinweis": "Vergleiche die Konfiguration an jedem einzelnen Zentrum.",
        "loesung": "X und Y haben die gleiche Konstitution und unterscheiden sich an C3, sind also Stereoisomere. C2 ist in beiden gleich. Y ist deshalb nicht das vollständige Spiegelbild von X. Solche Stereoisomere heißen Diastereomere."
      }
    ],
    "material": [
      "Bei Threonin, HOOC–CH(NH₂)–CH(OH)–CH₃, sind C2 und C3 stereogen. Von einer festgelegten Form X aus wird bei Y nur C3 umgekehrt. Bei Z werden C2 und C3 umgekehrt.",
      "Für diesen Vergleich gilt eine einfache Prüfhilfe. Im Spiegel kehrt sich die Anordnung an jedem Zentrum um. Die Kettenenden bleiben unterscheidbar."
    ]
  },
  {
    "id": "A02-09",
    "titel": "Drei Kontaktstellen in einer Bindetasche",
    "frage": "Du untersuchst, was die räumliche Passung in einem vereinfachten Modell aussagt.",
    "teile": [
      {
        "frage": "Sage die Passung für L-Alanin und sein Spiegelbild voraus. Begründe mit den drei Kontaktstellen.",
        "hinweis": "Richte erst NH₂ und COOH aus und suche danach CH₃.",
        "loesung": "L-Alanin kann alle drei Stellen gleichzeitig besetzen. Beim Spiegelbild legen NH₂ und COOH die Orientierung fest. Am verlangten CH₃-Platz liegt dann H, die dritte Bedingung scheitert."
      },
      {
        "frage": "Beurteile, ob sich aus der Passung allein die Bindungsstärke in einem Protein vorhersagen lässt.",
        "hinweis": "Welche Eigenschaften von Molekül und Umgebung fehlen im Taschenmodell?",
        "loesung": "Das Modell erklärt, wie eine chirale Umgebung zwischen Enantiomeren unterscheiden kann. Für eine Bindungsstärke fehlen unter anderem die Stärke der Wechselwirkungen, Beweglichkeit und Einflüsse des Lösungsmittels. Aus drei geometrischen Kontakten folgt kein Zahlenwert für die Bindung."
      }
    ],
    "material": [
      "Ein starres, chirales Taschenmodell fixiert das zentrale Kohlenstoffatom und verlangt die Richtungen der L-Alanin-Referenz für NH₂, COOH und CH₃. Das Modell bewertet nur geometrische Passung."
    ]
  },
  {
    "id": "A03-01",
    "titel": "Ein Kreuz räumlich lesen",
    "frage": "Du liest aus einem Kreuz die räumliche Anordnung und die Konfiguration ab.",
    "teile": [
      {
        "frage": "Nenne die beiden Bindungen, die zur betrachtenden Person zeigen.",
        "hinweis": "Lies die waagerechte Achse.",
        "loesung": "Die Bindungen vom zentralen Kohlenstoffatom zu H₂N links und zu H rechts zeigen nach vorn. Die Bindungen zu COOH oben und CH₃ unten weisen nach hinten."
      },
      {
        "frage": "Leite die D/L-Zuordnung aus der Zeichnung ab.",
        "hinweis": "Kontrolliere vor der Seite der Aminogruppe die beiden Enden der senkrechten Achse.",
        "loesung": "COOH steht oben und die Seitenkette CH₃ unten. In dieser Orientierung kennzeichnet die links stehende Aminogruppe L-Alanin."
      }
    ],
    "felder": [
      {
        "id": "ergebnis",
        "titel": "Konfiguration",
        "optionen": [
          [
            "D",
            "D"
          ],
          [
            "L",
            "L"
          ]
        ],
        "soll": "L"
      }
    ],
    "grafik": "L",
    "material": [
      "Die Zeichnung zeigt Alanin als Fischer-Projektion."
    ]
  },
  {
    "id": "A03-02",
    "titel": "Ein umgedrehtes Blatt",
    "frage": "Du richtest ein gedrehtes Kreuz vor der Zuordnung aus.",
    "teile": [
      {
        "frage": "Bringe das Kreuz durch eine zulässige Drehung des Blatts in die Ableselage.",
        "hinweis": "Welche Drehung hält die waagerechten Bindungen waagerecht?",
        "loesung": "Drehe das Blatt um 180°. COOH gelangt nach oben, CH₃ nach unten, NH₂ nach links und H nach rechts. Beide waagerechten Bindungen bleiben vorn, beide senkrechten hinten."
      },
      {
        "frage": "Benenne die Form und erkläre, warum ein sofortiges Ablesen von „rechts“ irreführt.",
        "hinweis": "Zu welcher vertikalen Orientierung gehört die Links-rechts-Regel?",
        "loesung": "Es ist L-Alanin. Das ursprüngliche Rechts bezog sich auf die Lage mit dem Rest oben. Die D/L-Regel für α-Aminosäuren setzt COOH oben und den Rest unten voraus."
      }
    ],
    "felder": [
      {
        "id": "ergebnis",
        "titel": "Form nach Ausrichtung",
        "optionen": [
          [
            "D",
            "D"
          ],
          [
            "L",
            "L"
          ]
        ],
        "soll": "L"
      }
    ],
    "grafik": "halb",
    "material": [
      "Das Fischer-Kreuz für Alanin hat CH₃ oben, COOH unten, H links und NH₂ rechts."
    ]
  },
  {
    "id": "A03-03",
    "titel": "Die Vierteldrehung überprüfen",
    "frage": "Du erklärst, warum eine Vierteldrehung beim erneuten Lesen die Aussage verändert.",
    "teile": [
      {
        "frage": "Gib die neuen Plätze für COOH und NH₂ an und vergleiche ihre Tiefen vor und nach dem erneuten Lesen.",
        "hinweis": "Markiere COOH und NH₂ mit zwei verschiedenen Farben. Drehe das Blatt und lies erst dann die Tiefe ab.",
        "loesung": "COOH wandert von oben nach rechts, NH₂ von links nach oben. Als neues Fischer-Kreuz gelesen, läge COOH jetzt vorn statt hinten, NH₂ hinten statt vorn."
      },
      {
        "frage": "Erkläre, warum eine echte räumliche Drehung des Modells um die Blickachse eine andere Bedeutung hat.",
        "hinweis": "Behalte bei der echten Drehung die Tiefe jedes einzelnen Atoms bei.",
        "loesung": "Beim Drehen des Modells um die Blickachse bleibt COOH hinten und NH₂ vorn. Beim erneuten Lesen als Kreuz wechseln alle vier Bindungen ihre Tiefe. Das entspricht einer Spiegelung an der Zeichenebene. So entsteht die entgegengesetzte Konfiguration."
      }
    ],
    "material": [
      "Eine Schülerin dreht ein Standard-Fischer-Kreuz von L-Alanin auf dem Blatt um 90° im Uhrzeigersinn und liest die neue Zeichnung erneut als Fischer-Kreuz."
    ]
  },
  {
    "id": "A03-04",
    "titel": "Vom Namen zur Zeichnung",
    "frage": "Du zeichnest zu einer D-Form die Projektion und das räumliche Bild.",
    "teile": [
      {
        "frage": "Ordne alle vier Substituenten eindeutig auf dem Kreuz an.",
        "hinweis": "Suche die Seitenkette mit ihrer eigenen OH-Gruppe.",
        "loesung": "Das zentrale Kohlenstoffatom liegt am Schnittpunkt. Oben steht COOH, unten CH₂OH, rechts NH₂ und links H. Die rechte Seite für NH₂ ergibt in dieser Orientierung D-Serin."
      },
      {
        "frage": "Überführe deine Zeichnung in eine dazu passende Keilstrichansicht.",
        "hinweis": "Behalte dieselbe Blickrichtung bei und übersetze die Achsen in Tiefenrichtungen.",
        "loesung": "Zeichne vom Schnittpunkt aus zwei nach außen breiter werdende volle Keile zu H links und NH₂ rechts. Gestrichelte Keile führen zu COOH oben und CH₂OH unten. Damit bleibt die Konfiguration beim Wechsel der Zeichensprache erhalten."
      }
    ],
    "material": [
      "Zeichne D-Serin als Fischer-Projektion. Verwende die ungeladene Form HO–CH₂–CH(NH₂)–COOH."
    ]
  },
  {
    "id": "A03-05",
    "titel": "Eine schräge Keilstrichansicht ausrichten",
    "frage": "Du richtest eine schräge Ansicht aus, ohne Gruppen zu vertauschen.",
    "teile": [
      {
        "frage": "Beschreibe eine räumliche Drehung, die zur Fischer-Ableselage führt.",
        "hinweis": "Prüfe zuerst, welche Keile gestrichelt sind. COOH soll am Ende oben stehen.",
        "loesung": "Die beiden gestrichelten Keile führen zu COOH und CH₃. Beide zeigen schon nach hinten. Drehe die Ansicht um die Blickachse so, dass COOH oben und CH₃ unten steht. Dabei bleiben die vollen Keile mit NH₂ und H vorn."
      },
      {
        "frage": "Zeichne das Fischer-Kreuz und benenne die Konfiguration.",
        "hinweis": "Welche volle Bindung erreicht nach der Drehung die rechte Seite?",
        "loesung": "Nach dem Ausrichten steht NH₂ rechts, H links, COOH oben und CH₃ unten. Diese Anordnung ergibt D-Alanin."
      }
    ],
    "felder": [
      {
        "id": "ergebnis",
        "titel": "Konfiguration",
        "optionen": [
          [
            "D",
            "D"
          ],
          [
            "L",
            "L"
          ]
        ],
        "soll": "D"
      }
    ],
    "grafik": "schraeg",
    "material": [
      "Die Keilstrichzeichnung zeigt Alanin. Verfolge beim Ausrichten die Bindung zur Aminogruppe."
    ]
  },
  {
    "id": "A03-06",
    "titel": "Zwei Vertauschungen verfolgen",
    "frage": "Du prüfst, wie sich zwei aufeinanderfolgende Vertauschungen auswirken.",
    "teile": [
      {
        "frage": "Benenne die Konfiguration nach der ersten Vertauschung.",
        "hinweis": "Bleibt die senkrechte Achse in diesem ersten Schritt unverändert?",
        "loesung": "COOH ist weiter oben, CH₃ unten, NH₂ liegt nun rechts. Der einmalige Platztausch kehrt die Konfiguration zu D-Alanin um."
      },
      {
        "frage": "Ordne die Endzeichnung zu und belege deine Antwort durch eine zulässige Drehung.",
        "hinweis": "Bringe COOH wieder nach oben.",
        "loesung": "Nach dem zweiten Tausch liegt COOH unten und NH₂ rechts. Eine 180°-Drehung bringt COOH nach oben und NH₂ nach links. Die Endzeichnung zeigt wieder L-Alanin. Zwei Platzvertauschungen erhalten insgesamt die Konfiguration."
      }
    ],
    "material": [
      "Starte bei L-Alanin in Standardprojektion. Vertausche zunächst NH₂ und H. Vertausche anschließend COOH und CH₃. Lies jede Zeichnung als Fischer-Projektion."
    ]
  },
  {
    "id": "A03-07",
    "titel": "Kann Glycin ein D-Präfix tragen?",
    "frage": "Du erkennst, wann die Zuordnung zu D oder L entfällt.",
    "teile": [
      {
        "frage": "Prüfe zuerst die stereochemische Voraussetzung für die Beschriftung.",
        "hinweis": "Vergleiche den unteren mit dem linken Substituenten.",
        "loesung": "Unten und links steht derselbe Substituent H. Das zentrale Kohlenstoffatom trägt nur drei verschiedene Gruppen. Glycin ist achiral und erhält an diesem Zentrum keine D/L-Zuordnung."
      },
      {
        "frage": "Korrigiere die Abbildungslegende so, dass sie die Zeichnung fachlich richtig erläutert.",
        "hinweis": "Welche Information vermittelt die Projektion auch ohne D/L-Zuordnung?",
        "loesung": "Eine mögliche Legende lautet „Glycin in ungeladener Schreibweise. Im Fischer-Kreuz liegen die waagerechten Bindungen vorn und die senkrechten hinten. Wegen der beiden gleichen H-Substituenten sind Bild und Spiegelbild deckungsgleich.“"
      }
    ],
    "felder": [
      {
        "id": "ergebnis",
        "titel": "Zulässige Beschriftung",
        "optionen": [
          [
            "D-Glycin",
            "D-Glycin"
          ],
          [
            "L-Glycin",
            "L-Glycin"
          ],
          [
            "Glycin",
            "Glycin"
          ]
        ],
        "soll": "Glycin"
      }
    ],
    "material": [
      "Ein Arbeitsblatt zeigt ein Kreuz mit COOH oben, H unten, NH₂ rechts und H links. Daneben steht „D-Glycin“."
    ]
  },
  {
    "id": "A03-08-projektion",
    "titel": "Vom Modell zum vollständigen Namen",
    "frage": "Du leitest aus einem räumlichen Modell eine Fischer-Projektion und einen Stoffnamen ab.",
    "teile": [
      {
        "frage": "Zeichne die Fischer-Projektion in Ableselage. Beschreibe, wie du die Ansicht ausrichtest.",
        "hinweis": "Verfolge die gestrichelten Keile. Drehe das räumliche Modell um die Blickachse, bis COOH oben liegt.",
        "loesung": "COOH liegt links hinten und Et rechts hinten. Drehe die räumliche Ansicht um 90° im Uhrzeigersinn. NH₂ bewegt sich von unten nach links und bleibt vorn. Im Kreuz stehen COOH oben, CH₂–CH₃ unten, NH₂ links und H rechts."
      },
      {
        "frage": "Benenne die Aminosäure systematisch mit D/L-Zuordnung. Erkläre, warum die Drehung hier erlaubt ist.",
        "hinweis": "Zähle das C der Carboxygruppe und beide C von Et mit. Was zeigt in der Ausgangszeichnung die Tiefe an?",
        "loesung": "COOH liefert C1, das CH mit NH₂ ist C2. Die Ethylgruppe liefert C3 und C4. NH₂ links ergibt L-2-Aminobutansäure. Die Tiefe wird beim Drehen der Keilzeichnung durch die Keile bewahrt. Erst nach dem Ausrichten übernimmt die Lage der Kreuzachsen diese Aufgabe."
      }
    ],
    "felder": [
      {
        "id": "form",
        "titel": "Konfiguration der gezeichneten Aminosäure",
        "optionen": [
          [
            "D",
            "D"
          ],
          [
            "L",
            "L"
          ]
        ],
        "soll": "L"
      }
    ],
    "material": [
      "Das Modell zeigt eine unverzweigte Aminosäure. Et steht für –CH₂–CH₃. Die Keile geben die räumliche Lage an."
    ],
    "grafik": "ethyl"
  },
  {
    "id": "A03-09-probe",
    "titel": "Zwei Zeichnungen für Cystein",
    "frage": "Du prüfst eine Zeichnung, indem du sie in ein räumliches Modell zurückübersetzt.",
    "teile": [
      {
        "frage": "Überführe beide Kreuze in Keilstrichansichten mit COOH oben. Gib jeweils auch die Tiefe an.",
        "hinweis": "Drehe beide Blätter zuerst um eine halbe Umdrehung. Welche Bindungen werden zu vollen Keilen?",
        "loesung": "Nach 180° liegen in beiden Ansichten COOH oben und CH₂SH unten an gestrichelten Keilen nach hinten. An den vorderen vollen Keilen stehen in I links NH₂ und rechts H, in II links H und rechts NH₂."
      },
      {
        "frage": "Beurteile die Behauptung, beide Zeichnungen zeigten nur verschiedene Ansichten des Modells. Belege die Zuordnung mit einer Gegenprobe.",
        "hinweis": "Richte COOH und CH₂SH gleichzeitig aus. Was bleibt an den beiden anderen Plätzen?",
        "loesung": "Nur I passt zum Modell und zeigt L-Cystein. Bei gleicher Lage der beiden hinteren Bindungen bleiben in II die vorderen Gruppen vertauscht. Es ist D-Cystein. Als Gegenprobe ergibt die Spiegelung von I an der senkrechten Achse genau II. Eine starre Drehung allein genügt nicht."
      }
    ],
    "felder": [
      {
        "id": "kreuz",
        "titel": "Welche Zeichnung passt zum Modell?",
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
            "beide",
            "beide"
          ]
        ],
        "soll": "I"
      }
    ],
    "material": [
      "Ein Modell zeigt bei COOH oben hinten und CH₂SH unten hinten die Aminogruppe links vorn.",
      "Kreuz I · oben CH₂SH, unten COOH, links H, rechts NH₂.",
      "Kreuz II · oben CH₂SH, unten COOH, links NH₂, rechts H."
    ]
  },
  {
    "id": "A03-10",
    "titel": "Was steht auf dem Probenetikett?",
    "frage": "Du trennst Messdaten von einer Aussage über die Struktur.",
    "teile": [
      {
        "frage": "Entscheide, welche Kennzeichen du allein aus den Angaben an die Proben schreiben kannst.",
        "hinweis": "Trenne das beobachtete Messvorzeichen von der Anordnung der Gruppen am Stereozentrum.",
        "loesung": "Die rechtsdrehende Probe darf (+), die linksdrehende (−) tragen. Bei identischen Messbedingungen, Konzentrationen und Schichtlängen ergeben reine Enantiomere entgegengesetzte Drehwinkel gleichen Betrags. Welcher Probe D oder L zukommt, bleibt mit diesen Angaben offen."
      },
      {
        "frage": "Für die rechtsdrehende Probe wird zusätzlich eine Standardprojektion mit NH₂ links gesichert. Ordne nun beide Proben zu.",
        "hinweis": "Nutze den neuen Strukturbeleg zusammen mit der Angabe, dass ein reines Enantiomerenpaar vorliegt.",
        "loesung": "Unter den angegebenen Bedingungen gehört das positive Vorzeichen zur nun als L identifizierten Probe. Die andere Probe ist ihr Spiegelbild D und trägt hier (−). Die Zuordnung verknüpft zwei unabhängige Befunde in diesem Fall und begründet keine allgemeine Vorzeichenregel."
      }
    ],
    "material": [
      "Zwei reine Alanin-Enantiomere werden unter identischen Bedingungen gemessen. Die eine Probe dreht die Polarisationsebene nach rechts, die andere nach links. Die Strukturzuordnung der beiden Proben ist zunächst unbekannt."
    ]
  },
  {
    "id": "A03-11",
    "titel": "Ein Übertragungsprotokoll prüfen",
    "frage": "Du findest in einem Protokoll den ersten Fehler und prüfst deine Korrektur.",
    "teile": [
      {
        "frage": "Ermittle die erste fehlerhafte Übertragung und korrigiere die Folgeschritte.",
        "hinweis": "Vergleiche die Position derselben Gruppe in I und II bei unveränderter Blickrichtung.",
        "loesung": "Schon II ist falsch. Die räumliche Ansicht in I ist für das Fischer-Kreuz ausgerichtet. Deshalb muss NH₂ rechts bleiben und H links. Die korrekte Schlussfolgerung in III lautet D-Alanin. Die Bezeichnung L passt nur zur falsch übertragenen Zeichnung."
      },
      {
        "frage": "Entwirf eine unabhängige Gegenprobe für den Darstellungswechsel.",
        "hinweis": "Überlege, wie eine zweite Person allein mit der Endzeichnung die Ausgangsstruktur wiederherstellen kann.",
        "loesung": "Eine zweite Person baut das Kreuz zurück in ein Tetraeder: Senkrechte Bindungen zeigen nach hinten, waagerechte nach vorn. Sie richtet an COOH und CH₃ aus und prüft dann zusätzlich, ob NH₂ und H auf der jeweils richtigen Seite und vorn liegen. Mit der korrigierten Zeichnung stimmen alle vier Plätze mit I überein."
      }
    ],
    "material": [
      "Im Laborheft steht für dieselbe Probe: I. „COOH oben und CH₃ unten zeigen nach hinten. NH₂ rechts und H links zeigen nach vorn.“ II. „Fischer-Kreuz: COOH oben, CH₃ unten, NH₂ links, H rechts.“ III. „Ergebnis L.“"
    ]
  }
];
