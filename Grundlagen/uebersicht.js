(async () => {
  'use strict';
  const kapitel = new Map([
    ["B01", ["Atombau und Ionen", "Ich lese aus dem PSE ab, wie viele Elektronen ein Atom abgeben oder aufnehmen kann. Damit kann ich einfache Ionenladungen begründen."]],
    ["B02", ["Ionen und Salzformeln", "Ich bilde aus zwei Ionen eine neutrale Verhältnisformel und kann sie wieder benennen. Das hilft mir beim Lesen von Salzlösungen."]],
    ["B03", ["Formeln lesen und schreiben", "Ich erkenne, welche Zahl sich auf welches Teilchen bezieht. So kann ich Atome vor und nach einer Reaktion vergleichen."]],
    ["B04", ["Vom Wort zur Bilanz", "Ich kann eine Reaktionsgleichung selbst aufstellen und prüfen. Erst dann verwende ich ihre Zahlen zum Rechnen."]],
    ["B05", ["Einheiten und Umstellungen", "Ich wandle Messwerte um und stelle Formeln um, damit ich Fehler um den Faktor tausend erkenne."]],
    ["B06", ["Stoffmenge, Teilchenzahl und Masse", "Ich wechsle zwischen Waage, Mol und Teilchenzahl und benenne dabei die gezählten Teilchen."]],
    ["B07", ["Lösungen und Konzentrationen", "Ich erkenne am Nenner, was eine Angabe bedeutet, und kann eine Lösung auf eine Zielkonzentration verdünnen."]],
    ["B08", ["Stoffmengenverhältnisse", "Ich setze den Koeffizienten des gesuchten Stoffs in den Zähler und kann die Richtung erklären. So vermeide ich falsche Faktoren."]],
    ["B09", ["Stöchiometrie und Überschuss", "Ich erkenne, welcher Stoff zuerst aufgebraucht ist, und berechne Produkt und Rest. Das brauche ich auch bei der Titration."]],
    ["B10", ["Gase unter verschiedenen Bedingungen", "Ich entscheide, ob ich mit einem gegebenen molaren Volumen rechnen darf oder Druck und Temperatur berücksichtigen muss."]],
    ["B11", ["Rechenwege selbst auswählen", "Ich unterscheide Verdünnen, Mischen und Reagieren und kann einen falschen Rechenweg begründet korrigieren."]],
    ["B12", ["Bindung und Stoffeigenschaft", "Ich unterscheide Ionen, Moleküle und Metallbausteine und erkläre, was in einem Stoff Ladung transportieren kann."]],
    ["B13", ["Lewis-Formeln und räumlicher Bau", "Ich leite aus der Elektronenbilanz eine räumliche Form ab. Damit kann ich später die Polarität prüfen."]],
    ["B14", ["Dipole und Wechselwirkungen", "Ich prüfe zuerst die Bindungen und dann das ganze Molekül. So erkenne ich, welche Teilchen miteinander Wasserstoffbrücken bilden können."]],
    ["B15", ["Eigenschaften vorhersagen", "Ich erkläre Messwerte mit Struktur und Teilchenbewegung und erkenne Grenzen einer Vorhersage."]],
    ["B16", ["Energie und Katalyse", "Ich unterscheide den Energieunterschied der Zustände von der Barriere auf dem Weg dorthin."]],
    ["B17", ["Elektronenübertragung", "Ich gleiche Elektronenabgabe und Aufnahme aus und begründe die Rollen der Reaktionspartner."]],
    ["B18", ["Protonenübertragung", "Ich zeige, wer ein Proton aufnimmt, und erkläre eine Neutralisation auf Teilchenebene."]],
    ["B19", ["Kohlenwasserstoffe", "Ich finde die Hauptkette, unterscheide Isomere und bilanziere eine vollständige Verbrennung."]],
    ["B20", ["Funktionelle Gruppen", "Ich erkenne an den Nachbaratomen einer Gruppe, zu welcher Stoffklasse ein Molekül gehört. So kann ich Bausteine von Naturstoffen lesen."]],
    ["B21", ["Reaktionen an Strukturänderungen erkennen", "Ich vergleiche die Bindungen vor und nach einer Reaktion und begründe den Reaktionstyp."]]
  ]);
  const by = id => document.getElementById(id);
  const zugang = await grundlagen.routen();
  if (!zugang.regel.aktiv) {
    by('hinweis').textContent = 'Die Grundlagen sind noch nicht freigegeben.';
    by('zurueck').focus();
    return;
  }
  const gruppen = [
    ['Atome, Ionen und Formeln',1,4], ['Chemisches Rechnen',5,11],
    ['Struktur und Eigenschaften',12,15], ['Energie und Übertragungen',16,18],
    ['Organische Chemie',19,21]
  ];
  const wege = [
    ['alle','Alle Kapitel',[], 'Wähle eine Frage, um passende Kapitel zu sehen. Für Salzformeln kannst du direkt mit B02 beginnen.'],
    ['atome','Vom Atom zum Salz',[1,2], 'Ermittle die Ionenladung und gleiche dann die Ladungen in der Salzformel aus.'],
    ['bilanz','Gleichungen aufstellen',[2,3,4], 'Kläre zuerst die Salzformeln. Zähle dann die Atome und prüfe zum Schluss die gesamte Gleichung.'],
    ['umsatz','Mit Stoffmengen rechnen',[5,6,8,9], 'Von der Masse zur Stoffmenge, dann über das Verhältnis zum Verbrauch und zum Rest.'],
    ['ph','Lösungen mischen',[7,11], 'Was bleibt beim Verdünnen gleich? Kläre danach, welche Stoffmengen beim Mischen zusammenkommen.'],
    ['titration','Titrationen auswerten',[4,7,8,9], 'Fehlt die Gleichung? Beginne bei B04. Geht es um das Volumen, hilft B07. Für den Faktor ist B08 wichtig, für den Überschuss B09.'],
    ['bau','Stoffeigenschaften erklären',[12,13,14,15], 'Bestimme Bindungsart und räumlichen Bau. Erkläre dann mit den Wechselwirkungen, welche Stoffe sich mischen oder höher sieden.'],
    ['reaktion','Energie und Übertragung',[16,17,18], 'Lies zuerst das Energieprofil. Vergleiche danach, wie sich Ladung und H-Zahl bei Elektronen- und Protonenübertragung ändern.'],
    ['organik','Organische Reaktionen erkennen',[19,20,21], 'Vergleiche erst die Kohlenstoffgerüste und dann die funktionellen Gruppen vor und nach der Reaktion.']
  ];
  const code = n => 'B'+String(n).padStart(2,'0');
  const einzeln = zugang.regel.einzeln;
  const verfuegbar = [...kapitel.keys()].filter(zugang.offen);
  const anzeigen = id => einzeln ? zugang.offen(id) : zugang.sichtbar(id);
  const auswahl = wege.filter(([, ,folge]) => folge.every(n => anzeigen(code(n))));
  if (einzeln) auswahl[0] = ['alle','Alle Kapitel',[],'Hier findest du die bereits freigegebenen Kapitel.'];
  by('hinweis').hidden = true;
  by('plan').hidden = false;
  by('stand').textContent = einzeln
    ? (verfuegbar.length ? 'Angezeigt werden die freigegebenen Kapitel.' : 'Bisher ist nur die Übersicht freigegeben.')
    : verfuegbar.length===21 ? 'Alle 21 Kapitel sind geöffnet.' : (verfuegbar.length ? 'Kapitel in Planung sind noch nicht geöffnet.' : 'Die 21 Kapitel sind in Planung. Du kannst die Lernwege vergleichen. Übungen folgen später.');
  if (auswahl.length === 1) by('auswahl').hidden = true;
  const abschnitte = [];
  for (const [titel,start,ende] of gruppen) {
    const block = document.createElement('section');
    const h = document.createElement('h3');
    h.textContent = titel;
    block.append(h);
    for (let n=start; n<=ende; n++) {
      const id = code(n);
      if (!anzeigen(id)) continue;
      const [name,ziel] = kapitel.get(id);
      const offen = zugang.offen(id);
      const row = document.createElement(offen ? 'a' : 'div');
      row.className = 'chapter-row';
      row.id = id;
      if (offen) {
        row.href = zugang.seite(id);
        const keys = zugang.aufgaben(id);
        const fertig = keys.filter(key=>zugang.speicher(id,key).lesen('done')===true).length;
        row.title = fertig+' von '+keys.length+' bearbeitet';
      }
      row.innerHTML = '<span class="num"></span><span><strong></strong><small></small></span><b></b>';
      row.firstChild.textContent = id;
      row.querySelector('strong').textContent = name;
      row.querySelector('small').textContent = ziel;
      row.lastChild.textContent = offen ? row.title+' →' : 'In Planung';
      block.append(row);
    }
    if (block.children.length > 1) {
      by('liste').append(block);
      abschnitte.push(block);
    }
  }
  function waehlen(weg) {
    const [key,name,folge,text] = weg;
    for (const b of by('wege').children) b.setAttribute('aria-pressed',String(b.value===key));
    by('rat').textContent = (folge.length ? folge.map(code).join(' → ')+' · ' : '')+text;
    by('titel').textContent = folge.length ? name : 'Kapitelübersicht';
    for (const block of abschnitte) {
      for (const row of block.querySelectorAll('.chapter-row')) {
        row.hidden = !!folge.length && !folge.includes(Number(row.id.slice(1)));
      }
      block.hidden = !block.querySelector('.chapter-row:not([hidden])');
    }
  }
  for (const weg of auswahl) {
    const b = document.createElement('button');
    b.type = 'button';
    b.value = weg[0];
    b.textContent = weg[1];
    b.addEventListener('click',() => {
      waehlen(weg);
      grundlagen.sichern('lernweg',weg[0]);
    });
    by('wege').append(b);
  }
  const wahl = grundlagen.lesen('lernweg');
  const anker = location.hash.slice(1);
  waehlen(anzeigen(anker) ? auswahl[0] : auswahl.find(w => w[0]===wahl) || auswahl[0]);
  if (anzeigen(anker)) {
    by(anker).tabIndex = -1;
    by(anker).focus();
  }
  by('druck').addEventListener('click',() => window.print());
  // Selbstvergleich ohne Bewertung oder Speicherung der Antworten.
  const karten = [
    ['Salzformel','Welche Verhältnisformel bilden Mg²⁺ und Cl⁻?',
      'Wie viele negative Einzelladungen gleichen eine zweifach positive Ladung aus?',
      'MgCl₂. Ein Magnesium-Ion und zwei Chlorid-Ionen ergeben +2 + 2 · (−1) = 0.',
      ['Die 2 bei Mg als Index übernommen? Gleiche erst die Ladungen aus, dann übe mit einer Ionengruppe.']],
    ['Klammern','Wie viele O-Atome stecken in 2 Ca(NO₃)₂?',
      'Zähle zuerst in einer Nitratgruppe. Wie oft kommt sie in einer Formeleinheit vor?',
      '12 O-Atome. Zwei Einheiten mit je zwei Nitratgruppen zu je drei O-Atomen ergeben 2 · 2 · 3 = 12.',
      ['Bei 3 fehlt der Klammerfaktor. Bei 6 fehlt noch ein Faktor 2. Übe erst die Klammer, dann die Vorzahl.']],
    ['Vorzahlen','Gleiche Al + O₂ → Al₂O₃ mit den kleinsten positiven ganzen Vorzahlen aus.',
      'Suche die kleinste gemeinsame Anzahl an O-Atomen, die durch 2 und 3 teilbar ist.',
      '4 Al + 3 O₂ → 2 Al₂O₃. Auf beiden Seiten stehen vier Al- und sechs O-Atome.',
      ['Einen Index verändert? Lass die Stoffformeln fest und prüfe jede Atomsorte.',0,2],
      ['Stimmt die Bilanz, aber alle Vorzahlen sind teilbar? Kürze gemeinsam.',2]],
    ['Volumen','Gib 35 mL in Litern an.',
      'Wie viele Milliliter passen in einen Liter?',
      '35 mL = 35/1000 L = 0,035 L. In der größeren Einheit wird die Maßzahl kleiner.',
      ['Mit 1000 multipliziert? Prüfe die Richtung der Umrechnung.']],
    ['Masse und Mol','Welche Stoffmenge hat eine Probe von 2,0 g mit M = 40 g/mol?',
      'Ein Mol wiegt hier 40 g. Welcher Anteil davon liegt auf der Waage?',
      'n = m/M = 2,0 g / (40 g/mol) = 0,050 mol. Zur Probe ergeben 0,050 mol · 40 g/mol wieder 2,0 g.',
      ['Mit M multipliziert? Kürze die Gramm im Quotienten.']],
    ['Verdünnen','Eine Salzlösung mit 0,20 mol/L wird mit Wasser auf das vierfache Volumen aufgefüllt. Wie groß ist c danach?',
      'Geht beim Auffüllen Salz verloren? Überlege, welche Größe sich vervierfacht.',
      'c = 0,20 mol/L / 4 = 0,050 mol/L. Dieselbe Stoffmenge Salz verteilt sich auf das vierfache Endvolumen.',
      ['Auch die Stoffmenge geteilt? Übe Endvolumen, entnommene Portion und Verdünnungsreihe.']],
    ['Verhältnis','2 Al + 3 Cl₂ → 2 AlCl₃. Wie viel Cl₂ wird für den vollständigen Umsatz von 0,20 mol Al benötigt?',
      'Setze die Vorzahl des gesuchten Stoffs in den Zähler.',
      'n(Cl₂) = 0,20 mol · 3/2 = 0,30 mol. Für zwei Mol Al braucht man drei Mol Cl₂.',
      ['Mit 2/3 gerechnet? Vergleiche Hin- und Rückrichtung.']],
    ['Überschuss','1 mmol Mg trifft auf 1 mmol H₃O⁺. Pro mol Mg werden 2 mol H₃O⁺ benötigt. Welches Edukt bleibt nach vollständigem Umsatz des begrenzenden Stoffs in welcher Menge übrig?',
      'Berechne zuerst, wie viel Mg mit der vorhandenen Säure reagieren kann.',
      '1 mmol H₃O⁺ verbraucht 0,5 mmol Mg. Es bleiben 1 mmol − 0,5 mmol = 0,5 mmol Mg und kein Überschuss an H₃O⁺.',
      ['Beide Mengen direkt subtrahiert? Bestimme zuerst den Bedarf und ziehe dann den Verbrauch vom jeweiligen Vorrat ab.']],
    ['Gasvolumen','12 L Gas liegen bei 20 °C und 1013 hPa vor. Verwende den vorgegebenen Schulwert Vₘ = 24 L/mol. Wie groß ist n und wann gilt dieser Ansatz?',
      'Vergleiche das gemessene Volumen mit dem Volumen eines Mols im selben Zustand.',
      'n = V/Vₘ = 12 L / (24 L/mol) = 0,50 mol. Der verwendete Wert für Vₘ muss zum Druck und zur Temperatur der Probe passen.',
      ['Mit Vₘ multipliziert? Prüfe die Einheit des Ergebnisses.',0,1],
      ['Den Zustand übersehen? Vergleiche zuerst Druck und Temperatur.',1]],
    ["Natrium-Ion", "²³Na⁺ hat Z = 11. Wie viele Elektronen besitzt es?", "Welches Vorzeichen hat die Ladung eines Elektrons?", "10 Elektronen. Von den elf Elektronen des neutralen Atoms wurde eines abgegeben. 11 − 10 = +1.", ["Bei 12 hast du ein Elektron hinzugefügt. Prüfe das Vorzeichen am Sauerstoff-Ion."]],
    ["Salzschmelze", "Warum leitet NaCl erst in der Schmelze gut?", "Was hindert die Ionen im Kristall am Wandern?", "Die Ionen verlassen ihre Gitterplätze und können in der Schmelze Ladung transportieren.", ["An freie Elektronen gedacht? Prüfe, welche Teilchen in der Probe Ladung transportieren können."]],
    ["CO₂", "Ist CO₂ trotz polarer Bindungen ein Dipol? Begründe mit der Form.", "Zeichne zwei Pfeile vom C zu den O-Atomen.", "Nein. Das Molekül ist linear und symmetrisch. Die beiden gleich großen Bindungsdipole wirken in entgegengesetzte Richtungen und heben sich auf.", ["Gewinkelt gezeichnet? Prüfe die Form.", "B13-10"], ["Linear gezeichnet, aber einen Gesamtdipol vermutet? Prüfe die Pfeilsumme.", "B14-06"]],
    ["Katalyse", "Verändert ein Katalysator die Energiedifferenz zwischen Edukten und Produkten? Erkläre.", "Vergleiche die beiden Endpunkte.", "Nein. Nur der Weg ändert sich. Die Barriere sinkt, die Differenz aus End- und Startenergie bleibt gleich.", ["Barriere und Energiedifferenz verwechselt? Miss beide vom Start aus."]],
    ["Was wechselt den Partner?", "Was wird bei Zn → Zn²⁺ + 2 e⁻ und bei NH₃ + H₃O⁺ → NH₄⁺ + H₂O übertragen?", "Prüfe H-Zahlen und Ladungen.", "Zn gibt zwei Elektronen ab. NH₃ nimmt ein Proton von H₃O⁺ auf.", ["Elektronenabgabe unsicher? Vergleiche die Ladungen.", "B17-10"], ["Protonenaufnahme unsicher? Zähle H auf beiden Seiten.", "B18-05"]],
    ["Vom Ethen zum Ethan", "Ethen reagiert mit Wasserstoff zu Ethan. Wie ändert sich die Bindung der beiden C und welcher Typ liegt vor?", "Zähle H an jedem C vor und nach der Reaktion.", "CH₂=CH₂ + H₂ → CH₃–CH₃. Aus C=C wird C–C. Jedes C bindet ein weiteres H. Das ist eine Addition.", ["Kette unklar? Lies die Bindungsstriche.", "B19-02"], ["Reaktion unklar? Verfolge beide H.", "B21-02"]],
    ["Säure oder Ester?", "Zu welcher Stoffklasse gehört CH₃COOCH₃? Begründe.", "Was hängt am einfach gebundenen O?", "CH₃–C(=O)–O–CH₃ ist ein Ester. Am O sitzt ein Methylrest statt H.", ["Freie Carboxygruppe vermutet? Vergleiche die O-Nachbarn.", "B20-14"]]
  ];
  const box=by('kurzwege');
  function kette(p,von,ids) {
    for(const k of ids) {
      const href=zugang.hilfe(von,k);
      if(!href) continue;
      const a=document.createElement('a');
      a.href=href;
      a.textContent=k;
      if(p.querySelector('a')) p.append(' → ');
      p.append(a);
    }
  }
  const check=document.createElement('details');
  check.id='selbstcheck';
  check.innerHTML='<summary>Selbstcheck · eine Minute pro Frage</summary><p>Wähle frei. Vergleiche deine Antwort selbst mit der Lösung. Es gibt keine automatische Bewertung und keine Punkte. Beim Verlassen der Seite wird deine Eingabe verworfen. Dein Lernstand bleibt unverändert.</p><div class="deck"></div>';
  karten.forEach(([titel,frage,tipp,loesung,...rat],i)=>{
    const id='D'+(i+1), ids=zugang.schritte(id);
    if(!ids.length) return;
    const d=document.createElement('details');
    d.id=id;
    d.className='diagnose';
    d.innerHTML='<summary>'+id+' · '+titel+'</summary><label>'+frage+
      '<textarea rows="2" autocomplete="off" placeholder="Deine Antwort"></textarea></label>'+
      '<details><summary>Hilfe</summary><p>'+tipp+'</p></details>'+
      '<details><summary>Lösung vergleichen</summary><p>'+loesung+'</p></details>'+
      '<details class="empfehlung"><summary>Was kann ich üben?</summary></details>'+
      '<button type="button">Noch einmal ohne Hilfe</button>';
    for(const [text,start,ende] of rat){
      const p=document.createElement('p');
      p.append(text+' ');
      kette(p,id,typeof start==='string' ? ids.filter(k=>k===start) : ids.slice(start,ende));
      if(p.children.length) d.querySelector('.empfehlung').append(p);
    }
    const feld=d.querySelector('textarea');
    d.querySelector('button').onclick=()=>{
      feld.value='';
      d.querySelectorAll('details').forEach(e=>e.open=false);
      feld.focus();
    };
    check.lastChild.append(d);
  });
  if(check.lastChild.children.length) box.append(check);
  const weg='bilanzweg', folge=zugang.schritte(weg);
  if(folge.length) {
    const d=document.createElement('details');
    d.id=weg;
    d.innerHTML='<summary>'+(folge.length===4?'Gleichungen in etwa 15 Minuten':'Gleichungen üben')+'</summary><p></p>';
    const p=d.lastChild;
    kette(p,weg,folge);
    if(folge.includes('B04-08')) p.append(' · Du zählst schon sicher? Beginne bei B04-08.');
    p.append(' Stelle anschließend die Gleichung deiner ursprünglichen Aufgabe erneut selbst auf.');
    box.append(d);
  }
  if(zugang.blatt) box.insertAdjacentHTML('beforeend','<a id="zettel" href="lernzettel.html">Lernzettel · fünf Seiten zum Drucken →</a>');
  function zurStelle(){
    const z=by(location.hash.slice(1));
    if(!z || !box.contains(z) || z===box) return;
    if(z.classList.contains('diagnose')){
      check.open=true;
      z.querySelector('.empfehlung').open=true;
    }
    if(z.tagName==='DETAILS') z.open=true;
    (z.querySelector('summary')||z).focus();
    z.scrollIntoView({block:'start'});
  }
  window.addEventListener('hashchange',zurStelle);
  zurStelle();
})();
