(() => {
  'use strict';
  const by = id => document.getElementById(id);
  const {aktiv, register, waehlen} = SommerChemBereiche;
  // Alte Lesezeichen auch bei nachträglichen Hash-Wechseln weiterleiten.
  function bisherigesPSE() {
    if (location.hash !== '#entdecken') return false;
    const url = new URL('periodensystem.html',location.href);
    const parameter = new URLSearchParams(location.search);
    url.searchParams.set('von',parameter.get('bereich') || 'lk');
    if (parameter.get('tageselement') === 'heute') url.searchParams.set('tageselement','heute');
    location.replace(url.href);
    return true;
  }
  if (bisherigesPSE()) return;
  window.addEventListener('hashchange', bisherigesPSE);
  for (const link of document.querySelectorAll('[data-werkzeug]')) {
    const url = new URL(link.href);
    url.searchParams.set('von',aktiv);
    link.href = url.href;
  }
  const portal = by('portal-vorlage');
  const wahl = portal.content.querySelector('#bereichswahl');
  const wechsel = by('bereichswechsel');
  const templates = document.querySelectorAll('template[id^="lk-"]');
  async function fachmodule(bereich) {
    if (!bereich.module.length) return;
    const box = document.createElement('section');
    box.id = 'fachmodule';
    box.setAttribute('aria-label','Fachmodule');
    const element = (parent,tag,text) => {
      const el = document.createElement(tag);
      el.textContent = text;
      parent.append(el);
      return el;
    };
    const laden = element(box,'p','Freigaben werden geprüft …');
    laden.setAttribute('role','status');
    document.querySelector('.ueberblick').after(box);
    const fach = await kurszugang.fach;
    laden.remove();
    const weiter = fach.fortsetzen();
    if (weiter) element(box,'a','Fortsetzen · ' + weiter.titel + ' →').href = weiter.href;
    element(box,'h2','Themenmodule');
    const gruppen = new Map();
    for (const m of fach.module) {
      const name = m.kategorie || 'Weitere Module';
      if (!gruppen.has(name)) {
        const gruppe = element(box,'section','');
        gruppe.className = 'fachgruppe';
        element(gruppe,'h3',name);
        const raster = element(gruppe,'div','');
        raster.className = 'fachraster';
        gruppen.set(name,raster);
      }
      const karte = element(gruppen.get(name),'section','');
      karte.className = 'startkarte';
      const kopf = element(karte,'div','');
      kopf.className = 'modulkopf';
      element(kopf,'span',m.id).className = 'modulnummer';
      element(kopf,'h4',m.titel);
      element(kopf,'span',m.status).className = 'modulstatus';
      for (const k of m.kapitel) {
        const zeile = element(karte,k.href?'a':'div','');
        zeile.className = 'fachzeile';
        element(zeile,'span',k.titel);
        element(zeile,'span',k.href?'Öffnen →':'Gesperrt');
        if (k.href) zeile.href = k.href;
      }
    }
  }
  for (const t of document.querySelectorAll('template[id^="stand-"]')) {
    if (register[aktiv]) t.replaceWith(t.content);
    else t.remove();
  }
  // Beide Einstiege speichern nur bei einer normalen Bereichswahl die Präferenz.
  function bereichslink(id) {
    const link = document.createElement('a');
    link.href = '?bereich=' + id;
    link.addEventListener('click', event => {
      if (!event.defaultPrevented && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && !waehlen(id)) {
        link.href = '?bereich=' + id + '&wahl=temporär';
      }
    });
    return link;
  }
  if (register[aktiv]) {
    document.body.classList.add('kursansicht');
    const kurz = id => register[id].titel.replace(/^Kursstufe – /,'');
    wechsel.textContent = kurz(aktiv);
    wechsel.setAttribute('aria-label', kurz(aktiv) + ' · Lernbereich wechseln');
    const alle = by('bereichswahl-menue').querySelector('a');
    for (const id of Object.keys(register)) {
      const link = bereichslink(id);
      link.textContent = kurz(id);
      if (id === aktiv) link.setAttribute('aria-current','page');
      alle.before(link);
    }
    const menues = [by('werkzeugwahl'), by('bereichswahl-menue')];
    const schliessen = ziel => {
      for (const m of menues) if (!m.contains(ziel)) m.open = false;
    };
    document.addEventListener('focusin', e => schliessen(e.target));
    document.addEventListener('click', e => {
      schliessen(e.target.closest('a,button') ? null : e.target);
    });
    document.addEventListener('keydown', e => {
      const offen = menues.find(m => m.open);
      if (e.key === 'Escape' && offen) {
        offen.open = false;
        offen.querySelector('summary').focus();
      }
    });
    by('mobil-design').onclick = () => {
      const auswahl = by('designpaletten');
      auswahl.addEventListener('close', () => by('menue').focus({preventScroll:true}), {once:true});
      document.querySelector('.palette-toggle').click();
    };
  } else {
    by('kursleiste').remove();
    by('werkzeugwahl').remove();
    by('ml-open').remove();
  }
  if (aktiv !== 'lk') {
    for (const t of templates) t.remove();
    if (register[aktiv]) {
      by('mobil-design').textContent = 'Farben und Helligkeit';
      by('werkzeugwahl').querySelector('a[target]').remove();
    }
    document.querySelector('.foot').remove();
    const bereich = register[aktiv];
    const titel = bereich?.titel || 'Lernbereich wählen';
    document.title = 'SommerChem · ' + titel;
    document.querySelector('.brand small').textContent = bereich?.titel || 'Chemie';
    document.querySelector('.photo-cover .over').textContent = bereich?.zusatz || 'SommerChem';
    document.querySelector('.photo-cover h1').textContent = titel;
    document.querySelector('.photo-cover p').textContent = bereich?.hinweis ||
      'Wähle deinen Lernbereich. Du kannst ihn jederzeit wechseln.';
    if (!bereich?.auftraege) by('lernauftraege').remove();
    if (bereich) {
      // Die Werkzeugkarte füllt den Platz, bis es einen sichtbaren Auftrag gibt.
      const werkzeuge = portal.content.querySelector('.tools');
      werkzeuge.id = 'kurswerkzeuge';
      werkzeuge.classList.add('startkarte');
      werkzeuge.querySelector('h2').className = 'rubrik';
      for (const link of werkzeuge.querySelectorAll('a')) {
        const url = new URL(link.getAttribute('href'), location.href);
        url.searchParams.set('von', aktiv);
        link.href = url.href;
      }
      by('aktuell').hidden = true;
      by('aktuell').before(werkzeuge);
      portal.remove();
      by('kernzahl').textContent = 'Bearbeitung und Sicherung';
      fachmodule(bereich);
      navigation(false);
      by('ml-open').disabled = true;
      by('ml-title').textContent = 'Mein Lernstand · ' + titel;
      by('ml-stats').hidden = by('ml-items').hidden = true;
    } else {
      document.querySelector('.rueckweg').remove();
      const start = by('startinhalt');
      start.replaceChildren(portal.content);
      start.id = 'portal';
      document.title = 'SommerChem · Startseite';
      const nav = document.createElement('nav');
      nav.id = 'portal-nav';
      nav.setAttribute('aria-label','Direktzugriff');
      nav.innerHTML = '<a href="#lernen">Lernbereiche</a><a href="bibliothek.html">Bibliothek</a><a href="periodensystem.html">Periodensystem</a>';
      by('werkzeuge').before(nav);
      try {
        void localStorage.length;
      } catch {
        const warnung = document.createElement('p');
        start.before(warnung);
        warnung.textContent = 'Der Browser sperrt den Speicher. Du kannst einen Bereich öffnen. Kopiere deine Eingaben vor dem Verlassen.';
      }

      for (const [id, eintrag] of Object.entries(register)) {
        const link = bereichslink(id);
        link.className = 'area';
        const name = document.createElement('strong');
        name.textContent = eintrag.titel;
        if (eintrag.zusatz) {
          const info = document.createElement('span');
          info.textContent = eintrag.zusatz;
          name.append(info);
        }
        link.append(name);
        link.insertAdjacentHTML('beforeend','<span aria-hidden="true" class="arrow">→</span>');
        wahl.append(link);
      }
      wahl.hidden = false;
    }
    document.documentElement.classList.remove('bereich-laedt');
    return;
  }
  portal.remove();
  for (const t of templates) t.replaceWith(t.content);
  by('lk-auftragsplatz').replaceWith(by('lernauftraege'));
  const {module} = register.lk;
  by('modul01').href = module['01'] + 'index.html#start';
  by('modul02').href = module['02'] + 'index.html';
  function kachelFreigeben(id,zugang) {
    const kachel = by('modul' + id);
    const fokus = location.hash === '#' + kachel.id;
    if (fokus) kachel.tabIndex = -1;
    if (!zugang.aktiv) {
      kachel.querySelector('.sperrstatus').insertAdjacentHTML('afterbegin', kurszugang.schloss + ' ');
      if (fokus) kachel.focus();
      return;
    }
    const link = document.createElement('a');
    link.className = 'tile';
    link.id = kachel.id;
    link.href = module[id] + 'index.html';
    link.append(kachel.querySelector('.over'), kachel.querySelector('h3'));
    link.append(document.createElement('span'));
    link.lastChild.className = 'go';
    link.lastChild.textContent = zugang.status;
    if (zugang.status !== 'Offen') link.lastChild.classList.add('teilweise');
    kachel.replaceWith(link);
    if (fokus) link.focus();
  }
  kurszugang.modul00.then(z=>kachelFreigeben('00',z));
  kurszugang.modul03.then(z=>kachelFreigeben('03',z));
  navigation(true);

  function navigation(lk) {
    // Die alten LK-Anker bleiben für Lesezeichen reserviert.
    const start = lk ? '#startseite' : '#startinhalt';
    const module = lk ? '#themenmodule' : '#fachmodule';
    const liste = lk ? '#lernauftraege' : '#auftraege';
    const einzel = lk ? '#auftrag-' : '#lernauftrag-';
    const nav = by('hauptmenue');
    const links = nav.querySelectorAll('a');
    const auftraege = by('lernauftraege');
    const zurueck = document.querySelector('.rueckweg');
    if (!lk) {
      links[0].href = zurueck.href = start;
      links[1].href = module;
      links[2].href = liste;
      links[1].hidden = !by('fachmodule');
      links[2].hidden = !auftraege;
      zurueck.textContent = '← Zurück zur Übersicht';
      if (auftraege) auftraege.before(zurueck);
    }
    document.querySelector('.skip').onclick = event => {
      event.preventDefault();
      by('inhalt').focus();
    };
    // Die Formulare bleiben beim Wechsel mitsamt ihren Eingaben erhalten.
    function seite(sprung) {
      const hash = location.hash;
      const lernen = hash === module || (lk && /^#(grundlagen|gleichgewichte|naturstoffe|modul0[0-5])$/.test(hash));
      const auftrag = !!auftraege && (hash === liste || hash === liste + '-archiv' || hash.startsWith(einzel));
      const ziel = auftrag ? liste : lernen ? module : start;
      by('startinhalt').hidden = auftrag;
      if (auftraege) auftraege.hidden = !auftrag;
      zurueck.hidden = !auftrag;
      for (const link of links) {
        if (link.hash === ziel) link.setAttribute('aria-current','page');
        else link.removeAttribute('aria-current');
      }
      if (!sprung || hash.startsWith(einzel)) return;
      if (hash === start || !hash) {
        by('inhalt').focus({preventScroll:true});
        window.scrollTo(0,0);
      } else if (lernen || hash === '#tageselement') {
        const abschnitt = by(hash.slice(1));
        if (!abschnitt) return;
        abschnitt.tabIndex = -1;
        abschnitt.focus({preventScroll:true});
        abschnitt.scrollIntoView({block:'start'});
      }
    }
    seite(false);
    window.addEventListener('hashchange', () => seite(true));
    nav.addEventListener('click', event => {
      const link = event.target.closest('a');
      if (link && link.hash === location.hash && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
        event.preventDefault();
        seite(true);
        if (link.hash === liste && auftraege) {
          auftraege.focus({preventScroll:true});
          zurueck.scrollIntoView({block:'start'});
        }
      }
    });
  }
})();
