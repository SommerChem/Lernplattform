'use strict';

const naturstoffModul = {
  schluessel: 'aminosaeuren',
  nummer: '03',
  titel: 'Aminosäuren, Peptide und Proteine',
  einfuehrung: 'Vom Aufbau einzelner Aminosäuren über die Peptidbindung bis zur räumlichen Struktur von Proteinen.',
  gruppen: [
    {
      titel: 'Aufbau und Stereochemie',
      kapitel: [
        { id: 'A01', titel: 'Aufbau, Nomenklatur und Einteilung', thema: 'Lies α-Aminosäuren in der Strukturformel, leite ihre Namen ab und ordne ihre Seitenketten ein.', inhalte: aufbauAminosaeuren },
        { id: 'A02', titel: 'Chiralität und Stereoisomerie', thema: 'Glycin und Alanin vergleichen und Spiegelbilder räumlich zuordnen.', inhalte: chiralitaet },
        { id: 'A03', titel: 'Fischer-Projektion und Konfiguration', thema: 'Räumliche Darstellungen in Fischer-Projektionen überführen und D/L zuordnen.', inhalte: fischerProjektion },
        { id: 'A04', titel: 'Optische Aktivität und Polarimetrie', thema: 'Miss den Drehwinkel und prüfe mit einer Referenz, was du über die Probe aussagen kannst.', inhalte: polarimetrie }
      ]
    },
    {
      titel: 'Protolysen und Ladungszustände',
      kapitel: [
        { id: 'A05', titel: 'Zwitterionen und Stoffeigenschaften', thema: 'Ladungsverteilung, Protonierungszustand und Stoffeigenschaften erklären.', inhalte: zwitterionen },
        { id: 'A06', titel: 'Isoelektrischer Punkt und Elektrophorese', thema: 'Von der Ladungsfolge zum pI und zum Zielpol. Danach kannst du direkt zu A08 gehen.', inhalte: elektrophorese },
        { id: 'A07', titel: 'Titration und Puffereigenschaften', thema: 'Wahlweg nach S12 und S17 · Ordne die drei Glycinformen der Kurve zu und erkläre die Pufferwirkung.', inhalte: glycinTitration }
      ]
    },
    {
      titel: 'Peptide und Proteine',
      kapitel: [
        { id: 'A08', titel: 'Peptidbindung, Kondensation und Hydrolyse', thema: 'Die Bildung und Spaltung einer Peptidbindung anhand von Strukturformeln erklären.', inhalte: peptidKapitel.A08 },
        { id: 'A09', titel: 'Peptide und ihre Eigenschaften', thema: 'Peptidsequenzen lesen und schreiben sowie Endgruppen und Seitenketten zuordnen.', inhalte: peptidKapitel.A09 },
        { id: 'A10', titel: 'Räumliche Struktur von Proteinen', thema: 'Vier Strukturebenen erkennen und stabilisierende Wechselwirkungen zuordnen.', inhalte: proteinKapitel },
        { id: 'A11', titel: 'Struktur, Funktion und Denaturierung', thema: 'Versuchsdaten mit Änderungen der räumlichen Proteinstruktur in Verbindung bringen.', inhalte: denaturierung }
      ]
    },
    {
      titel: 'Komplexchemie und Nachweise',
      kapitel: [
        { id: 'A12', titel: 'Koordinative Bindung und Komplexbildung', thema: 'Den Farbwechsel beim Biuret-Test erklären und ein freies Elektronenpaar dem Donoratom zuordnen.', inhalte: nachweise.A12 },
        { id: 'A13', titel: 'Nachweis von Aminosäuren und Proteinen', thema: 'Ninhydrin- und Biuret-Nachweis auswerten und mit Kontrollproben absichern.', inhalte: nachweise.A13 }
      ]
    },
    {
      titel: 'Abiturvorbereitung',
      kapitel: [
        { id: 'A14', titel: 'Eigenes Abiturtraining', thema: 'Sechs Themenaufgaben und vier Prüfungsaufgaben mit Selbstbewertung. Unter „Weitere Aufgaben“ und „Kurzaufgaben“ findest du die bisherigen Fälle und deine Entwürfe.', inhalte: abiturTraining.ansichten, training: abiturTraining },
        { id: 'A15', titel: 'Original-Abituraufgaben', thema: 'Aufgabenregister zu den Jahrgängen 2019–2024 mit Fundstellen und Hinweisen auf itslearning.',
          inhalte: typeof originalRegister !== 'undefined' ? originalRegister : [{
            id: 'register', titel: 'Aufgabenregister',
            text: '<section class="sheet"><h2>Register derzeit nicht verfügbar</h2><p>Lade die Seite erneut. Im Chemie-LK-Kurs auf itslearning kannst du nach Jahr, Termin und Aufgabe suchen.</p></section>'
          }] }
      ]
    }
  ],
  lernzettel: {
    id: 'lernzettel',
    titel: 'Lernzettel',
    thema: 'Aminosäuren, Peptide und Proteine · A01–A13 zum Nachschlagen und Ausdrucken.',
    inhalte: typeof lernzettel03 !== 'undefined' ? lernzettel03 : undefined
  },
  beispiel: {
    id: 'beispiel',
    titel: 'Technisches Beispiel',
    thema: 'Erprobe die Aufgabenfelder an Glycin oder drehe ein Molekül und ein Protein im Modell.',
    inhalte: [
      {
        id: 'wiederholen',
        titel: 'Wiederholen',
        text: `
          <article class="sheet">
            <h2>Glycin in der Strukturformel</h2>
            <p>In der ungeladenen Schreibweise lässt sich Glycin so darstellen.</p>
            <p class="eq">H<sub>2</sub>N–CH<sub>2</sub>–COOH</p>
          </article>
          <article class="sample">
            <div class="over">Durchgearbeitetes Beispiel</div>
            <h2>Die Aminogruppe erkennen</h2>
            <p>Suche das Stickstoffatom. Es gehört in dieser Schreibweise zur Aminogruppe –NH<sub>2</sub>.</p>
          </article>`
      },
      {
        id: 'ueben',
        titel: 'Üben',
        aufgaben: [
          {
            id: 'demo-glycin',
            titel: 'Glycin lesen',
            frage: 'Wie viele Kohlenstoffatome enthält Glycin und wie heißt die Gruppe –COOH?',
            felder: [
              { id: 'c-atome', titel: 'Anzahl der Kohlenstoffatome', soll: 2 },
              {
                id: 'gruppe',
                titel: 'Name der Gruppe –COOH',
                optionen: [
                  ['amino', 'Aminogruppe'],
                  ['carboxy', 'Carboxygruppe'],
                  ['hydroxy', 'Hydroxygruppe']
                ],
                soll: 'carboxy'
              }
            ],
            hinweise: [
              'Markiere jedes C in der Formel H₂N–CH₂–COOH.',
              'In –COOH trägt dasselbe C-Atom sowohl ein doppelt gebundenes O-Atom als auch eine OH-Gruppe.'
            ],
            loesung: 'Glycin enthält zwei Kohlenstoffatome. Ein C steckt in –CH₂–, das andere gehört zur Carboxygruppe –COOH.'
          }
        ]
      },
      {
        id: 'modelle',
        titel: 'Modellprototyp',
        modelle: [
          {
            id: 'l-alanin',
            titel: 'L-Alanin',
            frage: 'Wie sind die vier verschiedenen Gruppen um das α-C-Atom angeordnet?',
            alt: 'Fischer-Projektion von L-Alanin. Am zentralen C stehen COOH oben, CH₃ unten, H₂N links und H rechts.',
            legende: 'Die ungeladene Form hat eine Aminogruppe (–NH₂) und eine Carboxygruppe (–COOH). In der Fischer-Projektion zeigen die waagerechten Bindungen nach vorn und die senkrechten nach hinten.',
            quelle: 'wwPDB · ALA, idealisierte Koordinaten',
            link: 'https://www.rcsb.org/ligand/ALA'
          },
          {
            id: 'ubiquitin',
            titel: 'Ubiquitin',
            frage: 'Wo verläuft die α-Helix zwischen Isoleucin 23 und Glutaminsäure 34 in der gefalteten Kette?',
            alt: 'Spur der α-C-Atome von Ubiquitin mit markiertem N- und C-Ende. Der dicke Abschnitt mit Punkten verbindet Ile 23 und Glu 34 in mehreren Windungen.',
            legende: 'Die Linie verbindet die α-C-Atome aller 76 Aminosäurereste der Kette A. Die dicke, gepunktete Spur markiert die α-Helix von Ile 23 bis Glu 34. N und C bezeichnen die beiden Kettenenden. Seitenketten sind ausgeblendet.',
            quelle: 'RCSB PDB · 1UBQ, Röntgenstruktur',
            link: 'https://www.rcsb.org/structure/1UBQ'
          }
        ]
      }
    ]
  }
};

