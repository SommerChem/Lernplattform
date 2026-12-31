# SommerChem · Patchnotes

**Stand 31.12.2026** · Kepler-Gymnasium Pforzheim · Chemie LK 2028

| Stand | Was ist verfügbar? |
| --- | --- |
| Lokal | **7.0b** · Parallelklassen, Codes und Freigaben. Klasse 10 bleibt ohne Fachmodule und startet ohne eingerichtete Klassen. |
| Freigaben | LK ohne Code. Module 00–02 offen, 03 gesperrt, 04 und 05 in Planung. Neo Tokio über die Schnellchecks in 00–02. Vegas und Abitur-Endgegner bleiben gesperrt. |
| Geprüft | Isolierte Chrome-Profile, zwei Klassen, vier Freigabestände, getrennte Exporte, LK-Lernstände und Links. Einzelheiten im Eintrag zu 7.0b. |
| Offen | Sichtprüfung und manueller Commit durch die Lehrkraft. Vollständige Lernstandstrennung und mögliche Migration folgen in 7.0c. |
| Veröffentlichung | 7.0b liegt ausschließlich lokal vor. Letzte dokumentierte Live-Stichprobe am 30.12.2026 für 6.20.3. |

## Dezember 2026

Das Datum bezeichnet den lokalen Abschluss oder den Paketabschluss. Die jüngsten Änderungen stehen oben. Zusammengehörige Arbeitsschritte sind unter ihrem gemeinsamen Uploadpaket gebündelt. Die Angaben zum Online-Stand stammen aus den damaligen Übergabeberichten.

### 31.12.2026 · 7.0b · Klassencodes, Parallelklassen und differenzierte Freigaben

**Basis** · Von der Lehrkraft bestätigter Abschluss von 7.0a auf `develop-7` bei `e97e957` einschließlich 6.24. Lernbereichsauswahl und Register in den Arbeitsdateien geprüft. Keine Git-Aufrufe, keine Live-Prüfung, kein Uploadpaket und keine Veröffentlichung.

**Erste Parallelklasse und spätere Änderungen**

