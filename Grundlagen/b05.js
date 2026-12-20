const lektion = {
  "id": "B05",
  "title": "Einheiten und Umstellungen",
  "goal": "Ich wandle Messwerte um und stelle Formeln um, damit ich Fehler um den Faktor tausend erkenne.",
  "tasks": [
    [
      "I",
      "2",
      "Wandle g in mg um",
      "Die Waage zeigt 0,036 g. Gib die Masse in mg an.",
      "Ist mg größer oder kleiner als g?",
      "1 g enthält 1000 mg.",
      "0,036 g · 1000 mg/g = 36 mg. Die kleinere Einheit führt zur größeren Zahl.",
      "0,036 = 36 · 10⁻³, daher 36 mg",
      null,
      null,
      "Du vergleichst eine Waagenanzeige mit einer Milligrammangabe.",
      [
        "mg",
        36.0
      ]
    ],
    [
      "I",
      "2",
      "Wandle mg in g um",
      "Ein Filter hält 85 mg zurück. Gib die Masse in g an.",
      "Schätze zuerst, ob ein Gramm erreicht ist.",
      "Multipliziere mit 1 g/1000 mg.",
      "85 mg · 1 g/1000 mg = 0,085 g. Zurück erhältst du 85 mg.",
      "8,5 · 10⁻² g",
      null,
      null,
      "Du bereitest eine Rechnung mit g/mol vor.",
      [
        "g",
        0.085
      ]
    ],
    [
      "I",
      "2",
      "Wandle L in mL um",
      "Eine Flasche enthält 0,125 L. Wie viele mL sind das?",
      "Ein Viertelliter sind 250 mL.",
      "Vergleiche mit der Hälfte davon.",
      "0,125 L · 1000 mL/L = 125 mL.",
      "Ein Achtel von 1000 mL ergibt 125 mL",
      null,
      null,
      "Du liest das Volumen auf einer anderen Skala ab.",
      [
        "mL",
        125.0
      ]
    ],
    [
      "I",
      "2",
      "Wandle mL in L um",
      "Die Bürette liefert 18,6 mL. Rechne in L um.",
      "Das Volumen ist kleiner als 0,1 L.",
      "Teile die Maßzahl durch 1000.",
      "18,6 mL · 10⁻³ L/mL = 0,0186 L.",
      "1,86 · 10⁻² L",
      null,
      null,
      "Du vermeidest einen Faktorfehler bei c in mol/L.",
      [
        "L",
        0.0186
      ]
    ],
    [
      "I",
      "2",
      "Wandle mmol in mol um",
      "Eine Probe enthält 2,7 mmol NaCl. Gib n in mol an.",
      "Welches Präfix steht vor mol?",
      "milli bedeutet ein Tausendstel.",
      "2,7 mmol · 10⁻³ mol/mmol = 0,0027 mol.",
      "2,7 · 10⁻³ mol",
      null,
      null,
      "Du passt die Stoffmenge an eine molare Masse in g/mol an.",
      [
        "mol",
        0.0027
      ]
    ],
    [
      "I",
      "2",
      "Schreibe µmol in mol",
      "Eine Probe enthält 48 µmol Glucose. Gib n in mol an.",
      "Bis zum Millimol fehlt ein Faktor 1000.",
      "Von mmol zu mol folgt ein weiterer Tausenderschritt.",
      "48 µmol · 10⁻⁶ mol/µmol = 0,000048 mol.",
      "0,048 mmol = 4,8 · 10⁻⁵ mol",
      null,
      null,
      "Du unterscheidest mikro von milli.",
      [
        "mol",
        4.8e-05
      ]
    ],
    [
      "I",
      "2",
      "Normiere 0,00045 als Zehnerpotenz",
      "Schreibe 0,00045 in normierter wissenschaftlicher Schreibweise und begründe das Vorzeichen des Exponenten.",
      "Die erste Zahl muss mindestens 1 und kleiner als 10 sein.",
      "Zähle die Stellen bis hinter die 4.",
      "Das Komma wandert vier Stellen nach rechts. Der Faktor 10⁻⁴ gleicht dies aus, also 4,5 · 10⁻⁴.",
      "4.5e-4 mit Erklärung des negativen Exponenten",
      null,
      null,
      "Du kannst die Größenordnung ohne führende Nullen ablesen.",
      null
    ],
    [
      "II",
      "4",
      "Vergleiche cm³ und L",
      "Eine Küvette fasst 12 cm³. Reichen 0,010 L zum vollständigen Füllen? Begründe und gib das Fehlvolumen in mL an.",
      "1 cm³ entspricht 1 mL.",
      "Rechne beide Angaben in mL um.",
      "12 cm³ = 12 mL und 0,010 L = 10 mL. Es fehlen 12 − 10 = 2 mL.",
      "0,012 L − 0,010 L = 0,002 L",
      null,
      null,
      "Du vergleichst Raummaße mit Literskalen.",
      [
        "mL",
        2.0
      ]
    ],
    [
      "II",
      "4",
      "Rechne m³ in L um",
      "Ein Becken fasst 0,035 m³. Berechne das Volumen in L und erkläre, warum der Faktor 10 nicht reicht.",
      "Ein Meter entspricht zehn Dezimetern.",
      "Wie viele Würfel passen je Kante?",
      "1 m³ = (10 dm)³ = 1000 dm³. Damit sind 0,035 m³ = 35 L. Alle drei Kanten tragen einen Faktor 10 bei.",
      "35 000 cm³ = 35 000 mL",
      null,
      null,
      "Du überträgst eine Länge auf drei Raumrichtungen.",
      [
        "L",
        35.0
      ]
    ],
    [
      "II",
      "4",
      "Kürze mol/L mal mL",
      "Berechne n für 15 mL einer Lösung mit c = 0,20 mol/L. Zeige das Kürzen der Einheiten.",
      "Nutze n = cV.",
      "Schreibe mL als 10⁻³ L.",
      "0,20 mol/L · 15 · 10⁻³ L = 0,0030 mol. Liter kürzt sich heraus.",
      "0,20 mmol/mL · 15 mL = 3,0 mmol",
      null,
      null,
      "Du erkennst, welche Einheit nach der Multiplikation bleibt.",
      [
        "mol",
        0.003
      ]
    ],
    [
      "II",
      "4",
      "Stelle c nach n um",
      "Stelle c = n/V nach n um. Prüfe mit 0,40 mol/L und 75 mL.",
      "Welche Größe steht im Nenner?",
      "Multipliziere beide Seiten mit V.",
      "cV = (n/V)V = n. Damit n = 0,40 mol/L · 0,075 L = 0,030 mol.",
      "75 mL · 0,40 mmol/mL = 30 mmol",
      null,
      null,
      "Du löst eine Gleichung durch dieselbe Operation auf beiden Seiten.",
      [
        "mol",
        0.03
      ]
    ],
    [
      "II",
      "4",
      "Stelle c nach V um",
      "Stelle c = n/V nach V um. Welche Menge Lösung enthält bei 0,15 mol/L genau 0,060 mol? Was gilt bei c = n = 0?",
      "Entferne zuerst den Nenner.",
      "Nur bei c ≠ 0 darfst du durch c teilen.",
      "cV = n liefert V = n/c = 0,060 mol / (0,15 mol/L) = 0,40 L. Bei c = n = 0 erfüllt jedes positive Volumen die Gleichung.",
      "400 mL mit Probe cV = 60 mmol",
      null,
      null,
      "Du erkennst einen nicht eindeutig lösbaren Fall.",
      [
        "L",
        0.4
      ]
    ],
    [
      "II",
      "4",
      "Stelle ρ nach V um",
      "Leite V aus ρ = m/V her. Berechne V für 24 g bei 1,20 g/mL. Kannst du auch 24 mg eines unbekannten Stoffs in mL umrechnen?",
      "ρ gibt die Masse je Volumen an.",
      "Multipliziere mit V und teile durch die positive Dichte.",
      "ρV = m, also V = m/ρ = 24 g / (1,20 g/mL) = 20 mL. Ohne Dichte gibt es keine eindeutige Zuordnung zwischen Masse und Volumen.",
      "24 g · (1 mL/1,20 g) mit gleicher Begründung",
      null,
      null,
      "Du erkennst, wann eine Stoffeigenschaft fehlt.",
      [
        "mL",
        20.0
      ]
    ],
    [
      "II",
      "4",
      "Korrigiere einen Kehrwert bei M",
      "Jemand schreibt M = n/m. Korrigiere mithilfe der Einheit g/mol und berechne M bei 0,30 mol und 9,6 g.",
      "Was steht in g/mol oben?",
      "Bilde Masse pro Stoffmenge.",
      "n/m liefert mol/g. Richtig ist M = m/n = 9,6 g / 0,30 mol = 32 g/mol.",
      "Aus m = nM durch n teilen",
      null,
      null,
      "Du erkennst am Ergebnis, ob der Bruch richtig herum steht.",
      [
        "g/mol",
        32.0
      ]
    ],
    [
      "II",
      "8",
      "Prüfe den Faktor tausend",
      "a) Drücke 0,075 mmol in mol aus. b) Bestimme bei c = 0,0030 mol/L das Volumen in mL. c) Prüfe den Vorschlag 25 L.",
      "Setze milli als Potenz ein.",
      "Teile mol durch mol/L und multipliziere zur Probe zurück.",
      "a) 0,075 · 10⁻³ mol = 7,5 · 10⁻⁵ mol. b) V = n/c = 0,025 L = 25 mL. c) 25 L ergäben 0,075 mol, also die tausendfache Menge.",
      "0,075 mmol / (3,0 mmol/L) = 0,025 L",
      null,
      null,
      "Du deckst eine falsche Größenordnung durch Rückrechnen auf.",
      [
        "mL",
        25.0
      ]
    ]
  ],
  "links": [
    "06-06",
    "06-07",
    "06-09",
    "06-13",
    "06-08",
    "06-09",
    "06-13",
    "06-06",
    "06-07",
    "06-08",
    "06-06",
    "06-10",
    "06-10",
    "06-10",
    "06-09"
  ],
  "text": "<h2>Warum wird die Zahl größer?</h2><p>Die Masse m misst du in g, das Volumen V in L und die Stoffmenge n in mol. Die Dichte ρ = m/V bezieht sich auf dieselbe Probe. Die Konzentration c = n/V gibt die Stoffmenge des gelösten Stoffs je Lösungsvolumen an. Die molare Masse M = m/n gibt die Masse je Mol an. Ein 2 cm langer Streifen misst 20 mm. Er bleibt gleich lang. Der Faktor 10 mm/1 cm hat den Wert eins. Wähle den Bruch so, dass sich die alte Einheit kürzt. Für Flächen gilt der Faktor zweimal, für Volumina dreimal. 1 L + 20 mL = 1020 mL. Masse und Volumen kannst du ohne Dichte nicht ineinander umrechnen.</p><p>Erst die Größenordnung schätzen. Präfixe k, m und µ stehen für 10³, 10⁻³ und 10⁻⁶. Einheiten als Faktoren mitführen. Bei einer Quotientengleichung zuerst mit dem Nenner multiplizieren, dann durch den Faktor der gesuchten Größe teilen. Nur gleiche Dimensionen addieren. Volumen und Länge unterscheiden.</p><h3>Geführtes Beispiel</h3><p>Vergleiche 250 mL mit der Angabe in Litern. Welche Zahl ist größer, die Maßzahl in L oder in mL? Wie isolierst du V in c = n/V?</p><details><summary>Rechenweg vergleichen</summary><p>250 mL · (1 L/1000 mL) = 0,250 L. Umgekehrt sind 0,250 L · 1000 mL/L = 250 mL. Aus c = n/V folgt cV = n und für c > 0 gilt V = n/c. Für n = 0,020 mol und c = 0,10 mol/L ergeben sich 0,20 L. Zurück ergibt 0,10 mol/L · 0,20 L = 0,020 mol.</p><div class=\"wege\"><h3>Hin und zurück</h3><p><b>Präfix und Potenz</b><br>350 µmol · 10⁻⁶ mol/µmol = 3,50 · 10⁻⁴ mol = 0,350 mmol<br>↩ 0,350 mmol · 10³ µmol/mmol = 350 µmol. Bei kleinerer Einheit wächst die Maßzahl.</p><p><b>Quotient umstellen</b><br>M = m/n, mit n multiplizieren. m = 0,250 mol · 40,0 g/mol = 10,0 g<br>↩ Durch M teilen. n = 10,0 g / (40,0 g/mol) = 0,250 mol. Auch M = 10,0 g / 0,250 mol = 40,0 g/mol.</p><p><b>Raummaß</b><br>0,00250 m³ · (10 dm/m)³ = 2,50 dm³ = 2,50 L<br>↩ 2,50 L · 10⁻³ m³/L = 0,00250 m³. Der Längenfaktor wird dreimal verwendet.</p><p><b>Konzentrationseinheit</b><br>45 mg/L = 45 · 10⁻³ g/L = 0,045 g/L<br>↩ 0,045 g/L · 1000 mg/g = 45 mg/L. Der Nenner bleibt ein Liter.</p></div></details><p>Rechendaten sind gerundete Schulwerte. Prüfe die Einheit, bevor du rundest.</p>"
};
lektion.modell=(box,{eingabe,menu,wert,lesen,positiv,fmt})=>{
 const u={kg:[0,1000],g:[0,1],mg:[0,.001],µg:[0,1e-6],m:[1,1],dm:[1,.1],cm:[1,.01],mm:[1,.001],'m³':[2,1000],'dm³':[2,1],L:[2,1],mL:[2,.001],'cm³':[2,.001],µL:[2,1e-6],mol:[3,1],mmol:[3,.001],µmol:[3,1e-6]};
 box.innerHTML=`<h2>Einheitenleiter</h2><p>m → dm → cm → mm · je × 10<br>m³ → dm³ (= L) → cm³ (= mL) · je × 1000<br>mol → mmol → µmol · je × 1000</p>
 <div class="bar">${eingabe('x','Wert','1')}${menu('von','Von',Object.keys(u))}${menu('zu','Nach',Object.keys(u))}${menu('tipp','Die Maßzahl wird …',['Bitte wählen','größer','kleiner','gleich bleiben'])}<button>Vergleichen</button></div><output>Wird die Zahl größer, kleiner oder bleibt sie gleich?</output>`;
 const out=box.querySelector('output');
 box.querySelector('#von').value='m³';box.querySelector('#zu').value='L';
 box.oninput=e=>{out.textContent='Prüfe deine Vorhersage.';if(e.target.id!=='tipp')box.querySelector('#tipp').selectedIndex=0};
 box.querySelector('button').onclick=()=>{
 const a=wert('von'),b=wert('zu'),[d,f]=u[a],[z,g]=u[b],x=lesen('x'),h=f/g,t=box.querySelector('#tipp').selectedIndex;
 out.textContent=d!==z?(d+z===2&&d*z===0?'Ohne Dichte lässt sich Masse nicht in Volumen oder umgekehrt umrechnen.':'Unterschiedliche Größenarten. Prüfe Länge, Volumen, Masse und Stoffmenge.'):!positiv(x,x*h)?'Nutze einen positiven, darstellbaren Messwert.':!t?'Sage zuerst die Richtung voraus.':(t===(f>g?1:f<g?2:3)?'Richtig vorhergesagt. ':'Prüfe die Richtung. ')+fmt(x)+' '+a+' · ('+fmt(h)+' '+b+' / 1 '+a+') = '+fmt(x*h)+' '+b+'. Welche Einheit kürzt sich heraus?'
 }
};
