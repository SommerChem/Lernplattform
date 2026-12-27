'use strict';

const polarBedingungen = 'Alle Zahlen gehören zu einem fiktiven Enantiomerenpaar P und Q. Für beide gilt im Modell ein achiraler wässriger Puffer bei pH 7,0, eine Temperatur von 20 °C und gelbes Licht der Natrium-D-Linie (λ ≈ 589 nm). Vergleiche bei gleicher Konzentration und Rohrlänge. Im gewählten Bereich wächst der Betrag bei reinen Lösungen proportional mit jeder dieser Größen, wenn die andere gleich bleibt.';

const polarAufgaben = [
  {
    "id": "A04-01",
    "titel": "Eine verschobene Nullmarke",
    "frage": "Du bestimmst einen Drehwinkel auch bei verschobener Nullmarke.",
    "teile": [
      {
        "frage": "Beschreibe, wie die beiden Ablesungen gewonnen werden.",
        "hinweis": "Welche Stellung des Analysators kannst du wiederfinden?",
        "loesung": "Mit Puffer im Rohr den Analysator auf minimale Helligkeit drehen und +3° protokollieren. Die Lösung in demselben Rohr unter denselben Bedingungen messen. Erneut auf das benachbarte Minimum einstellen und +11° ablesen."
      },
      {
        "frage": "Bestimme den korrigierten Winkel mit Richtung.",
        "hinweis": "Welche Winkeländerung war ab der ersten Dunkelstellung nötig?",
        "loesung": "α = 11° − 3° = +8°. Vom Okular zur Quelle blickend musste der Analysator um 8° im Uhrzeigersinn weitergedreht werden."
      }
    ],
    "felder": [
      {
        "id": "winkel",
        "titel": "Korrigierter Winkel in ° (nur Zahl)",
        "soll": 8
      }
    ],
    "material": [
      "Ein Polarimeter zeigt in Dunkelstellung mit Puffer +3°, mit Probe +11°. Beide Ablesungen erfolgen vom Okular aus."
    ]
  },
  {
    "id": "A04-02",
    "titel": "Eine Messung für Q vorhersagen",
    "frage": "Sage zuerst den Drehsinn voraus. Miss dann selbst und notiere den Winkel mit Vorzeichen.",
    "teile": [
      {
        "frage": "Welches Vorzeichen erwartest du für Q? Begründe mit P und prüfe, ob die Rohrlänge das Vorzeichen beeinflusst.",
        "hinweis": "Wie hängen die Drehungen zweier reiner Enantiomere unter gleichen Bedingungen zusammen?",
        "loesung": "Unter gleichen Bedingungen drehen die Enantiomere gleich stark in entgegengesetzte Richtungen. P dreht positiv, Q daher negativ. Das längere Rohr vergrößert den Betrag. Aus D/L oder einer Fischer-Projektion allein folgt kein Drehsinn."
      },
      {
        "frage": "Wähle „Selbst messen“ und 15 cm. Suche mit Puffer das Minimum und übernimm die Nullstellung. Setze Q ein, prüfe die Konzentration und suche erneut das Minimum. Blicke vom Okular zur Quelle. Stimmen Drehrichtung und Vorhersage überein?",
        "hinweis": "Vergleiche mit beiden Nachbarstellungen. In welche Richtung hast du von der Nullstellung aus gedreht?",
        "loesung": "Bei 15 cm übernehme ich das Pufferminimum bei 0°. Mit Q und 4,0 g pro 100 mL ist das Feld bei −12° dunkel und beidseits heller. Vom Okular zur Quelle drehe ich gegen den Uhrzeigersinn. Das negative Vorzeichen stimmt mit der Vorhersage überein."
      },
      {
        "frage": "Rechne 3,0 g Q in 75 mL fertiger Lösung in g/mL und g pro 100 mL um. Berechne den Winkel und vergleiche ihn mit der Messung.",
        "hinweis": "Verwende das Endvolumen und rechne die Rohrlänge in dm um.",
        "loesung": "β = 3,0 g / 75 mL = 0,040 g/mL, also 4,0 g pro 100 mL. 15 cm = 1,5 dm. α = (−200 °·mL·g⁻¹·dm⁻¹) · 1,5 dm · 0,040 g/mL = −12°. Auch −8° · 15/10 = −12° bestätigt die Messung."
      }
    ],
    "felder": [
      {
        "id": "winkel",
        "titel": "Beobachteter Winkel in ° (vorzeichenrichtig, nur Zahl)",
        "soll": -12
      }
    ],
    "material": [
      "P und Q sind Enantiomere. Die reine Referenz P dreht bei 4,0 g pro 100 mL und 10 cm um +8°. Verwende für Q 4,0 g pro 100 mL und 15 cm, sonst dieselben Bedingungen."
    ],
    "stufe": {
      "ab": 2,
      "titel": "Nach der Messung · freiwillige Kontrollrechnung",
      "material": [
        "Nur für Q unter diesen Modellbedingungen gilt α = (−200 °·mL·g⁻¹·dm⁻¹) · ℓ · β. Setze ℓ in dm und β = m/V in g/mL ein."
      ]
    }
  },
  {
    "id": "A04-03",
    "titel": "Eine Messreihe auf Plausibilität prüfen",
    "frage": "Du prüfst eine Messreihe, indem du jeweils nur eine Größe veränderst.",
    "material": [
      "Die Klasse misst P. Die Nullmessung ist bereits abgezogen.",
      "Messung 1 · 2 g/100 mL · 10 cm · +4°",
      "Messung 2 · 4 g/100 mL · 10 cm · +8°",
      "Messung 3 · 4 g/100 mL · 20 cm · +8°"
    ],
    "teile": [
      {
        "frage": "Nutze je ein Messpaar, um die Wirkung von Konzentration und Rohrlänge getrennt zu prüfen.",
        "hinweis": "Vergleiche immer zwei Zeilen, in denen eine Größe gleich bleibt.",
        "loesung": "Von 1 zu 2 bleibt ℓ gleich. Die doppelte Konzentration liefert den doppelten Winkel, +8°. Von 2 zu 3 bleibt β gleich. Mit doppelter Rohrlänge wären +16° zu erwarten. Der eingetragene dritte Wert weicht um 8° ab."
      },
      {
        "frage": "Plane eine Kontrollmessung, die eine vertauschte Rohrlänge erkennen lässt. Stelle die beiden erwarteten Messungen im Polarimeter nach.",
        "hinweis": "Wie hältst du die Probe gleich und prüfst zugleich die tatsächliche Schichtlänge?",
        "loesung": "Dieselbe Lösung aus Messung 2 in zwei Rohre mit überprüfter innerer Messstrecke von 10 und 20 cm füllen. Für jedes Rohr mit Puffer nullen und dann unter denselben Bedingungen messen. +8° und +16° stützen die Längenabhängigkeit. Ein tatsächlich nur 10 cm langes drittes Rohr würde den protokollierten Wert erklären. Der einzelne Ausreißer beweist die Ursache noch nicht."
      }
    ]
  },
  {
    "id": "A04-04-referenz",
    "titel": "Die passende Referenz finden",
    "frage": "Du entscheidest mithilfe einer Referenz, welche Zuordnung die Messung erlaubt.",
    "teile": [
      {
        "frage": "Bestimme den korrigierten Winkel. Ordne die Probe anhand der Referenzen zu.",
        "hinweis": "Die beiden Referenzwerte sind schon korrigiert. Von welcher Stellung aus drehst du bei der Probe?",
        "loesung": "α = −4° − (+2°) = −6°. Beim Blick zur Quelle wurde der Analysator um 6° gegen den Uhrzeigersinn gedreht. Unter den beiden Möglichkeiten passt Q."
      },
      {
        "frage": "Beurteile die Aussage „Jetzt kennen wir auch die D/L-Zuordnung“. Nenne einen dafür geeigneten zusätzlichen Beleg.",
        "hinweis": "Welche Information fehlt auf den Etiketten P und Q?",
        "loesung": "Die Aussage ist unbegründet. Q ist unter diesen Bedingungen linksdrehend. Der Messwert verrät die räumliche Anordnung der Gruppen nicht. Eine gesicherte Fischer-Projektion von Q oder eine Referenz mit bekannter Konfiguration würde die Zuordnung erlauben."
      }
    ],
    "felder": [
      {
        "id": "probe",
        "titel": "Passende Referenz",
        "optionen": [
          [
            "P",
            "P"
          ],
          [
            "Q",
            "Q"
          ]
        ],
        "soll": "Q"
      }
    ],
    "material": [
      "Die reine Probe ist P oder Q. Alle Lösungen enthalten 6,0 g pro 100 mL. Rohrlänge 5,0 cm.",
      "Ablesungen am Minimum · Puffer +2°, Probe −4°.",
      "Korrigierte Referenzwerte · P +6°, Q −6°. Die Bedingungen sind identisch."
    ]
  },
  {
    "id": "A04-05",
    "titel": "Ein dunkles Gesichtsfeld deuten",
    "frage": "Du erklärst, wie verschiedene Proben dasselbe Nullsignal erzeugen.",
    "teile": [
      {
        "frage": "Erkläre die drei Nullbefunde auf Teilchenebene. Würde Dunkelheit bei einer beliebigen Analysatorstellung für diese Deutung ausreichen?",
        "hinweis": "Überlege, ob ein drehender Stoff fehlt oder ob sich zwei Beiträge aufheben.",
        "loesung": "Der achirale Puffer liefert den Referenzwert. Glycin besitzt zwei H-Atome am selben Kohlenstoffatom und ist achiral. Die Glycinlösung dreht unter diesen Bedingungen ebenfalls nicht. Im Racemat sind die Moleküle chiral. Gleich viele P- und Q-Moleküle liefern bei gleicher molarer Masse gleich große entgegengesetzte Beiträge, die sich aufheben. Dunkelheit allein genügt nicht. Auch eine drehende Probe zeigt ein Minimum, aber an einer anderen Stelle als der Puffer."
      },
      {
        "frage": "Beurteile, ob eine Verdopplung der Schichtlänge die drei Proben unterscheidet. Beschreibe einen eindeutigen Befund für das Racemat im gegebenen Trennversuch.",
        "hinweis": "Welche Folge hat die Verdopplung für jeden einzelnen Drehbeitrag?",
        "loesung": "Der Puffer und die Glycinlösung bleiben bei 0°. Im Racemat verdoppeln sich beide Beiträge und heben sich erneut auf. Die Rohrlänge trennt die Fälle also nicht. Nur das Racemat unter diesen drei Proben liefert beim Trennen zwei Signale an den Positionen von P und Q. Ohne die vorgegebene Auswahl müsste man zusätzlich das Mengenverhältnis prüfen."
      }
    ],
    "material": [
      "Drei korrekt genullte Proben zeigen bei der Nullmarke Dunkelheit. Zur Auswahl stehen Puffer, eine Glycinlösung und eine äquimolare Mischung von P und Q.",
      "Für eine Zusatzuntersuchung steht ein Trennverfahren zur Verfügung, das P und Q getrennt neben Vergleichsproben sichtbar macht."
    ]
  },
  {
    "id": "A04-06-kontrolle",
    "titel": "Ein fragwürdiges Nullsignal",
    "frage": "Du entwirfst eine Kontrolle, mit der sich zwei Erklärungen für ein Nullsignal unterscheiden lassen.",
    "teile": [
      {
        "frage": "Plane eine Messfolge, die beide Vermutungen prüft. Begründe die Rolle jeder Kontrolle.",
        "hinweis": "Was prüft der Puffer? Wozu brauchst du zusätzlich eine Probe mit bekannter Drehung?",
        "loesung": "Zuerst mit dem Puffer am Minimum nullen. Dann bei 10 cm die bekannte P-Lösung messen. Sie muss +8° ergeben und prüft, ob das Gerät eine Drehung anzeigt. Das Rohr jeweils spülen und mit der nächsten Lösung vorbenetzen. Unbekannte unter gleichen Bedingungen messen, zum Schluss P erneut prüfen. So fällt auch eine zwischenzeitliche Änderung auf."
      },
      {
        "frage": "Werte zwei Versuchsfolgen aus. In I ergeben beide P-Kontrollen +8°, in II beide 0°. Die unbekannte Probe liefert jeweils 0°. Entscheide, wann eine Zuordnung möglich ist.",
        "hinweis": "Prüfe zuerst, ob du der Messung vertrauen kannst. Nutze dann die eingeschränkte Stoffauswahl.",
        "loesung": "In I reagiert das Gerät richtig auf P. Bei den zwei vorgegebenen Möglichkeiten passt das Nullsignal zum Racemat, weil sich die Drehbeiträge aufheben. In II versagt die positive Kontrolle. Ein Geräte- oder Bedienfehler ist möglich. Prüfe Aufbau und Referenz und wiederhole die Messung. Die Probe bleibt bis dahin unbestimmt."
      }
    ],
    "felder": [
      {
        "id": "reihe",
        "titel": "Welche Folge erlaubt die Zuordnung?",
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
          ],
          [
            "keine",
            "keine"
          ]
        ],
        "soll": "I"
      }
    ],
    "material": [
      "Eine unbekannte Probe ist entweder reines P in Lösung (4 g/100 mL) oder ein Racemat aus P und Q derselben Gesamtkonzentration. Bei 10 cm wird 0° protokolliert.",
      "Zwei Vermutungen · Das Gemisch hebt die Drehung auf. Oder das Gerät zeigt bei jeder Probe 0° an.",
      "Eine sicher beschriftete P-Lösung gleicher Konzentration ergibt am intakten Gerät unter diesen Bedingungen +8°."
    ]
  }
];

