// Ein gemeinsamer Tageswechsel für Portal, Lernbereich und Periodensystem.
window.SommerChemTag = function (anzeigen) {
  'use strict';
  const elemente = window.SommerChemElemente;
  const zone = 'Europe/Berlin';
  const kalender = new Intl.DateTimeFormat('de-DE', {
    timeZone:zone, year:'numeric', month:'numeric', day:'numeric',
    hour:'2-digit', minute:'2-digit', second:'2-digit', hourCycle:'h23'
  });
  const datum = new Intl.DateTimeFormat('de-DE', { timeZone:zone, day:'numeric', month:'long' });
  let tag, timer;

  function aktualisieren() {
    const jetzt = new Date();
    const d = Object.fromEntries(kalender.formatToParts(jetzt).map(p => [p.type, Number(p.value)]));
    // Kalenderdaten zählen, unabhängig von 23- oder 25-Stunden-Tagen.
    const nummer = (Date.UTC(d.year,d.month-1,d.day)-Date.UTC(2026,11,27))/86400000;
    if (nummer !== tag) {
      tag = nummer;
      anzeigen(elemente[(tag % elemente.length + elemente.length) % elemente.length], datum.format(jetzt));
    }
    clearTimeout(timer);
    // Stündlich neu abgleichen, damit auch die Zeitumstellung erfasst wird.
    const rest = 3600000 - (d.minute*60+d.second)*1000 - jetzt.getMilliseconds();
    timer = setTimeout(aktualisieren,rest + 40);
  }

  aktualisieren();
  window.addEventListener('pageshow',aktualisieren);
  document.addEventListener('visibilitychange',() => { if (!document.hidden) aktualisieren(); });
};

(() => {
  'use strict';
  const portal = document.querySelector('#portal .daily');
  if (portal) {
    SommerChemTag(heute => {
      const bild = portal.querySelector('img');
      bild.src = 'Elemente/' + heute.symbol + '.jpg';
      bild.alt = heute.bild;
      portal.querySelector('.symbol').innerHTML = '<small>' + heute.nr + '</small>' + heute.symbol;
      portal.querySelector('h2').textContent = heute.name;
      portal.querySelector('p').textContent = heute.frage;
    });
    return;
  }
  const mini = document.getElementById('tageselement');
  if (!mini) return;
  let heute, titel;
  // Nur die lokale Sichtbarkeit merken, auch bei gesperrtem Speicher bedienbar.
  const key = 'sommerchem.tageselement.ausgeblendet';
  let verborgen = false;
  try { verborgen = localStorage.getItem(key) === '1'; } catch {}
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
        <a href="periodensystem.html?von=${encodeURIComponent(SommerChemBereiche.aktiv)}&amp;tageselement=heute">Auflösung und Steckbrief →</a>
      </div>`;
    mini.querySelector('.et-aus').onclick = () => anzeigen(false);
  }

  SommerChemTag((element, datum) => {
    heute = element;
    titel = datum;
    tageskarte();
  });
})();
