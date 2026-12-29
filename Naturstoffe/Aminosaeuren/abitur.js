'use strict';

const abiturTraining = (() => {
  // Eigene Liste statt inhalte.aufgaben. Der Fachzähler bleibt auf A01 bis A13 begrenzt.
  const faelle = abiturKomplexe, themen = abiturThemen;
  const ansichten = [{id:'start',titel:'Abiturtraining',neu:true},...proteinTraining.views,
    { id: 'auswahl', titel: 'Weitere Aufgaben · K01–K06' }, { id: 'themen', titel: 'Kurzaufgaben · T01–T18' }, ...[...faelle, ...themen].map(fall => ({
    id: fall.id, titel: fall.id, fall
  }))];
  const summe = fall => fall.teile.reduce((sum, teil) => sum + teil.be, 0);
  const anzahl = (fall, lesen) => fall.teile.filter(t => lesen(t.id + ':done') === true).length;
  function stand(lesen, verlinkt = true) {
    const fertig = faelle.filter(k => anzahl(k, lesen) === k.teile.length).length;
    const teile = faelle.flatMap(k => k.teile);
    const komplett = themen.filter(t => anzahl(t, lesen) === t.teile.length).length;
    const auftraege = themen.flatMap(t => t.teile);
    return (verlinkt?proteinTraining.stand(lesen):"")+`<p>${verlinkt ? '<a href="#A14/auswahl">Weitere Aufgaben</a>' : 'Dein Stand'} · ${fertig} von ${faelle.length} Komplexen vollständig bearbeitet.
      ${anzahl({teile}, lesen)} von ${teile.length} Teilaufträgen markiert.</p>
      <p><a href="#A14/themen">Themenaufgaben</a> · ${komplett} von ${themen.length} vollständig bearbeitet.
      ${anzahl({teile:auftraege}, lesen)} von ${auftraege.length} Themen-Teilaufträgen markiert.</p>`;
  }
  function auswahl(lesen) {
    return `<section class="sheet a14">
      <div class="over">Leistungsfach · Baden-Württemberg 2028</div>
      <h2>Wähle deinen Prüfungsfall</h2>
      <div class="a14-wege"><a href="#A14/themen">Gezielt üben · 18 Kurzaufgaben →</a></div>
      <p><strong>Für den Einstieg in die weiteren Aufgaben</strong> empfehlen wir dir einen dieser beiden Fälle.</p>
      <ul class="a14-start">
        <li><a href="#A14/K04">K04 · Die zweite Fraktion</a>Du vergleichst Proteinmenge und Enzymaktivität und erklärst deine Befunde mit der Proteinstruktur.</li>
        <li><a href="#A14/K05">K05 · Der violette Extrakt</a>Du wertest Farbtests und Kontrollproben aus und prüfst, wie weit die Belege für eine Produktangabe reichen.</li>
      </ul>
      <p><strong>K01–K03</strong> sind materialintensive Wahlfälle. In <strong>K06</strong> übst du den Strukturtransfer von Peptidfragmenten auf die ganze Kette.</p>
      <p>Plane etwa 90 Minuten ein. Lies die drei Materialien und bearbeite a) bis f) ohne Hilfen. Vergleiche danach deine Antworten mit den Lösungen und dem Erwartungshorizont. Beim angeleiteten Üben kannst du Hilfen öffnen. Für 40 BE zählt der vollständige Prüfungssatz.</p>
      ${stand(lesen, false)}
      <details><summary>Prüfungsformat und Hilfsmittel</summary>
      <p>In der schriftlichen Prüfung wählst du drei von vier Aufgaben. Die 300 Minuten schließen die Auswahl ein. Hier übst du einzelne selbst erstellte Aufgaben mit je 40 Bewertungseinheiten (BE). Die Zeit pro Komplex ist ein Richtwert für dein Training. Wir verteilen die 40 BE hier auf die Anforderungsbereiche I, II und III mit 12, 19 und 9 BE. Diese Aufteilung ist eine eigene Übungsvorgabe.</p>
      <p>Für die Prüfung sind Nachschlagewerke zur deutschen Rechtschreibung, die IQB-Formelsammlung und der im Kurs eingeführte, zugelassene wissenschaftliche Taschenrechner mit gelöschtem Speicher ohne Handbuch oder Faltblatt vorgesehen. Für diese Fälle reichen die Materialien und ein solcher Rechner. Zeichnungen kannst du auf Papier anfertigen.</p>
      <p>Grundlage für das Prüfungsformat ist der Facherlass BW 2028, Abschnitt 27.1.3. Die BE orientieren sich an der IQB-Aufgabenstruktur, Abschnitt 1.1.</p></details>
    </section>
    <div class="chapter-list a14">${faelle.map(k => `<a class="chapter-row" href="#A14/${k.id}">
      <span class="num">${k.id}</span><span><strong>${k.titel}</strong>${k.frage}
      <small>${k.kapitel} · ${summe(k)} BE · ${anzahl(k, lesen)}/${k.teile.length} bearbeitet</small></span><b aria-hidden="true">→</b></a>`).join('')}</div>
    <p class="status" data-status role="status"></p>`;
  }

  function themenListe(lesen) {
    const gruppen = [...new Set(themen.map(t => t.gruppe))];
    return `<section class="sheet a14">
      <div class="over">A14 · Gezieltes Training</div>
      <h2>Themenaufgaben</h2>
      <p>Wähle eine Frage für 20 bis 25 Minuten. Jede Aufgabe enthält ein Material und drei Aufträge. Zeiten und Bewertungseinheiten sind Richtwerte für dein Training. Die Prüfungsregeln findest du unter <a href="#A14/auswahl">Weitere Aufgaben</a>.</p>
      ${stand(lesen,false)}
      <div class="a14-wege">${gruppen.map((g,i)=>ziel('gruppe-'+i,g)).join('')}</div>
    </section>
    ${gruppen.map((g,i)=>`<section class="a14" id="gruppe-${i}" tabindex="-1">
      <h2>${g}</h2><div class="chapter-list a14">
      ${themen.filter(t=>t.gruppe===g).map(t=>`<a class="chapter-row" href="#A14/${t.id}">
        <span class="num">${t.id}</span><span><strong>${t.titel}</strong>${t.frage}
        <small>${t.kapitel} · ${summe(t)} BE · ${t.zeit} min · ${anzahl(t, lesen)}/3 bearbeitet</small></span><b aria-hidden="true">→</b></a>`).join('')}
      </div></section>`).join('')}
      <p class="status" data-status role="status"></p>`;
  }
  function themenWege(k) {
    const i=themen.indexOf(k);
    const link=(t,name)=>t ? `<a href="#A14/${t.id}">${name}</a>` : '';
    return `${link(themen[i-1],'← '+themen[i-1]?.id)}<a href="#A14/themen">Alle Themenaufgaben</a>${link(themen[i+1],themen[i+1]?.id+' →')}`;
  }
  function svg(breite, hoehe, alt, inhalt) {
    return `<svg role="img" aria-label="${alt}" viewBox="0 0 ${breite} ${hoehe}" xmlns="http://www.w3.org/2000/svg"><title>${alt}</title>${inhalt}</svg>`;
  }
  function fischer(name, rechts = false, rest = 'CH₃') {
    const links = rechts ? 'H' : 'H₂N', re = rechts ? 'NH₂' : 'H';
    return svg(174,158,`${name}. Fischer-Projektion mit COOH oben, ${rest} unten, ${links} links, ${re} rechts am zentralen C.`,
      `<text class="a14-id" x="87" y="19">${name}</text>
      <path d="M87 49V73 M87 95V119 M39 84H76 M98 84H135"/>
      <text x="87" y="45">COOH</text><text x="87" y="90">C</text>
      <text x="20" y="90">${links}</text><text x="154" y="90">${re}</text><text x="87" y="137">${rest}</text>`);
  }
  function grafik(m) {
    if (m.bild === 'kreuze') {
      const kreuz = (name,links,rechts) => svg(180,214,name+' mit NH₂ links an C2 und '+links+' links an C3. Vollständige Positionen stehen im Materialtext.',
        `<text class="a14-id" x="90" y="18">${name}</text>
        <text x="90" y="46">COOH</text><text x="90" y="201">CH₃</text>
        <path d="M90 51V72 M90 96V126 M90 150V181 M43 84H78 M102 84H137 M43 138H78 M102 138H137"/>
        <text x="90" y="90">C</text><text x="90" y="144">C</text>
        <text x="23" y="90">H₂N</text><text x="156" y="90">H</text>
        <text x="23" y="144">${links}</text><text x="156" y="144">${rechts}</text>`);
      return `<div class="a14-paar">${kreuz('X','H','OH')}${kreuz('Y','HO','H')}</div>`;
    }
    if (m.bild === 'rad') {
      const ort=(a,r)=>[150+r*Math.sin(a*Math.PI/180),155-r*Math.cos(a*Math.PI/180)];
      const punkt=a=>ort(a,90).join(' ');
      return svg(300,320,'Helixrad mit acht Positionen. Hinterlegter Sektor von 300° über 0° bis 80° zur Tasche. Sequenz und Winkelregel im Text.',
        `<path class="a14-streifen" d="M150 155L${punkt(300)}A90 90 0 0 1 ${punkt(80)}Z" style="fill:var(--pale)" />
        <text x="150" y="125">Tasche</text>
        ${['Leu','Ser','Ser','Leu','Leu','Ser','Ser','Leu'].map((rest,i)=>{
          const [x,y]=ort(i*100,118);
          const [cx,cy]=ort(i*100,87);
          return `<circle cx="${cx}" cy="${cy}" r="3.5"/><text x="${x}" y="${y-5}">${i+1}</text><text x="${x}" y="${y+16}">${rest}</text>`;
        }).join('')}<text x="150" y="301">Wasserseite</text>`);
    }
    if (m.bild === 'gradient' || m.bild === 'rate') {
      const rate=m.bild==='rate', x=v=>40+v*(rate?38:29), y=v=>204-(rate?v*13:(v-4)*39);
      const daten=m.tabelle.slice(1).map(row=>row.map(v=>Number(v.replace(',','.'))));
      const reihe=i=>`<polyline ${i===2?'style="stroke:currentColor" stroke-dasharray="6 4"':''} points="${daten.map(r=>x(r[0])+','+y(r[i])).join(' ')}"/>
        ${daten.map(r=>`<circle cx="${x(r[0])}" cy="${y(r[i])}" r="3"/>`).join('')}`;
      return svg(300,rate?297:266,rate?'Rate gegen Zeit. Bei 30 °C konstant, bei 55 °C fallend. Alle Punkte folgen in der Tabelle.':'Linearer Anstieg des pH von 4 bis 8 über 8 cm. Werte folgen in der Tabelle.',
        `<text x="87" y="21">${rate?'v in µmol/min':'pH'}</text>
        ${(rate?[0,3,6,9,12]:[4,5,6,7,8]).map(v=>`<path class="a14-grid" d="M40 ${y(v)}h240"/><text x="20" y="${y(v)+5}">${v}</text>`).join('')}
        <path d="M40 36V204H281"/>${daten.map(r=>`<path d="M${x(r[0])} 204v5"/><text x="${x(r[0])}" y="229">${r[0]}</text>`).join('')}
        <text x="150" y="253">${rate?'t in min':'x in cm'}</text>${reihe(1)}
        ${rate?reihe(2)+'<polyline points="16,279 55,279"/><text x="91" y="284">30 °C</text><path d="M161 279h39" stroke-dasharray="6 4"/><text x="238" y="284">55 °C</text>':''}`);
    }

    if (m.bild === 'fischer') return `<div class="a14-paar">${fischer('X')}${fischer('Y', true)}</div>
      <p class="a14-legende">An beiden Kreuzen steht COOH oben und CH₃ unten. Bei X steht H₂N links und H rechts, bei Y steht H links und NH₂ rechts.</p>`;
    if (m.bild === 'kurve') {
      const x = v => 34 + 4*v, y = p => 211 - 24*(p-5);
      const points = m.tabelle.slice(1).map(row => row.map(w => Number(w.replace(',', '.'))));
      return svg(300,259,'pH gegen zugegebenes Laugenvolumen. Elf Punkte von 0 bis 60 mL, alle Koordinaten in der Tabelle.',
        `<text x="32" y="19">pH</text>
        ${[5,6,7,8,9,10,11,12].map(p=>`<path class="a14-grid" d="M34 ${y(p)}h240"/><text x="15" y="${y(p)+5}">${p}</text>`).join('')}
        ${[0,10,20,30,40,50,60].map(v=>`<path d="M${x(v)} 211v5"/><text x="${x(v)}" y="232">${v}</text>`).join('')}
        <text x="154" y="253">V(NaOH) in mL</text><path d="M34 30V211H280"/>
        <polyline points="${points.map(([v,p])=>x(v)+','+y(p)).join(' ')}"/>
        ${points.map(([v,p])=>`<circle cx="${x(v)}" cy="${y(p)}" r="2.6"/>`).join('')}`);
    }
    if (m.bild === 'lauf') {
      return svg(300,182,'Laufstreifen von links nach rechts. I bei −19, Start bei 0, II und Marker bei +5, III bei +23 Millimetern.',
        `<text x="60" y="22">Kathode −</text><text x="243" y="22">Anode +</text>
        <rect x="7" y="63" width="286" height="45" rx="6" class="a14-streifen"/>
        <path stroke-dasharray="4 3" d="M140 57v56"/><text x="140" y="48">Start</text>
        ${['I','II','III'].map((name,i)=>`<text x="${[45,165,255][i]}" y="90">${name}</text><circle cx="${[45,165,255][i]}" cy="100" r="4"/>`).join('')}
        <path d="M165 109v16h16"/><text x="218" y="130">Marker</text>
        <path d="M10 144H290"/>${[-20,-10,0,10,20].map(v=>`<path d="M${140+v*5} 144v6"/><text x="${140+v*5}" y="168">${v}</text>`).join('')}<text x="279" y="168">mm</text>`);
    }
    return '';
  }
  function tabelle(m, id) {
    if (!m.tabelle) return '';
    const [kopf, ...daten] = m.tabelle;
    return `<table aria-labelledby="${id}-titel"><thead><tr>${kopf.map(x=>`<th scope="col">${x}</th>`).join('')}</tr></thead>
      <tbody>${daten.map(([titel,...werte])=>`<tr><th scope="row">${titel}</th>${werte.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  }
  const ziel = (id, label) => `<button type="button" data-ziel="${id}">${label}</button>`;
  function material(m, i) {
    const id = 'M'+(i+1);
    return `<article class="material a14" tabindex="-1" id="${id}" aria-labelledby="${id}-titel">
      <div class="over">Material ${id}</div><h2 id="${id}-titel">${m.titel}</h2><p>${m.text.replace('pKW', 'pK<sub>W</sub>')}</p>
      <div class="${m.bild && m.tabelle ? 'a14-daten' : ''}">${grafik(m)}${tabelle(m,id)}</div>
      <p class="a14-legende">${m.quelle}</p>
      <div class="a14-wege">${ziel('auftraege','Zu den Aufträgen ↓')}<button type="button" data-zurueck hidden></button></div>
    </article>`;
  }
  function film() {
    // Projektion der Richtungen aus M1. Unterschiedliche Längen halten beide Linien sichtbar.
    const bilder = [-176,-92,-6].map((winkel,i) => {
      const x = 50 + 100*i;
      return `<text x="${x}" y="18">${'ABC'[i]}</text>
        <path d="M${x} 75v-43"/>
        <path d="M${x} 75v-34" transform="rotate(${winkel} ${x} 75)" style="stroke:var(--accent);stroke-width:3" stroke-dasharray="5 3"/>
        <circle cx="${x}" cy="75" r="3"/>`;
    });
    return svg(300,120,'Blick entlang C–N. Der vordere Strich zeigt nach oben. Der hintere zeigt in A fast nach unten, in B nach links und in C fast nach oben.',bilder.join(''));
  }
  function ueben(t) {
    const u = t.uebung;
    if (!u) return '';
    const id = t.id + '-hilfe';
    return `<details class="a14-uebung">
      <summary id="${id}-titel">Angeleitet üben · ohne BE</summary>
      <p>${u.auftrag}</p>${tabelle(u,id)}
      <p>${u.zusatz} Für die ${t.be} BE musst du den vollständigen Auftrag oben selbstständig lösen.</p>
      <details><summary>Lösung zur Übung</summary>${u.weg.map(s=>`<p>${s}</p>`).join('')}</details>
    </details>`;
  }
  function teil(t, i, feld) {
    const nr = String.fromCharCode(97+i);
    return `<article class="task a14" tabindex="-1" id="${t.id}" aria-labelledby="${t.id}-titel" data-aufgabe="${t.id}">
      <div class="over">${t.id} · AFB ${t.afb} · ${t.be} BE · ca. ${t.minuten} min</div>
      <h2 id="${t.id}-titel">${nr}) ${t.titel}</h2><p><strong>Lernziel</strong> · ${t.ziel}</p><p>${t.frage}</p>
      <div class="a14-wege">${[...t.bezug].map(n=>ziel('M'+n,'Material M'+n+' ↑')).join('')}</div>
      ${ueben(t)}
      <label for="${t.id}-notiz">Deine Antwort und Notizen zu ${nr})</label>
      <textarea data-notiz id="${t.id}-notiz" maxlength="16000"></textarea>
      ${t.felder.length ? `<div class="taskmat">${feld(t.id,t.felder[0])}
         <div class="control"><button type="button" class="btn" data-pruefen>Nur Zahlenwert prüfen</button></div>
         <p class="feedback" data-feedback role="status"></p></div>` : ''}
      <details class="a14-hinweis"><summary>Hinweis zu ${nr})</summary><p>${t.hinweis}</p>
        ${t.bildhilfe === 'film' ? film() : ''}
        ${t.winkelhilfe ? `<details><summary>Winkel prüfen</summary><p>${t.winkelhilfe}</p></details>` : ''}
      </details>
      <details class="loesungsweg"><summary>Musterlösung zu ${nr})</summary>
        ${t.id==='A14-K06-a' ? fischer('L-Serin',false,'CH₂OH') : ''}<p>${t.loesung.split('\n\n').join('</p><p>')}</p></details>
      <details class="a14-raster"><summary>Erwartungshorizont · ${t.be} BE</summary>
        ${selbstvergleich03.kriterien(t)}
        <ul>${t.raster.map(([be,w])=>`<li><strong>${be} BE</strong> ${w}</li>`).join('')}</ul>
        <p>${t.alternative}</p>
        <p class="a14-legende">Gleichwertige Wege zählen gleich. Vergib ganze BE für nachgewiesene Schritte. Werte einen Ausgangsfehler einmal und erkenne folgerichtige weitere Schritte an.</p>
      </details>
      ${selbstvergleich03.grenze(t)}
      <label><input type="checkbox" data-bearbeitet> ${nr}) als bearbeitet markieren</label>
    </article>`;
  }
  function html(inhalt, lesen, feld) {
    if(inhalt.neu)return '<div id="as-root"></div><p class="status" data-status role="status"></p>';
    if (inhalt.id === 'themen') return themenListe(lesen);
    if (!inhalt.fall) return auswahl(lesen);
    const k=inhalt.fall;
    return `<section class="sheet a14" id="fall" tabindex="-1">
      <div class="over">A14-${k.id} · ${k.kapitel} · ${summe(k)} BE · ca. ${k.zeit || 90} min</div>
      <h2>${k.titel}</h2><p><strong>Dein Ziel</strong> · ${k.ziel}</p><p><strong>${k.frage}</strong></p><p>${k.situation}</p>
      <p class="a14-legende">${k.gruppe ? 'Eigene Themenaufgabe' : 'Eigener Trainingsfall'} mit Modelldaten. Literaturwerte sind gekennzeichnet. Ein wissenschaftlicher Taschenrechner genügt. Runde erst am Ende. Die Teilzeiten schließen das Lesen ein und dienen der Orientierung.</p>
      <div class="a14-wege">${k.material.map((m,i)=>ziel('M'+(i+1),'M'+(i+1))).join('')}${ziel('auftraege','Aufträge ↓')}</div>
    </section>
    ${k.material.map(material).join('')}
    <section class="sheet a14" tabindex="-1" id="auftraege">
      <div class="over">${k.id} · ${summe(k)} BE</div><h2>Teilaufträge</h2>
      ${k.teile.some(t=>t.uebung||t.winkelhilfe||t.id==='A14-T03-b') ? '<p>Wenn du unter Prüfungsbedingungen arbeitest, lass die Hilfen geschlossen. Vergleiche danach nur selbst erarbeitete Schritte mit dem BE-Raster.</p>' : ''}
      <p>Notiere deine Herleitung und zeichne bei Bedarf auf Papier. Du beurteilst deine Begründungen selbst. AFB bezeichnet den Anforderungsbereich, BE die Bewertungseinheiten. Ein Haken dokumentiert die Bearbeitung, unabhängig vom Ergebnis.</p>
      <div class="a14-wege">${k.teile.map((t,i)=>ziel(t.id,String.fromCharCode(97+i)+') · '+t.be+' BE')).join('')}</div>
      <p class="status" data-status role="status"></p>
    </section>
    ${k.teile.map((t,i)=>teil(t,i,feld)).join('')}
    <div class="sheet a14"><p data-teilstand role="status"></p>
      <div class="a14-wege">${ziel('fall','Zum Anfang ↑')}${k.gruppe ? themenWege(k) : '<a href="#A14">Alle Komplexe</a>'}</div>
    </div>`;
  }
  function binden(inhalt, ansicht, lesen, bindeAufgabe, speichern) {
    if(inhalt.neu){
      ansicht.querySelectorAll('.tabs a[href^="#A14/T"],.tabs a[href^="#A14/K"]').forEach(a=>a.remove());
      ansicht.querySelector('.tabs a[href="#A14/start"]').setAttribute('aria-current','page');
      return proteinTraining.mount(ansicht.querySelector('#as-root'),lesen,speichern);
    }
    const k = inhalt.fall;
    // Die Themenliste übernimmt die Einzelnavigation, die Kapitelzeile bleibt kurz.
    ansicht.querySelectorAll('.tabs a[href^="#A14/T"]').forEach(a=>a.remove());
    if (k?.gruppe) ansicht.querySelector('.tabs a[href="#A14/themen"]').setAttribute('aria-current','location');
    if (!k && inhalt.id !== 'themen') return;
    if (k) {
      k.teile.forEach(bindeAufgabe);
      const standZeigen = () => {
        ansicht.querySelector('[data-teilstand]').textContent = k.id+' · '+anzahl(k,lesen)+' von '+k.teile.length+' bearbeitet · '+summe(k)+' BE erreichbar';
      };
      standZeigen();
      ansicht.querySelectorAll('.a14 [data-bearbeitet]').forEach(e => e.addEventListener('change',standZeigen));
    }
    function springen(ziel) {
      ziel.focus({preventScroll:true});
      ziel.scrollIntoView({block:'start',behavior:'instant'});
    }
    ansicht.querySelectorAll('[data-ziel]').forEach(button => button.addEventListener('click', () => {
      const von = button.closest('[data-aufgabe]');
      const ziel = document.getElementById(button.dataset.ziel);
      ansicht.querySelectorAll('[data-zurueck]').forEach(b => {
        b.hidden = !von;
        if (von) {
          b.textContent = 'Zurück zu '+von.id.slice(-1)+')';
          b.onclick = () => springen(von);
        }
      });
      springen(ziel);
    }));
  }
  return {ansichten, stand, html, binden};
})();
