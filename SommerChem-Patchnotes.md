# SommerChem · Patchnotes

**Stand 02.01.2027** · Kepler-Gymnasium Pforzheim · SommerChem

| Stand | Was ist verfügbar? |
| --- | --- |
| Lokal | **7.3b** · Vertikale Ausrichtung der Themenmodule in allen fünf Lernbereichen. |
| Freigaben | LK 00–02 offen, 03 gesperrt, 04 und 05 in Planung. Neo Tokio über die Schnellchecks in 00–02. Vegas und Abitur-Endgegner bleiben gesperrt. |
| Geprüft | Alle 35 Modulkarten in der Lehrkraft-Vorschau bei 320, 390, 768, 1100 und 1280 px. |
| Offen | Sichtprüfung der Editor-Kopfzeile und der separaten Schüleransicht. |
| Veröffentlichung | Push von 7.1f durch die Lehrkraft bestätigt. 7.3b liegt lokal vor. |

## Januar 2027

### 02.01.2027 · 7.3b · Ausrichtung der Modulkarten

- Die 29 Karten ohne Kapitel zentrieren Nummer, Titel und Status gemeinsam in der Höhe. Das gilt auch für die kurzen Titel neben Modul 03 im Basisfach. Karten mit Kapitelzeilen behalten ihre Ausrichtung am oberen Rand.
- Im Leistungsfach umfasst das Symbol bei einer sichtbaren Statuszeile alle drei Textzeilen.
- Lokale Browserprüfung aller 35 Karten bei fünf Breiten. Keine horizontalen Überläufe der Karten und kein messbarer vertikaler Versatz auf ganze Pixel gerundet.

### 02.01.2027 · 7.3a · Bereichsnavigation und Modultitel

- Klasse 8–10 und Basisfach erhalten Übersicht, Lernen und Lernaufträge mit eigenen Ankern `#startinhalt`, `#fachmodule` und `#auftraege`. Die bisherigen LK-Links bleiben erhalten. Die Auftragsansicht zeigt auch bei leerem Katalog einen Hinweis und einen Rückweg.
- Die Modultitel und Kategorien verwenden keine automatische Silbentrennung mehr. In schmalen Karten steht dem Titel die gesamte Kartenbreite zur Verfügung.
- Technische Tests mit 55 und 54 Pfaden sowie simulierte Ansichtswechsel und Direkteinstiege in die Auftragsübersicht mit leerem Katalog bestanden. Die Sichtprüfung im Browser steht aus.

### 02.01.2027 · 7.3 · Themenmodule auf den Bereichsseiten

- Klasse 8, 9, 10 und Basisfach zeigen 6, 7, 7 und 9 Module in insgesamt zwölf Kategorien. Die Karten verwenden die Kursfarben. Auf schmalen Bildschirmen stehen die Kategorien über den Karten.
- Titel, Kategorie und Kapitel stehen in `lernbereiche.js`. In `freigaben.js` hat jede Kombination aus Bereich und Modul eine eigene Regel. Alle 29 Regeln stehen auf `gesperrt`. Ohne verfügbare Kapitel erscheint „In Vorbereitung“ ohne Link. Der Lernstand zählt leere Module nicht als Kapitel.
- 55 und 54 Pfade in den technischen Vorschautests bestanden. In einer simulierten Seitenumgebung stimmen Reihenfolge, Titel und Nummern mit der Matrix überein. Mit Testkapiteln wurden Sperre, Einzel- und Gesamtfreigabe sowie ein fehlendes Ziel geprüft. Die lokale Umgebung blockierte den Vorschauport und der Browser den direkten Dateiaufruf. Die Sichtprüfung steht aus.

### 02.01.2027 · 7.2d · Basisfach und Abschluss der Modulfolge

- Neun Module in der Reihenfolge des Leistungsfachs. Modul 00 wiederholt Grundlagen. Die Module 03–05 gliedern die Naturstoffe und schließen mit einem Vergleich einschließlich der Nukleinsäuren.
- Die vier Bereiche umfassen 29 geplante Module. Alle 39 Teilkompetenzen aus Abschnitt 3.3 sind in der Matrix vertreten. Die Schüleransicht bleibt unverändert.

### 02.01.2027 · 7.2c · Organische Chemie in Klasse 10

- Sieben Module von den Alkanen bis zur Veresterung. Oxidationszahlen verbinden Alkohole mit Aldehyden und Ketonen.
- Modul 10.03 enthält ein kurzes Beispiel zum Polymeraufbau und einen freiwilligen Kunststoffexkurs. Insgesamt 26 geplante Module.

### 02.01.2027 · 7.2b · Modulfolge für Klasse 9

- Sieben Module in Klasse 9. Auf Atombau und Periodensystem folgen Metalle und Redoxreaktionen vor Ionen und Salzen. Molekülbau und Wechselwirkungen erhalten eigene Module.
- Nach der Stöchiometrie schließen Säuren und Basen einschließlich Titration in der Regel Klasse 9 ab. Klasse 10 bleibt der organischen Chemie vorbehalten. Insgesamt 24 geplante Module.

### 02.01.2027 · 7.2a · Übergang von Klasse 8 zu Klasse 9

- Klasse 8 umfasst im Entwurf sechs Module mit einem eigenen Einstieg ins Experimentieren. Das einfache Atommodell erklärt die Massenerhaltung. Der differenzierte Atombau und das Periodensystem eröffnen Klasse 9.
- Insgesamt 22 geplante Module. Die Schüleransicht bleibt unverändert.

### 02.01.2027 · 7.2 · Modulplanung für Klasse 8 bis 10 und das Basisfach

- [Modulmatrix](MODULMATRIX_SEK_I.md) und Roadmap aktualisiert. Je fünf Module pro Jahrgang und sechs im Basisfach. Keine neuen Lerninhalte oder Änderungen an der Schüleransicht.
- Nummernprüfung für Bildungsplan V2, Abschnitte 3.2 und 3.3. Alle 65 bzw. 39 nummerierten Teilkompetenzen sind zugeordnet. Die fachliche Detailprüfung folgt beim Kapitelentwurf.
- Offen bleibt die Abstimmung mit Schulcurriculum und Büchern, insbesondere die Platzierung von Säuren und Basen in Klasse 9 oder 10.

