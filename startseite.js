(() => {
  'use strict';
  const by = id => document.getElementById(id);
  const {aktiv, register, waehlen} = SommerChemBereiche;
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
    wechsel.closest(".photo-cover").after(box);
    document.querySelector('.photo-cover p').textContent = 'Hier findest du deine Fachmodule und die Freigaben für jedes Kapitel.';
    const fach = await kurszugang.fach;
    laden.remove();
    const weiter = fach.fortsetzen();
    if (weiter) element(box,'a','Fortsetzen · ' + weiter.titel + ' →').href = weiter.href;
    for (const m of fach.module) {
      const karte = element(box,'section','');
      karte.className = 'startkarte';
      const kopf = element(karte,'div','');
      kopf.className = 'startzeile';
      element(kopf,'span','Modul ' + m.id).className = 'rubrik';
      element(kopf,'strong',m.status);
      element(karte,'h2',m.titel);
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
  if (aktiv !== 'lk') {
    const stand = by('ml-open');
    for (const t of templates) t.remove();
    by('hauptmenue').remove();
    by('menue').remove();
    by('werkzeuge').querySelector('a').remove();
    document.querySelector('.foot').remove();
    const bereich = register[aktiv];
    const titel = bereich?.titel || 'Lernbereich wählen';
    document.title = 'SommerChem · ' + titel;
    document.querySelector('.brand').href = '?bereich=auswahl';
    document.querySelector('.brand small').textContent = bereich?.titel || 'Chemie';
    document.querySelector('.photo-cover .over').textContent = bereich?.zusatz || 'SommerChem';
    document.querySelector('.photo-cover h1').textContent = titel;
    document.querySelector('.photo-cover p').textContent = bereich?.hinweis ||
      'Wähle deinen Lernbereich. Du kannst ihn jederzeit wechseln.';
    if (!bereich?.auftraege) by('lernauftraege').remove();
    if (bereich) {
      fachmodule(bereich);
      stand.disabled = true;
      stand.className = 'bereich-stand';
      wechsel.before(stand);
      by('ml-title').textContent = 'Mein Lernstand · ' + titel;
      by('ml-stats').hidden = by('ml-items').hidden = true;
    } else {
      const start = by('startinhalt');
      start.replaceChildren(portal.content);
      start.id = 'portal';
      document.title = 'SommerChem · Startseite';
      const nav = document.createElement('nav');
      nav.id = 'portal-nav';
      nav.setAttribute('aria-label','Direktzugriff');
      nav.innerHTML = '<a href="#lernen">Lernbereiche</a><button type="button" data-labor>Labore</button><a href="?bereich=lk#entdecken">Periodensystem</a>';
      by('werkzeuge').before(nav);
      const dialog = start.querySelector('dialog');
      for (const b of document.querySelectorAll('[data-labor]')) b.onclick = () => dialog.showModal();
      dialog.querySelector('button').onclick = () => dialog.close();
      try {
        void localStorage.length;
      } catch {
        const warnung = document.createElement('p');
        start.before(warnung);
        warnung.textContent = 'Der Browser sperrt den Speicher. Du kannst einen Bereich öffnen. Kopiere deine Eingaben vor dem Verlassen.';
      }

      for (const [id, eintrag] of Object.entries(register)) {
        const link = document.createElement('a');
        link.className = 'area';
        link.href = '?bereich=' + id;
        const name = document.createElement('strong');
        name.textContent = eintrag.titel;
        if (eintrag.zusatz) {
          const info = document.createElement('span');
          info.textContent = eintrag.zusatz;
          name.append(info);
        }
        link.append(name);
        link.insertAdjacentHTML('beforeend','<span aria-hidden="true" class="arrow">→</span>');
        link.addEventListener('click', event => {
          if (!event.defaultPrevented && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && !waehlen(id)) {
            link.href = '?bereich=' + id + '&wahl=temporär';
          }
        });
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
  const menu = by('menue'), nav = by('hauptmenue');
  const klein = matchMedia('(max-width: 960px)');
  function schalten(offen) {
    menu.setAttribute('aria-expanded', String(offen));
    nav.hidden = klein.matches && !offen;
  }
  schalten(false);
  klein.addEventListener('change', () => schalten(false));
  menu.onclick = () => {
    schalten(nav.hidden);
    if (!nav.hidden) nav.querySelector('a').focus();
  };
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && klein.matches && !nav.hidden) {
      schalten(false);
      menu.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) schalten(false);
  });
  document.addEventListener('focusin', event => {
    if (!nav.contains(event.target) && event.target !== menu) schalten(false);
  });
  document.querySelector('.skip').onclick = event => {
    event.preventDefault();
    by('inhalt').focus();
  };
  // Die Auftragsformulare bleiben beim Ansichtswechsel mitsamt ihren Eingaben erhalten.
  const auftraege = by('lernauftraege'), entdecken = by('entdecken');
  const zurueck = document.querySelector('.rueckweg');
  function seite(sprung) {
    const hash = location.hash;
    const lernen = /^#(themenmodule|grundlagen|gleichgewichte|naturstoffe|modul0[0-5])$/.test(hash);
    const auftrag = hash === '#lernauftraege' || hash === '#lernauftraege-archiv' || hash.startsWith('#auftrag-');
    const element = hash === '#entdecken';
    const ziel = auftrag ? '#lernauftraege' : element ? '#entdecken' : lernen ? '#themenmodule' : '#startseite';
    by('startinhalt').hidden = auftrag || element;
    auftraege.hidden = !auftrag;
    entdecken.hidden = !element;
    zurueck.hidden = !auftrag && !element;
    for (const link of nav.querySelectorAll('a')) {
      if (link.hash === ziel) link.setAttribute('aria-current','page');
      else link.removeAttribute('aria-current');
    }
    schalten(false);
    if (!sprung || hash.startsWith('#auftrag-')) return;
    if (hash === '#startseite' || !hash) {
      by('inhalt').focus({preventScroll:true});
      window.scrollTo(0,0);
    } else if (element || lernen || hash === '#tageselement') {
      const abschnitt = by(hash.slice(1));
      if (!abschnitt) return;
      abschnitt.tabIndex = -1;
      abschnitt.focus({preventScroll:true});
      (element ? zurueck : abschnitt).scrollIntoView({block:'start'});
    }
  }
  seite(false);
  window.addEventListener('hashchange', () => seite(true));
  nav.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (link && link.hash === location.hash && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
      event.preventDefault();
      seite(true);
      if (link.hash === '#lernauftraege') {
        auftraege.focus({preventScroll:true});
        zurueck.scrollIntoView({block:'start'});
      }
    }
  });
})();
