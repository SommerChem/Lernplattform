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
        { id: 'A04', titel: 'Optische Aktivität und Polarimetrie', thema: 'Drehwinkel unter festgelegten Messbedingungen auswerten.', inhalte: polarimetrie }
      ]
    },
    {
      titel: 'Protolysen und Ladungszustände',
      kapitel: [
        { id: 'A05', titel: 'Zwitterionen und Stoffeigenschaften', thema: 'Ladungsverteilung, Protonierungszustand und Stoffeigenschaften erklären.', inhalte: zwitterionen },
        { id: 'A06', titel: 'Isoelektrischer Punkt und Elektrophorese', thema: 'Den isoelektrischen Punkt bestimmen und die Wanderung im elektrischen Feld begründen.', inhalte: elektrophorese },
        { id: 'A07', titel: 'Titration und Puffereigenschaften', thema: 'Titrationskurven und Speziesverteilung von Aminosäuren auswerten.', inhalte: glycinTitration }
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
        { id: 'A12', titel: 'Koordinative Bindung und Komplexbildung', thema: 'Metallion, Liganden und Donoratome beim Biuret-Nachweis zuordnen.', inhalte: nachweise.A12 },
        { id: 'A13', titel: 'Nachweis von Aminosäuren und Proteinen', thema: 'Ninhydrin- und Biuret-Nachweis auswerten und mit Kontrollproben absichern.', inhalte: nachweise.A13 }
      ]
    },
    {
      titel: 'Abiturvorbereitung',
      kapitel: [
        { id: 'A14', titel: 'Eigenes Abiturtraining', thema: 'Sechs Abiturkomplexe und 18 Themenaufgaben mit Materialien, Musterlösungen und Bewertungseinheiten.', inhalte: abiturTraining.ansichten, training: abiturTraining },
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