### 01.01.2027 · 7.1f · Mobile Bedienung und technische Prüfung

- Logo und „Zum Steckbrief“ haben mindestens 44 px hohe Tippflächen. Suche und Themenwahl der Bibliothek verwenden 16 px Schrift. Außerhalb des Leistungsfachs heißt der mobile Menüpunkt „Farben und Helligkeit“.
- Die Kopfzeile des lokalen Auftragseditors kann umbrechen. Der Rücklink hat eine größere Tippfläche.
- Alle acht Plattformseiten blieben bei den drei geprüften Breiten ohne horizontalen Seitenüberlauf. Aus Klasse 8 führten beide Werkzeuge zurück zum richtigen Bereich.
- Der Vorschautest erfasst zusätzlich direkt verlinkte Skripte, Stylesheets und Bilder der drei Einstiegsseiten und der Laborseite. 55 Pfade in der Lehrkraft-Vorschau und 54 in der Schüleransicht bestanden den Test. Freigaben und Designskript der Schüleransicht wurden mit den Originaldateien verglichen.

### 01.01.2027 · 7.1e · Einheitliche Lernbereichsstartseiten

- Gemeinsame Übersicht mit Titelbild, bereichsbezogenem Lernstand und Element des Tages. Im Leistungsfach bleiben Auftragsvorschau, Fortschrittsanzeige und Modulgruppen erhalten.
- In den Klassen 8–10 und im Basisfach führen Direktlinks zur Bibliothek und zum Periodensystem. Bei sichtbaren Aufträgen oder Archiv ersetzt die Auftragsvorschau die Werkzeugkarte. Die Werkzeuge bleiben im Kopfmenü erreichbar. Keine neuen Fachmodule.
- Mobil steht die Tageskarte vor der Werkzeugkarte. Der Steckbrief führt zum jeweiligen Lernbereich zurück.
- Browserprüfung der fünf Bereiche, unter anderem bei 320 und 1060 Pixeln. Auftragswechsel und Archiv wurden isoliert getestet, da der lokale Auftragskatalog leer ist.


### 01.01.2027 · 7.1d · Modelle und Labore

- Die gemeinsame Startseite und die Werkzeugmenüs führen zu `bibliothek.html`. Die Bibliothek bündelt 13 vorhandene Angebote zu chemischem Gleichgewicht, Säuren und Basen sowie Stofftrennung. Modul 03 bleibt aus dem Katalog ausgeschlossen.
- Acht interaktive Angebote verwenden die vorhandenen Skripte direkt in der Bibliothek. Vier virtuelle Labore und das Esterlabor öffnen ihre eigenen Seiten. Beim Einstieg aus der Bibliothek führt der Rücklink zur vorherigen Auswahl.
- Stichwortsuche, Thema und Format lassen sich kombinieren. Die URL enthält die Filter und gegebenenfalls den aufrufenden Lernbereich.
- Lokale Browserprüfung bei 320, 390 und 1150 Pixeln. Alle 13 Einstiege geöffnet, Filterrückkehr beim Pufferlabor sowie den Weg von Klasse 9 über NH₃ zur Ammoniakanlage und zurück geprüft. Keine vollständigen Versuchsdurchläufe.


### 01.01.2027 · 7.1c · Eigenständiges Periodensystem

- `periodensystem.html` ist direkt erreichbar. Die Seite liest das Bereichsregister ohne Kursauswahl oder Lernstand. Der Rückweg führt zum aufrufenden Lernbereich, bei direktem Einstieg zur gemeinsamen Startseite.
- `?tageselement=heute` öffnet Frage, Auflösung und Steckbrief. Alte Links mit `#entdecken` werden weitergeleitet. Die Tagesberechnung bleibt für alle Einstiege identisch (Europe/Berlin).
- Die Tageskarte nutzt die Illustration. Bildnachweise der gesonderten Stofffotos stehen direkt beim jeweiligen Foto im Periodensystem. Damit funktionieren auch die 30 Tageskarten ohne Stofffoto.
- Lokal geprüft mit dem Vorschau-Starter im Testmodus und im Browser. Bei 360 Pixeln Breite wurden Natrium über die Suche ausgewählt und der Vergleichsdialog geöffnet.

### 01.01.2027 · 7.1b.1 · Farbpaletten der gemeinsamen Startseite

- Titelbild und Schriftakzente, Lernbereiche, Tageskarte und Werkzeuge übernehmen die gewählte Palette. Die Fotos bleiben unverändert.
- Lokal mit Weihnachten im Dunkelmodus, Violett und GTA 6 im Hellmodus geprüft (980 und 390 Pixel).

### 01.01.2027 · 7.1b · Zweistufige Navigation der Lernbereiche

- Auf den fünf Bereichsstartseiten führt das Logo zur gemeinsamen Auswahl. Oben stehen Werkzeuge, Lernstand und Design. Die Farbpalette enthält auch den Hell- und Dunkelmodus. Auf dem Handy ist sie über das Menü erreichbar.
- Die zweite Leiste wechselt den Lernbereich und speichert die Auswahl. Im Leistungsfach zeigt sie zusätzlich Übersicht, Lernen und Lernaufträge. Die vier vorbereiteten Bereiche bleiben ohne neue Fachinhalte.
- Die Startseite und die Lernbereiche nutzen dieselbe Laborauswahl. Das Periodensystem und der Tagessteckbrief öffnen weiterhin im Leistungsfach. Die einzelnen Fachmodule behalten ihre bisherige Navigation.
- Lokal bei 320 und 1280 Pixeln geprüft. Die mobile Farbauswahl wurde nach einer Korrektur erneut geöffnet und auf Sichtbarkeit geprüft.


### 01.01.2027 · 7.1a · Gemeinsame Startseite

- Unter `?bereich=auswahl` stehen die fünf Lernbereiche in einer Liste. Das Element des Tages erscheint daneben, mobil direkt unter dem Titelbild. Die Karte öffnet den passenden Steckbrief im bestehenden Periodensystem des Leistungsfachs.
- Die Werkzeuge führen zum Periodensystem und zur Auswahl der vier vorhandenen Labore. Die gespeicherte Bereichswahl und die bisherigen Direktlinks bleiben erhalten. Basisfach und Klassen 8–10 bleiben ohne Fachmodule.

