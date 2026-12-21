'use strict';

const denaturierungsAufgaben = [
  {
    "titel": "Was steht im Beobachtungsprotokoll?",
    "frage": "Du trennst den sichtbaren Befund von der Erklärung. Prüfe drei Einträge zu einer farblosen Eiklarlösung.",
    "material": [
      "Eigener Modellversuch · Gleiche Portionen, pH 7, je 5 min bei 25 °C oder 75 °C. Danach gleicher Blick bei 25 °C durch 1 cm Flüssigkeit. Wasser bleibt in beiden Fällen klar.",
      "I · Nur durch die zuvor heiße Probe erscheint die Linie unscharf. Es ist kein Bodensatz sichtbar. II · Die Vorbehandlung beeinflusst die Klarheit. III · Freigelegte unpolare Bereiche verschiedener Ketten lagern sich zusammen."
    ],
    "felder": [
      {
        "id": "wert",
        "titel": "a) Unmittelbare Beobachtung",
        "soll": "I",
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
        "frage": "Ordne die drei Einträge den Kategorien Beobachtung, Schluss und Teilchenmodell zu.",
        "hinweis": "Welchen Satz kannst du mit einem Foto überprüfen?",
        "loesung": "I beschreibt den sichtbaren Befund. II ist ein Schluss aus dem Vergleich mit der kühleren Probe. III erklärt den Befund auf Teilchenebene und ist eine Modellvorstellung."
      },
      {
        "frage": "Erkläre die vermutete Wirkung der Wärme von der einzelnen Kette bis zum Lichtweg.",
        "hinweis": "Unterscheide Änderungen innerhalb einer Kette von Kontakten zwischen mehreren Ketten.",
        "loesung": "Wärme kann die Faltung verändern, etwa wenn sich Wasserstoffbrücken neu ordnen. Zuvor abgeschirmte unpolare Bereiche können sich zwischen Molekülen zusammenlagern. Größere Verbände streuen Licht, sodass weniger gerichtetes Licht das Auge erreicht und der Kontrast sinkt."
      },
      {
        "frage": "Beurteile die Behauptung, alle Proteine seien ausgefallen. Nenne eine zusätzliche Beobachtung, die für Ausfällung spräche.",
        "hinweis": "Woran erkennst du eine abgetrennte feste Phase?",
        "loesung": "Eine unscharfe Linie reicht nicht aus. Auch schwebende Aggregate oder Blasen können streuen. Sichtbare feste Flocken oder ein abgesetzter Feststoff würden eine Ausfällung stützen. Selbst dann könnte noch Protein gelöst sein."
      }
    ],
    "id": "A11-01"
  },
  {
    "titel": "Eine Ladung fehlt",
    "frage": "Du verknüpfst eine Protonenübertragung mit der Enzymfunktion. Prüfe eine mögliche Erklärung für einen Funktionsverlust.",
    "material": [
      "Gedankenmodell · Eine einzelne Kette trägt bei pH 7 in zwei verschiedenen Abschnitten –COO⁻ und –NH₃⁺ in räumlicher Nähe. Bei pH 3 liegen diese Gruppen im vereinfachten Grenzfall als –COOH und –NH₃⁺ vor. Der Umsatz ist dort kleiner."
    ],
    "felder": [
      {
        "id": "wert",
        "titel": "a) Summe der beiden Gruppenladungen bei pH 3 in Elementarladungen",
        "soll": 1
      }
    ],
    "teile": [
      {
        "frage": "Formuliere die Protonenaufnahme mit Oxonium-Ionen und bestimme die Ladungssumme des Paares vor und nach dem Wechsel.",
        "hinweis": "Zähle nur die beiden Seitenketten.",
        "loesung": "R–COO⁻ + H₃O⁺ ⇌ R–COOH + H₂O. Für das Paar gilt bei pH 7 die Summe −1 + 1 = 0, bei pH 3 dagegen 0 + 1 = +1. Daraus folgt keine Gesamtladung der ganzen Kette."
      },
      {
        "frage": "Erläutere eine mögliche Änderung der Tertiärstruktur und der Funktion.",
        "hinweis": "Welche Anziehung setzt zwei entgegengesetzte Ladungen voraus?",
        "loesung": "Durch die Protonierung wird aus dem negativ geladenen Carboxylat eine neutrale Carboxygruppe. Der ionische Zusammenhalt dieses Paares entfällt. Verschieben sich die Abschnitte gegeneinander, kann sich die Bindungstasche verformen. Dann bindet das Substrat womöglich schlechter. Andere Wechselwirkungen können die Faltung auch stabil halten."
      },
      {
        "frage": "Entwickle eine zweite Erklärung ohne Entfaltung und einen Vergleich nach Rückkehr zu pH 7.",
        "hinweis": "Könnte eine Gruppe direkt an der Reaktion beteiligt sein?",
        "loesung": "Eine protonierte Gruppe könnte am aktiven Zentrum kein weiteres Proton aufnehmen. Teste behandelte und unbehandelte Portionen mit gleichem Substrat bei pH 7, gleicher Temperatur, Zeit und Verdünnung. Rasche Erholung passt zur direkten pH-Wirkung, schließt eine rasche Rückfaltung aber nicht aus."
      }
    ],
    "id": "A11-02"
  },
  {
    "titel": "Wie viel Produkt entsteht ohne Enzym?",
    "frage": "Du ermittelst die Restaktivität mithilfe passender Blindproben. Werte die Produktmengen eines farblosen Reaktionsgemischs aus.",
    "material": [
      "Eigene Modellwerte · Nach je 8 min Vorbehandlung bei 25 °C (K) oder 65 °C (H) wird bei 25 °C und pH 7 getestet. Gleiche Enzymportionen und Substratkonzentrationen. Linearer Produktzuwachs in 3 min, jeweils in µmol.",
      "K mit Enzym 20,0 und ohne Enzym 2,0. H mit Enzym 9,0 und ohne Enzym 3,0. Der jeweilige Hintergrund addiert sich zur enzymatischen Bildung."
    ],
    "felder": [
      {
        "id": "wert",
        "titel": "b) Restaktivität in %, eine Nachkommastelle",
        "soll": 33.3
      }
    ],
    "teile": [
      {
        "frage": "Benenne die unabhängige Variable und begründe, warum zwei Blindproben nötig sind.",
        "hinweis": "Vergleiche die Ansätze ohne Enzym.",
        "loesung": "Variiert wird die Vorbehandlungstemperatur. Ohne Enzym entstehen je nach Behandlung 2,0 bzw. 3,0 µmol. Ein gemeinsamer Abzug würde mindestens eine enzymatische Produktmenge verfälschen."
      },
      {
        "frage": "Berechne beide korrigierten Anfangsraten und die Restaktivität von H bezogen auf K.",
        "hinweis": "Bilde erst zwei Differenzen und dann den Quotienten der Raten.",
        "loesung": "v = (Produktzuwachs − Blindwert) / Zeit. v(K) = (20,0 − 2,0) µmol / 3 min = 6,0 µmol/min. v(H) = (9,0 − 3,0) µmol / 3 min = 2,0 µmol/min. Der Quotient ergibt 2,0 / 6,0 · 100 % = 33,33… %, gerundet 33,3 %."
      },
      {
        "frage": "Prüfe die Auswertung „9 durch 20 ergibt 45 %, also sind 55 % der Moleküle entfaltet“.",
        "hinweis": "Welche Annahme über jedes einzelne Molekül steckt in dieser Folgerung?",
        "loesung": "45 % vergleichen die Rohwerte einschließlich verschiedener Hintergründe. Auch die korrigierten 33,3 % messen eine Gesamtleistung. Alle Moleküle könnten langsamer arbeiten oder ein kleinerer Anteil könnte unverändert aktiv sein. Die Daten liefern keinen Anteil entfalteter Moleküle."
      }
    ],
    "id": "A11-03"
  },
  {
    "titel": "Zwei Proben mit Flocken",
    "frage": "Du prüfst nach der Rückkehr, ob die Funktion wiederhergestellt ist. Vergleiche die Rückkehr in dasselbe Ausgangsmedium.",
    "material": [
      "Eigene Modellwerte · S erhält eine hohe Salzkonzentration, W wird erwärmt. Beide bilden feste Flocken. Nach Salzentfernung bzw. Abkühlen und gleicher Wartezeit von 15 min bei pH 7 und 25 °C ist S klar und W weiterhin flockig.",
      "Im Abschlusstest gelten gleiche Ausgangsmengen und Endvolumina. Die korrigierten Raten betragen 9,8 µmol/min für S, 1,2 µmol/min für W und 10,0 µmol/min für die gleich behandelte Zeitkontrolle ohne Salz- oder Wärmeeinwirkung."
    ],
    "felder": [
      {
        "id": "wert",
        "titel": "b) Probe mit nahezu voller Aktivität im Abschlusstest",
        "soll": "S",
        "optionen": [
          [
            "S",
            "S"
          ],
          [
            "W",
            "W"
          ],
          [
            "beide",
            "beide"
          ]
        ]
      }
    ],
    "teile": [
      {
        "frage": "Beschreibe die Gemeinsamkeit und die Unterschiede auf Stoffebene.",
        "hinweis": "Trenne den Zustand während der Behandlung vom späteren Test.",
        "loesung": "Beide Proben bilden zunächst feste Flocken. Nach der Rückkehr ist nur S wieder klar. S erreicht mit 9,8 µmol/min fast den Kontrollwert von 10,0 µmol/min, W bleibt mit 1,2 µmol/min weit darunter."
      },
      {
        "frage": "Berechne beide relativen Aktivitäten. Erkläre das Ergebnis für S über die Löslichkeit.",
        "hinweis": "Kann ein gefaltetes Protein schwer löslich sein?",
        "loesung": "S erreicht 9,8 / 10,0 · 100 % = 98 %, W nur 1,2 / 10,0 · 100 % = 12 %. Viel Salz kann die Löslichkeit verringern. Nach dem Entsalzen kann sich weitgehend nativ gebliebenes Protein wieder lösen. S zeigt fast die volle Funktion."
      },
      {
        "frage": "Beurteile, ob damit Renaturierung bei S und dauerhafte Denaturierung bei W bewiesen sind.",
        "hinweis": "Welche Messung fehlt während der Fällung, welche nach 15 Minuten?",
        "loesung": "Für S fehlt ein Beleg, dass die Faltung zuvor verloren ging. Bei W könnten Aggregate den Zugang des Substrats begrenzen. Ein späterer Test könnte Erholung zeigen. Vergleiche deshalb weitere Zeitpunkte und ergänze eine unabhängige Messung der Faltung."
      }
    ],
    "id": "A11-04"
  },
  {
    "titel": "Kette oder Querverbindung?",
    "frage": "Du erkennst am Gruppenbestand, welche Bindung gespalten wurde. Rekonstruiere drei Veränderungen desselben Proteins.",
    "material": [
      "Eigene Modelldaten · Eine lineare Kette mit 80 Resten und einer inneren Disulfidbrücke hat keine freien Thiolgruppen. Nach drei getrennten Behandlungen sinkt jeweils die Aktivität. Angaben je Ausgangsmolekül, alle Fragmente erfasst.",
      "X · 1 N-Ende, 1 C-Ende, 2 freie Thiolgruppen. Y · 3 N-Enden, 3 C-Enden, 0 freie Thiolgruppen. Z · 1 N-Ende, 1 C-Ende, 0 freie Thiolgruppen. Nur Hydrolyse, Reduktion der Brücke und Faltungsänderungen kommen infrage."
    ],
    "felder": [
      {
        "id": "wert",
        "titel": "b) Verbleibende Peptidbindungen bei Y",
        "soll": 77
      }
    ],
    "teile": [
      {
        "frage": "Ordne X einen kovalenten Vorgang zu. Erkläre die unveränderte Zahl der Enden.",
        "hinweis": "Welche Gruppen entstehen aus R–S–S–R′?",
        "loesung": "Bei X wurde die Disulfidbrücke zu zwei Thiolgruppen reduziert. Die Bindung lag zwischen Seitenketten. Das Rückgrat bleibt eine Kette mit einem N- und einem C-Ende."
      },
      {
        "frage": "Berechne für Y die Zahl der hydrolysierten und der verbliebenen Peptidbindungen.",
        "hinweis": "Jede Spaltung erzeugt ein zusätzliches Endenpaar.",
        "loesung": "Aus einem wurden drei Endenpaare. 3 − 1 = 2 Peptidbindungen wurden hydrolysiert. Zuvor gab es 80 − 1 = 79 Peptidbindungen, danach noch 79 − 2 = 77. Eine Querverbindung zwischen Fragmenten ändert die Endenbilanz nicht."
      },
      {
        "frage": "Prüfe für Z die Folgerung „Gleiche Enden und Thiolzahl garantieren dieselbe räumliche Struktur“.",
        "hinweis": "Welche Wechselwirkungen erfasst die Zählung nicht?",
        "loesung": "Die Bilanz spricht im vorgegebenen Modell gegen Hydrolyse und Brückenreduktion. Wasserstoffbrücken und ionische Wechselwirkungen können sich dennoch ändern. Eine veränderte Faltung mit schlechter ausgerichtetem aktivem Zentrum passt zur geringeren Aktivität."
      }
    ],
    "id": "A11-05"
  },
  {
    "titel": "Zu viele Änderungen auf einmal",
    "frage": "Du planst einen Vergleich, der den Einfluss der Temperatur erkennen lässt. Entwirf eine aussagekräftige Versuchsreihe.",
    "material": [
      "Eigener Plan · A wird bei pH 7 und 25 °C für 5 min gelagert, B bei pH 4 und 60 °C für 15 min. Anschließend wird die Rate direkt im jeweiligen Medium bestimmt. B ist langsamer.",
      "Zur Wahl stehen I · nur B wiederholen, II · alle Kombinationen der beiden Temperaturen und pH-Werte bei gleicher Dauer vergleichen, III · A und B mit verschiedenen Substratmengen testen."
    ],
    "felder": [
      {
        "id": "wert",
        "titel": "b) Plan für getrennte Einflussgrößen",
        "soll": "II",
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
        "frage": "Analysiere, weshalb die Aussage „Die Hitze hat das Enzym dauerhaft denaturiert“ nicht abgesichert ist.",
        "hinweis": "Prüfe Vorbehandlung und Messbedingungen getrennt.",
        "loesung": "Temperatur, pH und Dauer ändern sich zugleich. Zudem beeinflussen Temperatur und Protonierung die aktuelle Reaktionsgeschwindigkeit. Der direkte Test unterscheidet diese Effekte nicht von bleibenden Veränderungen. Eine Erholungsphase fehlt."
      },
      {
        "frage": "Wähle einen Plan und konkretisiere Ansätze, Kontrollen, Messgröße und Wiederholungen.",
        "hinweis": "Vergleiche zunächst zwei Ansätze, die sich nur in der Temperatur unterscheiden.",
        "loesung": "II erlaubt bei z. B. 10 min die Kombinationen 25/7, 60/7, 25/4, 60/4 (°C/pH). 25/7 ist die Zeitkontrolle. Je Bedingung drei unabhängige gleich große Portionen und passende enzymfreie Blindproben mitführen. Bei gleicher Verdünnung, Salz- und Substratkonzentration alle bei 25 °C und pH 7 testen. Korrigierte Anfangsraten in µmol/min sofort und nach 30 min an getrennten Portionen bestimmen."
      },
      {
        "frage": "Gib ein Auswertungskriterium dafür an, dass die Wirkung der Wärme vom pH während der Vorbehandlung abhängt.",
        "hinweis": "Vergleiche für jeden pH, wie stark die Rate nach der wärmeren Behandlung sinkt. Beachte die Streuung.",
        "loesung": "Bilde für jeden pH beim selben Testzeitpunkt den Unterschied der mittleren Raten zwischen 25 und 60 °C Vorbehandlung. Fällt der Rückgang bei pH 4 reproduzierbar stärker aus als bei pH 7 und übersteigt der Unterschied die Streuung deutlich, spricht das für eine pH-abhängige Wärmewirkung. Eine bestimmte zerstörte Bindung ist damit nicht identifiziert."
      }
    ],
    "id": "A11-06"
  },
  {
    "titel": "Vier Brücken und kaum Aktivität",
    "frage": "Du erklärst, warum es auf die passenden Cysteinpaare ankommt. Unterscheide die Anzahl der Verknüpfungen von ihrer Anordnung.",
    "material": [
      "Literaturbefund nach Anfinsen (1972), vereinfacht. Die reduzierte Ribonuclease besitzt acht freie –SH-Gruppen. Nach erneuter Oxidation in einer Lösung, die die Faltung stört, liegen verschiedene Paarungen vor. Nimm an, dass je Kette alle acht Gruppen paarweise verknüpft sind.",
      "Das Gemisch erreicht etwa 1 % der Aktivität des nativen Enzyms. Nach dem Entfernen des störenden Stoffes ermöglicht ein Zusatz den Austausch der Disulfidbrücken. Das Produkt gleicht in den untersuchten Eigenschaften dem nativen Enzym."
    ],
    "felder": [
      {
        "id": "wert",
        "titel": "a) Zahl der Disulfidbrücken je vollständig gepaarter Kette",
        "soll": 4
      }
    ],
    "teile": [
      {
        "frage": "Bestimme die Zahl der Brücken. Erkläre, weshalb die Zahl allein die Paarung nicht festlegt.",
        "hinweis": "Denke zunächst nur an vier mit A bis D benannte Gruppen.",
        "loesung": "Zwei Thiolgruppen liefern eine Brücke, also entstehen 8 / 2 = 4 Brücken. Schon bei vier Gruppen sind A–B und C–D oder A–C und B–D möglich. Die übrigen vier Gruppen können dabei gleich gepaart bleiben."
      },
      {
        "frage": "Erkläre die geringe Aktivität trotz vollständiger Verknüpfung und die Wirkung des Austauschs.",
        "hinweis": "Welche Abschnitte zwingt eine unpassende Querverbindung zusammen?",
        "loesung": "Andere Cys-Paare fixieren andere Schleifen. So können funktionell wichtige Gruppen ungünstig liegen. Nach Entfernen des denaturierenden Mediums ermöglicht der Austausch eine Neuordnung der Querverbindungen und damit die Rückkehr zur funktionsgerechten Faltung. Die Sequenz bleibt dabei erhalten."
      },
      {
        "frage": "Beurteile, ob genau 1 % der Moleküle nativ waren und sich jedes denaturierte Protein von selbst erholt.",
        "hinweis": "Was misst der Prozentwert? Welche Bedingungen wurden geändert?",
        "loesung": "Die etwa 1 % sind die relative Aktivität des Gemischs. Unterschiedlich aktive Formen können denselben Gesamtwert ergeben. Hier waren eine geeignete Umgebung und Brückenaustausch entscheidend. Stabile Aggregate oder Kettenspaltungen können bei anderen Proben die Erholung verhindern."
      }
    ],
    "id": "A11-07"
  },
  {
    "titel": "Zwei Signale, ein Urteil?",
    "frage": "Du prüfst mit unabhängigen Messungen, welche Strukturebene sich verändert haben könnte. Prüfe die Aussage „Die Wärme hat die gesamte Sekundärstruktur zerstört“.",
    "material": [
      "Eigene Modellwerte · Nach Erwärmung und Rückkehr auf 25 °C und pH 7 zeigt eine klare Probe eines normalerweise aktiven Dimers 3,2 µmol/min statt 8,0 µmol/min. Gleiche Gesamtproteinmenge, identische Testbedingungen, Blindwerte abgezogen.",
      "Ein zweites Messverfahren vergleicht den Helixanteil mit der Kontrolle. Das Signal beträgt (98 ± 4) % des Kontrollsignals. Liegt 100 % im Bereich, ist kein Unterschied nachweisbar. Ein Dimer besteht aus zwei Ketten. Eine Kette hat die Masse 40 kDa. In Lösung überwiegen vorher Teilchen mit 80 kDa, danach solche mit 40 kDa. Die Ketten sind intakt."
    ],
    "felder": [
      {
        "id": "wert",
        "titel": "a) Aktivitätsverlust in %",
        "soll": 60
      }
    ],
    "teile": [
      {
        "frage": "Berechne den prozentualen Aktivitätsverlust und werte das Helixsignal unter Berücksichtigung der Unsicherheit aus.",
        "hinweis": "Verwechsle Verlust und Rest nicht. Liegt 100 im Intervall?",
        "loesung": "(8,0 − 3,2) µmol/min / (8,0 µmol/min) · 100 % = 60 % Verlust. Es bleiben 40 %. Der Bereich von 94 bis 102 % umfasst 100 %. Eine Änderung des mittleren Helixanteils ist nicht aufgelöst. Die behauptete vollständige Zerstörung passt nicht zum Signal."
      },
      {
        "frage": "Leite aus den Massen eine alternative Strukturhypothese ab. Verknüpfe sie mit einer möglichen Funktion der Kontaktfläche.",
        "hinweis": "Wie viele intakte Ketten passen jeweils zur dominierenden Masse?",
        "loesung": "80 / 40 = 2 Ketten, 40 / 40 = 1 Kette. Das spricht für die Trennung vieler Dimere und damit eine Änderung der Quartärstruktur. Wenn beide Untereinheiten zum aktiven Zentrum beitragen, kann dessen Geometrie leiden, obwohl viele Helices erhalten bleiben."
      },
      {
        "frage": "Plane eine Gegenprobe zur Hypothese, dass ausschließlich die Trennung die Aktivität mindert. Nenne einen widerlegenden Befund.",
        "hinweis": "Was müsste nach einer nachweislichen Wiedervereinigung passieren?",
        "loesung": "Vergleiche nach einer Erholungsphase die Massenverteilung und die Rate pro gleicher Proteinmenge mit einer zeitgleich gehaltenen Kontrolle. Wenn der Ausgangsanteil an Dimeren zurückkehrt, die Rate aber unter identischen Bedingungen klein bleibt, reicht die Trennung als alleinige Erklärung nicht aus. Auch ein wieder vereintes Dimer kann lokal fehlgefaltet sein."
      }
    ],
    "id": "A11-08"
  }
];
