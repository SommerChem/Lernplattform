(() => {
  'use strict';
  const mini = document.getElementById('tageselement');
  const karte = document.querySelector('#entdecken .portraet');
  const elemente = window.SommerChemElemente;
  if (!mini || !karte || !elemente?.length) return;

  // Nur die lokale Sichtbarkeit merken, auch bei gesperrtem Speicher bedienbar.
  const key = 'sommerchem.tageselement.ausgeblendet';
  let verborgen = false;
  try { verborgen = localStorage.getItem(key) === '1'; } catch {}
  const zone = 'Europe/Berlin';
  const kalender = new Intl.DateTimeFormat('de-DE', {
    timeZone:zone, year:'numeric', month:'numeric', day:'numeric',
    hour:'2-digit', minute:'2-digit', second:'2-digit', hourCycle:'h23'
  });
  const datum = new Intl.DateTimeFormat('de-DE', { timeZone:zone, day:'numeric', month:'long' });
  let tag, heute, auswahl, titel, timer;

  function aktualisieren() {
    const jetzt = new Date();
    const d = Object.fromEntries(kalender.formatToParts(jetzt).map(p => [p.type, Number(p.value)]));
    // Kalenderdaten zählen, unabhängig von 23- oder 25-Stunden-Tagen.
    const nummer = (Date.UTC(d.year,d.month-1,d.day)-Date.UTC(2026,11,27))/86400000;
    if (nummer !== tag) {
      const folgen = !auswahl || auswahl === heute;
      tag = nummer;
      titel = datum.format(jetzt);
      heute = elemente[(tag % elemente.length + elemente.length) % elemente.length];
      tageskarte();
      waehlen(folgen ? heute : auswahl);
    }
    clearTimeout(timer);
    // Stündlich neu abgleichen, damit auch die Zeitumstellung erfasst wird.
    const rest = 3600000 - (d.minute*60+d.second)*1000 - jetzt.getMilliseconds();
    timer = setTimeout(aktualisieren,rest + 40);
  }

  function anzeigen(neu) {
    verborgen = !neu;
    try {
      if (verborgen) localStorage.setItem(key,'1');
      else localStorage.removeItem(key);
    } catch {}
    tageskarte();
    mini.querySelector(verborgen ? 'button' : 'h2').focus({preventScroll:true});
  }

  function tageskarte() {
    mini.hidden = false;
    finden('.ps-links a').textContent = verborgen ? 'Zur ausgeblendeten Tageskarte' : 'Zur Tageskarte';
    mini.classList.toggle('verborgen', verborgen);
    if (verborgen) {
      mini.innerHTML = '<button type="button" class="et-ein">＋ Element des Tages einblenden</button>';
      mini.firstElementChild.onclick = () => anzeigen(true);
      return;
    }
    mini.innerHTML = `
      <div class="et-motiv">
        <img src="Elemente/${heute.symbol}.jpg" alt="${heute.bild}" width="619" height="410">
        <div class="et-symbol"><span aria-label="Ordnungszahl ${heute.nr}">${heute.nr}</span>${heute.symbol}</div>
        <button type="button" class="et-aus" title="Element des Tages ausblenden" aria-label="Element des Tages ausblenden">×</button>
      </div>
      <div class="et-text">
        <div class="rubrik">
          <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="12" rx="5" ry="12" transform="rotate(45 12 12)"/><ellipse cx="12" cy="12" rx="5" ry="12" transform="rotate(-45 12 12)"/><circle cx="12" cy="12" r="1"/></svg>
          Element des Tages · ${titel}
        </div>
        <h2 tabindex="-1">${heute.name}</h2>
        <p>${heute.frage}</p>
        <a href="#entdecken">Auflösung und Steckbrief →</a>
      </div>`;
    mini.querySelector('a').onclick = ev => {
      if (!ev.ctrlKey && !ev.shiftKey && !ev.metaKey && !ev.altKey) direkt = true;
    };
    mini.querySelector('.et-aus').onclick = () => anzeigen(false);
  }

  const alle = window.SommerChemPSE;
  const finden = sel => document.querySelector('#entdecken '+sel);
  const aktuell = finden('#ps-aktuell'), raster = finden('#ps-felder');
  const periode = finden('#ps-periode'), tagKnopf = finden('#ps-heute');
  const suche = finden('#ps-input'), liste = finden('#ps-list'), reset = finden('#ps-reset');
  const klein = matchMedia('(max-width: 979px)');
  const felder = new Map();
  let direkt = false;

  // Eigene Vektorgrafik, unabhängig von Schrift und Emoji-Darstellung.
  const warnzeichen = `<svg class="ps-strahlung" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
    <circle cx="12" cy="12" r="2.15"/>
    <path d="M1 12a11 11 0 0 1 5.5-9.526L10.25 8.97A3.5 3.5 0 0 0 8.5 12ZM17.5 2.474A11 11 0 0 1 23 12h-7.5a3.5 3.5 0 0 0-1.75-3.03ZM17.5 21.526a11 11 0 0 1-11 0l3.75-6.496a3.5 3.5 0 0 0 3.5 0Z"/>
  </svg>`;
  finden('#ps-radio').insertAdjacentHTML('afterbegin',warnzeichen);
  function datenText(e) {
    return e.stoff+', '+(e.en ? 'Elektronegativität '+e.en : 'keine EN-Angabe im IQB')+
      (e.radioaktiv ? ', radioaktiv, kein stabiles Isotop bekannt' : '');
  }
  function kachel(b,e) {
    b.dataset.stoff = e.klasse;
    b.innerHTML = `<small>${e.nr}</small><b>${e.symbol}</b><span class="ps-en">${e.en || '–'}</span>
      <i aria-hidden="true"></i>${e.radioaktiv ? warnzeichen : ''}`;
  }
  const gruppen = window.SommerChemHauptgruppen;
  const nachSpalte = new Map(gruppen.map(g => [g.nr,g]));
  const leiste = finden('#ps-gruppen'), dialog = finden('#ps-gruppeninfo');
  let ursprung, offen;
  function hauptgruppe(index) {
    offen = (index + gruppen.length) % gruppen.length;
    const g = gruppen[offen], zahl = offen+1;
    finden('#hg-nummer').textContent = g.roemisch+'. Hauptgruppe · Gruppe '+g.nr;
    finden('#hg-name').textContent = g.name;
    finden('#hg-elektronen').textContent = zahl===8 ? '8 Außenelektronen, bei Helium 2' :
      zahl+(zahl===1 ? ' Außenelektron' : ' Außenelektronen');
    finden('#hg-text').textContent = g.info;
    finden('#hg-merkpunkt').textContent = g.merkpunkt;
    finden('#hg-beispiel').textContent = g.beispiel;
    finden('#hg-uebersicht').textContent = 'Elemente der Gruppe '+g.nr;
    const zeile = finden('#hg-elemente');
    zeile.replaceChildren();
    for (const e of alle.filter(e => e.gruppe === g.nr)) {
      const knopf = document.createElement('button');
      knopf.type = 'button';
      knopf.dataset.z = e.nr;
      knopf.title = e.name+' · '+datenText(e);
      knopf.setAttribute('aria-label', e.name+' im Periodensystem auswählen, '+e.symbol+', Ordnungszahl '+e.nr+', '+datenText(e));
      kachel(knopf,e);
      knopf.onclick = () => {
        dialog.close();
        waehlen(e);
        felder.get(e).focus({preventScroll:true});
        aktuell.scrollIntoView({block:'nearest'});
      };
      zeile.append(knopf);
    }
    const vor = gruppen[(offen+7)%8], nach = gruppen[(offen+1)%8];
    finden('#hg-vor').textContent = '← '+vor.roemisch+'. HG';
    finden('#hg-nach').textContent = nach.roemisch+'. HG →';
    finden('#hg-vor').setAttribute('aria-label','Vorherige Hauptgruppe, '+vor.name);
    finden('#hg-nach').setAttribute('aria-label','Nächste Hauptgruppe, '+nach.name);
    dialog.scrollTop = 0;
  }
  gruppen.forEach((g,index) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.style.setProperty('--spalte',g.nr+1);
    b.dataset.gruppe = g.nr;
    b.textContent = g.roemisch;
    b.title = g.roemisch+'. Hauptgruppe · '+g.name;
    b.setAttribute('aria-label',(index+1)+'. Hauptgruppe, '+g.name+', Gruppe '+g.nr);
    b.setAttribute('aria-haspopup','dialog');
    b.setAttribute('aria-controls','ps-gruppeninfo');
    b.onclick = () => {
      ursprung = b;
      hauptgruppe(index);
      dialog.showModal();
      finden('#hg-schliessen').focus({preventScroll:true});
    };
    leiste.append(b);
  });
  const gruppentasten = [...leiste.querySelectorAll('button')];
  function gruppenFokus(ziel) {
    for (const b of gruppentasten) b.tabIndex = b === ziel ? 0 : -1;
  }
  leiste.onkeydown = ev => {
    if (!['ArrowRight','ArrowLeft','ArrowUp','ArrowDown','Home','End'].includes(ev.key)
        || ev.metaKey || ev.ctrlKey || ev.altKey) return;
    ev.preventDefault();
    const i = gruppentasten.indexOf(ev.target);
    const schritt = gruppentasten[4].offsetTop !== gruppentasten[0].offsetTop ? 4 : 1;
    const delta = {ArrowRight:1,ArrowLeft:-1,ArrowDown:schritt,ArrowUp:-schritt};
    const ziel = gruppentasten[ev.key === 'Home' ? 0 : ev.key === 'End' ? 7 : (i+delta[ev.key]+8)%8];
    gruppenFokus(ziel);
    ziel.focus();
  };
  finden('#hg-vor').onclick = () => hauptgruppe(offen-1);
  finden('#hg-nach').onclick = () => hauptgruppe(offen+1);
  function zurGruppe() {
    dialog.close();
    gruppenFokus(ursprung);
    ursprung.focus({preventScroll:true});
  }
  finden('#hg-schliessen').onclick = zurGruppe;
  dialog.oncancel = ev => {ev.preventDefault(); zurGruppe();};
  dialog.onclick = ev => {
    const r = dialog.getBoundingClientRect();
    if (ev.target === dialog && (ev.clientX<r.left || ev.clientX>r.right || ev.clientY<r.top || ev.clientY>r.bottom)) zurGruppe();
  };
  window.addEventListener('hashchange', () => { if (dialog.open) dialog.close(); });

  function platz(e) {
    const hg = nachSpalte.get(e.gruppe);
    return e.periode+'. Periode · '+(e.gruppe ? 'Gruppe '+e.gruppe+(hg ? ' ('+hg.roemisch+')' : '') : e.reihe);
  }
  function position(e) {
    // Die Spalten unter dem Hauptfeld sind Zeichenpositionen, keine Gruppen.
    return e.gruppe ? [e.periode,e.gruppe] :
      [e.periode+2,e.nr-(e.periode === 6 ? 54 : 86)];
  }
  function achse(text,row,col,span=1) {
    const label = document.createElement('span');
    label.setAttribute('aria-hidden','true');
    label.className = 'ps-achse';
    label.style.gridArea = row+' / '+col+' / auto / span '+span;
    label.textContent = text;
    raster.append(label);
  }
  for (let i=1;i<=18;i++) achse(i,1,i+1);
  for (let i=1;i<=7;i++) {
    achse(i,i+1,1);
    const reihe = alle.filter(e => e.periode === i);
    periode.add(new Option(i+'  ·  '+reihe[0].symbol+' – '+reihe[reihe.length-1].symbol,i));
  }
  achse('6 · Lanthanoide',10,1,4);
  achse('7 · Actinoide',11,1,4);
  for (const e of alle) {
    const [y,x] = position(e);
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'ps-zelle';
    b.dataset.nr = e.nr;
    b.style.gridArea = (y+(e.gruppe?1:2))+' / '+(x+1);
    kachel(b,e);
    b.onclick = () => {
      waehlen(e);
      if (aktuell.getBoundingClientRect().top < 0) aktuell.scrollIntoView({block:'start'});
    };
    b.onfocus = () => einstieg(e);
    felder.set(e,b);
    raster.append(b);
  }
  function einstieg(ziel) {
    for (const [e,b] of felder) b.tabIndex = e === ziel ? 0 : -1;
  }
  function anzeigenPeriode() {
    const aktiv = document.activeElement;
    for (const [e,b] of felder) b.hidden = klein.matches && e.periode !== +periode.value;
    const ziel = felder.get(auswahl).hidden ? alle.find(e => !felder.get(e).hidden) : auswahl;
    einstieg(ziel);
    if (raster.contains(aktiv) && aktiv.hidden) felder.get(ziel).focus();
  }
  periode.onchange = () => {
    // Die Einzelansicht zeigt immer eine Auswahl aus der sichtbaren Periode.
    waehlen(alle.find(e => e.periode === +periode.value));
  };
  klein.addEventListener('change', () => {
    periode.value = auswahl.periode;
    anzeigenPeriode();
  });
  raster.onkeydown = ev => {
    const k = ev.key, b = ev.target;
    if (!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(k) ||
        ev.altKey || ev.metaKey || ev.ctrlKey || !b.dataset.nr) return;
    ev.preventDefault();
    const sichtbar = alle.filter(e => !felder.get(e).hidden);
    const e = alle[+b.dataset.nr-1], index = sichtbar.indexOf(e);
    let ziel;
    if (k === 'Home') ziel = sichtbar[0];
    else if (k === 'End') ziel = sichtbar[sichtbar.length-1];
    else if (k === 'ArrowLeft' || k === 'ArrowRight')
      ziel = sichtbar[index+(k === 'ArrowLeft' ? -1 : 1)];
    else {
      const richtung = k === 'ArrowUp' ? -1 : 1;
      if (klein.matches) {
        const spalten = getComputedStyle(raster).gridTemplateColumns.split(' ').length;
        ziel = sichtbar[index+richtung*spalten];
      } else {
        const [y,x] = position(e);
        const kandidaten = sichtbar.filter(a => {
          const [r,c] = position(a);
          return c === x && (r-y)*richtung > 0;
        });
        kandidaten.sort((a,b) => richtung*(position(a)[0]-position(b)[0]));
        ziel = kandidaten[0];
      }
    }
    if (ziel) felder.get(ziel).focus();
  };

  function zumPortraet() {
    karte.querySelector('h2').focus({preventScroll:true});
    karte.scrollIntoView({block:'start'});
  }
  function portraet(e) {
    karte.hidden = !e.frage;
    karte.replaceChildren();
    if (!e.frage) return;
    karte.innerHTML = `
      <div class="ps-story">
        ${e.bild ? `<img src="Elemente/${e.symbol}.jpg" alt="${e.bild}" width="619" height="410">` : ''}
        <div>
          <div class="rubrik">${e === heute ? 'Element des Tages · '+titel : 'Porträt'} · ${e.name}</div>
          <h2 tabindex="-1">${e.frage}</h2>
          <p id="et-antwort">${e.antwort}</p>
          <button type="button" class="ps-zum-pse">↑ Zum Periodensystem</button>
        </div>
      </div>
      <details id="et-steckbrief" open>
        <summary>Steckbrief · ${e.name}</summary>
        <div class="ps-fakten">
          <div><h3>Elementgruppe</h3><p>${e.gruppe ? e.familie+' · ' : ''}${platz(e)}</p></div>
          ${e.konfiguration ? `<div><h3>Elektronenkonfiguration</h3><p>${e.konfiguration}</p><small>Neutrales Atom im Grundzustand</small></div>` : ''}
          <div><h3>Besonderheit</h3><p>${e.merkmal}</p></div>
          <div><h3>Vorkommen</h3><p>${e.vorkommen}</p></div>
          <div><h3>Verwendung</h3><p>${e.nutzung}</p></div>
          <div><h3>Schon gewusst?</h3><p>${e.fakt}</p></div>
        </div>
      </details>`;
    karte.querySelector('button').onclick = () => {
      periode.value = e.periode;
      anzeigenPeriode();
      felder.get(e).focus({preventScroll:true});
      finden('.ps-top').scrollIntoView({block:'start'});
    };
  }
  function waehlen(e) {
    schliessen(true);
    auswahl = e;
    let passend;
    for (const b of gruppentasten) {
      if (+b.dataset.gruppe === e.gruppe) {
        b.setAttribute('aria-current','true');
        passend = b;
      } else b.removeAttribute('aria-current');
    }
    gruppenFokus(passend || gruppentasten[0]);
    periode.value = e.periode;
    anzeigenPeriode();
    tagKnopf.textContent = '★ Heute · '+heute.symbol;
    tagKnopf.setAttribute('aria-label','Zum Element des Tages, '+heute.name);
    for (const [a,b] of felder) {
      b.setAttribute('aria-pressed',String(a === e));
      const extra = ', '+datenText(a)+(a === heute ? ', heute' : '');
      b.setAttribute('aria-label',a.nr+' '+a.symbol+', '+a.name+', '+platz(a)+extra);
      b.title = a.name+' · '+platz(a)+extra;
      b.querySelector('i').textContent = a === heute ? '★' : '';
    }
    const label = e.nr >= 104 ? 'Massenzahl' : e.isotop ? 'Isotopenmasse ('+e.symbol+'‑'+Math.round(Number(e.masse.replace(',','.')))+')' : 'Mittlere Atommasse';
    const wert = e.nr >= 104 ? e.masse : e.masse+' u';
    aktuell.innerHTML = `
      <div class="ps-symbol"><small aria-label="Ordnungszahl ${e.nr}">${e.nr}</small>${e.symbol}</div>
      <div class="ps-info">
        <h2>${e.name}</h2>
        <p>${platz(e)}</p>
        <p class="ps-eigenschaft">${e.stoff} ${e.klasse.includes('-') ? '' : '· '}<strong>${e.en ? 'EN '+e.en : 'EN –'}</strong></p>
        ${e.radioaktiv ? '<p class="ps-kern">'+warnzeichen+' Radioaktiv · kein stabiles Isotop bekannt</p>' : ''}
        <p>${label} <strong>${wert}</strong></p>
        ${e.frage ? '<button type="button">Frage &amp; Auflösung ↓</button>' : ''}
      </div>
      ${e.bild ? '<img alt="" src="Elemente/'+e.symbol+'.jpg">' : ''}`;
    if (e.frage) aktuell.querySelector('button').onclick = zumPortraet;
    portraet(e);
  }
  tagKnopf.onclick = () => {
    waehlen(heute);
    aktuell.querySelector('button').focus({preventScroll:true});
  };

  // Exakte Symbole zuerst, danach Namensanfänge und enthaltene Zeichenfolgen.
  const norm = s => s.trim().toLowerCase().replaceAll('ä','ae').replaceAll('ö','oe').replaceAll('ü','ue');
  const varianten = {14:'silizium',20:'kalzium',27:'kobalt',40:'zirkonium',53:'jod',55:'cesium',83:'wismut',91:'protaktinium'};
  let treffer = [], aktiv = -1;
  function schliessen(leeren) {
    if (leeren) suche.value = '';
    reset.hidden = !suche.value;
    liste.parentElement.hidden = true;
    suche.setAttribute('aria-expanded','false');
    suche.removeAttribute('aria-activedescendant');
    finden('#ps-status').textContent = '';
    treffer = [];
    aktiv = -1;
  }
  function markieren(i) {
    aktiv = i;
    for (const option of liste.children) option.setAttribute('aria-selected',String(+option.dataset.index === i));
    if (i<0) return suche.removeAttribute('aria-activedescendant');
    const ziel = liste.children[i];
    suche.setAttribute('aria-activedescendant',ziel.id);
    ziel.scrollIntoView({block:'nearest'});
  }
  function filtern() {
    const q = norm(suche.value);
    if (!q) return schliessen(true);
    reset.hidden = false;
    function rang(e) {
      if (/^\d+$/.test(q)) return e.nr === Number(q) ? 0 : 9;
      const namen = [norm(e.name),varianten[e.nr]].filter(Boolean);
      return norm(e.symbol) === q || namen.includes(q) ? 0 :
        namen.some(n => n.startsWith(q)) ? 1 : norm(e.symbol).startsWith(q) ? 2 :
        namen.some(n => n.includes(q)) ? 3 : 9;
    }
    treffer = alle.filter(e => rang(e)<9).sort((a,b) => rang(a)-rang(b));
    liste.replaceChildren();
    treffer.forEach((e,i) => {
      const option = document.createElement('div');
      option.id = 'ps-option-'+i;
      option.setAttribute('role','option');
      option.dataset.index = i;
      option.innerHTML = '<span>'+e.nr+'</span><b>'+e.symbol+'</b>'+e.name;
      option.onmousedown = ev => ev.preventDefault();
      option.onclick = () => { suche.focus({preventScroll:true}); waehlen(e); };
      liste.append(option);
    });
    suche.setAttribute('aria-expanded','true');
    liste.parentElement.hidden = false;
    finden('#ps-leer').hidden = !!treffer.length;
    finden('#ps-status').textContent = treffer.length ? treffer.length+' Treffer' : finden('#ps-leer').textContent;
    liste.scrollTop = 0;
    markieren(treffer.length ? 0 : -1);
  }
  suche.oninput = filtern;
  suche.onclick = () => { if (suche.value && liste.parentElement.hidden) filtern(); };
  suche.onkeydown = ev => {
    if (ev.isComposing) return;
    if (ev.key === 'Escape') { schliessen(true); return; }
    if (ev.key === 'Tab') { schliessen(false); return; }
    if (!['ArrowDown','ArrowUp','Enter'].includes(ev.key)) return;
    ev.preventDefault();
    if (liste.parentElement.hidden) filtern();
    if (!treffer.length) return;
    if (ev.key === 'Enter') waehlen(treffer[aktiv]);
    else markieren((aktiv+(ev.key === 'ArrowDown'?1:-1)+treffer.length)%treffer.length);
  };
  reset.onclick = () => { schliessen(true); suche.focus(); };
  for (const event of ['pointerdown','focusin']) document.addEventListener(event,ev => {
    if (!liste.parentElement.hidden && !ev.target.closest('.ps-suche')) schliessen(false);
  });
  window.addEventListener('hashchange', () => {
    schliessen(true);
    if (location.hash === '#entdecken') {
      waehlen(heute);
      if (direkt) zumPortraet();
    }
    direkt = false;
  });
  aktualisieren();
  window.addEventListener('pageshow',aktualisieren);
  document.addEventListener('visibilitychange',() => { if (!document.hidden) aktualisieren(); });
})();
