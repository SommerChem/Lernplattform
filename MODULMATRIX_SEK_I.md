# SommerChem · Struktur der Sekundarstufe I

**Lokaler Stand 7.0e.1** · Die Bereichsauswahl führt direkt zum jeweiligen Jahrgang. Die Kursstufe hat eigene Lernbereiche für Leistungsfach und Basisfach.

| Lernbereich | Bereichs-ID | Direkteinstieg | Modulliste |
|---|---|---|---|
| Klasse 8 | `klasse-8` | `?bereich=klasse-8` | leer |
| Klasse 9 | `klasse-9` | `?bereich=klasse-9` | leer |
| Klasse 10 | `klasse-10` | `?bereich=klasse-10` | leer |

## Aufbau je Jahrgang

- **Navigation** · Lernbereich → Modul → Kapitel. Anzahl, Bezeichnungen und Reihenfolge bleiben offen.
- **Freigaben** · Die Lehrkraft kann Module und einzelne Kapitel je Lernbereich freigeben.
- **Lernstand** · Antworten, Bearbeitungsmarken, Fortsetzen und Sicherungen sind dem jeweiligen Lernbereich zugeordnet.
- **Lernaufträge** · Der lokale Editor verwaltet alle drei Jahrgänge und das Basisfach. Die Auswahl des Lernbereichs und der Lerngruppe bestimmt, welche Aufträge angezeigt werden.

## Gemeinsame Technik

[Register](lernbereiche.js) und [Startseite](startseite.js) steuern die Bereichsauswahl. [Freigaben](freigaben.js), [Lernstand](lernstand-bereich.js) und [Gruppenlinks](Lernauftraege/gruppen.js) verwenden die Bereichs-ID. Der gemeinsame Auftragskatalog bleibt leer.
