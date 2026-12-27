'use strict';

const nachweisAufgaben = {
  "A12": [
    {
      "id": "A12-01",
      "titel": "Wer bindet an wen?",
      "frage": "Du unterscheidest den Liganden von seinem Donoratom. Entschlüssle eine Skizze aus dem Biuret-Versuch.",
      "material": [
        "Zur violetten Albuminprobe ist …–C(=O)–N⁻(:)–CH₂–… neben Cu²⁺ skizziert. Der Doppelpunkt zeigt nur ein ausgewähltes freies Elektronenpaar. Die Punkte am Rand stehen für die fortlaufende Kette. Die Ladung am N gehört zur formalen Zerlegung vor der Bindung."
      ],
      "felder": [
        {
          "id": "wert",
          "titel": "a) Donoratom",
          "soll": "N",
          "optionen": [
            [
              "Cu",
              "Cu"
            ],
            [
              "C",
              "C"
            ],
            [
              "N",
              "N"
            ]
          ]
        }
      ],
      "teile": [
        {
          "frage": "Markiere das eingezeichnete freie Elektronenpaar. Benenne Metallion, Ligand und Donoratom.",
          "hinweis": "Suche den Doppelpunkt direkt neben einem Atomsymbol.",
          "loesung": "Markiere den Doppelpunkt am N. Das Metallzentrum ist ein Kupfer(II)-Ion. Die Peptidkette wirkt als Ligand. Das deprotonierte Amid-N ist im Ausschnitt das Donoratom."
        },
        {
          "frage": "Zeichne den Bindungspfeil und erkläre seine Richtung mit der Herkunft der Bindungselektronen.",
          "hinweis": "Wer stellt das Elektronenpaar bereit?",
          "loesung": "N → Cu(II). Beide Elektronen des betrachteten Bindungspaars stammen in der Modellzerlegung vom N. Das Metallzentrum nimmt das Paar zur gemeinsamen Bindung an. Deshalb weist der Pfeil vom N zum Cu."
        },
        {
          "frage": "Korrigiere den Eintrag „Durch den Pfeil entsteht elementares Kupfer“.",
          "hinweis": "Vergleiche gemeinsames Paar und Elektronenübertragung.",
          "loesung": "Der Pfeil beschreibt die Entstehung einer koordinativen Bindung. Das Paar wird gemeinsam genutzt. Für Cu(0) wäre eine Reduktion um zwei Oxidationsstufen nötig. Dafür liefert das Schema keinen Beleg, das Zentrum bleibt hier Cu(II)."
        }
      ]
    },
    {
      "id": "A12-02",
      "titel": "Zwei Stickstoffatome im selben Molekül",
      "frage": "Du erkennst, wann am N ein Elektronenpaar verfügbar ist. Untersuche das N-Ende und die erste Peptidgruppe getrennt.",
      "material": [
        "Formen des Endes E · –NH₃⁺ oder –NH₂. Innere Gruppe P · –C(=O)–NH–. Die übrigen Gruppen bleiben zunächst gleich.",
        "Vergleichshilfe für P · Das Elektronenpaar des neutralen Amid-N ist über die Peptidgruppe delokalisiert."
      ],
      "felder": [
        {
          "id": "wert",
          "titel": "a) Freie Elektronenpaare am N von –NH₃⁺",
          "soll": 0.0
        }
      ],
      "teile": [
        {
          "frage": "Gib Bindungszahl und Zahl freier Elektronenpaare für beide Endformen am N an.",
          "hinweis": "Zähle die Bindung zum Kohlenstoff mit.",
          "loesung": "–NH₃⁺ hat am N vier Einfachbindungen und kein freies Paar. –NH₂ hat dort drei Einfachbindungen und ein freies Paar."
        },
        {
          "frage": "Formuliere die Reaktion von E in der Ammoniumform mit Hydroxid-Ionen und erläutere den Effekt auf die Donorfähigkeit.",
          "hinweis": "Bilanziere auch H und Ladung.",
          "loesung": "R–NH₃⁺ + OH⁻ ⇌ R–NH₂ + H₂O. Beide Seiten sind insgesamt neutral, wenn R neutral ist. Das Bindungspaar der gelösten N–H-Bindung bleibt am N. Eine Koordination über dieses freie Paar wird möglich."
        },
        {
          "frage": "Beurteile die Übertragung „Jedes neutrale N mit drei Bindungen bindet gleich gut“.",
          "hinweis": "Ziehe den partiellen Doppelbindungscharakter aus A08 heran.",
          "loesung": "Bei P ist das freie Paar in das π-System der Amidgruppe einbezogen. Seine Verfügbarkeit unterscheidet sich von der eines Amin-N. Eine durch Cu(II) begünstigte Deprotonierung kann P als anionische Donorstelle erschließen. Allein die Zahl der Bindungen reicht als Kriterium nicht."
        }
      ]
    },
    {
      "id": "A12-03",
      "titel": "Freiwillige Vertiefung · Vier Liganden oder fünf Kontakte?",
      "frage": "Betrachte zuerst eine Bindungsstelle. Prüfe dann nacheinander die Ladung und die Zahl der Kontakte. In c) änderst du das Modell.",
      "material": [
        "Eine Stelle von L ist als N → Cu(II) gegeben. Markiere in deiner Skizze das Donoratom.",
        "Für a) · Die gesamte Modelleinheit besteht aus Cu²⁺, einem Liganden L²⁻, einem Liganden X⁻ und zwei neutralen Wassermolekülen.",
        "Für b) · L bindet über zwei Atome an Cu(II). Die anderen Liganden binden jeweils über ein Atom."
      ],
      "felder": [
        {
          "id": "wert",
          "titel": "a) Ladungszahl der Einheit",
          "soll": -1.0
        }
      ],
      "teile": [
        {
          "frage": "Berechne die Ladungszahl der Einheit und gib die Oxidationszahl des Kupfers an.",
          "hinweis": "Von welchem Atom stammt das gemeinsame Paar? Lege für die Ladung danach für jedes Teilchen genau einen Eintrag an.",
          "loesung": "Markiere das N von L. Es stellt das Bindungspaar bereit. Für die gesamte Einheit gilt z = (+2) + (−2) + (−1) + 2 · 0 = −1. Die Einheit ist einfach negativ geladen. Kupfer bleibt in der Oxidationsstufe +II."
        },
        {
          "frage": "Bestimme die Anzahl der Ligandenteilchen und der direkten Donorkontakte.",
          "hinweis": "Ein Ligand kann mehrere Kontakte beitragen.",
          "loesung": "Ein L, ein X und zwei H₂O ergeben vier Ligandenteilchen. Die Zahl der Kontakte ist 2 + 1 + 2 · 1 = 5. Nur die zweite Zahl erfasst die Mehrzähnigkeit von L."
        },
        {
          "frage": "Prüfe, wie sich die Ladung beim Austausch von X⁻ gegen einen neutralen, ebenfalls einzähnigen Liganden ändert und ob die Kontaktzahl die Raumform festlegt.",
          "hinweis": "Ersetze nur den betreffenden Summanden. Was fehlt für eine räumliche Aussage?",
          "loesung": "Beim Ersatz eines einfach negativen Liganden durch einen neutralen steigt z um eins auf 0. Bei einem ebenfalls einzähnigen Ersatz bleiben fünf Kontakte. Weder Winkel noch Abstände sind vorgegeben, somit ist keine eindeutige Geometrie herleitbar."
        }
      ]
    },
    {
      "id": "A12-04",
      "titel": "Ein Proton weniger",
      "frage": "Du unterscheidest Protonenabgabe und Hydrolyse. Verknüpfe eine Protonenbilanz mit der Frage nach einer Kettenspaltung.",
      "material": [
        "Lokales Modell einer inneren Peptidgruppe. Vorn und hinten gehen die Ketten weiter. Vergleiche –C(=O)–NH– und –C(=O)–N⁻–. Im zweiten Fragment ist die negative Ladung formal am N lokalisiert.",
        "Cu(II) kann die deprotonierte Form stabilisieren. Wie stark, hängt unter anderem von benachbarten Gruppen ab. Gleichgewichtsdaten fehlen."
      ],
      "felder": [
        {
          "id": "wert",
          "titel": "b) Erhaltene C–N-Bindungen der betrachteten Peptidgruppe",
          "soll": 1.0
        }
      ],
      "teile": [
        {
          "frage": "Formuliere eine formale Teilgleichung der Deprotonierung mit OH⁻ und überprüfe die Ladung.",
          "hinweis": "Die ausgeblendeten Kettenabschnitte ändern sich nicht.",
          "loesung": "–C(=O)–NH– + OH⁻ ⇌ –C(=O)–N⁻– + H₂O. Der variable Teil trägt links wie rechts −1. Das H vom N ergänzt OH⁻ zu Wasser. Die Gleichung bilanziert einen Teilschritt ohne Aussage über dessen Ausmaß."
        },
        {
          "frage": "Vergleiche mit der Hydrolyse dieser Peptidbindung anhand der Bindungen und Enden.",
          "hinweis": "Verfolge das Carbonyl-C und sein benachbartes N.",
          "loesung": "Beim Protonenverlust bleibt die eine betrachtete C–N-Bindung erhalten. Es entstehen keine neuen Kettenenden. Bei Hydrolyse bricht genau diese Bindung. Die Fragmente erhalten ein Carboxy- und ein Aminoende in der jeweils pH-abhängigen Form."
        },
        {
          "frage": "Erkläre, weshalb ein hoher pH allein keinen vollständig deprotonierten Peptidliganden garantiert.",
          "hinweis": "Welche Rolle spielen Metall und benachbarte Gruppen?",
          "loesung": "Die Säurestärke der Amidgruppe hängt von ihrer Umgebung ab. Cu(II) kann die deprotonierte Form durch Bindung stabilisieren, besonders bei passender Nachbargruppe. Basisches Milieu begünstigt die Protonenabgabe, legt aber ohne Gleichgewichtsdaten und Kenntnis der Bindungsstellen keinen vollständigen Umsatz fest."
        }
      ]
    },
    {
      "id": "A12-05",
      "titel": "Der fehlende Vergleich",
      "frage": "Du prüfst, ob die Lauge allein die Farbe erklärt. Werte vier gleich verdünnte Modellansätze nach derselben Zeit aus.",
      "material": [
        "Eigene Beobachtungsdaten · Jeweils dieselbe Cu(II)-Menge in einer klaren, stabilisierten Lösung. Bei pH 7 mit Wasser blau und mit Protein blau. Bei pH 11 mit Wasser blau und mit Protein violett. Das Protein ist zunächst farblos.",
        "Bei geeigneter Anordnung erleichtert die Nähe zu Cu(II) die Abgabe eines Protons am Amid-N. Auch die räumliche Struktur kann sich mit dem pH ändern."
      ],
      "felder": [
        {
          "id": "wert",
          "titel": "a) Zahl der violetten Ansätze",
          "soll": 1.0
        }
      ],
      "teile": [
        {
          "frage": "Beschreibe die Beobachtungen als Vergleich bei jeweils festem pH.",
          "hinweis": "Wähle zu jedem Proteinansatz die passende Blindprobe.",
          "loesung": "Bei pH 7 sehen Protein- und Wasseransatz blau aus. Bei pH 11 bleibt der Wasseransatz blau, nur der Proteinansatz erscheint violett. Ein Ansatz zeigt damit das Vergleichssignal."
        },
        {
          "frage": "Entwickle eine Teilchendeutung für den pH-Effekt und benenne eine alternative Ursache für eine Änderung der Bindung.",
          "hinweis": "Auch die Zugänglichkeit von Gruppen kann sich ändern.",
          "loesung": "Bei höherem pH können sich koordinierte Amidgruppen leichter deprotonieren. Andere Donorstellen in der Umgebung von Cu(II) ändern die Lichtabsorption. Auch eine veränderte Faltung könnte die Zugänglichkeit der Gruppen ändern. Die Farben unterscheiden diese Beiträge nicht."
        },
        {
          "frage": "Entwirf eine Prüfung des Einwands „Das Protein selbst wird in Lauge violett“.",
          "hinweis": "Welcher Bestandteil muss gezielt fehlen?",
          "loesung": "Ersetze in einem Parallelansatz bei pH 11 die Cu(II)-Lösung durch gleich viel kupferfreie, sonst passende Reagenzlösung. Halte Zeit, Temperatur und Proteinmenge konstant. Bleibt diese Probe farblos und ist nur der Cu-Ansatz violett, reicht die Lauge allein als Erklärung nicht aus. Eine bestimmte Komplexstruktur ist damit weiterhin offen."
        }
      ]
    },
    {
      "id": "A12-06-donor",
      "titel": "Zwei Stellen an derselben Kette",
      "frage": "Du erklärst, wie eine Kette zweimal an dasselbe Kupferzentrum binden kann. Vergleiche die Ausschnitte I und II aus einem Modell der violetten Lösung.",
      "material": [
        "Eine Kette enthält zwei benachbarte Peptidgruppen. I zeigt …–C(=O)–N⁻–CH₂–C(=O)–NH–… . In II trägt auch das zweite Amid-N nach Protonenabgabe formal die Ladung −1. Beide C–N-Bindungen bleiben erhalten.",
        "Modellregel für diesen Ausschnitt mit Cu(II) im alkalischen Milieu. Nur deprotonierte Amid-N dienen hier als Donoren. In II erreichen beide dasselbe Kupferzentrum. Weitere Gruppen sind ausgeblendet."
      ],
      "felder": [
        {
          "id": "wert",
          "titel": "a) Zahl möglicher N-Kontakte in II",
          "soll": 2
        }
      ],
      "teile": [
        {
          "frage": "Bestimme für I und II die Zahl möglicher N-Kontakte und die Zahl der dargestellten Peptidliganden.",
          "hinweis": "Verfolge erst das Rückgrat. Prüfe dann jedes N mit der Modellregel.",
          "loesung": "In I erfüllt nur das erste N die Regel, in II erfüllen sie beide. Damit sind ein bzw. zwei N-Kontakte möglich. Die beiden Stellen gehören weiterhin zu einem einzigen Peptidliganden."
        },
        {
          "frage": "Skizziere beide Kontakte in II mit Bindungspfeilen und erkläre, was sich bei der Darstellung mit Strichen ändert.",
          "hinweis": "Setze das eine Cu-Zentrum zwischen die beiden Donoratome. Woher kommen die beiden Paare?",
          "loesung": "N₁ → Cu(II) ← N₂. Jedes N stellt ein Elektronenpaar für eine gemeinsame Bindung bereit. N₁–Cu(II)–N₂ zeigt dieselben Kontakte, lässt aber die Herkunft der Paare offen. Die Indizes nummerieren nur die Stellen. Die Skizze gibt keinen Bindungswinkel vor."
        },
        {
          "frage": "Beurteile die Aussage „In II ist der ganze Komplex neutral und die Kette gespalten“.",
          "hinweis": "Bilanziere nur die angegebenen Ladungen. Welche Bindung müsste bei einer Hydrolyse fehlen?",
          "loesung": "Für das Zentrum und die beiden angegebenen Stellen ergibt sich +2 − 1 − 1 = 0. Die Ladungen weiterer Gruppen und Liganden fehlen. Die Gesamtladung bleibt offen. Beide Peptidbindungen bestehen noch. Eine Protonenabgabe am N ist keine Hydrolyse der C–N-Bindung."
        }
      ]
    },
    {
      "id": "A12-07",
      "titel": "Vier Striche im Heft",
      "frage": "Du erkennst, welche Angaben in einer Komplexskizze fehlen. Untersuche den Geltungsbereich einer Zeichnung.",
      "material": [
        "Skizze S zeigt vier N–Cu-Kontakte auf dem Papier im rechten Winkel. Enden und weitere Gruppen fehlen. Literaturbefund zu Ovalbumin (Aust. J. Chem., 1963, S. 989 ff.) · Die gemessene Absorption und Reaktivität ließen sich nicht durch eine einzige Chelatstruktur erklären. Verschiedene N- und O-Beteiligungen wurden vorgeschlagen."
      ],
      "felder": [
        {
          "id": "wert",
          "titel": "a) Zahl eingezeichneter Kontakte",
          "soll": 4.0
        }
      ],
      "teile": [
        {
          "frage": "Beschreibe den dargestellten Ausschnitt und trenne Kontaktzahl von Ligandenzahl.",
          "hinweis": "Können zwei N derselben Kette angehören?",
          "loesung": "S zeichnet vier Kontakte zu N. Mehrere N können zu derselben Kette gehören. Ohne die Verknüpfungen kann man die Zahl der Ligandenteilchen nicht abzählen."
        },
        {
          "frage": "Prüfe die Behauptung „Quadratisch planar und stets zweifach negativ“ anhand von Skizze und Befund.",
          "hinweis": "Enthält S räumliche Daten und eine vollständige Ladungsbilanz?",
          "loesung": "Der rechte Winkel ist ein Zeichenwinkel. Räumliche Messdaten und die vollständige Umgebung fehlen. Für z = −2 müssten bei einem Cu²⁺ alle übrigen Bestandteile zusammen −4 beitragen. Weder Protonierung noch Gesamtzusammensetzung sind gesichert. Der Ovalbuminbefund spricht zudem gegen eine einzige obligatorische Struktur."
        },
        {
          "frage": "Entwirf eine fachlich vertretbare Bildunterschrift und nenne einen zusätzlichen Datentyp zur Strukturprüfung.",
          "hinweis": "Trenne im Text die gezeichnete Möglichkeit von einem Nachweis.",
          "loesung": "„Möglicher Ausschnitt einer Koordination an Cu(II) über N-Donoren. Weitere Kontakte, etwa über O, sind möglich. Anordnung und Ladung der gesamten Einheit bleiben offen.“ Für eine isolierte Spezies könnten räumlich bestimmte Atompositionen Abstände und Winkel liefern. Eine solche Einzelstruktur wäre auf das Gemisch nur begrenzt übertragbar."
        }
      ]
    }
  ],
  "A13": [
    {
      "id": "A13-01",
      "titel": "Zwei violette Lösungen",
      "frage": "Du erklärst ähnliche Farben mit zwei verschiedenen Reaktionen. Ordne die Beobachtungen zweier getrennter Reihen zu.",
      "material": [
        "Eigene Modellreihe · Farblose Proben, Ninhydrin nach Erwärmen (N), alkalisches Cu(II)-Reagenz (B). Wasser bleibt bei N fast farblos, bei B blau. Glycin liefert blauviolett und blau, Albumin blauviolett und violett. Alle Vergleichsproben reagieren wie erwartet."
      ],
      "felder": [
        {
          "id": "wert",
          "titel": "a) Welche Probe zeigt beide charakteristischen Farbsignale?",
          "soll": "Albumin",
          "optionen": [
            [
              "Wasser",
              "Wasser"
            ],
            [
              "Glycin",
              "Glycin"
            ],
            [
              "Albumin",
              "Albumin"
            ]
          ]
        }
      ],
      "teile": [
        {
          "frage": "Protokolliere für jede Reihe die Abweichungen vom Wasseransatz.",
          "hinweis": "Vergleiche nur innerhalb derselben Reihe.",
          "loesung": "Bei N sind Glycin und Albumin blauviolett gegenüber dem fast farblosen Wasseransatz. Bei B bleibt Glycin wie der Wasseransatz blau. Nur Albumin zeigt hier zusätzlich Violett."
        },
        {
          "frage": "Erkläre die unterschiedlichen Ergebnisse der Glycinprobe auf Teilchenebene.",
          "hinweis": "Welche Gruppe liegt vor, welche Verknüpfung fehlt?",
          "loesung": "Glycin besitzt eine freie, primäre Aminofunktion. Mit Ninhydrin kann daraus der blauviolette Farbstoff entstehen. Ein einzelnes Glycin besitzt keine Peptidbindung und bietet daher nicht die typische Folge von Peptidgruppen für das violette Cu(II)-Signal."
        },
        {
          "frage": "Begründe, warum zwei ähnliche Farbtöne bei Albumin verschiedene Ursachen haben.",
          "hinweis": "Wird in beiden Ansätzen dasselbe Metall benötigt?",
          "loesung": "Zugängliche primäre Aminogruppen, etwa an Lys-Seitenketten, können zur Farbstoffbildung mit Ninhydrin beitragen. Im Biuret-Ansatz verändert dagegen die Koordination am Cu(II) die Lichtabsorption. Eine ähnliche Farbe identifiziert weder dasselbe Reaktionsprodukt noch eine identische reagierende Gruppe."
        }
      ]
    },
    {
      "id": "A13-02",
      "titel": "Was gehört ins Gestell?",
      "frage": "Du sicherst einen Nachweis mit passenden Kontrollen ab. Plane einen Biuret-Vergleich für eine farblose unbekannte Probe U.",
      "material": [
        "Verfügbar sind Wasser als Lösungsmittel, eine im Vorversuch violett reagierende Albuminlösung, eine unter gleichen Bedingungen blau bleibende Glycinlösung und U. Zwei unabhängige Ansätze je Flüssigkeit, jeweils 1,50 mL Probenvolumen. Reagenz kommt zusätzlich hinzu."
      ],
      "felder": [
        {
          "id": "wert",
          "titel": "b) Gesamtvolumen der vier Flüssigkeiten vor Reagenzzugabe in mL",
          "soll": 12.0
        }
      ],
      "teile": [
        {
          "frage": "Ordne den drei bekannten Flüssigkeiten jeweils Kontrollfunktion und erwartete Farbe zu. Erläutere den Zweck jedes Vergleichs.",
          "hinweis": "Unterscheide den Hintergrund vom Vergleich mit einem anderen gelösten Stoff.",
          "loesung": "Wasser ist die Reagenzblindprobe und zeigt den blauen Hintergrund. Albumin ist die Positivkontrolle für die Violettreaktion. Glycin dient hier als Negativkontrolle für genau diesen Farbvergleich trotz gelöster Aminosäure. Ein blaues Ergebnis schließt andere Cu-Kontakte nicht aus."
        },
        {
          "frage": "Berechne die Zahl der Gefäße und das benötigte Gesamtprobenvolumen. Beschreibe eine vergleichbare Durchführung.",
          "hinweis": "Zähle U mit und halte auch die Ablesezeit fest.",
          "loesung": "4 Flüssigkeiten · 2 Ansätze = 8 Gefäße. V = 8 · 1,50 mL = 12,0 mL. Gefäße eindeutig beschriften, getrennt pipettieren und Ausgangsfarben erfassen. Gleiche Menge desselben alkalischen Biuret-Reagenzes nach Kursanweisung zugeben, gleich mischen und bei gleicher Temperatur nach gleicher Zeit vor weißem Hintergrund vergleichen."
        },
        {
          "frage": "Entscheide über die Verwertbarkeit, wenn nur einer der beiden Wasseransätze violett wird. Plane eine gezielte Fehlersuche.",
          "hinweis": "Welche Verunreinigung könnte nur ein Gefäß betreffen?",
          "loesung": "Die widersprüchlichen Blindproben machen die Reihe vorerst unsicher. Ein verschleppter Tropfen Albumin oder ein verschmutztes Gefäß könnte den Unterschied erklären. Mit frischem Wasser, sauberen Gefäßen und getrennten Spitzen die gesamte Reihe wiederholen. Erst bei übereinstimmenden Kontrollen U beurteilen."
        }
      ]
    },
    {
      "id": "A13-03",
      "titel": "Zusatzbefund mit Prolin als Referenz",
      "frage": "Vergleiche zuerst die Blindprobe mit der Alaninprobe. Nutze anschließend die angegebene Prolinprobe als zweite Referenz. Was kannst du aus einer übereinstimmenden Farbe schließen?",
      "material": [
        "Modellversuch bei einheitlicher Erwärmung · Blindprobe fast farblos, Alanin blauviolett, Prolin gelb. Die vorher farblosen Unbekannten X, Y, Z erscheinen danach gelb, blauviolett bzw. fast farblos. Gemische sind möglich.",
        "Strukturhilfe · In der neutral gezeichneten Aminoform ist das N von Prolin mit zwei C-Atomen des Rings und einem H verbunden. Bei Alanin sitzt die Gruppe –NH₂ an einem C-Atom."
      ],
      "felder": [
        {
          "id": "wert",
          "titel": "a) Farbliche Übereinstimmung mit Prolin",
          "soll": "X",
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
          "frage": "Ordne X, Y und Z je einer Vergleichsfarbe zu.",
          "hinweis": "Benenne erst nur sichtbare Eigenschaften.",
          "loesung": "X ist gelb wie die Prolinprobe, Y blauviolett wie die Alaninprobe. Z unterscheidet sich sichtbar nicht von der Blindprobe."
        },
        {
          "frage": "Erkläre anhand der Bindungspartner des Stickstoffatoms die Sonderstellung von Prolin.",
          "hinweis": "Betrachte jeweils die nicht protonierte Aminofunktion.",
          "loesung": "Am Alanin ist das Amin-N an einen C-Rest und zwei H gebunden, also primär. Das Ring-N des freien Prolins ist an zwei C-Atome und ein H gebunden, also sekundär. Es bildet unter diesen Bedingungen ein anderes, gelbes Farbprodukt."
        },
        {
          "frage": "Beurteile die Aussagen „X ist reines Prolin“ und „Z enthält keine Aminosäure“.",
          "hinweis": "Unterscheide Übereinstimmung, Eindeutigkeit und Sichtbarkeit.",
          "loesung": "Die gelbe Farbe ist mit Prolin vereinbar. Andere gelb reagierende Stoffe oder Beimengungen sind nicht ausgeschlossen. Z kann eine zu geringe Konzentration enthalten. Für eine genauere Zuordnung könnte man Stoffe zuerst trennen und mit mehreren Referenzen unter gleichen Bedingungen vergleichen."
        }
      ]
    },
    {
      "id": "A13-04",
      "titel": "Nach einem einzigen Schnitt",
      "frage": "Du leitest aus den verbleibenden Bindungen ab, welcher Test noch anschlägt. Verfolge eine hydrolytische Spaltung ohne Nebenreaktionen.",
      "material": [
        "Lineares Gly–Lys–Ala–Gly mit freiem N-Ende und freier Lys-Seitenkette. Nur die Bindung zwischen Lys und Ala wird vollständig hydrolysiert. Zähle primäre Aminofunktionen unabhängig von ihrer Protonierung, alle seien zugänglich."
      ],
      "felder": [
        {
          "id": "wert",
          "titel": "a) Freie primäre Aminofunktionen nach dem Schnitt je Ausgangskette",
          "soll": 3.0
        }
      ],
      "teile": [
        {
          "frage": "Gib die Produkte an und bilanziere Peptidbindungen sowie freie primäre Aminofunktionen vor und nach der Reaktion.",
          "hinweis": "Beachte auch eine Gruppe außerhalb des Rückgrats.",
          "loesung": "Es entstehen Gly–Lys und Ala–Gly. Drei Peptidbindungen werden zu zweimal einer, also zwei. Anfangs gibt es zwei freie Aminofunktionen am Gly-Start und an Lys. Das neue Ala-Ende erhöht ihre Zahl auf drei."
        },
        {
          "frage": "Leite für beide Tests eine begründete Erwartung ab. Verwende den üblichen schulischen Violettvergleich.",
          "hinweis": "Liegen die beiden verbliebenen Bindungen noch in derselben Kette?",
          "loesung": "Ninhydrin kann vorher und nachher reagieren. Zusätzliche freie Gruppen können das Signal verstärken. Die Ausgangskette bietet mehrere Peptidbindungen, danach besitzt jedes Dipeptid nur eine. Die typische Biuret-Violettfärbung ist danach weniger zu erwarten, obwohl Cu(II) noch gebunden werden kann."
        },
        {
          "frage": "Prüfe die quantitative Aussage „Die Farbstärke steigt exakt um 50 %“.",
          "hinweis": "Was würde der Quotient der Gruppenzahlen tatsächlich messen?",
          "loesung": "Die Gruppenzahl steigt um (3 − 2) / 2 · 100 % = 50 %. Gleiche Reaktionsausbeute aller Gruppen, gleiche Volumina und eine lineare Messung wären weitere Voraussetzungen für denselben Signalanstieg. Ohne passende Kalibrierung folgt die Farbstärke nicht aus der Anzahl."
        }
      ]
    },
    {
      "id": "A13-05",
      "titel": "Das Kontrollsignal fehlt",
      "frage": "Du erkennst, welche Reihe trotz einer Panne auswertbar bleibt. Untersuche ein zweifelhaftes Doppelprotokoll für U.",
      "material": [
        "Eigene Endfarben · Ninhydrin nach dem Wasserbad ergibt mit Wasser, Glycin und U jeweils fast farblose Lösungen. Biuret ergibt mit Wasser blau, mit Albumin violett, mit Glycin blau und mit U violett. Die Proben waren farblos. Es wurden getrennte Portionen verwendet.",
        "Die vorgeprüfte Glycinlösung muss unter den Sollbedingungen mit Ninhydrin blauviolett werden. Für die Fehlersuche stehen eine frische Reagenzcharge und ein kontrolliertes Wasserbad zur Verfügung."
      ],
      "felder": [
        {
          "id": "wert",
          "titel": "a) Reihe mit ausgefallener Positivkontrolle",
          "soll": "Ninhydrin",
          "optionen": [
            [
              "Biuret",
              "Biuret"
            ],
            [
              "Ninhydrin",
              "Ninhydrin"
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
          "frage": "Identifiziere die fehlerhafte Reihe und leite den engsten zulässigen Schluss aus der anderen ab.",
          "hinweis": "Prüfe bei beiden Nachweisen zuerst die bekannte positive Probe.",
          "loesung": "Glycin liefert bei Ninhydrin nicht das erwartete Blauviolett. Die Reihe erlaubt kein Negativurteil. Bei Biuret passen Blind-, Positiv- und Negativkontrolle. U zeigt dort das typische Signal für geeignete Peptidstrukturen."
        },
        {
          "frage": "Entwickle eine Prüfung, die einen Fehler beim Erwärmen von einem Reagenzfehler unterscheidet.",
          "hinweis": "Kombiniere zwei Reagenzchargen mit zwei kontrollierten Wärmebedingungen.",
          "loesung": "Teile dieselbe Glycinlösung auf. Teste altes und frisches Reagenz jeweils unter der bisherigen und der überprüften Sollbedingung im Wasserbad, mit passenden Blindproben. Reagieren beide nur bei Sollwärme, spricht das für die Wärmeführung. Versagt nur die alte Charge auch bei Sollwärme, spricht das gegen diese Charge."
        },
        {
          "frage": "Beurteile den Vorschlag, den Biuret-Ansatz anschließend direkt mit Ninhydrin zu prüfen.",
          "hinweis": "Welche Ausgangsbedingungen hätte dieser neue Test?",
          "loesung": "Der Ansatz ist bereits alkalisch, enthält Cu(II) und ist gefärbt. Reaktionsbedingungen und optischer Hintergrund wären nicht mit den Ninhydrinkontrollen vergleichbar. Eine frische Portion von U ist mit der funktionierenden Kontrollreihe zu testen."
        }
      ]
    },
    {
      "id": "A13-06",
      "titel": "Blick durch eine farbige Probe",
      "frage": "Du trennst Eigenfarbe und Nachweissignal. Prüfe, ob ein Farbstoff den Biuret-Vergleich verfälscht.",
      "material": [
        "Eigene Modellwerte für eine dimensionslose Absorbanz bei fester Wellenlänge und Schichtdicke. Alle Werte bereits gegen die jeweilige Reagenzblindprobe korrigiert. U mit Cu(II) 0,48 und ohne Cu(II) 0,42 bei gleichem pH und Volumen. Beiträge hier additiv. Erst eine Differenz über 0,08 gilt als aufgelöst. Albumin ergibt 0,31 und der negative Vergleich 0,01 als Differenz.",
        "Zur Prüfung der Modellannahme stehen Albuminlösung, Wasser und weitere Portionen von U bereit."
      ],
      "felder": [
        {
          "id": "wert",
          "titel": "a) Korrigierter Signalanteil von U mit zwei Nachkommastellen",
          "soll": 0.06
        }
      ],
      "teile": [
        {
          "frage": "Berechne den zusätzlichen Signalanteil von U und ordne alle drei Proben nach der vereinbarten Regel ein.",
          "hinweis": "Der Reagenzhintergrund wurde bereits abgezogen.",
          "loesung": "ΔA(U) = 0,48 − 0,42 = 0,06. Das liegt wie 0,01 der Negativprobe unter 0,08. Nur Albumin liegt mit 0,31 darüber. Bei U ist kein zusätzliches Signal sicher aufgelöst."
        },
        {
          "frage": "Erkläre, warum die Reagenzblindprobe allein nicht genügt.",
          "hinweis": "Welche Probe enthält den Farbstoff von U?",
          "loesung": "In der Wasserblindprobe fehlt die Eigenfarbe von U. Der Parallelansatz von U ohne Cu(II) erfasst diese unter vergleichbaren Bedingungen. Sonst könnten 0,48 fälschlich vollständig der Nachweisreaktion zugeschrieben werden."
        },
        {
          "frage": "Entwickle einen Kontrollversuch zur Annahme der Additivität und beurteile seine Grenze.",
          "hinweis": "Vergleiche den Zuwachs durch eine bekannte Zugabe in Wasser und in U.",
          "loesung": "Gib dieselbe Albuminmenge zu U und zu Wasser. Vergleiche bei gleichem Endvolumen die korrigierten Zuwächse gegenüber den entsprechend verdünnten Ansätzen ohne Zusatz. Ein deutlich kleinerer Zuwachs in U spricht für eine Störung. Gleicher Zuwachs stützt die Annahme nur für diese Zugabe und schließt etwa eine direkte Farbstoffreaktion mit Cu(II) nicht aus."
        }
      ]
    },
    {
      "id": "A13-07",
      "titel": "Reicht die Faltung für ein Urteil?",
      "frage": "Du unterscheidest Aktivitätsverlust und Kettenspaltung. Trenne Funktion, Faltung und Kettenabbau.",
      "material": [
        "Eigene Modelldaten · Je gleiche Ausgangsmenge eines löslichen Enzyms. Bei gleichen Testbedingungen setzen unbehandelte und zuvor erwärmte Portionen 15,0 bzw. 1,5 µmol pro Minute um. Separate Portionen beider Proben zeigen Biuret-Violett. Ein vollständig in freie Aminosäuren gespaltenes Vergleichsmaterial zeigt nur Blau. Kontrollen gültig."
      ],
      "felder": [
        {
          "id": "wert",
          "titel": "a) Restaktivität in %",
          "soll": 10.0
        }
      ],
      "teile": [
        {
          "frage": "Berechne die Restaktivität und vergleiche die Biuret-Befunde.",
          "hinweis": "Beziehe die erwärmte auf die unbehandelte Probe.",
          "loesung": "(1,5 µmol/min) / (15,0 µmol/min) · 100 % = 10 %. Die beiden Enzymproben erscheinen violett, nur die vollständig hydrolysierte Probe bleibt blau."
        },
        {
          "frage": "Erkläre, wie die Signale der erwärmten Probe zusammenpassen.",
          "hinweis": "Welche Anforderungen stellt ein aktives Zentrum, welche der Farbtest?",
          "loesung": "Eine veränderte Faltung kann katalytische Gruppen gegeneinander verschieben. Auch dann können zahlreiche Peptidgruppen weiterhin Cu(II) koordinieren. Die stark gesunkene Aktivität ist daher mit der positiven Farbreaktion vereinbar."
        },
        {
          "frage": "Beurteile, ob eine teilweise Hydrolyse ausgeschlossen ist. Entwickle ein zusätzliches Unterscheidungskriterium.",
          "hinweis": "Auch längere Fragmente können violett reagieren.",
          "loesung": "Auch längere Bruchstücke können noch violett reagieren. Vergleiche die Zahl freier Kettenenden vor und nach dem Erwärmen bei gleicher Ausgangsmenge und gleicher Zugänglichkeit. Jeder hydrolytische Schnitt erzeugt ein neues Amino- und ein neues Carboxyende. Eine reine Entfaltung tut das nicht. Alternativ stützen neu auftretende kürzere Ketten eine Spaltung. Kleine Anteile können unentdeckt bleiben."
        }
      ]
    },
    {
      "id": "A13-08",
      "titel": "Wo endet die sichtbare Reihe?",
      "frage": "Du prüfst, ab welcher Konzentration eine Farbe zuverlässig sichtbar ist. Bestimme eine Grenze für genau diese Ablesebedingungen.",
      "material": [
        "Eigene Albuminreihe mit gültigen Kontrollen. Bei 4,0 und 2,0 g/L dreimal violett, bei 1,0 g/L zweimal violett und einmal blau, bei 0,5 g/L dreimal blau. Als zuverlässig sichtbar gilt hier nur dreimal violett. Konzentrationen jeweils vor Reagenzzugabe.",
        "Für die Verdünnung bleibt die Albuminmasse erhalten. Verwende β₁ · V₁ = β₂ · V₂ mit der Massenkonzentration β."
      ],
      "felder": [
        {
          "id": "wert",
          "titel": "a) Niedrigste zuverlässig positive geprüfte Konzentration in g/L",
          "soll": 2.0
        }
      ],
      "teile": [
        {
          "frage": "Bestimme die niedrigste zuverlässig positive Stufe und ordne die beiden kleineren Stufen ein.",
          "hinweis": "Wende die Regel auch auf gemischte Beobachtungen an.",
          "loesung": "2,0 g/L ist die kleinste geprüfte Stufe mit drei positiven Beobachtungen. 1,0 g/L ist uneinheitlich, 0,5 g/L bleibt dreimal ohne sichtbares Violett."
        },
        {
          "frage": "Berechne das Volumen der 4,0-g/L-Lösung für 6,0 mL einer neuen Stufe mit 1,5 g/L. Gib den Verdünnungsschritt an.",
          "hinweis": "Die Masse Albumin bleibt beim Verdünnen erhalten.",
          "loesung": "Die Massenkonzentration ist β = m / V. Da die Masse gleich bleibt, gilt β₁ · V₁ = β₂ · V₂. Daraus folgt V₁ = (1,5 g/L · 6,0 mL) / (4,0 g/L) = 2,25 mL als rechnerischer Ansatz. Entnimm dieses Volumen und fülle mit demselben Lösungsmittel auf insgesamt 6,0 mL auf."
        },
        {
          "frage": "Entwirf eine Verbesserung und beurteile die Übertragbarkeit auf eine trübe unbekannte Proteinlösung.",
          "hinweis": "Was verändert sich außer der Konzentration?",
          "loesung": "Prüfe weitere Zwischenstufen in unabhängigen Wiederholungen mit zufälliger Reihenfolge, gleichen Lichtbedingungen und verblindeter Ablesung. Die Regel beschreibt eine praktische Sichtgrenze dieser Albuminreihe. Trübung kann Licht streuen und andere Proteine können anders reagieren. Eine allgemeine analytische Nachweisgrenze ist damit nicht bestimmt."
        }
      ]
    },
    {
      "id": "A13-09",
      "titel": "Zwei Kandidaten, dasselbe Muster",
      "frage": "Vergleiche zuerst nur die beiden Reinstoffe. Entscheide dich im Auswahlfeld, bevor du den zweiten Schritt öffnest.",
      "material": [
        "Die farblose Probe enthält entweder nur Glycin (G) oder nur Gly–Gly (D). Bei gleicher Ausgangsstoffmenge zeigen beide Referenzen mit Ninhydrin Blauviolett und im Biuret-Vergleich Blau.",
        "Nach vollständiger Hydrolyse und Angleichung von pH und Volumen ist das korrigierte Ninhydrinsignal der Probe 1,96-mal so groß wie vorher. Nur für diese Kalibrierung gilt ein gleiches, lineares Signal je freier primärer Aminofunktion. Zulässige Abweichung vom Sollquotienten höchstens 0,10."
      ],
      "felder": [
        {
          "id": "wert",
          "titel": "b) Passender Kandidat",
          "soll": "D",
          "optionen": [
            [
              "G",
              "G"
            ],
            [
              "D",
              "D"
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
          "frage": "Erkläre die Mehrdeutigkeit der beiden Ausgangstests.",
          "hinweis": "Zähle primäre Aminoenden und Peptidbindungen je Teilchen.",
          "loesung": "G und D besitzen je eine freie primäre Aminofunktion. Beide reagieren mit Ninhydrin. G hat keine, D nur eine Peptidbindung. In dieser Reihe liefert keiner das typische Violett. Die Ausgangsfarben unterscheiden beide nicht."
        },
        {
          "frage": "Leite beide Sollquotienten her und entscheide mit der angegebenen Toleranz.",
          "hinweis": "Verfolge je ein Ausgangsteilchen durch die Hydrolyse.",
          "loesung": "G bleibt Glycin, also 1 / 1 = 1. D liefert zwei Glycinteilchen, also 2 / 1 = 2. Die Abweichungen betragen 0,96 bzw. 0,04. Nur D liegt innerhalb von 0,10. Das Urteil gilt für die beiden Kandidaten und das kalibrierte Modell."
        },
        {
          "frage": "Prüfe mit einem Gegenbeispiel, was der Messwert über die Reinheit aussagt. Vergleiche die Zahl der freien primären Aminofunktionen vor und nach der Hydrolyse. Nutze die Hilfen oder wähle als Zusatz eine eigene Zusammensetzung.",
          "hinweis": "Gehe von insgesamt 100 Ausgangsteilchen aus. Lege für G und D je eine Zeile mit den Anzahlen vor und nach der Spaltung an.",
          "weiter": "Prüfe 4 Teilchen Glycin und 96 Teilchen Gly–Gly. Wie viele freie primäre Aminofunktionen liefert jede Sorte jeweils?",
          "loesung": "4 G und 96 D tragen vor der Hydrolyse 4 + 96 = 100 freie primäre Aminofunktionen. Danach liefern sie 4 + 2 · 96 = 196. Der Quotient 196/100 = 1,96 passt exakt. Auch 1 G und 24 D ergeben 49/25 = 1,96. Der Messwert beweist keine Reinheit. Andere Gemische innerhalb der Toleranz sind ebenfalls möglich. Die Rechnung gilt nur für die hier kalibrierten Signale."
        }
      ],
      "stufe": {
        "ab": 2,
        "titel": "Nach der Auswahl · Wie weit reicht dein Urteil?",
        "material": [
          "Nun darf die Probe auch ein Gemisch aus G und D sein. Die Kalibrierung bleibt gleich."
        ]
      }
    }
  ]
};
