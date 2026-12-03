addChapter({
  "practiceCount": 7,
  "id": "mwg",
  "short": "Massenwirkungsgesetz",
  "title": "Massenwirkungsgesetz",
  "topic": "Gleichgewichtslagen berechnen",
  "intro": "Welche Zusammensetzung passt zur Reaktionsgleichung und zur Gleichgewichtskonstante?",
  "lab": "mwg",
  "symbol": "Kc",
  "reading": "<section class=\"reading\"><h3>Die Reaktionsgleichung gibt die Potenzen vor</h3><p class=\"equation\">a A + b B ⇌ d D + e E</p><p class=\"equation\">K<sub>c</sub> = <span class=\"frac\"><span>c(D)ᵈ · c(E)ᵉ</span><span>c(A)ᵃ · c(B)ᵇ</span></span></p><p>Setze die Gleichgewichtskonzentrationen ein. Produkte stehen oben, Edukte unten. Jeder Koeffizient wird zum Exponenten des zugehörigen Konzentrationsterms. Reine Feststoffe und reine Flüssigkeiten als eigene Phasen entfallen. Wasser im homogenen Estergemisch ist eine veränderliche Komponente und steht im Ausdruck.</p></section><section class=\"reading\"><h3>Größe und Einheit lesen</h3><p>Für die festgelegte Reaktionsrichtung und Temperatur beschreibt K<sub>c</sub> das Verhältnis der Produkte der potenzierten Konzentrationen. Beim Estersystem zeigt ein großer Wert eine Begünstigung der Produktseite an. Er liefert weder einen festen Umsatz für alle Startmischungen noch eine Einstellzeit. Wir verwenden Konzentrationen in mol/L und kürzen ihre Einheiten im Ausdruck. Beim Ester entfällt die Einheit. Bei 2 NO₂ ⇌ N₂O₄ ergibt sich L/mol.</p></section><section class=\"example\"><span class=\"kicker\">Musterbeispiel</span><h3>Vom Ansatz zur Konzentrationstabelle</h3><p>Ein homogenes Modellgemisch startet in 0,50 L mit je 0,40 mol Säure und Alkohol. Damit gilt c₀ = n/V = 0,80 mol/L. Im Gleichgewicht liegen 0,48 mol/L Ester vor.</p><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">c / (mol/L)</th><th scope=\"col\">Säure</th><th scope=\"col\">Alkohol</th><th scope=\"col\">Ester</th><th scope=\"col\">Wasser</th></tr></thead><tbody><tr><th scope=\"row\">Start</th><td>0,80</td><td>0,80</td><td>0</td><td>0</td></tr><tr><th scope=\"row\">Änderung</th><td>−0,48</td><td>−0,48</td><td>+0,48</td><td>+0,48</td></tr><tr><th scope=\"row\">Gleichgewicht</th><td>0,32</td><td>0,32</td><td>0,48</td><td>0,48</td></tr></tbody></table></div><p class=\"equation\">K<sub>c</sub> = <span class=\"frac\"><span>c(Ester) · c(Wasser)</span><span>c(Säure) · c(Alkohol)</span></span> = 0,48² / 0,32² = 2,25</p></section><section class=\"example\"><span class=\"kicker\">Musterbeispiel</span><h3>Aus Kc auf den Umsatz schließen</h3><p>Für gleiche Ausgangskonzentrationen c₀ = 1,00 mol/L und fehlende Produkte sei x die gebildete Esterkonzentration. Im Gleichgewicht gilt c(Ester) = c(Wasser) = x und c(Säure) = c(Alkohol) = 1,00 − x. Bei K<sub>c</sub> = 2,25 ergibt die positive Wurzel x/(1,00 − x) = 1,50. Somit x = 1,50 − 1,50x und x = 0,60 mol/L. Rückprobe: 0,60²/0,40² = 2,25.</p></section><aside class=\"note\"><strong>Merke</strong><p>Prüfe, zu welchem Zeitpunkt die Daten gehören. Startwerte führen über die Stoffbilanz zu den Gleichgewichtswerten. Nur Letztere gehören in die Rechnung für Kc.</p></aside>",
  "tasks": [
    {
      "id": "mwg-terme",
      "afb": 1,
      "title": "Das MWG zusammensetzen",
      "prompt": "Stelle für N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g) den Konzentrationsausdruck zusammen.",
      "fields": [
        {
          "label": "Zähler",
          "options": [
            "c(NH₃)",
            "c(NH₃)²",
            "2 c(NH₃)"
          ],
          "answer": 1,
          "tip": "Der Koeffizient von Ammoniak wird zum Exponenten.",
          "type": "select"
        },
        {
          "label": "Nenner",
          "options": [
            "c(N₂) · c(H₂)³",
            "c(N₂)³ · c(H₂)",
            "3 c(N₂) · c(H₂)"
          ],
          "answer": 0,
          "tip": "Achte darauf, vor welchem Gas die 3 steht.",
          "type": "select"
        }
      ],
      "hints": [
        "Beginne mit dem Produkt.",
        "Prüfe jeden stöchiometrischen Koeffizienten."
      ],
      "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg anzeigen</summary><div><p>Prüfe jeden stöchiometrischen Koeffizienten.</p><p>Kc = c(NH₃)² / [c(N₂) · c(H₂)³]. Die schulische Einheit ist L²/mol².</p></div></details>"
    },
    {
      "id": "mwg-phasen",
      "afb": 1,
      "title": "Welche Terme gehören hinein?",
      "prompt": "Vergleiche die Rolle des Wassers im homogenen Esteransatz und die des Feststoffs bei CaCO₃(s) ⇌ CaO(s) + CO₂(g).",
      "fields": [
        {
          "label": "Wasser im Esteransatz",
          "options": [
            "als variablen Term aufnehmen",
            "weglassen"
          ],
          "answer": 0,
          "tip": "Im Gemisch ändert sich der Wasseranteil.",
          "type": "select"
        },
        {
          "label": "Reines CaCO₃(s) als eigene Phase",
          "options": [
            "als variablen Term aufnehmen",
            "weglassen"
          ],
          "answer": 1,
          "tip": "Die Menge einer vorhandenen reinen Festphase erscheint nicht im MWG.",
          "type": "select"
        }
      ],
      "hints": [
        "Lies die Phasenangaben.",
        "Reinstoffphase und Mischungsbestandteil haben verschiedene Rollen."
      ],
      "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg anzeigen</summary><div><p>Im homogenen Estergemisch steht c(Wasser) im Zähler. Beim Carbonatgleichgewicht sind beide Feststoffe reine Phasen. Es bleibt Kc = c(CO₂), solange beide Festphasen vorhanden sind.</p></div></details>"
    },
    {
      "id": "mwg-ester",
      "afb": 1,
      "title": "Kc aus Gleichgewichtsdaten",
      "prompt": "Für HCOOH + CH₃OH ⇌ HCOOCH₃ + H₂O liegen im Gleichgewicht c(Säure) = 0,30, c(Alkohol) = 0,50, c(Ester) = 0,60 und c(Wasser) = 0,75 mol/L vor. Berechne Kc.",
      "fields": [
        {
          "label": "Kc",
          "value": 3,
          "unit": "einheitenfrei",
          "tip": "Multipliziere beide Produktkonzentrationen und dividiere durch das Produkt beider Eduktkonzentrationen.",
          "tolerance": 0.015,
          "type": "number"
        }
      ],
      "hints": [
        "Orientiere dich an der geschriebenen Richtung.",
        "Alle vier Exponenten sind eins."
      ],
      "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg anzeigen</summary><div><p>Alle vier Exponenten sind eins.</p><p>Kc = (0,60 · 0,75)/(0,30 · 0,50) = 0,45/0,15 = 3,0. Die Einheiten kürzen sich.</p></div></details>"
    },
    {
      "id": "mwg-bilanz",
      "afb": 2,
      "title": "Die Bilanz vervollständigen",
      "prompt": "Im homogenen Ansatz liegen anfangs 0,90 mol/L Säure, 0,60 mol/L Methanol und keine Produkte vor. Im Gleichgewicht misst man 0,24 mol/L Methanol. Ergänze die fehlenden Werte bei konstantem Volumen.",
      "fields": [
        {
          "label": "Änderung c(Methanol)",
          "value": -0.36,
          "unit": "mol/L",
          "tip": "Die Konzentration sinkt. Beachte das Vorzeichen.",
          "tolerance": 0.015,
          "type": "number"
        },
        {
          "label": "Gleichgewicht c(Säure)",
          "value": 0.54,
          "unit": "mol/L",
          "tip": "Ziehe den Methanolverbrauch vom Anfangswert der Säure ab.",
          "tolerance": 0.015,
          "type": "number"
        },
        {
          "label": "Gleichgewicht c(Ester)",
          "value": 0.36,
          "unit": "mol/L",
          "tip": "Übertrage die Änderung im Verhältnis 1 : 1.",
          "tolerance": 0.015,
          "type": "number"
        }
      ],
      "hints": [
        "Aus einem Endwert lässt sich die Änderung bestimmen.",
        "Endwert minus Startwert ergibt die Änderung."
      ],
      "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg anzeigen</summary><div><p>Endwert minus Startwert ergibt die Änderung.</p><p>Δc(Methanol) = 0,24 − 0,60 = −0,36 mol/L. Säure: 0,90 − 0,36 = 0,54 mol/L. Ester: 0 + 0,36 = 0,36 mol/L.</p></div></details>"
    },
    {
      "id": "mwg-volumen",
      "afb": 2,
      "title": "Stoffmengen sind keine Konzentrationen",
      "prompt": "Im Gleichgewicht von 2 NO₂(g) ⇌ N₂O₄(g) enthält ein 0,40-L-Gefäß 0,080 mol NO₂ und 0,032 mol N₂O₄. Berechne beide Konzentrationen und Kc.",
      "fields": [
        {
          "label": "c(NO₂)",
          "value": 0.2,
          "unit": "mol/L",
          "tip": "Dividiere die Stoffmenge durch das Gefäßvolumen.",
          "tolerance": 0.015,
          "type": "number"
        },
        {
          "label": "c(N₂O₄)",
          "value": 0.08,
          "unit": "mol/L",
          "tip": "Verwende das Volumen in Litern.",
          "tolerance": 0.015,
          "type": "number"
        },
        {
          "label": "Kc",
          "value": 2,
          "unit": "L/mol",
          "tip": "Quadriere die Monomerkonzentration im Nenner.",
          "tolerance": 0.015,
          "type": "number"
        }
      ],
      "hints": [
        "Welches Volumen gehört zu den Stoffmengen?",
        "c = n/V für beide Stoffe."
      ],
      "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg anzeigen</summary><div><p>c = n/V für beide Stoffe.</p><p>c(NO₂) = 0,080/0,40 = 0,20 mol/L. c(N₂O₄) = 0,032/0,40 = 0,080 mol/L. Kc = 0,080/0,20² = 2,0 L/mol.</p></div></details>"
    },
    {
      "id": "mwg-rueck",
      "afb": 2,
      "title": "Eine Konzentration ermitteln",
      "prompt": "Für H₂(g) + I₂(g) ⇌ 2 HI(g) gilt bei T₁ Kc = 36. Im Gleichgewicht liegen H₂ und I₂ jeweils mit 0,070 mol/L vor. Berechne c(HI).",
      "fields": [
        {
          "label": "c(HI)",
          "value": 0.42,
          "unit": "mol/L",
          "tip": "Die rechte Seite des umgestellten MWG liefert c(HI)².",
          "tolerance": 0.015,
          "type": "number"
        }
      ],
      "hints": [
        "Welcher Stoff trägt den Exponenten 2?",
        "Multipliziere Kc mit beiden Eduktkonzentrationen."
      ],
      "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg anzeigen</summary><div><p>Multipliziere Kc mit beiden Eduktkonzentrationen.</p><p>c(HI)² = 36 · 0,070² (mol/L)². Die positive Wurzel ergibt 0,42 mol/L.</p></div></details>"
    },
    {
      "id": "u4-mwg",
      "title": "Erreicht jeder Ansatz denselben Umsatz?",
      "afb": 2,
      "fields": [],
      "prompt": "<p>Säure + Alkohol ⇌ Ester + Wasser, homogen bei konstanter Temperatur und konstantem Volumen. A startet mit je 0,600 mol/L Säure und Alkohol ohne Produkte. Im Gleichgewicht liegen 0,400 mol/L Ester vor.</p><section class=\"teilaufgabe\"><h3>a) Einstieg</h3><p>Vervollständige die Gleichgewichtsbilanz von A.</p><details class=\"loesungsweg\"><summary>Lösungsweg zu a</summary><div><p>Bei 1:1:1:1-Stöchiometrie entstehen je 0,400 mol/L Ester und Wasser. Von Säure und Alkohol verbleiben jeweils 0,600 − 0,400 = 0,200 mol/L.</p></div></details></section><section class=\"teilaufgabe\"><h3>b) Anwendung</h3><p>Berechne Kc und den prozentualen Säureumsatz.</p><details class=\"loesungsweg\"><summary>Lösungsweg zu b</summary><div><p>Kc = (0,400 · 0,400)/(0,200 · 0,200) = 4,00. Die Einheiten kürzen sich. Der Säureumsatz beträgt 0,400/0,600 = 66,7 %.</p></div></details></section><section class=\"teilaufgabe\"><h3>c) Transfer</h3><p>B startet mit 0,600 mol/L Säure und 1,20 mol/L Alkohol ohne Produkte. Prüfe, ob ein Säureumsatz von 66,7 % bereits Gleichgewicht bedeutet.</p><details class=\"loesungsweg\"><summary>Lösungsweg zu c</summary><div><p>Bei diesem Umsatz wären die Konzentrationen 0,200 und 0,800 mol/L auf der Eduktseite und jeweils 0,400 mol/L auf der Produktseite. Der momentane Quotient wäre 0,400²/(0,200 · 0,800) = 1. Für das Gleichgewicht muss er 4 erreichen. Es entsteht weiterer Ester.</p></div></details></section>",
      "worked": "",
      "hints": [
        "Welche Stoffe werden pro mol gebildetem Ester verbraucht und welche entstehen?",
        "Vergleiche bei B zuerst den momentanen Konzentrationsquotienten mit dem Gleichgewichtswert aus A."
      ]
    },
    {
      "id": "mwg-vorhersage",
      "afb": 2,
      "title": "Vom Start zur Gleichgewichtslage",
      "prompt": "Für das Estermodell gilt Kc = 6,25. Anfangs liegen je 0,70 mol/L Säure und Alkohol vor, die Produkte fehlen. Bestimme die Gleichgewichtskonzentrationen.",
      "fields": [
        {
          "label": "c(Ester)",
          "value": 0.5,
          "unit": "mol/L",
          "tip": "Nach dem Wurzelziehen gilt c(Ester) / c(Säure) = 2,5.",
          "tolerance": 0.015,
          "type": "number"
        },
        {
          "label": "c(Säure)",
          "value": 0.2,
          "unit": "mol/L",
          "tip": "Beide gesuchten Werte summieren sich auf 0,70 mol/L.",
          "tolerance": 0.015,
          "type": "number"
        }
      ],
      "hints": [
        "Die beiden Eduktwerte bleiben untereinander gleich. Dasselbe gilt für die Produkte.",
        "Bezeichne die gebildete Esterkonzentration mit x."
      ],
      "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg anzeigen</summary><div><p>Sei x die gebildete Esterkonzentration. Bei konstantem Volumen gilt Kc = x²/(0,70 mol/L − x)² = 6,25. Beide Konzentrationen sind positiv. Wurzelziehen ergibt x/(0,70 mol/L − x) = 2,5.</p><p>x = 2,5 · (0,70 mol/L − x), also 3,5x = 1,75 mol/L. Ester und Wasser: je 0,50 mol/L. Säure und Alkohol: je 0,20 mol/L.</p></div></details>"
    },
    {
      "id": "mwg-kritik",
      "afb": 3,
      "title": "Eine Rechnung beurteilen",
      "prompt": "Eine Gruppe berechnet für 2 NO₂(g) ⇌ N₂O₄(g) aus den im Gleichgewicht gemessenen Stoffmengen 0,12 mol N₂O₄ und 0,30 mol NO₂ den Wert 1,33 und meldet ihn als Kc. Das Gefäß fasst 2,00 L. Beurteile die Rechnung und erkläre, warum derselbe Kurzweg beim Estergleichgewicht funktionieren kann.",
      "fields": [],
      "hints": [
        "Vergleiche die Summe der Exponenten.",
        "Setze probeweise für jedes c den Ausdruck n/V ein."
      ],
      "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg anzeigen</summary><div><p>Aus n/V folgen 0,060 mol/L Dimer und 0,15 mol/L Monomer. Kc = 0,060 / 0,15² L/mol = 2,666… L/mol, gerundet 2,7 L/mol. Beim Dimer bleibt ein Volumenfaktor, denn im Nenner stehen zwei Konzentrationsfaktoren und im Zähler einer. Beim Ester kürzt sich bei gemeinsamem Volumen V² gegen V².</p></div></details>"
    },
    {
      "id": "mwg-diagnose",
      "afb": 3,
      "title": "Eine Konstante auf die Probe stellen",
      "prompt": "Für dieselbe Esterreaktion bei gleicher Temperatur meldet Team A Kc = 2,30 und Team B Kc = 3,80. B hat den Ansatz mit Katalysator zehn Minuten früher beprobt. Beurteile die Behauptung, dies beweise eine Änderung von Kc durch den Katalysator. Plane eine Kontrolle.",
      "fields": [],
      "hints": [
        "Ein einzelner Zeitpunkt belegt kein Plateau.",
        "Halte Temperatur und Stoffbilanz konstant."
      ],
      "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg anzeigen</summary><div><p>Ein Katalysator beschleunigt die Einstellung in beiden Richtungen. Er ändert bei gleicher Temperatur den Gleichgewichtswert nicht. Die unterschiedlichen Probenzeiten und mögliche Messfehler erlauben keinen solchen Schluss. Beide Ansätze bis zu stabilen Konzentrationen verfolgen, mehrfach bestimmen und die Kc-Werte mit ihren Unsicherheiten vergleichen.</p></div></details>"
    }
  ]
});
