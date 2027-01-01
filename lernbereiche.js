// Die Auswahl ist Navigation. Freigaben bleiben Aufgabe des jeweiligen Lernbereichs.
window.SommerChemBereiche = (() => {
  'use strict';
  const basis = new URL('.', document.currentScript.src);
  const speicher = 'sommerchem:' + basis.pathname + 'lernbereich:v1';
  // Neue Fach-IDs als Bereich/Modul/Aufgabe führen. Im LK bleiben die bestehenden
  // Modul-/Aufgaben-IDs und die physischen Schlüssel aus LKVertrag unverändert.
  const register = {
    lk: {
      titel: 'Kursstufe – Leistungsfach', zusatz: 'Abitur 2028',
      module: {
        '00': 'Grundlagen/', '01': 'ChemieLK_Abitur2028_Gleichgewicht/',
        '02': 'SaeureBase/', '03': 'Naturstoffe/Aminosaeuren/',
        '04': null, '05': null
      }
    },
    'klasse-10': {
      titel: 'Klasse 10', zusatz: 'Pilotbereich', auftraege: true, module: {}, felder: {},
      hinweis: 'Die Fachmodule für Klasse 10 werden noch vorbereitet.'
    }
  };
  const url = new URL(location.href);
  const wunsch = url.searchParams.get('bereich');
  const bekannt = id => Object.hasOwn(register, id);

  function bisherigerBereich() {
    try {
      const gespeichert = localStorage.getItem(speicher);
      if (bekannt(gespeichert)) return gespeichert;
      // Nur Schlüssel der eigenen Installation prüfen, keine Antworten auslesen.
      const {tag, prefixes, keyG} = LKVertrag;
      const prefix = tag + basis.pathname;
      const anfaenge = Object.values(prefixes).map(p => prefix + p);
      anfaenge.push(basis.pathname + 'abi-original:', prefix + 'transfer:v1:');
      const gleichgewicht = ['', keyG, keyG + keyG].map(p => prefix + p + 'v1');
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (gleichgewicht.includes(key) || anfaenge.some(p => key?.startsWith(p))) return 'lk';
      }
    } catch { /* Auch ohne lokalen Speicher über die URL navigieren. */ }
    return 'auswahl';
  }

  // Bisherige Themenlinks aus den Modulen zeigen teils ohne Anker auf index.html.
  function ausLK() {
    if (!document.referrer) return false;
    const quelle = new URL(document.referrer);
    return quelle.origin === basis.origin &&
      [...Object.values(register.lk.module), 'Labor/'].some(p => p && quelle.pathname.startsWith(basis.pathname + p));
  }
  const legacy = () => /^#(?:kapitel|pruefung|training|originale|fortschritt|wiederholen)(?:\/|$)/.test(location.hash);
  const lkZiel = () => legacy() || url.searchParams.has('auftrag') ||
    /^#(?:startseite|start|themenmodule|grundlagen|gleichgewichte|naturstoffe|modul0[0-5]|tageselement|entdecken|lernstand|lernauftraege(?:-archiv)?|auftrag-.+)$/.test(location.hash);

  function einstieg(fallback) {
    if (lkZiel()) return 'lk';
    // Gruppen- und Auftragslinks aus 7.0b. Der Anker bleibt auch ohne Präferenz eindeutig.
    if (/^#(?:lernauftrag-.+|auftraege(?:-archiv)?)$/.test(location.hash) ||
        (!wunsch && url.searchParams.has('gruppe'))) {
      return register[wunsch]?.auftraege ? wunsch : 'klasse-10';
    }
    if (bekannt(wunsch) || wunsch === 'auswahl') return wunsch;
    return ausLK() ? 'lk' : (fallback || bisherigerBereich());
  }
  const aktiv = einstieg();
  // Den Verlaufseintrag festhalten. Zurück darf nicht die neue Präferenz übernehmen.
  if (wunsch !== aktiv && !legacy()) {
    url.searchParams.set('bereich', aktiv);
    try { history.replaceState(history.state, '', url); } catch { /* Lokale Datei */ }
  }
  if (aktiv !== 'lk') document.documentElement.classList.add('bereich-laedt');
  window.addEventListener('hashchange', () => {
    if (!legacy() && einstieg(aktiv) !== aktiv) location.reload();
  });
  function waehlen(id) {
    if (!bekannt(id)) return;
    try {
      localStorage.setItem(speicher, id);
      return localStorage.getItem(speicher) === id;
    } catch { return false; }
  }
  return Object.freeze({register, aktiv, waehlen, legacy});
})();
