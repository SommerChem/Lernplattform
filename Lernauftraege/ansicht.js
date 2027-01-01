(async () => {
  'use strict';
  const root = document.getElementById('lernauftraege');
  if (!root) return;
  const model = window.LKAuftragModell;
  const {aktiv,register} = SommerChemBereiche;
  const lk = aktiv === 'lk';
  const gruppen = SommerChemAuftraege;
  const prefix = lk ? 'auftrag-' : 'lernauftrag-';
  const uebersicht = lk ? '#lernauftraege' : '#auftraege';
  const api = await window.SommerChemStand;
  if (!api?.auftragFeld) { root.hidden = false; return; }
  const speichernFeld = api.auftragFeld;
  let liste;
  if (lk) {
    if (!model?.liste) return;
    liste = model.liste;
  } else {
    if (!register[aktiv]?.auftraege) return;
    const auswahl = gruppen.auswahl(api.katalog,aktiv);
    liste = auswahl.liste;
    if (!liste.length && !auswahl.gruppen && !auswahl.unbekannt &&
        !location.hash.startsWith('#' + prefix) && !location.hash.startsWith(uebersicht)) return;
    root.hidden = false;
    const kopf = document.getElementById('la-titel');
    kopf.id = uebersicht.slice(1);
    root.setAttribute('aria-labelledby',kopf.id);
    kopf.textContent = 'Lernaufträge' + (auswahl.ziel && !auswahl.unbekannt ? ' · ' + auswahl.ziel : '');
    if (auswahl.unbekannt || (auswahl.gruppen && !auswahl.ziel)) {
      const info = document.createElement('p');
      info.textContent = (auswahl.unbekannt ? 'Die Lerngruppe im Link ist unbekannt. ' : '') +
        'Für die Aufgaben deiner Lerngruppe öffne den Link deiner Lehrkraft.';
      kopf.parentNode.after(info);
    }
  }
  const kurz = document.getElementById('kurzauftrag');
  const wechsel = document.getElementById('wechselwarnung');
  const karten = new Map();
  // Auch Fehler in einer anderen oder inzwischen zugeklappten Aufgabe berücksichtigen.
  const ungesichert = new Map();
  // Der gemeinsame Dialog muss vor einer Übernahme auch geschlossene Karten beachten.
  const entwurf = () => {
    const feld = ungesichert.values().next().value;
    if (!feld) return '';
    return feld.box.isConnected ? feld.ort : 'Derzeit ausgeblendeter Auftrag';
  };
  window.sommerChemAuftragsentwurf = entwurf;
  function warnen(event) {
    event.preventDefault();
    event.returnValue = true;
  }
  function vorNachlesen(event) {
    if (!ungesichert.size || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const hilfe = event.currentTarget;
    let warnung = hilfe.nextElementSibling;
    if (!warnung.classList.contains('la-warnung')) {
      warnung = document.createElement('p');
      warnung.className = 'la-warnung la-fehler';
      warnung.tabIndex = -1;
      hilfe.after(warnung);
    }
    const ort = entwurf();
    warnung.textContent = 'Nachlesen pausiert. In „' + ort + '“ ist eine Änderung nicht gespeichert. Kopiere deine Eingabe und wähle dort „Erneut speichern“.';
    warnung.focus();
  }
  const element = (parent, tag, text, klasse) => {
    const n = document.createElement(tag);
    // Tiefgestellte Formelzeichen wie pK_W als Text und <sub>, ohne HTML im Katalog.
    if (text) text.split(/_([A-Z])\b/).forEach((teil, i) => {
      if (i % 2) element(n, 'sub', teil);
      else n.append(teil);
    });
    if (klasse) n.className = klasse;
    parent.append(n);
    return n;
  };
  const link = (parent, text, href, klasse) => {
    const n = element(parent, 'a', text, klasse);
    n.href = href;
    return n;
  };
  // Vor einem Seitenwechsel direkt zur betroffenen Aufgabe zurückführen.
  // Sprünge innerhalb der Seite und das Öffnen in einem neuen Tab bleiben möglich.
  document.addEventListener('click', event => {
    if (!ungesichert.size || event.defaultPrevented || event.ctrlKey || event.metaKey ||
        event.shiftKey || event.altKey || event.button !== 0) return;
    const ziel = event.target.closest('a[href]');
    if (!ziel || ziel.hasAttribute('download') || ziel.target === '_blank' ||
        ziel.getAttribute('href').startsWith('#')) return;
    event.preventDefault();
    zeigeWarnung(true);
  });
  function zeigeWarnung(wechselversuch = false) {
    const [feld] = ungesichert.values();
    wechsel.hidden = !feld || (!wechselversuch && !root.hidden);
    if (wechsel.hidden) return;
    wechsel.textContent = (wechselversuch ? 'Seitenwechsel pausiert. ' : 'Änderung nicht gespeichert. ') +
      'Kopiere deine Eingabe und wähle „Erneut speichern“. ';
    if (feld.box.isConnected) link(wechsel, entwurf(), '#' + feld.box.id);
    if (wechselversuch) wechsel.focus();
  }
  window.addEventListener('hashchange', () => zeigeWarnung());
  function klappe(parent, titel, text) {
    const d = element(parent, 'details');
    element(d, 'summary', titel);
    element(d, 'p', text);
  }
  function antwortfeld(box, t, key) {
    if (t.typ === 'auswahl') {
      const gruppe = element(box, 'fieldset', '', 'la-wahl');
      element(gruppe, 'legend', 'Wähle eine Antwort.');
      const radios = t.optionen.map(o => {
        const label = element(gruppe, 'label');
        const radio = element(label, 'input');
        radio.type = 'radio';
        radio.name = key + 'answer';
        radio.value = o.id;
        radio.autocomplete = 'off';
        element(label, 'span', o.text);
        return radio;
      });
      return {
        node:gruppe,
        lesen:() => radios.find(r => r.checked)?.value ?? '',
        setzen:wert => radios.forEach(r => { r.checked = r.value === wert; })
      };
    }
    const zahl = t.typ === 'zahl';
    const label = element(box, 'label', zahl ? t.feld : 'Deine Antwort');
    const feld = element(label, zahl ? 'input' : 'textarea');
    if (zahl) {
      feld.type = 'text';
      feld.inputMode = 'decimal';
      feld.spellcheck = false;
    } else feld.rows = 3;
    feld.maxLength = 16000;
    feld.autocomplete = 'off';
    return {node:feld, lesen:() => feld.value, setzen:wert => { feld.value = wert ?? ''; }};
  }
  function selbstkontrolle(box, t, feld) {
    const pruefen = element(box, 'button', 'Prüfen', 'btn primary');
    pruefen.type = 'button';
    const ausgabe = element(box, 'p', '', 'la-ergebnis');
    ausgabe.setAttribute('role', 'status');
    ausgabe.setAttribute('aria-atomic', 'true');
    const anfang = {richtig:'Richtig. ', falsch:'Noch nicht richtig. ', leer:'', ungueltig:''};
    pruefen.addEventListener('click', () => {
      const {status, text} = model.bewerten(t, feld.lesen());
      ausgabe.dataset.status = status;
      ausgabe.textContent = anfang[status] + text;
    });
    feld.node.addEventListener('input', () => {
      ausgabe.textContent = '';
      delete ausgabe.dataset.status;
    });
    if (t.typ === 'zahl') feld.node.addEventListener('keydown', e => {
      if (e.key === 'Enter' && !e.isComposing) {
        e.preventDefault();
        pruefen.click();
      }
    });
  }
  function aufgabe(parent, a, t, i, update) {
    const box = element(parent, 'section', '', 'la-aufgabe');
    const key = model.key(a,t);
    box.id = prefix + a.id + '/' + t.id;
    const titel = element(box, 'h4', (i+1) + '. ' + t.titel + (t.freiwillig ? ' · freiwillig' : ''));
    titel.tabIndex = -1;
    element(box, 'p', t.text);
    const feld = antwortfeld(box, t, key);
    if (t.typ === 'auswahl' || t.typ === 'zahl') {
      selbstkontrolle(box, t, feld);
      t.hinweise.forEach((text, i) => klappe(box, 'Hinweis ' + (i + 1), text));
    } else if (t.hinweis) klappe(box, 'Hinweis', t.hinweis);
    if (t.link) {
      const hilfe = link(box, 'Nachlesen · ' + t.link.titel + ' →', model.nachlesen(a,t));
      hilfe.addEventListener('click', vorNachlesen);
    }
    const zeile = element(box, 'div', '', 'la-zeile');
    const marke = element(zeile, 'label');
    const haken = element(marke, 'input');
    haken.type = 'checkbox';
    haken.autocomplete = 'off';
    marke.append(' Bearbeitet');
    const status = element(zeile, 'small');
    status.setAttribute('role','status');
    const fehler = new Set();
    const erneut = element(zeile, 'button', 'Erneut speichern', 'btn la-retry');
    erneut.type = 'button';
    erneut.hidden = true;
    const versuche = new Map();
    erneut.onclick = () => {
      for (const speichern of [...versuche.values()]) speichern();
      if (!versuche.size) titel.focus({preventScroll:true});
    };
    function meldung() {
      erneut.hidden = !versuche.size;
      status.classList.toggle('la-fehler', !!fehler.size);
      const nachricht = fehler.size ?
        'Speicherfehler. Kopiere deine Eingabe separat. Prüfe andere Tabs und den freien Speicherplatz.' :
        'In diesem Browser gespeichert';
      if (status.textContent !== nachricht) status.textContent = nachricht;
    }
    function binde(name, {node, lesen, setzen}, event) {
      let vorher;
      try {
        vorher = speichernFeld(key + name);
        setzen(vorher);
      } catch {
        fehler.add(name);
        meldung();
      }
      function speichern() {
        try {
          vorher = speichernFeld(key + name, lesen(), vorher);
          fehler.delete(name);
          versuche.delete(name);
          if (ungesichert.delete(key + name) && !ungesichert.size) {
            window.removeEventListener('beforeunload', warnen);
            wechsel.hidden = true;
            root.querySelectorAll('.la-warnung').forEach(n => n.remove());
          }
        } catch {
          fehler.add(name);
          versuche.set(name, speichern);
          ungesichert.set(key + name, {box, ort:a.titel + ' · ' + titel.textContent + (name === 'done' ? ' · Bearbeitet' : ' · Antwort')});
          window.addEventListener('beforeunload', warnen);
        }
        meldung();
        if (name === 'done') update();
      }
      node.addEventListener(event, speichern);
    }
    binde('answer', feld, 'input');
    binde('done', {node:haken, lesen:() => haken.checked, setzen:v => { haken.checked = v ?? false; }}, 'change');
    return haken;
  }
  function karte(parent, a) {
    const card = element(parent, 'article', '', 'la-karte');
    card.id = prefix + a.id;
    const kopf = element(card, 'div', '', 'la-zeile');
    const info = element(kopf, 'div', '', 'la-info');
    const meta = element(info, 'div', '', 'la-termin');
    if (!lk) element(meta,'small',a.gruppe ? 'Gruppe ' + a.gruppe : 'Für alle');
    if (a.vorschau) element(meta, 'small', 'Vorschau');
    const termin = element(meta, 'strong');
    termin.setAttribute('aria-live', 'polite');
    element(meta, 'small', 'ca. ' + a.minuten + ' Min.');
    const title = element(info, 'h3', a.titel);
    title.tabIndex = -1;
    const fortschritt = element(kopf, 'div', '', 'la-stand');
    const zahl = element(fortschritt, 'small');
    zahl.setAttribute('aria-live', 'polite');
    const balken = element(fortschritt, 'progress');
    balken.setAttribute('aria-label', 'Bearbeitete Pflichtaufgaben');
    const start = link(kopf, 'Auftrag öffnen', '#' + card.id, 'btn primary');
    const body = element(card, 'div', '', 'la-blatt');
    body.hidden = true;
    body.id = card.id + '-blatt';
    start.setAttribute('aria-controls', body.id);
    element(body, 'p', a.ziel, 'la-ziel');
    element(body, 'small', 'Freitexte werden nicht automatisch geprüft. Du entscheidest, wann du „Bearbeitet“ ankreuzt. Bei Speicherfehlern kopiere deine Eingaben vor dem Verlassen. Es erfolgt keine Abgabe.' +
      (a.aufgaben.some(t=>t.link) ? ' „Nachlesen“ öffnet die Erklärung im selben Tab. Von dort kommst du direkt zu deiner Aufgabe zurück.' : ''));
    function update() {
      const erledigt = pflicht.filter(n => n.checked).length;
      balken.max = pflicht.length;
      balken.value = erledigt;
      zahl.textContent = erledigt + ' von ' + pflicht.length + ' bearbeitet';
    }
    const pflicht = a.aufgaben.map((t,i) => aufgabe(body,a,t,i,update)).filter((_,i) => !a.aufgaben[i].freiwillig);
    update();
    element(body, 'h4', 'Für dein Heft');
    element(body, 'p', a.sicherung);
    const abschluss = element(body, 'div', '', 'la-zeile');
    link(abschluss, 'Zurück zur Übersicht', uebersicht);
    function anzeigen(offen, ziel) {
      body.hidden = !offen;
      start.textContent = offen ? 'Schließen' : 'Auftrag öffnen';
      start.href = offen ? uebersicht : '#' + card.id;
      start.setAttribute('aria-expanded', String(offen));
      if (offen) {
        if (card.parentNode === alt) alt.open = true;
        (ziel ? ziel.querySelector('h4') : title).focus({preventScroll:true});
        (ziel || card).scrollIntoView({block:'start'});
      }
    }
    anzeigen(false);
    karten.set('#' + card.id, {card, body, termin, anzeigen});
  }

  document.getElementById('la-ladefehler').remove();
  const fehlt = element(root,'p','Dieser Auftrag ist unter diesem Link derzeit nicht verfügbar.','la-fehler');
  fehlt.hidden = true;
  const leer = element(root, 'p', 'Zurzeit gibt es keinen aktuellen Lernauftrag.');
  const laufend = element(root, 'div');
  const alt = element(root, 'details', '', 'la-archiv');
  alt.id = uebersicht.slice(1) + '-archiv';
  const archivTitel = element(alt, 'summary');
  element(alt, 'p', 'Die Frist ist vorbei. Du kannst hier weiterarbeiten.');
  const zeitinfo = element(root, 'p', 'Für die Termine zählt die Uhr deines Geräts in Berliner Zeit. Der letzte Tag zählt ganz.');
  let tag, timer;
  function ordnen(parent, liste) {
    // Dieselben Karten behalten, auch mit noch nicht speicherbaren Eingaben.
    let davor = null;
    for (const a of [...liste].reverse()) {
      const id = '#' + prefix + a.id;
      if (!karten.has(id)) karte(parent, a);
      const {card, body, termin} = karten.get(id);
      termin.textContent = model.frist(a.bis, tag);
      termin.toggleAttribute('data-nah', /^(Heute|Morgen)/.test(termin.textContent));
      if (parent === alt && !body.hidden && card.parentNode !== alt) alt.open = true;
      if (card.parentNode !== parent || card.nextElementSibling !== davor) {
        if (parent.moveBefore && card.isConnected) parent.moveBefore(card, davor);
        else parent.insertBefore(card, davor);
      }
      davor = card;
    }
  }
  function vorschau(aktuell, archiv) {
    if (!lk) {
      const werkzeuge = document.getElementById('kurswerkzeuge');
      if (!werkzeuge || !kurz) return;
      const vorhanden = aktuell.length > 0 || archiv.length > 0;
      werkzeuge.hidden = vorhanden;
      document.getElementById('aktuell').hidden = !vorhanden;
      if (!vorhanden) return;
    }
    kurz.replaceChildren();
    const [a] = aktuell;
    document.getElementById('dauer').textContent = a ? 'ca. ' + a.minuten + ' Min.' : '';
    if (!a) {
      element(kurz, 'h3', 'Zurzeit gibt es keinen Lernauftrag.');
      if (archiv.length) link(kurz, 'Zum Archiv (' + archiv.length + ') →', '#' + alt.id);
      else link(kurz, 'Zu den Themenmodulen →', '#themenmodule');
      return;
    }
    element(kurz, 'h3', a.titel);
    const n = a.aufgaben.length;
    element(kurz, 'p', model.frist(a.bis, tag) + ' · ' + n + (n === 1 ? ' Teilaufgabe' : ' Teilaufgaben'));
    const aktionen = element(kurz, 'div', '', 'kurzlinks');
    link(aktionen, 'Auftrag öffnen →', '#' + prefix + a.id, 'oeffnen');
    if (aktuell.length > 1 || archiv.length) {
      if (aktuell.length > 1) link(aktionen, 'Alle Aufträge (' + aktuell.length + ' aktuell) →', uebersicht);
      else link(aktionen, 'Zum Archiv →', '#' + alt.id);
    }
  }
  function kalender() {
    clearTimeout(timer);
    const jetzt = new Date();
    const neu = model.heute(jetzt);
    if (neu !== tag) {
      const fokus = document.activeElement;
      const anker = root.contains(fokus) ? fokus : null;
      const oben = anker?.getBoundingClientRect().top;
      const auswahl = anker?.matches('textarea,input[type=text]') ?
        [anker.selectionStart, anker.selectionEnd, anker.selectionDirection] : null;
      tag = neu;
      const {aktuell, archiv} = model.auswahl(liste, false, tag);
      vorschau(aktuell, archiv);
      leer.hidden = !!aktuell.length;
      alt.hidden = !archiv.length;
      archivTitel.textContent = 'Archiv (' + archiv.length + ')';
      zeitinfo.hidden = !archiv.length && !aktuell.some(a => a.bis || a.start);
      const sichtbar = new Set([...aktuell, ...archiv].map(a => '#' + prefix + a.id));
      for (const [id, k] of karten) if (!sichtbar.has(id)) {
        k.anzeigen(false);
        k.card.remove();
      }
      ordnen(laufend, aktuell);
      ordnen(alt, archiv);
      // Ältere Browser verlieren beim Umhängen den Fokus und die Textauswahl.
      if (anker?.isConnected) {
        if (document.activeElement !== anker) {
          anker.focus({preventScroll:true});
          if (auswahl) anker.setSelectionRange(...auswahl);
        }
        window.scrollBy(0, anker.getBoundingClientRect().top - oben);
      }
    }
    timer = setTimeout(kalender, model.mitternacht(tag) - jetzt.getTime() + 50);
  }
  kalender();
  window.addEventListener('pageshow', kalender);
  window.addEventListener('focus', kalender);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) kalender(); });
  function route() {
    const hash = location.hash;
    const karte = hash.split('/')[0];
    const ziel = hash.includes('/') ? document.getElementById(hash.slice(1)) : null;
    const gueltig = karten.get(karte)?.card.isConnected && (hash === karte || ziel?.classList.contains('la-aufgabe'));
    fehlt.hidden = !hash.startsWith('#' + prefix) || !!gueltig;
    const oeffnen = gueltig ? karten.get(karte) : null;
    for (const k of karten.values()) if (k !== oeffnen) k.anzeigen(false);
    if (oeffnen) oeffnen.anzeigen(true, ziel);
    else if (hash === '#' + alt.id && !alt.hidden) {
      alt.open = true;
      archivTitel.focus({preventScroll:true});
      alt.scrollIntoView({block:'start'});
    } else if (hash === uebersicht || hash === '#' + alt.id || hash.startsWith('#' + prefix)) {
      root.focus({preventScroll:true});
      (lk ? document.querySelector('.rueckweg') : root).scrollIntoView({block:'start'});
    }
  }
  window.addEventListener('hashchange', route);
  // Der native Fragmentsprung kann beim Laden den Fokus wieder auf body setzen.
  if (location.hash.startsWith('#' + prefix) || location.hash === uebersicht || location.hash === '#' + alt.id) {
    if (document.readyState === 'complete') route();
    else window.addEventListener('pageshow', () => setTimeout(route, 0), {once:true});
  } else route();
})();
