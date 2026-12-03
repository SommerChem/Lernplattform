addChapter({
  "practiceCount": 7,
  "id": "le-chatelier",
  "short": "Le Chatelier",
  "title": "Prinzip von Le Chatelier",
  "topic": "Eingriffe im Zeitdiagramm",
  "intro": "Was springt beim Eingriff sofort, und was verändert sich erst durch die anschließende Reaktion?",
  "lab": "shift",
  "symbol": "Δ",
  "reading": "<section class=\"reading\"><h3>Eingriff und Antwort zeitlich trennen</h3><p>Ein Gleichgewichtssystem reagiert auf einen äußeren Eingriff in derjenigen Richtung, die dessen Wirkung teilweise vermindert. Bei Zufuhr eines Edukts in festem Volumen springt zunächst nur seine Konzentration. Direkt nach der Zugabe überwiegt die Hinreaktion. Bei der anschließenden Neueinstellung nähern sich Hin- und Rückrate wieder an. Ein Teil des zugeführten Edukts wird verbraucht, Produkte entstehen.</p></section><section class=\"reading\"><h3>Vier Eingriffe im Vergleich</h3><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Eingriff</th><th scope=\"col\">Welche Richtung wird begünstigt?</th><th scope=\"col\">Kc</th></tr></thead><tbody><tr><th scope=\"row\">Zugabe / Entnahme</th><td>Die Reaktion, die den zugesetzten Stoff verbraucht oder den entzogenen bildet.</td><td>bei festem T konstant</td></tr><tr><th scope=\"row\">Volumen verkleinern (Gas)</th><td>Die Seite mit weniger mol Gas. Bei gleicher Gasstoffmengensumme keine Verschiebung im idealen Gasmodell.</td><td>bei festem T konstant</td></tr><tr><th scope=\"row\">Erwärmen / Abkühlen</th><td>Erwärmen begünstigt die endotherme Richtung, Abkühlen die exotherme.</td><td>im Dimerbeispiel beim Erwärmen kleiner, beim Abkühlen größer</td></tr><tr><th scope=\"row\">Katalysator</th><td>Beide Richtungen werden beschleunigt. Ein im Gleichgewicht befindliches System behält seine Zusammensetzung.</td><td>konstant</td></tr></tbody></table></div></section><section class=\"example\"><span class=\"kicker\">Musterbeispiel</span><h3>Ein momentaner Sprung, dann eine Kurve</h3><p class=\"equation\">2 NO₂(g) ⇌ N₂O₄(g)</p><p>Die Dimerbildung ist exotherm. Vor der Kompression liegen im Modell je 0,20 mol/L vor. Wird bei konstantem T das Volumen schlagartig halbiert, verdoppeln sich beide Konzentrationen auf je 0,40 mol/L. Direkt dabei bleiben die Stoffmengen gleich. Danach läuft netto die Bildung von N₂O₄ ab. Pro mol gebildetem Dimer werden 2 mol NO₂ verbraucht. Das neue Plateau erfüllt wieder denselben Kc-Wert.</p></section><aside class=\"note\"><strong>Merke</strong><p>Der Druck allein beschreibt den Eingriff unvollständig. Zugabe eines inerten Gases bei konstantem Volumen und konstanter Temperatur lässt im idealen Gasgemisch die Konzentrationen und Partialdrücke der Reaktionspartner gleich.</p></aside>",
  "tasks": [
    {
      "id": "lc-konzent",
      "afb": 1,
      "title": "Zufuhr und Entnahme",
      "prompt": "Ein Esteransatz befindet sich im Gleichgewicht. Das Volumen bleibe bei den folgenden einzelnen Eingriffen praktisch gleich. Bestimme die Netto-Reaktionsrichtung.",
      "fields": [
        {
          "label": "Zusätzliches Methanol",
          "options": [
            "Esterbildung",
            "Hydrolyse",
            "keine Verschiebung"
          ],
          "answer": 0,
          "tip": "Welcher Weg verbraucht Methanol?",
          "type": "select"
        },
        {
          "label": "Selektive Entnahme von Ester",
          "options": [
            "Esterbildung",
            "Hydrolyse",
            "keine Verschiebung"
          ],
          "answer": 0,
          "tip": "Welcher Weg bildet Ester nach?",
          "type": "select"
        }
      ],
      "hints": [
        "Bestimme die jeweilige Rolle des Stoffes.",
        "Eine Reaktion wirkt der Störung teilweise entgegen."
      ],
      "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg anzeigen</summary><div><p>Eine Reaktion wirkt der Störung teilweise entgegen.</p><p>Zugegebenes Methanol wird bei der Esterbildung teilweise verbraucht. Entnommener Ester wird ebenfalls durch die Hinreaktion nachgebildet.</p></div></details>"
    },
    {
      "id": "lc-waerme",
      "afb": 1,
      "title": "Wärme und Reaktionsrichtung",
      "prompt": "Für die exotherme Dimerbildung 2 NO₂(g) ⇌ N₂O₄(g) wird die Temperatur in einem starren Gefäß erhöht. Ordne die Folgen zu.",
      "fields": [
        {
          "label": "Begünstigte Richtung",
          "options": [
            "Dimerbildung",
            "Dimerzerfall"
          ],
          "answer": 1,
          "tip": "Erwärmen begünstigt die endotherme Richtung.",
          "type": "select"
        },
        {
          "label": "Kc der Dimerbildung",
          "options": [
            "größer",
            "kleiner",
            "gleich"
          ],
          "answer": 1,
          "tip": "In welche Richtung wird das Verhältnis c(Dimer)/c(Monomer)² verändert?",
          "type": "select"
        }
      ],
      "hints": [
        "Lies die Gleichung von links nach rechts.",
        "Das Vorzeichen der Rückreaktion ist umgekehrt."
      ],
      "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg anzeigen</summary><div><p>Das Vorzeichen der Rückreaktion ist umgekehrt.</p><p>Die endotherme Dissoziation wird begünstigt. Für die geschriebene Dimerbildung sinkt Kc.</p></div></details>"
    },
    {
      "id": "lc-kat",
      "afb": 1,
      "title": "Ein zweiter Reaktionsweg",
      "prompt": "Ein Katalysator wird einem Gasgemisch im Gleichgewicht bei konstantem T und V zugesetzt. Schalte im Energiediagramm den katalysierten Weg hinzu. Vergleiche die Energiebarrieren von beiden Seiten aus. Welche Größen ändern sich?",
      "fields": [
        {
          "label": "Hin- und Rückrate",
          "options": [
            "beide steigen",
            "nur Hinrate steigt",
            "beide fallen"
          ],
          "answer": 0,
          "tip": "Der alternative Reaktionsweg ist in beiden Richtungen zugänglich.",
          "type": "select"
        },
        {
          "label": "Gleichgewichtskonzentrationen",
          "options": [
            "verändern sich",
            "bleiben gleich"
          ],
          "answer": 1,
          "tip": "Im Gleichgewicht bleiben die beiden Raten ausgeglichen.",
          "type": "select"
        }
      ],
      "hints": [
        "Betrachte Stoffbestand und Umsätze getrennt.",
        "Die Barriere sinkt in beiden Richtungen."
      ],
      "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg anzeigen</summary><div><p>Die Barriere sinkt in beiden Richtungen.</p><p>Die gleichen Hin- und Rückraten nehmen beide zu. Die Nettorate bleibt null. Konzentrationen und Kc bleiben gleich.</p></div></details>"
    },
    {
      "id": "lc-kompress",
      "afb": 2,
      "title": "Den Moment der Kompression berechnen",
      "prompt": "Ein ideales Gasgemisch enthält im Gleichgewicht 0,16 mol/L NO₂ und 0,12 mol/L N₂O₄. Das Volumen sinkt bei konstantem T von 3,0 auf 2,0 L. Stelle den Kolben im Modell auf 2,0 L. Berechne zunächst die Konzentrationen unmittelbar nach der schnellen Kompression. Lass das Gemisch anschließend reagieren. In welche Richtung läuft die Nettoreaktion und wie verändern sich beide Konzentrationen gegenüber den Werten direkt nach der Kompression?",
      "fields": [
        {
          "label": "c(NO₂)",
          "value": 0.24,
          "unit": "mol/L",
          "tip": "Verwende V₁/V₂ als Faktor.",
          "tolerance": 0.015,
          "type": "number"
        },
        {
          "label": "c(N₂O₄)",
          "value": 0.18,
          "unit": "mol/L",
          "tip": "Auch das Dimer wird im selben Moment verdichtet.",
          "tolerance": 0.015,
          "type": "number"
        },
        {
          "label": "Bei der Neueinstellung",
          "options": [
            "Dimerbildung: c(NO₂) sinkt, c(N₂O₄) steigt",
            "Dimerzerfall: c(NO₂) steigt, c(N₂O₄) sinkt",
            "Beide Konzentrationen bleiben konstant"
          ],
          "answer": 0,
          "tip": "Welche Seite der Reaktionsgleichung enthält weniger Gasteilchen?",
          "type": "select"
        }
      ],
      "hints": [
        "Für die kurze Kompression vernachlässige den Reaktionsumsatz.",
        "Jede Stoffmenge bleibt zunächst gleich."
      ],
      "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg anzeigen</summary><div><p>Sofort ändern sich beide Werte um den Faktor 1,5 auf 0,24 und 0,18 mol/L. Erst anschließend verschiebt sich die Zusammensetzung zum Dimer. Gegenüber den Werten unmittelbar nach der Kompression sinkt c(NO₂), während c(N₂O₄) steigt.</p></div></details>"
    },
    {
      "id": "lc-gleichzahl",
      "afb": 2,
      "title": "Gase zählen",
      "prompt": "Ein Kolben wird hineingedrückt. Dadurch sinkt das Volumen des eingeschlossenen Gases und sein Druck steigt. Die Temperatur wird dabei konstant gehalten. Diesen Vorgang nennt man <b>isotherme Kompression</b>. Vergleiche seine Wirkung auf N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g) und H₂(g) + I₂(g) ⇌ 2 HI(g). Begründe die unterschiedlichen Befunde.",
      "fields": [],
      "hints": [
        "Zähle die Koeffizienten gasförmiger Stoffe.",
        "Bei gleicher Temperatur braucht weniger Gasstoffmenge bei gleichem Druck weniger Volumen."
      ],
      "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg anzeigen</summary><div><p>Die Ammoniakbildung vermindert die Gasstoffmenge von vier auf zwei stöchiometrische Anteile und wird begünstigt. Bei HI stehen zwei Anteile auf jeder Seite. Trotz höherer Konzentrationen ändert sich hier im idealen Gasmodell der Gleichgewichtsumsatz nicht.</p></div></details>"
    },
    {
      "id": "lc-konzkurve",
      "afb": 2,
      "title": "Aus Kurven auf den Eingriff schließen",
      "prompt": "Öffne das Kurvenlabor in „Wiederholen“. Wähle „NO₂ zugeben“. Beschreibe für NO₂ und N₂O₄ den Sprung und den anschließenden Verlauf. Begründe das Verhältnis der anschließenden Konzentrationsänderungen.",
      "fields": [],
      "hints": [
        "Trenne den Zeitpunkt t = 2 von den späteren Zeitpunkten.",
        "Die Stoffzugabe betrifft direkt nur NO₂."
      ],
      "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg anzeigen</summary><div><p>Nur c(NO₂) springt nach oben. Danach sinkt c(NO₂) vom Sprungwert, während c(N₂O₄) stetig zunimmt. Nach dem Sprung gilt bei konstantem Volumen Δc(NO₂) = −2 · Δc(N₂O₄), denn für jedes neu gebildete N₂O₄-Molekül werden zwei NO₂-Moleküle verbraucht.</p></div></details>"
    },
    {
      "id": "u4-chatelier",
      "title": "Sprung oder Neueinstellung?",
      "afb": 2,
      "fields": [],
      "prompt": "<p>Für das exotherme Gleichgewicht 2 NO₂ ⇌ N₂O₄ wird bei konstanter Temperatur das Gasvolumen abrupt halbiert.</p><section class=\"teilaufgabe\"><h3>a) Einstieg</h3><p>Beschreibe die unmittelbare Änderung beider Konzentrationen.</p><details class=\"loesungsweg\"><summary>Lösungsweg zu a</summary><div><p>Während des sehr schnellen mechanischen Eingriffs sind die Stoffmengen praktisch unverändert. Mit c = n/V führt das halbe Volumen zunächst zur doppelten Konzentration beider Gase.</p></div></details></section><section class=\"teilaufgabe\"><h3>b) Anwendung</h3><p>Leite die anschließende Verschiebung aus dem MWG ab.</p><details class=\"loesungsweg\"><summary>Lösungsweg zu b</summary><div><p>Der Zähler c(N₂O₄) verdoppelt sich, der Nenner c(NO₂)² vervierfacht sich. Der neue Quotient beträgt Kc/2. Durch Dimerbildung steigt er wieder auf Kc an. Nach dem Sprung nimmt c(NO₂) ab.</p></div></details></section><section class=\"teilaufgabe\"><h3>c) Transfer</h3><p>Ein Inertgas erhöht bei konstantem Volumen den Gesamtdruck. Prognostiziere die Wirkung für ideale Gase.</p><details class=\"loesungsweg\"><summary>Lösungsweg zu c</summary><div><p>Die Stoffmengen und Konzentrationen der Reaktionspartner bleiben gleich. Auch ihre Partialdrücke und der MWG-Quotient bleiben gleich. Es erfolgt keine Verschiebung.</p></div></details></section>",
      "worked": "",
      "hints": [
        "Was geschieht mit n und V in c = n/V während der schnellen Kompression?",
        "Vergleiche, um welchen Faktor sich Zähler und Nenner des Konzentrationsquotienten ändern."
      ]
    },
    {
      "id": "lc-inert",
      "afb": 2,
      "title": "Gleicher Gesamtdruckanstieg",
      "prompt": "Kammer A wird mechanisch komprimiert. In Kammer B wird bei gleichem Volumen Argon zugegeben. In beiden Fällen steigt der Gesamtdruck bei konstantem T. Erkläre für 2 NO₂(g) ⇌ N₂O₄(g) die unterschiedlichen Folgen.",
      "fields": [],
      "hints": [
        "Welche Teilchen werden in A und B dichter?",
        "Prüfe die Konzentration jedes Reaktionspartners."
      ],
      "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg anzeigen</summary><div><p>A: Beide reagierenden Gase werden verdichtet, Dimerbildung wird begünstigt. B: Der Druckanstieg stammt vom inerten Gas. Die Konzentrationen und Partialdrücke von NO₂ und N₂O₄ bleiben gleich. Es erfolgt im idealen Modell keine Verschiebung.</p></div></details>"
    },
    {
      "id": "lc-beleg",
      "afb": 3,
      "title": "Zwei Ursachen unterscheiden",
      "prompt": "Nach einem Eingriff in 2 NO₂(g) ⇌ N₂O₄(g) steigt bei neuem Gleichgewicht der Dimeranteil. Sowohl Abkühlen als auch isotherme Kompression wären möglich. Entwickle eine Entscheidung anhand der alten und neuen Gleichgewichtskonzentrationen. Nenne eine Messgrenze.",
      "fields": [],
      "hints": [
        "Gleiche Verschiebungsrichtung bedeutet noch keine eindeutige Ursache.",
        "Welche Größe reagiert auf T?"
      ],
      "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg anzeigen</summary><div><p>Berechne für jedes der beiden Plateaus Kc = c(N₂O₄)/c(NO₂)² in L/mol. Bei isothermer Kompression bleibt Kc gleich. Ein über die Messunsicherheit hinaus größerer Wert spricht unter den beiden Hypothesen für Abkühlung, da die Dimerbildung exotherm ist. Zwei innerhalb der Messunsicherheit gleiche Werte erlauben nur eine eingeschränkte Entscheidung. Eine unabhängige Temperaturmessung erhöht die Aussagekraft.</p></div></details>"
    },
    {
      "id": "lc-versuch",
      "afb": 3,
      "title": "Einen Katalysatorversuch verbessern",
      "prompt": "Zwei Gruppen vergleichen die nach drei Minuten gebildete Estermenge. Der katalysierte Ansatz ist wärmer und enthält mehr Ester. Entwickle einen Versuch, mit dem sich ein Einfluss auf die Einstellzeit von einem Einfluss auf die Gleichgewichtslage unterscheiden lässt.",
      "fields": [],
      "hints": [
        "Was wurde gleichzeitig verändert?",
        "Welche Beobachtung zeigt die Einstellzeit, welche die Lage?"
      ],
      "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg anzeigen</summary><div><p>Gleiche Ausgangskonzentrationen, Volumina und Temperaturen wählen. Nur die Katalysatormenge variieren, Zusatzvolumen ausgleichen. Bis über das Plateau hinaus dieselbe Konzentration wiederholt messen. Eine raschere Annäherung bei übereinstimmenden Plateaus spricht für einen kinetischen Einfluss.</p></div></details>"
    }
  ]
});