### 01.01.2027 · 7.0e.1 · Basisfach und Lernbereichsauswahl

- Die Auswahl zeigt auf breiten Bildschirmen beide Kursstufenfächer nebeneinander und darunter die drei Klassen. Klasse 10 und das neue Basisfach tragen wie Klasse 8 und 9 den Hinweis „In Vorbereitung“. Die Auswahl und die Startseite des Leistungsfachs zeigen keinen Abiturjahrgang mehr.
- Das Basisfach ist unter `?bereich=basisfach` ohne Fachmodule registriert. Die Sicherung verwendet weiter den kompatiblen Stand 7.0e. Die lokale Browserprüfung umfasste die fünf Links, die beiden Kursstufeneinstiege und den Rückweg zur Auswahl.

### 01.01.2027 · 7.0e · Lokale Vorschau erneut öffnen

- `SommerChem-Vorschau.command` öffnet in der Lehrkraftansicht direkt die Lernbereichsauswahl. Bei erneutem Start prüft der Starter die laufende Instanz anhand von Startseite und Freigaben. Das ursprüngliche Terminalfenster bleibt für den Betrieb geöffnet.
- Schüleransicht und Auftragseditor behalten ihre eigenen Ziele. Ruby-Syntax und alle drei Testmodi geprüft. Erststart, Wiederaufruf, Fremddienst und Start ohne Browser mit simulierten Netzwerk- und Browseraufrufen getestet.

### 01.01.2027 · 7.0e · Sek-I-Bereiche für Klasse 8–10 vorbereiten

- Klasse 8 und 9 als eigenständige, zunächst leere Lernbereiche neben Klasse 10 und dem Leistungsfach registriert. Die Startseite übernimmt die Einträge automatisch aus dem bestehenden Register. Keine Fachkapitel angelegt und keine LK-Module oder Freigaben geändert.
- Der lokale Auftragseditor führt dieselbe Liste der Lernbereiche wie die Schüleransicht. Die Klassenauswahl filtert Arbeitsstand und Gruppenlinks; neue Aufträge erhalten den gewählten Bereich. Beim Wechsel bleiben unexportierte Entwürfe der anderen Bereiche erhalten. Der Export enthält weiterhin den vollständigen gemeinsamen Sek-I-Auftragskatalog. Standard beim Öffnen bleibt Klasse 10.
- Die Bereiche benutzen getrennte Speicherkennungen und Sicherungen (`klasse-8-v1`, `klasse-9-v1`, `klasse-10-v1`). Das Sicherungsformat bleibt Version 2; 7.0e schreibt seine eigene Plattformkennung und liest weiterhin die unterstützten 7.0c-/7.0d-Dateien. Alte Gruppenlinks ohne Bereich bleiben Klasse 10 zugeordnet. Ein explizit unbekannter Bereich führt zur Bereichsauswahl.
- Die [Strukturübersicht](MODULMATRIX_SEK_I.md) und die Roadmap dokumentieren die leeren Lernbereiche. Die fachliche Planung ist zurückgestellt.
- **Prüfung:** JavaScript-Syntax aller geänderten Skripte und des Editors, Ruby-Syntax des Vorschau-Starters, Lehrkraft-, Schüler- und Editor-Starter jeweils mit `--test` erfolgreich. Mit einem synthetischen Auftragskatalog in isolierten JavaScript-Kontexten Routing, Klassenfilter, getrennte Speicherschlüssel, Lernstandsdokumente für alle drei Klassen, Altlink, ungültigen Bereich, LK-Ziel und gemeinsame Editorregistrierung geprüft. Keine Testdaten im regulären Katalog hinterlassen. Ein zusätzlicher Browserlauf war aufgrund fehlender lokaler Socket-Berechtigung nicht möglich; die visuelle und interaktive Editor-Abnahme bleibt offen. Den lokalen Starter für das erneute Laden des Editors neu starten.

**Dateien:** `lernbereiche.js`, `Lernauftraege/gruppen.js`, `SommerChem-Vorschau.command`, `index.html`, `fachseite.js`, `lernstand-bereich.js`, `lernstand-speicher.js`, `ROADMAP.md`, diese Patchnotes.

### 01.01.2027 · 7.0d · Bereichsbezogene Modul- und Kapitelfreigaben

**Für Lernende** · Sobald die Lehrkraft Inhalte einträgt, erscheinen die Module mit ihren Kapiteln unter dem Titelbild des jeweiligen Lernbereichs. Nur offene Kapitel haben einen Link. „Fortsetzen“ führt zum letzten besuchten Kapitel, solange es freigegeben ist. „Mein Lernstand“ zeigt Einträge und Bearbeitungsmarken je offenem Kapitel sowie die Lernaufträge des Gruppenlinks. Im leeren Bereich bleibt die bisherige Ansicht erhalten.

**Freigabeentscheidungen**

| Zustand | Anzeige und Navigation |
| --- | --- |
| In Planung | Keine erreichbare Kapitelseite. Nur der Modultitel mit Status erscheint. |
| Gesperrt | Kapitel sind vorhanden, keines ist freigegeben. Das gilt auch für `einzeln` mit leerer Liste. |
| Teilweise freigegeben | Ein Teil der erreichbaren Kapitel ist freigegeben. |
| Offen | Alle erreichbaren Kapitel sind freigegeben. |

- In `freigaben.js` verlangen `alle` und `gesperrt` jeweils `liste: []`. Bei `einzeln` nur eindeutige Kapitel-IDs desselben Moduls eintragen. Eine fehlende, doppelte oder widersprüchliche Fachregel und unbekannte Kapitel-IDs schließen das betroffene Modul. Die Konsole nennt Konfigurationsfehler. Doppelte IDs im Fachkatalog oder unzulässige Pfade stoppen die Anzeige und Speicherung im fehlerhaften Bereich.
- Im LK bleibt `window.kursFreigaben` mit 00 und 03 erhalten. 00 kennt B01–B21, 03 kennt A01–A15, beide kennen `lernzettel`. Das technische Beispiel in 03 setzt weiterhin `alle` voraus. 01 und 02 bleiben fest offen, 04 und 05 in Planung. Die Fachrouter, Anker und bisherigen Schlüssel bleiben erhalten.
- Für neue Bereiche prüft die Plattform die registrierten HTML-Dateien per HTTP-HEAD ohne Weiterleitungen. Nicht erreichbare Dateien werden ausgelassen. Bei Servern ohne HEAD oder ohne passenden HTML-Inhaltstyp fehlen die betroffenen Kapitel in der Anzeige. Über den lokalen Starter prüfen. Nach Änderungen neu laden. Wiederhergestellte Seiten werden vor der erneuten Anzeige neu geladen. Bereits offene Tabs erhalten keine laufenden Freigabeänderungen.
- Die Freigabe steuert die Navigation einer statischen Website. Im Quelltext und in abrufbaren Dateien können auch gesperrte Inhalte stehen. Keine vertraulichen Informationen eintragen. Gruppen filtern nur die Lernaufträge. Die Lehrkraft-Vorschau erweitert die Freigabe für vorhandene Kapitel ausschließlich lokal. Ein Schülerlink mit Vorschauparameter hat keine solche Wirkung.