// Die früheren Datensätze bleiben unter ihren bisherigen Schlüsseln.
// Nur Lesezugriff im freigegebenen Kapitel. Kein Eintrag im Aufgabenzähler.
(() => {
  const alt = {
  "A12-06": {
    "id": "A12-06",
    "titel": "Wie viele Zentren sind besetzt?",
    "frage": "Vergleiche zwei konkurrierende Bindungsmodelle.",
    "material": [
      "Eigene Modelldaten · Von 0,90 mmol eingesetztem Cu(II) liegen 0,24 mmol außerhalb der Peptidkomplexe. Insgesamt sind 0,40 mmol Peptidketten vorhanden. Modell I erlaubt höchstens ein Cu-Zentrum je Kette, Modell II höchstens zwei. Jedes gebundene Zentrum gehört genau einer Kette. Keine Verluste."
    ],
    "felder": [
      {
        "id": "wert",
        "titel": "a) Gebundenes Cu(II) in mmol mit zwei Nachkommastellen",
        "soll": 0.66
      }
    ],
    "teile": [
      {
        "frage": "Berechne die gebundene Stoffmenge und die mittlere Zahl gebundener Zentren je Kette.",
        "hinweis": "Bilde die Differenz, dann den Quotienten mit der gesamten Kettenstoffmenge.",
        "loesung": "n(gebunden) = 0,90 mmol − 0,24 mmol = 0,66 mmol. Im Mittel ergeben sich 0,66 mmol / 0,40 mmol = 1,65 Zentren pro Kette. Der Mittelwert ist dimensionslos."
      },
      {
        "frage": "Beurteile beide Modelle und gib eine mögliche Verteilung ausschließlich einfach und doppelt besetzter Ketten an.",
        "hinweis": "Belege zuerst jede Kette einfach.",
        "loesung": "I fasst höchstens 0,40 mmol und scheidet aus. II fasst bis 0,80 mmol. Nach einfacher Besetzung bleiben 0,26 mmol Cu(II). Also können 0,26 mmol Ketten doppelt und 0,14 mmol einfach besetzt sein. Probe ergibt 2 · 0,26 + 0,14 = 0,66 in mmol."
      },
      {
        "frage": "Prüfe die Eindeutigkeit mit einem Gegenbeispiel, das auch unbesetzte Ketten enthält.",
        "hinweis": "Halte sowohl die Zahl der Ketten als auch die Zahl der Zentren fest.",
        "loesung": "Auch 0,30 mmol doppelt, 0,06 mmol einfach und 0,04 mmol gar nicht besetzte Ketten ergeben 0,40 mmol Ketten und 0,66 mmol gebundenes Cu(II). Die Bilanz bestimmt weder die Verteilung noch die Donoratome oder eine allgemeine Biuret-Formel."
      }
    ],
    "gruppe": "A12/vertiefung"
  },
  "A08-07": {
    "id": "A08-07",
    "titel": "Was verrät der Bindungsabstand?",
    "frage": "Prüfe eine Deutung von Strukturdaten.",
    "material": [
      "Gerundete Vergleichswerte nach Klett, S. 197, B2. C–N im Amin 147 pm, in der Peptidgruppe 132 pm. Ein Team schließt auf eine reine Doppelbindung."
    ],
    "felder": [
      {
        "id": "wert",
        "titel": "a) Verkürzung relativ zum Amin in %, eine Nachkommastelle",
        "soll": 10.2
      }
    ],
    "teile": [
      {
        "frage": "Berechne absolute und relative Verkürzung.",
        "hinweis": "Lege den Bezugswert vor dem Dividieren fest.",
        "loesung": "147 pm − 132 pm = 15 pm. Bezogen auf das Amin ergibt sich 15 pm / 147 pm · 100 % = 10,204… % ≈ 10,2 %."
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
    ],
    "gruppe": "A08/vertiefung"
  },
  "A09-08": {
    "id": "A09-08",
    "titel": "Halbe Ladung am Ende?",
    "frage": "Überprüfe eine Bildunterschrift im Baukasten für Gly–Ala bei pH 8,00.",
    "material": [
      "„Jedes Molekül besitzt eine halbe negative Elementarladung.“ Rechne mit unabhängigen Zentren und dem Modellwert des Peptid-N-Endes."
    ],
    "felder": [
      {
        "id": "wert",
        "titel": "b) Mittlere Ladungszahl, zwei Nachkommastellen",
        "soll": -0.5
      }
    ],
    "teile": [
      {
        "frage": "Bestimme das Verhältnis der beiden N-Formen und den protonierten Anteil.",
        "hinweis": "Setze pH − pKₛ als Exponenten ein.",
        "loesung": "10^(8,00 − 8,00) = 1. NH₂ und NH₃⁺ sind gleich häufig. Der Anteil NH₃⁺ beträgt 1/(1 + 1) = 0,50."
      },
      {
        "frage": "Berechne die mittlere Ladungszahl unter Einbezug des C-Endes.",
        "hinweis": "Ein Carboxylat trägt negativ zum Mittel bei.",
        "loesung": "Der COO⁻-Anteil beträgt 1/(1 + 10^(3,67 − 8,00)) ≈ 0,999953. Also z̄ = 0,500000 − 0,999953 ≈ −0,499953 ≈ −0,50. Die Seitenketten tragen nichts bei."
      },
      {
        "frage": "Korrigiere den Satz und benenne auch eine seltene Ladungsform.",
        "hinweis": "Betrachte den Fall eines protonierten C-Endes.",
        "loesung": "Jedes betrachtete Teilchen besitzt eine ganzzahlige Ladungszahl. Mit COO⁻ kommen vor allem z = 0 und −1 vor. Selten ergeben COOH und NH₃⁺ sogar +1. Die gebrochene Zahl beschreibt den Mittelwert über viele Teilchen."
      }
    ],
    "gruppe": "A09/vertiefung"
  },
  "A09-10": {
    "id": "A09-10",
    "titel": "Wie robust ist der Baukasten?",
    "frage": "Untersuche, wie stark eine Verschiebung des pKₛ die Aussage bei pH 8,00 verändert.",
    "material": [
      "Ala–Gly. Modell A verwendet für das N-Ende 8,00. Modell B setzt versuchsweise 8,50 an. Dies ist ein erfundener Vergleichswert. C-Ende in beiden Fällen 3,67. Im separaten Datensatz für freies Glycin steht 9,60 bei 25 °C."
    ],
    "felder": [
      {
        "id": "wert",
        "titel": "b) Mittlere Ladungszahl in B, zwei Nachkommastellen",
        "soll": -0.24
      }
    ],
    "teile": [
      {
        "frage": "Begründe, warum 9,60 für das N-Ende hier nicht unmittelbar passt.",
        "hinweis": "Welcher Rest trägt das freie N? Was ist aus dem Gly-N geworden?",
        "loesung": "9,60 beschreibt die zweite Protolysestufe von freiem Glycin. Hier ist dessen N ein Amid-N. Das freie N gehört zum Ala-Rest in einer anderen chemischen Umgebung. Auch ein Tabellenwert für freies Alanin wäre keine direkte Messung am Peptid."
      },
      {
        "frage": "Berechne beide mittleren Ladungen und vergleiche die Drift bei gleicher Reibung.",
        "hinweis": "Ein höherer pKₛ erhöht hier den protonierten Anteil.",
        "loesung": "Für A beträgt der N-Beitrag 0,500. Für B folgt 1/(1 + 10^(8,00 − 8,50)) ≈ 0,760. Der C-Beitrag ist jeweils etwa −0,99995. Damit z̄ ≈ −0,50 bzw. −0,24. Beide driften zur Anode, B im einfachen Modell mit gleicher Reibung langsamer."
      },
      {
        "frage": "Entwirf einen Test, der A und B unterscheidet. Begrenze die Übertragbarkeit.",
        "hinweis": "Welche Messreihe erfasst gerade den Übergang am N-Ende?",
        "loesung": "Titriere reines Ala–Gly bei gleicher Temperatur und Ionenstärke wie im Referenzsystem mit Blindwertkontrolle. Bestimme aus der aufgenommenen Pufferkurve nach Korrektur für freie Ionen den Mittelpunkt der N-Deprotonierung. Bei praktisch vollständig deprotoniertem C-Ende erwartet A pH 8,00 und B 8,50. Die Unsicherheit muss deutlich kleiner als 0,50 sein. Das Ergebnis gilt zunächst nur für diese Sequenz und diese Bedingungen."
      }
    ],
    "gruppe": "A09/vertiefung"
  },
  "A10-03": {
    "titel": "Wie viele Paare passen in die Helix?",
    "frage": "Werte die Eintragung für Ubiquitin aus.",
    "material": [
      "1UBQ · α-Helix von Ile 23 bis Glu 34 einschließlich. Betrachte nur Paare, deren beide Reste im Abschnitt liegen. Modellabstände O···N in Å für 23/27, 24/28, 25/29 und 26/30 sind 3,00, 3,09, 2,93 und 2,98."
    ],
    "felder": [
      {
        "id": "wert",
        "titel": "b) Anzahl möglicher Paare",
        "soll": 8
      }
    ],
    "teile": [
      {
        "frage": "Gib das Zuordnungsmuster an und benenne Donor und Akzeptor.",
        "hinweis": "Vergleiche jeweils die zweite Nummer mit der ersten.",
        "loesung": "Für Rest i ist der Partner i + 4. Das Carbonyl-O von i ist der Akzeptor, die N–H-Gruppe des Rückgrats von i + 4 der Donor einer möglichen Wasserstoffbrücke."
      },
      {
        "frage": "Berechne die Anzahl möglicher Paare nach diesem Muster.",
        "hinweis": "Welcher letzte Startwert hat noch einen Partner vor oder bei 34?",
        "loesung": "Es gibt 34 − 23 + 1 = 12 Reste. Der letzte Start ist 34 − 4 = 30. Für i = 23 bis 30 sind es 30 − 23 + 1 = 8 mögliche Paare."
      },
      {
        "frage": "Beurteile, ob die Tabelle acht gleich starke Wasserstoffbrücken nachweist.",
        "hinweis": "Unterscheide Zahl der Messwerte, Geometrie und Energie.",
        "loesung": "Die Tabelle erfasst nur vier Paare. Die ähnlichen Abstände passen zum Muster. H-Lagen und damit die N–H···O-Winkel fehlen. Weder acht einzelne Brücken noch gleiche Energien sind dadurch belegt."
      }
    ],
    "id": "A10-03",
    "gruppe": "A10/ueben"
  },
  "A10-05": {
    "titel": "Vom Abstand zur Aussage",
    "frage": "Untersuche einen Kontakt in der gefalteten Kette.",
    "material": [
      "1UBQ · Vom Seitenketten-O (OD2) von Asp 52 zum Seitenketten-N (NZ) von Lys 27 beträgt der Differenzvektor in Å (−0,089 | 2,824 | 0,663). Der Abstand ist die Wurzel aus der Summe der drei Komponentenquadrate. 1 Å = 100 pm."
    ],
    "felder": [
      {
        "id": "wert",
        "titel": "a) Abstand in pm, eine Nachkommastelle",
        "soll": 290.2
      }
    ],
    "teile": [
      {
        "frage": "Berechne den räumlichen Abstand in pm. Runde erst am Schluss.",
        "hinweis": "Quadriere auch die negative Komponente in Klammern.",
        "loesung": "d = √[(−0,089)² + 2,824² + 0,663²] Å = √8,422466 Å ≈ 2,90215 Å. Mit 100 pm je Å ergibt sich 290,21485… pm, gerundet 290,2 pm."
      },
      {
        "frage": "Erläutere den Kontakt bei angenommenem –COO⁻ und –NH₃⁺.",
        "hinweis": "Liegen die beiden Gruppen im Rückgrat oder an den Resten?",
        "loesung": "Carboxylat und Ammonium tragen entgegengesetzte Ladungen. Die Nähe ist mit einer anziehenden ionischen Wechselwirkung der Seitenketten vereinbar. Beide Reste gehören zu Kette A, daher ist dies ein möglicher Beitrag zur Tertiärstruktur."
      },
      {
        "frage": "Beurteile die Folgerung, aus dem Abstand lasse sich die Stabilisierung in kJ/mol direkt ablesen.",
        "hinweis": "Was verändert die elektrische Anziehung in wässriger Umgebung?",
        "loesung": "Auch Protonierungszustand, Abschirmung durch Wasser und Ionen sowie konkurrierende Wechselwirkungen beeinflussen den Beitrag. Der Abstand allein liefert weder diese Größen noch eine Energiedifferenz zwischen zwei Zuständen."
      }
    ],
    "id": "A10-05",
    "gruppe": "A10/ueben"
  }
,
  "A03-08": {
    "id": "A03-08",
    "titel": "L-Alanin nach Prioritäten lesen",
    "frage": "Die Standardprojektion zeigt L-Alanin. Für CIP gilt die Rangfolge NH₂ (1), COOH (2), CH₃ (3), H (4).",
    "teile": [
      {
        "frage": "Verfolge 1 → 2 → 3 auf dem Blatt und ermittle R oder S.",
        "hinweis": "Liegt Gruppe 4 vorn oder hinten? Nur bei Blick mit 4 nach hinten darfst du den Drehsinn direkt lesen.",
        "loesung": "Links → oben → unten verläuft im Uhrzeigersinn. H liegt auf der Waagerechten und zeigt nach vorn. Daher muss der abgelesene Drehsinn umgekehrt werden. Das Zentrum hat S-Konfiguration."
      },
      {
        "frage": "Erkläre, welche Information du für L und welche du für S verwendet hast.",
        "hinweis": "Vergleiche die Rolle der Aminogruppe mit der Rolle der Rangfolge.",
        "loesung": "L folgt aus NH₂ links bei COOH oben und CH₃ unten. S folgt aus der CIP-Rangfolge aller vier Gruppen und dem räumlichen Verlauf von 1 über 2 zu 3 mit 4 nach hinten. Die Bezeichnungen beruhen auf verschiedenen Regeln."
      }
    ],
    "felder": [
      {
        "id": "ergebnis",
        "titel": "CIP-Zeichen",
        "optionen": [
          [
            "R",
            "R"
          ],
          [
            "S",
            "S"
          ]
        ],
        "soll": "S"
      }
    ],
    "grafik": "L",
    "gruppe": "A03/vertiefung"
  },
  "A03-09": {
    "id": "A03-09",
    "titel": "Warum L-Cystein ein anderes CIP-Zeichen trägt",
    "frage": "In der Standardprojektion von L-Cystein liegt NH₂ links, H rechts, COOH oben und CH₂SH unten. Beim Vergleich zweier C-Substituenten werden die nächsten Atome nach Ordnungszahl verglichen. Eine Doppelbindung wird mit einem Duplikatatom berücksichtigt.",
    "teile": [
      {
        "frage": "Vergleiche CH₂SH mit COOH und ordne alle vier Gruppen nach CIP.",
        "hinweis": "Vergleiche [S,H,H] mit [O,O,O]. Die erste unterschiedliche Ordnungszahl entscheidet.",
        "loesung": "Direkt gebunden sind N, C, C und H. N steht zuerst, H zuletzt. Am Seitenketten-C steht S (Z = 16) vor O (Z = 8) am Carboxy-C. Die Reihenfolge ist NH₂ > CH₂SH > COOH > H."
      },
      {
        "frage": "Weise die Konfiguration zu und beurteile damit die Regel „L bedeutet S“.",
        "hinweis": "Gehe links → unten → oben. Berücksichtige die Lage von H.",
        "loesung": "1 → 2 → 3 verläuft auf dem Blatt gegen den Uhrzeigersinn. H weist nach vorn, also kehrt sich die Ablesung um und ergibt R. L-Cystein ist ein Gegenbeispiel. Die Fischer-Ablesung bleibt L, während die CIP-Prioritäten gegenüber Alanin wechseln."
      }
    ],
    "felder": [
      {
        "id": "ergebnis",
        "titel": "CIP-Zeichen",
        "optionen": [
          [
            "R",
            "R"
          ],
          [
            "S",
            "S"
          ]
        ],
        "soll": "R"
      }
    ],
    "gruppe": "A03/vertiefung"
  },
  "A04-04": {
    "id": "A04-04",
    "titel": "Eine Referenzprobe identifizieren",
    "frage": "Eine reine Probe ist entweder P oder Q. Bei 20 °C, D-Linie und Modellpuffer ergeben 6,0 g in 100 mL Lösung bei 5,0 cm Schichtlänge einen Drehwinkel von −6,0°.",
    "teile": [
      {
        "frage": "Bestimme die spezifische Drehung und ordne die Referenzprobe zu.",
        "hinweis": "Teile den Winkel durch das Produkt aus Schichtlänge und Massenkonzentration.",
        "loesung": "β = 0,060 g/mL und ℓ = 0,50 dm. [α] = −6,0° / (0,50 dm · 0,060 g/mL) = −200 °·mL·g⁻¹·dm⁻¹. Unter den beiden gegebenen Möglichkeiten passt Q."
      },
      {
        "frage": "Beurteile die Aussage „Damit ist die Probe D-konfiguriert“.",
        "hinweis": "Welche Information liefert ein Drehwinkel über die Stellung der Gruppen im Molekül?",
        "loesung": "Die Zuordnung Q beruht auf einer Referenzmessung. Das Minuszeichen kennzeichnet die gemessene Linksdrehung. D/L beschreibt die relative Konfiguration, R/S ergibt sich aus der räumlichen Anordnung und den CIP-Prioritäten. Für die Konfigurationszuordnung braucht man eine Struktur oder eine entsprechend zugeordnete Referenz."
      }
    ],
    "felder": [
      {
        "id": "wert",
        "titel": "Spezifische Drehung in °·mL·g⁻¹·dm⁻¹ (nur Zahl)",
        "soll": -200
      }
    ],
    "gruppe": "A04/ueben"
  },
  "A04-06": {
    "id": "A04-06",
    "titel": "Das Mischungsverhältnis rekonstruieren",
    "frage": "Eine Probe enthält ausschließlich P und Q. Insgesamt liegen 8,0 g pro 100 mL vor. Bei 10 cm Rohrlänge beträgt der korrigierte Winkel +8°. Alle Modellbedingungen gelten.",
    "teile": [
      {
        "frage": "Berechne den Winkel einer gleich konzentrierten reinen P-Probe und erkläre, was der Vergleich über die Mischung verrät.",
        "hinweis": "Bestimme zuerst den maximal möglichen positiven Winkel.",
        "loesung": "Für reines P ergibt α = 200 · 1,0 · 0,080 ° = +16°. Der beobachtete Winkel ist halb so groß und positiv. P überwiegt. Der Überschuss von P über Q beträgt die Hälfte der Gesamtmenge."
      },
      {
        "frage": "Leite beide Massenanteile her und prüfe sie anhand der Einzelbeiträge.",
        "hinweis": "Die Anteile ergeben zusammen 100 %. Ihre Differenz ist durch den Winkelvergleich bekannt.",
        "loesung": "xP + xQ = 1 und xP − xQ = 8/16 = 0,50. Addition liefert 2xP = 1,50, also 75 % P und 25 % Q. Damit liegen 0,060 g/mL P und 0,020 g/mL Q vor. Bei 1,0 dm liefern sie +12° und −4°, zusammen +8°. Die Auswertung setzt genau dieses Paar und additive Drehbeiträge voraus."
      }
    ],
    "felder": [
      {
        "id": "anteil",
        "titel": "Massenanteil von P in % (nur Zahl)",
        "soll": 75
      }
    ],
    "gruppe": "A04/vertiefung"
  },
  "A06-04": {
    "id": "A06-04",
    "titel": "Ein Schnappschuss aus der Lösung",
    "frage": "Gezählt werden 500 Teilchen eines Ampholyten. Die Stichprobe ist ein eigenes Rechenbeispiel.",
    "material": [
      "40 Teilchen mit z = +1 · 450 mit z = 0 · 10 mit z = −1"
    ],
    "teile": [
      {
        "frage": "Berechne die mittlere Ladungszahl und ordne den pH relativ zum pI ein.",
        "hinweis": "Bilde erst die Summe der Ladungszahlen und teile durch die Gesamtzahl.",
        "loesung": "z̄ = (40 · 1 + 450 · 0 − 10 · 1)/500 = 30/500 = +0,06. Bei repräsentativer Verteilung liegt der pH unterhalb des pI, weil der positive Beitrag überwiegt."
      },
      {
        "frage": "Bewerte die Aussage „Das häufigste Teilchen trägt +0,06 Elementarladungen“.",
        "hinweis": "Vergleiche Häufigkeit und Mittelwert.",
        "loesung": "450 von 500, also 90 %, haben z = 0. Alle Teilchen haben hier ganzzahlige Ladungszahlen. +0,06 beschreibt den gewichteten Mittelwert der Population. Kein einzelnes Teilchen hat diese Ladung."
      }
    ],
    "felder": [
      {
        "id": "wert",
        "titel": "Mittlere Ladungszahl (nur Zahl)",
        "soll": 0.06
      }
    ],
    "gruppe": "A06/ueben"
  },
  "A06-10": {
    "id": "A06-10",
    "titel": "Warum funktioniert der Mittelwert?",
    "frage": "Für die drei Formen K⁺, Z und A⁻ gelte im verdünnten Modell r₁ = c(Z)/c(K⁺) und r₂ = c(A⁻)/c(Z). Für jeden Schritt gilt lg rᵢ = pH − pKₛᵢ.",
    "material": [],
    "teile": [
      {
        "frage": "Leite aus der Bedingung für die mittlere Ladung null die pI-Gleichung für diese drei Formen her.",
        "hinweis": "Multipliziere beide Verhältnisse, bevor du logarithmierst.",
        "loesung": "Am pI ist c(K⁺) = c(A⁻), weil die Beiträge +1 und −1 einander ausgleichen. Daher r₁r₂ = c(A⁻)/c(K⁺) = 1. Logarithmieren ergibt 0 = 2 pI − pKₛ₁ − pKₛ₂ und damit pI = (pKₛ₁ + pKₛ₂)/2."
      },
      {
        "frage": "Erweitere die Ladungsbilanz für Lysin um die zweifach positive Form D²⁺. Begründe, warum die Näherung trotzdem gut ist.",
        "hinweis": "Gewichte die neue Konzentration mit der Ladungszahl. Vergleiche 2,18 mit 9,74.",
        "loesung": "Am pI gilt 2c(D²⁺) + c(K⁺) = c(A⁻). Die einfach geladenen Beiträge sind also nicht exakt gleich. Bei pH 9,74 ist c(D²⁺)/c(K⁺) = 10^(2,18 − 9,74) ≈ 2,75 · 10⁻⁸. Die zusätzliche positive Ladung verändert das auf zwei Dezimalstellen gerundete Ergebnis 9,74 nicht."
      }
    ],
    "gruppe": "A06/vertiefung"
  },
  "A07-08": {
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
    ],
    "gruppe": "A07/vertiefung"
  }
};
  function alterLink() {
    const id = location.hash.slice(1);
    if (/^A(02|04|08|10|12|13)-/.test(id)) {
      const kapitel = id.slice(0, 3);
      const seite = naturstoffModul.gruppen.flatMap(g=>g.kapitel).find(k=>k.id===kapitel);
      const abschnitt = seite?.inhalte?.find(x => x.aufgaben?.some(q => q.id === id));
      if (abschnitt) {
        location.replace('#' + kapitel + '/' + abschnitt.id + '/' + id);
        return;
      }
    }
    if (Object.hasOwn(alt, id)) location.replace('#' + alt[id].gruppe + '/' + id);
  }
  alterLink();
  window.addEventListener('hashchange', alterLink);
  customElements.define('fruehere-antworten', class extends HTMLElement {
    connectedCallback() {
      const prefix = 'chemie-lk-2028:' + new URL('.', location.href).pathname + 'naturstoffe:aminosaeuren:v1:';
      this.hidden = true;
      for (const q of Object.values(alt)) {
        if (q.gruppe !== this.getAttribute('gruppe')) continue;
        const lesen = feld => {
          try { return JSON.parse(localStorage.getItem(prefix + q.id + ':' + feld)); }
          catch { return null; }
        };
        const direkt = location.hash === '#' + q.gruppe + '/' + q.id;
        const notiz = lesen('notiz'), feld = q.felder?.[0];
        const wert = feld ? lesen('antwort:' + feld.id) : null;
        if (!direkt && !notiz && !wert && !lesen('done') && !lesen('geprueft')) continue;
        this.hidden = false;
        const box = document.createElement('details');
        box.className = 'sheet';
        box.id = q.id;
        box.open = direkt;
        const add = (parent, tag, text) => {
          const el = document.createElement(tag);
          el.textContent = text;
          parent.append(el);
          return el;
        };
        add(box,'summary','Frühere Aufgabe · ' + q.titel);
        add(box,'p','Zum Nachlesen. Deine frühere Bearbeitung bleibt getrennt vom aktuellen Lernstand.');
        if (q.id.startsWith('A04')) add(box,'p','Frühere Modellwerte bei 20 °C, Natrium-D-Linie und pH 7,0 im achiralen Puffer. Spezifische Drehung für P +200, für Q −200 °·mL·g⁻¹·dm⁻¹.');
        add(box,'p',q.frage);
        for (const zeile of q.material || []) add(box,'p',zeile);
        for (const t of q.teile) add(box,'p',t.frage);
        if (feld) add(box,'p',feld.titel + ' · ' + (wert ?? 'keine Eingabe'));
        if (lesen('done')) add(box,'p','Als bearbeitet markiert.');
        const note = add(box,'p',notiz || 'Keine frühere Notiz vorhanden.');
        note.style.whiteSpace = 'pre-wrap';
        note.style.overflowWrap = 'anywhere';
        const loesung = add(box,'details','');
        add(loesung,'summary','Frühere Musterlösung');
        for (const t of q.teile) add(loesung,'p',t.loesung);
        this.append(box);
      }
    }
  });
})();
