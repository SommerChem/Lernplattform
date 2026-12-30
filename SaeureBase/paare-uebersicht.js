'use strict';
const routes={"index": [], "protonen": ["S01-R01", "S01-R02", "S01-R03", "S01-R04", "beispiel-protonenuebergang", "inhalt", "n-S01-R01", "n-S01-R02", "n-S01-R03", "n-S01-R04", "n-p1", "n-p2", "n-p3", "n-sb2-protonen-1", "n-sb2-protonen-2", "n-sb2-protonen-3", "n-sb2-protonen-4", "n-sb3-protonen-transfer", "n-sb4-protonen", "p1", "p2", "p3", "proton-nach-titel", "proton-vor-titel", "protonenweg-im-bild", "sb2-protonen-1", "sb2-protonen-2", "sb2-protonen-3", "sb2-protonen-4", "sb3-protonen-transfer", "sb4-protonen", "ueben", "vertiefen", "wiederholen"], "paare": ["S02-R01", "S02-R02", "S02-R03", "beispiel-ampholyt", "beispiel-hydrogencarbonat", "inhalt", "n-S02-R01", "n-S02-R02", "n-S02-R03", "n-p4", "n-sb2-paare-1", "n-sb2-paare-2", "n-sb2-paare-3", "n-sb2-paare-4", "n-sb3-paare-transfer", "n-sb4-paare", "p4", "sb2-paare-1", "sb2-paare-2", "sb2-paare-3", "sb2-paare-4", "sb3-paare-transfer", "sb4-paare", "ueben", "vertiefen", "wiederholen"], "wasser": ["S03-R01", "S03-R02", "beispiel-ionenprodukt", "inhalt", "n-S03-R01", "n-S03-R02", "n-sb2-wasser-1", "n-sb2-wasser-2", "n-sb2-wasser-3", "n-sb2-wasser-4", "n-sb3-wasser-transfer", "n-sb4-wasser", "sb2-wasser-1", "sb2-wasser-2", "sb2-wasser-3", "sb2-wasser-4", "sb3-wasser-transfer", "sb4-wasser", "ueben", "vertiefen", "wiederholen"], "skala": ["S04-R01", "S04-R02", "beispiel-ph-poh", "dekadischer-logarithmus", "inhalt", "n-S04-R01", "n-S04-R02", "n-sb2-skala-1", "n-sb2-skala-2", "n-sb2-skala-3", "n-sb2-skala-4", "n-sb3-skala-transfer", "n-sb4-skala", "sb2-skala-1", "sb2-skala-2", "sb2-skala-3", "sb2-skala-4", "sb3-skala-transfer", "sb4-skala", "ueben", "vertiefen", "wiederholen"], "konstanten": ["S05-R01", "S05-R02", "beispiel-konstante", "herleitung-mwg", "inhalt", "n-S05-R01", "n-S05-R02", "n-sb2-konstanten-1", "n-sb2-konstanten-2", "n-sb2-konstanten-3", "n-sb2-konstanten-4", "n-sb3-konstanten-transfer", "n-sb4-konstanten", "sb2-konstanten-1", "sb2-konstanten-2", "sb2-konstanten-3", "sb2-konstanten-4", "sb3-konstanten-transfer", "sb4-konstanten", "ueben", "vertiefen", "wiederholen"], "staerke": ["S06-R01", "S06-R02", "beispiel-staerkevergleich", "inhalt", "n-S06-R01", "n-S06-R02", "n-s1", "n-s2", "n-s3", "n-s4", "n-sb2-staerke-1", "n-sb2-staerke-2", "n-sb2-staerke-4", "n-sb4-staerke", "protolysegrad-beschreibung", "protolysegrad-im-bild", "protolysegrad-titel", "s1", "s2", "s3", "s4", "sb2-staerke-1", "sb2-staerke-2", "sb2-staerke-4", "sb4-staerke", "ueben", "vertiefen", "wiederholen"], "ph": ["beispiel-verduennung", "inhalt", "n-h1", "n-h4", "n-h5", "n-sb2-ph-1", "n-sb2-ph-2", "n-sb2-ph-3", "n-sb2-ph-4", "n-sb4-ph", "ueben", "vertiefen", "wiederholen", "h1", "sb2-ph-1", "sb2-ph-2", "sb2-ph-3", "sb4-ph", "h4", "h5", "S07-R01", "n-S07-R01", "sb2-ph-4"], "schwach": ["beispiel-ammoniak", "beispiel-wurzelnaeherung", "inhalt", "n-h2", "n-h3", "n-sb2-schwach-1", "n-sb2-schwach-2", "n-sb2-schwach-3", "n-sb2-schwach-4", "n-sb2-staerke-3", "n-sb4-schwach", "quadratische-bilanz", "ueben", "vertiefen", "wiederholen", "sb2-schwach-1", "sb2-schwach-2", "sb2-schwach-3", "sb51-schwach-messwert", "sb51-schwach-verduennung", "sb4-schwach", "S08-R01", "n-S08-R01", "sb2-schwach-4", "sb2-staerke-3"], "salzloesungen": ["beispiel-salzloesung", "gekoppelte-gleichgewichte", "inhalt", "n-sb2-salzloesungen-1", "n-sb2-salzloesungen-2", "n-sb2-salzloesungen-3", "n-sb2-salzloesungen-4", "n-sb3-salzloesungen-transfer", "n-sb4-salzloesungen", "ueben", "vertiefen", "wiederholen", "sb2-salzloesungen-1", "sb2-salzloesungen-2", "sb2-salzloesungen-3", "sb4-salzloesungen", "sb2-salzloesungen-4", "sb3-salzloesungen-transfer"], "mehrprotonig": ["aequivalentvolumina", "beispiel-phosphorsaeure", "inhalt", "n-sb2-mehrprotonig-1", "n-sb2-mehrprotonig-2", "n-sb2-mehrprotonig-3", "n-sb2-mehrprotonig-4", "n-sb3-mehrprotonig-transfer", "n-sb4-mehrprotonig", "ueben", "vertiefen", "wiederholen", "sb2-mehrprotonig-1", "sb2-mehrprotonig-2", "sb2-mehrprotonig-3", "sb4-mehrprotonig", "sb2-mehrprotonig-4", "sb3-mehrprotonig-transfer"], "puffer": ["beispiel-pufferwirkung", "inhalt", "n-b1", "n-b2", "n-b2-bilanz", "reserve-labor", "n-b3", "n-b4", "n-sb2-puffer-1", "n-sb2-puffer-2", "n-sb2-puffer-3", "n-sb2-puffer-4", "n-sb4-puffer", "pufferkapazitaet", "ueben", "vertiefen", "wiederholen"], "pufferrechnung": ["beispiel-pufferrechnung", "inhalt", "n-sb2-pufferrechnung-1", "n-sb2-pufferrechnung-2", "n-sb2-pufferrechnung-3", "n-sb2-pufferrechnung-4", "n-sb3-pufferrechnung-transfer", "n-sb4-pufferrechnung", "puffer-modellwahl", "ueben", "vertiefen", "wiederholen"], "indikatoren": ["beispiel-indikatoranteil", "indikator-beschreibung", "indikator-titel", "indikatoranteil-im-bild", "indikatorwahl", "inhalt", "n-sb2-indikatoren-1", "n-sb2-indikatoren-2", "n-sb2-indikatoren-3", "n-sb2-indikatoren-4", "n-sb3-indikatoren-transfer", "n-sb4-indikatoren", "ueben", "vertiefen", "wiederholen"], "chromatografie": ["beispiel-rf", "dc-beschreibung", "dc-spuren-im-bild", "dc-titel", "inhalt", "n-sb2-chromatografie-1", "n-sb2-chromatografie-2", "n-sb2-chromatografie-3", "n-sb2-chromatografie-4", "n-sb3-chromatografie-transfer", "n-sb4-chromatografie", "ueben", "vertiefen", "wiederholen"], "neutralisation": ["beispiel-stoffmengenbilanz", "inhalt", "n-sb2-neutralisation-1", "n-sb2-neutralisation-2", "n-sb2-neutralisation-3", "n-sb2-neutralisation-4", "n-sb3-neutralisation-transfer", "n-sb4-neutralisation", "ueben", "vertiefen", "wiederholen"], "massanalyse": ["beispiel-massanalyse", "inhalt", "n-sb2-massanalyse-1", "n-sb2-massanalyse-2", "n-sb2-massanalyse-3", "n-sb2-massanalyse-4", "n-sb3-massanalyse-transfer", "n-sb4-massanalyse", "ueben", "vertiefen", "wiederholen"], "titration": ["beispiel-titrationskurven", "inhalt", "n-sb2-titration-1", "n-sb2-titration-2", "n-sb2-titration-3", "n-sb2-titration-4", "n-sb4-titration", "n-t1", "n-t2", "n-t3", "n-t4", "n-t5", "methodenvergleich", "titrationslabor", "ueben", "vertiefen", "wiederholen"], "leitfaehigkeit": ["beispiel-leitfaehigkeit", "inhalt", "leitfaehigkeit-beschreibung", "leitfaehigkeit-titel", "leitfaehigkeitskurve-im-bild", "n-sb2-leitfaehigkeit-1", "n-sb2-leitfaehigkeit-2", "n-sb2-leitfaehigkeit-3", "n-sb2-leitfaehigkeit-4", "n-sb3-leitfaehigkeit-transfer", "n-sb4-leitfaehigkeit", "ueben", "vertiefen", "wiederholen"], "training": ["A", "A-M1", "A-M2", "A-abgabestatus", "B", "B-M1", "B-M2", "B-abgabestatus", "C", "C-abgabestatus", "D", "D-abgabestatus", "E", "E-M1", "E-M2", "E-M3", "E-abgabestatus", "E-auftraege", "E-indikatoren", "E-pH", "F", "F-M1", "F-M2", "F-M3", "F-abgabestatus", "F-auftraege", "F-gewichte", "F-signal", "G", "G-M1", "G-M2", "G-M3", "G-abgabestatus", "G-auftraege", "G-dc", "G-farben", "G-phosphat", "antwort-Aa", "antwort-Ab", "antwort-Ac", "antwort-Ad", "antwort-Ba", "antwort-Bb", "antwort-Bc", "antwort-Bd", "antwort-Ca", "antwort-Cb", "antwort-Cc", "antwort-Cd", "antwort-Ce", "antwort-Da", "antwort-Db", "antwort-Dc", "antwort-Dd", "antwort-De", "antwort-Ea", "antwort-Eb", "antwort-Ec", "antwort-Ed", "antwort-Ee", "antwort-Fa", "antwort-Fb", "antwort-Fc", "antwort-Fd", "antwort-Fe", "antwort-Ga", "antwort-Gb", "antwort-Gc", "antwort-Gd", "antwort-Ge", "aufgaben", "inhalt", "n-sb2-chromatografie-5", "n-sb2-indikatoren-5", "n-sb2-konstanten-5", "n-sb2-leitfaehigkeit-5", "n-sb2-massanalyse-5", "n-sb2-mehrprotonig-5", "n-sb2-neutralisation-5", "n-sb2-paare-5", "n-sb2-ph-5", "n-sb2-protonen-5", "n-sb2-puffer-5", "n-sb2-pufferrechnung-5", "n-sb2-salzloesungen-5", "n-sb2-schwach-5", "n-sb2-skala-5", "n-sb2-staerke-5", "n-sb2-titration-5", "n-sb2-wasser-5", "training-chromatografie", "training-indikatoren", "training-konstanten", "training-leitfaehigkeit", "training-massanalyse", "training-mehrprotonig", "training-neutralisation", "training-paare", "training-ph", "training-protonen", "training-puffer", "training-pufferrechnung", "training-salzloesungen", "training-schwach", "training-skala", "training-staerke", "training-titration", "training-wasser"], "originale": ["2019-ht", "2019-nt", "2020-ht", "2020-nt", "2021-ht", "2021-nt", "2022-ht", "2022-nt", "2023-ht", "2023-nt", "2024-ht", "2024-nt", "inhalt", "jahr-2019", "jahr-2020", "jahr-2021", "jahr-2022", "jahr-2023", "jahr-2024", "kapitel-chromatografie", "kapitel-indikatoren", "kapitel-konstanten", "kapitel-leitfaehigkeit", "kapitel-massanalyse", "kapitel-mehrprotonig", "kapitel-neutralisation", "kapitel-paare", "kapitel-ph", "kapitel-protonen", "kapitel-puffer", "kapitel-pufferrechnung", "kapitel-salzloesungen", "kapitel-schwach", "kapitel-skala", "kapitel-staerke", "kapitel-titration", "kapitel-wasser", "nach-kapitel", "notiz-2019-i", "notiz-2019-ii", "notiz-2019-iii", "notiz-2019-nt-1", "notiz-2020-nt-1", "notiz-2020-nt-2", "notiz-2020-nt-4", "notiz-2021-i", "notiz-2021-ii", "notiz-2021-iii", "notiz-2021-nt-i", "notiz-2021-nt-ii", "notiz-2022-i", "notiz-2022-nt-i", "notiz-2023-i", "notiz-2023-iv", "notiz-2023-nt-i", "notiz-2024-i", "notiz-2024-ii", "notiz-2024-nt-i", "notiz-2024-nt-ii", "original-2019-i", "original-2019-ii", "original-2019-iii", "original-2019-nt-1", "original-2020-nt-1", "original-2020-nt-2", "original-2020-nt-4", "original-2021-i", "original-2021-ii", "original-2021-iii", "original-2021-nt-i", "original-2021-nt-ii", "original-2022-i", "original-2022-nt-i", "original-2023-i", "original-2023-iv", "original-2023-nt-i", "original-2024-i", "original-2024-ii", "original-2024-nt-i", "original-2024-nt-ii"]};
for(const paths of Object.values(routes))if(paths.includes('ueben'))paths.push('schnellcheck');
const rows=[
 {
  "id": "G01",
  "a": [
   "Oxonium-Ion (Hydronium)",
   "H₃O⁺",
   1
  ],
  "b": [
   "Wasser",
   "H₂O",
   0
  ],
  "s": "0",
  "t": "14.00",
  "group": "Wasser",
  "step": 1,
  "chain": [
   "G01",
   "G02",
   "G30"
  ],
  "note": "IQB setzt die Aktivität des Lösungsmittels Wasser gleich eins. Klett und Buchner führen hier −1,74 / 15,74.",
  "alias": [],
  "label": "IQB 62",
  "source": "IQB 62 · 14.02.2024",
  "temp": "25 °C (Schulmodell)",
  "kb": "Tabelle",
  "origin": "IQB",
  "special": true
 },
 {
  "id": "G02",
  "a": [
   "Wasser",
   "H₂O",
   0
  ],
  "b": [
   "Hydroxid-Ion",
   "OH⁻",
   -1
  ],
  "s": "14.00",
  "t": "0",
  "group": "Wasser",
  "step": 2,
  "chain": [
   "G01",
   "G02",
   "G30"
  ],
  "note": "Klett und Buchner führen hier 15,74 / −1,74. Die Wasserkonzentration von etwa 55,4 mol/L bewirkt den Unterschied von lg 55,4 ≈ 1,74.",
  "alias": [],
  "label": "IQB 63",
  "source": "IQB 63 · 14.02.2024",
  "temp": "25 °C (Schulmodell)",
  "kb": "Tabelle",
  "origin": "IQB",
  "special": true
 },
 {
  "id": "G03",
  "a": [
   "Chlorwasserstoff (in Wasser Salzsäure)",
   "HCl",
   0
  ],
  "b": [
   "Chlorid-Ion",
   "Cl⁻",
   -1
  ],
  "s": "-7",
  "t": "21",
  "group": "Halogenwasserstoffe",
  "step": 1,
  "chain": [
   "G03"
  ],
  "note": "Formaler Vergleich. In Wasser praktisch vollständige Protonenabgabe (Nivellierung).",
  "alias": [],
  "label": "IQB 62",
  "source": "IQB 62 · 14.02.2024",
  "temp": "25 °C (Schulmodell)",
  "kb": "Tabelle",
  "origin": "IQB",
  "special": true
 },
 {
  "id": "G04",
  "a": [
   "Salpetersäure",
   "HNO₃",
   0
  ],
  "b": [
   "Nitrat-Ion",
   "NO₃⁻",
   -1
  ],
  "s": "-1.37",
  "t": "15.37",
  "group": "Stickstoff & Amine",
  "step": 1,
  "chain": [
   "G04"
  ],
  "note": "Formaler Vergleich. In Wasser praktisch vollständige Protonenabgabe (Nivellierung).",
  "alias": [],
  "label": "IQB 62",
  "source": "IQB 62 · 14.02.2024",
  "temp": "25 °C (Schulmodell)",
  "kb": "Tabelle",
  "origin": "IQB",
  "special": true
 },
 {
  "id": "G05",
  "a": [
   "Schwefelsäure",
   "H₂SO₄",
   0
  ],
  "b": [
   "Hydrogensulfat-Ion",
   "HSO₄⁻",
   -1
  ],
  "s": "-3",
  "t": "17",
  "group": "Schwefel",
  "step": 1,
  "chain": [
   "G05",
   "G06"
  ],
  "note": "Formaler Vergleich. In Wasser praktisch vollständige Protonenabgabe (Nivellierung).",
  "alias": [],
  "label": "IQB 62",
  "source": "IQB 62 · 14.02.2024",
  "temp": "25 °C (Schulmodell)",
  "kb": "Tabelle",
  "origin": "IQB",
  "special": true
 },
 {
  "id": "G06",
  "a": [
   "Hydrogensulfat-Ion",
   "HSO₄⁻",
   -1
  ],
  "b": [
   "Sulfat-Ion",
   "SO₄²⁻",
   -2
  ],
  "s": "1.99",
  "t": "12.01",
  "group": "Schwefel",
  "step": 2,
  "chain": [
   "G05",
   "G06"
  ],
  "note": "",
  "alias": [],
  "label": "IQB 62",
  "source": "IQB 62 · 14.02.2024",
  "temp": "25 °C (Schulmodell)",
  "kb": "Tabelle",
  "origin": "IQB",
  "special": false
 },
 {
  "id": "G07",
  "a": [
   "Phosphorsäure",
   "H₃PO₄",
   0
  ],
  "b": [
   "Dihydrogenphosphat-Ion",
   "H₂PO₄⁻",
   -1
  ],
  "s": "2.16",
  "t": "11.84",
  "group": "Phosphate",
  "step": 1,
  "chain": [
   "G07",
   "G08",
   "G09"
  ],
  "note": "",
  "alias": [],
  "label": "IQB 63",
  "source": "IQB 63 · 14.02.2024",
  "temp": "25 °C (Schulmodell)",
  "kb": "Tabelle",
  "origin": "IQB",
  "special": false
 },
 {
  "id": "G08",
  "a": [
   "Dihydrogenphosphat-Ion",
   "H₂PO₄⁻",
   -1
  ],
  "b": [
   "Hydrogenphosphat-Ion",
   "HPO₄²⁻",
   -2
  ],
  "s": "7.21",
  "t": "6.79",
  "group": "Phosphate",
  "step": 2,
  "chain": [
   "G07",
   "G08",
   "G09"
  ],
  "note": "Klett 130 rundet auf 7,20 / 6,80. Buchner 107 folgt hier dem IQB.",
  "alias": [],
  "label": "IQB 63",
  "source": "IQB 63 · 14.02.2024",
  "temp": "25 °C (Schulmodell)",
  "kb": "Tabelle",
  "origin": "IQB",
  "special": false
 },
 {
  "id": "G09",
  "a": [
   "Hydrogenphosphat-Ion",
   "HPO₄²⁻",
   -2
  ],
  "b": [
   "Phosphat-Ion",
   "PO₄³⁻",
   -3
  ],
  "s": "12.32",
  "t": "1.68",
  "group": "Phosphate",
  "step": 3,
  "chain": [
   "G07",
   "G08",
   "G09"
  ],
  "note": "",
  "alias": [],
  "label": "IQB 63",
  "source": "IQB 63 · 14.02.2024",
  "temp": "25 °C (Schulmodell)",
  "kb": "Tabelle",
  "origin": "IQB",
  "special": false
 },
 {
  "id": "G10",
  "a": [
   "Kohlensäuresystem",
   "H₂CO₃*",
   0
  ],
  "b": [
   "Hydrogencarbonat-Ion",
   "HCO₃⁻",
   -1
  ],
  "s": "6.35",
  "t": "7.65",
  "group": "Carbonate",
  "step": 1,
  "chain": [
   "G10",
   "G11"
  ],
  "note": "H₂CO₃* steht für CO₂(aq) und H₂CO₃ zusammen. Der Protonenschritt zeigt formal H₂CO₃. Klett 130 unterscheidet 6,52 (gesamt) und 3,45 (reine Kohlensäure).",
  "alias": [
   "Kohlensäure",
   "CO₂(aq)",
   "CO₂",
   "H₂CO₃"
  ],
  "label": "IQB 63",
  "source": "IQB 63 · 14.02.2024",
  "temp": "25 °C (Schulmodell)",
  "kb": "Tabelle",
  "origin": "IQB",
  "special": true
 },
 {
  "id": "G11",
  "a": [
   "Hydrogencarbonat-Ion",
   "HCO₃⁻",
   -1
  ],
  "b": [
   "Carbonat-Ion",
   "CO₃²⁻",
   -2
  ],
  "s": "10.33",
  "t": "3.67",
  "group": "Carbonate",
  "step": 2,
  "chain": [
   "G10",
   "G11"
  ],
  "note": "",
  "alias": [
   "Bicarbonat"
  ],
  "label": "IQB 63",
  "source": "IQB 63 · 14.02.2024",
  "temp": "25 °C (Schulmodell)",
  "kb": "Tabelle",
  "origin": "IQB",
  "special": false
 },
 {
  "id": "G12",
  "a": [
   "Ammonium-Ion",
   "NH₄⁺",
   1
  ],
  "b": [
   "Ammoniak",
   "NH₃",
   0
  ],
  "s": "9.25",
  "t": "4.75",
  "group": "Stickstoff & Amine",
  "step": 1,
  "chain": [
   "G12",
   "E02"
  ],
  "note": "Buchner 107 führt 9,24 / 4,76. Die Partnerzahl in Klett 132 verletzt die Summe 14. Verwende die IQB-Zeile.",
  "alias": [],
  "label": "IQB 63",
  "source": "IQB 63 · 14.02.2024",
  "temp": "25 °C (Schulmodell)",
  "kb": "Tabelle",
  "origin": "IQB",
  "special": false
 },
 {
  "id": "G13",
  "a": [
   "Methansäure (Ameisensäure)",
   "HCOOH",
   0
  ],
  "b": [
   "Methanoat-Ion (Formiat)",
   "HCOO⁻",
   -1
  ],
  "s": "3.75",
  "t": "10.25",
  "group": "Alkansäuren",
  "step": 1,
  "chain": [
   "G13"
  ],
  "note": "",
  "alias": [],
  "label": "IQB 63",
  "source": "IQB 63 · 14.02.2024",
  "temp": "25 °C (Schulmodell)",
  "kb": "Tabelle",
  "origin": "IQB",
  "special": false
 },
 {
  "id": "G14",
  "a": [
   "Ethansäure (Essigsäure)",
   "CH₃COOH",
   0
  ],
  "b": [
   "Ethanoat-Ion (Acetat)",
   "CH₃COO⁻",
   -1
  ],
  "s": "4.75",
  "t": "9.25",
  "group": "Alkansäuren",
  "step": 1,
  "chain": [
   "G14"
  ],
  "note": "Klett wie IQB, Buchner 107 nennt 4,76 / 9,24.",
  "alias": [],
  "label": "IQB 63",
  "source": "IQB 63 · 14.02.2024",
  "temp": "25 °C (Schulmodell)",
  "kb": "Tabelle",
  "origin": "IQB",
  "special": false
 },
 {
  "id": "G15",
  "a": [
   "Bromwasserstoff",
   "HBr",
   0
  ],
  "b": [
   "Bromid-Ion",
   "Br⁻",
   -1
  ],
  "s": "-9",
  "t": "23",
  "group": "Halogenwasserstoffe",
  "step": 1,
  "chain": [
   "G15"
  ],
  "note": "Formaler Vergleich. In Wasser praktisch vollständige Protonenabgabe (Nivellierung).",
  "alias": [],
  "label": "IQB 62",
  "source": "IQB 62 · 14.02.2024",
  "temp": "25 °C (Schulmodell)",
  "kb": "Tabelle",
  "origin": "IQB",
  "special": true
 },
 {
  "id": "G16",
  "a": [
   "Iodwasserstoff",
   "HI",
   0
  ],
  "b": [
   "Iodid-Ion",
   "I⁻",
   -1
  ],
  "s": "-11",
  "t": "25",
  "group": "Halogenwasserstoffe",
  "step": 1,
  "chain": [
   "G16"
  ],
  "note": "Formaler Vergleich. In Wasser praktisch vollständige Protonenabgabe (Nivellierung).",
  "alias": [],
  "label": "IQB 62",
  "source": "IQB 62 · 14.02.2024",
  "temp": "25 °C (Schulmodell)",
  "kb": "Tabelle",
  "origin": "IQB",
  "special": true
 },
 {
  "id": "G17",
  "a": [
   "Fluorwasserstoff (in Wasser Flusssäure)",
   "HF",
   0
  ],
  "b": [
   "Fluorid-Ion",
   "F⁻",
   -1
  ],
  "s": "3.20",
  "t": "10.80",
  "group": "Halogenwasserstoffe",
  "step": 1,
  "chain": [
   "G17"
  ],
  "note": "",
  "alias": [],
  "label": "IQB 63",
  "source": "IQB 63 · 14.02.2024",
  "temp": "25 °C (Schulmodell)",
  "kb": "Tabelle",
  "origin": "IQB",
  "special": false
 },
 {
  "id": "G18",
  "a": [
   "Perchlorsäure",
   "HClO₄",
   0
  ],
  "b": [
   "Perchlorat-Ion",
   "ClO₄⁻",
   -1
  ],
  "s": "-10",
  "t": "24",
  "group": "Halogen-Oxosäuren",
  "step": 1,
  "chain": [
   "G18"
  ],
  "note": "Formaler Vergleich. In Wasser praktisch vollständige Protonenabgabe (Nivellierung).",
  "alias": [],
  "label": "IQB 62",
  "source": "IQB 62 · 14.02.2024",
  "temp": "25 °C (Schulmodell)",
  "kb": "Tabelle",
  "origin": "IQB",
  "special": true
 },
 {
  "id": "G19",
  "a": [
   "Salpetrige Säure",
   "HNO₂",
   0
  ],
  "b": [
   "Nitrit-Ion",
   "NO₂⁻",
   -1
  ],
  "s": "3.25",
  "t": "10.75",
  "group": "Stickstoff & Amine",
  "step": 1,
  "chain": [
   "G19"
  ],
  "note": "",
  "alias": [],
  "label": "IQB 63",
  "source": "IQB 63 · 14.02.2024",
  "temp": "25 °C (Schulmodell)",
  "kb": "Tabelle",
  "origin": "IQB",
  "special": false
 },
 {
  "id": "G20",
  "a": [
   "Schwefelwasserstoff",
   "H₂S",
   0
  ],
  "b": [
   "Hydrogensulfid-Ion",
   "HS⁻",
   -1
  ],
  "s": "7.05",
  "t": "6.95",
  "group": "Schwefel",
  "step": 1,
  "chain": [
   "G20",
   "E01"
  ],
  "note": "",
  "alias": [],
  "label": "IQB 63",
  "source": "IQB 63 · 14.02.2024",
  "temp": "25 °C (Schulmodell)",
  "kb": "Tabelle",
  "origin": "IQB",
  "special": false
 },
 {
  "id": "G21",
  "a": [
   "Schweflige Säure",
   "H₂SO₃*",
   0
  ],
  "b": [
   "Hydrogensulfit-Ion",
   "HSO₃⁻",
   -1
  ],
  "s": "1.85",
  "t": "12.15",
  "group": "Schwefel",
  "step": 1,
  "chain": [
   "G21",
   "G22"
  ],
  "note": "H₂SO₃* ist eine formale Schreibweise für gelöstes Schwefel(IV). Sie sagt nichts über den Anteil freier H₂SO₃ aus.",
  "alias": [],
  "label": "IQB 62",
  "source": "IQB 62 · 14.02.2024",
  "temp": "25 °C (Schulmodell)",
  "kb": "Tabelle",
  "origin": "IQB",
  "special": true
 },
 {
  "id": "G22",
  "a": [
   "Hydrogensulfit-Ion",
   "HSO₃⁻",
   -1
  ],
  "b": [
   "Sulfit-Ion",
   "SO₃²⁻",
   -2
  ],
  "s": "7.20",
  "t": "6.80",
  "group": "Schwefel",
  "step": 2,
  "chain": [
   "G21",
   "G22"
  ],
  "note": "",
  "alias": [],
  "label": "IQB 63",
  "source": "IQB 63 · 14.02.2024",
  "temp": "25 °C (Schulmodell)",
  "kb": "Tabelle",
  "origin": "IQB",
  "special": false
 },
 {
  "id": "G23",
  "a": [
   "Ethandisäure (Oxalsäure)",
   "HOOC–COOH",
   0
  ],
  "b": [
   "Hydrogenoxalat-Ion",
   "HOOC–COO⁻",
   -1
  ],
  "s": "1.25",
  "t": "12.75",
  "group": "Di- und Tricarbonsäuren",
  "step": 1,
  "chain": [
   "G23",
   "G24"
  ],
  "note": "",
  "alias": [
   "H₂C₂O₄",
   "HC₂O₄⁻"
  ],
  "label": "IQB 62",
  "source": "IQB 62 · 14.02.2024",
  "temp": "25 °C (Schulmodell)",
  "kb": "Tabelle",
  "origin": "IQB",
  "special": false
 },
 {
  "id": "G24",
  "a": [
   "Hydrogenoxalat-Ion",
   "HC₂O₄⁻",
   -1
  ],
  "b": [
   "Oxalat-Ion",
   "C₂O₄²⁻",
   -2
  ],
  "s": "3.81",
  "t": "10.19",
  "group": "Di- und Tricarbonsäuren",
  "step": 2,
  "chain": [
   "G23",
   "G24"
  ],
  "note": "",
  "alias": [
   "HOOC–COO⁻"
  ],
  "label": "IQB 63",
  "source": "IQB 63 · 14.02.2024",
  "temp": "25 °C (Schulmodell)",
  "kb": "Tabelle",
  "origin": "IQB",
  "special": false
 },
 {
  "id": "G25",
  "a": [
   "Hexaaquaeisen(III)-Ion",
   "[Fe(H₂O)₆]³⁺",
   3
  ],
  "b": [
   "Pentaaquahydroxidoeisen(III)-Ion",
   "[Fe(H₂O)₅(OH)]²⁺",
   2
  ],
  "s": "2.22",
  "t": "11.78",
  "group": "Metall-Aquoionen",
  "step": 1,
  "chain": [
   "G25"
  ],
  "note": "Erste Hydrolyse. Ein koordiniertes Wassermolekül gibt H⁺ ab. Die Oxidationszahl des Metalls bleibt gleich.",
  "alias": [],
  "label": "IQB 63",
  "source": "IQB 63 · 14.02.2024",
  "temp": "25 °C (Schulmodell)",
  "kb": "Tabelle",
  "origin": "IQB",
  "special": true
 },
 {
  "id": "G26",
  "a": [
   "Hexaaquaaluminium(III)-Ion",
   "[Al(H₂O)₆]³⁺",
   3
  ],
  "b": [
   "Pentaaquahydroxidoaluminium(III)-Ion",
   "[Al(H₂O)₅(OH)]²⁺",
   2
  ],
  "s": "4.97",
  "t": "9.03",
  "group": "Metall-Aquoionen",
  "step": 1,
  "chain": [
   "G26"
  ],
  "note": "Erste Hydrolyse. Ein koordiniertes Wassermolekül gibt H⁺ ab. Die Oxidationszahl des Metalls bleibt gleich.",
  "alias": [],
  "label": "IQB 63",
  "source": "IQB 63 · 14.02.2024",
  "temp": "25 °C (Schulmodell)",
  "kb": "Tabelle",
  "origin": "IQB",
  "special": true
 },
 {
  "id": "G27",
  "a": [
   "Methylammonium-Ion",
   "CH₃NH₃⁺",
   1
  ],
  "b": [
   "Methylamin",
   "CH₃NH₂",
   0
  ],
  "s": "10.66",
  "t": "3.34",
  "group": "Stickstoff & Amine",
  "step": 1,
  "chain": [
   "G27"
  ],
  "note": "",
  "alias": [],
  "label": "CRC org. 1",
  "source": "CRC org. 1 · Methylamine",
  "temp": "25 °C",
  "kb": "abgeleitet",
  "origin": "bedingt",
  "special": false
 },
 {
  "id": "G28",
  "a": [
   "Propansäure (Propionsäure)",
   "CH₃CH₂COOH",
   0
  ],
  "b": [
   "Propanoat-Ion (Propionat)",
   "CH₃CH₂COO⁻",
   -1
  ],
  "s": "4.87",
  "t": "9.13",
  "group": "Alkansäuren",
  "step": 1,
  "chain": [
   "G28"
  ],
  "note": "Klett 132 verwendet 4,88 / 9,12.",
  "alias": [],
  "label": "CRC org. 2",
  "source": "CRC org. 2 · Propanoic acid",
  "temp": "25 °C",
  "kb": "abgeleitet",
  "origin": "bedingt",
  "special": false
 },
 {
  "id": "G29",
  "a": [
   "2-Hydroxypropansäure (Milchsäure)",
   "CH₃CH(OH)COOH",
   0
  ],
  "b": [
   "2-Hydroxypropanoat-Ion (Lactat)",
   "CH₃CH(OH)COO⁻",
   -1
  ],
  "s": "3.86",
  "t": "10.14",
  "group": "Hydroxycarbonsäuren",
  "step": 1,
  "chain": [
   "G29"
  ],
  "note": "Der Aufgabenwert in s4 stimmt überein.",
  "alias": [
   "Laktat"
  ],
  "label": "CRC org. 2",
  "source": "CRC org. 2 · Lactic acid",
  "temp": "25 °C",
  "kb": "abgeleitet",
  "origin": "bedingt",
  "special": false
 },
 {
  "id": "G30",
  "a": [
   "Hydroxid-Ion",
   "OH⁻",
   -1
  ],
  "b": [
   "Oxid-Ion",
   "O²⁻",
   -2
  ],
  "s": "24",
  "t": "-10",
  "group": "Wasser",
  "step": 3,
  "chain": [
   "G01",
   "G02",
   "G30"
  ],
  "note": "Oxid wird in Wasser praktisch vollständig protoniert.",
  "alias": [],
  "label": "IQB 63",
  "source": "IQB 63 · 14.02.2024",
  "temp": "25 °C (Schulmodell)",
  "kb": "Tabelle",
  "origin": "IQB",
  "special": true
 },
 {
  "id": "E01",
  "a": [
   "Hydrogensulfid-Ion",
   "HS⁻",
   -1
  ],
  "b": [
   "Sulfid-Ion",
   "S²⁻",
   -2
  ],
  "s": "19",
  "t": "-5",
  "group": "Schwefel",
  "step": 2,
  "chain": [
   "G20",
   "E01"
  ],
  "note": "Klett und Buchner führen 13 / 1. Stark abweichende Tabellenwerte für die zweite Stufe. Die freie Base reagiert in Wasser praktisch vollständig.",
  "alias": [],
  "label": "IQB 63",
  "source": "IQB 63 · 14.02.2024",
  "temp": "25 °C (Schulmodell)",
  "kb": "Tabelle",
  "origin": "IQB",
  "special": true
 },
 {
  "id": "E02",
  "a": [
   "Ammoniak",
   "NH₃",
   0
  ],
  "b": [
   "Amid-Ion (Azanid)",
   "NH₂⁻",
   -1
  ],
  "s": "23",
  "t": "-9",
  "group": "Stickstoff & Amine",
  "step": 2,
  "chain": [
   "G12",
   "E02"
  ],
  "note": "Amid wird in Wasser praktisch vollständig protoniert.",
  "alias": [],
  "label": "IQB 63",
  "source": "IQB 63 · 14.02.2024",
  "temp": "25 °C (Schulmodell)",
  "kb": "Tabelle",
  "origin": "IQB",
  "special": true
 },
 {
  "id": "E03",
  "a": [
   "Cyanwasserstoff (Blausäure)",
   "HCN",
   0
  ],
  "b": [
   "Cyanid-Ion",
   "CN⁻",
   -1
  ],
  "s": "9.21",
  "t": "4.79",
  "group": "Weitere Säuren",
  "step": 1,
  "chain": [
   "E03"
  ],
  "note": "",
  "alias": [],
  "label": "IQB 63",
  "source": "IQB 63 · 14.02.2024",
  "temp": "25 °C (Schulmodell)",
  "kb": "Tabelle",
  "origin": "IQB",
  "special": false
 },
 {
  "id": "E04",
  "a": [
   "Hexaaquazink(II)-Ion",
   "[Zn(H₂O)₆]²⁺",
   2
  ],
  "b": [
   "Pentaaquahydroxidozink(II)-Ion",
   "[Zn(H₂O)₅(OH)]⁺",
   1
  ],
  "s": "8.96",
  "t": "5.04",
  "group": "Metall-Aquoionen",
  "step": 1,
  "chain": [
   "E04"
  ],
  "note": "Erste Hydrolyse. Ein koordiniertes Wassermolekül gibt H⁺ ab. Die Oxidationszahl des Metalls bleibt gleich.",
  "alias": [],
  "label": "IQB 63",
  "source": "IQB 63 · 14.02.2024",
  "temp": "25 °C (Schulmodell)",
  "kb": "Tabelle",
  "origin": "IQB",
  "special": true
 },
 {
  "id": "E05",
  "a": [
   "Chlorsäure",
   "HClO₃",
   0
  ],
  "b": [
   "Chlorat-Ion",
   "ClO₃⁻",
   -1
  ],
  "s": null,
  "t": null,
  "group": "Halogen-Oxosäuren",
  "step": 1,
  "chain": [
   "E05"
  ],
  "note": "Kein gesicherter wässriger Zahlenwert bei 25 °C in der geprüften anorganischen Tabelle. Starke Säure, in Wasser nivelliert.",
  "alias": [],
  "label": "offen",
  "source": "offen",
  "temp": "25 °C gesucht",
  "kb": "offen",
  "origin": "offen",
  "special": true
 },
 {
  "id": "E06",
  "a": [
   "Chlorige Säure",
   "HClO₂",
   0
  ],
  "b": [
   "Chlorit-Ion",
   "ClO₂⁻",
   -1
  ],
  "s": "1.94",
  "t": "12.06",
  "group": "Halogen-Oxosäuren",
  "step": 1,
  "chain": [
   "E06"
  ],
  "note": "",
  "alias": [],
  "label": "CRC anorg.",
  "source": "CRC anorg. · Chlorous acid",
  "temp": "25 °C",
  "kb": "abgeleitet",
  "origin": "offen",
  "special": false
 },
 {
  "id": "E07",
  "a": [
   "Hypochlorige Säure (Hypochlorsäure)",
   "HClO",
   0
  ],
  "b": [
   "Hypochlorit-Ion",
   "ClO⁻",
   -1
  ],
  "s": "7.40",
  "t": "6.60",
  "group": "Halogen-Oxosäuren",
  "step": 1,
  "chain": [
   "E07"
  ],
  "note": "",
  "alias": [
   "HOCl",
   "OCl⁻"
  ],
  "label": "CRC anorg.",
  "source": "CRC anorg. · Hypochlorous acid",
  "temp": "25 °C",
  "kb": "abgeleitet",
  "origin": "offen",
  "special": false
 },
 {
  "id": "E08",
  "a": [
   "Ethylammonium-Ion",
   "C₂H₅NH₃⁺",
   1
  ],
  "b": [
   "Ethylamin",
   "C₂H₅NH₂",
   0
  ],
  "s": "10.65",
  "t": "3.35",
  "group": "Stickstoff & Amine",
  "step": 1,
  "chain": [
   "E08"
  ],
  "note": "",
  "alias": [],
  "label": "CRC org. 1",
  "source": "CRC org. 1 · Ethylamine",
  "temp": "25 °C",
  "kb": "abgeleitet",
  "origin": "offen",
  "special": false
 },
 {
  "id": "E09",
  "a": [
   "Dimethylammonium-Ion",
   "(CH₃)₂NH₂⁺",
   1
  ],
  "b": [
   "Dimethylamin",
   "(CH₃)₂NH",
   0
  ],
  "s": "10.73",
  "t": "3.27",
  "group": "Stickstoff & Amine",
  "step": 1,
  "chain": [
   "E09"
  ],
  "note": "",
  "alias": [],
  "label": "CRC org. 1",
  "source": "CRC org. 1 · Dimethylamine",
  "temp": "25 °C",
  "kb": "abgeleitet",
  "origin": "offen",
  "special": false
 },
 {
  "id": "E10",
  "a": [
   "Trimethylammonium-Ion",
   "(CH₃)₃NH⁺",
   1
  ],
  "b": [
   "Trimethylamin",
   "(CH₃)₃N",
   0
  ],
  "s": "9.80",
  "t": "4.20",
  "group": "Stickstoff & Amine",
  "step": 1,
  "chain": [
   "E10"
  ],
  "note": "",
  "alias": [],
  "label": "CRC org. 2",
  "source": "CRC org. 2 · Trimethylamine",
  "temp": "25 °C",
  "kb": "abgeleitet",
  "origin": "offen",
  "special": false
 },
 {
  "id": "E11",
  "a": [
   "Anilinium-Ion",
   "C₆H₅NH₃⁺",
   1
  ],
  "b": [
   "Anilin (Aminobenzol)",
   "C₆H₅NH₂",
   0
  ],
  "s": "4.87",
  "t": "9.13",
  "group": "Stickstoff & Amine",
  "step": 1,
  "chain": [
   "E11"
  ],
  "note": "Klett 133 A3 gibt pKᵦ = 9,37 vor, daraus folgt 4,63. Der abweichende CRC-Eintrag ist ein Tabellenvergleich, für A3 gilt die Vorgabe.",
  "alias": [],
  "label": "CRC org. 4",
  "source": "CRC org. 4 · Aniline",
  "temp": "25 °C",
  "kb": "abgeleitet",
  "origin": "bedingt",
  "special": false
 },
 {
  "id": "E12",
  "a": [
   "Phenol",
   "C₆H₅OH",
   0
  ],
  "b": [
   "Phenolat-Ion",
   "C₆H₅O⁻",
   -1
  ],
  "s": "9.99",
  "t": "4.01",
  "group": "Alkohole & Phenole",
  "step": 1,
  "chain": [
   "E12"
  ],
  "note": "Klett 133 verwendet 9,95, daraus folgt 4,05.",
  "alias": [],
  "label": "CRC org. 4",
  "source": "CRC org. 4 · Phenol",
  "temp": "25 °C",
  "kb": "abgeleitet",
  "origin": "bedingt",
  "special": false
 },
 {
  "id": "E13",
  "a": [
   "Methanol",
   "CH₃OH",
   0
  ],
  "b": [
   "Methanolat-Ion (Methoxid)",
   "CH₃O⁻",
   -1
  ],
  "s": "15.5",
  "t": "-1.5",
  "group": "Alkohole & Phenole",
  "step": 1,
  "chain": [
   "E13"
  ],
  "note": "Formaler Alkoholwert. Alkoholat reagiert mit Wasser.",
  "alias": [],
  "label": "CRC org. 1",
  "source": "CRC org. 1 · Methanol",
  "temp": "25 °C",
  "kb": "abgeleitet",
  "origin": "offen",
  "special": true
 },
 {
  "id": "E14",
  "a": [
   "Ethanol",
   "C₂H₅OH",
   0
  ],
  "b": [
   "Ethanolat-Ion (Ethoxid)",
   "C₂H₅O⁻",
   -1
  ],
  "s": "15.5",
  "t": "-1.5",
  "group": "Alkohole & Phenole",
  "step": 1,
  "chain": [
   "E14"
  ],
  "note": "Formaler Alkoholwert. Alkoholat reagiert mit Wasser.",
  "alias": [],
  "label": "CRC org. 1",
  "source": "CRC org. 1 · Ethanol",
  "temp": "25 °C",
  "kb": "abgeleitet",
  "origin": "offen",
  "special": true
 },
 {
  "id": "E15",
  "a": [
   "Propan-2-ol (Isopropanol)",
   "(CH₃)₂CHOH",
   0
  ],
  "b": [
   "Propan-2-olat-Ion (Isopropoxid)",
   "(CH₃)₂CHO⁻",
   -1
  ],
  "s": null,
  "t": null,
  "group": "Alkohole & Phenole",
  "step": 1,
  "chain": [
   "E15"
  ],
  "note": "Kein eindeutiger 25-°C-Beleg in der geprüften Tabelle. Alkoholat reagiert mit Wasser.",
  "alias": [],
  "label": "offen",
  "source": "offen",
  "temp": "25 °C gesucht",
  "kb": "offen",
  "origin": "offen",
  "special": true
 },
 {
  "id": "E16",
  "a": [
   "Benzoesäure",
   "C₆H₅COOH",
   0
  ],
  "b": [
   "Benzoat-Ion",
   "C₆H₅COO⁻",
   -1
  ],
  "s": "4.204",
  "t": "9.796",
  "group": "Weitere Säuren",
  "step": 1,
  "chain": [
   "E16"
  ],
  "note": "",
  "alias": [],
  "label": "CRC org. 6",
  "source": "CRC org. 6 · Benzoic acid",
  "temp": "25 °C",
  "kb": "abgeleitet",
  "origin": "offen",
  "special": false
 },
 {
  "id": "E17",
  "a": [
   "Chlorethansäure (Chloressigsäure)",
   "ClCH₂COOH",
   0
  ],
  "b": [
   "Chlorethanoat-Ion (Chloracetat)",
   "ClCH₂COO⁻",
   -1
  ],
  "s": "2.87",
  "t": "11.13",
  "group": "Substituierte Carbonsäuren",
  "step": 1,
  "chain": [
   "E17"
  ],
  "note": "Klett 132 liefert 2,87. Der gedruckte Partnerwert erfüllt die Summe 14 nicht. Mit dem Aufgabenwert 2,86 erhältst du 11,14.",
  "alias": [],
  "label": "CRC org. 1",
  "source": "CRC org. 1 · Chloroacetic acid",
  "temp": "25 °C",
  "kb": "abgeleitet",
  "origin": "bedingt",
  "special": false
 },
 {
  "id": "E18",
  "a": [
   "Fluorethansäure (Fluoressigsäure)",
   "FCH₂COOH",
   0
  ],
  "b": [
   "Fluorethanoat-Ion (Fluoracetat)",
   "FCH₂COO⁻",
   -1
  ],
  "s": "2.59",
  "t": "11.41",
  "group": "Substituierte Carbonsäuren",
  "step": 1,
  "chain": [
   "E18"
  ],
  "note": "",
  "alias": [],
  "label": "CRC org. 1",
  "source": "CRC org. 1 · Fluoroacetic acid",
  "temp": "25 °C",
  "kb": "abgeleitet",
  "origin": "offen",
  "special": false
 },
 {
  "id": "E19",
  "a": [
   "Dichlorethansäure (Dichloressigsäure)",
   "Cl₂CHCOOH",
   0
  ],
  "b": [
   "Dichlorethanoat-Ion",
   "Cl₂CHCOO⁻",
   -1
  ],
  "s": "1.35",
  "t": "12.65",
  "group": "Substituierte Carbonsäuren",
  "step": 1,
  "chain": [
   "E19"
  ],
  "note": "",
  "alias": [
   "Dichloracetat"
  ],
  "label": "CRC org. 1",
  "source": "CRC org. 1 · Dichloroacetic acid",
  "temp": "25 °C",
  "kb": "abgeleitet",
  "origin": "offen",
  "special": false
 },
 {
  "id": "E20",
  "a": [
   "Trichlorethansäure (Trichloressigsäure)",
   "CCl₃COOH",
   0
  ],
  "b": [
   "Trichlorethanoat-Ion",
   "CCl₃COO⁻",
   -1
  ],
  "s": "0.66",
  "t": null,
  "group": "Substituierte Carbonsäuren",
  "step": 1,
  "chain": [
   "E20"
  ],
  "note": "",
  "alias": [
   "Trichloracetat",
   "Cl₃CCOOH"
  ],
  "label": "CRC org. 1",
  "source": "CRC org. 1 · Trichloroacetic acid",
  "temp": "20 °C",
  "kb": "offen",
  "origin": "offen",
  "special": true
 },
 {
  "id": "E21",
  "a": [
   "Butansäure (Buttersäure)",
   "CH₃CH₂CH₂COOH",
   0
  ],
  "b": [
   "Butanoat-Ion (Butyrat)",
   "CH₃CH₂CH₂COO⁻",
   -1
  ],
  "s": "4.83",
  "t": "9.17",
  "group": "Alkansäuren",
  "step": 1,
  "chain": [
   "E21"
  ],
  "note": "",
  "alias": [],
  "label": "CRC org. 2",
  "source": "CRC org. 2 · Butanoic acid",
  "temp": "25 °C",
  "kb": "abgeleitet",
  "origin": "offen",
  "special": false
 },
 {
  "id": "E22",
  "a": [
   "2,2-Dimethylpropansäure (Pivalinsäure)",
   "(CH₃)₃CCOOH",
   0
  ],
  "b": [
   "2,2-Dimethylpropanoat-Ion (Pivalat)",
   "(CH₃)₃CCOO⁻",
   -1
  ],
  "s": "5.03",
  "t": null,
  "group": "Alkansäuren",
  "step": 1,
  "chain": [
   "E22"
  ],
  "note": "Klett 132 nennt 5,03 / 8,97 im Schulmodell. CRC belegt 5,03 nur bei 20 °C.",
  "alias": [],
  "label": "CRC org. 3",
  "source": "CRC org. 3 · 2,2-Dimethylpropanoic acid",
  "temp": "20 °C",
  "kb": "offen",
  "origin": "bedingt",
  "special": true
 },
 {
  "id": "E23",
  "a": [
   "Propandisäure (Malonsäure)",
   "HOOC–CH₂–COOH",
   0
  ],
  "b": [
   "Hydrogenmalonat-Ion",
   "HOOC–CH₂–COO⁻",
   -1
  ],
  "s": "2.85",
  "t": "11.15",
  "group": "Di- und Tricarbonsäuren",
  "step": 1,
  "chain": [
   "E23",
   "E24"
  ],
  "note": "",
  "alias": [
   "HC₃H₂O₄⁻"
  ],
  "label": "CRC org. 2",
  "source": "CRC org. 2 · Malonic acid",
  "temp": "25 °C",
  "kb": "abgeleitet",
  "origin": "offen",
  "special": false
 },
 {
  "id": "E24",
  "a": [
   "Hydrogenmalonat-Ion",
   "HC₃H₂O₄⁻",
   -1
  ],
  "b": [
   "Malonat-Ion",
   "C₃H₂O₄²⁻",
   -2
  ],
  "s": "5.70",
  "t": "8.30",
  "group": "Di- und Tricarbonsäuren",
  "step": 2,
  "chain": [
   "E23",
   "E24"
  ],
  "note": "",
  "alias": [
   "HOOC–CH₂–COO⁻"
  ],
  "label": "CRC org. 2",
  "source": "CRC org. 2 · Malonic acid",
  "temp": "25 °C",
  "kb": "abgeleitet",
  "origin": "offen",
  "special": false
 },
 {
  "id": "E25",
  "a": [
   "Butandisäure (Bernsteinsäure)",
   "HOOC–CH₂–CH₂–COOH",
   0
  ],
  "b": [
   "Hydrogensuccinat-Ion",
   "HOOC–CH₂–CH₂–COO⁻",
   -1
  ],
  "s": "4.21",
  "t": "9.79",
  "group": "Di- und Tricarbonsäuren",
  "step": 1,
  "chain": [
   "E25",
   "E26"
  ],
  "note": "",
  "alias": [
   "HC₄H₄O₄⁻"
  ],
  "label": "CRC org. 2",
  "source": "CRC org. 2 · Succinic acid",
  "temp": "25 °C",
  "kb": "abgeleitet",
  "origin": "offen",
  "special": false
 },
 {
  "id": "E26",
  "a": [
   "Hydrogensuccinat-Ion",
   "HC₄H₄O₄⁻",
   -1
  ],
  "b": [
   "Succinat-Ion",
   "C₄H₄O₄²⁻",
   -2
  ],
  "s": "5.64",
  "t": "8.36",
  "group": "Di- und Tricarbonsäuren",
  "step": 2,
  "chain": [
   "E25",
   "E26"
  ],
  "note": "",
  "alias": [
   "HOOC–CH₂–CH₂–COO⁻"
  ],
  "label": "CRC org. 2",
  "source": "CRC org. 2 · Succinic acid",
  "temp": "25 °C",
  "kb": "abgeleitet",
  "origin": "offen",
  "special": false
 },
 {
  "id": "E27",
  "a": [
   "Citronensäure",
   "C₆H₈O₇",
   0
  ],
  "b": [
   "Dihydrogencitrat-Ion",
   "C₆H₇O₇⁻",
   -1
  ],
  "s": "3.13",
  "t": "10.87",
  "group": "Di- und Tricarbonsäuren",
  "step": 1,
  "chain": [
   "E27",
   "E28",
   "E29"
  ],
  "note": "",
  "alias": [
   "Zitronensäure",
   "H₃Cit",
   "H₂Cit⁻"
  ],
  "label": "CRC org. 5",
  "source": "CRC org. 5 · Citric acid",
  "temp": "25 °C",
  "kb": "abgeleitet",
  "origin": "offen",
  "special": false
 },
 {
  "id": "E28",
  "a": [
   "Dihydrogencitrat-Ion",
   "C₆H₇O₇⁻",
   -1
  ],
  "b": [
   "Hydrogencitrat-Ion",
   "C₆H₆O₇²⁻",
   -2
  ],
  "s": "4.76",
  "t": "9.24",
  "group": "Di- und Tricarbonsäuren",
  "step": 2,
  "chain": [
   "E27",
   "E28",
   "E29"
  ],
  "note": "",
  "alias": [
   "H₂Cit⁻",
   "HCit²⁻"
  ],
  "label": "CRC org. 5",
  "source": "CRC org. 5 · Citric acid",
  "temp": "25 °C",
  "kb": "abgeleitet",
  "origin": "offen",
  "special": false
 },
 {
  "id": "E29",
  "a": [
   "Hydrogencitrat-Ion",
   "C₆H₆O₇²⁻",
   -2
  ],
  "b": [
   "Citrat-Ion",
   "C₆H₅O₇³⁻",
   -3
  ],
  "s": "6.40",
  "t": "7.60",
  "group": "Di- und Tricarbonsäuren",
  "step": 3,
  "chain": [
   "E27",
   "E28",
   "E29"
  ],
  "note": "",
  "alias": [
   "HCit²⁻",
   "Cit³⁻"
  ],
  "label": "CRC org. 5",
  "source": "CRC org. 5 · Citric acid",
  "temp": "25 °C",
  "kb": "abgeleitet",
  "origin": "offen",
  "special": false
 },
 {
  "id": "E30",
  "a": [
   "Glycinium-Ion",
   "H₃N⁺–CH₂–COOH",
   1
  ],
  "b": [
   "Glycin-Zwitterion",
   "H₃N⁺–CH₂–COO⁻",
   0
  ],
  "s": "2.35",
  "t": "11.65",
  "group": "Aminosäuren",
  "step": 1,
  "chain": [
   "E30",
   "E31"
  ],
  "note": "Im Kursmodell gilt 2,34 / 11,66. Makroskopische Stufe. Die Struktur zeigt eine typische Ladungsverteilung, einzelne Protonierungsorte sind damit nicht bewiesen.",
  "alias": [
   "Glycin"
  ],
  "label": "CRC org. 1",
  "source": "CRC org. 1 · Glycine",
  "temp": "25 °C",
  "kb": "abgeleitet",
  "origin": "bedingt",
  "special": true
 },
 {
  "id": "E31",
  "a": [
   "Glycin-Zwitterion",
   "H₃N⁺–CH₂–COO⁻",
   0
  ],
  "b": [
   "Glycinat-Ion",
   "H₂N–CH₂–COO⁻",
   -1
  ],
  "s": "9.78",
  "t": "4.22",
  "group": "Aminosäuren",
  "step": 2,
  "chain": [
   "E30",
   "E31"
  ],
  "note": "Im Kursmodell gilt 9,60 / 4,40. Makroskopische Stufe. Die Struktur zeigt eine typische Ladungsverteilung, einzelne Protonierungsorte sind damit nicht bewiesen.",
  "alias": [
   "Glycin"
  ],
  "label": "CRC org. 1",
  "source": "CRC org. 1 · Glycine",
  "temp": "25 °C",
  "kb": "abgeleitet",
  "origin": "bedingt",
  "special": true
 },
 {
  "id": "E32",
  "a": [
   "Alaninium-Ion",
   "H₃N⁺–CH(CH₃)–COOH",
   1
  ],
  "b": [
   "Alanin-Zwitterion",
   "H₃N⁺–CH(CH₃)–COO⁻",
   0
  ],
  "s": "2.34",
  "t": "11.66",
  "group": "Aminosäuren",
  "step": 1,
  "chain": [
   "E32",
   "E33"
  ],
  "note": "Makroskopische Stufe. Die Struktur zeigt eine typische Ladungsverteilung, einzelne Protonierungsorte sind damit nicht bewiesen.",
  "alias": [
   "Alanin"
  ],
  "label": "CRC org. 2",
  "source": "CRC org. 2 · L-Alanine",
  "temp": "25 °C",
  "kb": "abgeleitet",
  "origin": "offen",
  "special": true
 },
 {
  "id": "E33",
  "a": [
   "Alanin-Zwitterion",
   "H₃N⁺–CH(CH₃)–COO⁻",
   0
  ],
  "b": [
   "Alaninat-Ion",
   "H₂N–CH(CH₃)–COO⁻",
   -1
  ],
  "s": "9.87",
  "t": "4.13",
  "group": "Aminosäuren",
  "step": 2,
  "chain": [
   "E32",
   "E33"
  ],
  "note": "Makroskopische Stufe. Die Struktur zeigt eine typische Ladungsverteilung, einzelne Protonierungsorte sind damit nicht bewiesen.",
  "alias": [
   "Alanin"
  ],
  "label": "CRC org. 2",
  "source": "CRC org. 2 · L-Alanine",
  "temp": "25 °C",
  "kb": "abgeleitet",
  "origin": "offen",
  "special": true
 },
 {
  "id": "E34",
  "a": [
   "2-Hydroxybenzoesäure (Salicylsäure)",
   "HO–C₆H₄–COOH",
   0
  ],
  "b": [
   "Salicylat-Ion",
   "HO–C₆H₄–COO⁻",
   -1
  ],
  "s": "2.985",
  "t": null,
  "group": "Hydroxycarbonsäuren",
  "step": 1,
  "chain": [
   "E34",
   "E35"
  ],
  "note": "Thermodynamischer Wert für die Carboxylgruppe. CRC S. 6 führt beide Stufen bei 20 °C.",
  "alias": [],
  "label": "JSC",
  "source": "J. Solution Chem. 53 (2024), S. 1006, Abstract",
  "temp": "25 °C",
  "kb": "offen",
  "origin": "offen",
  "special": true
 },
 {
  "id": "E35",
  "a": [
   "Salicylat-Ion",
   "HO–C₆H₄–COO⁻",
   -1
  ],
  "b": [
   "Salicylat-Dianion",
   "⁻O–C₆H₄–COO⁻",
   -2
  ],
  "s": "13.62",
  "t": null,
  "group": "Hydroxycarbonsäuren",
  "step": 2,
  "chain": [
   "E34",
   "E35"
  ],
  "note": "Phenolische Gruppe. UV-Messung in NaCl-Lösungen, auf unendliche Verdünnung extrapoliert. log β₁ = 13,62 ± 0,03 für die Rückreaktion.",
  "alias": [],
  "label": "AD",
  "source": "DOI 10.1002/adic.200590064, Abstract",
  "temp": "25 °C",
  "kb": "offen",
  "origin": "offen",
  "special": true
 },
 {
  "id": "E36",
  "a": [
   "vollständig protonierte Glutaminsäure",
   "HOOC–CH(NH₃⁺)–CH₂–CH₂–COOH",
   1
  ],
  "b": [
   "Glutaminsäure-Zwitterion",
   "⁻OOC–CH(NH₃⁺)–CH₂–CH₂–COOH",
   0
  ],
  "s": "2.13",
  "t": "11.87",
  "group": "Aminosäuren",
  "step": 1,
  "chain": [
   "E36",
   "E37",
   "E38"
  ],
  "note": "Makroskopische Stufe. Die Struktur zeigt eine typische Ladungsverteilung, einzelne Protonierungsorte sind damit nicht bewiesen.",
  "alias": [],
  "label": "CRC org. 3",
  "source": "CRC org. 3 · L-Glutamic acid",
  "temp": "25 °C",
  "kb": "abgeleitet",
  "origin": "offen",
  "special": true
 },
 {
  "id": "E37",
  "a": [
   "Glutaminsäure-Zwitterion",
   "⁻OOC–CH(NH₃⁺)–CH₂–CH₂–COOH",
   0
  ],
  "b": [
   "Glutamat-Ion",
   "⁻OOC–CH(NH₃⁺)–CH₂–CH₂–COO⁻",
   -1
  ],
  "s": "4.31",
  "t": "9.69",
  "group": "Aminosäuren",
  "step": 2,
  "chain": [
   "E36",
   "E37",
   "E38"
  ],
  "note": "Makroskopische Stufe. Die Struktur zeigt eine typische Ladungsverteilung, einzelne Protonierungsorte sind damit nicht bewiesen.",
  "alias": [
   "Glutaminsäure"
  ],
  "label": "CRC org. 3",
  "source": "CRC org. 3 · L-Glutamic acid",
  "temp": "25 °C",
  "kb": "abgeleitet",
  "origin": "offen",
  "special": true
 },
 {
  "id": "E38",
  "a": [
   "Glutamat-Ion",
   "⁻OOC–CH(NH₃⁺)–CH₂–CH₂–COO⁻",
   -1
  ],
  "b": [
   "Glutamat-Dianion",
   "⁻OOC–CH(NH₂)–CH₂–CH₂–COO⁻",
   -2
  ],
  "s": null,
  "t": null,
  "group": "Aminosäuren",
  "step": 3,
  "chain": [
   "E36",
   "E37",
   "E38"
  ],
  "note": "CRC nennt für Stufe 3 keine eigene Temperatur. Kein übernommener Zahlenwert. Makroskopische Stufe. Die Struktur zeigt eine typische Ladungsverteilung, einzelne Protonierungsorte sind damit nicht bewiesen.",
  "alias": [
   "Glutaminsäure"
  ],
  "label": "offen",
  "source": "offen",
  "temp": "25 °C gesucht",
  "kb": "offen",
  "origin": "offen",
  "special": true
 }
];
const by=id=>document.getElementById(id);
const params=new URLSearchParams(location.search);
const page=params.get('von'), target=params.get('ziel');
if(Object.hasOwn(routes,page) && (!target || routes[page].includes(target))){
  by('back').href=page+'.html'+(target?'#'+target:'');
  if(page!=='index')by('back').textContent='← Zurück '+(target?'· '+target:'zum Kapitel');
}
const examples={G03:['protonen','p1'],G08:['konstanten','sb2-konstanten-3'],G12:['staerke','s2'],G13:['staerke','S06-R01'],G14:['staerke','S06-R02'],G29:['staerke','s4']};
function lesson(id){
  const [chapter,route]=examples[id]||['paare','wiederholen'];
  return '<p><a href="'+chapter+'.html#'+route+'">'+(examples[id]?'Aufgabe '+route:'S02 · Paare bilden')+'</a></p>';
}
const group=by('group'),fields=[...by('filters').elements];
for(const name of [...new Set(rows.map(r=>r.group))].sort((a,b)=>a.localeCompare(b,'de')))group.add(new Option(name,name));
const index=id=>by(id).selectedIndex;
const clean=text=>text.trim().replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹]+)([⁺⁻+-])/g,'^$1$2')
  .replace(/\s+(\d+)([+−-])/g,'^$1$2').normalize('NFKC').toLowerCase()
  .replace(/\^+/g,'^').replace(/\^1([+−-])/g,'$1').replace(/−/g,'-')
  .replace(/ä|ae/g,'a').replace(/ü|ue/g,'u').replace(/ö|oe/g,'o').replace(/ß/g,'ss').replace(/[\s*–]/g,'');