**Pflegebeispiel für Klasse 10 · nur Dokumentation**

1. In `lernbereiche.js` unter `fachbereiche` beim Eintrag `klasse-10` später `module: []` durch den folgenden Ausschnitt ersetzen. Die Reihenfolge der Listen steuert die Anzeige. Eine leere Kapitelliste genügt für ein Modul in Planung.

```js
module: [{
  id: '00', titel: 'Stoffe untersuchen',
  kapitel: [
    {id: 'B01', titel: 'Stoffeigenschaften entdecken', datei: 'B01.html',
     aufgaben: [{id: 'B01-01', felder: [['note','text'], ['done','bool']]}]},
    {id: 'B02', titel: 'Reinstoffe und Gemische', datei: 'B02.html',
     aufgaben: [{id: 'B02-01', felder: [['note','text'], ['done','bool']]}]}
  ]
}]
```

2. In `freigaben.js` die Liste für weitere Bereiche so befüllen. Damit ist nur B01 offen. Zum Zurücknehmen `modus: 'gesperrt', liste: []` wählen. Zum erneuten Öffnen von B01 die gezeigte Regel wieder einsetzen. Für beide Kapitel `modus: 'alle', liste: []` wählen.

```js
window.fachFreigaben = [
  {bereich: 'klasse-10', modul: '00', modus: 'einzeln', liste: ['B01']}
]
```

3. Erst bei Aufnahme echter Inhalte die Dateien `Fach/klasse-10/B01.html` und `Fach/klasse-10/B02.html` erstellen. Der folgende Rahmen zeigt B01. In B02 die Kapitel-ID und beide Aufgabenverweise entsprechend ändern. Den Fachtext und die Aufgabenstellung innerhalb von `template` ergänzen. Das Template bleibt bis zur positiven Prüfung inaktiv. Die Startseite wird nicht kopiert.

```html
<!doctype html>
<html lang="de"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>SommerChem</title>
<link rel="icon" href="../../ChemieLK_Abitur2028_Gleichgewicht/assets/zeichen.svg">
<link rel="stylesheet" href="../../SaeureBase/atlas.css">
<link rel="stylesheet" href="../../kursdesign.css">
<link rel="stylesheet" href="../../startseite.css">
<script src="../../lernbereiche.js?v=7.0d" data-fach="klasse-10" data-modul="00" data-kapitel="B01"></script>
<script src="../../ChemieLK_Abitur2028_Gleichgewicht/assets/js/theme.js"></script>
<script defer src="../../fachseite.js?v=7.0d"></script>
</head><body id="fachseite">
<header class="kurskopf"><div class="wrap kurskopf-innen"><strong>SommerChem</strong>
<nav><button type="button" data-theme-button>Farbmodus</button></nav></div></header>
<main class="wrap startkarte">Freigabe wird geprüft …</main>
<template id="fachinhalt">
<label>Meine Antwort<textarea data-feld="B01-01/note"></textarea></label>
<label><input type="checkbox" data-feld="B01-01/done"> Bearbeitet</label>
</template></body></html>
```

**Kennungen und Daten**

- Neue Bereiche als weiteren Eintrag in `fachbereiche` mit dauerhafter ID, Titel, Zusatz, Hinweis und Modulliste anlegen. Bereichs-IDs beginnen mit einem Kleinbuchstaben und enthalten nur Kleinbuchstaben, Ziffern und Bindestriche. `auftraege: true` bindet den gemeinsamen Katalog ein. Der lokale Auftragseditor bleibt für Klasse 10 ausgelegt.
- Eindeutige Modul-ID je Bereich, Kapitel- und Aufgaben-ID je Modul, Feldname je Aufgabe. Maximal 48 ASCII-Buchstaben, Ziffern, Bindestriche oder Unterstriche je Kennung, am Anfang Buchstabe oder Ziffer. Die Modulnamen `la`, `sc`, `extras`, `design` und `original` sind reserviert. Unterordner innerhalb von `Fach/<Bereichs-ID>/` sind möglich. Bei tieferen Pfaden die relativen Verweise auf die gemeinsamen Skripte und Styles anpassen.
- `lernbereiche.js` vor dem Farbskript laden. Es bestimmt den Installationspfad über seine eigene Adresse und die Fachseite über die drei festen Datenattribute. Der Aufruf muss zum registrierten Pfad passen. `fachseite.js` prüft die Feldzuordnung und nutzt `SommerChemStand.feld`. Jedes registrierte Feld genau einmal mit `data-feld="Aufgabe/Feld"` zuordnen. `text` erlaubt Textarea oder Input vom Typ text mit bis zu 16 000 Zeichen, `bool` eine Checkbox. `done` ist die Bearbeitungsmarke.
- Der Schlüssel bleibt `sommerchem:<Basispfad><Bereichs-ID>:fach:v1:<Modul>/<Aufgabe>/<Feld>`. Das Kapitel ordnet die Aufgabe einer Freigabe zu. Titel, Reihenfolge, Dateiname, Gruppe und Freigabe haben keinen Einfluss auf die gespeicherten Werte. Bei einer Sperre die Registrierung beibehalten. Vor dem dauerhaften Entfernen sichern. Unbekannte lokale Felder verhindern eine vollständige Übertragung. Der separate Navigationsschlüssel `fortsetzen:v1` enthält nur Modul- und Kapitel-ID. Der aktuelle Gruppenparameter kommt aus der URL.
- Format 2 behält die Feldnamen bei. Die zentrale Übertragung schreibt Plattformstand 7.0d und liest auch 7.0c, frühere unterstützte LK-Dateien und Modul-01-Dateien. Die Gesamtsicherung umfasst gesperrte Felder, die Markendatei auch deren Haken. Freigaberegeln, Gruppenlinks, Vorschau und Fortsetzungspunkt bleiben außerhalb der Fachbereichssicherung. Beim Laden in ein leeres Profil können gesperrte Felder hinzukommen. Abweichende lokale Werte bleiben beim Zusammenführen geschützt, ein ersetzender Import mit solchen Änderungen bleibt gesperrt. Vorschau, Zielsicherung, Bestätigung und Rücknahmepunkt je Bereich bleiben erhalten.
- Keine Migration. Die Farbwahl bleibt gemeinsam. Die LK-Selbstkontrollen und Belohnungen bleiben beim LK. Bei Speicherfehlern offene Eingaben separat kopieren. Änderungen aus anderen Tabs aktualisieren ruhende Fachfelder. Bei gleichzeitig bearbeiteten Fassungen die Meldung beachten und vor dem Neuladen die eigene Eingabe sichern.

