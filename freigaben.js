// Nur in der Veröffentlichungsversion ändern. Die Arbeitskopie bleibt auf "alle".
// "gesperrt" schließt das Modul, "alle" öffnet es vollständig.
// "einzeln" öffnet die Übersicht und nur die Einträge in der Liste.
// 00 erlaubt B01 bis B21 und lernzettel. Nur fertiggestellte Seiten sind verlinkt.
// 03 erlaubt "A01" bis "A15" und "lernzettel", z. B. ["A01", "A02"].
window.kursFreigaben = {
  "00": {
    modus: "alle",
    liste: []
  },
  "03": {
    modus: "gesperrt",
    liste: []
  }
};
