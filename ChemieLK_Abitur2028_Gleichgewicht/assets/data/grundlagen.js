addChapter({
  "practiceCount": 7,
  "id": "grundlagen",
  "short": "Grundlagen",
  "title": "Dynamisches Gleichgewicht",
  "topic": "Umkehrbarkeit und Reaktionsraten",
  "intro": "Wie kann ein Gemisch unverändert aussehen, während seine Teilchen weiter reagieren?",
  "lab": "ester",
  "symbol": "⇌",
  "reading": "<section class=\"reading\"><h3>Eine Reaktion, zwei Richtungen</h3><p>Methansäure und Methanol bilden einen Ester und Wasser. Ester und Wasser können wieder zu Säure und Alkohol reagieren. Der Doppelpfeil beschreibt diese Umkehrbarkeit.</p><p class=\"equation\">HCOOH + CH₃OH ⇌ HCOOCH₃ + H₂O</p><p>Im geschlossenen System bleiben die Stoffe im Gefäß. Bei konstanten äußeren Bedingungen und ausreichend Zeit kann sich ein Gleichgewicht einstellen. Bei sehr langsamen Reaktionen kann die nötige Zeit weit über der Beobachtungsdauer liegen.</p></section><section class=\"reading\"><h3>Was ein Plateau verrät</h3><p>Auf Stoffebene bleiben die Konzentrationen zeitlich konstant. Auf Teilchenebene erfolgen pro Zeit im Mittel ebenso viele Reaktionsumsätze in Hin- wie in Rückrichtung. Beide Raten sind gleich groß und größer als null. Konzentrationen verschiedener Stoffe können dabei sehr unterschiedlich sein.</p></section><section class=\"example\"><span class=\"kicker\">Musterbeispiel</span><h3>Gleiche Raten an verschiedenen Füllständen</h3><p>In einem Modellgefäß werden pro Minute 12 Esterteilchen gebildet und 12 hydrolysiert. Netto kommen 12 − 12 = 0 Esterteilchen hinzu. Waren zu Beginn dieser Minute 80 Esterteilchen im Gefäß, sind es am Ende ebenfalls 80. In einem kürzeren Zeitfenster können die Einzelereignisse schwanken.</p></section><section class=\"reading\"><h3>Reaktionsgeschwindigkeit aus einer Messreihe</h3><p>Teile die Änderung der Esterkonzentration durch die Dauer des betrachteten Intervalls. Steigt c(Ester) zwischen Minute 2 und Minute 6 von 0,10 auf 0,22 mol/L, beträgt die mittlere Netto-Bildungsrate (0,22 − 0,10) / (6 − 2) = 0,030 mol/(L·min). Im Konzentrations-Zeit-Diagramm entspricht sie der Steigung der Verbindungslinie zwischen den beiden Messpunkten.</p></section><aside class=\"note\"><strong>Merke</strong><p>Die Gleichgewichtslage beschreibt die Zusammensetzung. Die Einstellzeit beschreibt, wie schnell diese erreicht wird. Beide Ansätze im Modelllabor besitzen dieselbe Stoffbilanz, Temperatur und dasselbe Volumen.</p></aside>",
  "tasks": [
    {
      "id": "dyn-merkmal",
      "afb": 1,
      "title": "Woran erkennt man Gleichgewicht?",
      "prompt": "Ordne jedem Befund die passende Ebene zu.",
      "fields": [
        {
          "label": "Zeitlich konstante Konzentrationen",
          "options": [
            "Stoffebene",
            "Teilchenebene"
          ],
          "answer": 0,
          "tip": "Konzentrationen sind messbare Eigenschaften einer Stoffportion.",
          "type": "select"
        },
        {
          "label": "Fortlaufende Umwandlungen einzelner Paare",
          "options": [
            "Stoffebene",
            "Teilchenebene"
          ],
          "answer": 1,
          "tip": "Hier geht es um einzelne Reaktionsereignisse.",
          "type": "select"
        }
      ],
      "hints": [
        "Denke an Messgerät und Modell.",
        "Eine Ebene beschreibt das Gemisch als Ganzes."
      ],
      "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg anzeigen</summary><div><p>Eine Ebene beschreibt das Gemisch als Ganzes.</p><p>Die Konzentrationen gehören zur Stoffebene. Einzelne Umwandlungen gehören zur Teilchenebene.</p></div></details>"
    },
    {
      "id": "dyn-raten",
      "afb": 1,
      "title": "Eine Richtung ergänzen",
      "prompt": "Im dynamischen Gleichgewicht beträgt die auf die Reaktionsgleichung bezogene Hinrate 0,014 mol/(L·min). Gib Rückrate und Nettorate an.",
      "fields": [
        {
          "label": "Rückrate",
          "value": 0.014,
          "unit": "mol/(L·min)",
          "tip": "Vergleiche Hin- und Rückrate.",
          "tolerance": 0.015,
          "type": "number"
        },
        {
          "label": "Nettorate",
          "value": 0,
          "unit": "mol/(L·min)",
          "tip": "Bilde Hinrate minus Rückrate.",
          "tolerance": 0.015,
          "type": "number"
        }
      ],
      "hints": [
        "Beide Richtungen laufen.",
        "Die Gesamtänderung ist die Differenz."
      ],
      "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg anzeigen</summary><div><p>Im dynamischen Gleichgewicht sind beide auf dieselbe Reaktionsgleichung bezogenen Raten gleich groß. Deshalb gilt Rückrate = 0,014 mol/(L·min). Nettorate = 0,014 − 0,014 = 0 mol/(L·min).</p></div></details>"
    },
    {
      "id": "dyn-start",
      "afb": 1,
      "title": "Mit Ester und Wasser starten",
      "prompt": "<p class=\"equation\">HCOOH + CH₃OH ⇌ HCOOCH₃ + H₂O</p><p>Im Kolben sind anfangs nur Methansäuremethylester und Wasser. Sage voraus, in welcher Reihenfolge die beiden Reaktionsrichtungen einsetzen. Überprüfe deine Vorhersage im <a href=\"labor/ester.html?aufgabe=dyn-start\">Teilchenlabor mit diesem Startgemisch</a>.</p>",
      "fields": [
        {
          "label": "Welche Reaktion setzt zuerst ein?",
          "options": [
            "Hydrolyse des Esters",
            "Bildung des Esters"
          ],
          "answer": 0,
          "tip": "Lies die Gleichung von der Seite der vorhandenen Stoffe.",
          "type": "select"
        },
        {
          "label": "Wann setzt die Esterbildung ein?",
          "options": [
            "Schon vor der ersten Hydrolyse",
            "Sobald Methansäure und Methanol entstanden sind"
          ],
          "answer": 1,
          "tip": "Welche beiden Reaktionspartner braucht die Esterbildung?",
          "type": "select"
        }
      ],
      "hints": [
        "Markiere die beiden Stoffe im Startgemisch.",
        "Lies den Doppelpfeil zunächst von rechts nach links."
      ],
      "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg anzeigen</summary><div><p>Lies den Doppelpfeil zunächst von rechts nach links.</p><p>Zuerst wird Ester hydrolysiert. Dabei entstehen Methansäure und Methanol. Sobald beide vorhanden sind, kann auch die Esterbildung einsetzen.</p></div></details>"
    },
    {
      "id": "dyn-messreihe",
      "afb": 2,
      "title": "Was verrät das Plateau?",
      "prompt": "In einem geschlossenen Ansatz bei konstanter Temperatur wurde die Esterkonzentration gemessen.<div class=\"table-wrap\"><table><caption>Modellmesswerte · Auflösung 0,01 mol/L</caption><thead><tr><th scope=\"col\">t / min</th><th scope=\"col\">0</th><th scope=\"col\">5</th><th scope=\"col\">10</th><th scope=\"col\">20</th><th scope=\"col\">30</th><th scope=\"col\">40</th></tr></thead><tbody><tr><th scope=\"row\">c(Ester) / (mol/L)</th><td>0,00</td><td>0,32</td><td>0,47</td><td>0,55</td><td>0,55</td><td>0,55</td></tr></tbody></table></div><ol><li>Beschreibe den Verlauf. Ab welchem Messpunkt bleibt die gemessene Esterkonzentration konstant?</li><li>Deute das Plateau für ein dynamisches Gleichgewicht. Was geschieht während dieser Zeit mit einzelnen Estermolekülen? Vergleiche die Raten von Esterbildung und Hydrolyse.</li></ol>",
      "fields": [],
      "hints": [
        "Vergleiche die Änderungen zwischen aufeinanderfolgenden Messungen.",
        "Welche Prozesse bilden und verbrauchen Ester?"
      ],
      "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg anzeigen</summary><div><p>Die Konzentration steigt zunächst rasch und dann langsamer. Ab dem Messpunkt bei 20 min liegt sie bei 0,55 mol/L. Innerhalb der Auflösung von 0,01 mol/L ist ab dort keine Änderung erkennbar. Aus der Messreihe allein lässt sich eine fortlaufende Rückreaktion nicht nachweisen. Im dynamischen Gleichgewicht werden weiterhin Estermoleküle gebildet und hydrolysiert. Pro Zeit sind beide Umsätze im Mittel gleich groß.</p></div></details>"
    },
    {
      "id": "dyn-bilanz",
      "afb": 2,
      "title": "Vom Kurvenwert zur Stoffbilanz",
      "prompt": "Ein Ansatz enthält zu Beginn je 0,75 mol/L Methansäure und Methanol. Ester und Wasser fehlen. Das Volumen bleibt konstant.<p class=\"equation\">HCOOH + CH₃OH ⇌ HCOOCH₃ + H₂O</p><div data-figure=\"ester-curve\"></div><p>Lies die Säurekonzentration nach 20 Minuten am markierten Punkt ab. Berechne für diesen Zeitpunkt die Konzentrationen von Ester und Methanol.</p>",
      "fields": [
        {
          "label": "c(Ester) nach 20 min",
          "value": 0.46,
          "unit": "mol/L",
          "tip": "Wie viel Methansäure ist seit Beginn umgesetzt?",
          "tolerance": 0.015,
          "type": "number"
        },
        {
          "label": "c(Methanol) nach 20 min",
          "value": 0.29,
          "unit": "mol/L",
          "tip": "Säure und Alkohol reagieren im Verhältnis 1 : 1.",
          "tolerance": 0.015,
          "type": "number"
        }
      ],
      "hints": [
        "Lies die Höhe des markierten Punkts ab.",
        "Bilde die Differenz zum Anfangswert."
      ],
      "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg anzeigen</summary><div><p>Bei 20 min beträgt c(Säure) 0,29 mol/L. Der Verbrauch von 0,75 − 0,29 = 0,46 mol/L entspricht der gebildeten Esterkonzentration. Methanol wird im gleichen Umfang wie Säure verbraucht. Es bleiben 0,29 mol/L Methanol.</p></div></details>"
    },
    {
      "id": "dyn-intervallrate",
      "afb": 2,
      "title": "Wie schnell bildet sich Ester?",
      "prompt": "In einem Ansatz mit konstantem Volumen wird die Esterkonzentration gemessen. Berechne für beide Zeitabschnitte die mittlere Netto-Bildungsrate des Esters. Verwende Δc(Ester)/Δt.<div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Zeit / min</th><th scope=\"col\">0</th><th scope=\"col\">5</th><th scope=\"col\">15</th></tr></thead><tbody><tr><th scope=\"row\">c(Ester) / (mol/L)</th><td>0,00</td><td>0,20</td><td>0,38</td></tr></tbody></table></div>",
      "fields": [
        {
          "label": "0 bis 5 min",
          "value": 0.04,
          "unit": "mol/(L·min)",
          "tip": "Teile die Zunahme um 0,20 mol/L durch 5 min.",
          "tolerance": 0.015,
          "type": "number"
        },
        {
          "label": "5 bis 15 min",
          "value": 0.018,
          "unit": "mol/(L·min)",
          "tip": "Bestimme in diesem Intervall beide Differenzen.",
          "tolerance": 0.015,
          "type": "number"
        }
      ],
      "hints": [
        "Eine mittlere Rate beschreibt die Konzentrationsänderung pro Zeit.",
        "Für das zweite Intervall liegen zwischen den Messungen zehn Minuten."
      ],
      "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg anzeigen</summary><div><p>Im ersten Intervall beträgt die mittlere Rate 0,20/5 = 0,040 mol/(L·min), im zweiten 0,18/10 = 0,018 mol/(L·min). Der Esterbestand wächst weiter, aber langsamer. Die Messung erfasst die Differenz aus Bildung und Hydrolyse.</p></div></details>"
    },
    {
      "id": "u4-grundlagen",
      "title": "Vom Plateau zur Teilchenebene",
      "afb": 2,
      "fields": [],
      "prompt": "<p>In einem geschlossenen Esteransatz steigt c(Ester) von 0 auf 0,24 mol/L in 4 min und dann auf 0,36 mol/L in 12 min. Ab 24 min liegen mehrere Werte bei 0,40 mol/L.</p><section class=\"teilaufgabe\"><h3>a) Einstieg</h3><p>Berechne die Nettobildungsraten für die ersten beiden Intervalle.</p><details class=\"loesungsweg\"><summary>Lösungsweg zu a</summary><div><p>Δc/Δt beträgt 0,24/4 = 0,060 mol/(L·min) und (0,36−0,24)/(12−4) = 0,015 mol/(L·min). Der Konzentrationsanstieg verlangsamt sich.</p></div></details></section><section class=\"teilaufgabe\"><h3>b) Anwendung</h3><p>Deute die Messung am Plateau auf Stoff- und Teilchenebene.</p><details class=\"loesungsweg\"><summary>Lösungsweg zu b</summary><div><p>Die Esterkonzentration bleibt innerhalb der Messauflösung gleich. Das ist mit einem dynamischen Gleichgewicht vereinbar. In diesem Fall laufen Esterbildung und Hydrolyse weiter. Gleiche mittlere Umsätze pro Zeit ergeben netto Δc/Δt = 0.</p></div></details></section><section class=\"teilaufgabe\"><h3>c) Transfer</h3><p>Schlage eine Beobachtung vor, die auch am Plateau eine Rückreaktion belegt.</p><details class=\"loesungsweg\"><summary>Lösungsweg zu c</summary><div><p>Ersetze eine kleine Menge vorhandenen Esters durch chemisch gleichartigen, am Carbonyl-C markierten Ester. Taucht das markierte C anschließend in der freien Carbonsäure auf, muss Ester hydrolysiert worden sein. Kontrolliere die Gesamtkonzentrationen parallel.</p></div></details></section>",
      "worked": "",
      "hints": [
        "Welche Konzentrationsdifferenz und welche Zeitdifferenz gehören jeweils zum selben Intervall?",
        "Überlege, wie der Esterbestand konstant bleiben kann, obwohl einzelne Estermoleküle umgesetzt werden."
      ]
    },
    {
      "id": "dyn-anfang",
      "afb": 2,
      "title": "Welche Kolben erreichen dasselbe Gleichgewicht?",
      "prompt": "Drei geschlossene Kolben haben dieselbe Temperatur und dasselbe konstante Volumen.<p class=\"equation\">HCOOH + CH₃OH ⇌ HCOOCH₃ + H₂O</p><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Stoffmenge zu Beginn</th><th scope=\"col\">Kolben A</th><th scope=\"col\">Kolben B</th><th scope=\"col\">Kolben C</th></tr></thead><tbody><tr><th scope=\"row\">Methansäure</th><td>0,50 mol</td><td>0</td><td>0</td></tr><tr><th scope=\"row\">Methanol</th><td>0,50 mol</td><td>0</td><td>0</td></tr><tr><th scope=\"row\">Ester</th><td>0</td><td>0,50 mol</td><td>0,50 mol</td></tr><tr><th scope=\"row\">Wasser</th><td>0</td><td>0,50 mol</td><td>1,50 mol</td></tr></tbody></table></div><ol><li>Welche zwei Kolben erreichen dieselben Gleichgewichtskonzentrationen? Begründe mit der Reaktionsgleichung.</li><li>Welcher Stoff liegt im dritten Kolben im Überschuss vor? Gib die zusätzliche Menge an.</li></ol>",
      "fields": [],
      "hints": [
        "Vergleiche zunächst A und B.",
        "Für die Hydrolyse von einem mol Ester wird ein mol Wasser benötigt."
      ],
      "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg anzeigen</summary><div><p>A und B sind über einen Umsatz im Verhältnis 1 : 1 : 1 : 1 ineinander überführbar. Sie haben dieselbe Stoffbilanz und erreichen bei gleichem Volumen und gleicher Temperatur dieselben Gleichgewichtskonzentrationen. C enthält gegenüber B zusätzlich 1,00 mol Wasser.</p></div></details>"
    },
    {
      "id": "dyn-tracer",
      "afb": 3,
      "title": "Ein markiertes C-Atom verfolgen",
      "prompt": "Die Esterkonzentration ist konstant. Ein kleiner Teil des Methanols wird durch dieselbe Menge Methanol mit dem nachweisbaren Kohlenstoffisotop ¹³C ersetzt. Im Modell verhält es sich chemisch wie gewöhnliches Methanol.<figure class=\"chem-sketch\"><figcaption>Strukturformeln zum Vergleichen</figcaption><div><span>Methanol mit Markierung<strong>H₃<em>¹³C</em>–OH</strong></span><span>Methansäuremethylester<strong>H–C(=O)–O–CH₃</strong></span></div></figure><ol><li>Gib an, an welcher Stelle im Ester du die Markierung nach einiger Zeit erwartest.</li><li>Der Ester wird direkt nach dem Austausch und später untersucht. Welcher Befund zeigt, dass trotz konstanter Esterkonzentration neue Estermoleküle entstehen?</li></ol>",
      "fields": [],
      "hints": [
        "Verfolge die CH₃-Gruppe des Methanols.",
        "Im Ester gibt es zwei chemisch verschiedene C-Atome."
      ],
      "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg anzeigen</summary><div><p>Die Markierung erscheint in der Methoxygruppe des Esters, H–C(=O)–O–¹³CH₃. Nimmt der Anteil markierter Ester gegenüber der ersten Probe zu, muss markiertes Methanol zu neuem Ester reagiert haben. Die insgesamt konstante Esterkonzentration passt dazu, dass gleichzeitig Ester hydrolysiert wird.</p></div></details>"
    },
    {
      "id": "dyn-rgt",
      "afb": 3,
      "title": "Viermal schneller – viermal so viel Ester?",
      "prompt": "Für die Hinreaktion eines Esteransatzes gilt in einem kleinen Temperaturbereich näherungsweise die RGT-Regel mit Faktor 2 je 10 K. Zwei frische Ansätze haben dieselben Anfangskonzentrationen und enthalten anfangs keine Produkte.<ol><li>Bei 20 °C beträgt die Anfangsrate 0,012 mol/(L·min). Schätze die Anfangsrate bei 40 °C.</li><li>Lea folgert, bei 40 °C liege im Gleichgewicht viermal so viel Ester vor. Beurteile ihre Aussage. Welche Messung würde den Vergleich der Ausbeuten erlauben?</li></ol>",
      "fields": [],
      "hints": [
        "Zähle die Temperaturschritte von je 10 K.",
        "Multipliziere den Faktor für jeden Schritt."
      ],
      "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg anzeigen</summary><div><p>Zwei Schritte ergeben näherungsweise 2 · 2 = 4 und damit 0,048 mol/(L·min). Die RGT-Regel schätzt eine Geschwindigkeitsänderung. Die Gleichgewichtsausbeute folgt daraus nicht, weil auch die Rückreaktion temperaturabhängig ist. Vergleichen lassen sich die Esterkonzentrationen beider Ansätze nach Erreichen ihres jeweiligen Gleichgewichts bei gleichem Volumen.</p></div></details>"
    }
  ]
});
