'use strict';

const titrationsAufgaben = [
  {
    "id": "A07-01",
    "titel": "Was steckt in der Startlösung?",
    "frage": "Rekonstruiere den Ansatz S vor dem ersten Tropfen.",
    "material": [
      "Ansatzprotokoll · 10,00 mL HCl mit 0,200 mol/L, 2,00 mmol Glycin, mit Wasser auf 20,00 mL ergänzt.",
      "Modell am Start · 80,784 % H₂G⁺, 19,216 % HG, Spuren G⁻."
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
        "hinweis": "Verfolge das Gegenion beim Verdünnen.",
        "loesung": "HCl liefert äquimolar Cl⁻. 0,200 mmol/mL · 10,00 mL = 2,00 mmol. Bezogen auf 20,00 mL sind das 0,100 mol/L analytisch."
      },
      {
        "frage": "Ermittle aus den Anteilen die freie Oxoniummenge und den pH. Vernachlässige hier OH⁻ und G⁻ und prüfe das.",
        "hinweis": "Welche positive Ladung fehlt noch zum Ausgleich von Cl⁻?",
        "loesung": "2,00 · 0,80784 = 1,61568 mmol H₂G⁺. Zum Ladungsausgleich fehlen 2,00 − 1,61568 = 0,38432 mmol H₃O⁺. c = 0,38432/20,00 mol/L = 0,019216 mol/L, also pH = −lg(0,019216) ≈ 1,72. c(OH⁻) ≈ 5,2 · 10⁻¹³ mol/L und c(G⁻)/c(HG) ≈ 10 hoch (1,72 − 9,60) ≈ 1,3 · 10⁻⁸. Beide Beiträge sind vernachlässigbar."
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
    "frage": "S wird mit der konzentrierteren Maßlösung titriert.",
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
        "frage": "Ordne die vier Markierungen den beiden HÄP und ÄP zu. Begründe mit Stoffmengen.",
        "hinweis": "Berechne zuerst die Länge einer ganzen Stufe.",
        "loesung": "2,00 mmol/(0,200 mmol/mL) = 10,00 mL pro Stufe. 5,00 mL sind HÄP 1, 10,00 mL ÄP 1. Der zweite Abschnitt beginnt dort. Seine Mitte ist bei 10,00 + 5,00 = 15,00 mL, sein Ende bei 20,00 mL."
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
    "frage": "Auf zwei Ausdrucke wurde jeweils „pI bei 20 mL“ geschrieben. Prüfe den Vermerk.",
    "material": [
      "Je 0,100 mol/L NaOH · pH bei 0,00 / 20,00 mL",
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
        "loesung": "X beginnt sauer, also S. Die 2,00 mmol NaOH gleichen HCl aus, HG überwiegt. Y beginnt nahe dem pI, also F. Dieselbe Base setzt formal alles HG zu G⁻ um, das nun überwiegt."
      },
      {
        "frage": "Leite den pI aus der Ladungsfolge ab.",
        "hinweis": "Welche Konzentrationen müssen für die mittlere Ladung null gleich sein?",
        "loesung": "Bei +1, 0, −1 muss c(H₂G⁺) = c(G⁻) gelten. Multiplizieren der beiden Stufenverhältnisse ergibt 1 = 10 hoch (2 pH − 2,34 − 9,60). Daher pI = 11,94/2 = 5,97."
      },
      {
        "frage": "Bewerte den Vermerk für beide Fälle ausdrücklich auch im Hinblick auf Wasserionen.",
        "hinweis": "Vergleiche bei pH 5,97 Oxonium und Hydroxid.",
        "loesung": "Bei X ist ÄP 1 eine gute Näherung. Na⁺ und Cl⁻ gleichen sich aus. Weil bei pH 5,97 mehr H₃O⁺ als OH⁻ vorläge, ist ein kleiner zusätzlicher negativer Beitrag von Glycin nötig. Deshalb liegt der pH etwas höher. Bei Y ist bereits der letzte ÄP erreicht. G⁻ reagiert basisch mit Wasser. Keiner der beiden Werte ist exakt der pI."
      }
    ]
  },
  {
    "id": "A07-04",
    "titel": "Ein Puffer nimmt Lauge auf",
    "frage": "Probe S hat 30,00 mL NaOH erhalten. Weitere 2,00 mL kommen hinzu.",
    "material": [
      "Verwende für die Vorbilanz 0,100 mmol NaOH je mL. Prüfe die Näherung mit den Wasserionen."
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
        "frage": "Berechne die formalen Mengen beider Partner und den genäherten pH nach der Zugabe.",
        "hinweis": "Ziehe die 2,00 mmol für HCl zuerst ab.",
        "loesung": "Bei 30,00 mL sind nach Ausgleich der HCl 1,00 mmol HG zu G⁻ umgesetzt. Es liegen formal je 1,00 mmol vor. Weitere 0,200 mmol OH⁻ ergeben 0,800 mmol HG und 1,200 mmol G⁻. pH ≈ 9,60 + lg(1,200/0,800) = 9,77609… ≈ 9,78."
      },
      {
        "frage": "Prüfe, ob die Vorbilanz die zweite Nachkommastelle zuverlässig liefert. Vergleiche mit dem Labor.",
        "hinweis": "Schätze n(OH⁻) in 52,00 mL und prüfe die Rundungsgrenze 9,775.",
        "loesung": "Mit pH 9,776 folgen c(OH⁻) ≈ 5,97 · 10⁻⁵ mol/L und n(OH⁻) ≈ 0,0031 mmol. H₃O⁺ und H₂G⁺ sind bei diesem pH verschwindend klein. Etwas weniger HG wurde umgesetzt. Mit 1,197/0,803 ergibt sich etwa 9,773. Das Labor zeigt 9,77. Die kleine Korrektur von unter 0,4 % der kleineren Menge genügt hier für eine andere Rundung."
      }
    ]
  },
  {
    "id": "A07-05",
    "titel": "Die Säureseite eines Puffers",
    "frage": "Zwei gleich große Portionen eines Glycinpuffers werden verglichen.",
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
        "hinweis": "Nutze in beiden Proben das Verhältnis Base/Säure.",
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
    "titel": "Ein Äquivalenzpunkt im Basischen",
    "frage": "Am zweiten ÄP der Probe S meldet eine Gruppe pH 7,00. Prüfe den Befund.",
    "material": [
      "v = 40,00 mL · Modellanteil HG = 3,3967 %, H₂G⁺ vernachlässigbar. Die übrigen Glycin-Teilchen sind G⁻."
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
        "frage": "Ermittle c(OH⁻) und den pH aus dem HG-Anteil. Prüfe die Vernachlässigung von Oxonium.",
        "hinweis": "Jedes neu gebildete HG steht für ein aus Wasser aufgenommenes Proton.",
        "loesung": "n(HG) = 2,00 mmol · 0,033967 = 0,067934 mmol ≈ n(OH⁻). In 60,00 mL ergibt das 0,0011322 mol/L. pOH = −lg(0,0011322) ≈ 2,946, pH ≈ 14 − 2,946 = 11,05. Aus dem Wasserprodukt folgen nur etwa 8,8 · 10⁻¹² mol/L H₃O⁺."
      },
      {
        "frage": "Bewerte den Befund und die Idee, den pH mit den formalen Restmengen in der Puffergleichung zu bestimmen.",
        "hinweis": "Unterscheide formales und tatsächlich vorhandenes HG.",
        "loesung": "7,00 widerspricht der deutlichen Basenreaktion. Die formale Menge HG ist am ÄP null. Damit ist der formale Quotient unzulässig. Hier braucht man das Basengleichgewicht, die vollständige Ladungsbilanz oder gemessene Gleichgewichtsanteile. Prüfe Probenansatz und pH-Kalibrierung."
      }
    ]
  },
  {
    "id": "A07-07",
    "titel": "Nach dem letzten Tropfen",
    "frage": "Eine Auswertung benutzt nach dem zweiten ÄP nur den Laugenüberschuss.",
    "material": [
      "S · 50,00 mL NaOH zugegeben. Die Rechnung der Gruppe lautet „1,00 mmol geteilt durch 20,00 mL“.",
      "Modell bei 50,00 mL · HG-Anteil 0,2764 %."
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
        "frage": "Berechne den pH allein aus dem Überschuss.",
        "hinweis": "Rechne erst mit dem ungerundeten Quotienten und runde zuletzt.",
        "loesung": "c(OH⁻) ≈ 1,00 mmol/70,00 mL = 0,0142857… mol/L. pH ≈ 14 + lg(1/70) = 12,15490… ≈ 12,15. Die Schätzung setzt voraus, dass die Basenreaktion von G⁻ wenig beiträgt."
      },
      {
        "frage": "Prüfe mit dem HG-Anteil, ob die Schätzung für eine bzw. zwei Nachkommastellen genügt.",
        "hinweis": "Wie viel OH⁻ kommt durch die Reaktion mit Wasser hinzu?",
        "loesung": "2,00 mmol · 0,002764 ≈ 0,00553 mmol zusätzliches OH⁻. Bei pH über 12 sind H₃O⁺ und H₂G⁺ vernachlässigbar. 14 + lg(1,00553/70) ≈ 12,1573. Auf eine Stelle stimmen beide mit 12,2 überein. Auf zwei Stellen ergibt sich 12,16 statt 12,15."
      }
    ]
  },
  {
    "id": "A07-08",
    "titel": "Ist die halbe Zugabe eine Halbierung der Teilchenzahl?",
    "frage": "Zwei Lernende streiten, ob ein Schnittpunkt im Anteilsdiagramm falsch platziert ist.",
    "material": [
      "S · v in mL / pH / n(H₃O⁺) in mmol",
      "8,69 / 2,3401 / 0,1311",
      "10,00 / 2,4359 / 0,1100",
      "OH⁻ und G⁻ sind hier vernachlässigbar."
    ],
    "felder": [
      {
        "id": "wert",
        "titel": "b) HG-Anteil bei 10,00 mL in %, eine Nachkommastelle",
        "soll": 55.5
      }
    ],
    "teile": [
      {
        "frage": "Begründe die Lage des ersten HÄP allein mit der Stoffmenge der Maßlösung.",
        "hinweis": "Der erste ÄP entspricht der eingebrachten Säuremenge.",
        "loesung": "Bis zum Ausgleich von 2,00 mmol HCl sind 20,00 mL erforderlich. Bei 1,00 mmol NaOH, also 10,00 mL, ist die Hälfte dieser Stoffmenge zugegeben. Das definiert hier den ersten stöchiometrischen HÄP."
      },
      {
        "frage": "Rekonstruiere für beide Volumina die Mengen von H₂G⁺ und HG aus der Elektroneutralität und berechne den HG-Anteil.",
        "hinweis": "Neben Na⁺ und H₂G⁺ liefert auch H₃O⁺ positive Ladung.",
        "loesung": "In mmol gilt näherungsweise n(H₂G⁺) = 2,00 − n(Na⁺) − n(H₃O⁺). Bei 8,69 mL folgen 2,00 − 0,869 − 0,1311 = 0,9999 und für HG 1,0001 mmol, also etwa 50,0 %. Bei 10,00 mL sind es 2,00 − 1,000 − 0,1100 = 0,8900 und 1,1100 mmol. Der HG-Anteil ist 1,1100/2,00 = 55,5 %."
      },
      {
        "frage": "Entscheide, welche Beziehung am Schnittpunkt gilt und ob der Befund die Puffergleichung widerlegt.",
        "hinweis": "Prüfe den Quotienten der Gleichgewichtsmengen.",
        "loesung": "Bei gleicher Häufigkeit ist lg(1) = 0, also pH = pKₛ₁. Die Kurven schneiden sich nahe 8,69 mL. Bei 10,00 mL liefert 2,34 + lg(1,1100/0,8900) ≈ 2,436. Die Gleichung stimmt, die Gleichsetzung der formalen mit den tatsächlichen Mengen versagt."
      }
    ]
  },
  {
    "id": "A07-09",
    "titel": "Die unbekannte Glycinkonzentration",
    "frage": "Eine dritte Probe U enthält Glycin und eine unbekannte Menge HCl. Nutze die beiden Stufen zur getrennten Bestimmung.",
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
        "frage": "Bestimme die äußersten möglichen Konzentrationen und bewerte die Aussage „HCl und Glycin waren äquimolar“.",
        "hinweis": "Die beiden Volumenfehler können entgegengesetzte Vorzeichen haben.",
        "loesung": "Kleinste Differenz 37,90 − 18,10 = 19,80 mL, größte 38,10 − 17,90 = 20,20 mL. Multiplikation mit 0,100 mmol/mL und Division durch 25,00 mL ergeben 0,0792 bis 0,0808 mol/L. HCl erreicht höchstens 18,10 · 0,100/25,00 = 0,0724 mol/L. Die Intervalle überlappen nicht."
      }
    ]
  },
  {
    "id": "A07-10",
    "titel": "Welcher Puffer hält die Belastung aus?",
    "frage": "Für eine Messreihe soll der pH nach einer Laugenzugabe unter 10,00 bleiben.",
    "material": [
      "P · 50,00 mL wie S nach 30,00 mL NaOH, formal je 1,00 mmol HG und G⁻, 3,00 mmol Na⁺ und 2,00 mmol Cl⁻.",
      "D · 10,00 mL von P mit Wasser auf 50,00 mL aufgefüllt. Jeweils frische Proben. Belastung je 3,00 mL NaOH mit 0,100 mol/L."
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
        "frage": "Vergleiche vorab die pH-Werte und die formale Reserve gegen OH⁻.",
        "hinweis": "Wie viel HG enthält der entnommene Teil von P?",
        "loesung": "D enthält 10/50 der Mengen, also je 0,200 mmol HG und G⁻, 0,600 mmol Na⁺ und 0,400 mmol Cl⁻. Bei beiden ist das formale Verhältnis 1, der pH also etwa 9,60. In 50 mL sind bei diesem pH nur etwa 0,002 mmol OH⁻ vorhanden. Die formale HG-Reserve beträgt 1,00 gegenüber 0,200 mmol."
      },
      {
        "frage": "Wähle für jede Probe nach der Belastung ein Rechenmodell und entscheide, welche geeignet ist.",
        "hinweis": "Vergleiche die Zugabe zuerst mit der jeweiligen Reserve.",
        "loesung": "Die Zugabe liefert 0,300 mmol OH⁻. P hat formal noch 0,700 mmol HG und 1,300 mmol G⁻. pH ≈ 9,60 + lg(1,300/0,700) ≈ 9,87. Freies OH⁻ liegt bei etwa 0,004 mmol und ist gegenüber 0,700 mmol klein. In D bleiben schon formal 0,100 mmol OH⁻ in 53,00 mL übrig. Damit pH mindestens etwa 14 + lg(0,100/53,00) ≈ 11,28, die Basenreaktion erhöht ihn noch. Nur P erfüllt das Ziel."
      },
      {
        "frage": "Entwirf eine Kontrollmessung, die Verdünnung durch das Zugabevolumen von der Basenwirkung trennt.",
        "hinweis": "Welche Probe muss dasselbe Endvolumen erreichen?",
        "loesung": "Teile jeden Ansatz in gleich vorbereitete Parallelproben zu je 50,00 mL auf. Gib jeweils einer Probe 3,00 mL Wasser statt Lauge zu. Messe mit kalibrierter Elektrode bei 25 °C vor und nach dem Durchmischen unter gleichen Bedingungen. Vergleiche die pH-Änderungen mit den jeweiligen Wasserkontrollen. Die Kontrolle gleicht die Volumenänderung aus, aber nicht die geänderte Ionenstärke."
      }
    ]
  },
  {
    "id": "A07-11",
    "titel": "Wie genau trifft das Messraster den pI?",
    "frage": "Ein Team will den pI auf zwei Dezimalstellen als pH am steilsten Kurvenabschnitt angeben.",
    "material": [
      "S · Ausschnitt aus dem Modellprotokoll, v in mL / pH",
      "19,90 / 4,6761 · 19,99 / 5,5996 · 20,00 / 5,9888",
      "20,01 / 6,3781 · 20,10 / 7,3018",
      "Zum Vergleich im Puffer · 29,00 / 9,5115 und 31,00 / 9,6850"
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
        "frage": "Berechne die mittlere Steigung im engsten symmetrischen Intervall um 20,00 mL sowie zwischen 29,00 und 31,00 mL. Verwende die abgedruckten Werte.",
        "hinweis": "Teile jede pH-Differenz durch die zugehörige Volumendifferenz.",
        "loesung": "(6,3781 − 5,5996)/0,02 mL = 38,925 pro mL, kaufmännisch gerundet 38,93 pro mL. Im Puffer (9,6850 − 9,5115)/2,00 mL = 0,08675 pro mL. Der erste Quotient ist rund 449-mal so groß."
      },
      {
        "frage": "Grenze das Volumen zum pI ein und erkläre die unterschiedliche Steigung mit der Speziesverteilung.",
        "hinweis": "Vergleiche pI und pH an benachbarten Messpunkten.",
        "loesung": "5,97 liegt zwischen 5,5996 und 5,9888, also liegt v zwischen 19,99 und 20,00 mL. Nahe ÄP 1 dominiert HG fast allein. Bei 30,00 mL stehen dagegen HG und G⁻ in ähnlichen Mengen zur Verfügung, sodass zugegebene Base hauptsächlich das Paarverhältnis verschiebt."
      },
      {
        "frage": "Beurteile die Methode und schlage eine robustere Bestimmung mit dem gegebenen Modell vor.",
        "hinweis": "Unterscheide die Definition des pI von einer geometrischen Eigenschaft der Kurve.",
        "loesung": "Der steile Bereich lokalisiert die erste Stufe, sein pH hängt empfindlich von der Dosierung ab. Schon ±0,01 mL verändern ihn um rund 0,39. Auch am exakten ÄP 1 ist pH 5,99 statt 5,97. Bestimme die beiden Stufenwerte aus dem Material oder passe die Ladungsbilanz an mehrere Messpunkte an. Setze dann für Glycin die beiden geladenen Anteile gleich. Das ergibt (2,34 + 9,60)/2 = 5,97 im Modell. Reale Messungen erfordern zusätzlich eine Prüfung von Kalibrierung und Ionenstärke."
      }
    ]
  }
];
