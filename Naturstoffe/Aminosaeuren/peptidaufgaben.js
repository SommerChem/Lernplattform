'use strict';

const peptidAufgaben = [
  {
    "id": "A08-01",
    "titel": "Wo sitzt die neue Bindung?",
    "frage": "Du erkennst die neue Bindung an ihren beiden Atomen. Verknüpfe Alanin links mit Glycin rechts.",
    "material": [
      "H₂N–CH(CH₃)–COOH + H₂N–CH₂–COOH. Die Aminogruppe von Alanin bleibt frei."
    ],
    "felder": [
      {
        "id": "wert",
        "titel": "b) Anzahl der H-Atome im Dipeptid",
        "soll": 10
      }
    ],
    "teile": [
      {
        "frage": "Benenne beide Bindungspartner atomgenau.",
        "hinweis": "Suche zuerst die Gruppe, die unverändert bleiben soll.",
        "loesung": "Das Carboxyl-C des Alanins verbindet sich mit dem Amino-N des Glycins. Das Amino-N des Alanins und die Carboxygruppe des Glycins liegen außen."
      },
      {
        "frage": "Zeichne Produkt und Nebenprodukt und ermittle die Summenformel des Peptids.",
        "hinweis": "Streiche formal OH und ein H an verschiedenen Edukten.",
        "loesung": "H₂N–CH(CH₃)–C(=O)–NH–CH₂–COOH + H₂O. Aus C₃H₇NO₂ + C₂H₅NO₂ werden nach Abzug von H₂O im Peptid C₅H₁₀N₂O₃. Die Bilanz beider Seiten ist ungeladen."
      },
      {
        "frage": "Grenze Peptidbindung und Peptidgruppe in deiner Zeichnung voneinander ab.",
        "hinweis": "Welche Nachbaratome gehören zur Amidfunktion?",
        "loesung": "Die neue C–N-Bindung ist nur ein Strich. Die Gruppe –C(=O)–NH– umfasst zusätzlich das Carbonyl-O und hier das H am N. Die C–N-Bindung im freien Aminoteil ist keine Peptidbindung."
      }
    ]
  },
  {
    "id": "A08-02",
    "titel": "Wahlauftrag · Eine Markierung verfolgen",
    "frage": "Bearbeite diesen Wahlauftrag nach deiner Hydrolysezeichnung.",
    "felder": [
      {
        "id": "wert",
        "titel": "a) Ort der Marke",
        "soll": "Wasser",
        "optionen": [
          [
            "Wasser",
            "Wasser"
          ],
          [
            "Peptid",
            "Peptid"
          ]
        ]
      }
    ],
    "teile": [
      {
        "frage": "Gib an, wo die Marke im Modell endet. Ordne auch die beiden H des Wassers zu.",
        "hinweis": "Trenne das Carbonyl-O vom OH-Sauerstoff.",
        "loesung": "Die Marke landet im Wasser. Das markierte OH von Gly liefert O und ein H des Wassers. Das zweite H stammt formal vom Amino-N des Alanins. Das Carbonyl-O bleibt am Gly-Rest."
      },
      {
        "frage": "Spalte ein unmarkiertes Gly–Ala formal mit H₂¹⁸O. Zeichne die markierte Gruppe.",
        "hinweis": "Lies die Zuordnung in Gegenrichtung.",
        "loesung": "An das Carbonyl-C des Gly-Rests tritt ¹⁸OH. Es entsteht H₂N–CH₂–C(=O)–¹⁸OH. Das andere H ergänzt das Amid-N zum Amino-N des Alanins. Das zweite Produkt ist H₂N–CH(CH₃)–COOH."
      },
      {
        "frage": "Beurteile die Behauptung, eine ausgeglichene Gleichung beweise diesen Weg im Experiment.",
        "hinweis": "Was könnte ein Austausch mit dem Lösungsmittel ändern?",
        "loesung": "Die Bilanz fixiert die Gesamtzahl markierter Atome. Sie legt weder die Zwischenstufen noch einen möglichen O-Austausch mit Wasser fest. Ein Vergleich mit einer Austauschkontrolle unter gleichen Bedingungen wäre nötig, selbst eine passende Endverteilung wäre kein eindeutiger Mechanismusbeweis."
      }
    ],
    "stufe": {
      "ab": 0,
      "feld": true,
      "titel": "Isotopenweg bei Bildung und Hydrolyse · mit Prüffeld",
      "material": [
        "Gly + Ala → Gly–Ala + Wasser. Nur das OH-Sauerstoffatom der Carboxygruppe von Gly ist mit ¹⁸O markiert. Verfolge die Atome in beiden Richtungen nach der formalen Zuordnung ohne Austausch mit dem Lösungsmittel.",
        "¹⁸O ist ein unterscheidbares Sauerstoffisotop. Es wird hier wie jedes andere O-Atom gebunden."
      ]
    }
  },
  {
    "id": "A08-03",
    "titel": "Ein Schnitt in der Mitte",
    "frage": "Du findest nach einem Schnitt die neuen Endgruppen. Ein Enzym trennt pro Kette ausschließlich die markierte Stelle.",
    "material": [
      "Gly–Ala ✂ Gly–Gly · Anfangsmenge 0,40 mmol Tetrapeptid. Alle Ketten reagieren einmal."
    ],
    "felder": [
      {
        "id": "wert",
        "titel": "b) Verbleibende Peptidbindungen in mmol, zwei Nachkommastellen",
        "soll": 0.8
      }
    ],
    "teile": [
      {
        "frage": "Zeichne beide Produkte der Hydrolyse als ungeladene Halbstrukturformeln. Markiere, wo H und OH aus dem Wasser hinzukommen.",
        "hinweis": "Trenne nach dem zweiten Carbonyl-C.",
        "loesung": "Links entsteht H₂N–CH₂–C(=O)–NH–CH(CH₃)–COOH, rechts H₂N–CH₂–C(=O)–NH–CH₂–COOH. OH ergänzt links die Carboxygruppe, H rechts die Aminogruppe."
      },
      {
        "frage": "Berechne Wasserbedarf und verbleibende Stoffmenge an Peptidbindungen.",
        "hinweis": "Zähle vor und nach dem Schnitt je Ausgangskette.",
        "loesung": "Eine von drei Bindungen wird hydrolysiert. 1 · 0,40 mmol = 0,40 mmol Wasser werden verbraucht. Zwei Bindungen bleiben je ursprünglicher Kette, zusammen 2 · 0,40 mmol = 0,80 mmol."
      },
      {
        "frage": "Prüfe, ob die Anzahl freier Aminoenden die Spaltung anzeigen kann.",
        "hinweis": "Vergleiche die Anzahl getrennter Ketten.",
        "loesung": "Die Ausgangskette hat ein freies Aminoende, die beiden Fragmente haben zusammen zwei. Der Anstieg von 0,40 auf 0,80 mmol zeigt bei selektiver Endgruppenbestimmung einen Schnitt je Kette im Mittel. Die Position lässt sich daraus allein nicht bestimmen."
      }
    ]
  },
  {
    "id": "A08-04",
    "titel": "Wahlauftrag · Eine Bilanz mit zwei Produkten",
    "frage": "Bearbeite diesen Wahlauftrag nach deiner Hydrolysezeichnung.",
    "felder": [
      {
        "id": "wert",
        "titel": "b) Tripeptid in mmol, zwei Nachkommastellen",
        "soll": 0.6
      }
    ],
    "teile": [
      {
        "frage": "Stelle für die Stoffmengen x des Di- und y des Tripeptids zwei Bilanzen auf.",
        "hinweis": "Zähle einmal Reste und einmal neue Verknüpfungen.",
        "loesung": "Die Restebilanz lautet 2x + 3y = 3,00 mmol. Pro Di- bzw. Tripeptid entstehen formal ein bzw. zwei Wasser. Damit x + 2y = 1,80 mmol. Die Wasserbilanz zählt die neuen Peptidbindungen. Sie beschreibt keinen Mechanismus."
      },
      {
        "frage": "Bestimme beide Produktmengen und prüfe sie durch Einsetzen.",
        "hinweis": "Verdopple die Wasserbilanz und ziehe die Restebilanz ab.",
        "loesung": "y = 3,60 mmol − 3,00 mmol = 0,60 mmol. x = 1,80 mmol − 1,20 mmol = 0,60 mmol. Probe für Reste 1,20 + 1,80 = 3,00 und für Wasser 0,60 + 1,20 = 1,80, jeweils in mmol."
      },
      {
        "frage": "Beurteile die Eindeutigkeit, falls auch lineare Tetrapeptide entstehen dürfen. Belege mit Zahlen.",
        "hinweis": "Tausche zwei Dreierketten gegen gleich viele Ketten anderer Längen.",
        "loesung": "Zwei Dreierketten lassen sich bilanziell durch eine Zweier- und eine Viererkette ersetzen. Auch 0,90 mmol Di-, 0 mmol Tri- und 0,30 mmol Tetrapeptid ergeben 1,80 + 1,20 = 3,00 mmol Reste und 0,90 + 0,90 = 1,80 mmol Wasser. Die Mischung ist nicht eindeutig."
      }
    ],
    "stufe": {
      "ab": 0,
      "feld": true,
      "titel": "Stoffmengen zweier linearer Produkte · mit Prüffeld",
      "material": [
        "3,00 mmol Glycin werden restlos in lineares Gly–Gly und Gly–Gly–Gly überführt. Formale Wasserabgabe 1,80 mmol."
      ]
    }
  },
  {
    "id": "A08-05",
    "titel": "Wasser als Reaktionspartner",
    "frage": "Du trennst die Spaltung von der Protonierung der Produkte. Vergleiche eine Stoffbilanz mit den in saurer Lösung auftretenden Ionen.",
    "material": [
      "Gly–Gly liegt anfangs als H₃N⁺–CH₂–C(=O)–NH–CH₂–COOH vor. Nach vollständiger Spaltung liegen beide Glycin-Teilchen als Kationen vor. Verwende H₃O⁺."
    ],
    "felder": [
      {
        "id": "wert",
        "titel": "b) Ladungszahl der Produktseite",
        "soll": 2
      }
    ],
    "teile": [
      {
        "frage": "Gib die formale Hydrolysegleichung in ungeladener Schreibweise an.",
        "hinweis": "Ergänze H und OH an der Schnittstelle.",
        "loesung": "H₂N–CH₂–C(=O)–NH–CH₂–COOH + H₂O → 2 H₂N–CH₂–COOH. Pro Bindung wird ein Wasser benötigt."
      },
      {
        "frage": "Formuliere die Nettogleichung für die vorgegebenen Ionen. Prüfe Ladungen und Atome.",
        "hinweis": "Protoniere das neu entstandene Aminoende mit Oxonium und kürze Wasser.",
        "loesung": "H₃N⁺–CH₂–C(=O)–NH–CH₂–COOH + H₃O⁺ → 2 H₃N⁺–CH₂–COOH. Links +1 + 1, rechts 2 · (+1). Jeweils vier C, zwölf H, zwei N und vier O. Gegenionen bleiben unverändert."
      },
      {
        "frage": "Erkläre, weshalb im zweiten Ansatz kein separates Wasser links stehen muss.",
        "hinweis": "Welche Reaktion liefert ein Wassermolekül zurück?",
        "loesung": "Die Hydrolyse verbraucht H₂O. Bei der anschließenden Bilanzierung von –NH₂ + H₃O⁺ → –NH₃⁺ + H₂O wird genau diese Menge frei. Die Kürzung ist eine Rechenoperation. Die Spaltung erfolgt in Wasser."
      }
    ]
  },
  {
    "id": "A08-06",
    "titel": "Wahlauftrag · Das Oktett prüfen",
    "frage": "Vergleiche zuerst die beiden Grenzformeln im Modell.",
    "felder": [
      {
        "id": "wert",
        "titel": "a) Elektronen um das Carbonyl-C im Fehlerbild",
        "soll": 10
      }
    ],
    "teile": [
      {
        "frage": "Zähle die Bindungselektronen am mittleren C im Fehlerbild.",
        "hinweis": "Eine Doppelbindung zählt mit vier Elektronen.",
        "loesung": "Doppelbindungen zu O und N plus eine Einfachbindung zum Nachbar-C ergeben 4 + 4 + 2 = 10 Elektronen. Das Kohlenstoffatom der zweiten Periode überschreitet sein Oktett."
      },
      {
        "frage": "Ergänze die freien Elektronenpaare in beiden vorgegebenen Grenzformeln. Zeige mit zwei Pfeilen, wie sich das Oktett erhalten lässt.",
        "hinweis": "Welche Bindungsordnung am C muss sich gleichzeitig ändern?",
        "loesung": "–C(=O)–NH– ↔ –C(–O⁻)=N⁺H–. Links O mit zwei freien Paaren, N mit einem. Ein gebogener Vollpfeil führt vom freien N-Paar in die C–N-Bindung, zugleich einer vom π-Paar der C=O-Bindung zum O. Rechts hat O drei freie Paare, N keines. Beide C-Darstellungen erfüllen die Oktettregel."
      },
      {
        "frage": "Begründe die Formalladungen rechts rechnerisch und deute ↔.",
        "hinweis": "Ordne jedem Atom die Hälfte der Bindungselektronen zu.",
        "loesung": "O erhält formal 6 + 1 Elektronen, also 6 − 7 = −1. N erhält 0 + 4, also 5 − 4 = +1. Die Summe ist null. ↔ verbindet zwei Beiträge zur Beschreibung eines delokalisierten Zustands. Die C–N-Bindung hat partiellen Doppelbindungscharakter. Drehen stört die Überlappung der p-Orbitale. Das begünstigt die annähernd ebene Peptidgruppe."
      }
    ],
    "stufe": {
      "ab": 0,
      "feld": true,
      "titel": "Grenzformeln und Elektronenpfeile · mit Prüffeld",
      "material": [
        "Aus –C(=O)–NH– soll durch Verschieben des freien N-Paares allein –C(=O)=N⁺H– entstehen. Beide äußeren Bindungen führen zu Kohlenstoffatomen.",
        "Zum Vergleich sind die Grenzformeln –C(=O)–NH– ↔ –C(–O⁻)=N⁺H– gegeben. Ein gebogener Pfeil zeigt vom Elektronenpaar zu seinem neuen Platz."
      ]
    }
  },
  {
    "id": "A08-07-abstand",
    "titel": "Was verrät die Bindungslänge?",
    "frage": "Du leitest aus Bindungslängen ab, wie beweglich die Peptidgruppe ist. Prüfe eine Deutung von Strukturdaten.",
    "material": [
      "Gerundete Vergleichswerte nach Klett, S. 197, B2. C–N im Amin 147 pm, in der Peptidgruppe 132 pm. Ein Team schließt auf eine reine Doppelbindung."
    ],
    "felder": [
      {
        "id": "kuerzer",
        "titel": "a) Kürzere C–N-Bindung",
        "soll": "Peptidgruppe",
        "optionen": [
          [
            "Amin",
            "Amin"
          ],
          [
            "Peptidgruppe",
            "Peptidgruppe"
          ]
        ]
      }
    ],
    "teile": [
      {
        "frage": "Vergleiche die beiden Abstände. Gib den Unterschied in pm an.",
        "hinweis": "Ziehe den kleineren Wert vom größeren ab.",
        "loesung": "Die C–N-Bindung der Peptidgruppe ist um 147 pm − 132 pm = 15 pm kürzer als die im Amin."
      },
      {
        "frage": "Verknüpfe die Beobachtung mit der Drehbarkeit.",
        "hinweis": "Welche Überlappung geht bei einer Verdrehung verloren?",
        "loesung": "Die Beteiligung des N-Paars am π-System erhöht die Bindungsordnung gegenüber einer Einfachbindung. Das passt zum kürzeren Abstand. Verdrehen schwächt die Überlappung der p-Orbitale und kostet Energie."
      },
      {
        "frage": "Bewerte den Schluss des Teams und nenne einen ergänzenden Befund.",
        "hinweis": "Liegt überhaupt eine Vergleichsreihe für reine Doppelbindungen vor?",
        "loesung": "Ein Amin als einziger Vergleich belegt nur eine Verkürzung. Auch partieller Doppelbindungscharakter erklärt sie. Die annähernde Planarität der lokalen Gruppe stützt das Delokalisierungsmodell. Ein exakter Bindungsgrad lässt sich aus dem Wertepaar nicht ablesen."
      }
    ]
  },
  {
    "id": "A08-08",
    "titel": "Drei Achsen im Modell",
    "frage": "Du unterscheidest die starre Stelle von ihren beweglicheren Nachbarn. Beurteile die Beweglichkeit von Gly–Ala anhand eines Ausschnitts.",
    "material": [
      "CH₂–C(=O)–NH–CH(CH₃). Achse I liegt zwischen CH₂ und Carbonyl-C, II zwischen Carbonyl-C und N, III zwischen N und CH.",
      "Die Ebene umfasst die vier Atome der Gruppe –C(=O)–NH– und die beiden unmittelbar angrenzenden C-Atome."
    ],
    "felder": [
      {
        "id": "wert",
        "titel": "a) Durch Amidmesomerie besonders gehemmte Achse",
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
        "frage": "Ordne die besonders gehemmte Achse zu und benenne die sechs annähernd koplanaren Atome.",
        "hinweis": "Berücksichtige das H am Amid-N.",
        "loesung": "II ist die Peptidbindung. In der lokalen Ebene liegen die beiden benachbarten α-C-Atome, Carbonyl-C und O sowie Amid-N und dessen H."
      },
      {
        "frage": "Vergleiche eine Verdrehung um I mit einer um II auf Elektronenebene.",
        "hinweis": "Betrachte die relative Orientierung von N und Carbonylgruppe.",
        "loesung": "Um I kann die Amidgruppe als Einheit gedreht werden, ohne ihre interne π-Überlappung aufzuheben. Bei II werden die beteiligten p-Orbitale gegeneinander verdreht. Auch I kann durch räumliche Hinderung eingeschränkt sein."
      },
      {
        "frage": "Widerlege die Folgerung, ein längeres Peptid müsse eine ebene Platte sein.",
        "hinweis": "Betrachte zwei Ebenen mit einem gemeinsamen Atom.",
        "loesung": "Benachbarte Peptidgruppen teilen ein α-C-Atom. Drehungen um die angrenzenden Einfachbindungen erlauben verschiedene Winkel zwischen ihren Ebenen. Lokale Planarität erzwingt deshalb keine gemeinsame Ebene der Kette."
      }
    ]
  },
  {
    "id": "A08-09",
    "titel": "Bilanz oder Syntheseweg?",
    "frage": "Was verrät die Nettogleichung über eine Peptidsynthese?",
    "material": [
      "Modellversuch A · Nach dem Mischen von Glycin und Alanin in Wasser bei Raumtemperatur ist zum Messzeitpunkt kein Peptid nachweisbar."
    ],
    "felder": [
      {
        "id": "wert",
        "titel": "b) In B direkt abgespaltenes Molekül",
        "soll": "ROH",
        "optionen": [
          [
            "H₂O",
            "H₂O"
          ],
          [
            "ROH",
            "ROH"
          ],
          [
            "CO₂",
            "CO₂"
          ]
        ]
      }
    ],
    "teile": [
      {
        "frage": "Vergleiche die formale Bilanz aus freien Aminosäuren mit Befund A.",
        "hinweis": "Trenne Produktformel und Geschwindigkeit.",
        "loesung": "Gly + Ala → Gly–Ala + H₂O gibt die formale Zusammensetzung an. In Wasser sind die Aminogruppen häufig protoniert, eine freie Carboxygruppe ist wenig reaktiv. Eine schnelle, selektive Bildung folgt daraus nicht. Unter der Nachweisgrenze bleibt eine kleine Umsetzung möglich."
      },
      {
        "frage": "Zeichne für B die Stoffgleichung mit Halbstrukturformeln. Welches zweite Produkt entsteht?",
        "hinweis": "Vergleiche die Bindungspartner des Carbonyl-C vor und nach der Reaktion. Was geschieht mit –OR?",
        "loesung": "H₂N–CH₂–C(=O)–OR + H₂N–CH(CH₃)–COOH → H₂N–CH₂–C(=O)–NH–CH(CH₃)–COOH + ROH. Beim Ersatz der OR-Gruppe durch den Aminoteil wird formal ein H auf OR übertragen."
      },
      {
        "frage": "Prüfe die Analogie von B zum Ribosom und benenne eine Grenze.",
        "hinweis": "Was trägt die wachsende Kette vor der Übertragung?",
        "loesung": "Auch am Ribosom wird eine an tRNA über eine Esterbindung aktivierte Acylgruppe auf eine Aminogruppe übertragen. Die bisherige Träger-tRNA wird frei. In B fehlt die Bindung des zweiten Bausteins an seine tRNA und die sequenzgesteuerte Auswahl. B erklärt die Reaktivität nur ausschnittsweise."
      }
    ],
    "stufe": {
      "ab": 1,
      "feld": true,
      "titel": "Wahlauftrag · Übertragung vom aktivierten Ester",
      "material": [
        "Modellversuch B · Ein aktivierter Glycinester Gly–OR reagiert mit Alanin zu Gly–Ala und einem weiteren Produkt. R ist ein organischer Rest. Die Aminogruppe ist reaktionsfähig.",
        "Am Ribosom ist die wachsende Kette über eine Esterbindung an tRNA gebunden. Die Aminogruppe des nächsten, an eine zweite tRNA gebundenen Bausteins übernimmt die Kette. Die Sequenz bestimmt die Auswahl."
      ]
    }
  },
  {
    "id": "A09-01",
    "titel": "Die Formel steht rückwärts",
    "frage": "Du liest die Reihenfolge auch bei gedrehter Zeichnung. Lies die Struktur unabhängig von der Position auf dem Papier.",
    "material": [
      "HOOC–CH₂–NH–C(=O)–CH(CH₃)–NH₂ · ungeladene Schreibweise."
    ],
    "felder": [
      {
        "id": "wert",
        "titel": "a) Folge in Leserichtung N→C",
        "soll": "Ala–Gly",
        "optionen": [
          [
            "Gly–Ala",
            "Gly–Ala"
          ],
          [
            "Ala–Gly",
            "Ala–Gly"
          ]
        ]
      }
    ],
    "teile": [
      {
        "frage": "Gib die Sequenz an und begründe den Startpunkt.",
        "hinweis": "Welches N ist nicht an ein Carbonyl-C gebunden?",
        "loesung": "Rechts steht die freie Aminogruppe am Baustein mit CH₃. Das ist Ala. Es folgt Gly mit CH₂ am freien Carboxyende. N→C ergibt Ala–Gly."
      },
      {
        "frage": "Zeichne den Sequenzumkehrer mit N links.",
        "hinweis": "Tausche die Bausteine, erhalte die Richtung der Amidfunktion.",
        "loesung": "Gly–Ala hat die Struktur H₂N–CH₂–C(=O)–NH–CH(CH₃)–COOH. Jetzt trägt der Rest mit CH₃ die freie Carboxygruppe."
      },
      {
        "frage": "Erkläre, weshalb bloßes Drehen der ersten Zeichnung diesen Umkehrer nicht erzeugt.",
        "hinweis": "Vergleiche die Bindungspartner des freien N.",
        "loesung": "Eine Drehung lässt das freie N am Ala-Rest. Im Umkehrer ist es mit dem CH₂ des Gly-Rests verknüpft. Es handelt sich bei gleicher Summenformel um verschiedene Konstitutionen."
      }
    ]
  },
  {
    "id": "A09-02",
    "titel": "Drei Plätze, zwei gleiche Reste",
    "frage": "Du grenzt mögliche Sequenzen mit Endgruppenbefunden ein. Ein vollständiges Hydrolysat enthält nur Gly und Ala im Stoffmengenverhältnis 2 zu 1.",
    "material": [
      "Einheitliches lineares Tripeptid mit freien Enden. Ein zweiter Test identifiziert Gly am N-Ende."
    ],
    "felder": [
      {
        "id": "wert",
        "titel": "a) Mögliche Sequenzen vor dem zweiten Test",
        "soll": 3
      }
    ],
    "teile": [
      {
        "frage": "Liste alle Folgen auf, die allein zum Hydrolysat passen.",
        "hinweis": "Variiere den Platz des einmaligen Bausteins.",
        "loesung": "Ala–Gly–Gly, Gly–Ala–Gly und Gly–Gly–Ala. Die beiden Gly sind ununterscheidbar, daher gibt es drei statt sechs Folgen."
      },
      {
        "frage": "Werte den zweiten Test aus und ordne jeder verbleibenden Folge den Umkehrer zu.",
        "hinweis": "Ein Umkehrer darf außerhalb der Restmenge liegen.",
        "loesung": "Ala–Gly–Gly scheidet aus. Gly–Ala–Gly liest sich rückwärts gleich. Der Umkehrer von Gly–Gly–Ala ist Ala–Gly–Gly und passt daher nicht zum zweiten Test."
      },
      {
        "frage": "Entwirf eine eindeutige dritte Untersuchung und sage die Befunde voraus.",
        "hinweis": "Welche Information bleibt beim vollständigen Abbau nicht erhalten?",
        "loesung": "Bestimme den C-terminalen Rest selektiv, etwa durch eine vom C-Ende her spaltende, für beide Reste geeignete Peptidase und Analyse der ersten Freisetzung. Gly zeigt Gly–Ala–Gly an, Ala zeigt Gly–Gly–Ala an. Die Vollhydrolyse löscht diese Positionsinformation."
      }
    ]
  },
  {
    "id": "A09-03",
    "titel": "Zwei Arten von Stickstoff",
    "frage": "Du erkennst, welche N-Atome zur Ladung beitragen. Prüfe eine Inventarliste für das Peptid Ala–Lys–Gly.",
    "material": [
      "Lys trägt in ungeladener Schreibweise –(CH₂)₄–NH₂. Alle Peptidbindungen verlaufen im Rückgrat. Betrachte anschließend pH 6,00."
    ],
    "felder": [
      {
        "id": "wert",
        "titel": "a) Anzahl aller N-Atome",
        "soll": 4
      }
    ],
    "teile": [
      {
        "frage": "Ordne alle N-Atome nach ihrer Funktion.",
        "hinweis": "Erfasse auch den Rest am mittleren Baustein.",
        "loesung": "Ein freies Amino-N an Ala, je ein Amid-N in Lys und Gly sowie ein Seitenketten-Amino-N in Lys ergeben vier N. Nur zwei sind Amin-Stickstoffe."
      },
      {
        "frage": "Gib die vorherrschenden Formen und die Ladungszahl an.",
        "hinweis": "Vergleiche 6,00 separat mit den drei relevanten pKₛ-Werten.",
        "loesung": "6,00 liegt unter 8,00 und 10,40. Beide freien Aminogruppen liegen überwiegend als –NH₃⁺ vor. Über 3,67 liegt das C-Ende als –COO⁻ vor. Die beiden Amidgruppen bleiben neutral. z = 1 + 1 − 1 = +1."
      },
      {
        "frage": "Beurteile die Regel „pro N ein Proton aufnehmen“ für diesen Fall.",
        "hinweis": "Was geschieht mit dem Elektronenpaar eines Amid-N?",
        "loesung": "Das freie Paar jedes Amid-N ist delokalisiert und für die Protonenaufnahme deutlich weniger verfügbar. Die Regel zählt zwei zusätzliche basische Zentren und würde hier fälschlich z = +3 liefern. Stark saure Sonderbedingungen liegen außerhalb des Modells."
      }
    ]
  },
  {
    "id": "A09-04",
    "titel": "Eine zusätzliche Säuregruppe",
    "frage": "Du erklärst den Ladungswechsel einer sauren Seitenkette. Verfolge den Wechsel des Puffers für Glu–Ala.",
    "material": [
      "Vergleiche pH 2,00, 6,00 und 12,00. Betrachte je Zentrum die häufigere Form. Das Peptid bleibt intakt."
    ],
    "felder": [
      {
        "id": "wert",
        "titel": "b) Ladungszahl bei pH 6,00",
        "soll": -1
      }
    ],
    "teile": [
      {
        "frage": "Identifiziere die beiden als Säuren titrierbaren Carboxygruppen.",
        "hinweis": "Folge der Kette bis zum freien Ende. Prüfe dann den Glu-Rest.",
        "loesung": "Frei sind die endständige Carboxygruppe des Ala-Rests und die Seitenkettengruppe –CH₂–CH₂–COOH von Glu. Das andere Carbonyl von Glu gehört zum Amid."
      },
      {
        "frage": "Erstelle eine Ladungsbilanz für jeden pH und benenne die Änderungen.",
        "hinweis": "Verwende stets die Reihenfolge N-Ende, C-Ende, Glu-Seite.",
        "loesung": "Bei 2,00 liegen alle drei Zentren unter ihrem pKₛ. Es folgt +1 + 0 + 0 = +1. Bei 6,00 haben beide COOH überwiegend H⁺ abgegeben, also +1 − 1 − 1 = −1. Bei 12,00 ist auch das Aminoende überwiegend deprotoniert, also 0 − 1 − 1 = −2."
      },
      {
        "frage": "Formuliere die Protonenabgabe der Seitenkette an Wasser einschließlich der Teilchenladungen bei bereits negativem C-Ende und positivem N-Ende.",
        "hinweis": "Bilanz für das ganze Peptid aufstellen.",
        "loesung": "P–COOH + H₂O ⇌ P–COO⁻ + H₃O⁺. P umfasst die sich kompensierenden Endladungen. Aus z = 0 werden −1 und +1. Ein H wandert von der Seitenkette zum Wasser."
      }
    ]
  },
  {
    "id": "A09-05",
    "titel": "Wasserhülle trotz Ladung null",
    "frage": "Du erklärst die Wasserhülle eines insgesamt neutralen Teilchens. Vergleiche zwei intakte Peptide im selben Puffer bei pH 6,00.",
    "material": [
      "X = Ala–Ala, Y = Lys–Glu. Die Konzentrationen sind gleich. Verwende die Struktur mit der jeweils häufigeren Gruppenform."
    ],
    "felder": [
      {
        "id": "wert",
        "titel": "a) Zahl geladener Gruppen in Y",
        "soll": 4
      }
    ],
    "teile": [
      {
        "frage": "Zähle geladene Gruppen und bestimme beide Nettoladungen.",
        "hinweis": "Zähle erst die Ladungsorte, dann ihre Vorzeichen.",
        "loesung": "Beide tragen NH₃⁺ und COO⁻ an den Enden. X hat zwei geladene Gruppen. Y trägt zusätzlich NH₃⁺ an Lys und COO⁻ an Glu, also vier. Beide Strukturen haben z = 0."
      },
      {
        "frage": "Skizziere die Orientierung von Wasser an den geladenen Gruppen und erläutere einen Unterschied zu Methylgruppen.",
        "hinweis": "Ordne die Partialladungen des Wassers zu.",
        "loesung": "Der negative O-Pol des Wassers richtet sich zu NH₃⁺, die positiven H-Pole richten sich zu COO⁻. Ion-Dipol-Wechselwirkungen und Wasserstoffbrücken sind möglich. Eine Methylgruppe bietet weder eine volle Ladung noch einen vergleichbaren Wasserstoffbrückenpartner."
      },
      {
        "frage": "Bewerte die Vorhersage, Y müsse genau doppelt so gut löslich sein wie X.",
        "hinweis": "Berücksichtige den Ausgangszustand beim Lösen eines Feststoffs.",
        "loesung": "Mehr zugängliche Ladungsorte können die Hydratation von Y begünstigen. Auch Anziehung im Feststoff, Abschirmung durch Ionen und Kontakte zwischen den Seitenketten verändern die Löslichkeit. Die Zahl der Ladungsorte liefert keinen Faktor. Vergleiche gesättigte Lösungen bei gleicher Temperatur und gleichem Puffer."
      }
    ]
  },
  {
    "id": "A09-06",
    "titel": "Wie verändert der Ringschluss die Wasserbilanz?",
    "frage": "Zeichne zuerst die lineare Kette Gly–Ala–Gly. Verbinde dann in deiner Skizze beide Enden zu einem Ring. Prüfe, für welche Form die Regel n − 1 gilt. Der Vergleich bereitet dich auf K06 vor.",
    "material": [
      "Summenformeln freier Bausteine Gly C₂H₅NO₂, Ala C₃H₇NO₂. Nur Verknüpfungen zwischen Amino- und Carboxyenden betrachten.",
      "Im Ring ist das letzte Carbonyl-C zusätzlich mit dem N des ersten Gly-Rests verbunden."
    ],
    "felder": [
      {
        "id": "wert",
        "titel": "a) H-Atome im linearen Produkt",
        "soll": 13
      }
    ],
    "teile": [
      {
        "frage": "Berechne die Summenformel beider Produkte aus den Bausteinen.",
        "hinweis": "Zähle auch die letzte Verknüpfung beim Ring.",
        "loesung": "Die Summe ist C₇H₁₇N₃O₆. Zwei H₂O weniger ergeben linear C₇H₁₃N₃O₄. Beim Ringschluss wird formal noch ein H₂O abgegeben. Es folgt C₇H₁₁N₃O₃."
      },
      {
        "frage": "Erläutere den Unterschied bei Endgruppen und Leserichtung.",
        "hinweis": "Gibt es nach Ringschluss noch einen ausgezeichneten Start?",
        "loesung": "Die lineare Kette hat ein freies N- und ein freies C-Ende. Nach dem Ringschluss sind beide verknüpft. Die Abfolge der Amidbindungen gibt weiter eine Richtung vor, aber es gibt kein freies Ende als eindeutigen Start."
      },
      {
        "frage": "Prüfe die Regel n−1 für die vollständige Hydrolyse. Liefert sie eine Aussage über die Herstellbarkeit?",
        "hinweis": "Zähle Kanten statt Bausteine.",
        "loesung": "Bei einer offenen unverzweigten Kette aus n Resten verbinden n−1 Bindungen die Nachbarn. Hier verbraucht ihre Spaltung zwei Wasser. Der Ring hat drei Bindungen und braucht drei Wasser. Die Bilanz sagt nichts über Ringspannung, Ausbeute oder einen geeigneten Syntheseweg."
      }
    ]
  },
  {
    "id": "A09-07",
    "titel": "Eine Spur zu viel?",
    "frage": "Du erklärst, warum weniger Spuren als Stoffe sichtbar sind. Ordne Proben einem idealisierten Trennbild zu.",
    "material": [
      "P = Gly–Lys, Q = Lys–Gly, R = Gly–Glu. Bei pH 6,00 gibt es nach derselben Laufzeit nur zwei sichtbare Spuren. Eine liegt 8 mm links vom Start zur Kathode (−), die andere 6 mm rechts zur Anode (+). Alle drei Peptide sind nachweisbar. Keine Strömung. Bei diesen drei Proben stimmt das mittlere Vorzeichen mit dem der jeweils häufigsten Form überein."
    ],
    "felder": [
      {
        "id": "wert",
        "titel": "b) Zahl der zur Kathode wandernden Stoffe",
        "soll": 2
      }
    ],
    "teile": [
      {
        "frage": "Ermittle die Ladungszahlen der drei Hauptformen aus den Gruppen.",
        "hinweis": "Welche Beiträge haben alle drei Peptide gemeinsam?",
        "loesung": "Bei 3,67 < 6,00 < 8,00 gleichen sich die beiden Endladungen +1 und −1 aus. Lys trägt bei 6,00 < 10,40 zusätzlich +1, Glu bei 6,00 > 4,25 zusätzlich −1. Daher gilt für P und Q jeweils z = +1, für R gilt z = −1."
      },
      {
        "frage": "Ordne die Stoffe den beiden Signalen zu und erkläre die Richtung.",
        "hinweis": "Ordne erst die Pole zu. Zwei Stoffe können in derselben Spur liegen.",
        "loesung": "P und Q haben im Mittel positive Ladung. Beide wandern zur Kathode und erscheinen links in derselben Spur. R hat im Mittel negative Ladung und wandert nach rechts zur Anode. Somit wandern zwei Stoffe zur Kathode."
      },
      {
        "frage": "Prüfe, ob die gemeinsame Spur die Identität von P und Q beweist.",
        "hinweis": "Welche Information geht im Ladungsmodell verloren?",
        "loesung": "P und Q sind Sequenzisomere mit verschiedenen N-Enden. Das Modell setzt dieselben Gruppenwerte ein. Auch bei kleinen Mobilitätsunterschieden können Signale unter der Auflösungsgrenze bleiben. Ein selektiver N-Endgruppen-Test könnte die Sequenzen unterscheiden."
      }
    ]
  },
  {
    "id": "A09-08-formen",
    "titel": "Welches Teilchen ist gezeichnet?",
    "frage": "Du unterscheidest bei gleichem pH zwei gleich häufige Formen. Prüfe die Aussage „Bei pH 8,00 trägt jedes Gly–Ala eine halbe negative Elementarladung.“",
    "material": [
      "Das C-Ende ist in beiden betrachteten Formen –COO⁻. Das N-Ende hat pKₛ = 8,00. Die seltene Form mit –COOH bleibt hier außer Betracht."
    ],
    "felder": [
      {
        "id": "ohne",
        "titel": "b) Ladungszahl mit –NH₂ am N-Ende",
        "soll": -1
      }
    ],
    "teile": [
      {
        "frage": "Vergleiche die Häufigkeit der beiden N-Endgruppen.",
        "hinweis": "Was gilt bei pH = pKₛ?",
        "loesung": "–NH₃⁺ und –NH₂ kommen im Verhältnis 1 ∶ 1 vor, da der pH dem Modellwert des N-Endes entspricht."
      },
      {
        "frage": "Zeichne beide Formen und bestimme jeweils z.",
        "hinweis": "Lass das C-Ende stehen und entferne nur ein Proton am N-Ende.",
        "loesung": "H₃N⁺–CH₂–C(=O)–NH–CH(CH₃)–COO⁻ hat z = +1 − 1 = 0. H₂N–CH₂–C(=O)–NH–CH(CH₃)–COO⁻ hat z = 0 − 1 = −1."
      },
      {
        "frage": "Beurteile die Aussage anhand der beiden Strukturen.",
        "hinweis": "Unterscheide ein einzelnes Teilchen vom Durchschnitt der Probe.",
        "loesung": "Jedes dieser Teilchen hat z = 0 oder z = −1. Eine halbe negative Elementarladung pro Teilchen beschreibt hier den Durchschnitt einer gleich großen Anzahl beider Formen. Sie lässt sich keinem einzelnen Molekül zuordnen."
      }
    ]
  },
  {
    "id": "A09-09",
    "titel": "Eine Sequenz aus Bruchstücken",
    "frage": "Du setzt überlappende Fragmente zu einer Sequenz zusammen. Rekonstruiere eine unbekannte lineare Kette mit freien Enden.",
    "material": [
      "Vollhydrolyse einer reinen Probe ergibt 1,20 mmol Gly, 0,60 mmol Lys und 0,60 mmol Glu. Kettenlänge vier. Verschiedene Teilhydrolysen liefern die zusammenhängenden Abschnitte Lys–Gly–Glu und Gly–Glu–Gly, beide in N→C-Richtung."
    ],
    "felder": [
      {
        "id": "wert",
        "titel": "b) Verbrauch an Wasser bei Vollhydrolyse in mmol, zwei Nachkommastellen",
        "soll": 1.8
      }
    ],
    "teile": [
      {
        "frage": "Ermittle die Sequenz und begründe ihre Eindeutigkeit.",
        "hinweis": "Wie viele Plätze müssen zwei Dreierstücke in vier Positionen teilen?",
        "loesung": "Gly–Glu ist zugleich Ende des ersten und Beginn des zweiten Fragments. Die Überlappung um zwei Stellen ergibt Lys–Gly–Glu–Gly. Umgekehrt passt Glu–Gly nicht auf Lys–Gly. Die Zusammensetzung 1 : 2 : 1 für Lys, Gly und Glu stimmt."
      },
      {
        "frage": "Berechne Kettenmenge und Wasserbedarf.",
        "hinweis": "Dividiere die Summe der freigesetzten Mengen durch die Kettenlänge.",
        "loesung": "2,40 mmol Reste / 4 = 0,60 mmol Ketten. Jede hat drei Peptidbindungen. 3 · 0,60 mmol = 1,80 mmol Wasser werden formal verbraucht."
      },
      {
        "frage": "Beurteile, ob allein die Vollhydrolyse und das erste Fragment genügen.",
        "hinweis": "Setze den verbleibenden Rest an beide Enden.",
        "loesung": "Nein. Auch Gly–Lys–Gly–Glu enthält Lys–Gly–Glu und liefert dasselbe Hydrolysat. Erst das zweite Fragment schließt diese Folge aus, weil nach Glu noch Gly stehen muss."
      }
    ]
  },
  {
    "id": "A09-10-vergleich",
    "titel": "Gleiche Länge, gleiche Ladung?",
    "frage": "Du prüfst, was Ladungen über die Zusammensetzung und die Reihenfolge verraten. Ordne zwei unbekannte Tripeptide zu.",
    "material": [
      "X = Ala–Gly–Lys und Y = Ala–Gly–Glu. Bei pH 6,00 trägt die Hauptform von Probe I die Ladungszahl −1, die von Probe II die Ladungszahl +1. Alle Enden sind frei."
    ],
    "felder": [
      {
        "id": "probe",
        "titel": "b) Probe mit X",
        "soll": "II",
        "optionen": [
          [
            "I",
            "I"
          ],
          [
            "II",
            "II"
          ]
        ]
      }
    ],
    "teile": [
      {
        "frage": "Zeichne für X und Y die letzten Reste mit allen freien Gruppen bei pH 6,00.",
        "hinweis": "Beginne mit –C(=O)–NH– und ergänze CH mit seiner Seitenkette sowie das C-Ende.",
        "loesung": "X endet auf –C(=O)–NH–CH[(CH₂)₄–NH₃⁺]–COO⁻. Y endet auf –C(=O)–NH–CH(CH₂–CH₂–COO⁻)–COO⁻. Der pH liegt unter 10,40 und über 4,25 sowie 3,67."
      },
      {
        "frage": "Ordne die Proben anhand der vollständigen Ladungsbilanz zu.",
        "hinweis": "Welche Gruppe am ersten Ala fehlt noch in deiner Zeichnung?",
        "loesung": "Beide haben am Ala bei 6,00 < 8,00 ein –NH₃⁺. Das freie C-Ende liefert jeweils −1. X hat mit Lys z = +1 − 1 + 1 = +1 und gehört zu II. Y hat mit Glu z = +1 − 1 − 1 = −1 und gehört zu I."
      },
      {
        "frage": "Beurteile, ob die Ladungszahl von II auch die Position des Lys-Rests beweist. Gib eine Gegenprobe an.",
        "hinweis": "Verschiebe Lys an den Anfang. Welche Gruppen bleiben frei?",
        "loesung": "Nein. Lys–Gly–Ala hat bei pH 6,00 ebenfalls ein positives N-Ende, eine positive Lys-Seite und ein negatives C-Ende. Ein Test auf den N-terminalen Rest unterscheidet Ala bei X von Lys im Gegenbeispiel. Auch ein passendes Teilhydrolysat kann die Reihenfolge belegen."
      }
    ]
  }
];
