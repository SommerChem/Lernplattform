'use strict';

const titrationsAufgaben = [
  {
    "id": "A07-01",
    "titel": "Wahlaufgabe · Was steckt in der Startlösung?",
    "frage": "Modellvergleich zum Start von S. Zeichne zuerst die Hauptform wie in b). Prüfe dann, warum die vorgelegte Säuremenge nicht direkt den pH liefert.",
    "material": [
      "Ansatzprotokoll · 10,00 mL HCl mit 0,200 mol/L, 2,00 mmol Glycin, mit Wasser auf 20,00 mL ergänzt.",
      "Vor Zugabe von NaOH · c(H₃O⁺) = 0,0192 mol/L im Modell."
    ],
    "felder": [
      {
        "id": "wert",
        "titel": "a) Chloridmenge in mmol",
        "soll": 2
      }
    ],
    "teile": [
      {
        "frage": "Berechne die Stoffmenge Chlorid und die analytische HCl-Konzentration nach dem Auffüllen.",
        "hinweis": "HCl liefert gleich viele Chlorid-Ionen wie Protonen. Beim Auffüllen bleibt die Chloridmenge erhalten. Durch welches Volumen musst du sie teilen?",
        "loesung": "HCl liefert äquimolar Cl⁻. 0,200 mmol/mL · 10,00 mL = 2,00 mmol. Bezogen auf 20,00 mL sind das 0,100 mol/L analytisch."
      },
      {
        "frage": "Zeichne die überwiegende Glycinform im sauren Ansatz S und überprüfe deine Wahl über den Start-pH.",
        "hinweis": "Vergleiche den pH mit dem ersten pKₛ. Die analytische HCl-Konzentration ist hier nicht die freie Oxoniumkonzentration.",
        "loesung": "pH = −lg(0,0192) ≈ 1,72. Dieser Wert liegt unter 2,34. Am häufigsten ist daher H₃N⁺–CH₂–COOH (H₂G⁺). Ein Teil der zugegebenen Protonen ist an Glycin gebunden."
      },
      {
        "frage": "Erkläre mit einer Reaktionsgleichung, warum selbst bei äquimolarer HCl-Zugabe HG vorliegt.",
        "hinweis": "Betrachte Wasser als Protonenakzeptor.",
        "loesung": "H₂G⁺ + H₂O ⇌ HG + H₃O⁺. Die Protonierung ist umkehrbar. Die vorgelegte Säuremenge verteilt sich auf gebundene und freie Protonenäquivalente."
      }
    ]
  },
  {
    "id": "A07-02",
    "titel": "Zwei Stufen auf einer Bürettenskala",
    "frage": "Du ordnest halbe und ganze Stufen über die zugegebene Stoffmenge zu. S wird mit der konzentrierteren Maßlösung titriert.",
    "material": [
      "c(NaOH) = 0,200 mol/L · Markierungen bei 5,00, 10,00, 15,00 und 20,00 mL."
    ],
    "felder": [
      {
        "id": "wert",
        "titel": "b) Volumen am HÄP 2 in mL",
        "soll": 15
      }
    ],
    "teile": [
      {
        "frage": "Formuliere die beiden Nettoreaktionen der Glycinformen mit OH⁻ und nenne die jeweils abgebende Gruppe.",
        "hinweis": "Verfolge die Ladung von +1 über 0 nach −1.",
        "loesung": "H₂G⁺ + OH⁻ ⇌ HG + H₂O an der Carboxygruppe. HG + OH⁻ ⇌ G⁻ + H₂O an der Ammoniumgruppe. Pro Stufe und Teilchen geht ein Proton über."
      },
      {
        "frage": "Ordne die vier Markierungen den beiden HÄP und ÄP zu. Begründe mit Stoffmengen. Gib an beiden ÄP die Hauptform an.",
        "hinweis": "Berechne zuerst die Länge einer ganzen Stufe.",
        "loesung": "2,00 mmol/(0,200 mmol/mL) = 10,00 mL pro Stufe. 5,00 mL sind HÄP 1, 10,00 mL ÄP 1. Der zweite Abschnitt beginnt dort. Seine Mitte ist bei 10,00 + 5,00 = 15,00 mL, sein Ende bei 20,00 mL. Bei 10,00 mL überwiegt HG, bei 20,00 mL G⁻."
      },
      {
        "frage": "Sage voraus, welche Markierungen für F mit derselben Maßlösung charakteristisch bleiben. Begründe.",
        "hinweis": "Welche Protonenmenge fehlt gegenüber S?",
        "loesung": "Ohne zusätzliche HCl entfällt die erste Portion von 2,00 mmol Base. Ausgehend von formal HG bleiben 5,00 mL als HÄP und 10,00 mL als ÄP der einzigen Stufe zu G⁻. Bei 15,00 und 20,00 mL herrscht Überschuss."
      }
    ]
  },
  {
    "id": "A07-03",
    "titel": "Zwei Flaschen, derselbe Messpunkt",
    "frage": "Du prüfst, welche Bedeutung der Startansatz für den pH am Äquivalenzpunkt hat. Auf zwei Ausdrucke wurde jeweils „pI bei 20 mL“ geschrieben. Prüfe den Vermerk.",
    "material": [
      "Modellprotokoll · je 0,100 mol/L NaOH · pH bei 0,00 / 20,00 mL",
      "X · 1,72 / 5,99",
      "Y · 5,98 / 11,14"
    ],
    "felder": [
      {
        "id": "wert",
        "titel": "b) pI von Glycin, zwei Nachkommastellen",
        "soll": 5.97
      }
    ],
    "teile": [
      {
        "frage": "Ordne X und Y den Proben zu und benenne jeweils die vorherrschende Form bei 20,00 mL.",
        "hinweis": "Vergleiche zuerst die Startwerte.",
        "loesung": "X beginnt bei 1,72 unter pKₛ₁ = 2,34. H₂G⁺ überwiegt, also ist X die angesäuerte Probe S. Die 2,00 mmol NaOH gleichen HCl aus, HG überwiegt. Y beginnt bei 5,98 mit überwiegend HG nahe dem pI, also F. Dieselbe Base setzt formal alles HG zu G⁻ um, das nun überwiegt."
      },
      {
        "frage": "Berechne den pI aus der Ladungsfolge. Begründe die Wahl der Werte.",
        "hinweis": "Welche beiden Übergänge schließen die Stufe mit z = 0 ein?",
        "loesung": "In der Folge +1 → 0 → −1 grenzen beide Übergänge an HG. Im Glycinmodell gilt pI = (2,34 + 9,60)/2 = 5,97. Dann gleichen sich die Beiträge von H₂G⁺ und G⁻ aus."
      },
      {
        "frage": "Beurteile beide Vermerke anhand der Modellwerte und der Reaktion am letzten ÄP.",
        "hinweis": "Vergleiche jeden pH mit 5,97. Welche Form reagiert mit Wasser als Base?",
        "loesung": "In X liegt ÄP 1 mit pH 5,99 nahe am pI, aber 5,99 ≠ 5,97. In Y ist bei 20,00 mL bereits der letzte ÄP erreicht. G⁻ + H₂O ⇌ HG + OH⁻ erklärt pH 11,14. Hier liegt schon der Startwert 5,98 nahe am pI. Die Volumenangabe allein reicht nicht."
      }
    ]
  },
  {
    "id": "A07-04",
    "titel": "Ein Puffer nimmt Lauge auf",
    "frage": "Du berechnest die Wirkung einer Basenzugabe und prüfst die letzte Dezimalstelle. Probe S hat 30,00 mL NaOH erhalten. Weitere 2,00 mL kommen hinzu.",
    "material": [
      "0,100 mmol NaOH je mL. Vergleiche bei 32,00 mL mit dem Labor. Öffne dort „Stoffmengen im Modell“."
    ],
    "felder": [
      {
        "id": "wert",
        "titel": "b) pH nach Zugabe aus der Vorbilanz, zwei Nachkommastellen",
        "soll": 9.78
      }
    ],
    "teile": [
      {
        "frage": "Benenne das Pufferpaar und beschreibe die Wirkung bei Zugabe von Säure und von Base.",
        "hinweis": "Betrachte die zweite Abgabe.",
        "loesung": "HG fängt OH⁻ unter Bildung von G⁻ und Wasser ab. G⁻ bindet ein Proton von H₃O⁺ unter Bildung von HG und Wasser. So wird jeweils ein Partner in den anderen umgewandelt."
      },
      {
        "frage": "Berechne die formalen Mengen beider Partner. Bestimme daraus den pH mit der Vorbilanz und runde am Ende auf zwei Nachkommastellen.",
        "hinweis": "Ziehe von der gesamten NaOH-Menge zuerst 2,00 mmol für HCl ab. Wie viel HG wird zu G⁻? Setze die formalen Mengen als n(G⁻)/n(HG) ein. Runde nur den fertigen pH auf zwei Nachkommastellen.",
        "loesung": "Bei 30,00 mL sind 0,100 mmol/mL · 30,00 mL = 3,00 mmol NaOH zugegeben. Nach Ausgleich der HCl bleiben 1,00 mmol für HG + OH⁻ → G⁻ + H₂O. Es liegen formal je 1,00 mmol vor. Weitere 0,100 mmol/mL · 2,00 mL = 0,200 mmol OH⁻ ergeben 0,800 mmol HG und 1,200 mmol G⁻. pH ≈ 9,60 + lg(1,200/0,800) = 9,77609… ≈ 9,78."
      },
      {
        "frage": "Vergleiche das gerundete Ergebnis mit dem Labor. Erkläre den Unterschied mithilfe der Rundungsgrenze 9,775.",
        "hinweis": "Im Labor ist ein kleiner Teil des Hydroxids frei. Wurde damit mehr oder weniger HG umgesetzt als formal angenommen?",
        "loesung": "Im Labor liest du 9,77 ab. Etwa 0,0031 mmol OH⁻ liegen frei vor. Gegenüber 0,800 mmol sind das weniger als 0,4 %. Bei diesem pH spielen H₃O⁺ und H₂G⁺ kaum eine Rolle. Die Näherung ist also brauchbar. Dennoch wurde ein wenig weniger HG umgesetzt. Das Verhältnis G⁻ zu HG fällt kleiner aus. Mit den korrigierten Mengen ergibt sich 9,60 + lg(1,1969/0,8031) ≈ 9,773. Damit liegt das Ergebnis knapp unter 9,775. Die Vorbilanz liefert 9,776 und damit gerundet 9,78. Beide stimmen auf eine Nachkommastelle überein."
      }
    ]
  },
  {
    "id": "A07-05",
    "titel": "Die Säureseite eines Puffers",
    "frage": "Du unterscheidest Säurezugabe und Verdünnung bei gleichem Endvolumen. Zwei gleich große Portionen eines Glycinpuffers werden verglichen.",
    "material": [
      "Je 50,00 mL wie S nach 30,00 mL NaOH. Formal 1,00 mmol HG und 1,00 mmol G⁻, dazu 3,00 mmol Na⁺ und 2,00 mmol Cl⁻.",
      "Zu P kommen 2,00 mL HCl mit 0,100 mol/L, zu W 2,00 mL Wasser."
    ],
    "felder": [
      {
        "id": "wert",
        "titel": "b) pH von P aus der Vorbilanz, zwei Nachkommastellen",
        "soll": 9.42
      }
    ],
    "teile": [
      {
        "frage": "Ermittle die formalen Mengen der Partner und der Zuschauerionen in P.",
        "hinweis": "Chlorid bleibt nach der Protonenübertragung in der Lösung.",
        "loesung": "0,100 mmol/mL · 2,00 mL = 0,200 mmol HCl. G⁻ + H₃O⁺ ⇌ HG + H₂O liefert formal 0,800 mmol G⁻ und 1,200 mmol HG. Na⁺ bleibt bei 3,00 mmol, Cl⁻ steigt auf 2,200 mmol."
      },
      {
        "frage": "Vergleiche die pH-Werte von P und W näherungsweise. Prüfe die Größenordnung des freien Hydroxids.",
        "hinweis": "Nutze das Verhältnis Base/Säure. Schätze anschließend mit c(OH⁻) ≈ 10 hoch (pH − 14) mol/L die freie Menge in 52,00 mL.",
        "loesung": "P ergibt 9,60 + lg(0,800/1,200) ≈ 9,42. Bei W kürzt sich die Verdünnung, 9,60 + lg(1) = 9,60. Aus 0,052 L · 10 hoch (pH − 14) mol/L folgen rund 0,0014 bzw. 0,0021 mmol OH⁻. Beide sind klein gegenüber 0,800 mmol. Die sauren Nebenbeiträge sind bei pH über 9 sehr klein."
      },
      {
        "frage": "Beurteile die Aussage „Verdünnen hat überhaupt keine Wirkung auf einen Puffer“.",
        "hinweis": "Vergleiche gleich große entnommene Volumina vor und nach dem Verdünnen.",
        "loesung": "In W bleibt der pH näherungsweise gleich. Die Summe der formalen Partnerkonzentrationen sinkt aber von 2/50 = 0,0400 auf 2/52 ≈ 0,0385 mol/L. Pro mL stehen weniger Partner zum Abfangen bereit. Die Gesamtmenge beider Partner im ganzen Gefäß bleibt erhalten. Bei starker Verdünnung gewinnen Wasserionen an Bedeutung."
      }
    ]
  },
  {
    "id": "A07-06",
    "titel": "Mit Wahlrechnung · Ein Äquivalenzpunkt im Basischen",
    "frage": "Du erklärst den basischen Äquivalenzpunkt mit der Reaktion des Glycinats. Am zweiten ÄP der Probe S meldet eine Gruppe pH 7,00. Prüfe den Befund.",
    "material": [
      "S bei 40,00 mL · Rund 96,6 % G⁻ und 3,4 % HG. H₂G⁺ ist vernachlässigbar."
    ],
    "felder": [
      {
        "id": "wert",
        "titel": "b) pH anhand des Anteils, zwei Nachkommastellen",
        "soll": 11.05
      }
    ],
    "teile": [
      {
        "frage": "Formuliere die Gleichung der Basenreaktion. Begründe, warum sie hier wichtig ist.",
        "hinweis": "Welcher Partner von HG kann Wasser ein Proton entziehen?",
        "loesung": "G⁻ + H₂O ⇌ HG + OH⁻. Formal sind 4,00 mmol NaOH vollständig für die zwei Stufen eingesetzt, aber die entstandenen Glycinat-Ionen bilden mit Wasser erneut OH⁻."
      },
      {
        "frage": "Entscheide, auf welcher Seite von pH 7 der Wert liegen muss. Für die Wahlrechnung nutze die genaueren Modelldaten.",
        "hinweis": "Jedes neu gebildete HG steht für ein aus Wasser aufgenommenes Proton.",
        "loesung": "Die Bildung von OH⁻ führt zu pH > 7. n(HG) = 2,00 mmol · 0,033967 = 0,067934 mmol ≈ n(OH⁻). In 60,00 mL ergibt das 0,0011322 mol/L. pOH = −lg(0,0011322) ≈ 2,946, pH ≈ 14 − 2,946 ≈ 11,05. Aus dem Wasserprodukt folgen nur etwa 8,8 · 10⁻¹² mol/L H₃O⁺."
      },
      {
        "frage": "Beurteile den Befund und die Idee, den pH mit den formalen Restmengen in der Puffergleichung zu bestimmen.",
        "hinweis": "Unterscheide formales und tatsächlich vorhandenes HG.",
        "loesung": "7,00 widerspricht der deutlichen Basenreaktion. Die formale Menge HG ist am ÄP null. Damit ist der formale Quotient unzulässig. Hier braucht man das Basengleichgewicht oder Angaben zur tatsächlichen Zusammensetzung. Prüfe Probenansatz und pH-Kalibrierung."
      }
    ],
    "rechnung": "Der Modellanteil von HG beträgt 3,3967 %. Ermittle daraus c(OH⁻) und den pH. Prüfe, ob du H₃O⁺ vernachlässigen darfst."
  },
  {
    "id": "A07-07",
    "titel": "Mit Wahlrechnung · Nach dem letzten Tropfen",
    "frage": "Du prüfst, wie genau der Laugenüberschuss den pH beschreibt. Eine Auswertung benutzt nach dem zweiten ÄP nur den Laugenüberschuss.",
    "material": [
      "S · 50,00 mL NaOH zugegeben. Die Rechnung der Gruppe lautet „1,00 mmol geteilt durch 20,00 mL“.",
      "Überschussrechnung und Gleichgewichtsmodell liefern auf eine Nachkommastelle pH 12,2. Das Modell liefert vor dem Runden einen etwas höheren pH als die Überschussrechnung."
    ],
    "felder": [
      {
        "id": "wert",
        "titel": "b) pH nur aus dem Überschuss, zwei Nachkommastellen",
        "soll": 12.15
      }
    ],
    "teile": [
      {
        "frage": "Rekonstruiere den Zähler und korrigiere den Nenner.",
        "hinweis": "Wo verteilen sich die überschüssigen Ionen?",
        "loesung": "5,00 mmol NaOH minus 2,00 mmol für HCl und 2,00 mmol für HG ergeben 1,00 mmol Überschuss. Die gesamte Lösung umfasst 20,00 + 50,00 = 70,00 mL."
      },
      {
        "frage": "Erkläre, wann der Überschuss allein den pH gut beschreibt. Verwende für die Wahlrechnung das Gesamtvolumen.",
        "hinweis": "Vergleiche den Beitrag aus dem Überschuss mit dem zusätzlichen OH⁻ aus der Reaktion von G⁻ mit Wasser. Rechne mit dem ungerundeten Quotienten.",
        "loesung": "c(OH⁻) ≈ 1,00 mmol/70,00 mL = 0,0142857… mol/L. pH ≈ 14 + lg(1/70) = 12,15490… ≈ 12,15. Die Schätzung setzt voraus, dass die Basenreaktion von G⁻ wenig beiträgt."
      },
      {
        "frage": "Erkläre die Richtung der Abweichung. Prüfe bei der Wahlrechnung die Genauigkeit auf eine und zwei Nachkommastellen.",
        "hinweis": "Runde jeden ungekürzten Wert direkt auf die verlangte Stelle. Welche Reaktion liefert zusätzlich OH⁻?",
        "loesung": "12,15490… und 12,1573 ergeben beide 12,2. Auf zwei Stellen erhält man 12,15 bzw. 12,16. Die Überschussrechnung unterschätzt den pH geringfügig, weil G⁻ + H₂O ⇌ HG + OH⁻ weiteres Hydroxid liefert."
      }
    ],
    "rechnung": "Berechne den pH allein aus dem Überschuss. Vergleiche mit dem Modellwert 12,1573 und runde beide Werte jeweils direkt auf die verlangte Stelle."
  },
  {
    "id": "A07-08-kurve",
    "titel": "Zwei Marken für die erste Stufe",
    "frage": "Du unterscheidest die halbe Zugabe von gleichen Anteilen im Gleichgewicht. Im Labor liegen die halbe Zugabe und der Schnittpunkt der Anteile an verschiedenen Stellen. Prüfe, ob das zusammenpasst.",
    "material": [
      "Ansatz S · c(NaOH) = 0,100 mol/L · pKₛ₁ = 2,34",
      "Marke A · 8,69 mL · pH 2,34 · H₂G⁺ und HG je rund 50 %",
      "Marke B · 10,00 mL · pH 2,44 · H₂G⁺ rund 44,5 %, HG rund 55,5 %"
    ],
    "felder": [
      {
        "id": "marke",
        "titel": "a) Stöchiometrischer HÄP 1",
        "soll": "B",
        "optionen": [
          [
            "A",
            "A"
          ],
          [
            "B",
            "B"
          ]
        ]
      }
    ],
    "teile": [
      {
        "frage": "Bestimme den ersten stöchiometrischen HÄP anhand der Stoffmenge. Ordne ihm eine Marke zu.",
        "hinweis": "Welche Menge NaOH gleicht die Hälfte der zugegebenen HCl aus?",
        "loesung": "Die Hälfte von 2,00 mmol ist 1,00 mmol. v = 1,00 mmol/(0,100 mmol/mL) = 10,00 mL. Damit ist B der HÄP 1."
      },
      {
        "frage": "Ordne die Marke mit pH ≈ pKₛ₁ zu. Überprüfe auch den pH der anderen Marke mit der Puffergleichung.",
        "hinweis": "Setze für das Verhältnis HG zu H₂G⁺ die beiden Prozentwerte ein.",
        "loesung": "Bei A ist das Verhältnis ungefähr 1. Damit ist lg(1) = 0 und pH ≈ 2,34. Bei B erhältst du 2,34 + lg(55,5/44,5) ≈ 2,44. Beide Werte passen."
      },
      {
        "frage": "Beurteile die Behauptung „Die Kurven müssen sich genau bei halber Zugabe schneiden“.",
        "hinweis": "Schon vor der ersten Zugabe liegt HG vor. Wo befinden sich die abgegebenen Protonen?",
        "loesung": "Nur wenn die formalen Restmengen die Gleichgewichtsmengen gut annähern, fallen die Marken praktisch zusammen. H₂G⁺ gibt hier bereits Protonen an Wasser ab. Am HÄP liegt noch merklich H₃O⁺ vor und es gibt mehr HG als formal erwartet. Gleiche Anteile werden deshalb schon früher erreicht."
      }
    ]
  },
  {
    "id": "A07-09",
    "titel": "Die unbekannte Glycinkonzentration",
    "frage": "Du bestimmst die Konzentration aus dem Abstand zweier Äquivalenzpunkte. Eine dritte Probe U enthält Glycin und eine unbekannte Menge HCl. Nutze die beiden Stufen zur getrennten Bestimmung.",
    "material": [
      "U · 25,00 mL nach dem Ansäuern, nur Glycin, Wasser und HCl, 25 °C. Keine weitere Base. c(NaOH) = 0,100 mol/L.",
      "Stöchiometrische ÄP aus einer Kurvenanpassung bei 18,00 und 38,00 mL. Geschätzte Grenze je Volumen ±0,10 mL. Alle anderen Größen gelten als exakt."
    ],
    "felder": [
      {
        "id": "wert",
        "titel": "b) c(Glycin) in mol/L, vier Nachkommastellen",
        "soll": 0.08
      }
    ],
    "teile": [
      {
        "frage": "Bestimme die zugegebene HCl-Menge und ihre analytische Konzentration in U.",
        "hinweis": "Am ersten ÄP überwiegt HG. Welche Zuschauerionen gleichen sich aus?",
        "loesung": "Am ersten ÄP gilt n(Na⁺) = n(Cl⁻). Daher n(HCl) = 0,100 mmol/mL · 18,00 mL = 1,800 mmol, c = 1,800 mmol/25,00 mL = 0,0720 mol/L."
      },
      {
        "frage": "Ermittle die Glycinkonzentration und beurteile die Rechnung mit der Hälfte des gesamten Verbrauchs.",
        "hinweis": "Welche Stoffmenge erfasst nur die Strecke zwischen den ÄP?",
        "loesung": "Die zweite Stufe erfordert ein OH⁻ je HG. 0,100 · (38,00 − 18,00) mmol = 2,000 mmol Glycin. c = 2,000/25,00 mol/L = 0,0800 mol/L. Halbieren ergäbe 1,900 mmol und wäre nur bei äquimolarer HCl-Vorlage richtig."
      },
      {
        "frage": "Bestimme die äußersten möglichen Konzentrationen und beurteile die Aussage „HCl und Glycin waren äquimolar“.",
        "hinweis": "Die beiden Volumenfehler können entgegengesetzte Vorzeichen haben.",
        "loesung": "Kleinste Differenz 37,90 − 18,10 = 19,80 mL, größte 38,10 − 17,90 = 20,20 mL. Multiplikation mit 0,100 mmol/mL und Division durch 25,00 mL ergeben 0,0792 bis 0,0808 mol/L. HCl erreicht höchstens 18,10 · 0,100/25,00 = 0,0724 mol/L. Die Intervalle überlappen nicht."
      }
    ]
  },
  {
    "id": "A07-10",
    "titel": "Gleicher Start-pH · Wie kontrollierst du den Versuch?",
    "frage": "Du entscheidest anhand der verfügbaren Mengen, welcher Puffer ausreicht. Für eine Messreihe soll der pH nach einer Laugenzugabe unter 10,00 bleiben.",
    "material": [
      "P · 50,00 mL wie S nach 30,00 mL NaOH, formal je 1,00 mmol HG und G⁻, 3,00 mmol Na⁺ und 2,00 mmol Cl⁻.",
      "D · 10,00 mL von P mit Wasser auf 50,00 mL aufgefüllt. Jeweils frische Proben. Belastung je 3,00 mL NaOH mit 0,100 mol/L.",
      "Aus S11 kennst du die Vorbilanz. Reicht HG aus, sinkt seine Menge um 0,300 mmol und die von G⁻ steigt um 0,300 mmol. D startet mit je 0,200 mmol."
    ],
    "felder": [
      {
        "id": "wert",
        "titel": "b) pH von P nach Belastung aus der Vorbilanz, zwei Nachkommastellen",
        "soll": 9.87
      }
    ],
    "teile": [
      {
        "frage": "Vergleiche die Start-pH-Werte. Bei welcher Probe reicht der Vorrat an HG für die Zugabe aus?",
        "hinweis": "Beide Proben starten mit gleichem Mengenverhältnis. Vergleiche die absoluten Mengen mit der Zugabe.",
        "loesung": "D enthält 10/50 der Mengen, also je 0,200 mmol HG und G⁻, 0,600 mmol Na⁺ und 0,400 mmol Cl⁻. Bei beiden ist das formale Verhältnis 1, der pH also etwa 9,60. In 50 mL sind bei diesem pH nur etwa 0,002 mmol OH⁻ vorhanden. Die formale HG-Reserve beträgt 1,00 gegenüber 0,200 mmol. Nur P kann 0,300 mmol OH⁻ in der Vorbilanz vollständig abfangen."
      },
      {
        "frage": "Berechne den pH von P näherungsweise. Begründe für D anhand des Überschusses, ob pH 10 unterschritten bleibt.",
        "hinweis": "Vergleiche die Zugabe zuerst mit der jeweiligen Reserve.",
        "loesung": "3,00 mL · 0,100 mmol/mL liefern 0,300 mmol OH⁻. P hat formal noch 0,700 mmol HG und 1,300 mmol G⁻. pH ≈ 9,60 + lg(1,300/0,700) ≈ 9,87. Freies OH⁻ liegt bei etwa 0,004 mmol und ist gegenüber 0,700 mmol klein. In D bleiben schon formal 0,100 mmol OH⁻ in 53,00 mL übrig. Schon der Überschuss allein liefert pH ≈ 14 + lg(0,100/53,00) ≈ 11,28. Die Basenreaktion erhöht ihn noch. Nur P erfüllt das Ziel."
      },
      {
        "frage": "Entwirf eine Kontrollmessung, die Verdünnung durch das Zugabevolumen von der Basenwirkung trennt.",
        "hinweis": "Plane für P und D je eine zweite Probe. Welche Zugabe verändert nur das Volumen? Welche pH-Differenzen vergleichst du?",
        "loesung": "Bereite P und D jeweils zweimal mit je 50,00 mL vor. Gib jeweils einer Probe 3,00 mL Wasser statt Lauge zu. Miss mit kalibrierter Elektrode bei 25 °C vor und nach dem Durchmischen unter gleichen Bedingungen. Vergleiche die pH-Änderungen mit den jeweiligen Wasserkontrollen. Erwartung für P und D mit Wasser ist jeweils annähernd pH 9,60. Der zusätzliche Anstieg mit Lauge sollte bei D deutlich größer sein. Die Kontrolle gleicht die Volumenänderung aus, aber nicht die geänderte Ionenstärke."
      }
    ]
  },
  {
    "id": "A07-11",
    "titel": "Mit Wahlrechnung · Wie genau trifft das Messraster den pI?",
    "frage": "Du prüfst, wie genau sich der pI aus wenigen Messpunkten ermitteln lässt. Ein Team will den pI auf zwei Dezimalstellen als pH am steilsten Kurvenabschnitt angeben.",
    "material": [
      "S · Volumen in mL und pH aus dem Modell",
      "Um ÄP 1 steigt der pH zwischen 19,90 und 20,10 mL von 4,68 auf 7,30.",
      "Im Puffer steigt der pH zwischen 29,00 und 31,00 mL von 9,51 auf 9,68.",
      "Nahaufnahme · 19,99 mL → 5,5996 · 20,00 mL → 5,9888 · 20,01 mL → 6,3781"
    ],
    "felder": [
      {
        "id": "wert",
        "titel": "a) ΔpH/Δv zwischen 19,99 und 20,01 mL in 1/mL, zwei Nachkommastellen",
        "soll": 38.93
      }
    ],
    "teile": [
      {
        "frage": "Vergleiche die beiden Ausschnitte. Wo bewirkt bereits die kleinere Zugabe die größere pH-Änderung? Die Steigungen kannst du zusätzlich berechnen.",
        "hinweis": "Vergleiche zuerst die pH-Änderungen und die Volumenschritte. Für die Wahlrechnung teile jede pH-Differenz durch den zugehörigen Volumenschritt.",
        "loesung": "Um 20 mL steigt der pH bei nur 0,20 mL Zugabe um rund 2,62, im Puffer bei 2,00 mL um nur rund 0,17. Wahlrechnung mit dem feineren Raster und den Tabellenwerten. (6,3781 − 5,5996)/0,02 mL = 38,925 pro mL, kaufmännisch gerundet 38,93 pro mL. Im Puffer (9,6850 − 9,5115)/2,00 mL = 0,08675 pro mL. Der erste Quotient ist rund 449-mal so groß. Mit dem breiteren Intervall um 20 mL sind es nur etwa 2,62/0,20 mL = 13,1 pro mL. Die mittlere Steigung hängt vom Messintervall ab. Die Laboranzeige für 31 mL rundet 9,684984… direkt auf 9,68. Wer zuerst auf 9,6850 rundet und dann erneut rundet, erhält hier fälschlich 9,69."
      },
      {
        "frage": "Grenze das Volumen zum pI ein und erkläre die unterschiedliche Steigung anhand der vorhandenen Pufferpartner.",
        "hinweis": "Vergleiche pI und pH an benachbarten Messpunkten.",
        "loesung": "5,97 liegt zwischen 5,5996 und 5,9888, also liegt v zwischen 19,99 und 20,00 mL. Nahe ÄP 1 dominiert HG fast allein. Bei 30,00 mL stehen dagegen HG und G⁻ in ähnlichen Mengen zur Verfügung, sodass zugegebene Base hauptsächlich das Paarverhältnis verschiebt."
      },
      {
        "frage": "Beurteile die Methode und schlage eine robustere Bestimmung mit dem gegebenen Modell vor.",
        "hinweis": "Unterscheide die Definition des pI von einer geometrischen Eigenschaft der Kurve.",
        "loesung": "Der steile Bereich lokalisiert die erste Stufe, sein pH hängt empfindlich von der Dosierung ab. Schon ±0,01 mL verändern ihn um rund 0,39. Auch am exakten ÄP 1 ist pH 5,99 statt 5,97. Die Hundertstel des pI sind so nicht ablesbar. Nutze die vorgegebenen pKₛ-Werte um die Ladungsstufe null. Damit ist der Modell-pI (2,34 + 9,60)/2 = 5,97. Bei realen Messungen prüfe Kalibrierung, Temperatur und Ionenstärke."
      }
    ],
    "rechnung": "Berechne ΔpH/ΔV für 19,99 bis 20,01 mL und für 29,00 bis 31,00 mL (pH 9,5115 und 9,6850). Nutze für diese Rechnung die pH-Werte mit vier Nachkommastellen. Runde das Ergebnis kaufmännisch."
  }
];