**Dateien**

- `lernbereiche.js`, `freigaben.js`, `kurszugang.js` und neu `fachseite.js` für Katalog, Regeln, geprüfte Ziele und Fachseiten.
- `index.html`, `startseite.js`, `startseite.css`, `Grundlagen/zugang.js`, `Naturstoffe/modul.js` und `mein-lernstand.js` für Einstieg, gemeinsame LK-Kacheln, Rückweg und Statistik.
- `lernstand-bereich.js`, `lernstand-speicher.js`, `lernstand-vergleich.js` und `lernstand.js` für Feldzugriff und geschützte Übertragung. Dazu `SommerChem-Vorschau.command` und diese Patchnotes. Beide Auftragskataloge blieben unverändert.

**Lokale Abnahme**

- **Chrome mit isolierten Profilen** · Erstbesuch, Erkennung eines synthetischen LK-Stands, leere Klasse 10, Wechsel in beide Richtungen, Zurück und Vorwärts, Neustart und parallele Tabs. Fachliche Rohwerte und alle 17 geprüften LK-Exportfelder waren gegenüber der eigenen 7.0c-Kopie identisch. Echte Downloads und Dateiauswahl, zweites Profil, Markendatei, Variantenvergleich, passende und falsche Zielsicherung, Bestätigung, Rücknahme und Schutz späterer Änderungen. LK-Format 1, Format 2 und ältere sowie neue Einzeldatei von 01 geprüft. Speicher im Testprofil tatsächlich gefüllt, Fehlermeldung und erneutes Speichern geprüft.
- **Temporäre Inhalte in Chrome** · Nur im Test geladener Katalog mit zwei HTML-Seiten und Gruppenaufträgen für 10a, 10b und alle. Die produktiven Skripte regelten sämtliche Zugriffe. Vier Modulzustände, gesperrte Direktlinks, Neuladen, Verlauf, Fortsetzen und Rückwege mit Gruppe geprüft. Antwort und Haken unter 00/B01/B01-01 blieben nach Sperre, Sicherung, Import in ein getrenntes Profil und Wiederfreigabe erhalten. Abweichende gesperrte Werte geschützt, nach Öffnung gezielt ersetzt und zurückgenommen. Gleiche lokale IDs im LK blieben getrennt.
- **LK und Darstellung** · Status 00–05, Teilfreigaben und Direktziele von 00 und 03, Lernstandsfilter, B01-Schnellcheck mit Fortsetzung, alter 01-Link, S07 mit Auftragsrückweg, Schüleransicht 18767, Lehrkraft-Vorschau 18765 und Editor mit Erstellung, Duplikat, Download und erneutem Einlesen. Tastatur, sichtbarer Fokus und Überlauf bei 320, 390, 768 und 1366 px geprüft. Keine unerwarteten Ressourcenfehler oder JavaScript-Ausnahmen im abschließenden Lauf.
- **Simulationen und Selbsttests** · Unbekannte und doppelte Kennungen, verbotene Pfade, fehlende oder widersprüchliche Regeln, leere Einzelfreigabe, absichtlich fehlende HTML-Datei (404), defekter Fortsetzungspunkt, beschädigte Werte und Journale, gesperrter Speicher, Schreibabbruch, Unterordner und wiederhergestellte Seite mit `pageshow`. 43 und 44 abgeschlossene LK-Runden simuliert. Neo Tokio wurde erst im LK mit 44 Abschlüssen vergeben. Alle drei Startervarianten mit `--test --ohne-browser` geprüft. Der bereits laufende Lehrkraft-Server hält seine Startfassung im Speicher. Für die erweiterte Prüfung wurde die Antwort des neuen Starter-Selbsttests im Testprofil eingespielt.
- **Grenzen** · Keine vollständige Kapitelprüfung, keine physischen Mobilgeräte, weiteren Browser oder erzwungenen Prozessabbrüche. Vorher-Nachher-Vergleich mit eigenen Dateikopien ohne Git. Keine Onlineprüfung, Veröffentlichung oder Paketbildung.

**Kurze Sichtprüfung**

