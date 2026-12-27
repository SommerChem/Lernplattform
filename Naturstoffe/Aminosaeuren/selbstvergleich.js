'use strict';

// Nur die aktiven Karten in Modul 03. Die Fragen enthalten keine Auswertungslogik.
const selbstvergleich03 = (() => {
  const fragen = {
    "A01-01": ["Wo beginnt deine Nummerierung?", "Welche C-Atome zählst du zum Rest?"],
    "A01-02": ["Wie erkennst du das erste C-Atom der Kette?", "Wo sitzt die Aminogruppe jeweils?"],
    "A01-03": ["Wie hast du die Hauptkette gewählt?", "Wo unterscheiden sich die Verzweigungen?"],
    "A01-04": ["Welche Gruppe unterscheidet die Reste?", "Wie beeinflusst sie den Kontakt mit Wasser?"],
    "A01-05": ["Woran erkennst du die beiden Endgruppen?", "Welche Ladung ändert sich bei der Protonenabgabe?"],
    "A01-06": ["Welches N ist direkt an das α-C-Atom gebunden?", "Was erklärt die unterschiedliche Einordnung der Reste?"],
    "A01-07": ["Welche Merkmale können zugleich vorkommen?", "Welcher Rest prüft die Behauptung zur Polarität?"],
    "A01-08": ["Wie setzt deine Skizze die Positionsangaben um?", "Worin ähnelt und unterscheidet sich der gewählte Rest?"],
    "A01-09": ["Welche Gruppen tragen Ladungen im Grundgerüst und im Rest?", "Welche Summe ergibt sich für jedes Teilchen?"],
    "A02-01": ["Welche vier Gruppen findest du an jedem Zentrum?", "Was folgt aus ihrem Vergleich für die Chiralität?"],
    "A02-02": ["Welche Atome sind jeweils direkt verbunden?", "Wie begründet das deine Isomeriezuordnung?"],
    "A02-03": ["Was ändert sich beim Blick von hinten?", "Wie zeigt deine Skizze die räumliche Tiefe?"],
    "A02-04": ["Welche Bindungspartner hat jedes der beiden C-Atome?", "Wie leitest du daraus die Zahl der Formen ab?"],
    "A02-05": ["Welche Gruppen bringst du zur Deckung?", "Was lässt sich aus einem Foto allein schließen?"],
    "A02-06": ["Welche Plätze sind nach dem Ausrichten noch zu prüfen?", "Was bleibt beim starren Drehen erhalten?"],
    "A02-07": ["Was stellt die markierte Kugel dar?", "Wie begründest du dein Urteil für jedes Modell?"],
    "A02-08": ["Was zeigt der Vergleich an C2 und C3 für jedes Paar mit X?", "Wie prüfst du die Aussage über alle Stereoisomere?"],
    "A02-09": ["Welche Kontakte sind gleichzeitig möglich?", "Was sagt die Passung über die Bindungsstärke aus?"],
    "A03-01": ["Welche Bindungen zeigen nach vorn?", "Wie begründest du die Zuordnung in Ableselage?"],
    "A03-02": ["Welche Drehung hast du ausgeführt?", "Woran erkennst du die richtige Ableselage?"],
    "A03-03": ["Wo stehen die Gruppen nach der Drehung?", "Was bedeuten die Linien jetzt räumlich?"],
    "A03-04": ["Wie begründest du die Anordnung am Kreuz?", "Wie überträgst du die Tiefe in die Keilstrichzeichnung?"],
    "A03-05": ["Wie hast du das Modell ausgerichtet?", "Welche Bindungen weisen danach auf dich zu?"],
    "A03-06": ["Welche Plätze wechseln bei jedem Schritt?", "Wie prüfst du die Endlage unabhängig?"],
    "A03-07": ["Welche Gruppen vergleichst du am zentralen C-Atom?", "Wann ist eine D/L-Angabe sinnvoll?"],
    "A03-08-projektion": ["Wie hast du die räumliche Tiefe übertragen?", "Wie begründen Rest und Projektion den Namen?"],
    "A03-09-probe": ["Wie sind die Keile bei beiden Zeichnungen gerichtet?", "Welche Gegenprobe bestätigt deine Zuordnung?"],
    "A03-10": ["Welche Angabe folgt aus der Drehmessung?", "Was ergänzt die Projektion?"],
    "A03-11": ["Wie erkennst du den ersten falschen Schritt?", "Wie prüfst du die korrigierte Zeichnung am Modell?"],
    "A04-01": ["Welche Ablesung dient als Bezug?", "Wie ergibt sich das Vorzeichen der Differenz?"],
    "A04-02": ["Wie leitest du deine Vorhersage aus P ab?", "Wie vergleichst du Nullstellung, Drehrichtung und Vorzeichen?"],
    "A04-03": ["Welche Größe bleibt pro Messpaar gleich?", "Wie passt der Messwert zum erwarteten Verhältnis?"],
    "A04-04-referenz": ["Wie berücksichtigst du den Blindwert?", "Was brauchst du für eine D/L-Zuordnung?"],
    "A04-05": ["Wie erklärst du jeden Nullbefund auf Teilchenebene?", "Welche Deutungen lässt das Messsignal offen?"],
    "A04-06-kontrolle": ["Welche Vermutung prüft jede Kontrolle?", "Wann ist das Nullsignal der Probe aussagekräftig?"],
    "A05-01": ["Was bleibt bei beiden Schreibweisen gleich?", "Wie passen die lokalen Ladungen zum Kristall?"],
    "A05-02": ["Wie ordnest du die Bindungselektronen zu?", "Wie verteilen sich die Ladungen in den Grenzformeln?"],
    "A05-03": ["Welche Gruppe nimmt das Proton auf?", "Wie prüfst du die Ladungsbilanz der Gleichung?"],
    "A05-04": ["Welche Gruppe gibt das Proton ab?", "Wie belegt die zweite Reaktion die andere Rolle des Teilchens?"],
    "A05-05": ["Welche Teilchen ziehen einander an?", "Wie erklärt das ihr Verhalten beim Erhitzen?"],
    "A05-06": ["Wie sind die Wassermoleküle jeweils ausgerichtet?", "Welche Partialladungen begründen deine Skizze?"],
    "A05-07": ["Wie begründest du die häufigste Form beim jeweiligen pH?", "Wie tragen die übrigen Formen zur mittleren Ladung bei?"],
    "A05-08": ["Was zeigt der Vergleich mit Wasser?", "Wie könntest du die Protonierung gesondert untersuchen?"],
    "A05-09": ["Welche Gruppe ändert ihre Ladung?", "Wie prüfst du, ob sich alle Ladungen ausgleichen?"],
    "A06-01": ["Welche Stufe hat die Gesamtladung null?", "Welche beiden Übergänge begrenzen sie?"],
    "A06-02": ["Wie ordnest du die Protonenabgaben?", "Welche Ladungen begründen deine Wahl der Nachbarwerte?"],
    "A06-03": ["Welche Ladungsstufe dominiert beim Protokollwert?", "Wie prüfst du deine Korrektur im Modell?"],
    "A06-04-spur": ["Welche Form überwiegt?", "Welche Anteile bestimmen die Richtung der Drift?"],
    "A06-05": ["Wie liegt der pH relativ zu jedem pI?", "Wie passt die Polung zu deiner Zuordnung?"],
    "A06-06": ["Welche Richtung erwartest du aus der Ladung?", "Wie prüfst du damit die Beschriftung der Pole?"],
    "A06-07": ["Wen schließt der erste Lauf aus?", "Was erwartest du für die übrigen Kandidaten beim zweiten Lauf?"],
    "A06-08": ["Welche Strecke dient als Bezug?", "Wie deutest du die Vorzeichen der korrigierten Wege?"],
    "A06-09": ["Welche Beobachtungen begrenzen den pI?", "Wie kannst du das Intervall verkleinern?"],
    "A06-10-trennung": ["Was trennt das Richtungsmodell?", "Wie prüfst du die tatsächliche Auflösung im Versuch?"],
    "A07-01": ["Welches Volumen verwendest du nach dem Auffüllen?", "Welche Reaktion erklärt die Teilchenverteilung beim Start?"],
    "A07-02": ["Welche Gruppe reagiert in jeder Stufe?", "Wie begründen die Stoffmengen die vier Markierungen?"],
    "A07-03": ["Welche Form überwiegt in jeder Flasche am Messpunkt?", "Wie prüfst du die Vermerke mit der letzten Reaktion?"],
    "A07-04": ["Wie verändern sich beide Stoffmengen durch die Zugabe?", "Welches Verhältnis setzt du nach der Vorbilanz ein?"],
    "A07-05": ["Welche Mengen ändern sich durch die Säure?", "Was bewirkt Verdünnen bei gleicher Belastung?"],
    "A07-06": ["Welche Reaktion bestimmt den pH am Äquivalenzpunkt?", "Wo stößt die Rechnung mit formalen Restmengen an Grenzen?"],
    "A07-07": ["Auf welches Volumen verteilst du den Überschuss?", "Was erklärt die Abweichung vom Modellwert?"],
    "A07-08-kurve": ["Wie bestimmst du die halbe Umsetzung?", "Wie prüfst du die Lage der zweiten Marke?"],
    "A07-09": ["Welcher Verbrauch entfällt auf die Zusatzsäure?", "Wie wirken sich die Messgrenzen auf dein Urteil aus?"],
    "A07-10": ["Wie weit reicht der Vorrat jeder Probe?", "Wie trennst du Verdünnung und Basenwirkung?"],
    "A07-11": ["Wie breit ist jedes Messintervall?", "Wie beeinflusst das Raster die Lage des abgelesenen Punkts?"],
    "A08-01": ["Welche Atome verknüpfst du in der Skizze?", "Wie kontrollierst du die H-Bilanz?"],
    "A08-02": ["Wo findest du das Isotop nach jedem Versuch?", "Welche Annahme brauchst du für die Zuordnung?"],
    "A08-03": ["Wo hast du H und OH in den Produkten markiert?", "Wie passen Wasserverbrauch, verbleibende Bindungen und Zahl der Enden zusammen?"],
    "A08-04": ["Welche Größen zählst du in den beiden Bilanzen?", "Wie prüfst du deine Mengen und die Eindeutigkeit?"],
    "A08-05": ["Wo gehen die Atome des Wassers hin?", "Wie prüfst du die Ladungen der Produkte?"],
    "A08-06": ["Wie kontrollierst du das Oktett in jeder Formel?", "Wie passen deine Pfeile zu freien Paaren und Formalladungen?"],
    "A08-07-abstand": ["Wie groß ist die Längendifferenz?", "Wie weit stützt sie die Aussage zur Drehbarkeit?"],
    "A08-08": ["Welche Atome bilden jede Achse?", "Wie erklärt das Bindungsmodell die unterschiedliche Drehbarkeit?"],
    "A08-09": ["Was folgt aus dem Befund in A?", "Was leistet der Vergleich mit B im Wahlauftrag?"],
    "A09-01": ["Woran erkennst du das N-Ende?", "In welcher Reihenfolge liest du die Reste ab?"],
    "A09-02": ["Wie vermeidest du doppelt gezählte Folgen?", "Wie würdest du die verbleibenden Folgen unterscheiden?"],
    "A09-03": ["Welche Nachbarn hat jedes N-Atom?", "Wie begründest du damit seine Funktion?"],
    "A09-04": ["Wo sitzen die titrierbaren Gruppen?", "Welche Ladung trägt jede beim angegebenen pH?"],
    "A09-05": ["Welche Gruppen tragen einzelne Ladungen?", "Wie erklärst du die Wasserhülle aus ihrer Lage?"],
    "A09-06": ["Wie viele Verknüpfungen hat jedes Produkt?", "Wie ändern sie die Summenformel?"],
    "A09-07": ["Wie leitest du die Wanderung aus den Gruppen ab?", "Was beweist eine gemeinsame Spur?"],
    "A09-08-formen": ["Wie begründest du das Verhältnis der Formen?", "Welche Ladung ändert sich in der Zeichnung?"],
    "A09-09": ["Wie passen die Bruchstücke zusammen?", "Wie begründet die Bindungszahl den Wasserverbrauch?"],
    "A09-10-vergleich": ["Welche Gruppen bleiben an den Enden frei?", "Wie prüfst du die Aussage zur Position von Lys?"],
    "A10-01": ["Wie richtest du die beiden Folgen aus?", "Was belegt ein gemeinsamer Rest über die Faltung?"],
    "A10-02": ["Welche Bindung gehört zu jeder Drehachse?", "Wie begründest du den Unterschied im Bindungsmodell?"],
    "A10-03-helix": ["Wo liegen Donor und Akzeptor im Rückgrat?", "Wie prüfst du, ob sich das Muster wiederholt?"],
    "A10-04": ["Wie liest du die Richtung der beiden Nachbarn ab?", "Wie ordnest du im Fünfermodell X und Y zu und erklärst die Nummernfolge?"],
    "A10-05-kontakt": ["Welche Gruppen stehen miteinander in Kontakt?", "Woran erkennst du die Strukturebene?"],
    "A10-06": ["Welche Schwefelgruppen vergleichst du?", "Wie überprüfst du die Elektronenbilanz?"],
    "A10-07": ["Wie viele eigenständige Ketten erkennst du?", "Wie zählst du die Bindungen innerhalb jeder Kette?"],
    "A10-08": ["Welche Eigenschaften passen zur Tasche?", "An welcher anderen Position prüfst du die Aussage über Lys?"],
    "A10-09": ["Wie erklärst du die Massen mit ganzen Ketten?", "Welche Anordnung lassen die Daten offen?"],
    "A10-10": ["Was verbindet die Linie in jeder Ansicht?", "Welche Aussage ist durch die Darstellung gedeckt?"],
    "A11-01": ["Was ist unmittelbar zu sehen?", "Wo beginnt die Deutung auf Teilchenebene?"],
    "A11-02": ["Welche Gruppe nimmt ein Proton auf?", "Wie ändert sich dadurch der Kontakt?"],
    "A11-03": ["Welche Größe wird gezielt verändert?", "Wie berücksichtigst du die Produktbildung ohne Enzym?"],
    "A11-04": ["Wie vergleichst du beide Aktivitäten mit der Referenz?", "Was sagen die Flocken über die Faltung aus?"],
    "A11-05": ["Welche Bindung wird jeweils verändert?", "Wie erkennst du eine Spaltung der Hauptkette?"],
    "A11-06": ["Welche Einflüsse ändern sich gleichzeitig?", "Wie isolierst du jeden Einfluss im Kontrollversuch?"],
    "A11-07": ["Welche Paarungen sind bei gleicher Brückenzahl möglich?", "Wie weit erklärt das die Aktivität?"],
    "A11-08": ["Wie berücksichtigst du die Unsicherheit des Helixsignals?", "Welcher Befund widerlegt deine Strukturhypothese?"],
    "A12-01": ["Wo liegt das freie Elektronenpaar vor der Bindung?", "Was bedeutet die Richtung deines Pfeils?"],
    "A12-02": ["Wie viele Bindungen hat jedes N-Atom?", "Was folgt daraus für ein verfügbares Elektronenpaar?"],
    "A12-03": ["Wie bilanzierst du die Ladung der Einheit?", "Wie zählst du Ligandenteilchen und Kontakte getrennt?"],
    "A12-04": ["Wie prüfst du die Ladung der Teilgleichung?", "Woran erkennst du in der Skizze eine Hydrolyse?"],
    "A12-05": ["Welche Ansätze vergleichst du bei gleichem pH?", "Welche Kontrolle prüft die Eigenfarbe des Proteins in Lauge?"],
    "A12-06-donor": ["Von welchen Stellen gehen deine Pfeile aus?", "Was zeigt die Zeichnung über den Verlauf der Kette?"],
    "A12-07": ["Welche Kontakte sind tatsächlich eingezeichnet?", "Was bleibt außerhalb des Ausschnitts offen?"],
    "A13-01": ["Was ändert sich gegenüber der jeweiligen Blindprobe?", "Wie deutest du die Farben für jeden Test?"],
    "A13-02": ["Welche Funktion erfüllt jede Vergleichsprobe?", "Wie hältst du die Volumina vergleichbar?"],
    "A13-03": ["Welche Vergleichsfarben passen zu den Proben?", "Wie eindeutig ist die Stoffzuordnung?"],
    "A13-04": ["Welche Endgruppen entstehen am Schnitt?", "Wie weit lässt sich daraus die Farbstärke ableiten?"],
    "A13-05": ["Welche Kontrolle prüft die Funktion des Tests?", "Welche Aussagen bleiben bei ihrem Ausfall möglich?"],
    "A13-06": ["Wie berücksichtigst du die Eigenfarbe?", "Wie prüfst du, ob sich die Signale addieren?"],
    "A13-07": ["Welche Messgröße beschreibt die Funktion?", "Was sagen die Farbsignale über die Faltung aus?"],
    "A13-08": ["Welche Wiederholungen stützen deine Grenzangabe?", "Wie beeinflusst Trübung die Übertragbarkeit?"],
    "A13-09": ["Wie vergleichst du beide Sollquotienten mit der Toleranz?", "Welche Annahme trägt dein Urteil und wie prüfst du sie?"],
    "A14-K01-a": ["Welche vier Gruppen zeigt X?", "Wie liest du beide Konfigurationen räumlich ab?"],
    "A14-K01-b": ["Wie begründest du die Ladungen im Messmedium?", "Welcher Gruppenvergleich entscheidet über die Chiralität?"],
    "A14-K01-c": ["Wie ergeben sich Einheit und Vorzeichen der Faktoren?", "Was zeigt der Vergleich zur Konfiguration?"],
    "A14-K01-d": ["Welche Größen setzt du zum Anteil ins Verhältnis?", "Ergibt die Rückprobe wieder die Anzeige von P?"],
    "A14-K01-e": ["Warum passen beide Rezepturen zur Anzeige?", "Wie unterscheidet deine zweite Messung die beiden Fälle?"],
    "A14-K01-f": ["Wie kombinierst du Winkel und Gehalt an den Grenzen?", "Welcher Fall bestimmt die Mindestanzeige?"],
    "A14-K02-a": ["Welche Gruppe gibt jeweils ein Proton ab?", "Stimmen die Ladungsbilanzen beider Protolysen?"],
    "A14-K02-b": ["Wie belegst du den Verlauf durch Messpunkte?", "Wie bestimmst du die halbe Umsetzung?"],
    "A14-K02-c": ["Auf welches Volumen beziehst du die Stoffmenge?", "Welche Reaktion erklärt den pH am Äquivalenzpunkt?"],
    "A14-K02-d": ["Welche Mengen setzt du ins Verhältnis?", "Wo endet die Gültigkeit dieser Näherung?"],
    "A14-K02-e": ["Wie verändert jede Last die Vorräte?", "Erfüllt A die Bedingungen beim Start und in beiden Lastfällen?"],
    "A14-K02-f": ["Wie rechnest du auf den Anfangsvorrat zurück?", "Wo liegen beide Toleranzränder im Vergleich zum erlaubten Bereich?"],
    "A14-K03-a": ["Wie zeigen deine Formeln die Protonierung der Seitenketten?", "Wie ergibt sich jede Gesamtladung?"],
    "A14-K03-b": ["Was zeigen die beiden Farbkontrollen?", "Welche Information liefert der Marker?"],
    "A14-K03-c": ["Wie ordnest du die Protonenabgaben?", "Welche Werte begrenzen jeweils die neutrale Stufe?"],
    "A14-K03-d": ["Wie erhältst du die Eigenwege der Zonen?", "Wie prüfst du die pH-Vermutung unabhängig?"],
    "A14-K03-e": ["Was können Laufbild und Farbe unterscheiden?", "Welche Messung trennt die beiden reinen Isomere?"],
    "A14-K03-f": ["Welche Zonenränder begrenzen die Laufzeit?", "Wie bestimmst du die verbleibende Reserve?"],
    "A14-K04-a": ["Welcher Befund belegt jede Strukturebene?", "Was hält die Helix zusammen?"],
    "A14-K04-b": ["Wie verteilen sich Masse und Aktivität?", "Welche Strukturmerkmale ändern sich von N zu R?"],
    "A14-K04-c": ["Wie beeinflussen die beiden Kontakte die Funktion?", "Welcher Befund prüft die These zur Kettenspaltung?"],
    "A14-K04-d": ["Was ist jeweils deine Bezugsgröße?", "Wie schneiden die Kombinationen bei beiden Anforderungen ab?"],
    "A14-K04-e": ["Welche Aktivität folgt aus jedem Dimeranteil?", "Wie passen die Messwerte zur Vorhersage?"],
    "A14-K04-f": ["Welche Muster unterscheiden die beiden Ursachen?", "Wie kontrollierst du den Einfluss des Waschens?"],
    "A14-K05-a": ["Unter welchen Bedingungen vergleichst du P mit Wasser?", "Welche Struktur erfasst jeder Nachweis?"],
    "A14-K05-b": ["Woher stammt jedes bindende Elektronenpaar?", "Wie unterscheidest du Liganden und Kontakte?"],
    "A14-K05-c": ["Wie bilanzierst du Protonen und Ladungen?", "Was bleibt am realen Komplex unbekannt?"],
    "A14-K05-d": ["Wie trennst du Eigenfarbe und Nutzsignal?", "Was zeigt die Wiederfindung zur Kalibrierung?"],
    "A14-K05-e": ["Was ändert die Spaltung an den funktionellen Gruppen?", "Wie weit trägt der Farbbefund?"],
    "A14-K05-f": ["Welcher Test prüft welchen Teil der Aussage?", "Wie sicherst du unauffällige Befunde ab?"],
    "A14-K06-a": ["Wie zeigt die Projektion die Konfiguration?", "Welche Gruppen vergleichst du an den übrigen C-Atomen?"],
    "A14-K06-b": ["Wie legst du die Reihenfolge der Bausteine fest?", "Wo erkennst du Peptidgruppe und Enden?"],
    "A14-K06-c": ["Wie berücksichtigst du die Zahl der Verknüpfungen?", "Wie weit bestätigt der Endgruppentest die Zuordnung?"],
    "A14-K06-d": ["Wie begründest du den Wasserbedarf der Vollhydrolyse?", "Wie prüfst du die Masse über die Einzelprodukte?"],
    "A14-K06-e": ["Welche Nachbarschaften folgen aus den Fragmenten?", "Was ändert sich bei einer Umkehr der Leserichtung?"],
    "A14-K06-f": ["Wie erklären deine beiden Ringe die Befunde?", "Welche Beimischung würde dein Test noch erkennen?"],
    "A14-T01-a": ["Wie prüfst du die Atomzahlen der Karten?", "Woran erkennst du die funktionellen Gruppen?"],
    "A14-T01-b": ["Wo sitzt jeweils die Aminogruppe?", "Welche Substituenten begründen deine Auswahl?"],
    "A14-T01-c": ["Welche Karten erfüllen das erste Kriterium?", "Welche Angabe brauchst du für die Bestellung?"],
    "A14-T02-a": ["Welche Linien weisen nach vorn?", "Wie liest du die Konfiguration ab?"],
    "A14-T02-b": ["Welche Zentren variierst du in deinen Zeichnungen?", "Wie prüfst du die Spiegelbildpaare?"],
    "A14-T02-c": ["Welches Zentrum beschreibt das Etikett?", "Welche Ergänzung macht die Angabe eindeutig?"],
    "A14-T03-a": ["Welche Messbedingungen bleiben gleich?", "Wie begründest du die Wirkung der Verdopplung?"],
    "A14-T03-b": ["Wie ändern sich die Gewichte beider Beiträge?", "Stimmen beide Rückproben mit den Anzeigen überein?"],
    "A14-T03-c": ["Wie ändert die Schichtlänge die Beiträge?", "Liefert der Vorschlag eine unabhängige Bedingung?"],
    "A14-T04-a": ["Welche Gruppen tragen die Ladungen?", "Wie ergibt sich die Summe für P?"],
    "A14-T04-b": ["Welche Phase steht im Zähler?", "Wie erklärst du die Verteilung auf Teilchenebene?"],
    "A14-T04-c": ["Welche weiteren Unterschiede gibt es zwischen den Stoffen?", "Wie weit trägt der Vergleich als Ursachenbeleg?"],
    "A14-T05-a": ["Wie viele Übergänge zeigt deine Folge?", "Wie ändert sich die Ladung bei jeder Abgabe?"],
    "A14-T05-b": ["Wie gewichtest du die Ladungsstufen?", "Was sagt der Mittelwert über die Lage zum pI?"],
    "A14-T05-c": ["Welcher Zählfehler verändert die Bilanz am stärksten?", "Bleibt die Aussage dann gültig?"],
    "A14-T06-a": ["Wie liegt der örtliche pH zum pI?", "Welche Elektrode passt zum jeweiligen Vorzeichen?"],
    "A14-T06-b": ["Wie bestimmst du die Ruhelage im Gradienten?", "Wohin führt eine Verschiebung auf jeder Seite?"],
    "A14-T06-c": ["Was bleibt beim Umpolen gleich?", "Wohin bewegt sich eine leicht verschobene Bande?"],
    "A14-T07-a": ["Welches Teilchen nimmt das Proton auf?", "Wie ordnest du die konjugierten Paare zu?"],
    "A14-T07-b": ["Wie leitest du die Hydroxidkonzentration ab?", "Mit welcher Konzentration vergleichst du sie?"],
    "A14-T07-c": ["Welche Ionen tragen zu jeder Seite der Bilanz bei?", "Wo setzt du Einsatzwerte mit Gleichgewichtswerten gleich?"],
    "A14-T08-a": ["Wie ändert sich der Verbrauch pro Schritt?", "Wie verknüpfst du Volumen, Konzentration und Stoffmenge?"],
    "A14-T08-b": ["Was verrät die Steigung über die Konzentration?", "Wie prüfst du die Zusatzmenge mit den Messpunkten?"],
    "A14-T08-c": ["Welche Menge variiert beim neuen Verfahren mit?", "Welche Beiträge kannst du noch getrennt bestimmen?"],
    "A14-T09-a": ["Welche Gruppen reagieren miteinander?", "Wie erkennst du den Reaktionstyp an den Produkten?"],
    "A14-T09-b": ["Wo sitzt die Verknüpfung in beiden Formeln?", "Wie ordnet die Markierung die Probe zu?"],
    "A14-T09-c": ["Welche Reihenfolge lässt die Masse erkennen?", "Welche Information bleibt nach der Spaltung erhalten?"],
    "A14-T10-a": ["Wie zählst du Enden und Verknüpfungen?", "Was ändert ein einzelner Schnitt?"],
    "A14-T10-b": ["Wie berechnest du den Wasserbedarf aller Ketten?", "Auf welche Bindungszahl beziehst du den Spaltgrad?"],
    "A14-T10-c": ["Wie erfüllt deine Mischung beide Grenzwerte?", "Was kann der Teilansatz ausschließen?"],
    "A14-T11-a": ["Welche Endgruppen tragen Ladungen?", "Welche Seitenketten kommen hinzu?"],
    "A14-T11-b": ["Welche Ladung ändert jede Variante?", "Wie folgt daraus die Wanderungsrichtung?"],
    "A14-T11-c": ["Was unterscheidet dein Test bei gleicher Wanderungsrichtung?", "Wie viele Fälle trennen die möglichen Ergebnisse?"],
    "A14-T12-a": ["Wie beteiligt sich das freie Elektronenpaar?", "Welche Folge hat das für die Drehbarkeit?"],
    "A14-T12-b": ["Welche planare Lage liegt jeweils näher?", "Wie wendest du die Toleranz auf alle drei Bilder an?"],
    "A14-T12-c": ["Welche Bindung betrifft die Lageänderung?", "Woran prüfst du die Konfiguration des Zentrums?"],
    "A14-T13-a": ["Was begründet die Polarität jedes Rests?", "Welche Gruppen wirken im Rückgrat zusammen?"],
    "A14-T13-b": ["Wie belegst du jede Richtung am Rad?", "Welche Kontakte passen zur jeweiligen Seite?"],
    "A14-T13-c": ["Wie liegt der neue Rest zu beiden Grenzen?", "Was schränkt deine Vorhersage ein?"],
    "A14-T14-a": ["Welche Gruppen werden verknüpft?", "Welche Strukturebene beschreibt das Zusammenspiel der Ketten?"],
    "A14-T14-b": ["Wie passen die Massen zu allen drei Spuren?", "Wie begründest du die Mindestzahl der Brücken?"],
    "A14-T14-c": ["Welche weitere Verknüpfung wäre denkbar?", "Warum bliebe dabei das Bandenmuster gleich?"],
    "A14-T15-a": ["Welche Werte begrenzen die beiden Zeitreihen?", "Wo stimmen die Messwerte überein?"],
    "A14-T15-b": ["Wie bestimmst du die Mengen für beide Zeiten?", "Wie fließen beide Ziele in die Entscheidung ein?"],
    "A14-T15-c": ["Wie vergleichst du die Aktivität nach dem Abkühlen?", "Was belegt dieser Versuch über die Kette?"],
    "A14-T16-a": ["Wer stellt das Elektronenpaar bereit?", "Wohin zeigt der Bindungspfeil?"],
    "A14-T16-b": ["Wie folgt das Verhältnis aus dem Maximum?", "Welcher Partner begrenzt das Signal jeweils?"],
    "A14-T16-c": ["Welche Information liefert das Maximum zur Kontaktzahl?", "Wie weit lässt sich das Modell übertragen?"],
    "A14-T17-a": ["Welche Anzeigen beobachtest du bei den drei Proben?", "Welche Gruppe erfasst der Test im Modell?"],
    "A14-T17-b": ["Wie rechnest du die Verdünnungen zurück?", "Wie vergleichst du die möglichen Wertebereiche?"],
    "A14-T17-c": ["Wie erklären zwei reine Lösungen dasselbe Signal?", "Wann ist die Kalibrierung übertragbar?"],
    "A14-T18-a": ["Wie unterscheidet sich jede Fraktion von Wasser?", "Wo würde eine Stoffdeutung beginnen?"],
    "A14-T18-b": ["Welche Referenzen erklären die vier Signale?", "Wie eindeutig ist die Zuordnung des kleinen Stoffes?"],
    "A14-T18-c": ["Welches Warnsignal gehört zu welchem Fehler?", "Was bleibt auch bei unauffälligen Kontrollen offen?"]
  };

  function art(t) {
    if (!fragen[t.id]) return '';
    if (!t.felder?.length) return 'offen';
    if (t.felder[0].optionen) return 'Auswahl';
    return t.felder.length > 1 ? 'Zahlenfelder' : 'Zahlenwert';
  }

  function kriterien(t) {
    return '<ol class="prueffragen">' + fragen[t.id].map(f => '<li>' + f + '</li>').join('') + '</ol>';
  }

  function grenze(t) {
    const typ = art(t);
    if (!typ) return '';
    const abi = t.id.startsWith('A14-');
    // Die Titel stammen wie die Fragen aus den lokalen Aufgabendaten.
    const namen = (t.felder || []).map(f => f.titel.split(' · ')[0].replace(/ \(nur Zahl.*$/, '')
      .replaceAll('&', '&amp;').replaceAll('<', '&lt;'));
    let umfang = 'Keine automatische Prüfung.';
    if (t.id === 'A01-09') umfang = 'Automatisch prüfbar sind nur die Gesamtladungen von A, B und C.';
    else if (namen.length) {
      const was = t.rechnung ? 'Zahlenwert der Wahlrechnung' : typ;
      umfang = 'Automatisch prüfbar · nur ' + (typ === 'Zahlenwert' ? 'der ' : 'die ') + was + ' „' + namen.join('“, „') + '“';
    }
    const vergleich = abi ? (t.uebung
      ? 'Vergleiche den vollständigen Auftrag mit dem Erwartungshorizont. Die Übung gibt keine BE.'
      : 'Vergleiche deine Antwort mit dem Erwartungshorizont. Die BE schätzt du selbst ein.')
      : typ === 'offen' ? 'Vergleiche deine gesamte Antwort mit der Musterlösung.'
      : 'Vergleiche deinen Lösungsweg selbst mit der Musterlösung.';
    return '<div class="vergleich03"><strong>' + umfang + '</strong> ' + vergleich
      + (abi ? '' : kriterien(t)) + '</div>';
  }

  function meldung(t, gueltig, richtig, hinweis) {
    const typ = art(t);
    const abi = t.id.startsWith('A14-');
    let s;
    if (typ === 'Auswahl') {
      s = !gueltig ? 'Wähle zuerst eine Option.' : richtig ? 'Die Auswahl stimmt.' : 'Überprüfe deine Auswahl.';
    } else if (typ === 'Zahlenfelder') {
      const was = t.id === 'A01-09' ? 'drei Gesamtladungen' : 'beiden Zahlenwerte';
      s = !gueltig ? 'Trage in jedes Zahlenfeld eine Zahl ein.' : richtig ? 'Die ' + was + ' stimmen.' : 'Prüfe die ' + was + ' noch einmal.';
    } else {
      s = !gueltig ? 'Gib eine Zahl ohne Einheit ein. Komma und Punkt sind möglich.'
        : richtig ? 'Der Zahlenwert stimmt.' : hinweis || (abi ? 'Prüfe Zahlenwert und Rundung.' : 'Überprüfe deinen Zahlenwert.');
    }
    return s + (abi ? ' Vergleiche deinen Lösungsweg selbst mit dem BE-Raster.'
      : ' Deine Begründung prüfst du selbst.');
  }

  return {art, kriterien, grenze, meldung};
})();
