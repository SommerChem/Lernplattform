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
// Zum Öffnen modus auf 'alle' oder 'einzeln' mit Kapitel-IDs in liste setzen.
window.fachFreigaben = [
  {bereich:'klasse-8', modul:'01', modus:'gesperrt', liste:[]},
  {bereich:'klasse-8', modul:'02', modus:'gesperrt', liste:[]},
  {bereich:'klasse-8', modul:'03', modus:'gesperrt', liste:[]},
  {bereich:'klasse-8', modul:'04', modus:'gesperrt', liste:[]},
  {bereich:'klasse-8', modul:'05', modus:'gesperrt', liste:[]},
  {bereich:'klasse-8', modul:'06', modus:'gesperrt', liste:[]},
  {bereich:'klasse-9', modul:'01', modus:'gesperrt', liste:[]},
  {bereich:'klasse-9', modul:'02', modus:'gesperrt', liste:[]},
  {bereich:'klasse-9', modul:'03', modus:'gesperrt', liste:[]},
  {bereich:'klasse-9', modul:'04', modus:'gesperrt', liste:[]},
  {bereich:'klasse-9', modul:'05', modus:'gesperrt', liste:[]},
  {bereich:'klasse-9', modul:'06', modus:'gesperrt', liste:[]},
  {bereich:'klasse-9', modul:'07', modus:'gesperrt', liste:[]},
  {bereich:'klasse-10', modul:'01', modus:'gesperrt', liste:[]},
  {bereich:'klasse-10', modul:'02', modus:'gesperrt', liste:[]},
  {bereich:'klasse-10', modul:'03', modus:'gesperrt', liste:[]},
  {bereich:'klasse-10', modul:'04', modus:'gesperrt', liste:[]},
  {bereich:'klasse-10', modul:'05', modus:'gesperrt', liste:[]},
  {bereich:'klasse-10', modul:'06', modus:'gesperrt', liste:[]},
  {bereich:'klasse-10', modul:'07', modus:'gesperrt', liste:[]},
  {bereich:'basisfach', modul:'00', modus:'gesperrt', liste:[]},
  {bereich:'basisfach', modul:'01', modus:'gesperrt', liste:[]},
  {bereich:'basisfach', modul:'02', modus:'gesperrt', liste:[]},
  {bereich:'basisfach', modul:'03', modus:'gesperrt', liste:[]},
  {bereich:'basisfach', modul:'04', modus:'gesperrt', liste:[]},
  {bereich:'basisfach', modul:'05', modus:'gesperrt', liste:[]},
  {bereich:'basisfach', modul:'06', modus:'gesperrt', liste:[]},
  {bereich:'basisfach', modul:'07', modus:'gesperrt', liste:[]},
  {bereich:'basisfach', modul:'08', modus:'gesperrt', liste:[]}
];