function matches(list,query){
  const words=(query.includes('(')?[query]:query.split('/')).map(clean).filter(Boolean);
  for(const q of words){
    const labels=r=>[r.id,...r.alias,...[r.a,r.b].flatMap(([name,f])=>[f,...name.replace('in Wasser ','').split(/[()]/),name])].flatMap(x=>[clean(x),clean(x.trim().replace(/-Ion$/,''))]).filter(Boolean);
    const exact=list.filter(r=>labels(r).includes(q));
    list=exact.length||/[+\-]$/.test(q)?exact:list.filter(r=>labels(r).some(x=>x.includes(q)));
  }
  return list;
}
const fmt=x=>x===null?'—':x.replace('.',',').replace('-','−');
function partner(r,base){
  const [name,f]=base?r.b:r.a,v=base?r.t:r.s;
  const strength=v===null?'offen':+v<=1.5?'stark':+v>=4.75?'schwach':'mittelstark';
  return '<td><small class="mobile">'+(base?'Base':'Säure')+'</small><b>'+name+'</b><span class="formula">'+f.replaceAll('–','–<wbr>')+'</span></td>'+
    '<td><strong><span class="mobile">'+(base?'pKᵦ':'pKₛ')+' </span>'+fmt(v)+'</strong><small class="'+strength+'">'+strength+'</small></td>';
}
function table(list,print=false){
  const reverse=!!index('role'),a='<th>Säure</th><th>pKₛ</th>',b='<th>Base</th><th>pKᵦ</th>';
  const arrow=reverse?'+H⁺':'−H⁺';
  return '<table aria-label="Korrespondierende Paare"><thead><tr>'+(reverse?b:a)+'<th>'+arrow+' →</th>'+(reverse?a:b)+'<th>Stufe · Quelle</th></tr></thead><tbody>'+list.map(r=>{
    const status=r.label+' · '+r.temp.replace(' (Schulmodell)','')+(r.kb==='Tabelle'?'':' · pKᵦ '+r.kb);
    const info=r.id+' · '+r.step+'/'+r.chain.length;
    return '<tr id="'+(print?'print':'')+r.id+'" tabindex="-1">'+partner(r,reverse)+'<td class="arrow">'+arrow+' ⇄ '+(reverse?'−H⁺':'+H⁺')+'</td>'+partner(r,!reverse)+'<td>'+
      (print?info+' · '+status+(r.special?' *':''):'<details><summary>'+info+'<small>'+status+(r.special?' · Sonderfall':'')+'</small></summary><p>'+r.source+' · '+r.temp+'<br>'+r.note+'</p>'+lesson(r.id)+(r.chain.length>1?'<button data-chain="'+r.id+'">Alle Stufen</button>':'')+'</details>')+'</td></tr>';
  }).join('')+'</tbody></table>';
}
let selected=[],chain=null;
function draw(){
  const order=index('sort'),role=index('role')?'b':'a',stage=index('stage');
  selected=matches(rows,by('query').value).filter(r=>(index('scope')||r.id[0]==='G')&&(!chain||chain.includes(r.id))&&(!group.value||r.group===group.value)&&
    (!stage||(stage===1?r.chain.length>1:r.step===stage-1))&&[true,r.s!==null,r.t!==null,r.t===null,r.special,r.origin==='IQB'][index('values')]);
  if(order)selected.sort((x,y)=>{
    const dir=order%2?1:-1;
    if(order<3)return dir*x[role][0].localeCompare(y[role][0],'de');
    const k=order<5?'s':'t';
    if(x[k]===null||y[k]===null)return Number(x[k]===null)-Number(y[k]===null);
    return dir*(x[k]-y[k]);
  });
  const n=selected.length;
  by('count').textContent=(chain?'Stufenfolge · ':'')+n+' von '+(index('scope')?68:30)+' Paaren';
  by('empty').hidden=!!n;
  by('selection').disabled=!n;
  by('result').innerHTML=n?table(selected):'';
  whole=false;prepare();
}
function reset(){by('filters').reset();chain=null;draw();by('query').focus()}
by('clear').onclick=by('reset').onclick=reset;
by('filters').onsubmit=e=>e.preventDefault();
by('filters').oninput=e=>{
  if(e.target===by('role') && index('sort')>=3)by('sort').selectedIndex=3+2*index('role')+(1-index('sort')%2);
  if(!['role','sort'].includes(e.target.id))chain=null;
  draw();
};
by('result').onclick=e=>{
  if(!e.target.dataset.chain)return;
  const previous=index('role');by('filters').reset();by('role').selectedIndex=previous;
  chain=rows.find(r=>r.id===e.target.dataset.chain).chain;
  by('scope').selectedIndex=1;draw();by(chain[0]).focus();
};
let whole=false;
function prepare(){
  const list=whole?rows:selected, out=by('paper');
  out.replaceChildren();
  for(let i=0;i<list.length;i+=7){
    const page=document.createElement('section');
    page.innerHTML='<h2>Säure-Base-Übersicht · '+(whole?'Gesamtbestand':'Auswahl')+' · '+list.length+' Paare · '+(1+i/7)+'/'+Math.ceil(list.length/7)+'</h2>'+
      '<p>Kepler-Gymnasium Pforzheim · Chemie LK 2028 · Wasser · IQB 14.02.2024 S. 62–63 (Schulmodell 25 °C) · CRC 91. Aufl. org. / anorg. · JSC / AD thermodynamisch · — offen</p>'+
      table(list.slice(i,i+7),true)+'<p>* Sonderfall · H₂CO₃* einschließlich CO₂(aq), H₂SO₃* formal. Stärken nach Buchner 108 B4. Aufgabenangaben gehen vor. Abgeleitet mit pK_W ≈ 14 bei 25 °C.</p>';
    out.append(page);
  }
}
window.addEventListener('beforeprint',prepare);
window.addEventListener('afterprint',()=>{whole=false;prepare()});
for(const id of ['selection','all'])by(id).onclick=()=>{whole=id==='all';prepare();window.print()};
const start=rows.find(r=>r.id===params.get('paar'));
if(start){by('scope').selectedIndex=Number(start.id[0]==='E');by('query').value=start.id}
draw();
if(start)by(start.id).focus();
