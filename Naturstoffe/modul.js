(async () => {
  'use strict';

  // Im Druck würde das Textfeld nur den sichtbaren Ausschnitt wiedergeben.
  function drucktexteEntfernen() {
    document.querySelectorAll('[data-drucktext]').forEach(el => el.remove());
  }
  window.addEventListener('beforeprint', () => {
    drucktexteEntfernen();
    for (const feld of document.querySelectorAll('.task.a14 textarea[data-notiz], #as-root textarea[data-part]')) {
      if (feld.closest('.task')?.querySelector('details[open]')) continue;
      if (!feld.value.trim() || feld.closest('[hidden], details:not([open])')) continue;
      const absatz = document.createElement('div');
      absatz.setAttribute('data-drucktext', '');
      absatz.textContent = feld.value;
      feld.after(absatz);
    }
  });
  window.addEventListener('afterprint', drucktexteEntfernen);


  const modul = naturstoffModul;
  const vergleich = modul.schluessel === 'aminosaeuren' ? selbstvergleich03 : null;
  const kapitel = modul.gruppen.flatMap(gruppe => gruppe.kapitel);
  if(modul.schluessel==='aminosaeuren')for(const k of kapitel){
    if(!/^A(0[1-9]|1[0-3])$/.test(k.id))continue;
    const i=k.inhalte.findIndex(p=>p.id==='ueben');
    if(i>=0)k.inhalte=[...k.inhalte.slice(0,i),{id:'schnellcheck',titel:'Schnellcheck',text:'<div data-check-host></div>'},...k.inhalte.slice(i)];
  }
  const seiten = [...kapitel, modul.lernzettel, modul.beispiel];
  const seitenNachId = new Map(seiten.map(seite => [seite.id, seite]));
  const zugang = await kurszugang.modul03;
  const frei = seite => zugang.erlaubt(seite.id);
  const freieKapitel = kapitel.filter(frei);
  const aufgabenVon = liste => liste.flatMap(seite => (seite.inhalte ?? []).flatMap(inhalt => inhalt.aufgaben ?? []));
  const aufgaben = aufgabenVon(kapitel);
  const speicherPraefix = 'chemie-lk-2028:' + new URL('.', location.href).pathname + 'naturstoffe:' + modul.schluessel + ':v1:';
  const temporaer = new Map();
  let speicherGesperrt = false;

  const ansicht = document.querySelector('#modulansicht');
  ansicht.addEventListener('error', event => {
    const bild = event.target;
    if (!bild.matches?.('img[data-ersatz]')) return;
    const ersatz = bild.dataset.ersatz;
    delete bild.dataset.ersatz;
    bild.src = ersatz;
  }, true);
  const hauptinhalt = document.querySelector('#inhalt');
  const modulLink = document.querySelector('[data-overview]');
  const brotkrumenEnde = document.querySelector('[data-crumb-tail]');
  const kopfLinks = document.querySelectorAll('.kurskopf [data-route]');
  modulLink.textContent = modul.titel;
  if (zugang.aktiv) {
    document.querySelector('.crumb').hidden = false;
    kopfLinks.forEach(link => {
      const id = link.dataset.route;
      if (!seitenNachId.has(id) || zugang.erlaubt(id)) link.href = '#' + id;
    });
  }

  // Formatierte Blocktexte stammen aus den lokalen Kapiteldateien. Lernereingaben bleiben Feldwerte.
  const text = wert => String(wert).replace(/[&<>"']/g, zeichen => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[zeichen]);
  const route = (seite, inhalt) => '#' + seite.id + (inhalt ? '/' + inhalt.id : '');
  const heading = titel => '<h1 tabindex="-1" data-route-heading>' + text(titel) + '</h1>';
  const titelMitId = seite => kapitel.includes(seite) ? seite.id + ' · ' + seite.titel : seite.titel;

  function lesen(key) {
    if (temporaer.has(key)) return temporaer.get(key);
    try {
      return JSON.parse(localStorage.getItem(speicherPraefix + key));
    } catch {
      speicherGesperrt = true;
      return null;
    }
  }

  function speichern(key, wert) {
    try {
      window.lkSchreibspeicher().setItem(speicherPraefix + key, JSON.stringify(wert));
      temporaer.delete(key);
    } catch {
      temporaer.set(key, wert);
      speicherGesperrt = true;
    }
    speicherhinweis();
  }

  function speicherhinweis() {
    const status = ansicht.querySelector('[data-status]');
    if (!status) return;
    const meldung = speicherGesperrt
      ? 'Der Browserspeicher ist eingeschränkt. Neue Eingaben können beim Neuladen verloren gehen.'
      : 'Antworten, Markierungen und Notizen werden in diesem Browser gespeichert.';
    if (status.textContent !== meldung) status.textContent = meldung;
  }

  function kapitelwahl(seite) {
    function option(eintrag) {
      if (!frei(eintrag)) return '';
      return `<option value="${route(eintrag)}"${eintrag === seite ? ' selected' : ''}>${text(titelMitId(eintrag))}</option>`;
    }
    return `
      <form class="picker" data-kapitelwahl>
        <label for="kapitelwahl">Kapitel wählen</label>
        <select id="kapitelwahl">
          ${modul.gruppen.filter(gruppe => gruppe.kapitel.some(frei)).map(gruppe => `
            <optgroup label="${text(gruppe.titel)}">${gruppe.kapitel.map(option).join('')}</optgroup>`).join('')}
          ${frei(modul.lernzettel) ? `<optgroup label="Weitere Seiten">${option(modul.lernzettel)}${option(modul.beispiel)}</optgroup>` : ''}
        </select>
        <button type="submit" class="btn">Öffnen</button>
      </form>`;
  }

  function kapitelzeile(seite) {
    if (!frei(seite)) return `
      <div class="chapter-row sperre">
        <span class="num">${seite.id}</span>
        <span><strong>${text(seite.titel)}</strong><small>Noch nicht freigegeben</small></span>
        ${kurszugang.schloss}
      </div>`;
    return `
      <a class="chapter-row" href="${route(seite)}">
        <span class="num">${seite.id}</span>
        <span><strong>${text(seite.titel)}</strong><small>${seite.inhalte ? text(seite.thema) : 'In Vorbereitung'}</small></span>
        <b aria-hidden="true">→</b>
      </a>`;
  }

  function lernstand() {
    const uebung = modul.beispiel.inhalte.find(inhalt => inhalt.aufgaben?.length);
    const pruefAufgaben = zugang.alle ? uebung?.aufgaben ?? [] : [];
    const fachAufgaben = aufgabenVon(freieKapitel);
    const bearbeitet = liste => liste.filter(aufgabe => lesen(aufgabe.id + ':done') === true).length;
    const anzahlFach = bearbeitet(fachAufgaben);
    const anzahlBeispiel = bearbeitet(pruefAufgaben);
    return `
      <section id="lernstand" class="sheet" aria-labelledby="lernstand-titel">
        <h2 id="lernstand-titel" tabindex="-1" data-route-heading>Dein Lernstand</h2>
        ${zugang.einzeln ? `<p>Freigegeben sind ${fachAufgaben.length} von ${aufgaben.length} Fachaufgaben.</p>` : ''}${fachAufgaben.length ? `<p>${anzahlFach} von ${fachAufgaben.length} ${zugang.einzeln ? 'freigegebenen ' : ''}Fachaufgaben als bearbeitet markiert.</p>` : ''}
        ${fachAufgaben.length ? '<p>Die Gesamtzahl umfasst auch freiwillige Aufgaben. Für die Selbstkontrolle zählen nur die Kernaufgaben der jeweiligen Gruppe. Du kannst Wahlaufgaben jederzeit bearbeiten, ohne eine bestätigte Gruppe erneut abschließen zu müssen.</p>' : ''}
        ${zugang.erlaubt('A14') ? seitenNachId.get('A14')?.training?.stand(lesen) ?? '' : ''}
        ${zugang.alle ? `<p>${anzahlBeispiel} von ${pruefAufgaben.length} Aufgaben im technischen Beispiel als bearbeitet markiert.</p>
        <a class="btn" href="${route(modul.beispiel, uebung)}">Zum technischen Beispiel →</a>` : ''}
        <p class="status" data-status role="status"></p>
      </section>`;
  }

  function aminosaeureLabor(von) {
    if (modul.nummer !== '03') return '';
    const denat = zugang.erlaubt('A11');
    const gly = zugang.erlaubt('A05');
    const feld = zugang.erlaubt('A06');
    const link = (ziel, titel) => `<a class="btn" href="../../Labor/index.html?aus=${von}#${ziel}">${titel} →</a>`;
    if (von === 'modul03') {
      if (!gly && !feld && !denat) return '';
      return `<section class="sheet"><div class="over">Virtuelles Labor</div>
        <h2>${denat ? (gly || feld ? 'Aminosäuren und Proteine' : 'Denaturierung') : gly && feld ? 'Von der Ladung zur Wanderung' : gly ? 'Protonierung von Glycin' : 'Elektrophorese'}</h2>
        ${gly ? '<p>'+link('protonierung','A05 · Protonierung')+'</p>' : ''}
        ${feld ? '<p>'+link('elektrophorese','A06 · Elektrophorese')+'</p>' : ''}
        ${denat ? '<p>'+link('denaturierung','A11 · Denaturierung')+'</p>' : ''}
      </section>`;
    }
    if (denat && (von === 'a11' || von === 'faltung')) return '<section class="sheet"><div class="over">Virtuelles Labor · A11</div>'+
      '<h2>Gleich klar, gleich aktiv?</h2><p>Vergleiche die drei Enzymlösungen, bevor du die Auswertung liest. Prüfe deine Vermutung im Aktivitätstest und erkläre die Ergebnisse mit dem 3D-Modell.</p>'+
      link('denaturierung','Leitversuch starten')+'</section>';
    if (von === 'glycin' && gly) return '<p>'+link('protonierung','Protonierung von Glycin untersuchen')+'</p>' +
      (feld ? '<p>'+link('elektrophorese','Glycin im elektrischen Feld untersuchen')+'</p>' : '');
    if (von === 'richtung' && feld) return '<p>'+link('elektrophorese','Gemisch im Labor trennen')+'</p>';
    if (von === 'a05' && gly) return `<section class="sheet"><div class="over">Virtuelles Labor · A05</div>
      <h2>Bleibt Glycin bei pH 7 am Start?</h2><p>Untersuche, wie ein Zwitterion Protonen aufnimmt und abgibt. Vergleiche dann zwei Proben, die im Teilchenbild gleich aussehen.</p>
      ${link('protonierung','Protonierungsmodell öffnen')}</section>`;
    if (von === 'a06' && feld) return `<section class="sheet"><div class="over">Virtuelles Labor · A06</div>
      <h2>Elektrophorese</h2><p>Wie wählst du den pH-Wert, damit eine Aminosäure am Start bleibt und die anderen beiden zu entgegengesetzten Polen wandern?</p>
      ${link('elektrophorese','Leitversuch starten')}</section>`;
    return '';
  }

  function uebersicht(unbekannt) {
    return `
      <section class="cover">
        <div>
          <div class="over">Themenmodul ${modul.nummer}</div>
          ${heading(modul.titel)}
          <p>${text(modul.einfuehrung)}</p>
        </div>
      </section>
      ${unbekannt ? '<p class="warning" role="status">Dieser Modulabschnitt ist unter dem angegebenen Link nicht verfügbar.</p>' : ''}
      ${zugang.einzeln ? `<p class="freigabe-info">${freieKapitel.length
        ? `<strong>${freieKapitel.length} von ${kapitel.length} Kapiteln freigegeben</strong> · Die Kapitel mit Schloss folgen im Unterricht.`
        : 'Noch kein Kapitel freigegeben. Hier siehst du schon den Ablauf der Unterrichtsreihe.'}</p>` : ''}
      ${aminosaeureLabor('modul03')}
      ${frei(modul.lernzettel) ? `<section class="sheet">
        <h2>Lernzettel</h2>
        <p>${modul.lernzettel.inhalte ? text(modul.lernzettel.thema) : 'In Vorbereitung'}</p>
        <a class="btn" href="${route(modul.lernzettel)}">Lernzettel öffnen →</a>
      </section>` : `<div class="sheet sperre"><strong>Lernzettel</strong> · <span class="sperrstatus">${kurszugang.schloss} Noch nicht freigegeben</span></div>`}
      <section aria-labelledby="kapitel-titel">
        <h2 class="section" id="kapitel-titel">Kapitel</h2>
        ${modul.gruppen.map(gruppe => `
          <h3 class="group">${text(gruppe.titel)}</h3>
          <div class="chapter-list">${gruppe.kapitel.map(kapitelzeile).join('')}</div>
        `).join('')}
      </section>
      <div class="section">${lernstand()}</div>`;
  }

  function aufgabenfeld(aufgabenId, feld) {
    const feldId = aufgabenId + '-' + feld.id;
    const eingabe = feld.optionen
      ? `<select id="${feldId}" data-antwort="${feld.id}">
          <option value="">Bitte auswählen</option>
          ${feld.optionen.map(([wert, label]) => `<option value="${text(wert)}">${text(label)}</option>`).join('')}
        </select>`
      : `<input id="${feldId}" data-antwort="${feld.id}" type="text" inputmode="decimal" maxlength="60" autocomplete="off">`;
    return `<label for="${feldId}">${text(feld.titel)}</label>${eingabe}`;
  }

  function aufgabe(aufgabe) {
    const felder = aufgabe.felder ?? [];
    const teile = aufgabe.teile ?? [];
    const typ = vergleich?.art(aufgabe);
    const stufe = aufgabe.stufe;
    const teileAb = stufe?.ab ?? teile.length;
    const liste = (key, von=0, bis=teile.length) => von===bis ? '' :
      `<ol type="a"${von ? ' start="'+(von+1)+'"' : ''}>${teile.slice(von,bis).map(t => `<li>${text(t[key])}</li>`).join('')}</ol>`;
    const feldblock = `${felder.map(feld => aufgabenfeld(aufgabe.id, feld)).join('')}
        ${felder.length ? `<div class="control"><button class="btn" type="button" data-pruefen>${typ ? 'Nur ' + typ : 'Antwort'} prüfen</button></div><p class="feedback" data-feedback role="status"></p>` : ''}`;
    const zusatz = stufe ? (stufe.material || []).map(x=>`<p>${text(x)}</p>`).join('') + liste('frage',teileAb) : '';
    const hilfe = (hinweis, index) => `<details><summary>${teile.length ? `Hinweis zu ${String.fromCharCode(97 + index)})` : `Hinweis ${index + 1}`}</summary><p>${text(hinweis)}</p>${teile[index]?.weiter ? `<details><summary>Weitere Hilfe</summary><p>${text(teile[index].weiter)}</p></details>` : ''}</details>`;
    const hinweise = aufgabe.hinweise ?? teile.map(teil => teil.hinweis);
    return `
      <article class="task" id="${aufgabe.id}" data-aufgabe="${aufgabe.id}">
        ${window.lernabschluss?.istWahl03?.(aufgabe.id) ? '<div class="over">Freiwillig · für den Gruppenabschluss nicht erforderlich</div>' : ''}
        <h2>${text(aufgabe.titel)}</h2>
        <p>${text(aufgabe.frage)}</p>
        ${aufgabe.material?.length ? `<div class="taskmat">${aufgabe.material.map(zeile => `<p>${text(zeile)}</p>`).join('')}</div>` : ''}
        ${aufgabe.abbildung ? fachgrafik(aufgabe.abbildung) : ''}
        ${liste('frage',0,teileAb)}
        ${aufgabe.rechnung ? `<details class="wahlrechnung"><summary>Wahlrechnung mit Prüffeld</summary><p>${text(aufgabe.rechnung)}</p>` : ''}
        ${stufe?.feld ? '' : feldblock}
        ${aufgabe.rechnung ? `</details><p class="wahl-druck" hidden><b>Wahlrechnung · </b>${text(aufgabe.rechnung)}</p>` : ''}
        ${stufe ? `<details class="aufgabenstufe"><summary>${text(stufe.titel)}</summary>${zusatz}${stufe.feld ? feldblock : ''}${hinweise.slice(teileAb).map((h,i)=>hilfe(h,i+teileAb)).join('')}</details>
        <div class="stufendruck" hidden><b>${text(stufe.titel)}</b>${zusatz}</div>` : ''}
        <label for="${aufgabe.id}-notiz">${felder.length ? 'Deine Notizen und Begründung' : 'Deine Antwort und Notizen'}</label>
        <textarea id="${aufgabe.id}-notiz" data-notiz maxlength="16000"></textarea>
        ${hinweise.slice(0,stufe ? teileAb : hinweise.length).map(hilfe).join('')}
        <details class="loesungsweg">
          <summary>Musterlösung</summary>
          <div>${teile.length ? liste('loesung') : `<p>${text(aufgabe.loesung)}</p>`}</div>
        </details>
        ${vergleich?.grenze(aufgabe) ?? ''}
        <label><input type="checkbox" data-bearbeitet> Als bearbeitet markieren</label>
      </article>`;
  }

  function fachgrafik(bild, mitBuehne = false) {
    if (bild.svg) {
      return `<figure class="fachgrafik">
        <div class="strukturformel" role="img" aria-label="${text(bild.alt)}">${bild.svg}</div>
        <figcaption>${text(bild.legende)}</figcaption>
      </figure>`;
    }
    return `<figure class="fachgrafik">
      <div class="modellflaeche">
        <img src="${text(bild.datei)}"${bild.ersatz ? ` data-ersatz="${text(bild.ersatz)}"` : ''} width="${Number(bild.breite)}" height="${Number(bild.hoehe)}" alt="${text(bild.alt)}">
        ${mitBuehne ? '<div data-buehne hidden></div>' : ''}
      </div>
      <figcaption>${text(bild.legende)}</figcaption>
    </figure>`;
  }

  function modellkarte(modell) {
    const id = text(modell.id);
    return `
      <article class="sheet modellkarte" aria-labelledby="titel-${id}">
        <h2 id="titel-${id}">${text(modell.titel)}</h2>
        <p id="frage-${id}">${text(modell.frage)}</p>
        <naturstoff-modell data-modell="${id}" data-modellname="${text(modell.titel)}">
          ${fachgrafik({...modell, datei:modell.bild || '../modelle/' + modell.id + '.svg', ersatz:modell.bild ? null : '../modelle/' + modell.id + '.png', breite:420, hoehe:282}, true)}
          <button type="button" class="btn" data-umschalten hidden>3D-Modell öffnen</button>
          <div class="modellsteuerung" data-steuerung hidden>
            <button type="button" data-blick="links">Nach links drehen</button>
            <button type="button" data-blick="rechts">Nach rechts drehen</button>
            <button type="button" data-blick="oben">Nach oben kippen</button>
            <button type="button" data-blick="unten">Nach unten kippen</button>
            <button type="button" data-blick="mehr">Vergrößern</button>
            <button type="button" data-blick="weniger">Verkleinern</button>
            <button type="button" data-blick="start">Ausgangsansicht</button>
          </div>
          <p data-modellstatus role="status">Standbild · Ausgangsansicht</p>
        </naturstoff-modell>
        <p class="modellquelle"><a href="${text(modell.link)}">${text(modell.quelle)}</a></p>
      </article>`;
  }

  function abschnitt(seite, inhalt) {
    const nummer = freieKapitel.indexOf(seite);
    const vorher = nummer > 0 ? freieKapitel[nummer - 1] : null;
    const nachher = nummer >= 0 ? freieKapitel[nummer + 1] : null;
    return `
      <header class="chapterhead">
        ${heading(titelMitId(seite))}
        <p class="lede">${text(seite.thema)}</p>
      </header>
      <div class="lightline">
        ${kapitelwahl(seite)}
      </div>
      ${seite.inhalte ? `
        <nav class="tabs section" aria-label="Kapitelabschnitte">
          ${seite.inhalte.filter(teil => teil.imMenue !== false).map(teil => `<a href="${route(seite, teil)}"${teil === inhalt ? ' aria-current="page"' : ''}>${text(teil.titel)}</a>`).join('')}
        </nav>` : ''}
      <div class="stack course-stack${inhalt ? '' : ' section'}">
        ${seite.id==='A11' && inhalt?.id==='modell' ? aminosaeureLabor('faltung') :
          ['A05','A06','A11'].includes(seite.id) && inhalt?.id==='information' ? aminosaeureLabor(seite.id.toLowerCase()) : ''}
        ${seite.training ? seite.training.html(inhalt, lesen, aufgabenfeld) : inhalt
          ? (inhalt.text ?? '') + (inhalt.abbildungen ?? []).map(bild => fachgrafik(bild)).join('') +
            (inhalt.darstellung?.(fachgrafik, modellkarte) ?? '') + (inhalt.modelle ?? []).map(modellkarte).join('') +
            (inhalt.anzeigefolge ?? inhalt.aufgaben ?? []).map(aufgabe).join('')
          : '<section class="sheet"><h2>In Vorbereitung</h2><p>Dieser Bereich wird noch ausgearbeitet.</p></section>'}
        ${inhalt?.id==='modell' && ['A05','A06'].includes(seite.id) ? aminosaeureLabor(seite.id==='A05'?'glycin':'richtung') : ''}
        <nav class="next" aria-label="Seitennavigation">
          ${vorher ? `<a href="${route(vorher)}">← ${vorher.id}</a>` : ''}
          <a href="#start">Modulübersicht</a>
          ${nachher ? `<a class="btn" href="${route(nachher)}">${nachher.id} →</a>` : ''}
        </nav>
        ${inhalt?.aufgaben?.length ? '<p class="status" data-status role="status"></p>' : ''}
      </div>`;
  }

  function auswerten(aufgabenDaten,werte) {
      const eingegeben = werte.map(wert => wert.trim().replace('−', '-').replace(',', '.'));
      const gueltig = eingegeben.every((wert, index) => wert && (
        aufgabenDaten.felder[index].optionen || (
          /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(wert) &&
          Number.isFinite(Number(wert)) &&
          // Ein von null verschiedener Wert darf bei der Umrechnung nicht zu null werden.
          (Number(wert) !== 0 || !/[1-9]/.test(wert.split(/e/i)[0]))
        )
      ));
      const richtig = gueltig && aufgabenDaten.felder.every((feld, index) =>
        feld.optionen ? eingegeben[index] === feld.soll : Math.abs(Number(eingegeben[index]) - feld.soll) <= (feld.toleranz ?? 0)
      );
      return {gueltig,richtig};
  }
  const kern = kapitel.slice(0,13).flatMap(k=>
    (k.inhalte?.find(p=>p.id==='ueben')?.aufgaben || []).filter(task=>!window.lernabschluss?.istWahl03?.(task.id)).map(task=>({k,task})));
  function bindeAufgabe(aufgabenDaten) {
    const element = document.getElementById(aufgabenDaten.id);
    if(kern.some(e=>e.task.id===aufgabenDaten.id)){
      const reset=()=>window.lernabschluss?.edit(3,aufgabenDaten.id);
      element.addEventListener('input',reset);
      element.addEventListener('change',reset);
    }
    const felder = [...element.querySelectorAll('[data-antwort]')];
    const notiz = element.querySelector('[data-notiz]');
    const bearbeitet = element.querySelector('[data-bearbeitet]');
    const feedback = element.querySelector('[data-feedback]');
    const key = teil => aufgabenDaten.id + ':' + teil;

    function bewerten() {
      const {gueltig,richtig}=auswerten(aufgabenDaten,felder.map(feld=>feld.value));
      let hinweis = '';
      if (gueltig && !richtig && aufgabenDaten.id === 'A07-04') {
        const wert = Number(felder[0].value.trim().replace(',', '.'));
        if (wert === 9.77 || Math.abs(wert - 9.7733) < 0.0006) {
          hinweis = 'Das passt zum Gleichgewichtsmodell. Für b) brauchst du die Vorbilanz. Wie viel HG bleibt und wie viel G⁻ entsteht, wenn das zugegebene OH⁻ vollständig reagiert?';
        } else if (Math.abs(wert - (9.60 + Math.log10(1.2 / 0.8))) < 0.0001) {
          hinweis = 'Der Rechenwert passt. Runde erst das Ergebnis auf zwei Nachkommastellen.';
        } else {
          hinweis = 'Prüfe die Stoffmengen nach beiden Zugaben. Steht G⁻ im Zähler und HG im Nenner?';
        }
      }
      feedback.textContent = vergleich?.art(aufgabenDaten)
        ? vergleich.meldung(aufgabenDaten, gueltig, richtig, hinweis)
        : !gueltig ? 'Vervollständige die Auswahl und trage in jedes Zahlenfeld eine Zahl ein.'
          : richtig ? (aufgabenDaten.teile ? 'Die Einträge stimmen. Vergleiche deine Begründung mit der Musterlösung.' : 'Die Antworten stimmen.')
            : 'Prüfe deine Antworten mithilfe der Hinweise.';
      feedback.classList.toggle('wrong', !richtig);
    }

    felder.forEach(feld => {
      const feldKey = key('antwort:' + feld.dataset.antwort);
      feld.value = lesen(feldKey) ?? '';
      feld.addEventListener(feld.tagName === 'SELECT' ? 'change' : 'input', () => {
        speichern(key('geprueft'), false);
        speichern(feldKey, feld.value);
        feedback.textContent = '';
      });
    });
    notiz.value = lesen(key('notiz')) ?? '';
    bearbeitet.checked = lesen(key('done')) === true;
    notiz.addEventListener('input', () => speichern(key('notiz'), notiz.value));
    bearbeitet.addEventListener('change', () => speichern(key('done'), bearbeitet.checked));
    element.querySelector('[data-pruefen]')?.addEventListener('click', () => {
      speichern(key('geprueft'), true);
      bewerten();
    });
    if (aufgabenDaten.rechnung && (felder.some(f=>f.value) || lesen(key('geprueft')))) {
      element.querySelector('.wahlrechnung').open = true;
    }
    if (aufgabenDaten.stufe?.feld && (felder.some(f=>f.value) || lesen(key('geprueft')))) {
      element.querySelector('.aufgabenstufe').open = true;
    }
    if (felder.length && lesen(key('geprueft'))) bewerten();
  }

  function sperrseite(seite, navigation) {
    const titel = zugang.aktiv ? titelMitId(seite) : modul.titel;
    document.title = titel + ' · Noch nicht freigegeben · Chemie LK 2028';
    brotkrumenEnde.hidden = true;
    modulLink.removeAttribute('aria-current');
    kopfLinks.forEach(link => link.removeAttribute('aria-current'));
    ansicht.innerHTML = `
      <section class="sheet sperrseite">
        <p class="sperrstatus">${kurszugang.schloss} Noch nicht freigegeben</p>
        <div class="chapterhead">${heading(titel)}</div>
        <p>${zugang.aktiv
          ? 'Dieser Bereich ist noch geschlossen. In der Modulübersicht findest du alle freigegebenen Kapitel.'
          : 'Dieses Modul wird im Laufe der Unterrichtsreihe freigeschaltet.'}</p>
        <div class="rueckwege">
          ${zugang.aktiv ? '<a class="btn" href="#start">Zur Modulübersicht</a>' : ''}
          <a class="${zugang.aktiv ? '' : 'btn'}" href="../../index.html#modul03">Zur Themenübersicht</a>
        </div>
      </section>`;
    if (navigation) {
      ansicht.querySelector('h1').focus();
      window.scrollTo(0, 0);
    }
  }

  // Auch Verweise aus den Fachtexten und Sammelbereichen berücksichtigen.
  function pruefeVerweise() {
    if (zugang.alle) return;
    ansicht.querySelectorAll('a[href^="#"]').forEach(link => {
      const id = link.hash.slice(1).split('/')[0];
      if (!seitenNachId.has(id) || zugang.erlaubt(id)) return;
      if (link.closest('lernblatt-chemie nav')) {
        link.remove();
        return;
      }
      const hinweis = document.createElement('span');
      hinweis.className = 'kurs-verweis';
      hinweis.textContent = link.textContent + ' (noch nicht freigegeben)';
      link.replaceWith(hinweis);
    });
  }

  let trainingEnde;
  function anzeigen(navigation = false) {
    trainingEnde?.();trainingEnde=undefined;
    const fragment = location.hash.slice(1);
    const [id, bereich] = fragment.split('/');
    const seite = seitenNachId.get(id);
    if (!zugang.aktiv || (seite && !frei(seite))) return sperrseite(seite, navigation);
    const inhalt = seite?.inhalte?.find(teil => teil.id === bereich) ?? seite?.inhalte?.[0];
    const istUebersicht = !seite;
    const istLernstand = fragment === 'lernstand';
    const kopfRoute = istLernstand ? 'lernstand' : seite?.id === 'A14' ? 'A14' : istUebersicht ? 'start' : '';
    document.title = (istLernstand ? 'Lernstand' : seite?.titel ?? modul.titel) + ' · Chemie LK 2028';
    brotkrumenEnde.hidden = istUebersicht && !istLernstand;
    brotkrumenEnde.querySelector('[data-crumb-page]').textContent = istLernstand ? 'Lernstand' : seite ? titelMitId(seite) : '';
    if (brotkrumenEnde.hidden) modulLink.setAttribute('aria-current', 'page');
    else modulLink.removeAttribute('aria-current');
    kopfLinks.forEach(link => {
      if (link.dataset.route === kopfRoute) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });

    ansicht.innerHTML = istUebersicht
      ? uebersicht(!['', 'start', 'inhalt', 'lernstand'].includes(fragment))
      : abschnitt(seite, inhalt);
    if(inhalt?.id==='schnellcheck')SommerCheck.mount(ansicht.querySelector('[data-check-host]'),seite.id,route(seite,{id:'ueben'}),route(seite));
    pruefeVerweise();
    ansicht.querySelector('[data-kapitelwahl]')?.addEventListener('submit', event => {
      event.preventDefault();
      location.hash = event.currentTarget.querySelector('select').value;
    });
    inhalt?.aufgaben?.forEach(bindeAufgabe);
    trainingEnde=seite?.training?.binden(inhalt, ansicht, lesen, bindeAufgabe, speichern);
    speicherhinweis();

    const lk=window.lernabschluss;
    if(istUebersicht && lk) lk.show(ansicht.querySelector('#lernstand-titel'),3,()=>kern.map(({k,task})=>{
      const id=task.id, read=teil=>lk.get(speicherPraefix+id+':'+teil);
      if(!frei(k)) return {id,chapter:k.id,free:false};
      const werte=(task.felder||[]).map(f=>read('antwort:'+f.id));
      return {id,chapter:k.id,href:route(k,{id:'ueben'})+'/'+id,free:true,done:read('done')===true,right:!werte.length ||
        (read('geprueft')===true && werte.every(w=>typeof w==='string') && auswerten(task,werte).richtig)};
    }));
    const ziel = istLernstand ? ansicht.querySelector('#lernstand-titel') : ansicht.querySelector('h1');
    if (navigation || istLernstand) ziel.focus();
    if (navigation && !istLernstand) window.scrollTo(0, 0);
    if (['A06','A07','A12'].includes(id) || (modul.schluessel==='aminosaeuren' && ['A02','A04','A08','A10','A13'].includes(id))) {
      const karte = document.getElementById(fragment.split('/')[2] || '');
      if (karte?.matches('.task, fruehere-antworten details') && ansicht.contains(karte)) {
        karte.tabIndex = -1;
        karte.focus({preventScroll:true});
        karte.scrollIntoView({block:'start'});
      }
    }
  }

  document.querySelector('.skip').addEventListener('click', event => {
    event.preventDefault();
    hauptinhalt.focus();
  });
  window.addEventListener('hashchange', () => anzeigen(true));
  anzeigen();
})();
