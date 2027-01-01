// Die Auswahl ist Navigation. Freigaben bleiben Aufgabe des jeweiligen Lernbereichs.
window.SommerChemBereiche = (() => {
  'use strict';
  const basis = new URL('.', document.currentScript.src);
  const speicher = 'sommerchem:' + basis.pathname + 'lernbereich:v1';
  // Pflege neuer Bereiche und Kapitel hier. Beispiel und Seitenvertrag in 7.0d.
  const fachbereiche = [
    {
      id: 'basisfach', titel: 'Kursstufe – Basisfach', zusatz: 'In Vorbereitung', auftraege: true,
      hinweis: 'Die Fachmodule für das Basisfach werden noch vorbereitet.',
      module: []
    },
    {
      id: 'klasse-8', titel: 'Klasse 8', zusatz: 'In Vorbereitung', auftraege: true,
      hinweis: 'Die Fachmodule für Klasse 8 werden noch vorbereitet.',
      module: []
    },
    {
      id: 'klasse-9', titel: 'Klasse 9', zusatz: 'In Vorbereitung', auftraege: true,
      hinweis: 'Die Fachmodule für Klasse 9 werden noch vorbereitet.',
      module: []
    },
    {
      id: 'klasse-10', titel: 'Klasse 10', zusatz: 'In Vorbereitung', auftraege: true,
      hinweis: 'Die Fachmodule für Klasse 10 werden noch vorbereitet.',
      module: []
    }
  ];
  const register = Object.create(null);
  register.lk = {
    titel: 'Kursstufe – Leistungsfach',
    module: {
      '00': 'Grundlagen/', '01': 'ChemieLK_Abitur2028_Gleichgewicht/',
      '02': 'SaeureBase/', '03': 'Naturstoffe/Aminosaeuren/',
      '04': null, '05': null
    }
  };

  // Listen vor dem Indexieren prüfen. Kein stilles Überschreiben doppelter IDs.
  const idOK = id => typeof id === 'string' && /^[a-zA-Z0-9][a-zA-Z0-9_-]{0,47}$/.test(id);
  function pruefe(ok, meldung) {
    if (!ok) throw Error(meldung);
  }
  function liste(eintraege, art) {
    const ids = new Set();
    pruefe(Array.isArray(eintraege), art + ' · Liste fehlt.');
    for (const e of eintraege) {
      pruefe(idOK(e?.id) && !ids.has(e.id), art + ' · Ungültige oder doppelte Kennung ' + e?.id);
      ids.add(e.id);
      if (art !== 'Aufgabe') pruefe(typeof e.titel === 'string' && e.titel.trim(), art + ' · Titel fehlt bei ' + e.id);
    }
    return eintraege;
  }
  function katalog(b) {
    const felder = Object.create(null), ziele = new Set();
    for (const m of liste(b.module,'Modul')) {
      pruefe(!['la','sc','design','extras','original'].includes(m.id),'Reservierte Modulkennung ' + m.id);
      const aufgaben = new Set();
      for (const k of liste(m.kapitel,'Kapitel')) {
        // Eigener Ordner je Bereich. Keine URL, Anker, Kodierung oder Verzeichniswechsel.
        pruefe(typeof k.datei === 'string' && /^(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_-]+\.html$/.test(k.datei) &&
          !ziele.has(k.datei.toLowerCase()), 'Unzulässiger oder doppelter Zielpfad bei ' + m.id + '/' + k.id);
        ziele.add(k.datei.toLowerCase());
        k.url = new URL('Fach/' + b.id + '/' + k.datei, basis).href;
        k.keys = [];
        for (const a of liste(k.aufgaben ?? [],'Aufgabe')) {
          pruefe(!aufgaben.has(a.id), 'Doppelte Aufgabe im Modul ' + m.id + '/' + a.id);
          aufgaben.add(a.id);
          pruefe(Array.isArray(a.felder) && a.felder.length, 'Felder fehlen bei ' + a.id);
          for (const paar of a.felder) {
            pruefe(Array.isArray(paar) && paar.length === 2, 'Feld und Typ fehlen bei ' + a.id);
            const [name, typ] = paar, key = m.id + '/' + a.id + '/' + name;
            pruefe(idOK(name) && !Object.hasOwn(felder,key) && ['text','bool'].includes(typ) &&
              (name !== 'done' || typ === 'bool'), 'Ungültiges oder doppeltes Feld ' + key);
            felder[key] = typ;
            k.keys.push(key);
          }
        }
      }
    }
    return {...b,felder};
  }
  for (const b of fachbereiche) {
    if (!idOK(b?.id) || !/^[a-z][a-z0-9-]*$/.test(b.id) || ['auswahl','lk','lernbereich'].includes(b.id)) {
      console.error('Unzulässiger Lernbereich', b?.id);
      continue;
    }
    try {
      pruefe(!Object.hasOwn(register,b.id), 'Doppelter Lernbereich ' + b.id);
      register[b.id] = katalog(liste([b],'Lernbereich')[0]);
    } catch (e) {
      console.error(b.id, e.message);
      register[b.id] = {titel:b.id, zusatz:'Katalog prüfen', hinweis:e.message, fehler:true, module:[]};
    }
  }
  // Auftragseditor und Periodensystem nutzen dasselbe Register ohne Navigations- oder Speicherwirkung.
  if (Object.hasOwn(document.currentScript.dataset,'editor') || Object.hasOwn(document.currentScript.dataset,'register')) return Object.freeze({register,basis});
  const url = new URL(location.href);
  const wunsch = url.searchParams.get('bereich');
  const bekannt = id => typeof id === 'string' && Object.hasOwn(register, id);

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
      // Alte Gruppenlinks ohne Bereich gehören weiterhin zu Klasse 10.
      return wunsch === null ? 'klasse-10' : register[wunsch]?.auftraege ? wunsch : 'auswahl';
    }
    if (wunsch !== null) return bekannt(wunsch) ? wunsch : 'auswahl';
    return ausLK() ? 'lk' : (fallback || bisherigerBereich());
  }
  // Fachseiten legen ihren Bereich vor Theme, Speicher und jeder URL-Auswertung fest.
  const daten = document.currentScript.dataset;
  if (Object.hasOwn(daten,'fach') || location.pathname.startsWith(basis.pathname + 'Fach/')) {
    const aktiv = bekannt(daten.fach) && daten.fach !== 'lk' ? daten.fach : null;
    const seite = {modul:daten.modul, kapitel:daten.kapitel};
    return Object.freeze({register,aktiv,basis,seite});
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
  return Object.freeze({register, aktiv, basis, waehlen, legacy});
})();
