const lektion = {
  "id": "B10",
  "title": "Gase unter verschiedenen Bedingungen",
  "goal": "Ich entscheide, ob ich mit einem gegebenen molaren Volumen rechnen darf oder Druck und Temperatur berücksichtigen muss.",
  "tasks": [
    [
      "I",
      "2",
      "Ordne Kelvin und Celsius zu",
      "Ordne 25,00 °C und 0,00 °C den Werten 0 K, 273,15 K und 298,15 K zu. Rechne den höheren Kelvinwert zurück. Kontrolliere ihn in K.",
      "Wo liegt der Nullpunkt der Celsiusskala auf der Kelvinskala?",
      "Addiere zur Celsiuszahl 273,15. Für den Rückweg subtrahierst du dieselbe Zahl.",
      "25,00 °C entsprechen (25,00 + 273,15) K = 298,15 K. 0,00 °C entsprechen 273,15 K. Zurück ergibt 298,15 − 273,15 = 25,00 als Celsiuszahl. 0 K ist der absolute Nullpunkt und liegt außerhalb unseres Gasmodells.",
      "Von 273,15 K aus um 25,00 K weiterzählen",
      null,
      null,
      "Du erkennst, welche Temperatur du in die Gasgleichung einsetzen kannst.",
      [
        "K",
        298.15
      ]
    ],
    [
      "I",
      "2",
      "Rechne hPa in kPa um",
      "Ein Barometer zeigt 1013 hPa. Gib den Umgebungsdruck in kPa an. Ein zweites Gerät zeigt 20,0 kPa Überdruck gegenüber der Umgebung. Bestimme auch den Absolutdruck. Kontrollwert ist der Umgebungsdruck.",
      "Hekto steht für 100, Kilo für 1000.",
      "Teile die hPa-Zahl durch zehn. Der Überdruck kommt zum Umgebungsdruck hinzu.",
      "1013 hPa = 101300 Pa = 101,3 kPa. Der absolute Druck im Behälter beträgt 101,3 kPa + 20,0 kPa = 121,3 kPa. Nur dieser Wert gehört in die Gasgleichung für den Behälter.",
      "Über 1 bar = 100 kPa = 1000 hPa umrechnen",
      null,
      null,
      "Du unterscheidest die Druckeinheit vom Bezugspunkt eines Messgeräts.",
      [
        "kPa",
        101.3
      ]
    ],
    [
      "I",
      "2",
      "Ordne Pa und m³ zu",
      "Eine Gasprobe steht unter 120 kPa und nimmt 2,50 L ein. Gib das Volumen in m³ an und zeige mit beiden Einheitenpaaren, dass pV denselben Wert in Joule hat.",
      "Ein Liter entspricht einem Kubikdezimeter.",
      "Setze 120000 Pa und das Volumen in m³ ein.",
      "2,50 L = 2,50 · 10⁻³ m³. 120000 Pa · 0,00250 m³ = 300 J. Ebenso 120 kPa · 2,50 L = 300 J. Pa steht für N/m², daher bleibt N·m.",
      "Aus 1 m³ = 1000 L direkt den Kehrwert des Druckfaktors ableiten",
      null,
      null,
      "Du vermeidest einen Faktor 1000 durch ein passendes Einheitenpaar.",
      [
        "m³",
        0.0025
      ]
    ],
    [
      "I",
      "2",
      "Lies die Bedingungen von Vₘ",
      "Auf Karte A steht 24,0 L/mol bei 20 °C und 1013 hPa, auf B 24,79 L/mol bei 25 °C und 100 kPa. Wähle für 298,15 K und 1000 hPa die passende Karte. Begründe, ob sie auch bei 200 kPa gilt.",
      "Schreibe Druck und Temperatur in den Einheiten der Karten.",
      "1000 hPa sind 100 kPa. Vergleiche zusätzlich die Temperatur.",
      "298,15 K entsprechen 25,00 °C und 1000 hPa entsprechen 100 kPa. B passt. Bei 200 kPa und unveränderter Temperatur halbiert sich Vₘ gemäß RT/p. Dann passt keine der beiden Karten.",
      "Die beiden Karten vollständig in K und hPa umschreiben und vergleichen",
      null,
      null,
      "Du prüfst beide Bedingungen, bevor du einen Wert übernimmst.",
      null
    ],
    [
      "I",
      "2",
      "Berechne V aus n",
      "Berechne das Volumen von 0,125 mol Stickstoff bei 20 °C und 1013 hPa. Nutze den vorgegebenen Näherungswert 24,0 L/mol.",
      "Welche Einheit muss sich herauskürzen?",
      "Multipliziere die Stoffmenge mit dem Volumen je Mol.",
      "V = nVₘ = 0,125 mol · 24,0 L/mol = 3,00 L. Die Portion braucht ein Achtel des Volumens eines Mols.",
      "24,0 L durch acht teilen",
      null,
      null,
      "Du rechnest eine Stoffportion in den Platzbedarf im Gasbehälter um.",
      [
        "L",
        3.0
      ]
    ],
    [
      "II",
      "5",
      "Bestimme n aus V",
      "Bei 20 °C und 1013 hPa werden 840 mL Gas gemessen. Bestimme n mit Vₘ = 24,0 L/mol und prüfe das Volumen rückwärts.",
      "Bringe die Volumina auf dieselbe Einheit.",
      "Teile das gemessene Volumen durch das Volumen je Mol.",
      "840 mL = 0,840 L. n = V/Vₘ = 0,840 L / (24,0 L/mol) = 0,0350 mol. Probe mit 0,0350 mol · 24,0 L/mol = 0,840 L.",
      "Mit 24,0 mL/mmol rechnen und 35,0 mmol erhalten",
      null,
      null,
      "Du erschließt aus einer Volumenmessung die Stoffmenge für eine Reaktionsbilanz.",
      [
        "mol",
        0.035
      ]
    ],
    [
      "II",
      "5",
      "Ermittle Vₘ aus Messwerten",
      "Ein Messprotokoll nennt 150 mmol Gas, 3,72 L, 25 °C und 100 kPa. Ermittle Vₘ aus der Messung. Prüfe, ob 24,79 L/mol mit der Rundung auf 0,01 L vereinbar sind.",
      "Gesucht sind Liter je Mol.",
      "Rechne erst mit n in mol. Berechne dann aus dem Vergleichswert das erwartete Volumen.",
      "150 mmol = 0,150 mol. Vₘ = 3,72 L / 0,150 mol = 24,8 L/mol. Erwartet sind 24,79 L/mol · 0,150 mol = 3,7185 L. Auf Hundertstelliter gerundet sind das 3,72 L. Die Werte sind vereinbar.",
      "Prüfen, ob 24,79 L/mol auf drei gültige Stellen denselben Messquotienten ergeben",
      null,
      null,
      "Du vergleichst einen Messwert mit einer Modellvorhersage in gleicher Genauigkeit.",
      [
        "L/mol",
        24.8
      ]
    ],
    [
      "II",
      "5",
      "Berechne V aus p, n und T",
      "Bestimme das Volumen von 0,200 mol Gas bei 300 K und 100 kPa. Rechne mit der Gasgleichung und kontrolliere das Ergebnis mit Pa und m³. <br><small>Material · pV = nRT mit R ≈ 8,314462618 J/(mol·K). 1 J = 1 kPa·L = 1 Pa·m³.</small>",
      "Stelle pV = nRT nach V um.",
      "Teile nRT in Joule durch 100 kPa und anschließend zum Vergleich durch 100000 Pa.",
      "V = nRT/p = 0,200 mol · 8,314462618 J/(mol·K) · 300 K / (100 kPa) = 4,9886775708 L ≈ 4,99 L. In SI ergibt sich 498,86775708 J / 100000 Pa = 0,0049886775708 m³. Beide Wege stimmen überein.",
      "Erst Vₘ = RT/p bestimmen und ungerundet mit 0,200 mol multiplizieren",
      null,
      null,
      "Du berechnest ein Volumen, wenn kein passender Tabellenwert vorliegt.",
      [
        "L",
        4.9886775708
      ]
    ],
    [
      "II",
      "5",
      "Bestimme n aus p, V und T",
      "Im Behälter sind 3,00 L Gas bei 120 kPa und 300 K. Bestimme n. Erkläre, weshalb die Division durch 24,0 L/mol für 20 °C und 1013 hPa hier ungeeignet ist. <br><small>Material · pV = nRT mit R ≈ 8,314462618 J/(mol·K). 1 J = 1 kPa·L = 1 Pa·m³.</small>",
      "Vergleiche den Messdruck mit 101,3 kPa.",
      "n = pV/(RT). Der Zähler hat die Einheit J, der Nenner J/mol.",
      "n = (120 kPa · 3,00 L)/(8,314462618 J/(mol·K) · 300 K) ≈ 0,144 mol. Weder der Druck noch die Temperatur stimmen mit der Vorgabe für 24,0 L/mol überein.",
      "Das passende Vₘ = RT/p ≈ 20,79 L/mol ermitteln und V durch den ungerundeten Wert teilen",
      null,
      null,
      "Du rechnest vom gemessenen Zustand zum Stoffbestand zurück.",
      [
        "mol",
        0.14432682605393127
      ]
    ],
    [
      "II",
      "5",
      "Stelle nach p um",
      "In einer starren Flasche mit 4,00 L befinden sich 0,150 mol Gas bei 320 K. Stelle die Gasgleichung nach p um und berechne den Absolutdruck. Erläutere, weshalb V = 0 L kein zulässiger Einsatzwert ist. <br><small>Material · pV = nRT mit R ≈ 8,314462618 J/(mol·K). 1 J = 1 kPa·L = 1 Pa·m³.</small>",
      "Isoliere p, indem du beide Seiten durch dieselbe Größe teilst.",
      "J/L ist gleich kPa. Prüfe die Division für eine Flasche ohne Innenraum.",
      "p = nRT/V = 0,150 mol · 8,314462618 J/(mol·K) · 320 K / 4,00 L ≈ 99,8 kPa. Bei V = 0 wäre die Division undefiniert. Eine positive Gasportion hat im Modell bei endlichem Druck und positiver Temperatur ein positives Volumen.",
      "Mit 0,00400 m³ rechnen und rund 9,98 · 10⁴ Pa erhalten",
      null,
      null,
      "Du erkennst am Nenner, wann eine Druckrechnung unmöglich ist.",
      [
        "kPa",
        99.773551416
      ]
    ],
    [
      "II",
      "5",
      "Ermittle T",
      "Ein Thermometer zeigt 87,7 °C. Zur Kontrolle liefern 0,200 mol Gas in 5,00 L einen Druck von 120 kPa. Bestimme T aus den Gasdaten. Beurteile die Anzeige bei einer zulässigen Abweichung von 0,5 K. <br><small>Material · pV = nRT mit R ≈ 8,314462618 J/(mol·K). 1 J = 1 kPa·L = 1 Pa·m³.</small>",
      "Die Gasgleichung liefert Kelvin. Vergleiche beide Messungen auf derselben Skala.",
      "Teile pV durch nR. Wandle die Anzeige in Kelvin um.",
      "T = pV/(nR) = 600 J / (0,200 mol · 8,314462618 J/(mol·K)) ≈ 360,817 K ≈ 361 K. Die Anzeige entspricht 360,85 K. Die Differenz von rund 0,033 K liegt unter 0,5 K. Die Anzeige passt nach diesem Kriterium.",
      "Die errechnete Temperatur als etwa 87,67 °C mit der Anzeige vergleichen",
      null,
      null,
      "Du nutzt den Gaszustand als unabhängige Temperaturkontrolle.",
      [
        "K",
        360.81706513482817
      ]
    ],
    [
      "II",
      "5",
      "Vergleiche Gasvolumina bei gleicher Temperatur und gleichem Druck",
      "Für 2 H₂(g) + O₂(g) → 2 H₂O(l) stehen 0,600 L H₂ bereit. Bestimme das benötigte O₂-Volumen bei gleichem Druck und gleicher Temperatur. Prüfe rückwärts. Kannst du so auch das Flüssigkeitsvolumen vorhersagen?",
      "Welcher Faktor ist für beide Gase gleich?",
      "Setze V = nVₘ für beide Edukte in den Quotienten ein.",
      "Bei gleichem p und T kürzt sich Vₘ heraus. V(O₂) = 0,600 L · 1/2 = 0,300 L. Rückwärts ergeben 0,300 L · 2 = 0,600 L H₂. Flüssiges Wasser hat ein anderes molares Volumen. Sein Volumen folgt nicht aus diesem Gasvergleich.",
      "Beide Gasmengen über dasselbe RT/p umrechnen und den Faktor 1/2 anwenden",
      null,
      null,
      "Du erkennst, wann die Koeffizienten zugleich Gasvolumenverhältnisse liefern.",
      [
        "L",
        0.3
      ]
    ],
    [
      "II",
      "5",
      "Bilanziere O₂-Bedarf mit Vₘ",
      "4,86 g Mg reagieren vollständig nach 2 Mg + O₂ → 2 MgO. M(Mg) = 24,3 g/mol. Berechne den Sauerstoffbedarf in Litern bei 20 °C und 1013 hPa mit Vₘ = 24,0 L/mol. Begründe den Faktor.",
      "Ein Volumenvergleich mit dem festen Magnesium scheidet aus.",
      "Bestimme zuerst n(Mg). Für zwei Mol Mg ist ein Mol O₂ nötig.",
      "n(Mg) = 4,86 g / (24,3 g/mol) = 0,200 mol. Aus den Koeffizienten folgt n(O₂) = 0,200 mol · 1/2 = 0,100 mol. V(O₂) = 0,100 mol · 24,0 L/mol = 2,40 L.",
      "Den Bedarf je 48,6 g Mg mit 24,0 L O₂ ansetzen und auf ein Zehntel skalieren",
      null,
      null,
      "Du verbindest eine Feststoffmasse mit dem benötigten Gasvolumen.",
      [
        "L",
        2.4
      ]
    ],
    [
      "III",
      "8",
      "Entwirf einen Gegenversuch zur Behauptung Vₘ sei immer 22,4 L/mol",
      "„Ein Mol Gas nimmt immer 22,4 L ein.“ Entwirf im Kolbenmodell einen Gegenversuch mit zwei Zuständen. Gib an, was du konstant hältst, was du veränderst und welche Beobachtung die Aussage widerlegt.",
      "Auch ein Bruchteil eines Mols reicht aus. Vergleiche V/n.",
      "Halte n und T fest und verdopple den absoluten Druck.",
      "Halte im geschlossenen Kolben die Gasmenge und 300 K fest. Erhöhe p von 100 auf 200 kPa. Das Volumen sinkt von 2,40 auf 1,20 L. Bei gleichem n halbiert sich damit auch Vₘ. Beide Werte können unmöglich 22,4 L/mol sein. Dieser Näherungswert passt etwa zu 0 °C und 1013 hPa.",
      "Bei konstantem Druck von 300 auf 360 K erwärmen. V und Vₘ steigen um 20 %, was die Behauptung ebenfalls widerlegt",
      null,
      null,
      "Du zeigst mit einer kontrollierten Änderung, warum ein einzelner Tabellenwert keine allgemeine Regel ist.",
      null
    ],
    [
      "II",
      "8",
      "Prüfe den erwärmten Kolben",
      "Eine verschlossene Gasportion nimmt bei 300 K und 100 kPa ein Volumen von 2,40 L ein. a) Berechne V bei 360 K und 150 kPa. b) Prüfe rückwärts und vergleiche pV/T. c) Beurteile die Aussage „Durch das Erwärmen wird das Volumen hier größer.“",
      "Vergleiche die Temperatur- und Druckfaktoren getrennt.",
      "Bei festem n gilt V₂ = V₁ · T₂/T₁ · p₁/p₂.",
      "a) V₂ = 2,40 L · 360/300 · 100/150 = 1,92 L. b) Zurück ergeben 1,92 L · 300/360 · 150/100 = 2,40 L. Sowohl 100 · 2,40 / 300 als auch 150 · 1,92 / 360 ergeben 0,800 kPa·L/K. c) Bei gleichem Druck würde das Volumen um 20 % wachsen. Der Druckfaktor 2/3 überwiegt. Insgesamt bleibt das 0,800-Fache, das Volumen sinkt also um 20 %.",
      "Mit n = p₁V₁/(RT₁) die Stoffmenge bestimmen und ungerundet in V₂ = nRT₂/p₂ einsetzen",
      null,
      null,
      "Du entscheidest, welcher von zwei gegenläufigen Einflüssen überwiegt.",
      [
        "L",
        1.92
      ]
    ]
  ],
  "links": [
    "05-07",
    "05-15",
    "05-09",
    "09-03",
    "09-04",
    "09-05",
    "06-10",
    "05-09",
    "05-11",
    "05-13",
    "05-12",
    "08-01",
    "09-06",
    "06-15",
    "05-14"
  ],
  "text": "<h2>Wie viel Platz braucht ein Mol Gas?</h2>\n<p>Eine verschlossene Gasspritze hat einen beweglichen Kolben. Drückst du ihn hinein, bleibt die Zahl der Teilchen gleich. Das Volumen sinkt. Bevor du Liter in Mol umrechnest, brauchst du daher den Druck <i>p</i> und die Temperatur <i>T</i>.</p>\n<h3>Passt der Tabellenwert?</h3>\n<p>Das molare Volumen Vₘ = V/n gibt an, welches Volumen auf ein Mol entfällt. Vergleiche beide Zustandsangaben mit der Tabelle. Stimmen sie überein, gilt <strong>V = n · Vₘ</strong> oder umgekehrt <strong>n = V/Vₘ</strong>.</p>\n<div class=\"wege\"><p><b>Geführtes Beispiel · Eine Gasportion und zwei Tabellenwerte</b><br>Eine Portion von 0,250 mol liegt bei 20 °C und 1013 hPa vor. Welcher Wert passt?</p>\n<ol class=\"steps\"><li>Für diesen Zustand ist Vₘ ≈ 24,0 L/mol vorgegeben. Der Wert für 25 °C bei 100 kPa gehört zu einer anderen Messung.</li>\n<li>V = 0,250 mol · 24,0 L/mol = <b>6,00 L</b>. Die Einheit mol kürzt sich heraus.</li>\n<li>Rückweg mit demselben Tabellenwert &nbsp; n = 6,00 L / (24,0 L/mol) = 0,250 mol.</li></ol></div>\n<h3>Was tun bei anderen Bedingungen?</h3>\n<p>Nutze für trockene, näherungsweise ideale Gase die gegebene Gleichung <strong>pV = nRT</strong>. Setze den absoluten Druck ein. Zeigt ein Gerät nur den Überdruck an, addiere den Umgebungsdruck. Rechne in Kelvin, etwa 25,00 °C → 298,15 K. Druck, Volumen, Stoffmenge und absolute Temperatur sind hier positiv.</p>\n<p>1 Pa · 1 m³ = 1 J. Bei kPa und L heben sich die Faktoren 1000 und 0,001 auf. Du kannst R ≈ 8,314462618 J/(mol·K) deshalb auch in kPa·L/(mol·K) einsetzen.</p>\n<div class=\"pairs\"><span>V = nRT/p</span><span>n = pV/(RT)</span><span>p = nRT/V</span><span>T = pV/(nR)</span></div>\n<p>Für ein Mol erhältst du Vₘ = RT/p. Bei 298,15 K und 100 kPa sind das rund <b>24,79 L/mol</b>. Bei 293,15 K und 101,3 kPa liefert die Gleichung rund 24,06 L/mol. Die Angabe 24,0 L/mol ist ein vereinfachter Schulwert. Verwende den im Auftrag angegebenen Wert.</p>\n<h3>Was bleibt beim Zusammendrücken gleich?</h3>\n<p>Ohne Reaktion oder Stoffaustausch bleibt n fest. Daher ist pV/T = nR konstant. Größere T erhöht bei gleichem p das Volumen, größerer Druck verkleinert es bei gleicher T. Ändert sich beides, multipliziere die Faktoren T₂/T₁ und p₁/p₂.</p>\n<p>Bei einer Reaktion geben Koeffizienten Stoffmengenverhältnisse an. Nur für Gase bei gleichem p und T ist auch Vₘ gleich und kürzt sich im Volumenverhältnis heraus. Für flüssiges Wasser gilt das nicht.</p>\n",
  "material": "Material für B10 · Trockene Gase im idealen Modell, alle Drücke absolut. pV = nRT mit R ≈ 8,314462618 J/(mol·K). 1 J = 1 Pa·m³ = 1 kPa·L. T/K = ϑ/°C + 273,15. Runde erst am Schluss auf mindestens drei gültige Ziffern."
};
lektion.modell=(box,{eingabe,lesen,positiv,fmt})=>{
 box.innerHTML=`<h2>Wohin bewegt sich der Kolben?</h2>
 <p>Die Gasmenge bleibt gleich. Verdopple zuerst nur den Druck. Erhöhe danach die Temperatur. Vergleiche den Kolben mit der gestrichelten Startmarke.</p>
 <p>Start · 100 kPa, 300 K, 2,40 L. Im Diagramm siehst du alle Drücke bei der jeweils gewählten Temperatur.</p>
 <div class="bar">${eingabe('druck','Absolutdruck in kPa (50–250)','100')}${eingabe('temp','Temperatur in K (200–450)','300')}<button id="reset">Zum Startwert</button></div>
 <output id="zustand"></output><div class="gasbild"></div>
 <details><summary>Rückprobe · Druck aus dem Volumen</summary>
 <p>Übertrage das abgelesene Volumen. Welcher Druck ergibt sich bei der oben gewählten Temperatur?</p>
 ${eingabe('vol','Volumen in L','')}<output id="probe"></output></details>`;
 const q=k=>box.querySelector(k);
 function draw(){
  const p=lesen('druck'),t=lesen('temp'),v=lesen('vol'),bild=q('.gasbild'),probe=q('#probe');
  bild.innerHTML='';probe.textContent='';
  if(!positiv(p,t)||p<50||p>250||t<200||t>450){
   q('#zustand').textContent='Wähle einen positiven Absolutdruck von 50 bis 250 kPa und eine Temperatur von 200 bis 450 K. Gib nur Zahlen ein.';return
  }
  const vol=.8*t/p,ratio=vol/2.4,x=p=>47+(p-50)*1.25,y=v=>174-18*v;
  q('#zustand').textContent=`V = ${fmt(vol)} L · V/V₁ = ${fmt(ratio)} · ${fmt(100*ratio)} % des Startvolumens. pV/T bleibt bei 0,800 kPa·L/K.`;
  if(q('#vol').value.trim())probe.textContent=positiv(v)&&positiv(.8*t/v)?`p = (0,800 kPa·L/K) · ${fmt(t)} K / ${fmt(v)} L ≈ ${fmt(.8*t/v)} kPa.`:'Gib ein positives, auswertbares Volumen in Litern ein. Durch null kannst du nicht teilen.';
  const sx=24+37*vol,mark=24+37*2.4;
  bild.innerHTML=`<svg viewBox="0 0 320 159" role="img" aria-label="Kolben bei ${fmt(vol)} Litern, Start 2,40 Liter">
  <text x="24" y="21">Gasportion · n konstant</text>
  <rect x="24" y="40" width="${sx-24}" height="60" class="gas" fill="currentColor" opacity=".22"/>
  <path d="M320 40H24V100H320" fill="none" stroke="currentColor" stroke-width="2"/>
  <path d="M${sx} 70H318 M${sx} 41V99" stroke="currentColor" stroke-width="7" class="gas"/>
  <path d="M${mark} 30V109" stroke="currentColor" stroke-width="2" stroke-dasharray="4 3"/>
  ${[0,2,4,6].map(k=>`<text x="${24+37*k}" y="124" text-anchor="middle">${k}</text>`).join('')}
  <text x="160" y="150" text-anchor="middle">Volumen V in L</text></svg>
  <svg viewBox="0 0 320 225" role="img" aria-label="Volumen gegen Absolutdruck bei ${fmt(t)} Kelvin. Bei doppeltem Druck halbiert sich das Volumen.">
  <text x="14" y="17">V in L</text><text x="294" y="17" text-anchor="end">T = ${fmt(t)} K</text>
  ${[0,2,4,6,8].map(k=>`<path d="M47 ${y(k)}H297" stroke="currentColor" opacity=".2"/><text x="34" y="${y(k)+5}" text-anchor="end">${k}</text>`).join('')}
  <path d="M47 28V174H297" fill="none" stroke="currentColor"/>
  ${[50,100,150,200,250].map(k=>`<text x="${x(k)}" y="193" text-anchor="middle">${k}</text>`).join('')}
  <text x="170" y="218" text-anchor="middle">Absolutdruck p in kPa</text>
  <path d="M${Array.from({length:201},(_,i)=>x(50+i)+' '+y(.8*t/(50+i))).join(' L')}" stroke="currentColor" class="gas" stroke-width="3" fill="none"/>
  <path d="M47 ${y(vol)}H${x(p)}V174" stroke="currentColor" stroke-dasharray="4 3" fill="none"/>
  <circle cx="${x(p)}" cy="${y(vol)}" r="5" fill="currentColor"/></svg>`;
 }
 box.oninput=draw;
 q('#reset').onclick=()=>{q('#druck').value='100';q('#temp').value='300';q('#vol').value='';draw()};
 draw()
};
