SommerCheck.add({
A01:[
{"short":"Position der Aminogruppe","ask":"Welche Formel zeigt eine α-Aminosäure?","hint":"Suche zuerst das C-Atom der Carboxygruppe und dann seinen direkten Nachbarn.",
 "ans":[
 ["CH₃–CH(NH₂)–COOH",1,"Das benachbarte CH trägt die Aminogruppe."],
 ["H₂N–CH₂–CH₂–COOH",0,"Zwischen dem C-Atom mit NH₂ und der Carboxygruppe liegt noch eine CH₂-Gruppe."],
 ["CH₃–CH₂–C(=O)–NH₂",0,"Der Stickstoff gehört hier zu einer Amidgruppe. Es fehlt eine freie Carboxygruppe."]],
 "why":"Bei einer α-Aminosäure sitzt die Aminogruppe am α-C-Atom, also am C-Atom direkt neben der Carboxygruppe. Das trifft hier auf Alanin zu."},
{"short":"Seitenkette bestimmen","ask":"Welchen Rest R trägst du für Serin in H₂N–CH(R)–COOH ein?","hint":"Streiche gedanklich alle Atome, die im Grundgerüst schon vorkommen.",
 "ans":[
 ["–OH",0,"Dann fehlte die CH₂-Gruppe zwischen Grundgerüst und OH."],
 ["–CH₂–OH",1,"Die Bindung zum Grundgerüst geht vom C-Atom des Rests aus."],
 ["–CH(NH₂)–CH₂–OH",0,"Das CH mit Aminogruppe ist bereits Teil des Grundgerüsts."]],"mat":["Serin","HO–CH₂–CH(NH₂)–COOH"],"why":"Lies die Bindung vom zentralen CH nach außen. Zuerst folgt CH₂, daran sitzt die Hydroxygruppe."},
{"short":"Name einer verzweigten Kette","ask":"Wie heißt die dargestellte Aminosäure systematisch?","hint":"Nummeriere ab dem Carboxyl-C und wähle die längste Kette, die es enthält.",
 "ans":[
 ["2-Aminopentansäure",0,"Fünf C-Atome sind vorhanden, aber sie bilden keine unverzweigte Kette."],
 ["3-Amino-2-methylbutansäure",0,"Du hast die Kette vom Alkylende aus nummeriert. Die Carboxygruppe legt C1 fest."],
 ["2-Amino-3-methylbutansäure",1,"Am zweiten C sitzt NH₂, am dritten eine Methylgruppe."]],"mat":["Halbstrukturformel","(CH₃)₂CH–CH(NH₂)–COOH"],"why":"Die Hauptkette hat vier C-Atome. Von der Carboxygruppe aus erreichst du zuerst das CH mit NH₂, dann das CH mit der Methylverzweigung."},
{"short":"Kontakt mit Wasser","ask":"Welche Aussagen folgen aus dem Austausch der Seitenkette?","hint":"Achte auf polare Bindungen und auf die Zahl der C-Atome.",
 "ans":[
 ["Der neue Rest kann Wasserstoffbrücken mit Wasser bilden.",1,"Das O der OH-Gruppe kann Wasserstoffbrücken aufnehmen, die OH-Gruppe kann sie auch spenden."],
 ["Der neue Rest trägt als –CH₂–OH die Ladung −1.",0,"Die gezeichnete OH-Gruppe ist ungeladen. Ein negativ polarisiertes O ist kein einfach negativ geladenes Ion."],
 ["Die Zahl der C-Atome im Rest bleibt gleich.",1,"CH₃ und CH₂–OH enthalten je ein C-Atom."]],"mat":["Austausch im Modell","Alanin (–CH₃) wird durch Serin (–CH₂–OH) ersetzt."],"why":"Beide Seitenketten haben ein C-Atom. Die OH-Gruppe macht den Serinrest polarer und ermöglicht Wasserstoffbrücken mit Wasser.","multi":true},
{"short":"Zwei Stickstoffatome","ask":"Wie korrigierst du die Begründung zur Formel H₂N–CH(CH₂–C(=O)–NH₂)–COOH?","hint":"Vergleiche, woran die beiden N-Atome jeweils gebunden sind.",
 "ans":[
 ["Beide N-Atome gehören zu Amidgruppen.",0,"Das N am zentralen CH ist direkt an ein gesättigtes C-Atom gebunden."],
 ["Im Rest gehört NH₂ zu einer Amidgruppe.",1,"Die Bindung an das Carbonyl-C kennzeichnet das Amid."],
 ["Die Seitenkette enthält eine zweite Carboxygruppe.",0,"An C=O sitzt hier NH₂ statt OH."]],"mat":["Asparagin","Beide NH₂-Gruppen sind Aminogruppen. Deshalb ist der Rest basisch wie bei Lysin.","note"],"why":"Nur die Gruppe am zentralen CH ist hier eine Aminogruppe. Die Carbonsäureamidgruppe im Rest wird unter üblichen wässrigen Bedingungen nicht wie die Aminogruppe der Lysin-Seitenkette protoniert."}
],
A02:[
{"short":"Glycin im Spiegel","ask":"Warum lässt sich das räumliche Modell von Glycin mit seinem Spiegelbild zur Deckung bringen?","hint":"Vergleiche die vier Bindungspartner am CH₂.",
 "ans":[
 ["Alle Atome liegen in einer Ebene.",0,"Am CH₂ sind die vier Bindungen annähernd tetraedrisch angeordnet."],
 ["Am zentralen C sitzen zwei gleiche H-Atome.",1,"Beim Ausrichten dürfen die beiden gleichen H-Atome die Plätze des jeweils anderen einnehmen."],
 ["Die Carboxygruppe enthält zwei O-Atome.",0,"Auch das chirale Alanin besitzt diese Carboxygruppe."]],"mat":["Glycin","H₂N–CH₂–COOH"],"why":"Am zentralen C sind nur drei verschiedene Gruppen gebunden. Die beiden gleichen H-Atome machen die Spiegelbilder hier deckungsgleich."},
{"short":"Zwei Plätze vertauscht","ask":"Wie verhält sich das neue Alaninmodell zum ursprünglichen?","hint":"Prüfe, ob sich die Verknüpfung oder die räumliche Anordnung geändert hat.",
 "ans":[
 ["Es stellt das andere Enantiomer dar.",1,"Eine einzelne Vertauschung kehrt die Konfiguration am einzigen stereogenen Zentrum um."],
 ["Es zeigt dieselbe Form von hinten.",0,"Beim Wechsel des Blickwinkels drehen sich die übrigen Bindungen mit."],
 ["Es zeigt ein Konstitutionsisomer.",0,"Nach wie vor sind alle vier Gruppen an dasselbe C-Atom gebunden."]],"mat":["Modellbau","An einem tetraedrischen C sitzen H, NH₂, COOH und CH₃. Nur H und CH₃ tauschen die Plätze."],"why":"Zwei festgehaltene verschiedene Gruppen legen die Ausrichtung fest. Dann passen H und CH₃ nicht mehr gleichzeitig auf die ursprünglichen Plätze. Die Modelle sind nicht deckungsgleiche Spiegelbilder."},
{"short":"Zwei Zentren","ask":"Welche C-Atome sind in dieser Struktur stereogene Zentren?","hint":"Vergleiche an jedem CH die beiden Kettenrichtungen sowie die zwei übrigen Gruppen.",
 "ans":[
 ["C1 der Carboxygruppe",0,"Dieses C hat drei Bindungspartner und ist trigonal-planar umgeben."],
 ["C2 mit NH₂",1,"H, NH₂, COOH und CH(OH)–CH₃ unterscheiden sich."],
 ["C3 mit OH",1,"Neben H und OH sind CH₃ und CH(NH₂)–COOH gebunden."],
 ["C4 der Methylgruppe",0,"An diesem C sitzen drei gleichartige H-Atome."]],"mat":["Nummerierung ab COOH","HOOC–CH(NH₂)–CH(OH)–CH₃"],"why":"C2 und C3 sind tetraedrisch von jeweils vier verschiedenen Gruppen umgeben. Dass in zwei Richtungen zunächst C folgt, genügt nicht für die Gleichheit der Gruppen.","multi":true},
{"short":"Gleiche Summenformel","ask":"Welcher Befund widerlegt die Aussage?","hint":"Verfolge die Bindungen vom Stickstoff bis zum Carboxyl-C.",
 "ans":[
 ["Beide enthalten gleich viele H-Atome.",0,"Auch Enantiomere haben die gleiche Summenformel."],
 ["Die Carboxygruppe steht in beiden Formeln rechts.",0,"Die Schreibrichtung legt keine räumliche Anordnung fest."],
 ["Die Aminogruppe sitzt an verschiedenen Positionen der Kette.",1,"Der Stickstoff ist einmal mit C2, einmal mit C3 verbunden."]],"mat":["Vergleich","CH₃–CH(NH₂)–COOH und H₂N–CH₂–CH₂–COOH sind Enantiomere.","note"],"why":"Die Verknüpfung unterscheidet sich bereits. Es handelt sich um Konstitutionsisomere. Bei Enantiomeren müsste die Verknüpfung gleich sein."},
{"short":"Passung im Modell","ask":"Welche Folgerung lässt dieses Modell zu?","hint":"Vergleiche, ob sich alle vier Gruppen durch räumliches Drehen gleichzeitig in die passenden Positionen bringen lassen.",
 "ans":[
 ["D-Alanin passt durch Drehen an alle vier Positionen.",0,"Eine Drehung allein führt die Spiegelbilder nicht ineinander über."],
 ["Die Anordnung kann die beiden Formen unterscheiden.",1,"Nur eine Form trifft alle vier vorgegebenen Positionen gleichzeitig."],
 ["D-Alanin kann an keiner Stelle einen Kontakt bilden.",0,"Einzelne Kontakte können trotz fehlender Gesamtpassung möglich sein."]],"mat":["Starre Bindungsstelle","Drei verschiedene Gruppen von L-Alanin treffen genau drei vorgegebene Kontakte. Die vierte Gruppe weist in eine freie Tasche. Alle vier Positionen sind fest vorgegeben."],"why":"Die vier verschiedenen Gruppen von D-Alanin sind spiegelbildlich angeordnet. Bei gleicher Zuordnung aller Gruppen scheitert die vollständige Passung. Die tatsächliche Bindungsstärke liefert das Modell nicht."},
{"short":"Zwei Flaschen, eine Formel","ask":"Welche Aussagen lassen sich allein mit den Etiketten begründen?","hint":"Welche Information würde ein Keil an einer Bindung zusätzlich liefern?",
 "ans":[
 ["Beide Formeln zeigen dieselbe Verknüpfung der Atome.",1,"In beiden Fällen ist das mittlere CH mit NH₂, CH₃ und COOH verbunden."],
 ["Die Proben müssen dasselbe Enantiomer enthalten.",0,"Die Verknüpfung stimmt überein. Die räumliche Anordnung am mittleren C bleibt aber offen."],
 ["Die Proben könnten verschiedene Enantiomere enthalten.",1,"Beide räumlichen Anordnungen passen zu jeder der beiden Formeln."],
 ["Die umgekehrte Schreibweise beweist die Spiegelbildbeziehung.",0,"Du kannst dieselbe Kette von beiden Enden aus aufschreiben, ohne die Konfiguration zu ändern."]],
 "mat":["Je eine reine Alaninform","Probe P · CH₃–CH(NH₂)–COOH<br>Probe Q · HOOC–CH(NH₂)–CH₃"],"why":"Die Schreibweise wechselt nur die Leserichtung. Die Formeln legen die Verknüpfung fest und lassen offen, welches der beiden Enantiomere jeweils vorliegt.","multi":true}
],
A03:[
{"short":"Tiefe im Fischer-Kreuz","ask":"Welche Bindungen zeigen bei dieser Fischer-Projektion auf dich zu?","hint":"Stell dir das Kreuz am tetraedrischen Zentrum räumlich vor.",
 "ans":[
 ["Die Bindung zu H",1,"H steht auf der waagerechten Linie links."],
 ["Die Bindung zu COOH",0,"Die senkrechte Bindung nach oben weist nach hinten."],
 ["Die Bindung zu NH₂",1,"NH₂ steht auf der waagerechten Linie rechts."],
 ["Die Bindung zu CH₃",0,"Die senkrechte Bindung nach unten weist nach hinten."]],"mat":["Alanin","Oben COOH, unten CH₃, links H, rechts NH₂."],"why":"Im Fischer-Kreuz zeigen beide waagerechten Bindungen nach vorn und beide senkrechten nach hinten. Das gilt unabhängig von der D/L-Zuordnung.","multi":true},
{"short":"Serin zuordnen","ask":"Welche Zuordnung ist begründet?","hint":"Kontrolliere zuerst die Lage von COOH und Seitenkette.",
 "ans":[
 ["L-Serin, weil NH₂ in der Ableselage links steht.",1,"Die Carboxygruppe liegt oben und der Rest unten."],
 ["D-Serin, weil H rechts steht.",0,"H steht gegenüber von NH₂. Ein H rechts gehört hier zur L-Form."],
 ["Keine Zuordnung, weil der Drehwinkel fehlt.",0,"Die Projektion liefert die Konfiguration unabhängig vom Drehwinkel."]],"mat":["Fischer-Projektion","Oben COOH, unten CH₂OH, links NH₂, rechts H."],"why":"Bei den hier betrachteten α-Aminosäuren liest du mit COOH oben und R unten ab. Die Aminogruppe links kennzeichnet dann die L-Form."},
{"short":"Auf dem Kopf","ask":"Welche Form zeigt die Zeichnung nach korrekter Ausrichtung?","hint":"Drehe das gesamte Blatt um 180°. Verfolge auch die waagerechten Gruppen.",
 "ans":[
 ["L-Alanin, weil NH₂ vor dem Drehen links steht.",0,"Mit COOH unten liegt noch keine Ableselage vor."],
 ["D-Alanin, weil NH₂ nach dem Drehen rechts steht.",1,"Nach der halben Drehung steht COOH oben und CH₃ unten."],
 ["Keine der beiden Formen, weil COOH unten gezeichnet ist.",0,"Du darfst das ganze Fischer-Kreuz in der Zeichenebene um 180° drehen."]],"mat":["Fischer-Projektion","Oben CH₃, unten COOH, links NH₂, rechts H."],"why":"Die Drehung um 180° vertauscht oben mit unten und links mit rechts. Die Konfiguration bleibt erhalten. In Ableselage steht NH₂ rechts."},
{"short":"Vierteldrehung prüfen","ask":"Welche räumliche Folge hat dieser Schritt, wenn man das neue Kreuz wieder nach Fischer liest?","hint":"Vergleiche die Bedeutung der waagerechten Linien vor und nach der Drehung.",
 "ans":[
 ["Die Konfiguration bleibt gleich, weil alle Gruppen mitwandern.",0,"Beim erneuten Lesen wechseln die waagerechten und senkrechten Bindungen ihre Tiefenrichtung."],
 ["Nur die untere Gruppe wechselt die Tiefenrichtung.",0,"Beide Achsen wechseln ihre Rolle. Das betrifft alle vier Gruppen."],
 ["Das neu gelesene Kreuz zeigt die entgegengesetzte Konfiguration.",1,"Eine Vierteldrehung mit anschließender erneuter Fischer-Deutung kehrt die Konfiguration um."]],"mat":["Aus dem Lösungsweg","Ich drehe das Fischer-Kreuz von Alanin um 90° in der Papierebene. Das ist wie das Drehen des Modells.","note"],"why":"Ein gedrehtes Modell behält seine Konfiguration. Beim erneuten Lesen des um 90° gedrehten Kreuzes deutest du die zuvor nach vorn gerichteten Bindungen als nach hinten gerichtet und umgekehrt. Das entspricht einer Spiegelung."},
{"short":"Zwei Vertauschungen","ask":"Wie prüfst du, ob die neue Projektion dasselbe Alanin darstellt?","hint":"Verfolge die Konfiguration nach jedem Tausch einzeln.",
 "ans":[
 ["Nach dem zweiten Tausch liegt wieder die ursprüngliche Konfiguration vor.",1,"Zwei einzelne Umkehrungen heben sich auf."],
 ["Schon nach dem ersten Tausch ist die Konfiguration unverändert.",0,"H und NH₂ sind verschieden. Ihr einzelner Tausch kehrt die Konfiguration um."],
 ["Nach beiden Tauschschritten liegt die Spiegelform vor.",0,"Der zweite Tausch kehrt auch die zwischenzeitliche Umkehrung wieder um."]],"mat":["Umzeichnen","Am Fischer-Kreuz von Alanin in Ableselage tauschen zuerst H und NH₂ die Plätze, danach COOH und CH₃."],"why":"Die beiden Vertauschungen zusammen entsprechen einer halben Drehung des ganzen Kreuzes. Richte COOH zum Ablesen wieder nach oben aus."}
],
A04:[
{"short":"Blindwert abziehen","ask":"Welchen Drehwinkel ordnest du der gelösten Probe zu?","hint":"Die Messung mit reinem Lösungsmittel gibt den Nullpunkt für die Differenz an.",
 "ans":[
 ["+0,7°",0,"Du hast den negativen Blindwert addiert. Ziehe ihn mit seinem Vorzeichen ab."],
 ["+1,5°",1,"Die Anzeige steigt von −0,4° über null bis +1,1°."],
 ["−1,5°",0,"Dieses Vorzeichen ergibt sich, wenn du Lösung und Blindprobe vertauschst."]],"mat":["Polarimeter","Lösungsmittel −0,4° · Lösung +1,1° · gleiche Küvette"],"why":"Von der Anzeige der Lösung ziehst du die der Blindprobe ab. Der Drehwinkel beträgt +1,1° − (−0,4°) = +1,5°."},
{"short":"Passende Referenz","ask":"Welche Zuordnung ist mit den Daten möglich?","hint":"Vergleiche die korrigierten Winkel unter denselben Messbedingungen.",
 "ans":[
 ["Die Probe ist die D-Form dieser Aminosäure.",1,"Die bekannte L-Form dreht unter diesen Bedingungen entgegengesetzt."],
 ["Die Probe ist die L-Form, weil der Winkel positiv ist.",0,"Das Vorzeichen lässt sich nicht allgemein aus D oder L ableiten."],
 ["Die Probe ist ein Racemat.",0,"Gleiche Anteile der Enantiomere würden hier keine Nettodrehung ergeben."]],"mat":["Zwei reine Enantiomere","Verglichen werden reine Enantiomerenproben derselben Aminosäure bei gleichem pH, gleicher Konzentration, Schichtlänge, Temperatur und Wellenlänge. Korrigierter Winkel der L-Referenz −2,1°, der unbekannten Form +2,1°."],"why":"Gleiche Beträge bei entgegengesetztem Vorzeichen passen bei diesen reinen Vergleichsproben zu den beiden Enantiomeren. Erst die bekannte Referenz erlaubt die Zuordnung."},
{"short":"Doppelte Schichtlänge","ask":"Welchen Winkel erwartest du in der längeren Küvette?","hint":"Vergleiche die Weglängen bei unveränderter Konzentration.",
 "ans":[
 ["−0,4°",0,"Das entspräche der halben Weglänge."],
 ["+1,6°",0,"Eine längere Strecke kehrt die Drehrichtung nicht um."],
 ["−1,6°",1,"Das Licht durchläuft die doppelte Strecke in derselben Lösung."]],"mat":["Verdünnte Lösung","Bei 5 cm misst du nach Nullabgleich −0,8°. Dieselbe Lösung wird unter sonst gleichen Bedingungen bei 10 cm gemessen."],"why":"Im linearen Modell ist der Drehwinkel proportional zur Schichtlänge. Der Faktor 10 cm / 5 cm = 2 liefert 2 · (−0,8°) = −1,6°."},
{"short":"Nullanzeige erklären","ask":"Welche Proben passen zu dieser Beobachtung?","hint":"Unterscheide die Wirkung eines einzelnen Molekültyps von der Gesamtwirkung einer Mischung.",
 "ans":[
 ["Eine Glycinlösung",1,"Glycin ist achiral und trägt hier keine optische Drehung bei."],
 ["Eine Mischung aus gleichen Stoffmengen D- und L-Alanin",1,"Die beiden entgegengesetzten Beiträge gleichen sich im Racemat aus."],
 ["Die reine L-Alanin-Vergleichslösung",0,"Für diese Lösung ist ausdrücklich ein messbarer Drehwinkel angegeben."]],"mat":["Messung nach Nullabgleich","Der Drehwinkel beträgt 0°. Die reinen Alanin-Enantiomere ergeben bei der verwendeten Konzentration messbare, entgegengesetzte Winkel."],"why":"Eine Nullanzeige hat mehrere mögliche Ursachen. Sie kann von achiralen Molekülen stammen oder aus der gegenseitigen Aufhebung zweier Drehbeiträge.","multi":true},
{"short":"Verdünnung beurteilen","ask":"Welcher Einwand trifft den Denkfehler?","hint":"Überlege, ob sich der Anteil der Enantiomere durch Zugabe von reinem Wasser ändert.",
 "ans":[
 ["Wasser halbiert die Schichtlänge in derselben gefüllten Küvette.",0,"Die Küvette legt die Weglänge fest. Die Verdünnung ändert die Konzentration."],
 ["Schon die halbierte Konzentration erklärt den Winkel.",1,"Doppeltes Lösungsvolumen bei gleicher Stoffmenge halbiert die Stoffmengenkonzentration."],
 ["Ein Gemisch aus gleichen Anteilen hätte genau den halben Winkel.",0,"Gleiche Anteile gleich stark entgegengesetzt drehender Formen ergäben null."]],"mat":["Gleiche Messbedingungen, linearer Bereich","Nach dem Verdünnen auf das doppelte Volumen ist der Winkel von +3,0° auf +1,5° gesunken. Also hat sich die Hälfte der Moleküle in die Spiegelform umgewandelt.","note"],"why":"Bei gleicher Schichtlänge ist der Winkel im Modell proportional zur Konzentration. +3,0° / 2 = +1,5°. Eine Umwandlung ist zur Erklärung nicht nötig."},
{"short":"Zweimal dunkel","ask":"Welchen Schluss erlaubt das dunkle Gesichtsfeld?","hint":"Welche Größe liest du am Analysator ab, wenn du das Minimum gefunden hast?",
 "ans":[
 ["Die Probe dreht um 0°, weil beide Minima gleich dunkel sind.",0,"Auch nach einer Drehung der Schwingungsrichtung kannst du den Analysator wieder auf ein Minimum einstellen."],
 ["Für den Drehwinkel fehlen die beiden Skalenstellungen.",1,"Du brauchst die Stellung beim Minimum der Probe und beim benachbarten Minimum des Puffers."],
 ["Die Probe dreht um 90°, weil der Analysator das Licht sperrt.",0,"Die 90° beschreiben die Lage des Filters zur eintreffenden Schwingungsrichtung. Sie geben die Drehung durch die Probe nicht an."]],
 "mat":["Messprotokoll","Mit Puffer und danach mit der Probe habe ich den Analysator jeweils bis zum Helligkeitsminimum gedreht. Beide Male war das Bild gleich dunkel."],"why":"Der Drehwinkel ergibt sich aus der Differenz der Analysatorstellungen bei den beiden benachbarten Minima. Die Helligkeit allein liefert diesen Winkel nicht."}
],
A05:[
{"short":"Zwitterion erkennen","ask":"Welche Schreibweise zeigt ein Glycin-Zwitterion?","hint":"Addiere die Ladungen und prüfe zusätzlich, wo sie sitzen.",
 "ans":[
 ["H₂N–CH₂–COOH",0,"Hier beträgt die Gesamtladung null, aber es fehlen die entgegengesetzt geladenen Gruppen."],
 ["H₃N⁺–CH₂–COO⁻",1,"Ammoniumgruppe und Carboxylatgruppe tragen die beiden entgegengesetzten Ladungen."],
 ["H₃N⁺–CH₂–COOH",0,"Nur die Ammoniumgruppe ist geladen. Das Teilchen ist ein Kation."]],
 "why":"Die Ladungen +1 und −1 ergeben zusammen null. Beide geladenen Gruppen bleiben im Zwitterion erhalten."},
{"short":"Säure zugeben","ask":"Wie reagiert das Glycin-Zwitterion als Base mit H₃O⁺?","hint":"Suche die Gruppe, die noch ein Proton aufnehmen kann.",
 "ans":[
 ["COO⁻ nimmt ein Proton auf, es entsteht COOH.",1,"Die Gesamtladung steigt dadurch auf +1."],
 ["NH₃⁺ gibt ein Proton ab, es entsteht NH₂.",0,"Hier würde Glycin als Säure wirken. Die Zugabe von Säure begünstigt die Gegenrichtung."],
 ["NH₃⁺ nimmt ein weiteres Proton auf.",0,"Der Stickstoff hat schon vier Bindungen und kein freies Elektronenpaar mehr."]],"mat":["Ausgangsform","H₃N⁺–CH₂–COO⁻"],"why":"H₃O⁺ überträgt ein Proton auf die Carboxylatgruppe. Es entstehen H₃N⁺–CH₂–COOH und Wasser."},
{"short":"Saure Lösung","ask":"Welche Glycinform überwiegt bei pH 4,00?","hint":"Vergleiche den pH mit beiden pKₛ-Werten, jeweils für das zugehörige Paar.",
 "ans":[
 ["Das Kation, denn die Lösung ist sauer.",0,"pH 4,00 liegt schon über 2,34. Damit überwiegt das Zwitterion gegenüber dem Kation."],
 ["Das Anion, denn die Carboxygruppe hat ein Proton abgegeben.",0,"Für das Anion müsste zusätzlich NH₃⁺ weitgehend deprotoniert sein. Der pH liegt weit unter 9,60."],
 ["Das Zwitterion, denn der pH liegt zwischen beiden Stufenwerten.",1,"Die erste Protonenabgabe ist begünstigt, die zweite kaum."]],"mat":["Glycin in Wasser","Kation / Zwitterion mit pKₛ₁ = 2,34. Zwitterion / Anion mit pKₛ₂ = 9,60."],"why":"Bei pH 4,00 liegen überwiegend COO⁻ und NH₃⁺ am selben Teilchen vor. Die Angabe „sauer“ allein legt die häufigste Form nicht fest."},
{"short":"Ladungsbilanz mit Rest","ask":"Welche Aussagen passen zum gezeichneten Glutamat-Ion?","hint":"Prüfe auch das vom zentralen CH weiter entfernte Kettenende.",
 "ans":[
 ["Die Seitenkette trägt die Ladung −1.",1,"Die Carboxylatgruppe in der Klammer gehört zum Rest."],
 ["Die Gesamtladung ist null.",0,"Nur die beiden Ladungen am Grundgerüst gleichen sich aus. Das zweite Carboxylat kommt hinzu."],
 ["Die Ladungszahl des ganzen Ions ist −1.",1,"Eine positive und zwei negative Ladungen ergeben insgesamt −1."],
 ["Beide Carboxygruppen liegen deprotoniert vor.",1,"An beiden Kettenenden findest du COO⁻ anstelle von COOH."]],"mat":["Teilchenform","H₃N⁺–CH(CH₂–CH₂–COO⁻)–COO⁻"],"why":"Am Grundgerüst heben sich +1 und −1 in der Summe auf. Mit dem zusätzlichen COO⁻ im Rest ergibt sich +1 − 1 − 1 = −1.","multi":true},
{"short":"Zusammenhalt im Kristall","ask":"Welche Erklärung korrigiert die Vorhersage?","hint":"Betrachte benachbarte Teilchen und die Abstände ihrer geladenen Gruppen.",
 "ans":[
 ["Die Zwitterionen sind im Kristall durch Peptidbindungen verkettet.",0,"Bei der Kristallisation entsteht keine Peptidkette."],
 ["Entgegengesetzt geladene Gruppen benachbarter Zwitterionen ziehen sich an.",1,"Für die Trennung der Teilchen muss diese Anziehung überwunden werden."],
 ["Die Gesamtladung null schließt polare Wechselwirkungen aus.",0,"Eine ausgeglichene Ladungssumme beseitigt die räumlich getrennten Ladungen nicht."]],"mat":["Vermutung","Glycin hat als Zwitterion die Gesamtladung null. Darum sollte festes Glycin leicht verdampfen.","note"],"why":"Im Kristall liegen NH₃⁺- und COO⁻-Gruppen benachbarter Teilchen dicht beieinander. Die starke Anziehung trägt zur geringen Flüchtigkeit bei."},
{"short":"Wasser am Zwitterion","ask":"Wie richten sich Wassermoleküle bevorzugt an den beiden geladenen Gruppen aus?","hint":"Überlege, an welchem Atom im Wassermolekül die Elektronendichte höher ist.",
 "ans":[
 ["Ein H-Atom des Wassers zeigt zu einem O-Atom von –COO⁻.",1,"Die H-Atome des Wassers sind partiell positiv und werden vom Carboxylat angezogen."],
 ["Das O-Atom des Wassers zeigt zu einem H-Atom von –NH₃⁺.",1,"Die partiell negative O-Seite wird von der positiv geladenen Ammoniumgruppe angezogen."],
 ["Die O-Seite des Wassers zeigt bevorzugt zu –COO⁻.",0,"Das O-Atom des Wassers ist partiell negativ. Zum Carboxylat weist bevorzugt die H-Seite."],
 ["Die Nettoladung null verhindert jede bevorzugte Ausrichtung.",0,"Die beiden Gruppen sitzen an verschiedenen Stellen. Ihre Ladungen wirken dort auf benachbarte Wassermoleküle."]],
 "mat":["Glycin in Wasser","H₃N⁺–CH₂–COO⁻"],"why":"Für die Hydratation zählt die Ladung vor Ort. Wasser wendet der Ammoniumgruppe seine O-Seite und dem Carboxylat seine H-Seite zu.","multi":true}
],
A06:[
{"short":"Welche beiden Stufen?","ask":"Welchen pI erhältst du für Lysin im Näherungsmodell?","hint":"Markiere die beiden Übergänge unmittelbar vor und nach der Ladungszahl null.",
 "ans":[
 ["5,57",0,"Die ersten beiden Übergänge schließen die Form mit +1 ein."],
 ["9,74",1,"Die beiden letzten Übergänge führen zur Form mit Ladung null und von ihr weg."],
 ["6,36",0,"Die äußersten Werte sind keine benachbarten Übergänge. Dabei geht die mittlere Stufe verloren."],
 ["7,22",0,"Der Mittelwert aller drei Stufenwerte berücksichtigt auch den Übergang von +2 zu +1. Dieser grenzt nicht an die ungeladene Gesamtform."]],"mat":["Lysin bei steigendem pH","Ladungsfolge +2 → +1 → 0 → −1. Die pKₛ-Werte lauten der Reihe nach 2,18 · 8,95 · 10,53."],"why":"Bei 8,95 erfolgt der Übergang von +1 zu 0, bei 10,53 von 0 zu −1. Der Mittelwert liefert pI ≈ (8,95 + 10,53) / 2 = 9,74."},
{"short":"Startlinie im Gel","ask":"Was erklärt die Beobachtung im vereinfachten Elektrophoresemodell?","hint":"Unterscheide die mittlere Ladung der Probe von der Ladung einzelner Teilchen.",
 "ans":[
 ["Jedes Glycinteilchen ist frei von Ladungen.",0,"Auch das vorherrschende Zwitterion trägt geladene Gruppen."],
 ["Die Teilchen bewegen sich nicht mehr.",0,"Auch ohne gerichtete Wanderung können Teilchen diffundieren."],
 ["Die mittlere Ladung ist null.",1,"Die Beiträge der vorhandenen Kationen und Anionen gleichen sich aus."]],"mat":["Glycin bei pH 5,97","pI = 5,97. Der Schwerpunkt der Spur bleibt bei angelegter Spannung am Start. Eine Strömung tritt nicht auf."],"why":"Am pI fehlt im Modell die gerichtete Nettowanderung. Trotzdem kann sich die Spur durch ungeordnete Bewegung verbreitern."},
{"short":"Zielpole vorhersagen","ask":"Welche Zuordnungen erwartest du im elektrischen Feld bei pH 6,5?","hint":"Unterhalb des pI überwiegt in der Ladungsbilanz der positive Beitrag, oberhalb der negative.",
 "ans":[
 ["Glutaminsäure wandert nach links.",1,"6,5 liegt über 3,22. Die mittlere Ladung ist negativ, die Anode positiv."],
 ["Lysin wandert nach rechts.",1,"6,5 liegt unter 9,74. Die mittlere Ladung ist positiv, die Kathode negativ."],
 ["Beide wandern nach rechts, weil der pH unter 7 liegt.",0,"Die beiden pI unterscheiden sich. Der Neutralpunkt des Wassers ist hier keine gemeinsame Grenze."]],"mat":["Elektrophorese ohne Strömung","Glutaminsäure pI 3,22 · Lysin pI 9,74. Links liegt die Anode (+), rechts die Kathode (−)."],"why":"Der pH liegt zwischen den beiden isoelektrischen Punkten. Im gleichen Puffer tragen die Proben daher im Mittel entgegengesetzte Ladungen und wandern zu verschiedenen Polen.","multi":true},
{"short":"Richtung umkehren","ask":"Bei welcher Änderung wechselt die Glycinspur im Modell ihren Zielpol?","hint":"Suche eine Änderung, bei der der pH den pI überschreitet.",
 "ans":[
 ["Den Puffer durch einen mit pH 8,0 ersetzen.",1,"Jetzt liegt der pH über dem pI. Die mittlere Ladung wird negativ."],
 ["Die angelegte Spannung bei gleicher Polung erhöhen.",0,"Die Feldrichtung und das Vorzeichen der mittleren Ladung bleiben gleich."],
 ["Den pH auf 5,97 einstellen.",0,"Am pI entfällt die Nettowanderung. Für einen Richtungswechsel musst du die Grenze überschreiten."]],"mat":["Ausgangslage","Glycin bei pH 4,0 · pI 5,97 · Polung fest · keine Strömung"],"why":"Anfangs wandert Glycin zur Kathode. Erst oberhalb von 5,97 wechselt das Vorzeichen der mittleren Ladung. Dann ist die Anode das Ziel."},
{"short":"Spur deuten","ask":"Welche Aussage folgt aus dieser einen Messung?","hint":"Überlege, welche mittlere Ladung zur Wanderung an den Pluspol passt.",
 "ans":[
 ["Der pI beträgt genau 8,0.",0,"Dann wäre im Modell keine gerichtete Wanderung zu erwarten."],
 ["Der pI liegt über 8,0.",0,"Dann wäre die Probe im Mittel positiv und wanderte zum Minuspol."],
 ["Der pI liegt unter 8,0.",1,"Die Anode zieht die im Mittel negativ geladene Probe an."]],"mat":["Unbekannte Aminosäure","Bei pH 8,0 wandert die Probe ohne Strömung zur Anode (+)."],"why":"Aus dem Zielpol folgt das Vorzeichen der mittleren Ladung. Für einen genaueren pI brauchst du weitere Messungen bei verändertem pH."},
{"short":"Die häufigste Form","ask":"Wohin wandert der Schwerpunkt der Glycinspur im elektrischen Feld ohne Strömung?","hint":"Verrechne die Ladungen der drei Formen. Wie viel trägt jedes Zwitterion zur Summe bei?",
 "ans":[
 ["Er bleibt am Start, weil die Zwitterionen überwiegen.",0,"Die Zwitterionen tragen null zur Summe bei. Für einen Stillstand müssten sich die Ladungen der übrigen Formen ausgleichen."],
 ["Zur Kathode (−), weil die Zwitterionen eine positive Gruppe tragen.",0,"Die positive und die negative Gruppe eines Zwitterions bleiben miteinander verbunden. Zusammen tragen sie keine Nettoladung bei."],
 ["Zur Anode (+), weil es mehr Anionen als Kationen gibt.",1,"Auf jede positive Elementarladung der Kationen kommen vier negative der Anionen."]],
 "mat":["Gepufferte Lösung","Fast alle Glycinteilchen sind Zwitterionen. Unter den übrigen kommen auf ein Glycin-Kation (+1) vier Glycin-Anionen (−1)."],"why":"Ein Kation und vier Anionen ergeben zusammen +1 − 4 = −3. Die vielen Zwitterionen machen den Betrag der mittleren Ladung klein, ihr Vorzeichen bleibt negativ. Die Spur wandert zur Anode (+)."}
],
A07:[
{"short":"Erste Stufe bilanzieren","ask":"Wie viel Natronlauge entspricht im Ansatz S formal der zugesetzten Salzsäure?","hint":"Rechne 0,100 mol/L in mmol/mL um und nutze das Verhältnis 1 zu 1.",
 "ans":[
 ["10,0 mL",0,"Diese Portion liefert nur 1,00 mmol OH⁻. Das ist die Hälfte der gesuchten Menge."],
 ["20,0 mL",1,"20,0 mL liefern 2,00 mmol OH⁻ und gleichen die zugegebene HCl formal aus."],
 ["40,0 mL",0,"4,00 mmol OH⁻ entsprechen der Bilanz bis zur zweiten Stufe."]],"mat":["Ansatz S","2,00 mmol Glycin und 2,00 mmol HCl in insgesamt 20,00 mL Lösung. Titriert wird mit NaOH der Konzentration 0,100 mol/L."],"why":"Die erste Stufe verlangt formal 2,00 mmol OH⁻. Mit V = n / c erhältst du 2,00 mmol / (0,100 mmol/mL) = 20,0 mL. Der pH muss dabei nicht 7 betragen."},
{"short":"Flacher Kurvenabschnitt","ask":"Welches Paar erklärt den kleinen pH-Anstieg bei weiterer Zugabe von Natronlauge?","hint":"Vergleiche die Messwerte mit den beiden Stufenwerten.",
 "ans":[
 ["Zwitterion und Anion",1,"Nahe dem zweiten pKₛ kommen beide Formen in ähnlicher Menge vor."],
 ["Kation und Zwitterion",0,"Dieses Paar puffert nahe dem ersten pKₛ von 2,34."],
 ["Kation und Anion",0,"Diese Formen unterscheiden sich um zwei Protonen. Sie bilden kein korrespondierendes Paar."]],"mat":["Glycin mit NaOH","29,0 mL → pH 9,51 · 30,0 mL → pH 9,60. Die pKₛ-Werte liegen bei 2,34 und 9,60."],"why":"In der Nähe von pH 9,60 kann das Zwitterion zugegebenes OH⁻ durch Protonenabgabe abfangen. Dabei entsteht mehr Anion und der pH steigt nur wenig."},
{"short":"Puffer in beide Richtungen","ask":"Welche Reaktionen erklären die Wirkung kleiner Säure- und Basenzugaben?","hint":"Überlege, welches Teilchen jeweils ein Proton aufnehmen und welches eines abgeben kann.",
 "ans":[
 ["G⁻ + H₃O⁺ → HG + H₂O",1,"G⁻ nimmt ein Proton auf und verbraucht damit zugegebene Oxonium-Ionen."],
 ["HG + OH⁻ → G⁻ + H₂O",1,"HG überträgt ein Proton auf Hydroxid-Ionen."],
 ["G⁻ + OH⁻ → HG + H₂O",0,"Zwei negative Ladungen würden verschwinden. Außerdem fehlt eine Protonenquelle zur Bildung von HG."]],"mat":["Paar der zweiten Stufe","HG = H₃N⁺–CH₂–COO⁻ und G⁻ = H₂N–CH₂–COO⁻ sind beide reichlich vorhanden."],"why":"Das Anion fängt Säure ab, das Zwitterion Base. Die Konzentrationen der Partner ändern sich dabei, sodass auch der pH etwas variiert.","multi":true},
{"short":"Halbes Volumen prüfen","ask":"Welcher Messpunkt passt im Konzentrationsmodell zu gleichen Konzentrationen von Kation und Zwitterion?","hint":"Bei einem Verhältnis von 1 ist der Logarithmusterm in der Puffergleichung null.",
 "ans":[
 ["10,00 mL, weil das Volumen genau halbiert ist.",0,"Die formale Stoffmengenbilanz berücksichtigt die freien H₃O⁺-Ionen nicht vollständig. Hier ist pH größer als pKₛ₁."],
 ["8,69 mL, weil pH und pKₛ₁ übereinstimmen.",1,"Das Konzentrationsverhältnis von Zwitterion zu Kation beträgt dann 1."],
 ["20,00 mL, weil die erste Stufe bilanziert ist.",0,"Am ersten Äquivalenzpunkt überwiegt bereits das Zwitterion deutlich."]],"mat":["Erste Stufe im angesäuerten Ansatz","pKₛ₁ = 2,34. Das Modell liefert 8,69 mL → pH 2,34 und 10,00 mL → pH 2,44. Der erste formale Äquivalenzpunkt liegt bei 20,00 mL."],"why":"Für das erste Paar gilt pH = pKₛ₁ + lg(c(Zwitterion) / c(Kation)). Bei gleichen Konzentrationen ist der pH 2,34. In diesem Ansatz liegt der Punkt vor dem halben Äquivalenzvolumen."},
{"short":"Pufferreserven vergleichen","ask":"Welche Probe kann bis zur gleichen kleinen pH-Änderung mehr zugesetzte Säure abfangen?","hint":"Vergleiche die verfügbaren Stoffmengen der protonenaufnehmenden Form.",
 "ans":[
 ["Q, weil dort weniger Zwitterion nachgebildet werden muss.",0,"Bei der Säurezugabe verbrauchst du Anion. Davon hat Q weniger."],
 ["Beide gleich viel, weil der pH gleich ist.",0,"Der pH erfasst hier das Verhältnis, nicht die vorhandenen Mengen."],
 ["P, weil dort mehr Anion zur Protonenaufnahme vorliegt.",1,"Die größere Stoffmenge macht bei gleicher Säurezugabe die relative Änderung kleiner."]],"mat":["Zwei Glycinpuffer bei pH 9,60","Gleiches Volumen, gleiches Verhältnis von Zwitterion zu Anion. In P sind je 2,0 mmol beider Formen, in Q je 0,5 mmol vorhanden. Betrachte das ideale Puffermodell."],"why":"P enthält viermal so viel Anion und viermal so viel Zwitterion wie Q. Bei gleicher Zugabe ändert sich das Verhältnis in P weniger. Deshalb hat P die größere Pufferkapazität."},
{"short":"Gleiche Laugenzugabe","ask":"Welche Glycinform überwiegt nach der Zugabe jeweils?","hint":"Welche Stoffmenge an OH⁻ wird in jedem Ansatz formal zum Ausgleich der Salzsäure benötigt?",
 "ans":[
 ["In beiden Ansätzen das Zwitterion.",0,"In P fehlt die zugesetzte Säure. Dort kann die Lauge gleich das Zwitterion zum Anion umsetzen."],
 ["In P das Anion, in Q das Zwitterion.",1,"In P reicht die Lauge für die Umsetzung zum Anion. In Q gleicht sie formal die zugesetzte Salzsäure aus."],
 ["In P das Zwitterion, in Q das Anion.",0,"Die zusätzliche Säure in Q liefert Protonen. Um bis zum Anion zu gelangen, braucht Q deshalb mehr Lauge als P."]],
 "mat":["Zwei Ansätze bei 25 °C","P · 1,00 mmol Glycin in Wasser<br>Q · 1,00 mmol Glycin mit 1,00 mmol HCl in Wasser<br>Beide Ansätze haben je 10,0 mL. Zu jedem kommen 10,0 mL Natronlauge mit c = 0,100 mol/L."],"why":"Je 10,0 mL Lauge liefern 1,00 mmol OH⁻. In P überwiegt anfangs das Zwitterion und danach das Anion. In Q ist mit dieser Zugabe erst die zugesetzte Säure formal ausgeglichen. Dort überwiegt jetzt das Zwitterion."}
],
A08:[
{"short":"Bindung finden","ask":"Welche Bindung wird bei der Hydrolyse dieses Dipeptids gespalten?","hint":"Suche den Stickstoff direkt neben einem Carbonyl-C.",
 "ans":[
 ["H₂N–CH₂ am linken Ende",0,"Diese Bindung gehört zum Grundgerüst von Glycin und bleibt erhalten."],
 ["C(=O)–NH zwischen den beiden Resten",1,"Diese C–N-Bindung verknüpft den Glycinrest mit dem Alaninrest."],
 ["NH–CH(CH₃) im Alaninrest",0,"Damit würdest du die Verbindung des Stickstoffs zum zentralen CH des Alanins trennen."]],"mat":["Gly–Ala","H₂N–CH₂–C(=O)–NH–CH(CH₃)–COOH"],"why":"Die Peptidbindung ist die C–N-Bindung der Amidgruppe zwischen den Resten. Ihre Spaltung liefert hier nach Ergänzung aus Wasser wieder Glycin und Alanin."},
{"short":"Wasser zuordnen","ask":"Welche Atome ordnest du dem abgespaltenen Wasser in der formalen Kondensationsbilanz für Ala–Gly zu?","hint":"Lies die Sequenz vom Aminoende aus. Wessen Carboxygruppe stellt das Carbonyl-C der neuen Bindung?",
 "ans":[
 ["Die OH-Gruppe aus der Carboxygruppe von Alanin",1,"Das Carbonyl-C von Alanin verbindet sich mit dem N von Glycin."],
 ["Ein H-Atom der Aminogruppe von Glycin",1,"Die Aminogruppe des zweiten Bausteins wird zu –NH– in der Peptidgruppe."],
 ["Das Carbonyl-O der Carboxygruppe von Alanin",0,"Dieses O bleibt in der dargestellten Bilanz Teil der Carbonylgruppe."],
 ["Die OH-Gruppe aus der Carboxygruppe von Glycin",0,"Die Carboxygruppe von Glycin bleibt am Ende von Ala–Gly erhalten."]],"mat":["Edukte in ungeladener Schreibweise","Alanin H₂N–CH(CH₃)–COOH und Glycin H₂N–CH₂–COOH"],"why":"Ala liefert formal OH, Gly liefert H. Zusammen ergeben sie H₂O. Diese Zuordnung bilanziert die Reaktion, ohne einen Ablauf in Einzelschritten festzulegen.","multi":true},
{"short":"Vollständig spalten","ask":"Wie viel Wasser wird für die vollständige Hydrolyse von 0,40 mmol eines linearen Pentapeptids verbraucht?","hint":"Zähle die Verbindungen zwischen fünf aufeinanderfolgenden Resten. Es gibt keine Quervernetzung.",
 "ans":[
 ["2,00 mmol",0,"Du hast mit fünf Resten multipliziert. Wasser wird pro gespaltener Bindung verbraucht."],
 ["0,40 mmol",0,"Das reichte nur für eine Spaltung pro Kette."],
 ["1,60 mmol",1,"Vier Bindungen pro Kette erfordern die vierfache Stoffmenge Wasser."]],
 "why":"Fünf Reste bilden eine offene Kette mit vier Peptidbindungen. Jede Spaltung verbraucht ein Wassermolekül. Somit gilt n(H₂O) = 4 · 0,40 mmol = 1,60 mmol."},
{"short":"Nur eine Schnittstelle","ask":"Welche Produkte entstehen in diesem Versuch?","hint":"Markiere die Schnittstelle, ohne die Reihenfolge der Reste zu ändern.",
 "ans":[
 ["Ser, Gly, Ala und Val",0,"Für vier einzelne Aminosäuren müssten alle drei Peptidbindungen gespalten werden."],
 ["Ser–Gly und Ala–Val",1,"Gly erhält ein neues Carboxyende und Ala ein neues Aminoende."],
 ["Gly–Ser und Val–Ala",0,"Die Spaltung dreht die Richtung der beiden verbleibenden Stücke nicht um."],
 ["Ser–Gly–Ala und Val",0,"Dazu müsstest du die Bindung zwischen Ala und Val spalten."]],"mat":["Selektive Hydrolyse","Ser–Gly–Ala–Val wird ausschließlich zwischen Gly und Ala gespalten."],"why":"Die beiden äußeren Peptidbindungen bleiben erhalten. Die Hydrolyse der mittleren Bindung liefert zwei Dipeptide."},
{"short":"Drehbarkeit erklären","ask":"Welche Aussage passt zur gemessenen Verkürzung und zum Bindungsmodell?","hint":"Überlege, wie das freie Elektronenpaar des Amid-N zur Bindung beitragen kann.",
 "ans":[
 ["Die Bindung wechselt laufend zwischen Einfach- und Doppelbindung.",0,"Die Grenzformeln sind keine zeitlich wechselnden Teilchen."],
 ["Die C–N-Bindung besitzt partiellen Doppelbindungscharakter.",1,"Die Delokalisierung trägt zur Verkürzung bei und erschwert die Drehung."],
 ["Die kürzere Bindung erlaubt freie Drehung der Peptidgruppe.",0,"Beim Verdrehen geht ein Teil der für die Delokalisierung nötigen Überlappung verloren."]],"mat":["Vergleichswerte","C–N im Amin etwa 147 pm, C–N in der Peptidgruppe etwa 132 pm."],"why":"Die Elektronen sind über O, C und N der Peptidgruppe verteilt. Das erklärt die kürzere C–N-Bindung und ihre eingeschränkte Drehbarkeit. Eine reine Doppelbindung folgt aus dem Messwert nicht."},
{"short":"Vom Reaktionsschema zum Versuch","ask":"Was lässt sich aus dieser Bilanz für den Versuch ableiten?","hint":"Überlege, welche Information über den Reaktionsverlauf in einer ausgeglichenen Gleichung steckt.",
 "ans":[
 ["Beim Mischen entsteht sofort viel Gly–Ala, weil die Bilanz stimmt.",0,"Eine ausgeglichene Atombilanz sagt nichts darüber aus, wie schnell die Peptidbindung entsteht."],
 ["Die Bilanz passt, doch beim Mischen entsteht kaum Gly–Ala.",1,"In Wasser sind die freien Aminosäuren bei pH 7 überwiegend als Zwitterionen vorhanden. Eine Aktivierung fehlt."],
 ["Die Bilanz ist falsch, weil in Wasser nur Hydrolyse möglich ist.",0,"Wasser als Lösungsmittel verbietet eine Kondensation nicht. Die Atome sind auf beiden Seiten korrekt bilanziert."]],
 "mat":["Formale Bilanz","Gly + Ala → Gly–Ala + H₂O<br>Glycin und Alanin werden in Wasser bei pH 7 und Raumtemperatur ohne weitere Zusätze kurz gemischt."],"why":"Die Bilanz vergleicht freie Bausteine und Dipeptid. Bei pH 7 liegen überwiegend Zwitterionen vor. Dem protonierten Amino-N fehlt das freie Elektronenpaar für den Angriff. Einfaches Mischen liefert kaum Dipeptid."},
{"short":"Neue Enden nach dem Schnitt","ask":"Welche Gruppen entstehen an der Schnittstelle? Verwende ungeladene Bilanzformeln.","hint":"Ordne das Carbonyl-C und das N der gespaltenen Bindung den beiden Resten zu.",
 "ans":[
 ["Eine Carboxygruppe am Alaninrest.",1,"Das Carbonyl-C von Ala erhält formal OH und bildet das neue C-Ende."],
 ["Eine Aminogruppe am Alaninrest.",0,"Das N von Ala bleibt mit dem vorausgehenden Gly verknüpft."],
 ["Eine Carboxygruppe am Serinrest.",0,"Das Carbonyl-C von Ser bleibt mit dem nachfolgenden Gly verknüpft."],
 ["Eine Aminogruppe am Serinrest.",1,"Das N von Ser erhält formal ein H und bildet das neue N-Ende."]],
 "mat":["Hydrolyse","Gly–Ala–Ser–Gly wird nur zwischen Ala und Ser gespalten. Die Sequenz verläuft vom N- zum C-Ende."],"why":"Aus der Gruppe –C(=O)–NH– entstehen mit H₂O formal –COOH am Ende von Gly–Ala und –NH₂ am Anfang von Ser–Gly.","multi":true}
],
A09:[
{"short":"Sequenz ablesen","ask":"Welche Sequenz gehört zu dieser Struktur?","hint":"Beginne am freien Aminoende. Die Reste von Gly, Ala und Ser sind H, CH₃ und CH₂OH.",
 "ans":[
 ["Ala–Gly–Ser",0,"Du hast am freien Carboxyende begonnen. Hier liegt das Aminoende rechts."],
 ["Ser–Gly–Ala",1,"Vom rechten Ende aus findest du nacheinander CH₂OH, H und CH₃ als Seitenketten."],
 ["Ser–Ala–Gly",0,"Das mittlere CH₂ trägt als Rest H und gehört zu Glycin."],
 ["Gly–Ala–Ser",0,"Glycin liegt zwischen den beiden anderen Resten. Sein N ist in einer Peptidgruppe gebunden."]],"mat":["Struktur vom Carboxyende aus","HOOC–CH(CH₃)–NH–C(=O)–CH₂–NH–C(=O)–CH(CH₂OH)–NH₂"],"why":"Sequenzen werden vom N- zum C-Terminus angegeben. Die Zeichnung beginnt links mit dem C-Terminus, also liest du hier von rechts nach links."},
{"short":"Ende oder Seitenkette?","ask":"Welche Gruppen gehören zu den freien Enden des Peptidrückgrats?","hint":"Verfolge die Hauptkette durch die Peptidgruppe. Die Klammern markieren Seitenketten.",
 "ans":[
 ["Das NH₂ direkt am zentralen CH von Lys",1,"Dort beginnt das Peptidrückgrat."],
 ["Das NH₂ nach den vier CH₂-Gruppen",0,"Diese Aminogruppe gehört zur Lysin-Seitenkette. Sie ist kein zweiter N-Terminus."],
 ["Das COOH am Glycinrest",1,"Hier endet das Rückgrat mit der freien Carboxygruppe."],
 ["Das NH zwischen C=O und CH₂",0,"Dieser Stickstoff sitzt in der Peptidgruppe und gehört nicht zu einer freien Aminogruppe."]],"mat":["Lys–Gly, ungeladene Schreibweise","H₂N–CH((CH₂)₄–NH₂)–C(=O)–NH–CH₂–COOH"],"why":"Eine unverzweigte offene Kette hat einen N- und einen C-Terminus. Eine zusätzliche Aminogruppe im Rest ändert die Zahl der Kettenenden nicht.","multi":true},
{"short":"Ladung am Peptid","ask":"Welche Ladungszahl hat das dargestellte Teilchen?","hint":"Erstelle je einen Summanden für die beiden Enden und die geladene Seitenkette.",
 "ans":[
 ["0",0,"Die Endladungen gleichen sich aus. Das Carboxylat in der Seitenkette trägt zusätzlich −1."],
 ["−2",0,"Beide Carboxylate sind negativ, aber das Aminoende ist positiv."],
 ["−1",1,"Die drei Beiträge ergeben +1 − 1 − 1."]],"mat":["Gly–Glu","H₃N⁺–CH₂–C(=O)–NH–CH(CH₂–CH₂–COO⁻)–COO⁻"],"why":"Das NH der Peptidgruppe ist hier ungeladen. Übrig bleiben das positive Aminoende und zwei Carboxylatgruppen. Zusammen ergibt das −1."},
{"short":"Reihenfolge nachweisen","ask":"Warum reicht die vollständige Hydrolyse für diesen Schluss nicht aus?","hint":"Welche Information geht beim Spalten aller Peptidbindungen verloren?",
 "ans":[
 ["Ser–Gly würde dieselben Aminosäuren im selben Verhältnis liefern.",1,"Die Analyse liefert die Zusammensetzung, aber keinen Hinweis auf das ursprüngliche Aminoende."],
 ["Gly–Ser würde bei der Hydrolyse doppelt so viel Glycin wie Serin liefern.",0,"Das Dipeptid enthält von jeder Sorte genau einen Rest."],
 ["Gly–Ser und Ser–Gly sind zwei Schreibweisen derselben Verbindung.",0,"Bei umgekehrter Sequenz gehören die freien Endgruppen zu anderen Bausteinen."]],"mat":["Analyse eines Dipeptids","Wir finden Glycin und Serin zu gleichen Stoffmengen. Das ursprüngliche Dipeptid war also Gly–Ser.","note"],"why":"Beide Sequenzen sind mit dem Befund vereinbar. Für eine eindeutige Zuordnung könntest du vor der Hydrolyse den N-terminalen Rest markieren und anschließend identifizieren."},
{"short":"Austausch im Rest","ask":"Wie verändert sich die Ladungszahl des Peptids durch den Austausch?","hint":"Bestimme zuerst die Ladung des alten und des neuen Rests. Bilde dann neu minus alt.",
 "ans":[
 ["Sie steigt um 1.",0,"Du berücksichtigst nur das neue NH₃⁺. Auch die alte negative Ladung entfällt."],
 ["Sie steigt um 2.",1,"Aus −1 wird +1. Die Differenz beträgt +2."],
 ["Sie bleibt gleich.",0,"Entgegengesetzte Ladungen würden sich nur bei gleichzeitigem Vorliegen aufheben. Hier wird eine ersetzt."]],"mat":["Modell bei festem pH","In Gly–Glu–Ala wird Glu mit –CH₂–CH₂–COO⁻ durch Lys mit –(CH₂)₄–NH₃⁺ ersetzt. Die Endgruppen bleiben gleich geladen."],"why":"Da alle übrigen Ladungen gleich bleiben, genügt der Vergleich der Seitenketten. Die Änderung beträgt +1 − (−1) = +2."},
{"short":"Zwei verschiedene Aminogruppen","ask":"Welche Gruppen tragen bei pH 9,2 in der häufigsten Form von Lys–Gly eine Ladung?","hint":"Vergleiche bei jeder Gruppe den pH mit ihrem eigenen pKₛ-Wert.",
 "ans":[
 ["Das N-Ende als –NH₃⁺.",0,"Der pH liegt über 8,0. Am N-Ende überwiegt daher –NH₂."],
 ["Die Lysin-Seitenkette als –NH₃⁺.",1,"Der pH liegt unter 10,4. Die Ammoniumgruppe der Seitenkette behält überwiegend ihr Proton."],
 ["Das C-Ende als –COO⁻.",1,"Der pH liegt deutlich über 3,7. Die Carboxygruppe hat überwiegend ein Proton abgegeben."]],
 "mat":["Vereinfachtes Modell","Unabhängige Gruppen mit folgenden pKₛ-Werten<br>N-Ende · 8,0<br>Lysin-Seitenkette · 10,4<br>C-Ende · 3,7<br>Die Peptidgruppe bleibt neutral."],"why":"Der pH liegt zwischen den beiden pKₛ-Werten der Ammoniumgruppen. Am N-Ende überwiegt –NH₂, in der Seitenkette –NH₃⁺. Zusammen mit –COO⁻ am C-Ende ergibt sich für diese Form die Nettoladung null.","multi":true}
],
A10:[
{"short":"Lokale Faltung","ask":"Zu welcher Strukturebene gehört die beschriebene Anordnung?","hint":"Unterscheide die regelmäßige lokale Form von der gesamten räumlichen Faltung.",
 "ans":[
 ["Primärstruktur",0,"Diese Ebene beschreibt die Reihenfolge der Aminosäurereste."],
 ["Sekundärstruktur",1,"Die Helix ist eine regelmäßig wiederkehrende lokale Anordnung des Rückgrats."],
 ["Quartärstruktur",0,"Für diese Ebene müssten mehrere Polypeptidketten zu einer Einheit zusammenlagern."]],"mat":["Modellausschnitt","Ein Abschnitt einer Kette windet sich zu einer α-Helix. Wasserstoffbrücken verbinden C=O und N–H des Rückgrats."],"why":"α-Helix und β-Faltblatt sind Elemente der Sekundärstruktur. Wasserstoffbrücken zwischen Peptidgruppen stabilisieren diese Anordnungen."},
{"short":"Eine oder mehrere Ketten?","ask":"Welcher Befund belegt eine Quartärstruktur?","hint":"Zähle eigenständige Polypeptidketten und prüfe, ob sie eine gemeinsame Einheit bilden.",
 "ans":[
 ["Zwei gefaltete Ketten bilden zusammen ein funktionsfähiges Protein.",1,"Die räumliche Zuordnung mehrerer Untereinheiten ist hier belegt."],
 ["Eine einzelne Kette enthält vier α-Helices.",0,"Die Anzahl der Helices ist kein Maß für die Zahl der Untereinheiten."],
 ["Zwei entfernte Abschnitte einer Kette berühren sich.",0,"Ein Kontakt innerhalb derselben gefalteten Kette betrifft hier die Tertiärstruktur."]],
 "why":"Für eine Quartärstruktur müssen mehrere Ketten zusammengehören. Auch eine einzelne Kette kann viele Helices und räumlich benachbarte Abschnitte besitzen."},
{"short":"Kontakt zwischen Resten","ask":"Welche Kontakte können die gefaltete Kette unter den genannten Bedingungen stabilisieren?","hint":"Vergleiche Ladungsvorzeichen und die Möglichkeiten zur Bildung von Wasserstoffbrücken.",
 "ans":[
 ["–NH₃⁺ und –COO⁻ durch elektrostatische Anziehung",1,"Entgegengesetzte Ladungen können eine Salzbrücke bilden."],
 ["–OH und ein Carbonyl-O durch eine Wasserstoffbrücke",1,"Das OH liefert den gebundenen Wasserstoff und das Carbonyl-O ein freies Elektronenpaar."],
 ["Zwei –COO⁻ durch unmittelbare elektrostatische Anziehung",0,"Die gleichnamigen Ladungen stoßen einander ab."],
 ["Zwei –CH₃ durch eine Wasserstoffbrücke",0,"Das H an einem Methyl-C ist hier nicht ausreichend polar gebunden."]],"mat":["Im Proteinmodell","Die genannten Gruppen liegen jeweils nahe genug und sind für einen direkten Kontakt günstig ausgerichtet."],"why":"Die räumliche Nähe allein genügt nicht. Bei einer Salzbrücke müssen die Ladungen zusammenpassen, bei einer Wasserstoffbrücke braucht es geeignete Donor- und Akzeptorgruppen.","multi":true},
{"short":"Schwefelbrücke einordnen","ask":"Welche Beschreibung korrigiert die Notiz?","hint":"Prüfe, welche Atome durch den Strich zwischen den beiden S-Atomen verbunden sind.",
 "ans":[
 ["Es ist eine Peptidbindung zwischen den beiden Seitenketten.",0,"Eine Peptidbindung enthält die Verknüpfung von Carbonyl-C und N."],
 ["Es ist eine Salzbrücke zwischen S⁺ und S⁻.",0,"Die dargestellten Schwefelatome tragen keine solchen Formalladungen."],
 ["Es ist eine kovalente Disulfidbrücke innerhalb der Kette.",1,"Die beiden S-Atome teilen sich ein bindendes Elektronenpaar."]],"mat":["Zwei Cysteinreste derselben Kette","Die Brücke –CH₂–S–S–CH₂– ist eine Wasserstoffbrücke zwischen den Resten.","note"],"why":"Die S–S-Bindung verknüpft zwei Seitenketten kovalent. Innerhalb derselben Kette kann sie die Tertiärstruktur stabilisieren."},
{"short":"Protein im Wasser","ask":"Welche Vorhersage ist für ein kompaktes, wasserlösliches Protein plausibel?","hint":"Vergleiche den Wasserkontakt unpolarer und geladener Seitenketten.",
 "ans":[
 ["Die geladene Gruppe passt eher an I, der Methylrest eher an II.",1,"Wasser kann die Ladung günstig umgeben, während der unpolare Rest im Inneren weniger Wasser berührt."],
 ["Der Methylrest passt eher an I, weil er mit Wasser starke Wasserstoffbrücken bildet.",0,"Eine Methylgruppe bietet hier keine geeignete polare Gruppe dafür."],
 ["Die geladene Gruppe passt eher an II, weil Wasser Ionen abstößt.",0,"Polare Wassermoleküle können sich an einer Ladung ausrichten und diese stabilisieren."]],"mat":["Zwei mögliche Positionen","Position I liegt an der Oberfläche im Wasser. Position II liegt im unpolaren Inneren. Zur Wahl stehen –CH₃ und –(CH₂)₄–NH₃⁺."],"why":"Häufig liegen unpolare Reste im Inneren, geladene Gruppen eher außen. Die Verteilung ist eine Tendenz. Weitere Kontakte im Protein können einzelne Positionen beeinflussen."},
{"short":"Im Raum benachbart","ask":"Welche Aussagen passen zum Modell?","hint":"Unterscheide die Reihenfolge entlang der Kette von der Anordnung im Raum.",
 "ans":[
 ["Die beiden Abschnitte können ein β-Faltblatt bilden.",1,"Wasserstoffbrücken zwischen den Rückgraten benachbarter gestreckter Stränge stabilisieren ein β-Faltblatt."],
 ["Die Abschnitte gehören zu zwei Untereinheiten.",0,"Beide liegen in derselben durchgehenden Kette. Zwei Stränge bedeuten hier keine zwei Untereinheiten."],
 ["An der Kontaktstelle entsteht eine neue Peptidbindung.",0,"Eine Wasserstoffbrücke zwischen C=O und H–N ist keine kovalente Verknüpfung der beiden Abschnitte."],
 ["Die Faltung bringt in der Sequenz entfernte Reste zusammen.",1,"Zwischen den Abschnitten liegen viele weitere Reste. Die Kette kann sich so falten, dass sich die Abschnitte berühren."]],
 "mat":["Eine einzelne Polypeptidkette","Die Reste 5 bis 9 und 52 bis 56 bilden zwei gestreckte, nebeneinanderliegende Stränge. Zwischen ihren Rückgraten verlaufen mehrere Wasserstoffbrücken."],"why":"Die Nummern geben die Reihenfolge an. Durch die Faltung können weit getrennte Abschnitte derselben Kette nebeneinanderliegen und über Wasserstoffbrücken ein β-Faltblatt bilden.","multi":true},
{"short":"Eine Lücke in der Helix","ask":"Welche Wasserstoffbrücke kann nach dem Austausch eines Restes durch Prolin an Position 14 nicht mehr entstehen?","hint":"Prüfe, welche Gruppe an Position 14 das H-Atom für die jeweilige Brücke liefern müsste.",
 "ans":[
 ["C=O von Rest 14 mit H–N von Rest 18.",0,"Prolin besitzt weiterhin ein Carbonyl-O. Es könnte bei geeigneter Geometrie eine Wasserstoffbrücke annehmen."],
 ["C=O von Rest 10 mit H–N von Rest 14.",1,"Für diese Brücke müsste am Peptid-N von Prolin ein H-Atom sitzen."],
 ["C=O von Rest 11 mit H–N von Rest 15.",0,"Die beteiligten Gruppen bleiben vorhanden. Ob sie räumlich noch passen, lässt sich aus dem Austausch allein nicht ableiten."]],
 "mat":["α-Helix im Modell","Das Carbonyl-O von Rest i bildet eine Wasserstoffbrücke mit H–N von Rest i + 4. Beim inneren Prolinrest fehlt das H am Peptid-N. Prüfe nur, welche Gruppen vorhanden sind."],"why":"Rest 14 stellt weiterhin ein Carbonyl-O bereit. Als Partner für das Carbonyl-O von Rest 10 fehlt ihm jedoch die N–H-Gruppe."}
],
A11:[
{"short":"Aktivität nach Erwärmung","ask":"Welche Schlussfolgerung stützen die Daten am besten?","hint":"Beachte, bei welcher Temperatur die Aktivität tatsächlich gemessen wurde.",
 "ans":[
 ["Der Unterschied entsteht nur durch die höhere Temperatur während der Messung.",0,"Beide Aktivitätsmessungen fanden nach dem Temperaturausgleich bei 25 °C statt."],
 ["Die Vorbehandlung hat die Funktion beeinträchtigt. Eine veränderte Faltung könnte das erklären.",1,"Eine geänderte räumliche Anordnung kann die Substratbindung oder die Umsetzung stören."],
 ["92 % aller Peptidbindungen wurden gespalten.",0,"Die Aktivitätsabnahme ist keine Messung der Zahl gespaltener Bindungen."]],"mat":["Gleiche Enzymmenge, Messung jeweils bei 25 °C","Unbehandelt 100 % Aktivität. Nach Erwärmen auf 75 °C und Abkühlen 8 % Aktivität."],"why":"Die behandelte Probe hat unter gleichen Messbedingungen deutlich weniger Aktivität. Das passt zu einer Denaturierung. Für den Nachweis einer Kettenspaltung wären zusätzliche Daten nötig."},
{"short":"Säurewirkung erklären","ask":"Wie kann die Ansäuerung diesen stabilisierenden Kontakt schwächen?","hint":"Suche den Partner, der bei Protonenaufnahme seine negative Ladung verliert.",
 "ans":[
 ["Mit der Protonierung von –COO⁻ entfällt die Anziehung zweier entgegengesetzter Ladungen.",1,"–COOH ist ungeladen. Die ursprüngliche Salzbrücke fällt weg."],
 ["–NH₃⁺ gibt bei sinkendem pH leichter ein Proton ab.",0,"Ein niedrigerer pH begünstigt hier die protonierte Form."],
 ["–COOH trägt eine zusätzliche negative Ladung und stößt –NH₃⁺ ab.",0,"Die Aufnahme von H⁺ hebt die negative Ladung auf. Zudem würden sich entgegengesetzte Ladungen anziehen."]],"mat":["Kontakt im gefalteten Protein","Eine –COO⁻-Gruppe liegt dicht an –NH₃⁺. Der pH sinkt so weit, dass überwiegend –COOH vorliegt."],"why":"Der pH beeinflusst die Ladungsverteilung im Protein. Geht eine Salzbrücke verloren, kann sich die räumliche Struktur und damit die Funktion ändern."},
{"short":"Trübung beurteilen","ask":"Welche Schlüsse sind aus dem Befund zulässig?","hint":"Trenne die Beobachtung von möglichen Vorgängen auf Teilchenebene.",
 "ans":[
 ["Durch die Behandlung könnten vorher verborgene unpolare Bereiche mit Wasser in Kontakt gekommen sein.",1,"Entfaltung kann innere Bereiche nach außen bringen. Diese mögliche Ursache passt zum Befund, wird dadurch aber nicht bewiesen."],
 ["Zusammenlagerungen veränderter Proteine sind eine mögliche Erklärung.",1,"Größere Teilchenverbände können Licht streuen und so die Trübung verursachen."],
 ["Die Proteine wurden vollständig in freie Aminosäuren zerlegt.",0,"Aus der Lichtstreuung lässt sich die Spaltung von Peptidbindungen nicht ablesen."],
 ["Alle Proteinmoleküle haben ihre Funktion verloren.",0,"Dazu wäre eine Funktionsmessung erforderlich."]],"mat":["Erwärmte Proteinlösung","Die zuvor klare Lösung wird trüb. Angaben zur Kettenlänge und Aktivität fehlen."],"why":"Größere Aggregate können Licht streuen. Der Trübungsbefund allein erlaubt weder eine Bilanz der Peptidbindungen noch eine Aussage über die verbleibende Aktivität.","multi":true},
{"short":"Versuch fair vergleichen","ask":"Wie lässt sich gezielt prüfen, ob Ethanol die Trübung dieser Proteinlösung beeinflusst?","hint":"Plane eine Kontrolle mit derselben Verdünnung und denselben übrigen Bedingungen.",
 "ans":[
 ["Zur Kontrolle 4 mL unverdünnte Proteinlösung verwenden.",0,"Dann unterscheiden sich zusätzlich Volumen und Proteinkonzentration."],
 ["Zur Kontrolle 4 mL Wasser mit 1 mL Ethanol mischen und nur damit vergleichen.",0,"Das prüft eine mögliche Eigenwirkung des Lösungsmittels, aber es fehlt eine gleich verdünnte Proteinprobe ohne Ethanol."],
 ["Zu 4 mL derselben Proteinlösung 1 mL Wasser geben und bei gleicher Temperatur gleich lange warten.",1,"Damit bleiben Proteinmenge und zugesetztes Volumen vergleichbar."]],"mat":["Versuchsplan","Zu 4 mL Proteinlösung kommt 1 mL Ethanol. Nach fünf Minuten wird die Trübung verglichen."],"why":"Ein geeigneter Vergleich variiert gezielt den Ethanolzusatz. Verwende identische Gefäße, gleiche Ausgangslösung und gleiche Beobachtungsbedingungen."},
{"short":"Rückkehr zur Funktion","ask":"Welcher Einwand gegen die Schlussfolgerung ist berechtigt?","hint":"Vergleiche die wiedergewonnene Aktivität mit dem Ausgangswert.",
 "ans":[
 ["Die Funktion hat sich teilweise erholt. Der Ausgangswert wurde nicht erreicht.",1,"Von 12 % auf 76 % ist eine deutliche, aber unvollständige Erholung."],
 ["Jeder Aktivitätsverlust ist dauerhaft, weil Denaturierung die ganze Kette spaltet.",0,"Denaturierung betrifft die räumliche Struktur und erfordert keine Spaltung der Peptidbindungen."],
 ["Genau 76 % der Moleküle haben wieder ihre ursprüngliche Faltung.",0,"Die Gesamtaktivität erfasst keine Einzelmoleküle. Unterschiedliche Restaktivitäten sind möglich."]],"mat":["Enzymaktivität bei gleichem Mess-pH","Vor Behandlung 100 %, direkt nach Behandlung 12 %, nach Erholungsphase 76 %. Die Veränderung war vollständig reversibel.","note"],"why":"Bei vergleichbaren Messbedingungen belegen die Werte eine teilweise Erholung der gemessenen Funktion. Eine vollständige Rückfaltung aller Moleküle ist damit nicht nachgewiesen."},
{"short":"Faltung oder Spaltung?","ask":"Welche Befunde sprechen für eine Denaturierung und welche für eine Hydrolyse?","hint":"Vergleiche zuerst die Länge und die Enden der Ketten, dann ihre räumliche Form.",
 "ans":[
 ["P zeigt eine Hydrolyse, Q eine reine Denaturierung.",0,"Bei P bleibt die Kette intakt. In Q sind neue Kettenenden entstanden, die sich durch Umfalten allein nicht erklären lassen."],
 ["Beide Proben zeigen nur eine Denaturierung.",0,"Ein Verlust der Faltung allein lässt die Peptidbindungen bestehen. Er erzeugt keine kürzeren Ketten."],
 ["P zeigt eine Denaturierung, Q eine Hydrolyse.",1,"P hat die native Faltung verloren. In Q wurde eine Peptidbindung unter Wasseraufnahme gespalten."]],
 "mat":["Zwei Behandlungen desselben Proteins","P · Die native Faltung geht verloren. Die Kette bleibt vollständig erhalten.<br>Q · Aus einer Kette entstehen unter Wasseraufnahme zwei kürzere Ketten mit neuen Amino- und Carboxyenden."],"why":"Bei P ändert sich die räumliche Struktur bei erhaltener Sequenz. In Q belegen die neuen Enden eine hydrolytische Spaltung. Ob sich in Q zusätzlich die Faltung geändert hat, bleibt offen."}
],
A12:[
{"short":"Bindungspfeil setzen","ask":"Welche Richtung hat der Bindungspfeil für das beschriebene Elektronenpaar?","hint":"Der Pfeil beginnt am Atom, das beide Elektronen bereitstellt.",
 "ans":[
 ["Vom N zum Cu(II)-Ion",1,"N ist hier das Donoratom, Cu(II) das Metallzentrum."],
 ["Vom Cu(II)-Ion zum N",0,"Das beschriebene Paar stammt vom N. Der Pfeil bezeichnet die Herkunft des Paars und keine Richtung einer elektrischen Kraft."],
 ["Vom Carbonyl-O zum Cu(II)-Ion",0,"Auch O kann in anderen Modellen ein Donoratom sein. Das beschriebene Paar liegt aber am N."]],"mat":["Modellausschnitt","R–C(=O)–N⁻–R′ und Cu²⁺. Betrachte ein freies Elektronenpaar am deprotonierten N. R und R′ stehen für die übrige Kette."],"why":"Das deprotonierte N stellt das Elektronenpaar für eine gemeinsame Bindung bereit. Du zeichnest N → Cu(II)."},
{"short":"Beteiligte benennen","ask":"Welche Bezeichnungen passen zur dargestellten Bindung?","hint":"Unterscheide das gesamte bindende Teilchen von der einzelnen Bindungsstelle.",
 "ans":[
 ["Die Peptidkette wirkt als Ligand.",1,"Die Kette bindet über mindestens eine Donorstelle an das Metallzentrum."],
 ["Das beteiligte N ist ein Donoratom.",1,"Es stellt das Elektronenpaar für die koordinative Bindung bereit."],
 ["Cu(II) ist das Zentralion im gezeigten Komplex.",1,"Hier binden die Liganden an das Kupfer(II)-Ion."],
 ["Das freie Elektronenpaar ist der Ligand.",0,"Das Paar vermittelt die Bindung. Der Ligand ist das bindende Teilchen."]],"mat":["Biuret-Modell","Ein N-Atom einer Peptidkette stellt ein Elektronenpaar für eine Bindung zu Cu(II) bereit."],"why":"Die Peptidkette ist der Ligand, das N darin die Donorstelle. Zusammen mit seinen Liganden bildet das Metallzentrum den Komplex.","multi":true},
{"short":"Protonenabgabe verfolgen","ask":"Was geschieht mit dem Elektronenpaar der N–H-Bindung bei dieser Protonenübertragung?","hint":"Das übertragene Teilchen ist H⁺. Prüfe, wie viele Elektronen es mitnimmt.",
 "ans":[
 ["Es wird zusammen mit dem H auf OH⁻ übertragen.",0,"Dann würde kein Proton übertragen. H⁺ nimmt kein Elektron mit."],
 ["Es bleibt am N der Peptidgruppe.",1,"Der Verlust von H⁺ erklärt die negative Formalladung am N in der gezeigten Grenzform."],
 ["Es wird zur Spaltung der C–N-Bindung verbraucht.",0,"Die C–N-Bindung steht auf beiden Seiten der Bilanz und bleibt bestehen."]],"mat":["Formale Bilanz im Modell","…–C(=O)–NH–… + OH⁻ ⇌ …–C(=O)–N⁻–… + H₂O"],"why":"OH⁻ nimmt ein Proton auf und bildet Wasser. Das bisherige Bindungspaar bleibt am N. Das deprotonierte N kann im Modell ein Paar zur Koordination bereitstellen."},
{"short":"Farbwechsel deuten","ask":"Welche Erklärung passt zu beiden Beobachtungen?","hint":"Auch im blauen Reagenz hat Cu(II) bereits Bindungspartner.",
 "ans":[
 ["Erst durch das Protein entstehen Kupfer-Ionen in der Lösung.",0,"Cu(II) ist bereits im blauen Reagenz vorhanden."],
 ["Die Eigenfarbe des Albumins mischt sich mit Blau zu Violett.",0,"Die Albuminlösung war vor der Zugabe farblos."],
 ["Andere Bindungspartner am Cu(II) verändern die Absorption sichtbaren Lichts.",1,"Gruppen der Peptidkette können bisherige Bindungspartner ersetzen. Die wahrgenommene Farbe ändert sich."]],"mat":["Alkalisches Biuret-Reagenz","Mit Wasser bleibt es blau. Mit farbloser Albuminlösung erscheint der Ansatz violett."],"why":"Der violette Ansatz passt zu einer veränderten Umgebung des Kupferzentrums. Aus der Farbe allein kannst du weder die genaue Geometrie noch alle beteiligten Atome bestimmen."},
{"short":"Reduktion oder Bindung?","ask":"Welcher Einwand korrigiert die Deutung?","hint":"Vergleiche die Oxidationsstufe des Kupfers vor und nach der beschriebenen Koordination.",
 "ans":[
 ["Es geht nur ein Elektron über. Daher entsteht Cu(I).",0,"Der Pfeil steht für die Herkunft eines Bindungspaars. Er beschreibt keinen Übergang zu Cu(I)."],
 ["Das Paar wird gemeinsam für die Bindung genutzt. Kupfer bleibt in der Oxidationsstufe +II.",1,"Koordination erfordert in diesem Modell keine Änderung der Oxidationsstufe."],
 ["Die negative Ladung am N beweist die Reduktion des Kupfers.",0,"Die negative Formalladung der gezeigten N-Gruppe lässt sich durch Protonenabgabe erklären."]],"mat":["Zur Skizze N → Cu(II)","Zwei Elektronen gehen auf Kupfer über. Es entsteht metallisches Kupfer.","note"],"why":"Der Pfeil zeigt, woher die beiden Elektronen der gemeinsamen Bindung stammen. Eine Reduktion zu Cu würde die Oxidationsstufe von +II auf 0 ändern. Das zeigt die Skizze nicht."},
{"short":"Ein Pfeil wird zum Strich","ask":"Welche Information geht beim Umzeichnen verloren?","hint":"Was verrät die Richtung des Pfeils über das gemeinsame Elektronenpaar?",
 "ans":[
 ["Welche Atome miteinander verbunden sind.",0,"Der Bindungsstrich verbindet weiterhin N und Cu."],
 ["Welches Atom beide Bindungselektronen bereitgestellt hat.",1,"Der Pfeil beginnt am Donoratom. Der einfache Strich hat keine entsprechende Richtung."],
 ["Welche Oxidationsstufe dem Kupfer zugeordnet ist.",0,"Die Angabe (II) bleibt in beiden Zeichnungen erhalten."]],
 "mat":["Derselbe Ausschnitt eines Komplexes","Zeichnung P · N → Cu(II)<br>Zeichnung Q · N–Cu(II)"],"why":"Beide Zeichnungen zeigen dieselbe Bindung. Nur der Pfeil macht ausdrücklich sichtbar, dass das gemeinsame Elektronenpaar vom N-Atom stammt."}
],
A13:[
{"short":"Zwei Tests vergleichen","ask":"Welche Probe passt zu X, wenn nur Glycinlösung, Albuminlösung und Wasser zur Wahl stehen?","hint":"Vergleiche beide Ergebnisse mit den Kontrollen. Achte auf den Unterschied zwischen Blau und Violett.",
 "ans":[
 ["Glycinlösung",1,"Beide Farben stimmen mit der Glycinprobe überein."],
 ["Albuminlösung",0,"Ninhydrin passt, aber die Albuminprobe wird im Biuret-Test violett."],
 ["Wasser",0,"Der Biuret-Vergleich passt, die Ninhydrinprobe mit Wasser bleibt jedoch fast farblos."]],"mat":["Ninhydrin / Biuret","Wasser fast farblos / blau. Glycin blauviolett / blau. Albumin blauviolett / violett. X blauviolett / blau."],"why":"Glycin besitzt eine nachweisbare Aminogruppe und keine Peptidbindung. Nur im angegebenen Kreis der Vergleichsproben lässt sich X so eindeutig zuordnen."},
{"short":"Störende Blindprobe","ask":"Wie gehst du mit dieser Messreihe um?","hint":"Überlege, was bei Wasser mit allen Reagenzien zu erwarten wäre.",
 "ans":[
 ["Die unbekannte Probe als sicher positiv werten.",0,"Das gleiche Signal entsteht bereits ohne unbekannte Probe."],
 ["Ursache der Färbung prüfen und mit sauberen Geräten und frischen Ansätzen wiederholen.",1,"Erst ein unauffälliger Blindwert erlaubt hier einen belastbaren Vergleich."],
 ["Die unbekannte Probe als sicher negativ werten.",0,"Die störende Hintergrundfärbung könnte einen eigenen Beitrag der Probe verdecken."]],"mat":["Ninhydrin nach Erwärmen","Wasserblindprobe, Glycinkontrolle und unbekannte Probe sind alle kräftig blauviolett."],"why":"Der Blindansatz sollte nahezu farblos bleiben. Bei starker Färbung kann etwa eine Verunreinigung vorliegen. Die Reihe erlaubt kein sicheres Urteil über die unbekannte Probe."},
{"short":"Mindestens zwei Bindungen","ask":"Welche Proben erreichen die geforderte Mindestzahl an Peptidbindungen pro Kette?","hint":"Zähle die Peptidbindungen für jede Kette getrennt.",
 "ans":[
 ["Gly–Ala–Gly",1,"Drei Reste sind durch zwei Peptidbindungen verbunden."],
 ["Ein Gemisch aus Gly–Ala und Ala–Gly",0,"Jedes Dipeptid besitzt nur eine Peptidbindung. Du darfst verschiedene Ketten nicht zusammenzählen."],
 ["Ala–Gly–Ala–Gly",1,"Vier Reste ergeben drei Peptidbindungen in derselben Kette."],
 ["Eine konzentrierte Glycinlösung",0,"Mehr Glycinmoleküle erzeugen ohne Verknüpfung keine Peptidbindungen."]],"mat":["Faustregel","Mindestens zwei passend angeordnete Peptidbindungen in derselben offenen Kette. Vergleiche hier nur die Anzahl pro Kette."],"why":"Für eine offene Kette mit n Resten zählst du n − 1 Peptidbindungen. Die Strukturregel ersetzt keine Messung. Auch Konzentration und Reaktionsbedingungen beeinflussen die sichtbare Farbe.","multi":true},
{"short":"Nach der Hydrolyse","ask":"Welches Ergebnis erwartest du nach vollständiger Hydrolyse?","hint":"Vergleiche die freien Aminogruppen und die noch vorhandenen Peptidbindungen.",
 "ans":[
 ["Ninhydrin fast farblos, Biuret violett",0,"Bei der Spaltung entstehen freie Aminosäuren. Die für Biuret nötige Kettenstruktur geht verloren."],
 ["Ninhydrin blauviolett, Biuret violett",0,"Nach vollständiger Hydrolyse fehlen die Peptidbindungen für die typische Violettfärbung."],
 ["Ninhydrin blauviolett, Biuret blau",1,"Glycin und Alanin reagieren mit Ninhydrin. Im Biuret-Test bleibt die blaue Vergleichsfarbe."]],"mat":["Polypeptid aus Glycin und Alanin","Vorher ist der Ninhydrin-Test blauviolett und der Biuret-Test violett. Nach der Spaltung werden pH und Volumen angeglichen. Die Kontrollen funktionieren, die Konzentrationen reichen aus."],"why":"Die Hydrolyse liefert freie Aminosäuren mit Aminogruppen. Sie reagieren weiterhin mit Ninhydrin. Die gespaltene Kette bietet keine Folge von Peptidbindungen mehr."},
{"short":"Reichweite des Nachweises","ask":"Welche Beobachtung widerlegt die Behauptung?","hint":"Suche eine Probe ohne freie Aminosäuren, die trotzdem zugängliche primäre Aminogruppen besitzt.",
 "ans":[
 ["Eine gereinigte Proteinprobe ohne freie Aminosäuren ergibt ebenfalls Blauviolett.",1,"Ein freies Aminoende oder zugängliche Aminogruppen von Lysinresten können reagieren."],
 ["Eine reine Glycinlösung ergibt Blauviolett.",0,"Dieses Beispiel ist mit der Behauptung vereinbar und prüft nicht, ob auch andere Stoffe reagieren."],
 ["Eine Wasserblindprobe bleibt nahezu farblos.",0,"Das stützt die Funktion der Blindkontrolle, sagt aber nichts über die Eindeutigkeit eines positiven Befunds."]],"mat":["Behauptung","Wenn die Probe mit Ninhydrin blauviolett wird, enthält sie freie Aminosäuren.","note"],"why":"Ein positiver Ninhydrin-Test ist auch bei geeigneten Proteinen möglich. Der Befund allein reicht deshalb nicht als Beweis für freie Aminosäuren."},
{"short":"Nach der Spaltung noch violett","ask":"Was erklärt die violette Farbe nach der Hydrolyse?","hint":"Wie viele Peptidbindungen bleiben in jedem einzelnen Bruchstück erhalten?",
 "ans":[
 ["Die Farbe beweist, dass noch ganze Achterketten vorliegen.",0,"Auch die entstandenen Bruchstücke können den Nachweis liefern. Eine intakte Ausgangskette ist dafür nicht nötig."],
 ["Die neu gebildeten freien Aminoenden erzeugen das Violett.",0,"Freie Aminogruppen können mit Ninhydrin reagieren. Für die typische Biuret-Färbung zählen hier die Peptidgruppen."],
 ["Die Bruchstücke besitzen noch genügend Peptidbindungen.",1,"Jedes der beiden Tetrapeptide enthält drei Peptidbindungen und kann damit die Mindestzahl für den Nachweis erfüllen."]],
 "mat":["Biuret-Test","Jede lineare Kette aus acht Glycinresten wird in der Mitte einmal hydrolysiert. Vor und nach der Spaltung fällt der Test violett aus. Die Kontrollen funktionieren."],"why":"Ein Schnitt liefert zwei Ketten aus je vier Resten. Mit jeweils drei Peptidbindungen können beide weiterhin positiv reagieren. Ein violetter Befund schließt eine teilweise Hydrolyse daher nicht aus."}
]
});