1. Im Terminal mit `cd "/Users/tim/Documents/GitHub/Lernplattform"` in den Projektordner wechseln. `./SommerChem-Vorschau.command --klassen` öffnet die [lokale Klassenverwaltung](http://127.0.0.1:18765/klassen). Läuft die Lehrkraft-Vorschau bereits mit dem neuen Starter, genügt dieser Link. Der Doppelklick auf den Starter öffnet weiterhin die Vorschau auf Port 18765 mit erweiterten LK-Freigaben.
2. Beim ersten Start unter Klasse 10 „Klasse anlegen“ wählen. Name, Schuljahr im Format 2026/27 und eigenen Code eintragen. 6–10 Buchstaben A–Z oder Ziffern 2–9 verwenden, ohne I und O. Äußere Leerzeichen und Groß-/Kleinschreibung spielen keine Rolle. Codes sind auch zwischen Bereichen eindeutig. „Entwurf übernehmen“ wählen.
3. Über „Duplizieren“ die Parallelklasse mit neuem Namen und eigenem Code anlegen. Ausgewählte Freigaben prüfen und anpassen. Jede neu angelegte Klasse erhält eine eigene ID, auch bei gleicher Bezeichnung im Folgejahr. Der Pilot bietet aktuell keine Fachkapitel zur Auswahl.
4. Sobald ein Modul vorliegt, unter „Bearbeiten“ für jede Klasse „Gesperrt“, „Einzeln“ mit den gewünschten Häkchen oder „Alle verfügbaren Kapitel“ wählen. „Wirksam nach Übernahme“ prüfen, übernehmen und „Schülervorschau“ öffnen. Diese verwendet die regulären Regeln und die gemeinsame Kapitelnavigation. Der Entwurf verändert den gültigen Arbeitsstand erst nach erfolgreicher Prüfung.
5. Unter „Bearbeiten“ bei Bedarf den Code ändern und den Ersatz bestätigen oder „Deaktiviert“ bzw. „Archiviert“ wählen. „Aktiv“ reaktiviert die Klasse. Anschließend ist eine neue Zuordnung erforderlich. Ersetzte Codes bleiben in der Arbeitsdatei als gesperrte Prüfwerte vermerkt. Beim Umbenennen oder Ändern der Freigaben bleibt die Zuordnung bestehen.
6. **Nach jeder Änderung** „Arbeitsdatei sichern“ und die neueste `SommerChem-Arbeit.json` mit Klartextcodes und Archiv privat außerhalb des Projekts aufheben. In der nächsten Sitzung zuerst über „Arbeitsdatei laden“ öffnen, auch wenn gerade alle Klassen inaktiv sind. Keine veralteten Stände zurückkopieren. Die Arbeitsdatei gehört weder in die Lernstandssicherung noch auf den Webserver.
7. „Schülerexport“ wählen. Nur den geprüften Download unter dem exakten Namen `klassen.json` nach `/Users/tim/Documents/GitHub/Lernplattform/` neben `index.html` legen und die bisherige Datei ersetzen. Etwaige Nummern im Downloadnamen entfernen. Der Starter schreibt keine Dateien. Auf einem anderen Gerät greifen Änderungen erst, wenn die Lehrkraft die aktualisierten Dateien dort bereitgestellt hat und der Bereich neu aufgerufen oder geladen wird.
8. Im zweiten Terminal im selben Ordner `./SommerChem-Vorschau.command --schueler` starten. In der [Schüleransicht](http://127.0.0.1:18767/?bereich=auswahl) Klasse 10 wählen und den ersten Code bestätigen. Mit „Klasse wechseln“ die zweite Klasse prüfen. „Klasse verlassen“ entfernt nur diese Zuordnung. Beide Server jeweils mit Ctrl+C beenden.

**Technik und Grenzen**

- `lernbereiche.js`, `index.html`, `startseite.js` und `startseite.css` erhalten Auswahl und Titelbild. Die reguläre `klassen.json` ist leer. Ein Schülerexport enthält nur aktive Klassen mit Bereich, ID, Name, Codestand, SHA-256-Prüfwert und Regeln. Codes steuern die Anzeige. Ausgelieferte Daten und statische Inhalte bleiben einsehbar.
- `kurszugang.js`, `klassen.js` und `klassenansicht.js` prüfen Bestand, allgemeine Regel und Klassenregel. „Alle“ reicht höchstens bis zur allgemeinen Freigabe. Fehlende Regeln und leere Einzellisten öffnen keine Kapitel. Widersprüche, doppelte Zuordnungen oder unbekannte IDs machen den Klassenexport ungültig. Der LK funktioniert unabhängig davon. Die Verwaltung in `SommerChem-Vorschau.command` ist nur über den lokalen Lehrkraft-Starter verfügbar.
- `sommerchem:<Basispfad>klasse:v1:<Bereich>` speichert nur Klassen-ID und Codestand. Die Ansicht prüft die Konfiguration beim Öffnen, bei der Kapitelnavigation und nach Änderungen in einem zweiten Tab erneut. Bei blockiertem Speicher gilt die Zuordnung vorübergehend bis zum Verlassen oder Neuladen der Seite. Das Profil enthält keine dauerhaften Freigaben.
- LK-Leser und -Schreiber bleiben unverändert. `lernstand-speicher.js` erfasst im Export nur bekannte LK-Felder. Lernstandsdialoge und Auftragsantworten hängen an `LKTransfer`. Die automatische Vergabe in `schnellcheck/stand.js` benötigt den LK-Schreibzugriff aus `theme.js`. Klasse 10 hat weder diesen Zugriff noch eigene Aufgaben, Lernzettel, Schnellchecks oder Lernaufträge. Die fachliche Trennung und eine gegebenenfalls nötige Migration folgen in 7.0c.

**Lokale Abnahme**

- Beide Startermodi mit `--test` geprüft. Der bestehende Schülerprozess auf Port 18767 lieferte die geprüften Arbeitsdateien unverändert aus. Port 18765 lief mit dem neuen Starter. Kein Verwaltungsweg und keine Vorschau-Erweiterung auf dem Schülerport. Eigener Vorher-Nachher-Vergleich der Arbeitsdateien ohne Git.
- Echte Browserläufe in Chrome (headless) mit separaten Testprofilen. Erstbesuch, leere Pilotansicht, zwei Klassen ohne Fachmodule, Eingabe per Tastatur, Leerzeichen, falscher, leerer und doppelter Code, Abbruch, Wechsel, Verlassen, Neuladen und Browserneustart geprüft. Verwaltungsabläufe einschließlich Duplizieren, neuer ID im Folgejahr, Umbenennen, bestätigtem und abgebrochenem Codewechsel, Ablehnung ersetzter Codes, Deaktivierung, Archiv und Reaktivierung geprüft. Arbeitsdatei tatsächlich heruntergeladen und erneut eingelesen. Fünf fehlerhafte Dateien abgewiesen, gültiger Stand blieb erhalten.
- Der Schülerexport wurde im getrennten Profil ausschließlich als lokale Testantwort für `klassen.json` verwendet. Nur in den Testantworten gab es ein Modul mit drei Kennungen. Beide Klassen durchliefen dieselbe Übersicht und dieselben Direktziele. Vorwärts, rückwärts, Rücknahme, zweiter Tab, Browser-Zurück und vollständige Modulsperre geprüft. Die Schülervorschau respektierte die allgemeine Sperre.

| Im Browser geprüfter Stand | 10a · erreichbare Kapitel | 10b · erreichbare Kapitel |
| --- | --- | --- |
| Anfang | 1, 2 | 1 |
| 10b erweitert | 1, 2 | 1, 2, 3 |
| 10a gesperrt | keine | 1, 2, 3 |
| Kapitel 3 allgemein gesperrt | keine | 1, 2 |

- LK-Stichproben in Chrome mit B01-Schnellcheck und Fortsetzung, Kacheln 00–02, Sperre 03 mit Rückweg, Teilfreigaben 00 und 03 einschließlich gesperrtem Lernzettel, altem Gleichgewichtslink sowie synthetischem Lernauftrag mit Antwort, Nachlesen in S07 und Rückweg. Fachliche Speicherwerte und vollständige Exportfelder beim Bereichswechsel identisch. Keine fehlenden Ressourcen oder JavaScript-Ausnahmen in den abschließenden Abläufen.
- Simulationen im Browser für Speichersperre, weiteren Codebereich und 44 vollständige Schnellchecks. Neo Tokio wurde erst im LK vergeben. Browser-Zurück wurde real geprüft. Eine echte Wiederherstellung aus dem Back-Forward-Cache war nicht nachweisbar, die Ereignisse mit `persisted` wurden zusätzlich simuliert.
- Breiten 320, 768 und 1366 px im Browser geprüft, Screenshots stichprobenartig gesichtet. Kein horizontaler Überlauf der geprüften Bedienfelder. Keine physischen Mobilgeräte, weiteren Browser, vollständige Kapitelprüfung oder manuelle Unterrichtsabnahme. Der Dateiaustausch im regulären Projekt bleibt der Lehrkraft überlassen.

### 31.12.2026 · 7.0a · Mehrstufenarchitektur und Klasse-10-Pilotbereich

- **Basis** · `develop-7` ab `40ebb64`, lokaler Merge von `main` (`84419df`, einschließlich 6.24) ohne Commit. Die Konflikte in `.gitignore` und den Patchnotes sind gelöst. Beide Ausschlussregeln, der V7-Starter und die bisherige Versionshistorie bleiben erhalten.
- **Einstieg** · Das Register in `lernbereiche.js` ordnet den Bereichen `lk` und `klasse-10` ihre Module zu. Die Startseite nutzt dasselbe Titelbild und die gemeinsame Farbwahl. Nur im LK werden die Modulübersicht, Lernaufträge und Lernstandsdialoge aktiviert. Klasse 10 zeigt den Vorbereitungsstand. Über „Lernbereich wechseln“ gelangt man zurück zur Auswahl.
- **Lernstände** · Die Auswahl nutzt ausschließlich `sommerchem:<Basispfad>lernbereich:v1`. Bestehende LK-Schlüssel und Datenformate bleiben unverändert. Ohne Auswahl führen erkennbare LK-Lernstände direkt zum LK. LK-Direktlinks haben auch bei gespeicherter Klasse 10 Vorrang. Die Auswahl und der Pilot lösen keine LK-Wiederherstellung oder Belohnung aus. Neue Fachkennungen folgen dem Schema `Bereich/Modul/Aufgabe`. Die Auswahl dient der Navigation und bietet keinen Zugangsschutz.
- **Dateien für 7.0a** · `index.html`, `lernbereiche.js`, `startseite.js`, `startseite.css`, `lernstand-speicher.js`, `lernstand.js`, `mein-lernstand.js`, `schnellcheck/stand.js`, `ChemieLK_Abitur2028_Gleichgewicht/assets/js/theme.js`, `SommerChem-Vorschau.command` und diese Patchnotes.
- **Geprüft** · Chrome mit separatem Testprofil, Erstbesuch, erkannter LK-Bestand, Neuladen und Browserneustart, Zurück, Mobilmenü, Module 00–02, Sperre 03, PSE und B01-Schnellcheck mit Fortsetzen. Die gespeicherten LK-Werte und Exportfelder blieben bei LK → Klasse 10 → LK identisch. Bei 44 simulierten Abschlüssen in 00–02 wurde Neo Tokio erst im LK vergeben. Alte Kapitel- und Lernstandslinks sowie ein temporärer Testauftrag mit Antwort und Rückweg über S07 funktionierten. Der reguläre Auftragskatalog war leer.
- **Darstellung und Grenzen** · Stichproben bei 320, 360, 390, 768 und 1366 px, Tastaturauswahl und Navigation bei gesperrtem Speicher. Keine abgeschnittenen Bedienelemente, JavaScript-Fehler oder fehlenden Ressourcen in den geprüften Abläufen. Keine physischen Mobilgeräte, weiteren Browser oder vollständige Kapitelprüfung. Ohne Browserspeicher gilt die Auswahl nur für die jeweilige URL.
- **Lokale Vorschau** · Im Terminal im Repository `./SommerChem-Vorschau.command --schueler` starten. Die Schüleransicht öffnet sich auf `http://127.0.0.1:18767/`. Mit `?bereich=auswahl` lässt sich die Auswahl direkt aufrufen. Ein Doppelklick auf `SommerChem-Vorschau.command` öffnet weiterhin die Lehrkraft-Vorschau mit erweiterten Freigaben auf Port 18765. Getrennte Browserspeicher, beide Server mit Ctrl+C beenden. Beide Varianten mit `--test` geprüft, Browsertests in der Schüleransicht.
- **Ausblick** · 7.0b ergänzt Klassen und differenzierte Freigaben. 7.0c trennt die fachlichen Lernstände vollständig und behandelt die Migration.

### 31.12.2026 · 6.24 · Multiple Choice in den Schnellchecks

**Nur lokal auf `main`** · 55 neue Fragen in 47 Kapiteln · 33 mit einer richtigen Antwort und 22 mit mehreren richtigen Antworten

- **00 Grundlagen** · 105 → 124 in 17 ergänzten Kapiteln. Die Lernenden prüfen unter anderem Einheiten, erkennen den begrenzenden Stoff am Teilchenbild und unterscheiden beim Verdünnen die Teilchenzahl im Gefäß von der Konzentration.
- **01 Chemisches Gleichgewicht** · 25 → 34 in allen fünf Kapiteln. Neu sind unter anderem die Deutung einer Nettorate, der Vergleich von Umsatz und Durchsatz sowie das Nachlösen aus einem Bodensatz.
- **02 Säure-Base** · 92 → 106 in 14 ergänzten Kapiteln. Neue Fragen vergleichen Pufferproben, prüfen die Folgen einer Luftblase in der Bürette und unterscheiden Start-pH und Verbrauch bis zur Äquivalenz. S09 behält seine sieben Fragen.
- **03 Aminosäuren, Peptide und Proteine** · 65 → 78 in elf ergänzten Kapiteln. Schwerpunkt sind mittlere Ladung, neue Endgruppen nach einer Spaltung und die Auswertung von Proteinversuchen. Die Kapitelsperre gilt weiterhin.
- **Lernstand** · Die 287 bisherigen Fragen behalten Reihenfolge, Kennungen und Antwortschlüssel. Alte Runden, Wiederholungen und Ergebnisse behalten ihren Umfang. Beim Neustart steht der erweiterte Satz bereit. Für Neo Tokio zählen weiterhin die abgeschlossenen Schnellchecks in 00–02, auch aus bisherigen Sicherungen.
- **Lokal geprüft** · Alle 342 Fragen mit Register und gemischten Optionen abgeglichen. In einer Simulation wurden Auswahl, Hinweis, Rückmeldungen, Fortsetzen, Wiederholen, Neustart und Rückwege geprüft. Export und Import aus 6.20 sowie mit erweiterten Fragensätzen, Ablehnung fehlerhafter Daten und die Vergabe von Neo Tokio wurden mit Testdaten geprüft. Die Browserprüfung bei 360 px und per Tastatur war in der Arbeitsumgebung blockiert. Keine Live-Prüfung.

### 31.12.2026 · 6.23d · Startseite und alle Module

- Lokal stehen 16 Paletten zur Wahl. Flammenprobe, pH-Indikator, Periodensystem, Retro 80s, Breaking Bad, Einhorn und Kreidetafel entfallen auch bei Zufall und Chamäleon. Bei einer entfernten festen Auswahl erscheint Original.
- Das Startbild zeigt die aktive Erlebniswelt ohne zusätzliche Namenszeile. In der Auswahl bleiben die Namen erhalten.
- **Upload vorbereitet** · `Upload_Update_6.23d.zip` · Basis 6.20.3 oder 6.21e · 2 Dateien. Ersetzt kein Paket. Public und ZIP enthalten die aktualisierten Dateien `kursdesign.css` und `ChemieLK_Abitur2028_Gleichgewicht/assets/js/theme.js` ohne Vorschauwelten. Onlinegang offen.

### 31.12.2026 · 6.23c · Vegas After Dark · lokale Offline-Vorschau

- `SommerChem-Vegas-6.23c.html` zeigt die Module 00–02 mit eigenem SommerChem-Leuchtstern, sechs Stickern und der Palette Marquee. Die Mobilansicht lässt sich am Rechner zuschalten. Drei Beispielkapitel mit Formeln, Hinweisen und Lösungen sowie drei Schnellcheckfragen zeigen die Lesbarkeit im Lernbetrieb. Der Wechsel zwischen Vegas und Standard erhält die aktuelle Auswahl.
- In Chrome offline aus der Datei geprüft, unter anderem bei 1366, 390 und 320 px simuliert. Richtige und falsche Rückmeldungen, Fortschritt, Ergebnis und Neustart geprüft. Tastaturfokus und Kontraste stichprobenartig geprüft, reduzierte Bewegung simuliert. Kein Smartphone-Test. Keine externen Aufrufe oder Speicheränderungen beobachtet.
- Die Lehrkraft hat die Optik von Vegas After Dark am 31.12.2026 freigegeben. Die Freischaltbedingung für den Schnellcheck legen wir später gemeinsam fest. Auch bei voller Punktzahl erfolgt keine Freischaltung. Sammlung, Kursfortschritt, Kursdateien, Public und vorhandene Pakete bleiben unverändert. Kein Uploadpaket, keine Veröffentlichung und keine Live-Prüfung.

### 31.12.2026 · 6.23b · Neo Tokio · lokale Offline-Vorschau

- `SommerChem-Neo-Tokio-6.23b.html` zeigt die Module 00–02 mit Hochbahn, Kirschblüten, Stickern und der Palette Sakura. Drei Beispielkapitel mit Formeln, Hinweisen und Lösungen sowie ein Schnellcheck mit drei Fragen machen die Lesbarkeit im Lernbetrieb prüfbar. Der Wechsel zur Standardansicht erhält die aktuelle Auswahl im Tab.
- In Chrome offline bei simulierten 1366, 390 und 320 px geprüft. Richtige und falsche Rückmeldung, Fortschritt, Ergebnis und Neustart funktionieren. Kontraste und Tastaturfokus stichprobenartig geprüft, reduzierte Bewegung simuliert. Keine externen Aufrufe oder Änderungen am Browserspeicher festgestellt.
- Die Lehrkraft hat die Optik am 31.12.2026 freigegeben. Die Schnellcheck-Bedingung wird später gemeinsam und unabhängig von Backrooms festgelegt. Die Kursfreischaltung bleibt deaktiviert. Sammlung und Kursfortschritt bleiben unverändert. Kursdateien, Public und Paket 6.21e unverändert. Kein Uploadpaket und keine Live-Prüfung.

### 31.12.2026 · 6.23a · Backrooms · lokale Offline-Vorschau

- In `SommerChem-Backrooms-6.23a.html` lassen sich die Module 00–02 beispielhaft in einem eigenen Büroflur mit Senfpalette und Stickern erkunden. Drei kurze Kapitel mit Lösungen und ein Schnellcheck mit Rückmeldungen zeigen die Lesbarkeit beim Lernen. Ein Weltwechsel erhält den aktuellen Bearbeitungsstand im Tab.
- WebKit mit simulierten Breiten von 1280, 390 und 320 px geprüft. Auf schmalen Bildschirmen steht der Fortschritt über den Antworten. Beide Rückmeldungen, Ergebnis und Neustart geprüft. Keine Speicherung, keine Aufnahme in die Sammlung und keine Freischaltung.
- Nur lokale Designabnahme vorbereitet. Kursaufgaben, Public und Paket 6.21e unverändert. Kein Uploadpaket und keine Live-Prüfung.

### 31.12.2026 · 6.22a–b · Abitur-Endgegner · lokale Vorschau

**Nur lokal** · Die ursprünglich vorgesehene Vergabe über Modul 01 ist aufgehoben. Weder neue noch bestehende Abschlüsse schalten die Welt frei. Sie zählt nicht zum Sammlungsfortschritt. Die Freischaltbedingung wird später bestimmt. Die Welt bleibt aus Uploadpaketen ausgeschlossen. Ein Drache mit Doktorhut, goldene Wappen und rotgoldene Rahmen begleiten den Kurs bis ins Abiturtraining. Die bisherige Farbpalette bleibt einzeln wählbar. Kein neues Paket und keine Veröffentlichung.

### 31.12.2026 · Projektorganisation · alle Module

Lokale Arbeitsregeln und Kurzstand ergänzt. Neue Arbeiten übernehmen dokumentierte Prüfergebnisse. Live-Prüfungen erfolgen nur auf Wunsch oder bei konkreten Live-Problemen. So bleibt mehr Zeit für die Kursinhalte. Website und Paket bleiben unverändert.

### 30.12.2026 · 6.21a–e · Periodensystem für alle Module

**Upload vorbereitet** · `Upload_Update_6.21e.zip` · Basis 6.20.3 · Veröffentlichung ausstehend

- 6.21e bündelt alle PSE-Änderungen in 93 Dateien. Vier Dateien werden ersetzt, 89 kommen hinzu. Die Freigaben bleiben erhalten.
- Für GitHub die ZIP entpacken und `index.html` und den mitgelieferten Ordner `Elemente` zusammen ins Hauptverzeichnis hochladen. Bereits vorhandene Dateien im Ordner beibehalten. Die früheren Vorschauen werden dafür nicht benötigt.
- Am entpackten Paket bestanden alle 296 lokalen WebKit-Prüfpunkte. Mobilansichten wurden über Fensterbreiten ab 320 Pixeln geprüft. Ein Test am Smartphone und die Online-Prüfung stehen aus.

#### 6.21d · Elementvergleich im Periodensystem

- Unter „Vergleichen“ lassen sich zwei beliebige Elemente auswählen und ihre Schalenmodelle, Außenelektronen und Positionen im PSE nebeneinander untersuchen. Weitere Stoff- und Atomdaten lassen sich aufklappen.
- Für Klasse 9 führen Na/Mg, Li/Na und He/Ne zu den Zusammenhängen zwischen Periode, Hauptgruppe und Schalenbesetzung. Eine Leitfrage und eine aufklappbare Erklärung begleiten jedes Paar.
- Die kleine Vorschau `SommerChem-Elementvergleich-6.21d.html` zeigt nur den Vergleich. `SommerChem-PSE-6.21d-Offline.zip` enthält das eigenständige PSE mit Bildern auf Basis von 6.21c und dem neuen Vergleich, 215 Dateien. Beide laufen ohne vorherige Installation einer Basisversion.

#### 6.21c · Elementfotos im Periodensystem · Einzeldatei `SommerChem-PSE-6.21c.html`

- 88 Steckbriefe zeigen den elementaren Stoff als vergrößerbares Foto. Darunter sind alle Elemente von Wasserstoff bis Neodym. Über „Illustration“ bleibt der Bezug zur bisherigen Frage erhalten.
- Bildunterschriften erklären besondere Aufnahmebedingungen wie die elektrische Anregung von Gasen. Unter jedem Foto sind Quelle und Lizenz verlinkt.
- Bei 30 Elementen ohne geeignetes Foto ist die Illustration ausdrücklich gekennzeichnet. Die Tageskarte bleibt unverändert.

#### 6.21a/b · Periodensystem für alle Module · Einzeldatei `SommerChem-PSE-6.21b.html`

- Die kompakte Ansicht zeigt Ordnungszahl und Symbol mit Radioaktivitätshinweis. Die erweiterte Ansicht ergänzt Masse und Elektronegativität. Der Browser merkt sich die Auswahl.
- Auf dem Smartphone lassen sich Perioden in der Miniatur wählen und einzelne Elemente in der vergrößerten Tabelle antippen. Die Suche nennt die Periode.
- Alle 118 Steckbriefe zeigen Schalenbesetzung und Außenelektronen im vergrößerbaren Modell. Die Elektronenkonfiguration lässt sich aufklappen. Ab Rutherfordium sind theoretische Vorhersagen gekennzeichnet.
- Die Designvorschau `SommerChem-PSE-6.21a.html` enthielt 92 Modelle und ein Fotobeispiel für Kupfer. Die Fotosammlung kam mit 6.21c hinzu.

### 30.12.2026 · 6.20.3 · Fokusrahmen in Modul 01 und im Esterlabor

**Online am 30.12.2026 · Stichprobe in Modul 01** · `Upload_Update_6.20.3.zip` · Basis 6.20.2 · 1 Datei

- Beim Antippen von Reitern und beim Kapitelwechsel entfällt der erzwungene Rahmen. Die Tastaturmarkierung bleibt erhalten. Auf dem gemeldeten Gerät sind weiterhin Linien sichtbar. Ursache noch offen.

### 30.12.2026 · 6.20.2 · Startseite und Modul 01

**Online bestätigt und stichprobenartig geprüft am 30.12.2026** · `Reparatur_6.20.2.zip` · Basis 6.20 einschließlich Fehlablage 5b75ec4 · 3 Dateien · ersetzt `Upload_Update_6.20.1.zip`

- Beim ersten Aufruf war noch die alte Fassung sichtbar. Nach Neuladen öffneten sich die Themenauswahl und in G01–G05 jeweils Wiederholen, Schnellcheck, Üben und Vertiefen sowie die Modulübersicht. Im nachgestellten Upload stimmen alle 409 vorgesehenen Dateien mit der öffentlichen Zielkopie überein. Das zusätzliche Skript im Hauptverzeichnis bleibt ungenutzt.

### 30.12.2026 · 6.20.1 · Modul 01

**Am 30.12.2026 eine Ebene zu hoch hochgeladen · ersetzt durch 6.20.2** · `Upload_Update_6.20.1.zip` · Basis 6.20 · 2 Dateien

- In allen fünf Kapiteln bleibt die ausgewählte Ansicht für Wiederholen, Üben und Vertiefen geöffnet. Die Modulstartseite hatte die Inhalte direkt wieder überschrieben. 31 Navigationsfälle im Skripttest bestanden. Browserprüfung offen.

### 30.12.2026 · 6.20a–f · Freiwillige Schnellchecks

**Vollständiger Upload am 30.12.2026 bestätigt · Live-Prüfung offen** · `Upload_Update_6.20.zip` · Basis 6.19i oder 6.19m · 81 Dateien · ersetzt für diesen Upload `Upload_Update_6.19m.zip`

- **Module 00–03** · Grundlagen mit 105 Fragen, chemisches Gleichgewicht mit 25, Säure-Base mit 92 und Aminosäuren, Peptide und Proteine mit 65. Der Kurs kann einzelne Antworten prüfen und erfährt, warum eine Auswahl falsch oder unvollständig war.
- **Üben** · In jeder Runde wechseln die Antwortpositionen. Die Auswertung trennt den Erstversuch von späteren Verbesserungen. Wer möchte, wiederholt nur offene Fragen oder wechselt zu den schriftlichen Aufgaben.
- **Lernstand** · Angefangene Runden lassen sich pro Kapitel fortsetzen und mit der Gesamtsicherung übertragen. Abschlüsse und Freischaltungen bleiben unabhängig davon. Die visuelle Browserprüfung steht noch aus.

### 29.12.2026 · 6.19m · Abiturtraining und 3D-Titrationslabor

**Online in Stichproben am 30.12.2026 geprüft** · 3D-Labor S17 sichtbar und Modul 03 gesperrt · `Upload_Update_6.19m.zip` · Basis 6.19i · 31 Dateien

- **Abiturtraining 01–03** · In jedem Modul gibt es sechs kürzere Übungen und vier umfangreiche Prüfungsaufgaben. 6.19j betrifft das chemische Gleichgewicht, 6.19k die Säure-Base-Gleichgewichte und 6.19l Aminosäuren, Peptide und Proteine. Frühere Bearbeitungen bleiben zugänglich.
- **Titration in S17** · Lernende können Salzsäure und Essigsäure in 3D titrieren und zunächst eigene Messwerte aufnehmen. Die Modellkurve lässt sich zum Vergleich einblenden. Die bisherige 2D-Ansicht bleibt erhalten.
- **Auswertung** · Beide Ansichten bieten den Universalindikator an. Seine Farben zeigen ungefähre pH-Bereiche an. Bei Essigsäure eignet sich der Wechsel zu Grün nicht als Kriterium für den Äquivalenzpunkt.
- **Lernstand** · Der 3D-Reiter lässt sich wieder aufrufen. Wer die Messreihe behalten möchte, exportiert sie vor dem Verlassen der Seite als CSV.

### 29.12.2026 · 6.19i · Lernzettel für drei Module

**Online stichprobenartig geprüft** · `Upload_Update_6.19i.zip` · Basis 6.19g · 5 Dateien

- **01** · Sechs Seiten mit acht Abbildungen und 14 Selbstkontrollen zum chemischen Gleichgewicht.
- **02 und 03** · Die Lernzettel aus 6.19h helfen bei der Wahl des passenden Rechenmodells in Säure-Base-Aufgaben und trennen bei Proteinen den Kernstoff vom Wahlteil.

### 29.12.2026 · 6.19g · Interaktive Versuche und Abbildungen

**Online stichprobenartig geprüft** · `Upload_Update_6.19g.zip` · Basis 6.19f · 56 Dateien

- **01** · Ein Leitversuch zur Silberchloridfällung, eine interaktive Konzentrationstabelle und eine animierte Ammoniakanlage ergänzen die Gleichgewichtskapitel.
- **02** · Lernende vergleichen zwei Proben auf der pH-Skala und untersuchen unter anderem Puffer, Salzlösungen, Neutralisation und Leitfähigkeitstitrationen.
- **03** · Modelle zu Protonierung, Elektrophorese, Peptidbindung und Denaturierung sind in die Kapitel eingebunden. Die öffentliche Sperre bleibt bestehen.

### 27.12.2026 · 6.19f · Element des Tages und Periodensystem

**Online stichprobenartig geprüft** · `Browser_Upload_6.19f.zip` · Basis 6.18 · 127 Dateien

Die Startseite verbindet die tägliche Elementfrage mit dem interaktiven Periodensystem. Alle 118 Elemente haben ein bebildertes Porträt. Die Themenkategorien bleiben erhalten und auf kleinen Bildschirmen gibt es ein eigenes Menü. Das Browserpaket verteilt den Inhalt von `Upload_Update_6.19f.zip` auf zwei Uploads.

### 27.12.2026 · 6.18 · Sammlung im Lernstand

**Online bestätigt** · `Upload_Update_6.18.zip` · Basis 6.17g · 3 Dateien

„Mein Lernstand“ zeigt, wie viele Welten und Sticker bereits gesammelt wurden. Noch gesperrte Motive und ihre Freischaltbedingungen bleiben verborgen.

### 27.12.2026 · 6.17g · Aktuelle Lernaufträge

**Online mit 6.18 bestätigt** · `Upload_Update_6.17g.zip` · Basis 6.16j · 66 Dateien

Der neue Kurskopf trägt den Namen SommerChem. Aktuelle Lernaufträge haben einen eigenen Bereich. Der öffentliche Katalog startet leer. Editor und Beispielauftrag bleiben bei der Lehrkraft.

### 27.12.2026 · 6.16j · Kernaufgaben und freiwillige Übungen

**Uploadpaket erstellt** · `Upload_Update_6.16j.zip` · Basis 6.15f · 83 Dateien

Aufgaben und Hilfen zu Säure-Base-Gleichgewichten sowie Aminosäuren und Proteinen wurden überarbeitet. In Modul 03 zählen 60 Kernübungen für den Abschluss der vier Gruppen. Die 14 Wahlübungen können Lernende überspringen.

### 25.12.2026 · 6.15f · Lernstand auf ein anderes Gerät mitnehmen

**Online stichprobenartig geprüft** · `Upload_Update_6.15f.zip` · Basis 6.14f · 68 Dateien

Lernende können ihren Fortschritt als Datei sichern und auf einem anderen Gerät laden. Der Lernstand bleibt im jeweiligen Browser gespeichert. Ein automatischer Geräteabgleich findet nicht statt.

### 23.12.2026 · 6.14f · Erlebniswelten und Sticker

**Online stichprobenartig geprüft** · `Upload_Update_6.14f.zip` · Basis 6.11f · 98 Dateien

Acht Welten und 20 Sticker gehören zum Paket. Beim Wechsel der Welt passen sich Farbpalette und Aufgabenrahmen an. **6.14f ersetzt das unveröffentlichte Paket 6.14d** (`Upload_Update_6.14d.zip`) vollständig.

### 21.12.2026 · 6.11f · Eingaben, Speichern und Drucken

**Online stichprobenartig geprüft** · `Upload_Update_6.11f.zip` · Basis 6.13d.1 · 100 Dateien

Die Zahlenprüfung erkennt fehlerhafte Eingaben zuverlässiger. Bei Speicherproblemen erscheinen Warnungen. Lange Antworten werden beim Drucken über mehrere Seiten verteilt. Die Versionsnummer folgt hier ausnahmsweise auf 6.13d.1.

### 20.12.2026 · 6.13d.1 · Grundlagen und Weihnachtsdesign

**Online bestätigt** · `Upload_Update_6.13d.1.zip` · Basis 6.10 · 85 Dateien

Modul 00 ergänzt die Kursstufe um 21 Grundlagenkapitel und einen Lernzettel. Die Startseite gruppiert die Module nach Themen. Das Weihnachtsdesign steht zur Auswahl.

### 13.12.2026 · 6.10 · Modul 03 und getrennte Freigaben

**Uploadpaket erstellt** · `Upload_Update_6.10.zip` · 107 Dateien

Das Modul „Aminosäuren, Peptide und Proteine“ umfasst 13 Fachkapitel mit 118 Aufgaben, Abiturtraining, Prüfungsregister und Lernzettel. Die getrennten Fassungen erlauben die Unterrichtsvorbereitung bei gesperrtem öffentlichem Modul 03.

---

Der Rückblick beginnt mit dem ersten V6-Uploadpaket. Einzelne Prüfungen, Dateilisten und technische Zwischenstände stehen im Projektordner unter `Entwicklung/V6`.
