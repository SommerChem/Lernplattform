'use strict';

const ladungsAufgaben = {
  "5": [
    {
      "id": "A05-01",
      "titel": "Zwei Formeln für denselben Stoff",
      "frage": "Du unterscheidest die Schreibweise im Atlas von der Form im Kristall. Zwei ungeordnete Karten zeigen Glycin. Eine gehört zum Atlas, die andere zum Strukturmodell eines Kristalls.",
      "material": [
        "I   H₂N–CH₂–COOH",
        "II   H₃N⁺–CH₂–COO⁻"
      ],
      "teile": [
        {
          "frage": "Gib für beide Schreibweisen Summenformel, lokale Formalladungen und Ladungszahl z an.",
          "hinweis": "Zähle alle Wasserstoffatome einschließlich derer an N und O.",
          "loesung": "Beide ergeben C₂H₅NO₂. In I tragen alle Atome die Formalladung null. In II trägt N die Ladung +1, das Carboxylat insgesamt −1. Damit ist z in beiden Fällen 0."
        },
        {
          "frage": "Ordne die Karten zu. Erkläre anhand der Protonenverteilung, warum die Atlasformel allein den Zusammenhalt im Kristall nicht erklärt.",
          "hinweis": "An welcher Gruppe fehlt in II ein Proton und wo erscheint es?",
          "loesung": "I ist die Atlasformel, II zeigt das Zwitterion im Kristall. Formal wechselt ein Proton von COOH zu NH₂. Erst II zeigt, wo sich NH₃⁺ und COO⁻ benachbarter Teilchen elektrostatisch anziehen können. Die Bindungsfolge der schweren Atome bleibt gleich."
        }
      ],
      "felder": [
        {
          "id": "wert",
          "titel": "Zwitterion im Kristall",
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
              "beide",
              "beide"
            ]
          ]
        }
      ]
    },
    {
      "id": "A05-02",
      "titel": "Welche Ladung trägt das Carboxylat?",
      "frage": "Du zählst die Ladung einer Gruppe auch bei zwei Grenzformeln nur einmal. Ein Ausschnitt einer Grenzformel lautet –C(=O)–O⁻. Das einfach gebundene O hat drei freie Elektronenpaare.",
      "material": [],
      "teile": [
        {
          "frage": "Bestimme die Formalladung des einfach gebundenen O-Atoms. Zeichne die zweite Grenzformel, indem du die Rollen der beiden O-Atome vertauschst.",
          "hinweis": "Ein freies O-Atom hat sechs Valenzelektronen. Ordne dem gebundenen O alle freien und die Hälfte der bindenden Elektronen zu.",
          "loesung": "O werden 6 freie Elektronen und 1 Bindungselektron zugeordnet. 6 − 7 = −1. Beim zweiten Grenzbild –C(–O⁻)=O wechseln Doppelbindung und negative Formalladung die O-Position, die Atome bleiben am Platz."
        },
        {
          "frage": "Ein Mitschüler zählt beide Minuszeichen aus beiden Bildern. Korrigiere seine Bilanz für das Glycin-Zwitterion.",
          "hinweis": "Stellen die Zeichnungen zwei Gruppen im selben Teilchen dar?",
          "loesung": "Die Grenzformeln beschreiben dieselbe delokalisierte Verteilung. Das Carboxylat zählt einmal mit −1, die Ammoniumgruppe mit +1. Die Summe ist null. Die negative Ladung springt auch nicht zwischen den O-Atomen hin und her."
        }
      ],
      "felder": [
        {
          "id": "wert",
          "titel": "Formalladungszahl des einfach gebundenen O (nur Zahl)",
          "soll": -1
        }
      ]
    },
    {
      "id": "A05-03",
      "titel": "Ein Proton aus der Lösung",
      "frage": "Du findest die Stelle der Protonenaufnahme beim Ansäuern. Eine Alaninlösung enthält vorwiegend H₃N⁺–CH(CH₃)–COO⁻. Sie wird stark angesäuert.",
      "material": [],
      "teile": [
        {
          "frage": "Zeichne die entstehende Hauptform in der Reaktionsgleichung mit H₃O⁺ und überprüfe die Ladungsbilanz.",
          "hinweis": "Welche Gruppe kann mit einem Proton wieder COOH bilden?",
          "loesung": "H₃N⁺–CH(CH₃)–COO⁻ + H₃O⁺ ⇌ H₃N⁺–CH(CH₃)–COOH + H₂O. Die Ladungssumme ist links 0 + 1 und rechts 1 + 0."
        },
        {
          "frage": "Benenne beide konjugierten Paare in der Reihenfolge Säure/Base und erläutere die Rolle des Zwitterions.",
          "hinweis": "Vergleiche bei jedem Paar den Protonenbestand.",
          "loesung": "H₃O⁺/H₂O und Alanin-Kation/Alanin-Zwitterion unterscheiden sich jeweils um H⁺. In der Hinreaktion gibt H₃O⁺ dieses Proton ab. Das Zwitterion nimmt es am Carboxylat auf und wirkt als Base."
        }
      ],
      "felder": [
        {
          "id": "wert",
          "titel": "Rolle des Zwitterions bei der Hinreaktion",
          "soll": "Base",
          "optionen": [
            [
              "Säure",
              "Säure"
            ],
            [
              "Base",
              "Base"
            ]
          ]
        }
      ]
    },
    {
      "id": "A05-04",
      "titel": "Ein Proton an Hydroxid abgeben",
      "frage": "Du zeigst mit zwei Reaktionen, wie der Partner die Rolle von Glycin bestimmt. Ausgangsteilchen ist H₃N⁺–CH₂–COO⁻. Der pH-Wert wird mit Natronlauge stark erhöht.",
      "material": [],
      "teile": [
        {
          "frage": "Formuliere die Reaktion mit OH⁻ in Strukturformeln. Gib beide Säure-Base-Paare an.",
          "hinweis": "Betrachte die positiv geladene Gruppe.",
          "loesung": "H₃N⁺–CH₂–COO⁻ + OH⁻ ⇌ H₂N–CH₂–COO⁻ + H₂O. Vom N geht ein Proton auf OH⁻ über. Säure/Base sind Glycin-Zwitterion/Glycin-Anion und H₂O/OH⁻. Beide Seiten tragen insgesamt −1."
        },
        {
          "frage": "Begründe mit einer zweiten Reaktion, warum dieses Glycin-Teilchen ein Ampholyt ist.",
          "hinweis": "Ersetze Hydroxid durch einen Protonendonator.",
          "loesung": "Gegenüber OH⁻ war das Zwitterion Säure. Gegenüber H₃O⁺ reagiert es als Base, denn H₃N⁺–CH₂–COO⁻ + H₃O⁺ ⇌ H₃N⁺–CH₂–COOH + H₂O. Je nach Partner kann es ein Proton abgeben oder aufnehmen."
        }
      ]
    },
    {
      "id": "A05-05",
      "titel": "Warum lässt sich Glycin nicht einfach verdampfen?",
      "frage": "Du erklärst eine Stoffeigenschaft mit den Kräften im Gitter. Ein weißer Glycinkristall zeigt beim starken Erhitzen Zersetzung. Eine Vergleichsprobe aus kleinen unpolaren Molekülen verdampft bereits bei deutlich niedrigerer Temperatur.",
      "material": [],
      "teile": [
        {
          "frage": "Erkläre den Unterschied über die Anziehung zwischen benachbarten Teilchen.",
          "hinweis": "Betrachte geladene Gruppen an zwei verschiedenen Teilchen.",
          "loesung": "Im Glycingitter ziehen sich NH₃⁺ und COO⁻ benachbarter Zwitterionen elektrostatisch an. Hinzu kommen Wasserstoffbrücken-Wechselwirkungen. Die Trennung erfordert viel Energie. Zwischen kleinen unpolaren Molekülen wirken vor allem schwächere London-Kräfte."
        },
        {
          "frage": "Beurteile die Aussage „Die Zersetzungstemperatur ist der Siedepunkt von Glycin“.",
          "hinweis": "Was müsste nach Kondensation des Dampfes vorliegen?",
          "loesung": "Beim Sieden wechseln intakte Teilchen in die Gasphase. Bei der Zersetzung entstehen andere Stoffe, da Bindungen innerhalb der Teilchen umgebaut werden. Der Befund liefert daher keinen Siedepunkt des intakten Glycins."
        }
      ]
    },
    {
      "id": "A05-06",
      "titel": "Die erste Wasserhülle",
      "frage": "Du verknüpfst die Orientierung von Wasser mit der Löslichkeit. Zwei Skizzen zeigen Wasser neben einem Zwitterion.",
      "material": [
        "P   N–H···O(H)₂ und COO⁻···H–OH",
        "Q   N–H···H–OH und COO⁻···O(H)₂",
        "Die Punkte markieren nahe Kontakte."
      ],
      "teile": [
        {
          "frage": "Ordne dem Zwitterion die günstigere Wasserhülle zu und begründe beide Kontakte mit Partialladungen.",
          "hinweis": "Markiere am Wasser das elektronegativere Atom.",
          "loesung": "P passt. Das O-Atom des Wassers ist partiell negativ und zeigt zur positiven Ammoniumgruppe. Ein partiell positives H-Atom zeigt zum negativen Carboxylat. So entstehen günstige Ion-Dipol- und Wasserstoffbrücken-Wechselwirkungen."
        },
        {
          "frage": "Beurteile die Prognose „Alle Aminosäuren lösen sich deshalb gleich gut in Wasser“.",
          "hinweis": "Welche Kontakte müssen vor der Hydratation gelöst werden?",
          "loesung": "Die Hydratation stabilisiert gelöste Teilchen. Gleichzeitig müssen Kontakte im Kristall und zwischen Wassermolekülen umgeordnet werden. Unterschiedliche Seitenketten verändern Gitter und Hydratation. Auch die Protonierung hängt vom pH ab. Ohne weitere Daten folgt keine gleiche Löslichkeit."
        }
      ],
      "felder": [
        {
          "id": "wert",
          "titel": "Plausiblere Skizze",
          "soll": "P",
          "optionen": [
            [
              "P",
              "P"
            ],
            [
              "Q",
              "Q"
            ]
          ]
        }
      ]
    },
    {
      "id": "A05-07",
      "titel": "Eine Stufe im Teilchenmodell",
      "frage": "Du unterscheidest die häufigste Form vom Vorzeichen der mittleren Ladung. Vergleiche Glycin im Teilchenmodell bei pH 1,34 und 3,34. Der erste pKₛ beträgt 2,34, der zweite 9,60.",
      "material": [],
      "teile": [
        {
          "frage": "Zeichne für jeden pH-Wert die jeweils häufigste Form. Lies den Kationenanteil bei 3,34 auf eine Nachkommastelle ab.",
          "hinweis": "Vergleiche jeden pH mit 2,34. Nutze für den Anteil die Zahlen neben den Symbolen.",
          "loesung": "Bei 1,34 überwiegt H₃N⁺–CH₂–COOH. Bei 3,34 überwiegt H₃N⁺–CH₂–COO⁻, denn oberhalb von 2,34 ist die Abgabe am Carboxyl begünstigt. Angezeigt werden 9,09 % Kationen, also rund 9,1 %."
        },
        {
          "frage": "Begründe, warum bei pH 3,34 trotz saurer Lösung das Zwitterion überwiegt und die mittlere Ladung positiv bleibt.",
          "hinweis": "Welche Form kommt außer dem Zwitterion häufiger vor, das Kation oder das Anion?",
          "loesung": "3,34 liegt zwischen beiden pKₛ-Werten. Die Carboxygruppe ist meist deprotoniert, die Ammoniumgruppe noch protoniert. Die Zwitterionen tragen in der Summe null bei. Den rund 9,1 % Kationen stehen weniger als 0,01 % Anionen gegenüber. Der positive Beitrag überwiegt."
        }
      ],
      "felder": [
        {
          "id": "wert",
          "titel": "Kationenanteil bei pH 3,34 in % (eine Nachkommastelle, nur Zahl)",
          "soll": 9.1
        }
      ]
    },
    {
      "id": "A05-08",
      "titel": "Was misst die Leitfähigkeit?",
      "frage": "Du prüfst mit einer Blindprobe, welchen Einfluss das zugesetzte Salz auf die Leitfähigkeit hat. Fiktive Messreihe bei 25 °C, gleiche Messzelle und gleiche Glycinkonzentration in G und GS.",
      "material": [
        "Wasser 2 µS/cm · G mit Glycin 8 µS/cm",
        "S mit NaCl 122 µS/cm · GS mit Glycin und derselben NaCl-Konzentration 129 µS/cm"
      ],
      "teile": [
        {
          "frage": "Vergleiche die Änderungen G → GS und Wasser → S. Erkläre den dominierenden Effekt.",
          "hinweis": "Bilde zunächst beide Differenzen mit Einheit.",
          "loesung": "129 − 8 = 121 µS/cm und 122 − 2 = 120 µS/cm. Beide Anstiege sind ähnlich. Die beweglichen Na⁺- und Cl⁻-Ionen tragen den zusätzlichen Strom in beiden Proben."
        },
        {
          "frage": "Beurteile die Aussage „In GS ist praktisch jedes Glycin-Teilchen ein Kation“. Schlage eine Kontrolle der Protonierung vor.",
          "hinweis": "Welche anderen Ladungsträger sind vorhanden?",
          "loesung": "Schon die salzhaltige Blindprobe S leitet fast so gut wie GS. Die Messung summiert Beiträge aller beweglichen Ionen und verrät kein Vorzeichen für Glycin. Bestimme den pH von GS und vergleiche ihn mit den für das Medium passenden pKₛ-Werten."
        }
      ],
      "felder": [
        {
          "id": "wert",
          "titel": "Zunahme von G zu GS in µS/cm (nur Zahl)",
          "soll": 121
        }
      ]
    },
    {
      "id": "A05-09",
      "titel": "Ein zusätzliches Säurezentrum",
      "frage": "Du beziehst die Seitenkette in deine Ladungsbilanz ein. Bei einem Modellteilchen der Glutaminsäure liegt H₃N⁺–CH(CH₂–CH₂–COOH)–COO⁻ vor. Als Nächstes wird ein Proton der Seitenkette auf Wasser übertragen.",
      "material": [],
      "teile": [
        {
          "frage": "Formuliere die Reaktion und bestimme beide Ladungszahlen der Aminosäure.",
          "hinweis": "Lass die Gruppen außerhalb der Klammer unverändert.",
          "loesung": "H₃N⁺–CH(CH₂–CH₂–COOH)–COO⁻ + H₂O ⇌ H₃N⁺–CH(CH₂–CH₂–COO⁻)–COO⁻ + H₃O⁺. Aus +1 − 1 = 0 wird +1 − 1 − 1 = −1. H₃O⁺ gleicht das Minus aus."
        },
        {
          "frage": "Beurteile die Regel „Sobald Plus und Minus vorkommen, ist das Teilchen insgesamt neutral“. Gib ein tragfähiges Kriterium an.",
          "hinweis": "Zähle die Beträge und Häufigkeiten aller Formalladungen.",
          "loesung": "Das Produkt enthält beide Vorzeichen und ist dennoch ein Anion. Nur wenn die Summe aller positiven Ladungen den Betrag aller negativen Ladungen erreicht, ist z = 0. Für ein Zwitterion müssen zusätzlich beide Vorzeichen im selben Teilchen vorkommen."
        }
      ],
      "felder": [
        {
          "id": "wert",
          "titel": "z der Aminosäure nach der Abgabe (nur Zahl)",
          "soll": -1
        }
      ]
    }
  ],
  "6": [
    {
      "id": "A06-01",
      "titel": "Die neutrale Stufe finden",
      "frage": "Du bestimmst aus der Ladungsfolge die Nachbarn der neutralen Stufe. Für freies Serin bleibt die OH-Gruppe im betrachteten Bereich unverändert. pKₛ₁ = 2,21 und pKₛ₂ = 9,15.",
      "material": [],
      "teile": [
        {
          "frage": "Zeichne die drei nacheinander entstehenden Ladungsformen einschließlich der vollständig protonierten Ausgangsform und gib jeweils z an.",
          "hinweis": "Setze für R die Gruppe –CH₂OH ein.",
          "loesung": "H₃N⁺–CH(CH₂OH)–COOH trägt +1. Nach Abgabe am Carboxyl liegt H₃N⁺–CH(CH₂OH)–COO⁻ mit z = 0 vor. Nach Abgabe am N folgt H₂N–CH(CH₂OH)–COO⁻ mit −1."
        },
        {
          "frage": "Ermittle den pI und benenne die beiden konjugierten Paare, die du verwendest.",
          "hinweis": "Welche beiden Übergänge führen zur neutralen Form hin und von ihr weg?",
          "loesung": "Kation/Zwitterion und Zwitterion/Anion grenzen an z = 0. Bei gleicher Konzentration von Kation und Anion ist die mittlere Ladungszahl null. pI = (2,21 + 9,15)/2 = 5,68."
        }
      ],
      "felder": [
        {
          "id": "wert",
          "titel": "pI (nur Zahl)",
          "soll": 5.68
        }
      ]
    },
    {
      "id": "A06-02",
      "titel": "Werte aus einer Tabelle sortieren",
      "frage": "Du wählst bei zwei Carboxygruppen das passende Wertepaar. Für Asparaginsäure mit R = –CH₂–COOH sind die pKₛ-Werte nach Gruppen angegeben. Nutze für den pI die Näherung mit den beiden Nachbarstufen und runde erst am Ende kaufmännisch.",
      "material": [
        "Ammoniumgruppe 9,60 · Carboxygruppe der Seitenkette 3,65 · übrige Carboxygruppe 1,88"
      ],
      "teile": [
        {
          "frage": "Ordne die Abgaben bei steigendem pH und zeichne die Form der Ladungszahl null.",
          "hinweis": "Beginne mit zwei COOH-Gruppen und einer Ammoniumgruppe.",
          "loesung": "Die stärker saure COOH-Gruppe gibt zuerst ab (1,88), dann die der Seitenkette (3,65), zuletzt NH₃⁺ (9,60). Aus +1 wird 0, dann −1 und schließlich −2. Die neutrale Stufe ist H₃N⁺–CH(CH₂–COOH)–COO⁻."
        },
        {
          "frage": "Berechne den pI näherungsweise. Begründe anhand der Abstände, ob du die letzte Stufe vernachlässigen darfst.",
          "hinweis": "Suche die Null in der Ladungsfolge. Wie weit liegt 9,60 vom berechneten pI entfernt?",
          "loesung": "Der erste Übergang führt zu z = 0, der zweite davon weg. pI ≈ (1,88 + 3,65)/2 = 2,765 ≈ 2,77. Die letzte Abgabe bei 9,60 liegt fast sieben pH-Einheiten höher. In der Nähe von 2,77 spielt die zweifach negative Form daher kaum eine Rolle."
        }
      ],
      "felder": [
        {
          "id": "wert",
          "titel": "pI nach der Nachbarregel auf zwei Nachkommastellen (nur Zahl)",
          "soll": 2.77
        }
      ]
    },
    {
      "id": "A06-03",
      "titel": "Ein fehlerhaftes Lysin-Protokoll",
      "frage": "Du erkennst, warum eine zweite Aminogruppe die Auswahl verändert. Im Protokoll steht „Bei Lysin nehme ich wie bei Glutaminsäure die ersten zwei Werte.“",
      "material": [
        "Lysin hat zwei protonierbare Aminogruppen. Die pKₛ-Werte sind 2,18, 8,95 und 10,53."
      ],
      "teile": [
        {
          "frage": "Berechne das Protokollergebnis kaufmännisch auf zwei Nachkommastellen und bestimme die dort dominierende Ladungsstufe.",
          "hinweis": "Berücksichtige die zweite Ammoniumgruppe schon zu Beginn.",
          "loesung": "(2,18 + 8,95)/2 = 5,565 ≈ 5,57. Voll protoniert ist z = +2. Nach der ersten Abgabe am Carboxyl bleibt z = +1. Diese Form überwiegt zwischen den ersten beiden Stufen deutlich bei 5,57."
        },
        {
          "frage": "Korrigiere das Verfahren, berechne den pI und prüfe das Ergebnis im Modell.",
          "hinweis": "Suche die Abgabe, bei der erstmals z = 0 erreicht wird.",
          "loesung": "Die Folge lautet +2 → +1 → 0 → −1. Erst die Abgabe an einer Ammoniumgruppe liefert z = 0. Daher pI ≈ (8,95 + 10,53)/2 = 9,74. Bei diesem pH bleibt die Lysinspur im Modell auf der Startlinie."
        }
      ],
      "felder": [
        {
          "id": "wert",
          "titel": "Korrigierter pI · begründe die Wahl der Nachbarn in der Notiz",
          "soll": 9.74
        }
      ]
    },
    {
      "id": "A06-04-spur",
      "titel": "Viele Zwitterionen und trotzdem eine Drift?",
      "frage": "Du leitest die Wanderungsrichtung aus der mittleren Ladung der Aminosäure ab. Ein vereinfachtes Teilchenbild zeigt drei Gruppen einer Aminosäure im selben Puffer. Der Träger ruht.",
      "material": [
        "40 Kationen (je +1) · 450 Zwitterionen (je 0) · 10 Anionen (je −1)",
        "Ladungsbeiträge der drei Gruppen in Elementarladungen  +40, 0 und −10. Links liegt der Pluspol."
      ],
      "teile": [
        {
          "frage": "Gib die häufigste Form an. Vergleiche die Ladungsbeiträge und ordne den pH relativ zum pI ein.",
          "hinweis": "Welche beiden Gruppen bestimmen das Vorzeichen?",
          "loesung": "450 der 500 Teilchen sind Zwitterionen. Sie tragen zur mittleren Ladung der Aminosäure nichts bei. +40 überwiegt gegenüber −10. Die Aminosäure ist im Mittel positiv geladen, also ist pH < pI."
        },
        {
          "frage": "Beurteile die Vorhersage „Der Fleck bleibt am Start“. Gib Pol und Seite für den Schwerpunkt an.",
          "hinweis": "Verwechsle die Ladung der Hauptform nicht mit dem Vorzeichen für die ganze Aminosäureprobe.",
          "loesung": "Die Vorhersage ist falsch. Bei schnellem Protonenaustausch bestimmt das positive mittlere Vorzeichen die Richtung. Der Schwerpunkt wandert zum Minuspol, also zur Kathode rechts. Die Strecke folgt daraus nicht."
        }
      ],
      "felder": [
        {
          "id": "pol",
          "titel": "Ziel des Schwerpunkts",
          "soll": "Kathode",
          "optionen": [
            [
              "Anode",
              "Anode"
            ],
            [
              "Kathode",
              "Kathode"
            ],
            [
              "Startlinie",
              "Startlinie"
            ]
          ]
        }
      ]
    },
    {
      "id": "A06-05",
      "titel": "Drei Spuren bei einem pH-Wert",
      "frage": "Du sagst drei Spuren voraus und erklärst die Breite eines Flecks. Ein gepufferter Träger hat pH 5,97. Links liegt die Kathode, rechts die Anode. Berechne die drei pI-Werte mit dem Datenblatt und gleiche die Vorhersage im Modell ab.",
      "material": [],
      "teile": [
        {
          "frage": "Ordne Glycin, Glutaminsäure und Lysin je eine Spurposition zu. Begründe aus dem Vergleich mit dem pI.",
          "hinweis": "Trage die drei pI-Werte auf einer pH-Achse ein.",
          "loesung": "Glycin (+1, 0, −1) ergibt (2,34 + 9,60)/2 = 5,97. Glutaminsäure (+1, 0, −1, −2) ergibt näherungsweise (2,19 + 4,25)/2 = 3,22. Für Lysin (+2, +1, 0, −1) gilt pI ≈ (8,95 + 10,53)/2 = 9,74. Bei 5,97 ist ihre mittlere Ladung negativ, sie wandert nach rechts zur Anode (+). Lysin mit pI ≈ 9,74 ist im Mittel positiv und wandert nach links zur Kathode (−). Glycin mit pI = 5,97 bleibt im Mittel am Start."
        },
        {
          "frage": "Erkläre, weshalb der Glycinfleck trotz unveränderter Mitte breiter werden kann.",
          "hinweis": "Unterscheide ungeordnete Bewegung und gerichteten Transport.",
          "loesung": "Am pI verschwindet die gerichtete Nettowanderung. Die thermische Bewegung bleibt bestehen. Durch Diffusion verteilt sich Glycin auch ohne Verschiebung des Schwerpunkts auf eine größere Fläche. Das Richtungsmodell lässt diese Verbreiterung weg."
        }
      ],
      "felder": [
        {
          "id": "wert",
          "titel": "Spur links",
          "soll": "Lysin",
          "optionen": [
            [
              "Glycin",
              "Glycin"
            ],
            [
              "Lysin",
              "Lysin"
            ],
            [
              "Glutaminsäure",
              "Glutaminsäure"
            ]
          ]
        }
      ]
    },
    {
      "id": "A06-06",
      "titel": "Stimmt die Polung?",
      "frage": "Du prüfst die Polung mit einer zweiten Probe. Eine Lysinprobe wandert bei pH 7,00 nach rechts. Die Zeichnung trägt links ein Minus und rechts ein Plus. Es gibt keine Strömung. Für den Vergleich gelten pI(Lysin) ≈ 9,74 und pI(Glutaminsäure) ≈ 3,22.",
      "material": [],
      "teile": [
        {
          "frage": "Prüfe, ob die Beschriftung zur Beobachtung passt, wenn Probe und pH stimmen.",
          "hinweis": "Bestimme zuerst das Vorzeichen der mittleren Ladung.",
          "loesung": "7,00 liegt unter 9,74. Lysin ist im Mittel positiv und wandert zur negativen Kathode. Die beobachtete Bewegung nach rechts verlangt rechts ein Minus. Die Zeichnung widerspricht dem Befund."
        },
        {
          "frage": "Entwirf mit Glutaminsäure eine Gegenprobe für die vermutete Verpolung. Prüfe beide Polungen im Modell.",
          "hinweis": "Halte Puffer und Elektrodenpositionen fest und ändere nur die Polung.",
          "loesung": "Glutaminsäure läuft bei pH 7,00 wegen 7,00 > 3,22 zur positiven Anode. Bei tatsächlicher Verpolung muss sie nach links und Lysin nach rechts laufen. Nach Korrektur kehren beide um. Bleibt nur eine Spur unerwartet, reicht die Verpolung als Erklärung nicht."
        }
      ]
    },
    {
      "id": "A06-07",
      "titel": "Ist die Trennung eindeutig?",
      "frage": "Du planst einen zweiten Lauf, um zwei Kandidaten zu unterscheiden. Eine unbekannte Probe U stammt aus genau einem der drei Vorratsgefäße Glycin, Glutaminsäure oder Lysin. Bei pH 4,00 wandert U zur Kathode. Es liegen nur Richtungsdaten vor.",
      "material": [
        "Modell-pI · Glycin 5,97 · Glutaminsäure 3,22 · Lysin 9,74."
      ],
      "teile": [
        {
          "frage": "Grenze die Identität ein und begründe den Ausschluss.",
          "hinweis": "Für welche Kandidaten ist der pI größer als 4,00?",
          "loesung": "Die Kathode zieht im Mittel positive Teilchen an. Glycin (5,97) und Lysin (9,74) kommen infrage. Glutaminsäure (3,22) wäre bei pH 4,00 im Mittel negativ und liefe zur Anode."
        },
        {
          "frage": "Plane einen zweiten Lauf zur eindeutigen Entscheidung im Modell und gib die erwarteten Befunde an.",
          "hinweis": "Wähle einen pH zwischen den beiden verbliebenen pI-Werten.",
          "loesung": "Bei pH 7,00 liegt Glycin oberhalb seines pI und läuft zur Anode. Lysin liegt unterhalb seines pI und läuft zur Kathode. Parallel aufgetragene Referenzen prüfen Polung und Auflösung, denn die Drift von Glycin kann klein sein. Jeder geeignet auflösbare Lauf zwischen 5,97 und 9,74 ist möglich."
        }
      ],
      "felder": [
        {
          "id": "wert",
          "titel": "Zahl der verbleibenden Kandidaten nach Lauf 1 (nur Zahl)",
          "soll": 2
        }
      ]
    },
    {
      "id": "A06-08",
      "titel": "Wahlaufgabe vor K03 · Abstand von der Startlinie",
      "frage": "Du trennst die elektrische Wanderung von der Strömung. Fiktive Messwerte bei pH 7,00 nach 20 min. Positive Ortswerte weisen zur Anode. Ein neutraler Marker zeigt die gemeinsame Strömung an.",
      "material": [
        "Marker +4 mm · Probe X +1 mm · Probe Y +9 mm"
      ],
      "teile": [
        {
          "frage": "Berechne für X und Y die Verschiebung relativ zum Marker.",
          "hinweis": "Ziehe die Verschiebung des Markers mit Vorzeichen ab.",
          "loesung": "Für X gilt Δx = (+1 − 4) mm = −3 mm, für Y Δx = (+9 − 4) mm = +5 mm. Bezogen auf das mitbewegte Medium driftet X zur Kathode und Y zur Anode."
        },
        {
          "frage": "Beurteile die Behauptung „Beide pI-Werte liegen unter 7“. Gib die Voraussetzung deiner Korrektur an.",
          "hinweis": "Ordne erst die korrigierten Richtungen den Vorzeichen zu.",
          "loesung": "X hat eine positive mittlere Ladung und damit pI > 7. Y hat eine negative mittlere Ladung und pI < 7. Nur für Y stimmt die Aussage. Voraussetzung ist, dass der Marker selbst keine elektrische Drift zeigt und alle drei dieselbe Strömung erfahren."
        }
      ],
      "felder": [
        {
          "id": "wert",
          "titel": "Korrigierte Verschiebung von X in mm (nur Zahl mit Vorzeichen)",
          "soll": -3
        }
      ]
    },
    {
      "id": "A06-09",
      "titel": "Kann man den pI ablesen?",
      "frage": "Du grenzt den pI trotz begrenzter Messgenauigkeit ein. Für eine unbekannte Aminosäure wurden gleich lange Läufe bei identischer Polung durchgeführt. Strömung ist ausgeschlossen. Unter 0,5 mm ist keine Richtung auflösbar.",
      "material": [
        "pH 5,60 · 1,2 mm zur Kathode",
        "pH 5,80 · kein auflösbarer Weg",
        "pH 6,00 · 0,8 mm zur Anode"
      ],
      "teile": [
        {
          "frage": "Grenze den pI mit den beiden aufgelösten Beobachtungen ein.",
          "hinweis": "Welche der beiden Beobachtungen liefert die untere Grenze?",
          "loesung": "Bei 5,60 ist die Probe im Mittel positiv, also pI > 5,60. Bei 6,00 ist sie im Mittel negativ, also pI < 6,00. Damit gilt 5,60 < pI < 6,00."
        },
        {
          "frage": "Beurteile die Angabe pI = 5,80 und plane eine genauere Bestimmung.",
          "hinweis": "Was sagt eine Nachweisgrenze über kleine Verschiebungen?",
          "loesung": "5,80 ist plausibel. Jeder Weg unter 0,5 mm bliebe aber unentdeckt. Prüfe etwa 5,70 und 5,90 mit Referenzspuren und höherer Ortsauflösung. Verkleinere das Intervall zwischen entgegengesetzten Richtungen weiter und gib die verbleibende Unsicherheit an."
        }
      ]
    },
    {
      "id": "A06-10-trennung",
      "titel": "Ein Lauf für drei Proben",
      "frage": "Du wählst einen Puffer für drei Positionen und prüfst die Grenzen des Modells. Auf drei parallelen Spuren sollen Glycin, Glutaminsäure und Lysin drei verschiedene Positionen einnehmen. Es zählt nur die Richtung relativ zur Startlinie.",
      "material": [
        "Puffer A · pH 4,00   |   B · pH 5,97   |   C · pH 7,00",
        "pI · Glutaminsäure 3,22 · Glycin 5,97 · Lysin 9,74. Links liegt die Kathode (−). Strömung ist ausgeschlossen."
      ],
      "teile": [
        {
          "frage": "Vergleiche die drei Puffer. Begründe, welcher im Richtungsmodell alle drei Positionen unterscheidbar macht.",
          "hinweis": "Prüfe für jede Probe, ob der Puffer-pH unter, auf oder über ihrem pI liegt.",
          "loesung": "In der Reihenfolge Glutaminsäure, Glycin, Lysin ergibt sich für A rechts, links, links. Für B folgt rechts, Start, links. Für C folgt rechts, rechts, links. Oberhalb des pI geht es zur Anode, unterhalb zur Kathode. Nur B liefert drei verschiedene Positionen."
        },
        {
          "frage": "Beurteile, ob damit auch im Versuch drei getrennte Flecken einer Mischung garantiert sind. Plane eine Kontrolle.",
          "hinweis": "Welche Informationen über Weg und Breite fehlen im Modell?",
          "loesung": "Eine Richtung garantiert keine messbare Strecke. Langsame Wanderung und Diffusion können zu überlappenden Flecken führen. Trage unter denselben Bedingungen die drei Reinstoffe neben der Mischung auf. Prüfe, ob die Abstände im Verhältnis zu den Fleckbreiten groß genug sind und die Lagen mit den Referenzen übereinstimmen."
        }
      ]
    }
  ]
};
