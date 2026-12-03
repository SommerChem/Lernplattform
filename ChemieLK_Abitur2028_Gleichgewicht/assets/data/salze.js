addChapter({
  "practiceCount": 7,
  "id": "loeslichkeit",
  "short": "Löslichkeitsgleichgewichte",
  "title": "Löslichkeitsgleichgewichte",
  "topic": "Sättigung, Ionenprodukt und Fällung",
  "intro": "Wann bleibt eine Mischung klar, und unter welchen Bedingungen kann ein Niederschlag entstehen?",
  "lab": "salt",
  "symbol": "Kʟ",
  "reading": "<section class=\"reading\"><h3>Zwischen Kristall und Lösung</h3><p>An der Kristalloberfläche können Wassermoleküle Ionen aus dem Gitter lösen und Hydrathüllen bilden. Die Sauerstoffseite der Wasserdipole richtet sich bevorzugt zu Kationen, die Wasserstoffseite zu Anionen. Gelöste Ionen können sich wieder anlagern. Im dynamischen Gleichgewicht stimmen die mittleren Raten beider Vorgänge überein.</p><p>Eine gesättigte Lösung hat bei gegebener Temperatur die Sättigungskonzentration erreicht. Eine gesättigte, filtrierte Lösung kann klar sein. Bodenkörper und Lösung bilden nur dann ein heterogenes Gleichgewicht mit fortlaufendem Austausch, wenn beide Phasen vorliegen. Bei endothermem Lösen begünstigt Erwärmen das Lösen, bei exothermem die Kristallbildung.</p></section><section class=\"example\"><span class=\"kicker\">Musterbeispiel</span><h3>1 : 1 · Silberchlorid</h3><p class=\"equation\">AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq)</p><p>Modellwerte bei 25 °C. In reinem Wasser enthält eine gesättigte Lösung je 1,3 · 10⁻⁵ mol/L Ag⁺ und Cl⁻. K<sub>L</sub> = c(Ag⁺) · c(Cl⁻) = (1,3 · 10⁻⁵)² = 1,69 · 10⁻¹⁰ mol²/L², auf zwei signifikante Stellen gerundet 1,7 · 10⁻¹⁰ mol²/L². Umgekehrt ergibt die Wurzel aus K<sub>L</sub> hier die Konzentration jeder Ionensorte.</p></section><section class=\"example\"><span class=\"kicker\">Musterbeispiel</span><h3>1 : 2 · Calciumfluorid</h3><p class=\"equation\">CaF₂(s) ⇌ Ca²⁺(aq) + 2 F⁻(aq)</p><p>In anfangs reinem Wasser liefert jede gelöste Formeleinheit ein Ca²⁺ und zwei F⁻. Daher gilt c(F⁻) = 2 · c(Ca²⁺). Für K<sub>L</sub> = 3,2 · 10⁻¹¹ mol³/L³ (Modell, 25 °C) folgt:</p><p class=\"equation\">K<sub>L</sub> = c(Ca²⁺) · c(F⁻)² = 4 · c(Ca²⁺)³</p><p>c(Ca²⁺) = ∛(3,2 · 10⁻¹¹ / 4) = 2,0 · 10⁻⁴ mol/L. c(F⁻) = 4,0 · 10⁻⁴ mol/L. Die Sättigungskonzentration des gelösten Salzes beträgt 2,0 · 10⁻⁴ mol/L, da pro Formeleinheit ein Ca²⁺ entsteht. Mit M(CaF₂) = 78,1 g/mol ergibt die Umrechnung 2,0 · 10⁻⁴ mol/L · 78,1 g/mol · 1000 mg/g ≈ 16 mg/L.</p></section><section class=\"example\"><span class=\"kicker\">Musterbeispiel</span><h3>Erst mischen, dann über Fällung entscheiden</h3><p>Je 20,0 mL einer AgNO₃- und einer NaCl-Lösung mit je 4,0 · 10⁻⁵ mol/L werden bei 25 °C gemischt. Die Volumina seien additiv. Vor einer Fällung verteilen sich beide Ionensorten auf 40,0 mL.</p><ol><li>Für jedes Ion: c nach Mischen = c vor Mischen · V<sub>Teil</sub>/V<sub>gesamt</sub> = 2,0 · 10⁻⁵ mol/L.</li><li>Das aktuelle Ionenprodukt erhält man mit denselben Potenzen wie im K<sub>L</sub>-Ausdruck: hier (2,0 · 10⁻⁵)² = 4,0 · 10⁻¹⁰ mol²/L².</li><li>Dieser Wert übersteigt K<sub>L</sub> = 1,69 · 10⁻¹⁰ mol²/L². Die Lösung ist übersättigt. AgCl kann ausfallen, bis bei verbleibender Festphase das Ionenprodukt wieder K<sub>L</sub> beträgt.</li></ol></section><section class=\"reading\"><h3>Die drei Fälle</h3><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Aktuelles Ionenprodukt</th><th scope=\"col\">Deutung</th></tr></thead><tbody><tr><th scope=\"row\">kleiner als Kʟ</th><td>Ungesättigt. Vorhandener Feststoff kann sich weiter lösen.</td></tr><tr><th scope=\"row\">gleich Kʟ</th><td>Gesättigt. Bei vorhandener Festphase kein Nettoumsatz.</td></tr><tr><th scope=\"row\">größer als Kʟ</th><td>Übersättigt. Eine Fällung ist thermodynamisch begünstigt. Die Keimbildung kann verzögert sein.</td></tr></tbody></table></div></section><aside class=\"note\"><strong>Merke</strong><p>Bei gleichionigem Zusatz gilt das Verhältnis aus der Lösungsgleichung für die durch Lösen oder Fällen verursachten Änderungen. Die gesamten Ionenkonzentrationen enthalten zusätzlich die schon vorhandenen Ionen.</p></aside>",
  "tasks": [
    {
      "id": "salz-terme",
      "afb": 1,
      "title": "Vom Salz zum Ausdruck",
      "prompt": "Vervollständige für PbI₂(s) ⇌ Pb²⁺(aq) + 2 I⁻(aq) den Ansatz für KL.",
      "fields": [
        {
          "label": "Faktor für das Kation",
          "options": [
            "c(Pb²⁺)",
            "c(Pb²⁺)²",
            "2 c(Pb²⁺)"
          ],
          "answer": 0,
          "tip": "Die Ionenladung liefert keinen Exponenten.",
          "type": "select"
        },
        {
          "label": "Faktor für das Anion",
          "options": [
            "2 c(I⁻)",
            "c(I⁻)²",
            "c(I⁻)"
          ],
          "answer": 1,
          "tip": "Die Zahl vor I⁻ bestimmt den Exponenten.",
          "type": "select"
        }
      ],
      "hints": [
        "Trenne Koeffizient und Ladung.",
        "Die reine feste Phase entfällt."
      ],
      "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg anzeigen</summary><div><p>Die reine feste Phase entfällt.</p><p>KL = c(Pb²⁺) · c(I⁻)². Die Einheit des Konzentrationsprodukts ist mol³/L³.</p></div></details>"
    },
    {
      "id": "salz-saett",
      "afb": 1,
      "title": "Eine klare Probe",
      "prompt": "Gesättigte Lösung wird bei konstanter Temperatur vom verbleibenden Bodenkörper abfiltriert. Ordne den Zustand unmittelbar nach der Filtration zu.",
      "fields": [
        {
          "label": "Filtrat",
          "options": [
            "ungesättigt",
            "gesättigt",
            "übersättigt"
          ],
          "answer": 1,
          "tip": "Filtration entfernt feste Teilchen.",
          "type": "select"
        },
        {
          "label": "Ionenprodukt im Filtrat",
          "options": [
            "kleiner als KL",
            "gleich KL",
            "größer als KL"
          ],
          "answer": 1,
          "tip": "Bei konstanter Temperatur bleibt die zuvor gelöste Ionenmenge pro Volumen gleich.",
          "type": "select"
        }
      ],
      "hints": [
        "Was bleibt im Filter hängen?",
        "Prüfe, ob sich c der gelösten Ionen ändert."
      ],
      "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg anzeigen</summary><div><p>Prüfe, ob sich c der gelösten Ionen ändert.</p><p>Das Filtrat bleibt gesättigt und sein Ionenprodukt entspricht KL. Sichtbarer Feststoff ist kein notwendiges Merkmal einer gesättigten Lösung.</p></div></details>"
    },
    {
      "id": "salz-elf",
      "afb": 1,
      "title": "Eine Wurzel mit Zehnerpotenz",
      "prompt": "Ein 1 : 1-Salz MX besitzt bei 25 °C im Modell KL = 6,25 · 10⁻¹⁰ mol²/L². Bestimme die Sättigungskonzentration von M⁺ in zunächst reinem Wasser.",
      "fields": [
        {
          "label": "c(M⁺)",
          "value": 2.5e-05,
          "unit": "mol/L",
          "tip": "Beim Wurzelziehen halbiert sich der Exponent von 10⁻¹⁰.",
          "tolerance": 0.015,
          "type": "number"
        }
      ],
      "hints": [
        "Beide Ionensorten entstehen in gleicher Menge.",
        "KL ist hier das Quadrat einer Ionenkonzentration."
      ],
      "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg anzeigen</summary><div><p>KL ist hier das Quadrat einer Ionenkonzentration.</p><p>c(M⁺) = √KL = 2,50 · 10⁻⁵ mol/L. Rückprobe: (2,50 · 10⁻⁵)² = 6,25 · 10⁻¹⁰.</p></div></details>"
    },
    {
      "id": "salz-kalk",
      "afb": 2,
      "title": "Vom Hydroxid zum Löslichkeitsprodukt",
      "prompt": "Eine gesättigte Ca(OH)₂-Lösung in zuvor reinem, CO₂-freiem Wasser enthält 0,024 mol/L OH⁻. Berechne c(Ca²⁺) und KL. Modellwerte bei 25 °C, weitere Reaktionen vernachlässigt.",
      "fields": [
        {
          "label": "c(Ca²⁺)",
          "value": 0.012,
          "unit": "mol/L",
          "tip": "Je Calcium-Ion entstehen zwei Hydroxid-Ionen.",
          "tolerance": 0.015,
          "type": "number"
        },
        {
          "label": "KL",
          "value": 6.912e-06,
          "unit": "mol³/L³",
          "tip": "Setze die gemessene Hydroxidkonzentration im Quadrat ein.",
          "tolerance": 0.015,
          "type": "number"
        }
      ],
      "hints": [
        "Schreibe die Lösungsgleichung.",
        "Die Kationenkonzentration entspricht der Hälfte der Anionenkonzentration."
      ],
      "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg anzeigen</summary><div><p>Die Kationenkonzentration entspricht der Hälfte der Anionenkonzentration.</p><p>Ca(OH)₂(s) ⇌ Ca²⁺(aq) + 2 OH⁻(aq). c(Ca²⁺) = 0,024/2 = 0,012 mol/L. KL = 0,012 · 0,024² (mol/L)³ = 6,912 · 10⁻⁶ mol³/L³, entsprechend der Messgenauigkeit gerundet 6,9 · 10⁻⁶ mol³/L³.</p></div></details>"
    },
    {
      "id": "salz-blei",
      "afb": 2,
      "title": "Sättigung bei einem 1 : 2-Salz",
      "prompt": "Für PbI₂ beträgt KL im Modell 1,35 · 10⁻⁸ mol³/L³ bei 25 °C. Berechne beide Ionenkonzentrationen in anfangs reinem Wasser.",
      "fields": [
        {
          "label": "c(Pb²⁺)",
          "value": 0.0015,
          "unit": "mol/L",
          "tip": "Im reinen Wasser gilt KL = 4 · c(Pb²⁺)³.",
          "tolerance": 0.015,
          "type": "number"
        },
        {
          "label": "c(I⁻)",
          "value": 0.003,
          "unit": "mol/L",
          "tip": "Iodid entsteht mit dem doppelten Stoffmengenanteil.",
          "tolerance": 0.015,
          "type": "number"
        }
      ],
      "hints": [
        "Welche beiden Konzentrationen gehören in KL?",
        "Ersetze c(I⁻) durch 2 · c(Pb²⁺)."
      ],
      "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg anzeigen</summary><div><p>Ersetze c(I⁻) durch 2 · c(Pb²⁺).</p><p>c(Pb²⁺) = ∛(1,35 · 10⁻⁸/4) = 1,50 · 10⁻³ mol/L. c(I⁻) = 3,00 · 10⁻³ mol/L.</p></div></details>"
    },
    {
      "id": "salz-mischen",
      "afb": 2,
      "title": "Fällt Silberchlorid aus?",
      "prompt": "Mische 10,0 mL AgNO₃-Lösung (1,0 · 10⁻⁴ mol/L) und 40,0 mL NaCl-Lösung (2,0 · 10⁻⁵ mol/L). Volumina additiv. KL(AgCl) = 1,7 · 10⁻¹⁰ mol²/L² (Modell, 25 °C). Berechne das Ionenprodukt vor einer möglichen Fällung und entscheide.",
      "fields": [
        {
          "label": "Aktuelles Ionenprodukt",
          "value": 3.2e-10,
          "unit": "mol²/L²",
          "tip": "Verwende für beide Stoffmengen dasselbe Gesamtvolumen von 50,0 mL.",
          "tolerance": 0.015,
          "type": "number"
        },
        {
          "label": "Prognose",
          "options": [
            "ungesättigt",
            "gerade gesättigt",
            "Fällung begünstigt"
          ],
          "answer": 2,
          "tip": "Vergleiche das Ionenprodukt nach dem Mischen mit KL.",
          "type": "select"
        }
      ],
      "hints": [
        "Die ursprünglichen Lösungen haben verschiedene Volumina.",
        "Für Ag⁺ gilt der Verdünnungsfaktor 10/50, für Cl⁻ der Faktor 40/50."
      ],
      "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg anzeigen</summary><div><p>Für Ag⁺ gilt der Verdünnungsfaktor 10/50, für Cl⁻ der Faktor 40/50.</p><p>c(Ag⁺) = 2,0 · 10⁻⁵, c(Cl⁻) = 1,6 · 10⁻⁵ mol/L. Produkt = 3,2 · 10⁻¹⁰ mol²/L² > KL. AgCl kann ausfallen.</p></div></details>"
    },
    {
      "id": "u4-salze",
      "title": "Vorhersagen, ob ein Niederschlag entsteht",
      "afb": 2,
      "fields": [],
      "prompt": "<p>Je 50,0 mL AgNO₃ und NaCl mit jeweils 2,00 · 10⁻⁴ mol/L werden gemischt. Für diese Modellrechnung bei 25 °C gilt K_L(AgCl) = 1,80 · 10⁻¹⁰ (mol/L)². Die Volumina seien additiv, weitere Ionenreaktionen werden vernachlässigt.</p><section class=\"teilaufgabe\"><h3>a) Einstieg</h3><p>Berechne beide Ionenkonzentrationen unmittelbar nach dem Mischen vor der Fällung.</p><details class=\"loesungsweg\"><summary>Lösungsweg zu a</summary><div><p>Bei additiven Volumina verdoppelt sich für jede Lösung das verfügbare Volumen. c(Ag⁺) = c(Cl⁻) = 1,00 · 10⁻⁴ mol/L.</p></div></details></section><section class=\"teilaufgabe\"><h3>b) Anwendung</h3><p>Prüfe die Fällung und berechne die verbleibende Silberkonzentration im Gleichgewicht.</p><details class=\"loesungsweg\"><summary>Lösungsweg zu b</summary><div><p>Das anfängliche Ionenprodukt ist 1,00 · 10⁻⁸ (mol/L)² und übersteigt K_L. Es fällt AgCl aus. Gleiche Ausgangsmengen und eine 1:1-Fällung bedeuten auch im Gleichgewicht gleiche Konzentrationen. Beide sind √K_L = 1,34 · 10⁻⁵ mol/L.</p></div></details></section><section class=\"teilaufgabe\"><h3>c) Transfer</h3><p>Berechne den ausgefällten Anteil und erkläre die Wirkung weiterer Chloridzugabe bei vernachlässigbarer Volumenänderung.</p><details class=\"loesungsweg\"><summary>Lösungsweg zu c</summary><div><p>(1,00 · 10⁻⁴ − 1,34 · 10⁻⁵)/(1,00 · 10⁻⁴) = 0,866. Rund 86,6 % des Silbers fallen aus. Weiteres Chlorid erhöht das Ionenprodukt erneut. Durch weitere Fällung sinkt die freie Silberkonzentration.</p></div></details></section>",
      "worked": "",
      "hints": [
        "Welches Volumen steht den Ionen aus jeder der beiden Lösungen nach dem Mischen zur Verfügung?",
        "Welche Konzentrationsbeziehung bleibt erhalten, wenn gleich große Anfangsmengen beider Ionen im Verhältnis 1 : 1 ausfallen?"
      ]
    },
    {
      "id": "salz-zusatz",
      "afb": 2,
      "title": "Ein gemeinsames Ion",
      "prompt": "Über festem AgCl in einer chloridhaltigen Lösung beträgt die gesamte Gleichgewichtskonzentration c(Cl⁻) = 0,020 mol/L. KL = 1,8 · 10⁻¹⁰ mol²/L² (Modell, 25 °C). Berechne c(Ag⁺).",
      "fields": [
        {
          "label": "c(Ag⁺)",
          "value": 9e-09,
          "unit": "mol/L",
          "tip": "Die gesamte Gleichgewichtskonzentration von Cl⁻ ist bereits bekannt.",
          "tolerance": 0.015,
          "type": "number"
        }
      ],
      "hints": [
        "Gilt c(Ag⁺) = c(Cl⁻) bei Chloridüberschuss?",
        "Forme KL = c(Ag⁺) · c(Cl⁻) um."
      ],
      "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg anzeigen</summary><div><p>Forme KL = c(Ag⁺) · c(Cl⁻) um.</p><p>c(Ag⁺) = 1,8 · 10⁻¹⁰/0,020 = 9,0 · 10⁻⁹ mol/L. Bereits vorhandenes Chlorid verhindert die Gleichsetzung der Gesamtkonzentrationen.</p></div></details>"
    },
    {
      "id": "salz-vergleich",
      "afb": 3,
      "title": "Welche Substanz ist besser löslich?",
      "prompt": "Ein Labor vergleicht MX mit KL = 1,0 · 10⁻⁸ mol²/L² und MY₂ mit KL = 4,0 · 10⁻¹² mol³/L³. Beurteile anhand einer Rechnung, welches Salz bei 25 °C in reinem Wasser die größere molare Sättigungskonzentration besitzt (Modelldaten).",
      "fields": [],
      "hints": [
        "Die Einheiten der beiden Konstanten unterscheiden sich.",
        "Für MX ziehst du die Quadratwurzel, für MY₂ eine Kubikwurzel."
      ],
      "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg anzeigen</summary><div><p>MX: √(1,0 · 10⁻⁸) = 1,0 · 10⁻⁴ mol/L. MY₂: ∛(4,0 · 10⁻¹²/4) = 1,0 · 10⁻⁴ mol/L. Beide sind molar gleich löslich. Aus den bloßen KL-Zahlen ließe sich das bei unterschiedlicher Stöchiometrie nicht ablesen.</p></div></details>"
    },
    {
      "id": "salz-waerme",
      "afb": 3,
      "title": "Zwei Salze, zwei Temperaturtrends",
      "prompt": "In jeweils 1 L Wasser mit Bodenkörper werden Sättigungskonzentrationen bestimmt.<div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Modellsalz</th><th scope=\"col\">20 °C</th><th scope=\"col\">40 °C</th></tr></thead><tbody><tr><th scope=\"row\">A (1 : 1)</th><td>1,0 mmol/L</td><td>1,6 mmol/L</td></tr><tr><th scope=\"row\">B (1 : 1)</th><td>2,0 mmol/L</td><td>1,5 mmol/L</td></tr></tbody></table></div>Leite den thermischen Charakter beider Lösungsvorgänge ab und beurteile die Aussage „Erwärmen löst immer mehr Salz“.",
      "fields": [],
      "hints": [
        "Vergleiche jede Zeile für sich.",
        "Erwärmen begünstigt die endotherme Richtung."
      ],
      "worked": "<details class=\"loesungsweg\"><summary>Lösungsweg anzeigen</summary><div><p>Bei A nimmt die gelöste Menge zu. Lösen wird durch Wärmezufuhr begünstigt und ist im betrachteten Bereich endotherm. Bei B sinkt die Sättigungskonzentration. Hier ist Lösen exotherm. B liefert ein Gegenbeispiel zur allgemeinen Aussage.</p></div></details>"
    }
  ]
});
