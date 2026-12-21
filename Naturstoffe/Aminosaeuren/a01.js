'use strict';

const aufbauAminosaeuren = [
  {
    id: 'information',
    titel: 'Information & Wiederholung',
    darstellung: fachgrafik => `
      <article class="sheet revision">
        <h2>Am Serin das Grundgerüst erkennen</h2>
        <p>Serin ist einer der Bausteine, aus denen Proteine aufgebaut werden. In seiner Strukturformel kannst du zwei OH-Gruppen finden. Ihre Umgebung verrät dir, welche davon zum Grundgerüst gehört.</p>
        <p class="eq">HO–CH<sub>2</sub>–CH(NH<sub>2</sub>)–C(=O)–OH <span class="note">· Serin in ungeladener Schreibweise</span></p>
        <ol>
          <li><strong>Carboxygruppe finden.</strong> Bei –C(=O)–OH trägt dasselbe C-Atom doppelt gebundenen Sauerstoff und eine OH-Gruppe. Die zweite OH-Gruppe am CH<sub>2</sub> gehört zur Seitenkette.</li>
          <li><strong>Das α-C-Atom finden.</strong> Gehe vom C-Atom der Carboxygruppe ein C-Atom weiter. Dieses benachbarte Kohlenstoffatom heißt α-C-Atom. Es trägt bei Serin die Aminogruppe –NH<sub>2</sub>.</li>
          <li><strong>Seitenkette abgrenzen.</strong> Neben H, Amino- und Carboxygruppe führt die vierte Bindung dieses C-Atoms zu –CH<sub>2</sub>–OH. Diese Gruppe heißt Seitenkette oder Rest R.</li>
        </ol>
        ${fachgrafik(aminosaeureAtlas.serin)}
      </article>
      <article class="sheet revision">
        <h2>Von der Struktur zum Namen</h2>
        <p>Die Carboxygruppe legt das Ende fest, an dem du mit C1 zu zählen beginnst. Bei α-Aminosäuren sitzt die Aminogruppe an C2. Die Bezeichnungen <strong>α-Aminosäure</strong> und <strong>2-Aminosäure</strong> beschreiben also dieselbe Position. Sitzt die Aminogruppe an C3, spricht man von einer β-Aminosäure.</p>
        <p>Im systematischen Namen von Alanin, <strong>2-Aminopropansäure</strong>, steht <em>Propan</em> für drei C-Atome in der Hauptkette einschließlich C1, <em>Säure</em> für die Carboxygruppe und <em>2-Amino</em> für –NH<sub>2</sub> an C2. Der Trivialname <em>Alanin</em> allein verrät dir den Aufbau kaum. Die Kürzel <strong>Ala</strong> und <strong>A</strong> werden beim Lesen von Peptid- und Proteinsequenzen verwendet.</p>
        <p><strong>Zurück zu Serin.</strong> Lies die Formel von rechts. Auf C1 folgt das CH mit der Aminogruppe an C2. Die OH-Gruppe am Ende der Seitenkette sitzt an C3. Damit heißt Serin <strong>2-Amino-3-hydroxypropansäure</strong>. Das OH in COOH steckt bereits in der Endung „säure“.</p>
        <h3>Was ist bei Glycin und Prolin anders?</h3>
        <p>Bei Glycin ist R ein zweites H-Atom. Bei Prolin führen drei CH<sub>2</sub>-Gruppen vom zentralen Kohlenstoffatom zurück zum Stickstoff. Das N im Ring trägt in der ungeladenen Form nur ein H-Atom. Prolin bleibt eine α-Aminosäure, da dieses N direkt am Nachbaratom der Carboxygruppe sitzt.</p>
      </article>
      <article class="sheet revision">
        <h2>Seitenketten einteilen</h2>
        <p>Betrachte nur R, wenn du den Seitenkettentyp bestimmst. Jede der gezeigten Aminosäuren besitzt eine Carboxygruppe im Grundgerüst. Die zusätzliche Gruppe in R erklärt, weshalb zum Beispiel Asparaginsäure zu den sauren Aminosäuren zählt.</p>
        <ul>
          <li><strong>Überwiegend unpolar.</strong> Ein Alkylrest wie bei Alanin besteht aus C und H. Er besitzt in der Seitenkette keine Hydroxy-, Amid- oder ionisierbare Gruppe.</li>
          <li><strong>Polar und nahe neutralem pH meist ungeladen.</strong> Die OH-Gruppe von Serin kann Wasserstoffbrücken-Wechselwirkungen mit Wasser eingehen. Bei Asparagin trägt die Carboxamidgruppe zur Polarität bei.</li>
          <li><strong>Sauer.</strong> Eine zusätzliche Carboxygruppe wie bei Asparaginsäure kann ein Proton abgeben. Bei neutralem pH liegt diese Seitenkette überwiegend als Carboxylat mit Ladung −1 vor.</li>
          <li><strong>Basisch.</strong> Eine Gruppe in der Seitenkette kann ein Proton aufnehmen. Die endständige Aminogruppe von Lysin liegt nahe neutralem pH überwiegend als –NH<sub>3</sub><sup>+</sup> vor.</li>
        </ul>
        <p class="note">Die Strukturzeichnungen hier verwenden –NH<sub>2</sub> und –COOH als ungeladene Schreibweise. Welche Protonierungsformen unter bestimmten Bedingungen vorliegen, folgt in <a href="#A05">A05</a>. Die üblichen chiralen Bausteine gelangen bei der ribosomalen Proteinsynthese in der L-Form in Proteine. Wie du diese räumliche Anordnung erkennst, erarbeitest du in <a href="#A02">A02</a> und <a href="#A03">A03</a>.</p>
        <h3>Mit dem Atlas arbeiten</h3><p>Schlage die 20 üblichen Proteinbausteine und ihre Kürzel bei Bedarf nach. Vergleiche zunächst Alanin, Serin und Asparaginsäure. Wo sitzt das zusätzliche O jeweils und zu welcher Gruppe gehört es? Ein Kürzel wie Ser verrät weder die Ladung noch den pH-Wert.</p><details><summary>Was bedeutet essenziell?</summary><p>Proteinogen bedeutet, dass die Aminosäure als Baustein von Proteinen dient. Essenziell heißt für uns, dass wir sie mit der Nahrung aufnehmen müssen. Alanin und Lysin sind beide proteinogen. Von diesen beiden ist für den Menschen nur Lysin essenziell.</p></details><p><a class="btn" href="#A01/atlas">Aminosäureatlas öffnen →</a></p>
      </article>`
  },
  {
    id: 'beispiele',
    titel: 'Beispiele',
    text: `
      <article class="sample">
        <div class="over">Durchgearbeitetes Beispiel</div>
        <h2>Aus Valins Struktur den Namen ableiten</h2><p>Die Hauptkette mit der Carboxygruppe hat vier C-Atome. Warum zeigt die Formel trotzdem fünf?</p>
        <p class="eq">HOOC–CH(NH<sub>2</sub>)–CH(CH<sub>3</sub>)<sub>2</sub> <span class="note">· ungeladene Schreibweise</span></p>
        <ol>
          <li>Das C von HOOC ist C1. Das daran gebundene CH trägt –NH<sub>2</sub> und ist C2. Damit ist Valin eine α-Aminosäure.</li>
          <li>Die längste C-Kette, die C1 enthält, führt über C2 und C3 zu einem der beiden CH<sub>3</sub>-Enden an C3. Sie enthält insgesamt vier C-Atome. Der Stammname lautet Butansäure.</li>
          <li>Das andere CH<sub>3</sub>-Ende ist eine Methylgruppe an C3. Die Aminogruppe sitzt an C2. Daraus folgt <strong>2-Amino-3-methylbutansäure</strong>.</li>
          <li>R ist –CH(CH<sub>3</sub>)<sub>2</sub>. Diese verzweigte Alkylgruppe enthält nur C und H. Valin gehört damit zu den Aminosäuren mit überwiegend unpolarer Seitenkette.</li>
        </ol>
      </article>
      <article class="sample">
        <div class="over">Angeleitetes Beispiel</div>
        <h2>Threonin Schritt für Schritt lesen</h2>
        <p class="eq">CH<sub>3</sub>–CH(OH)–CH(NH<sub>2</sub>)–COOH <span class="note">· ungeladene Schreibweise</span></p>
        <p>Nummeriere die Hauptkette. Leite den systematischen Namen her und begründe die Einteilung nach R.</p>
        <details><summary>Hinweis 1 · Nummerierung</summary><p>Beginne am C-Atom von –COOH, auch wenn es rechts steht. Suche dann die Positionen von –NH<sub>2</sub> und –OH.</p></details>
        <details><summary>Hinweis 2 · Seitenkette</summary><p>Beginne am α-C-Atom und folge der Bindung zum CH, das –OH trägt. Welche Eigenschaft bringt das gebundene O-Atom in die Seitenkette ein?</p></details>
        <details class="loesungsweg"><summary>Musterlösung</summary><div>
          <p>Die Hauptkette reicht in der Schreibweise von rechts nach links von C1 (COOH) bis C4 (CH<sub>3</sub>). An C2 sitzt die Aminogruppe. Das nächste CH ist C3 und trägt –OH. Das OH an C1 zählt bereits zur Carboxygruppe. Die Verbindung heißt <strong>2-Amino-3-hydroxybutansäure</strong>. R ist –CH(OH)–CH<sub>3</sub>. Die Hydroxygruppe ist polar und in der Nähe von neutralem pH ungeladen.</p>
        </div></details>
        <p><a class="btn" href="#A01/ueben">Selbstständig üben →</a></p>
      </article>`
  },
  { id: 'atlas', titel: 'Aminosäureatlas', darstellung: aminosaeureAtlas.anzeigen },
  {
    id: 'ueben',
    titel: 'Üben',
    text: '<article class="sheet"><h2>Vom Gerüst zum Rest</h2><p>Nummeriere zuerst vom Carboxy-C aus. Begründe dann die Einteilung an der Seitenkette. Für die Ringstrukturen hilft der <a href="#A01/atlas">Atlas</a>.</p></article>',
    aufgaben: [
  {
    "id": "A01-01",
    "titel": "Bauteile der Struktur zuordnen",
    "frage": "Du trennst das gemeinsame Gerüst vom Rest und zählst nur die C-Atome des Rests.",
    "material": [
      "Lies die Strukturformel von Leucin ausgehend von der Carboxygruppe.",
      "HOOC–CH(NH₂)–CH₂–CH(CH₃)₂ · ungeladene Schreibweise"
    ],
    "teile": [
      {
        "frage": "Gib an, welches der beiden CH-Glieder das α-C-Atom enthält. Nenne seine Position.",
        "hinweis": "Suche den C-Nachbarn der Carboxygruppe.",
        "loesung": "Das erste CH rechts von HOOC enthält das α-C-Atom. Es liegt an Position 2, da das C von HOOC die Position 1 hat."
      },
      {
        "frage": "Notiere die Aminogruppe, die Carboxygruppe und die gesamte Seitenkette R. Bestimme die Zahl der C-Atome in R.",
        "hinweis": "Die tiefgestellte 2 hinter der Klammer zählt die CH₃-Gruppen.",
        "loesung": "Aminogruppe: –NH₂. Carboxygruppe: –COOH. R ist –CH₂–CH(CH₃)₂. Darin stecken vier C-Atome: eines in CH₂, eines in CH und zwei in den CH₃-Gruppen."
      }
    ],
    "felder": [
      {
        "id": "c-position",
        "titel": "a) Position des α-C-Atoms",
        "soll": 2
      },
      {
        "id": "rest-c",
        "titel": "b) Zahl der C-Atome in R",
        "soll": 4
      }
    ]
  },
  {
    "id": "A01-02",
    "titel": "α- und β-Alanin unterscheiden",
    "frage": "Du erkennst an der Positionszahl, wo die Aminogruppe sitzt.",
    "material": [
      "Zwei Aminosäuren haben gleich viele C-Atome.",
      "X: CH₃–CH(NH₂)–COOH",
      "Y: H₂N–CH₂–CH₂–COOH",
      "Beide Formeln zeigen die ungeladene Schreibweise."
    ],
    "teile": [
      {
        "frage": "Nummeriere die drei C-Atome in X und Y. Ordne α-Alanin und β-Alanin zu.",
        "hinweis": "C1 gehört in beiden Formeln zu –COOH, auch wenn dort kein Index steht.",
        "loesung": "Von rechts: In X sind COOH, CH(NH₂) und CH₃ der Reihe nach C1, C2 und C3. In Y sind es COOH, das mittlere CH₂ und das CH₂ mit der Aminogruppe. In X sitzt –NH₂ an C2 (α-Alanin), in Y an C3 (β-Alanin)."
      },
      {
        "frage": "Benenne beide Verbindungen systematisch und erkläre, was die unterschiedliche Zahl im Namen angibt.",
        "hinweis": "Beide Stammnamen enden auf Propansäure.",
        "loesung": "X heißt 2-Aminopropansäure, Y heißt 3-Aminopropansäure. Die Zahl gibt das C-Atom an, an dem die Aminogruppe gebunden ist. Die C-Kette der beiden Carbonsäuren ist gleich lang."
      }
    ],
    "felder": [
      {
        "id": "beta",
        "titel": "a) Welche Formel zeigt β-Alanin?",
        "optionen": [
          [
            "x",
            "X"
          ],
          [
            "y",
            "Y"
          ]
        ],
        "soll": "y"
      }
    ]
  },
  {
    "id": "A01-03",
    "titel": "Isoleucin systematisch benennen",
    "frage": "Du unterscheidest gleich lange Hauptketten anhand der Verzweigung.",
    "material": [
      "Ein Schema zeigt Isoleucin in ungeladener Schreibweise.",
      "HOOC–CH(NH₂)–CH(CH₃)–CH₂–CH₃",
      "Beide Hauptketten haben fünf C-Atome einschließlich C1. Verwende den Stammnamen Pentansäure.",
      "Leucin zum Vergleich · HOOC–CH(NH₂)–CH₂–CH(CH₃)–CH₃"
    ],
    "teile": [
      {
        "frage": "Nummeriere die Hauptkette des Isoleucins. Benenne die Verbindung ohne Angabe der räumlichen Anordnung.",
        "hinweis": "Die Klammer am dritten C zeigt eine Gruppe außerhalb der Hauptkette.",
        "loesung": "C1 ist das Carboxy-C, C2 das amino-substituierte CH, C3 das verzweigte CH, C4 das CH₂ und C5 das anschließende CH₃. Das zweite CH₃ ist ein Substituent an C3. Der Name lautet 2-Amino-3-methylpentansäure."
      },
      {
        "frage": "Vergleiche die Position der Methylgruppe bei Leucin und Isoleucin. Erläutere den Unterschied im Rest.",
        "hinweis": "Vergleiche, ob unmittelbar neben dem α-C-Atom ein CH oder ein CH₂ folgt.",
        "loesung": "Leucin ist 2-Amino-4-methylpentansäure. Seine Hauptkette enthält unmittelbar nach C2 ein CH₂; erst C4 ist verzweigt. Isoleucin verzweigt schon an C3. Beide haben insgesamt sechs C-Atome und überwiegend unpolare Seitenketten."
      }
    ]
  },
  {
    "id": "A01-04",
    "titel": "Eine Hydroxygruppe macht einen Unterschied",
    "frage": "Du erklärst aus einem Strukturunterschied, wie ein Rest mit Wasser wechselwirkt.",
    "material": [
      "Vergleiche die folgenden Formeln in ungeladener Schreibweise.",
      "Alanin: H₂N–CH(CH₃)–COOH",
      "Serin: H₂N–CH(CH₂OH)–COOH"
    ],
    "teile": [
      {
        "frage": "Ordne beide Seitenketten einer Klasse zu und benenne das entscheidende Strukturmerkmal.",
        "hinweis": "Vergleiche die Gruppen in den Klammern.",
        "loesung": "R von Alanin ist –CH₃ und überwiegend unpolar. Bei Serin ist R = –CH₂–OH. Die OH-Gruppe macht diese Seitenkette polar; sie ist nahe neutralem pH überwiegend ungeladen."
      },
      {
        "frage": "Erkläre, weshalb die zusätzliche Hydroxygruppe für die Wechselwirkung mit Wasser einen Unterschied macht.",
        "hinweis": "Betrachte das H der OH-Gruppe und die freien Elektronenpaare am O.",
        "loesung": "Die O–H-Bindung ist polar. Das O von Serins Seitenkette kann mit einem H-Atom des Wassers eine Wasserstoffbrücken-Wechselwirkung eingehen. Das H der OH-Gruppe kann auch mit dem O des Wassers wechselwirken. Alanins R bietet keine vergleichbare Stelle für Wasserstoffbrücken."
      }
    ]
  },
  {
    "id": "A01-05",
    "titel": "Carboxygruppe und Carboxamid vergleichen",
    "frage": "Du erkennst an der Endgruppe, welcher Rest ein Proton abgeben kann.",
    "material": [
      "Beide Reste beginnen mit –CH₂–. Entscheidend ist das Ende der Seitenkette.",
      "Asparaginsäure: R = –CH₂–C(=O)–OH",
      "Asparagin: R = –CH₂–C(=O)–NH₂",
      "Material: ungeladene Seitenketten in der Strukturzeichnung."
    ],
    "teile": [
      {
        "frage": "Benenne die Gruppe am Ende jeder Seitenkette und ordne beide Seitenketten ein.",
        "hinweis": "Suche die Gruppe am doppelt an O gebundenen C. Ist der weitere Bindungspartner O oder N?",
        "loesung": "Asparaginsäure hat eine zusätzliche Carboxygruppe und eine saure Seitenkette. Asparagin hat eine Carboxamidgruppe. Seine Seitenkette ist polar und nahe neutralem pH überwiegend ungeladen."
      },
      {
        "frage": "Das H der endständigen OH-Gruppe wird als Proton abgegeben. Notiere die entstandene Seitenkette mit ihrer Formalladung und gib an, bei welcher Aminosäure das zu diesem Material passt.",
        "hinweis": "Die OH-Gruppe steht nur in der ersten Formel. Bei der Abgabe von H⁺ verbleibt das Elektronenpaar am O.",
        "loesung": "Bei Asparaginsäure entsteht –CH₂–C(=O)–O⁻, kurz –CH₂–COO⁻. Die Seitenkette trägt die Ladung −1. Die ausgeschriebene Formel zeigt eine Grenzformel des Carboxylats."
      }
    ],
    "felder": [
      {
        "id": "ladung-r",
        "titel": "b) Formalladung der entstandenen Seitenkette als Zahl",
        "soll": -1
      }
    ]
  },
  {
    "id": "A01-06",
    "titel": "Zwei verschiedene Rollen für Stickstoff",
    "frage": "Du unterscheidest den Stickstoff im Grundgerüst von einer zusätzlichen basischen Gruppe.",
    "teile": [
      {
        "frage": "Zähle die N-Atome beider Aminosäuren und gib jeweils an, welches N unmittelbar mit dem α-C-Atom verbunden ist.",
        "hinweis": "Verfolge bei Prolin den Ringschluss bis zum N-Atom des Grundgerüsts.",
        "loesung": "Lysin hat zwei N-Atome. Das N der α-Aminogruppe ist direkt an das α-C-Atom gebunden, das zweite N sitzt am Ende der vier CH₂-Gruppen langen Seitenkette. Prolin hat ein N-Atom. Es ist an das α-C-Atom und an ein CH₂ der Ringkette gebunden."
      },
      {
        "frage": "Erkläre anhand der Struktur, weshalb Lysin im Filter „basisch“ steht, Prolin aber bei den überwiegend unpolaren Seitenketten.",
        "hinweis": "Frage nach einer zusätzlichen protonierbaren Stelle in R.",
        "loesung": "Lysin besitzt mit der endständigen –NH₂-Gruppe eine zusätzliche protonierbare Stelle. Bei Prolin sind die drei CH₂-Gruppen die Seitenkette. Der Stickstoff, zu dem sich der Ring schließt, ist Teil des gemeinsamen α-Amino-Grundgerüsts."
      }
    ],
    "material": [
      "Nutze die Formeln von Lysin und Prolin im Atlas. Die Zeichnungen verwenden die ungeladene Schreibweise.",
      "Lysin · HOOC–CH(NH₂)–(CH₂)₄–NH₂",
      "Prolin · Vom CH neben COOH führt ein Weg über drei CH₂-Gruppen zum NH. Die Bindung vom NH zurück zum selben CH schließt den Ring."
    ]
  }
]
  },
  {
    id: 'vertiefung',
    titel: 'Vertiefung',
    text: `<article class="sheet"><h2>Strukturmerkmale als Beleg nutzen</h2><p>Leite deine Begründung aus der Formel und dem angegebenen Kriterium ab. Gib bei Aussagen über Ladungen an, welche Gruppe oder Form du meinst.</p></article>`,
    aufgaben: [
  {
    "id": "A01-07",
    "titel": "Zwei sinnvolle Einteilungen derselben Stoffe",
    "frage": "Du prüfst, wann ein Rest zu zwei Gruppen zugleich gehört.",
    "material": [
      "Zwei Gruppen erstellen ein Register für Phenylalanin, Tyrosin und Tryptophan. Nutze den Atlas.",
      "Gruppe 1 sammelt alle Seitenketten mit einem aromatischen Ringsystem.",
      "Gruppe 2 sammelt Seitenketten mit einer ringständigen OH-Gruppe, die Wasserstoffbrücken-Wechselwirkungen eingehen kann.",
      "In diesen drei Resten sind die gezeichneten Ringe mit alternierenden Doppelbindungen Teil eines aromatischen Systems."
    ],
    "teile": [
      {
        "frage": "Ordne die drei Aminosäuren den Listen zu. Mehrfachzuordnungen sind möglich.",
        "hinweis": "Prüfe, welche Seitenketten einen Ring und welche zusätzlich ein O-Atom am Ring tragen.",
        "loesung": "Liste 1 enthält Phenylalanin, Tyrosin und Tryptophan. Ihre Reste enthalten jeweils ein aromatisches Ringsystem. Liste 2 enthält nur Tyrosin, da es als einziges der drei eine OH-Gruppe direkt am Ring besitzt."
      },
      {
        "frage": "Beurteile die Aussage „Wenn ein Rest aromatisch ist, ist er unpolar“ mithilfe eines Gegenbeispiels und eines Strukturbelegs.",
        "hinweis": "Ein Rest kann gleichzeitig einen großen Kohlenwasserstoffanteil und eine polare Gruppe besitzen.",
        "loesung": "Die Aussage ist als allgemeine Regel falsch. Tyrosins Seitenkette enthält einen aromatischen Ring und eine polare phenolische OH-Gruppe. Diese kann Wasserstoffbrücken-Wechselwirkungen mit Wasser eingehen. Phenylalanin zeigt zum Vergleich, wie der Ringrest ohne diese zusätzliche Gruppe eingeteilt wird."
      }
    ]
  },
  {
    "id": "A01-08",
    "titel": "Eine unbekannte Aminosäure aus dem Namen ableiten",
    "frage": "Du übersetzt einen Namen in eine Struktur und findest einen passenden Vergleichsstoff.",
    "teile": [
      {
        "frage": "Zeichne die Halbstrukturformel in ungeladener Schreibweise. Prüfe, ob es sich um eine α-Aminosäure handelt.",
        "hinweis": "Zeichne Butansäure mit C1 in COOH und setze die Gruppen an die genannten Positionen.",
        "loesung": "HOOC–CH(NH₂)–CH₂–CH₂–OH. Die Aminogruppe bindet an C2. Dieses C-Atom liegt neben dem C der Carboxygruppe und ist somit das α-C-Atom."
      },
      {
        "frage": "Wähle unter Alanin, Serin und Asparagin den ähnlichsten Seitenkettentyp und begründe die Auswahl. Nenne auch einen Strukturunterschied.",
        "hinweis": "Vergleiche zuerst die Endgruppen und dann den Abstand der Gruppe zum α-C-Atom.",
        "loesung": "Serin ist der passendste Vergleich. Beide Reste enden in einer Hydroxygruppe und sind polar, aber nahe neutralem pH überwiegend ungeladen. Der unbekannte Rest ist –CH₂–CH₂–OH. Zwischen dem α-C-Atom und O liegt beim unbekannten Stoff eine CH₂-Gruppe mehr als bei Serin."
      }
    ],
    "felder": [
      {
        "id": "vergleich",
        "titel": "b) Passendster Vergleich",
        "optionen": [
          [
            "ala",
            "Alanin"
          ],
          [
            "ser",
            "Serin"
          ],
          [
            "asn",
            "Asparagin"
          ]
        ],
        "soll": "ser"
      }
    ],
    "material": [
      "Gegeben ist der Name 2-Amino-4-hydroxybutansäure.",
      "Zeichenhilfe für Homoserin · C1 ist Teil von COOH. Ergänze am Gerüst C1–C2–C3–C4 zuerst die genannten Gruppen und dann die H-Atome."
    ]
  },
  {
    "id": "A01-09",
    "titel": "Summenladung und Seitenkettentyp auseinanderhalten",
    "frage": "Du entscheidest, welche Ladungen etwas über den Rest aussagen.",
    "material": [
      "Eine Schülerin schreibt: „Struktur B zeigt eine saure Seitenkette, weil darin eine negative Ladung vorkommt.“",
      "A: H₂N–CH(CH₃)–COOH · ungeladene Form",
      "B: H₃N⁺–CH(CH₃)–COO⁻ · Zwitterionenform",
      "C: H₃N⁺–CH(CH₂–COO⁻)–COO⁻ · Form mit zwei Carboxylatgruppen"
    ],
    "teile": [
      {
        "frage": "Notiere zuerst alle lokalen Ladungen in A, B und C. Ordne die negativen Ladungen dem Grundgerüst oder R zu und bestimme jeweils die Gesamtladung.",
        "hinweis": "Addiere die sichtbaren Formalladungen. Prüfe bei jedem COO⁻ die Verbindung zum α-C-Atom.",
        "loesung": "A hat keine Formalladungen und Gesamtladung 0. B hat +1 an der Ammoniumgruppe und −1 am Carboxylat des Grundgerüsts, also Gesamtladung 0. Bei C kommen zur Ammoniumgruppe (+1) zwei Carboxylatgruppen (je −1) hinzu, eine unmittelbar am zentralen Kohlenstoffatom und eine über CH₂ in R. Gesamtladung: −1."
      },
      {
        "frage": "Beurteile die Aussage. Wähle aus A, B und C zwei Formeln, an denen du den Unterschied zwischen einer unpolaren und einer sauren Seitenkette bei gleicher Protonierung des Grundgerüsts erklären kannst.",
        "hinweis": "Für einen fairen Vergleich müssen am Grundgerüst in beiden Formeln dieselben Gruppen stehen.",
        "loesung": "Die Aussage ist falsch: In B sitzt COO⁻ im Grundgerüst und R ist weiterhin die unpolare Methylgruppe, wie in A. Vergleiche B und C. Beide haben H₃N⁺ und COO⁻ im Grundgerüst. B hat –CH₃ als R; bei C ist –CH₂–COO⁻ der Rest, also die deprotonierte Form einer zusätzlichen Carboxygruppe. Diese macht die Seitenkette sauer."
      }
    ],
    "felder": [
      {
        "id": "ladung-a",
        "titel": "a) Gesamtladung von A",
        "soll": 0
      },
      {
        "id": "ladung-b",
        "titel": "a) Gesamtladung von B",
        "soll": 0
      },
      {
        "id": "ladung-c",
        "titel": "a) Gesamtladung von C",
        "soll": -1
      }
    ]
  }
]
  }
];
