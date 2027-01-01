(() => {
  'use strict';
  const mini = document.getElementById('tageselement');
  const karte = document.querySelector('#entdecken .portraet');
  const elemente = window.SommerChemElemente;
  const portal = document.querySelector('#portal .daily');
  if ((!portal && (!mini || !karte)) || !elemente?.length) return;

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
      if (portal) {
        const foto = window.SommerChemFotos[heute.symbol];
        const bild = portal.querySelector('img');
        bild.src = 'Elemente/' + heute.symbol + '.jpg';
        bild.alt = heute.bild;
        portal.querySelector('.symbol').innerHTML = '<small>' + heute.nr + '</small>' + heute.symbol;
        portal.querySelector('h2').textContent = heute.name;
        portal.querySelector('p').textContent = heute.frage;
        for (const [id,label,url] of [['quelle',foto.author,foto.source],['lizenz',foto.license,foto.licenseUrl]]) {
          const a = portal.querySelector('#' + id);
          a.textContent = label;
          a.href = url;
        }
      } else {
        tageskarte();
        waehlen(folgen ? heute : auswahl);
      }
    }
    clearTimeout(timer);
    // Stündlich neu abgleichen, damit auch die Zeitumstellung erfasst wird.
    const rest = 3600000 - (d.minute*60+d.second)*1000 - jetzt.getMilliseconds();
    timer = setTimeout(aktualisieren,rest + 40);
  }

  function starten() {
    aktualisieren();
    window.addEventListener('pageshow',aktualisieren);
    document.addEventListener('visibilitychange',() => { if (!document.hidden) aktualisieren(); });
  }
  if (portal) return starten();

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
  function massenText(e) {
    return e.nr >= 104 ? 'Massenzahl '+e.masse :
      (e.isotop ? 'Isotopenmasse ' : 'Mittlere Atommasse ')+e.masse+' u';
  }
  function datenText(e) {
    return e.stoff+', '+(e.en ? 'Elektronegativität '+e.en : 'keine EN-Angabe im IQB')+
      (e.radioaktiv ? ', radioaktiv, kein stabiles Isotop bekannt' : '');
  }
  function kachel(b,e) {
    b.dataset.stoff = e.klasse;
    const masse = e.nr >= 104 ? '['+e.masse+']' : e.masse+(e.isotop ? '*' : '');
    b.innerHTML = `<small>${e.nr}</small><b>${e.symbol}</b><span class="ps-masse">${masse}</span><span class="ps-en">${e.en || '–'}</span>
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
    periode.add(new Option(i+'. Periode · '+reihe[0].symbol+'–'+reihe[reihe.length-1].symbol,i));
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
  // Gleiche Positionen wie im Hauptfeld. Die beiden ausgelagerten Zeilen
  // wählen ebenfalls Periode 6 bzw. 7 und behalten ihre eigene Beschriftung.
  const plan = finden('#ps-plan'), gesamt = finden('#ps-gesamt');
  const grafik = finden('#ps-grafik'), kleinbild = finden('#ps-mini');
  const zeilen = [], marken = new Map(), plandaten = new Map();
  function wechsle(p) {
    if (p !== auswahl.periode && p >= 1 && p <= 7) waehlen(alle.find(e => e.periode === p));
  }
  for (let i=1;i<=9;i++) {
    const p = i>7 ? i-2 : i;
    const b = document.createElement('button');
    b.type = 'button';
    b.dataset.periode = p;
    b.setAttribute('aria-label',p+'. Periode'+(i===8?', Lanthanoide':i===9?', Actinoide':''));
    b.innerHTML = '<strong>'+p+'</strong>';
    b.onclick = () => wechsle(p);
    kleinbild.append(b);
    zeilen.push(b);
    const nummer = document.createElement('strong');
    nummer.style.gridArea = (i+1)+' / 1';
    nummer.textContent = p;
    finden('#ps-zeilennummern').append(nummer);
  }
  for (let i=1;i<=18;i++) {
    const gruppe = document.createElement('small');
    gruppe.style.gridArea = '1 / '+i;
    gruppe.textContent = i;
    gesamt.append(gruppe);
  }
  for (const e of alle) {
    const [y,x] = position(e);
    const symbol = document.createElement('span');
    symbol.dataset.stoff = e.klasse;
    symbol.style.gridColumn = x+1;
    symbol.textContent = e.symbol;
    zeilen[y-1].append(symbol);
    marken.set(e,symbol);
    const ziel = document.createElement('button');
    ziel.type = 'button';
    ziel.style.gridArea = (y+1)+' / '+x;
    ziel.dataset.stoff = e.klasse;
    ziel.setAttribute('aria-label',e.name+', '+platz(e));
    ziel.innerHTML = '<small>'+e.nr+'</small><b>'+e.symbol+'</b>';
    ziel.onclick = () => {
      plan.close();
      waehlen(e);
      felder.get(e).focus({preventScroll:true});
      aktuell.scrollIntoView({block:'nearest'});
    };
    gesamt.append(ziel);
    plandaten.set(e,ziel);
  }
  function markierePeriode(e) {
    for (const b of zeilen) b.setAttribute('aria-pressed',String(+b.dataset.periode === e.periode));
    for (const [a,m] of marken) {
      m.classList.toggle('ps-markiert',a === e);
      plandaten.get(a).setAttribute('aria-pressed',String(a === e));
    }
    finden('#ps-zurueck').disabled = e.periode === 1;
    finden('#ps-weiter').disabled = e.periode === 7;
  }
  finden('#ps-zurueck').onclick = () => wechsle(auswahl.periode-1);
  finden('#ps-weiter').onclick = () => wechsle(auswahl.periode+1);
  // Immer ganze Spalten zeigen, auch wenn sich die Geräteausrichtung ändert.
  function planBreite() {
    const platz = gesamt.parentElement.clientWidth;
    const anzahl = Math.max(1,Math.min(18,Math.floor((platz-6)/48)));
    gesamt.style.width = (6+18*(platz-6)/anzahl)+'px';
  }
  window.addEventListener('resize',() => { if (plan.open) planBreite(); });
  finden('#ps-gross').onclick = () => {
    plan.showModal();
    planBreite();
    const ziel = plandaten.get(auswahl);
    ziel.focus({preventScroll:true});
    ziel.scrollIntoView({inline:'center',block:'center'});
  };
  for (const d of [plan,grafik,finden('#ps-lichtbox'),finden('#ps-vergleich')]) {
    d.querySelector('button').onclick = () => d.close();
    d.onclick = ev => {
      if (ev.target !== d) return;
      const r = d.getBoundingClientRect();
      if (ev.clientX<r.left || ev.clientX>r.right || ev.clientY<r.top || ev.clientY>r.bottom) d.close();
    };
    window.addEventListener('hashchange',() => { if (d.open) d.close(); });
  }
  const modusKey = 'sommerchem.pse.ansicht';
  const kompakt = finden('#ps-kompakt'), erweitert = finden('#ps-erweitert');
  let mitWerten = false;
  function ansicht(werte,speichern) {
    mitWerten = werte;
    finden('.ps-panel').classList.toggle('ps-werte',werte);
    dialog.classList.toggle('ps-werte',werte);
    kompakt.setAttribute('aria-pressed',String(!werte));
    erweitert.setAttribute('aria-pressed',String(werte));
    finden('#ps-lesart').textContent = werte ?
      'Unter dem Symbol: Masse in u, darunter EN. * Isotopenmasse · [ ] Massenzahl' :
      'Ordnungszahl und Symbol';
    if (speichern) {
      try { localStorage.setItem(modusKey,werte ? 'erweitert' : 'kompakt'); } catch {}
      beschriften();
    }
  }
  try { mitWerten = localStorage.getItem(modusKey) === 'erweitert'; } catch {}
  ansicht(mitWerten,false);
  kompakt.onclick = () => ansicht(false,true);
  erweitert.onclick = () => ansicht(true,true);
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
  // Auf schmalen Bildschirmen zuerst zum Plan, danach zu den Gruppen.
  function anordnen() {
    const tabelle = finden('#ps-tabelle');
    if (klein.matches) finden('.ps-modus').after(tabelle);
    else leiste.after(tabelle);
  }
  anordnen();
  klein.addEventListener('change', () => {
    anordnen();
    if (!klein.matches && plan.open) plan.close();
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
  function schalenbild(e) {
    const s = e.schalen;
    let bild = '<svg class="ps-atom" viewBox="-156 -156 312 312" aria-hidden="true">';
    bild += '<circle r="23" fill="var(--dunkel)"/><text text-anchor="middle" y="5" font-size="15" font-weight="700" fill="var(--kurs-karte)">+'+e.nr+'</text>';
    s.forEach((zahl,i) => {
      const r = 28+116*(i+1)/s.length;
      const aussen = i === s.length-1;
      bild += '<g class="'+(aussen?'ps-aussen':'ps-innen')+'">';
      bild += '<circle r="'+r+'" fill="none" stroke="currentColor" stroke-width="'+(aussen?2:1.3)+'" opacity=".55"/>';
      for (let j=0;j<zahl;j++) {
        const winkel = 2*Math.PI*j/zahl-Math.PI/2;
        bild += '<circle class="ps-elektron" cx="'+(r*Math.cos(winkel)).toFixed(2)+'" cy="'+(r*Math.sin(winkel)).toFixed(2)+'" r="'+(aussen?6.6:5)+'" fill="currentColor"/>';
      }
      bild += '</g>';
    });
    return bild+'</svg>';
  }
  // Elementvergleich · beide Atome sind neutral und im Grundzustand.
  const vergleich = finden('#ps-vergleich');
  const links = finden('#pv-links'), rechts = finden('#pv-rechts');
  const ergebnis = finden('#pv-ergebnis');
  const beispiele = vergleich.querySelectorAll('[data-paar]');
  for (const feld of [links,rechts]) {
    for (const e of alle) feld.add(new Option(e.symbol+' · '+e.name,e.nr));
    feld.onchange = () => zeichnePaar(+links.value,+rechts.value);
  }
  for (const b of beispiele) {
    b.onclick = () => zeichnePaar(...b.dataset.paar.split(',').map(Number));
  }
  finden('#pv-tausch').onclick = () => zeichnePaar(+rechts.value,+links.value);

  function leitfrage(a,b) {
    const s = a.schalen.length, t = b.schalen.length;
    const x = a.schalen.at(-1);
    const beideHG = nachSpalte.has(a.gruppe) && nachSpalte.has(b.gruppe);
    const anzahl = n => n===1 ? 'eine besetzte Schale' : n+' besetzte Schalen';
    const aussen = n => n===1 ? 'ein Außenelektron' : n+' Außenelektronen';
    const beschreibung = e => 'Ein '+e.symbol+'-Atom hat '+anzahl(e.schalen.length)+' und '+aussen(e.schalen.at(-1))+'.';
    if (a.nr===46 || b.nr===46) {
      const partner = a.nr===46 ? b : a;
      return ['Was fällt dir bei Palladium auf, wenn du die Ringe zählst und die Periode abliest?',
        'Palladium steht in der 5. Periode. Beim neutralen Pd-Atom sind im Grundzustand nur vier Schalen besetzt. Die fünfte Schale ist leer. '+beschreibung(partner)];
    }
    if ((a.nr===2 || b.nr===2) && a.gruppe===b.gruppe) {
      const edelgas = a.nr===2 ? b : a;
      return ['Warum stehen beide Elemente in derselben Hauptgruppe, obwohl du außen unterschiedlich viele Elektronen zählst?',
        'Beide Atome haben die für Edelgase typische Außenschale. Bei Helium ist die erste Schale schon mit zwei Elektronen voll besetzt. Das '+edelgas.symbol+'-Atom hat acht Elektronen auf seiner äußersten Schale.'];
    }
    if (a.periode===b.periode && beideHG) {
      const [frueh,spaet] = a.nr<b.nr ? [a,b] : [b,a];
      const delta = spaet.schalen.at(-1)-frueh.schalen.at(-1);
      return ['Was bleibt innerhalb dieser Periode gleich? Was ändert sich auf der äußersten Schale?',
        'Beide Atome haben '+anzahl(s)+' und stehen in der '+a.periode+'. Periode. Auf der äußersten Schale hat das '+spaet.symbol+'-Atom '+(delta===1?'ein Elektron':delta+' Elektronen')+' mehr als das '+frueh.symbol+'-Atom.'];
    }
    if (a.gruppe===b.gruppe && beideHG) {
      return ['Welche Gemeinsamkeit erkennst du an der Außenschale? Was unterscheidet die beiden Atome?',
        'Beide Atome besitzen '+aussen(x)+'. Die beiden Elemente stehen in der '+nachSpalte.get(a.gruppe).roemisch+'. Hauptgruppe. Das '+a.symbol+'-Atom hat '+anzahl(s)+', das '+b.symbol+'-Atom '+anzahl(t)+'.'];
    }
    if (!beideHG) return ['Wie viele Elektronen zählst du jeweils auf der äußersten besetzten Schale?',
      beschreibung(a)+' '+beschreibung(b)+' Außerhalb der Hauptgruppen können auch Elektronen weiter innen an Bindungen beteiligt sein. Die Zahl der Außenelektronen allein genügt dort nicht, um das Bindungsverhalten zu erklären.'];
    return ['Welches Atom hat mehr besetzte Schalen? Vergleiche dann die Zahl der Außenelektronen.',
      beschreibung(a)+' '+beschreibung(b)+' Die Periodennummer gibt bei diesen beiden Atomen die Zahl der besetzten Schalen an. '+(a.nr===2||b.nr===2?'Bei Helium ist die erste Schale mit zwei Elektronen voll besetzt.':'Die römischen Hauptgruppennummern entsprechen hier der jeweiligen Zahl der Außenelektronen.')];
  }
  function zeichnePaar(nrA,nrB) {
    if (nrA===nrB) return;
    const a = alle[nrA-1], b = alle[nrB-1];
    links.value = nrA;
    rechts.value = nrB;
    for (const feld of [links,rechts]) {
      const aktuell = feld===links ? a : b;
      feld.previousElementSibling.textContent = aktuell.nr+' · '+aktuell.symbol;
      const partner = feld===links ? nrB : nrA;
      for (const opt of feld.options) opt.disabled = +opt.value===partner;
    }
    for (const taste of beispiele) {
      const paar = taste.dataset.paar.split(',').map(Number);
      taste.setAttribute('aria-pressed',String(paar.includes(nrA) && paar.includes(nrB)));
    }
    const gruppe = e => nachSpalte.get(e.gruppe)?.roemisch || '–';
    const folge = e => e.schalen.join(e.schalen.length>5 ? ' · ' : ' · ');
    const [frage,antwort] = leitfrage(a,b);
    const vorhersage = [a,b].filter(e => e.nr>=104).map(e => e.symbol);
    function modell(e) {
      return `<div class="pv-atom">
        <div class="pv-name"><b data-stoff="${e.klasse}">${e.symbol}</b><strong>${e.name}</strong></div>
        ${schalenbild(e)}
        <div class="pv-folge">${folge(e)}</div>
      </div>`;
    }
    function zeile(label,x,y,betonen=false) {
      return `<tr${betonen?' class="pv-aussen"':''}><td>${x}</td><th scope="row">${label}</th><td>${y}</td></tr>`;
    }
    function werte(inhalt) {
      return `<table><colgroup><col><col class="pv-mitte"><col></colgroup><thead class="ps-sr"><tr><th scope="col">${a.name}</th><th scope="col">Merkmal</th><th scope="col">${b.name}</th></tr></thead><tbody>${inhalt}</tbody></table>`;
    }
    const zusatz = ergebnis.querySelector('.pv-daten')?.open;
    ergebnis.innerHTML = `
      <div class="pv-modelle">${modell(a)}${modell(b)}</div>
      <p class="pv-legende">Schalen von innen nach außen · Modelle nicht maßstabsgetreu</p>
      ${vorhersage.length?'<p class="pv-hinweis">Vorhergesagte Schalenbesetzung für '+vorhersage.join(' und ')+'.</p>':''}
      ${werte(zeile('Ordnungszahl',a.nr,b.nr)+zeile('Periode',a.periode,b.periode)+
        zeile('Hauptgruppe',gruppe(a),gruppe(b))+zeile('Besetzte Schalen',a.schalen.length,b.schalen.length)+
        zeile('Außenelektronen',a.schalen.at(-1),b.schalen.at(-1),true))}
      ${[a,b].some(e=>!nachSpalte.has(e.gruppe))?'<p class="pv-legende">– bedeutet hier, dass das Element keiner Hauptgruppe angehört.</p>':''}
      <div class="pv-frage">
        <p>${frage}</p>
        <details><summary>Erklärung anzeigen</summary><p>${antwort}</p></details>
      </div>
      <details class="pv-daten"${zusatz?' open':''}>
        <summary>Weitere Stoff- und Atomdaten</summary>
        ${werte(zeile('Gruppe oder Reihe',a.gruppe||a.reihe,b.gruppe||b.reihe)+
          zeile('Stoffklasse',a.stoff,b.stoff)+zeile('Masse oder Massenzahl',massenText(a),massenText(b))+
          zeile('EN (Pauling)',a.en||'–',b.en||'–')+
          zeile('Elektronenkonfiguration',a.konfiguration,b.konfiguration))}
        <p class="pv-legende">Ein Strich bei der EN bedeutet, dass die IQB-Tabelle keinen Wert nennt. Die Massenzahl zählt Protonen und Neutronen eines bestimmten Isotops.</p>
      </details>`;
    finden('#pv-status').textContent = a.name+' und '+b.name+'. '+frage;
  }
  // Ende Elementvergleich
  const vergleichen = finden('#ps-vergleichen');
  let ausgangspunkt;
  vergleichen.onclick = () => {
    if (ausgangspunkt !== auswahl) {
      const partner = {1:2,2:10,3:11,9:17,10:2,11:12,12:11,17:35,35:17};
      zeichnePaar(auswahl.nr,partner[auswahl.nr] || (auswahl.nr===118 ? 117 : auswahl.nr+1));
      ausgangspunkt = auswahl;
    }
    vergleich.showModal();
    vergleich.scrollTop = 0;
  };

  function atombau(e) {
    const s = e.schalen, n = s.length, a = s[n-1];
    const hinweis = e.nr===46 ? 'Palladium ist eine Ausnahme. Es steht in Periode 5, im Grundzustand sind aber nur vier Schalen besetzt.' :
      nachSpalte.has(e.gruppe) ? (e.nr===2 ? 'Bei Helium ist schon die erste Schale mit zwei Elektronen voll besetzt.' :
      'Die '+e.periode+'. Periode zeigt dir die Zahl der besetzten Schalen. Die '+nachSpalte.get(e.gruppe).roemisch+'. Hauptgruppe verrät dir die Zahl der Außenelektronen.') :
      'Außerhalb der Hauptgruppen lässt sich aus der Zahl der Außenelektronen allein das Bindungsverhalten nicht zuverlässig ableiten.';
    return `
      <div class="ps-bau">
        <button type="button" class="ps-bild" aria-haspopup="dialog" aria-controls="ps-grafik" aria-label="Schalenmodell für ${e.name} vergrößern">
          ${schalenbild(e)}<span>↗ Vergrößern</span>
        </button>
        <div>
          <h3>Schalenbesetzung · ${e.symbol}</h3>
          ${e.nr>=104 ? '<p class="ps-prognose">Theoretische Vorhersage für dieses superschwere Element</p>' : ''}
          <div class="ps-schalen">${s.map((zahl,i)=>'<span><small>'+('KLMNOPQ'[i])+'</small><b>'+zahl+'</b></span>').join('')}</div>
          <p>Das neutrale Atom hat ${e.nr===1?'ein Proton und ein Elektron':e.nr+' Protonen und '+e.nr+' Elektronen'}.
          ${n===1?'Eine Schale ist':n+' Schalen sind'} besetzt.
          <strong class="ps-aussen">${a===1?'Ein Elektron befindet sich':a+' Elektronen befinden sich'} auf der äußersten Schale.</strong></p>
          <p>${hinweis}</p>
          <small>Die Ringe zeigen die Schalen von innen nach außen. Die Punkte stehen für Elektronen. Ihre Positionen sind im Modell frei gewählt.</small>
          <details class="ps-konfig"><summary>Elektronenkonfiguration</summary>
            <p>${e.konfiguration}</p><small>Neutrales Atom im Grundzustand${e.nr>=104?' · vorhergesagt':''}</small>
          </details>
        </div>
      </div>`;
  }
  function modellOeffnen(e) {
    finden('#ps-modelltitel').textContent = 'Schalenmodell · '+e.name;
    finden('#ps-detail').innerHTML = schalenbild(e)+'<strong>'+e.schalen.join(' · ')+'</strong>'+
      '<p>Kernladung +'+e.nr+' e · '+e.nr+' '+(e.nr===1?'Elektron':'Elektronen')+(e.nr>=104?' · Vorhersage':'')+'</p>';
    grafik.showModal();
  }
  // Nur die ausgewählte Aufnahme laden. Alle Bildpfade sind lokal.
  const fotos = window.SommerChemFotos || {};
  const lichtbox = finden('#ps-lichtbox');
  const fotoPfad = f => 'Elemente/Fotos/'+f.file;
  const illustration = e => 'Elemente/'+e.symbol+'.jpg';
  function ohneFoto(e) {
    if (e.nr >= 100) return 'Von '+e.name+' liegen nur winzige Mengen oder einzelne Atome vor. Das Bild illustriert das Thema des Porträts.';
    if ([85,87].includes(e.nr)) return 'Wegen des schnellen radioaktiven Zerfalls gibt es keine sichtbare Stoffprobe für ein Foto.';
    if (e.nr === 93) return 'Bei der bekannten Aufnahme einer Neptuniumkugel ist die Schutzhülle zu sehen. Deshalb zeigen wir hier nur die Illustration.';
    if ([95,96].includes(e.nr)) return 'Bilder von Strahlenquellen oder Lösungen zeigen nicht unbedingt das reine Metall. Hier siehst du die Illustration zur Frage.';
    return 'Für dieses Element liegt hier noch kein geprüftes Foto des elementaren Stoffs vor.';
  }
  function beleg(link,text) {
    const a = document.createElement('a');
    a.textContent = text;
    a.href = link;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    return a;
  }
  function fotoAnsicht(ort,e,alsFoto) {
    const f = fotos[e.symbol];
    const bild = ort.querySelector('img');
    const text = ort.querySelector('figcaption');
    const knopf = ort.querySelector('.ps-zoom');
    const name = alsFoto ? 'Elementfoto' : 'Illustration';
    for (const b of ort.querySelectorAll('[data-motiv]')) {
      b.setAttribute('aria-pressed',String((b.dataset.motiv==='foto')===alsFoto));
    }
    text.replaceChildren();
    bild.alt = alsFoto ? f.caption : e.bild;
    bild.onerror = alsFoto ? () => {
      fotoAnsicht(ort,e,false);
      text.textContent = 'Das Elementfoto konnte nicht geladen werden. Hier siehst du die Illustration.';
    } : null;
    bild.src = alsFoto ? fotoPfad(f) : illustration(e);
    if (knopf) {
      knopf.setAttribute('aria-label',name+' für '+e.name+' vergrößern');
      knopf.onclick = () => grossbild(e,alsFoto);
    }
    if (alsFoto) {
      text.append(f.caption);
      const quelle = document.createElement('small');
      quelle.append(beleg(f.source,f.author),' · ',beleg(f.licenseUrl,f.license));
      text.append(quelle);
    } else {
      text.textContent = f ? e.bild : ohneFoto(e);
    }
  }
  function bildwahl(ort,e,alsFoto) {
    const schalter = ort.querySelector('.ps-motive');
    schalter.replaceChildren();
    if (fotos[e.symbol]) {
      for (const [motiv,titel] of [['foto','Elementfoto'],['illustration','Illustration']]) {
        const b = document.createElement('button');
        b.type = 'button';
        b.dataset.motiv = motiv;
        b.textContent = titel;
        b.onclick = () => fotoAnsicht(ort,e,motiv==='foto');
        schalter.append(b);
      }
    } else schalter.textContent = 'Illustration';
    fotoAnsicht(ort,e,alsFoto);
  }
  function grossbild(e,alsFoto) {
    finden('#ps-fototitel').textContent = e.name+' · '+e.symbol;
    bildwahl(lichtbox,e,alsFoto);
    lichtbox.showModal();
    lichtbox.scrollTop = 0;
  }
  lichtbox.onclose = () => lichtbox.querySelector('img').removeAttribute('src');

  function portraet(e) {
    karte.hidden = !e.frage;
    karte.replaceChildren();
    if (!e.frage) return;
    karte.innerHTML = `
      <div class="ps-story">
        <figure class="ps-motiv">
          <div class="ps-motive" role="group" aria-label="Bild auswählen"></div>
          <button type="button" class="ps-zoom" aria-haspopup="dialog" aria-controls="ps-lichtbox">
            <img alt="" width="619" height="410"><span aria-hidden="true">↗</span>
          </button>
          <figcaption aria-live="polite"></figcaption>
        </figure>
        <div>
          <div class="rubrik">${e === heute ? 'Element des Tages · '+titel : 'Porträt'} · ${e.name}</div>
          <h2 tabindex="-1">${e.frage}</h2>
          <p id="et-antwort">${e.antwort}</p>
          <button type="button" class="ps-zum-pse">↑ Zum Periodensystem</button>
        </div>
      </div>
      <details id="et-steckbrief" open>
        <summary>Steckbrief · ${e.name}</summary>
        ${atombau(e)}
        <div class="ps-fakten">
          <div><h3>Elementgruppe</h3><p>${e.gruppe ? e.familie+' · ' : ''}${platz(e)}</p></div>
          <div><h3>${e.nr>=104?"Massenzahl":e.isotop?"Isotopenmasse":"Mittlere Atommasse"}</h3><p>${e.masse}${e.nr>=104?"":" u"} · EN ${e.en || "–"}</p></div>
          <div><h3>Besonderheit</h3><p>${e.merkmal}</p></div>
          <div><h3>Vorkommen</h3><p>${e.vorkommen}</p></div>
          <div><h3>Verwendung</h3><p>${e.nutzung}</p></div>
          <div><h3>Schon gewusst?</h3><p>${e.fakt}</p></div>
        </div>
      </details>`;
    bildwahl(karte,e,!!fotos[e.symbol]);
    karte.querySelector('.ps-bild').onclick = () => modellOeffnen(e);
    karte.querySelector('.ps-zum-pse').onclick = () => {
      periode.value = e.periode;
      anzeigenPeriode();
      felder.get(e).focus({preventScroll:true});
      finden('.ps-top').scrollIntoView({block:'start'});
    };
  }
  function beschriften() {
    const e = auswahl;
    for (const [a,b] of felder) {
      b.setAttribute('aria-pressed',String(a === e));
      const extra = ', '+(mitWerten ? massenText(a)+', '+datenText(a) : a.stoff+(a.radioaktiv?', radioaktiv':''))+(a === heute ? ', heute' : '');
      b.setAttribute('aria-label',a.nr+' '+a.symbol+', '+a.name+', '+platz(a)+extra);
      b.title = a.name+' · '+platz(a)+extra;
      b.querySelector('i').textContent = a === heute ? '★' : '';
    }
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
    markierePeriode(e);
    beschriften();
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
        ${e.frage ? '<div class="ps-spruenge"><button type="button">Frage ↓</button><button type="button" class="ps-zu-bau">Atombau ↓</button></div>' : ''}
      </div>
      ${fotos[e.symbol] ? '<button type="button" class="ps-fotolink" aria-haspopup="dialog" aria-controls="ps-lichtbox"><img alt=""><span>Foto ↗</span></button>' : '<img alt="" class="ps-vorschau">'}`;
    const vorschau = aktuell.querySelector('img');
    if (fotos[e.symbol]) {
      const oeffnen = aktuell.querySelector('.ps-fotolink');
      oeffnen.setAttribute('aria-label','Elementfoto für '+e.name+' öffnen');
      oeffnen.onclick = () => grossbild(e,true);
      vorschau.onerror = () => { oeffnen.hidden = true; };
      vorschau.src = fotoPfad(fotos[e.symbol]);
    } else {
      vorschau.src = illustration(e);
      vorschau.alt = 'Illustration zur Frage';
    }
    if (e.frage) aktuell.querySelector('button').onclick = zumPortraet;
    portraet(e);
    if (e.frage) aktuell.querySelector('.ps-zu-bau').onclick = () => {
      const steckbrief = karte.querySelector('#et-steckbrief');
      steckbrief.open = true;
      steckbrief.querySelector('summary').focus({preventScroll:true});
      steckbrief.scrollIntoView({block:'start'});
    };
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
      option.innerHTML = '<span>'+e.nr+'</span><b>'+e.symbol+'</b><span>'+e.name+' · '+e.periode+'. Periode</span>';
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
  starten();
  if (location.hash === '#entdecken' && new URLSearchParams(location.search).get('tageselement') === 'heute') {
    window.addEventListener('load', () => requestAnimationFrame(zumPortraet), {once:true});
  }
})();
