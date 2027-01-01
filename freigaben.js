// Leistungsfach wie bisher. 01 und 02 sind fest offen, 04 und 05 in Planung.
// 00 kennt B01 bis B21, 03 kennt A01 bis A15. Beide kennen auch „lernzettel“.
// „alle“ und „gesperrt“ verlangen eine leere Liste. „einzeln“ ohne IDs sperrt.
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

// Weitere Bereiche. Pro Modul genau eine Regel, siehe Beispiel in den Patchnotes.
window.fachFreigaben = [
];