const polarimetrie = [
  {id:'information',titel:'Information & Wiederholung',text:`
    <article class="sheet revision"><h2>Was verrät ein Lichtstrahl über eine Lösung?</h2>
    <p>In <a href="#A02">A02</a> hast du Moleküle mit ihrem Spiegelbild verglichen. Ein Polarimeter untersucht eine ganze Probe. Bei unpolarisiertem Licht wechselt die Richtung des elektrischen Feldes ungeordnet in der Ebene quer zum Lichtweg. Hinter dem Polarisator schwingt das Feld entlang einer festen Richtung. Eine optisch aktive Lösung kann diese Richtung um einen Winkel α drehen. Der Strahl läuft dabei geradeaus.</p>
    ${polarAufbau}<ol><li><strong>Nullmessung.</strong> Fülle das Rohr mit demselben Lösungsmittel oder Puffer wie bei der Probe. Drehe den zweiten Polarisationsfilter, den Analysator, bis das Gesichtsfeld am dunkelsten ist. Seine Durchlassrichtung steht jetzt senkrecht zur eintreffenden Schwingungsrichtung. Notiere die Skalenstellung.</li>
    <li><strong>Probe einsetzen.</strong> Nach dem Austausch kann wieder Licht durch den Analysator fallen. Drehe ihn bis zum benachbarten Helligkeitsminimum. Die Änderung der Analysatorstellung zwischen beiden Minima ist der beobachtete Drehwinkel.</li>
    <li><strong>Vorzeichen ablesen.</strong> Blicke vom Analysator durch die Probe zur Lichtquelle. Eine Drehung im Uhrzeigersinn zählt positiv (+), eine gegen den Uhrzeigersinn negativ (−). Von der anderen Seite betrachtet erscheint der Drehsinn umgekehrt.</li></ol></article>
    <article class="sheet revision"><h2>Vom Minimum zum Messwert</h2><p>Die Skala kann schon beim Puffer einen Wert ungleich null anzeigen. Dieser <strong>Blindwert</strong> gehört zur Messanordnung. Vergleiche deshalb zwei Stellungen desselben Analysators.</p>
    <p class="eq">α = Stellung mit Probe − Stellung mit Puffer</p>
    <p>Auch bei einer stark drehenden Probe kannst du das Gesichtsfeld durch Nachstellen verdunkeln. Entscheidend ist, <em>wo</em> das Minimum liegt. Nur wenn beide Minima im betrachteten Bereich zusammenfallen, misst du 0°.</p>
    <h3>Wovon hängt die Drehung ab?</h3><p>Ein längerer Lichtweg führt durch mehr Lösung. Eine höhere Konzentration bedeutet mehr gelöste Teilchen im gleichen Volumen. Bei einer reinen Modellsubstanz nimmt in beiden Fällen der Betrag der Drehung zu. Der Drehsinn bleibt gleich. Halte beim Vergleichen jeweils die andere Größe sowie Temperatur, Lichtfarbe, Lösungsmittel und pH konstant.</p></article>
    <article class="sheet"><h2>Warum ein Racemat den Winkel null ergibt</h2><details><summary>Die Spiegelbilder von Alanin vergleichen</summary><div class="stereo-paar">${['alanin','spiegel'].map(id=>{const b=stereoBild(id);return `<figure>${b.svg}<figcaption>${b.legende}</figcaption></figure>`;}).join('')}</div><p>Beide Strukturen zeigen Alanin in der ungeladenen Schreibweise aus A02. Jeder reinen Form entspricht unter gleichen Messbedingungen die entgegengesetzte Drehung ihrer Spiegelform. Aus den Keilen allein lässt sich der Drehsinn nicht ablesen.</p></details><p>Reine Enantiomere drehen bei gleicher Konzentration, Weglänge und gleichen Bedingungen in achiraler Umgebung gleich stark in entgegengesetzte Richtungen. In einem äquimolaren Gemisch sind wegen gleicher molarer Massen auch die Massenkonzentrationen gleich. Ihre Drehbeiträge addieren sich zu null. Ein Nullbefund allein lässt auch achirale Stoffe oder einen Effekt unterhalb der Messauflösung zu.</p><p>Die Zuordnung D oder L aus <a href="#A03">A03</a> beschreibt die Konfiguration. Das Vorzeichen ergibt sich aus einer Messung unter angegebenen Bedingungen. Bei Aminosäuren kann auch der pH-Wert über die Protonierungszustände die gemessene Drehung beeinflussen.</p></article>`},
  {id:'beispiele',titel:'Beispiele',text:`<article class="sample"><div class="over">Durchgearbeitetes Beispiel</div><h2>Was bedeutet ein Minimum bei −6°?</h2><p>Du blickst vom Okular zur Quelle. Mit Puffer ist das Feld bei +2° am dunkelsten. Mit der Probe liegt das benachbarte Minimum bei −6°.</p>
    <ol><li>Ausgangspunkt ist die Stellung mit Puffer. Von +2° bis 0° drehst du 2° zurück, danach noch 6° in derselben Richtung.</li><li>α = −6° − (+2°) = −8°. Der Analysator wurde gegen den Uhrzeigersinn gedreht.</li><li>Eine bekannte Q-Lösung liefert unter denselben Bedingungen −8°, P dagegen +8°. Wenn nur diese beiden Lösungen infrage kommen, passt die Probe zu Q. Der Messwert allein liefert keine D/L-Zuordnung.</li></ol></article>
    <article class="sample"><div class="over">Angeleitetes Beispiel</div><h2>Was ändert das längere Rohr?</h2><p>Q liefert im Modell bei 4 g/100 mL und 10 cm den Winkel −8°. Du wechselst auf 20 cm. Sage voraus, auf welcher Seite der Nullstellung du suchen musst. Prüfe dann, was passiert, wenn du zusätzlich die Konzentration halbierst.</p>
    <details><summary>Hinweis</summary><p>Halte zuerst die Konzentration fest. Ändere danach nur die Konzentration. Welche Änderung betrifft das Vorzeichen?</p></details>
    <details class="loesungsweg"><summary>Musterlösung</summary><p>Die doppelte Länge verdoppelt den Betrag auf 16°. Q dreht weiter gegen den Uhrzeigersinn, also misst du −16°. Bei 2 g/100 mL halbiert sich der Betrag auf 8°. Der Winkel ist wieder −8°. Derselbe Winkel kann somit zu unterschiedlichen Messbedingungen gehören.</p></details><p><a href="#A04/modell">Vorhersage am Polarimeter prüfen →</a></p></article>`},
  {id:'modell',titel:'Polarimeter',text:`<article class="sheet"><h2>Das optische Polarimeter</h2><p><b>Erkunden</b> · Beginne mit P. Verdopple nur die Rohrlänge und setze sie wieder zurück. Verdopple dann nur die Konzentration. Vergleiche anschließend mit Q und dem Gemisch aus gleichen Anteilen.</p>
    <p><b>Selbst messen</b> · Suche beim Puffer die dunkelste Stellung. Übernimm sie und wähle erst jetzt die Probe. Prüfe mit den Feintasten beide Nachbarstellungen. Ist es auf beiden Seiten heller? Notiere Winkel und Richtung, bevor du im Modus „Erkunden“ vergleichst.</p>
    <polarimeter-labor></polarimeter-labor><a href="#A04/ueben/A04-02">Zurück zur Messung für Q →</a></article>
    <article class="sheet"><h2>Messbedingungen und Grenzen</h2><p>${polarBedingungen}</p><p>Das Modell zeigt ideale Filter und klare Lösungen. Bei einem Gemisch wird die Gesamtmasse auf P und Q verteilt. Im Bereich von −45° bis +45° gibt es für die einstellbaren Proben genau ein Minimum. In Wirklichkeit begrenzen Resthelligkeit und Ablesegenauigkeit die Messung. Sehr kleine Drehungen können unbemerkt bleiben.</p></article>`},
  ...[['ueben','Üben',polarAufgaben.slice(0,4)],['vertiefung','Vertiefung',polarAufgaben.slice(4)]].map(([id,titel,aufgaben])=>({id,titel,aufgaben,text:`<fruehere-antworten gruppe="A04/${id}"></fruehere-antworten><article class="sheet"><h2>Messbedingungen für die Aufgaben</h2><p>${polarBedingungen}</p><p><a href="#A04/modell">Zum Polarimeter für die Kontrollmessung →</a></p>${id==='ueben'?'<p>Für den Abschluss A01–A04 zählt bei Q der geprüfte Messwert. Die Kontrollrechnung ist freiwillig.</p>':''}</article>`}))
];