1. Für ein separates Testprofil im Projektordner `./SommerChem-Vorschau.command --schueler --ohne-browser` verwenden, falls die Schüleransicht noch nicht läuft. In der [Bereichsauswahl](http://127.0.0.1:18767/?bereich=auswahl) Klasse 10 öffnen. Titelbild, Farbwahl, „Mein Lernstand“ und „Sichern und laden“ prüfen. Im regulären Angebot erscheinen keine Testkapitel.
2. Ins Leistungsfach wechseln. 00–02 öffnen, die [Sperre von 03](http://127.0.0.1:18767/Naturstoffe/Aminosaeuren/index.html#A01) und den Rückweg prüfen. 04 und 05 bleiben in Planung.
3. Die laufende Lehrkraft-Vorschau im zugehörigen Terminal mit Ctrl+C beenden und mit `./SommerChem-Vorschau.command --ohne-browser` neu starten. [Modul 03 in der Vorschau](http://127.0.0.1:18765/Naturstoffe/Aminosaeuren/index.html#A01) und den [Auftragseditor](http://127.0.0.1:18765/auftraege) öffnen. Die Ports verwenden getrennte Browserspeicher.

### 01.01.2027 · 7.0c · Bereichsbezogene Lernstände und kompatible Datensicherung

**Für Lernende** · „Mein Lernstand“ zeigt im Leistungsfach weiterhin die freigegebenen Module und die Sammlung. In Klasse 10 öffnet die Schaltfläche beim Titelbild eine Übersicht der Aufträge des aktuellen Links einschließlich Archiv. Sie zeigt je Auftrag die Anzahl der Antworten und der Bearbeitungsmarken. Ohne Bearbeitung erscheint ein Hinweis. Über den Titel geht es direkt zum Auftrag. „Sichern und laden“ ist in beiden Bereichen verfügbar.

**Speicherübersicht und Bestandsschutz**

Der Basispfad `P` ist der Installationsordner mit abschließendem Schrägstrich. Für die Tabelle steht `L` für `chemie-lk-2028:<P>` und `B` für `sommerchem:<P><Bereichs-ID>:`. Alle bisherigen Schlüssel bleiben erhalten. Es gibt keine Migration, automatische Kopie oder Bereinigung beim Bereichswechsel.

| Daten | Bisher und ab 7.0c |
| --- | --- |
| Navigation | `sommerchem:<P>lernbereich:v1` merkt die Auswahl. Direktziele und URL bestimmen den Bereich der geöffneten Seite. Änderungen der Auswahl in anderen Tabs ändern seine Speicherziele nicht. |
| LK 00, 02, 03 | Die bestehenden Modulpräfixe unter `L` bleiben ausschließlich dem LK zugeordnet. Dazu zählen Eingaben, Rechenwege, Notizen, Markierungen, Prüfnachweise, Lernweg, letzte Seite, Training, Zeiten und Bewertungen. Die Übersicht berechnet Fortschritte aus zugänglichen Aufgaben. |
| LK 01 | Das bisherige Objekt unter `L` + `ChemieLK_Abitur2028_Gleichgewicht/v1` enthält auch Hinweise, aufgedeckte Lösungen, Wiederholungen und Kapitelbesuche. Eltern- und Doppelordner werden weiterhin erkannt. Unterschiedliche Fassungen separat sichern. |
| Originalnotizen und Schnellchecks | `<P>abi-original:` gilt für gemeinsame Originalnotizen innerhalb des LK. `L` + `schnellcheck:v1:` enthält pro Kapitel die komplette Runde mit Reihenfolge, Auswahl, Versuch und Ergebnissen. |
| Lernaufträge | LK unverändert unter `L` + `lernauftraege:v1:`. Klasse 10 unverändert unter `B` + `lernauftraege:v1:la/<Auftrag>/<Teilaufgabe>/answer` bzw. `done`. Gruppenname, Link und Termine sind keine Schlüsselbestandteile. Neue Auftrags-ID bedeutet eigener Stand. |
| Neue Fachfelder | `B` + `fach:v1:<Modul>/<Aufgabe>/<Feld>` ist für registrierte Fachfelder vorbereitet. Klasse 10 hat noch keine Einträge. |
| Gestaltung und Extras | `chemielk28-*` enthält gemeinsame Farbpräferenzen. Die Besuchsfarbe bleibt im Tab. PSE-Anzeigeoptionen bleiben außerhalb der Sicherung. `L` + `extras:v1:` hält LK-Selbstkontrollen, erworbene Welten, Sticker, Hinweise und Motivauswahl. Der Erwerbsnachweis `transfer:v1:regulaer` bleibt lokal im LK. |
| Wiederherstellung | Bisheriges LK-Journal unter `L` + `transfer:v1:journal`, eigenes Journal unter `B` + `transfer:v1:journal`. Offene Eingaben, flüchtige Modulwerte, Versuchsaufbauten und Journale sind keine Exportfelder. |

**Übertragung**

- Neue JSON-Dateien enthalten Format 2, Plattformstand, Inhaltskennung, `bereich`, UTC-Zeitpunkt `createdAt` und Umfang. Die Feldnamen enthalten Aufgaben- und Teilaufgabenkennungen. Die LK-Gesamtsicherung verwendet weiterhin intern den bisherigen Feldvertrag. Unterstützte Dateien mit Format 1 und frühere Einzeldateien von Modul 01 ohne Bereich gehören zum LK.
- Die Vollsicherung in Klasse 10 umfasst alle gespeicherten Aufträge des Bereichs, auch aus anderen Gruppenlinks. Die Teilsicherung enthält nur Bearbeitungsmarken. Katalogdaten, Lerngruppen, Links, Auswahl, Freigaberegeln und Vorschauzustände werden nicht mitgesichert. Die Dateien enthalten private Texte im Klartext.
- Die Vorschau unterscheidet gleiche, neue, abweichende und ausgeblendete Felder. Bei falschem Bereich nennt sie das passende Ziel. Unbekannte Kennungen, ungültige Werte, nicht unterstützte Versionen und doppelte JSON-Felder verhindern die Übernahme. Beim Zusammenführen bleiben bestehende ausgeblendete Angaben geschützt. Für Konflikte dort zuerst den passenden Link öffnen.
- Vor dem Ersetzen den Zielstand herunterladen, die Datei zur Kontrolle erneut auswählen und bestätigen. Der Schreibplan prüft den Ausgangsstand nochmals, reserviert Speicherplatz und liest Änderungen zurück. Pro Bereich gibt es einen Rücknahmepunkt. Spätere Änderungen an betroffenen Werten verhindern die Rücknahme. Bei abgebrochenem Import oder abgebrochener Rücknahme wird die Zielfassung vor der Wiederherstellung geprüft.
- Modul 01 bietet weiterhin den Einzelexport. „JSON mit Vorschau laden“ öffnet jetzt die gemeinsame geschützte Übernahme statt des früheren direkten Ersetzens. Ein unlesbares Modulobjekt bleibt beim Kapitelaufruf erhalten.
- LK-Farbwerte bleiben beim Import optional. Die bisherige Sammlung und die Herkunftsprüfung bleiben erhalten. Die erweiterte Designvorschau speichert keine nur zur Vorschau verfügbaren Motive als Auswahl. LK-Selbstkontrollen reagieren in anderen Tabs nur auf passende Fachfelder. Weder Lernaufträge noch Klasse 10 lösen LK-Belohnungen aus. Neo Tokio setzt weiterhin die gültigen Abschlüsse in 00–02 voraus.

**Dateien**

- Neu ist `lernstand-bereich.js` für die Zuordnung und Prüfung der Feldtypen weiterer Lernbereiche.
- Einstieg und Anzeige betreffen `index.html`, `lernbereiche.js`, `startseite.js`, `startseite.css`, `mein-lernstand.js`, `Lernauftraege/gruppen.js` und `Lernauftraege/ansicht.js`.
- Sicherung und Übernahme betreffen `lernstand-vertrag.js`, `lernstand-speicher.js`, `lernstand-vergleich.js` und `lernstand.js`.
- LK-Zugriffe und Extras betreffen `Grundlagen/zugang.js`, `lernabschluss.js`, `schnellcheck/stand.js` sowie im Ordner `ChemieLK_Abitur2028_Gleichgewicht/` die Dateien `index.html`, `assets/js/app.js`, `assets/js/progress.js` und `assets/js/theme.js`. Außerdem wurde diese Datei aktualisiert. Beide regulären Auftragskataloge, Freigaben und Starter sind unverändert.

**Lokale Abnahme**

- **Chrome mit isolierten Profilen** · Erstbesuch, Erkennung des LK-Bestands, beide Wechselrichtungen, Neuladen, Zurück und Vorwärts, Neustart mit demselben Testprofil, parallele Tabs und Konflikt bei gleichzeitiger Bearbeitung. Gegenüber 7.0b blieben die synthetischen Rohwerte und alle 17 LK-Exportfelder identisch. Darunter waren Eingaben, Rechenweg, Markierungen, Hinweis, aufgedeckte Lösung, Originalnotiz, laufende und abgeschlossene Runde, Design, Extras und Lernauftrag. Die vorherige Klasse-10-Antwort samt Haken blieb erhalten.
- **Übertragung in Chrome** · Echte Downloads und Dateiauswahl, zweites Profil, alte und neue LK-Dateien einschließlich Modul 01, Vollsicherung und Markendatei von Klasse 10, Variantenvergleich, falsche und passende Zielsicherung, Abbruch, Übernahme, Rücknahme und Schutz späterer Eingaben. Falsche Bereiche, defekte Dateien, unbekannte Versionen, Aufgaben und Feldwerte wurden abgewiesen. Der jeweils andere Stand blieb unverändert. Tatsächlich ausgeschöpfter Speicher im Testprofil, anschließende Freigabe und erneutes Speichern geprüft.
- **Regression und Darstellung** · Schüleransicht 18767 mit 00–02 offen, 03 gesperrt, 04–05 in Planung. B01 im Browser beantwortet und fortgesetzt, S07 mit Auftragsrückweg. Lehrkraftansicht 18765 und Editor mit Erstellung, Duplikat, Export und erneutem Einlesen. Alle drei Startervarianten mit `--test` geprüft. Tastatur, sichtbarer Fokus und Überlauf bei 320, 390, 768 und 1366 px geprüft. Keine JavaScript-Ausnahmen oder fehlenden Ressourcen in den abschließenden Stichproben.
- **Simulationen im Testprofil** · Testkataloge für 10a, 10b und einen gemeinsamen Auftrag, geänderte Gruppe und Frist, Archiv und gleiche Fachkennung `00/B01-01/note` über die produktiven Speicherfunktionen. Unterordner, Teilfreigaben, 43 und 44 abgeschlossene LK-Runden, Vorschauauswahl, gesperrter Speicher, beschädigte Werte und Journale, erzwungener Schreibfehler im Import und wiederhergestellte Seite über `pageshow`. Die simulierten Inhalte lagen ausschließlich in der Testumgebung. Die bereits laufende Lehrkraft-Vorschau hielt das Designskript vom Start im Speicher. Die neue Ersetzung wurde im Testprofil nachgebildet und mit dem Starter selbst über `--test` geprüft.
- **Grenzen** · Keine vollständige Kapitelprüfung, keine physischen Mobilgeräte, weiteren Browser oder erzwungenen Prozessabbrüche. Ein Gruppenlink ist kein Zugriffsschutz. Pro Browserprofil und Installationspfad gibt es einen Stand je Bereich. Unbekannte lokale Felder blockieren die vollständige Sicherung und Übernahme. Deshalb Aufträge möglichst im Archiv belassen und vor dem Entfernen sichern. Bei Speicherfehlern Eingaben separat kopieren. Eigener Dateivergleich ohne Git. Keine Onlineprüfung, Veröffentlichung oder Paketbildung.

**Persönliche Sichtprüfung**

1. Bei bereits laufender Lehrkraft-Vorschau diese für das aktuelle Designskript einmal neu starten. Die lokalen Startwege aus 7.0b bleiben gleich. Für Tests ein separates Browserprofil verwenden.
2. In der [Schüleransicht](http://127.0.0.1:18767/?bereich=auswahl) zuerst das Leistungsfach öffnen. Unter „Mein Lernstand“ Statistik, Sammlung und „Sichern und laden“ ansehen. Eine JSON-Datei herunterladen.
3. Über „Lernbereich wechseln“ Klasse 10 öffnen. Im leeren regulären Angebot den Hinweis unter „Mein Lernstand“ prüfen. Die LK-Datei dort zur Vorschau auswählen. Erwartet wird der Verweis auf das Leistungsfach. Danach dorthin zurückwechseln und den Ausgangsstand vergleichen.

**Nächste Jahrgangsstufe** · Im Register von `lernbereiche.js` eine dauerhafte ID, Titel, Modulpfade, gegebenenfalls `auftraege: true` und freigegebene `felder` mit Typ `text` oder `bool` eintragen. Im Fachmodul den Bereich fest zuordnen und die geprüfte Schnittstelle `(await SommerChemStand).feld(kennung, wert, vorher)` für registrierte Felder nutzen. Für komplexere Formate die Prüfung und Anzeige ergänzen. Fachzugang und Statistik separat definieren. Den lokalen Editor bei Bedarf um den neuen Katalogbereich erweitern. Pro Bereich stabile Auftrags- und Teilaufgaben-IDs verwenden. Kollisionstest, Sicherungsrundlauf und Rücknahme mit der neuen Stufe wiederholen.

### 01.01.2027 · 7.0b · Lernaufträge für verschiedene Lerngruppen

**Abschluss auf Basis von 7.0a** · Die Lehrkraft hat 7.0a auf `develop-7` bei `e97e957` einschließlich 6.24 bestätigt. Der lokale Zwischenstand vom 31.12.2026 mit Klassencodes und Klassenverwaltung wurde ersetzt. Die Klasse 10 nutzt einen gemeinsamen Fachbereich. Gruppenlinks filtern ausschließlich Lernaufträge. Sie schränken den Fachzugang nicht ein und erzeugen keine Mitgliedschaft.

**Erste Aufträge erstellen**

1. Im Terminal mit `cd "/Users/tim/Documents/GitHub/Lernplattform"` in den Projektordner wechseln. `./SommerChem-Vorschau.command --auftraege` öffnet den [lokalen Auftragseditor](http://127.0.0.1:18765/auftraege). Der Doppelklick auf den Starter öffnet weiterhin die erweiterte LK-Vorschau.
2. „Neuer Lernauftrag“ wählen. Titel, Lerngruppe, Dauer, Lernziel, Aufgaben und Heftsicherung eintragen. Das Gruppenfeld für gemeinsame Aufträge leer lassen. Gruppen wie 10a und 10b direkt eingeben. Start und Frist sind optional. Der letzte Tag zählt in Berliner Zeit vollständig. Danach bleibt der Auftrag im Archiv bearbeitbar.
3. „Entwurf übernehmen“ wählen. Für die Parallelgruppe „Duplizieren“ nutzen und Gruppe, Aufgaben oder Termine anpassen. Das Duplikat erhält eine neue ID. Beim Bearbeiten bleibt der Link zum Auftrag erhalten, sofern die Zielgruppe gleich bleibt. Für einen neuen Jahrgang neue Aufträge anlegen.
4. „Aufträge exportieren“ lädt den gesamten geprüften Katalog herunter. Die Datei exakt als `/Users/tim/Documents/GitHub/Lernplattform/Lernauftraege/auftraege.json` ablegen und den vorherigen Stand ersetzen. Beim nächsten Start lädt der Editor diesen Stand. „Datei laden“ liest einen eigenen Export ein. Der Starter schreibt keine Kursdateien.
5. In einem zweiten Terminal im Projektordner `./SommerChem-Vorschau.command --schueler` starten. Im Editor „Lokal öffnen“ beim Gruppen- oder Auftragslink wählen. Die [reguläre Schüleransicht](http://127.0.0.1:18767/?bereich=klasse-10) zeigt ohne Gruppenlink nur gemeinsame Aufträge. Auf beiden Ports gilt der jeweils im Projekt abgelegte Katalog nach erneutem Laden. Server mit Ctrl+C beenden.
6. Zum Teilen die vollständige veröffentlichte Projektadresse im Editor eintragen und „Gruppenlink kopieren“ oder „Auftragslink kopieren“ wählen. Eine Adresse mit 127.0.0.1 funktioniert nur auf dem eigenen Gerät. Andere Geräte sehen Änderungen nach der manuellen Bereitstellung der Plattform und dem erneuten Aufruf. Keine vertraulichen Inhalte oder persönlichen Daten in den öffentlichen Katalog eintragen.

**Technik und Grenzen**

- `index.html`, `lernbereiche.js`, `startseite.js`, `startseite.css` und `kurszugang.js` erhalten die Bereichswahl und die bisherigen LK-Regeln. `klassen.js`, `klassenansicht.js` und `klassen.json` sind entfallen. `SommerChem-Vorschau.command` stellt den Auftragseditor nur lokal auf Port 18765 bereit.
- `Lernauftraege/gruppen.js` lädt und prüft `Lernauftraege/auftraege.json`. `Lernauftraege/ansicht.js` nutzt für beide Bereiche dieselben Aufgabenformate und Kalenderregeln. Ein Gruppenlink wie `?bereich=klasse-10&gruppe=10a#auftraege` zeigt gemeinsame Aufträge und die der angegebenen Gruppe. Ohne passenden Gruppenlink öffnet ein fremdes Direktziel keine Aufgabe. Die Links sind frei änderbar.
- Klasse 10 speichert Eingaben und Bearbeitungsmarken im jeweiligen Browser unter `sommerchem:<Basispfad>klasse-10:lernauftraege:v1:` mit Auftrags- und Aufgaben-ID. Kein Versand, keine LK-Belohnung, keine Aufnahme in LK-Sicherungen. Die LK-Aufträge verwenden weiterhin `Lernauftraege/katalog.js` und den bisherigen Sicherungsvertrag. Bereichsübergreifende Sicherung und Migration bleiben für 7.0c offen.

**Lokal geprüft** · Beide Startermodi mit `--test`. Chrome mit isoliertem Profil und synthetischen Testantworten für die Kataloge. Erstellen, Duplizieren, unterschiedliche Fristen, fehlerhafte Termine, echter JSON-Download, erneuter Import und beschädigte Datei. Gruppen 10a und 10b, gemeinsamer Auftrag, unbekannte Gruppe, Direktziele, zukünftige und archivierte Aufträge, Freitext, Zahl, Auswahl, Antwort und Bearbeitungsmarke nach erneutem Aufruf. Leerer regulärer Pilot, LK-Kacheln 00–02, Sperre 03, LK-Auftrag über S07 mit Rückweg und identische Exportfelder beim Bereichswechsel. Breiten 320, 768 und 1366 px auf horizontalen Überlauf geprüft. Keine JavaScript-Ausnahmen oder fehlenden Ressourcen im abschließenden Lauf. Keine physischen Geräte oder weiteren Browser geprüft. Eigener Dateivergleich ohne Git. Keine Veröffentlichung oder Live-Prüfung.

## Dezember 2026

Das Datum bezeichnet den lokalen Abschluss oder den Paketabschluss. Die jüngsten Änderungen stehen oben. Zusammengehörige Arbeitsschritte sind unter ihrem gemeinsamen Uploadpaket gebündelt. Die Angaben zum Online-Stand stammen aus den damaligen Übergabeberichten.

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
