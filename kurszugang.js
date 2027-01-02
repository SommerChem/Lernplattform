// Eine Regel für Themenstart und Modulrouter. Keine Einträge im Lern- oder Farbspeicher.
const kurszugang = (() => {
  'use strict';
  const datei = new URL('freigaben.js', document.currentScript.src);
  datei.searchParams.set('stand', Date.now());
  const bereit = new Promise(resolve => {
    const script = document.createElement('script');
    let fehler = false;
    function pruefeFehler(event) {
      if (event.filename?.split('?')[0] === script.src.split('?')[0]) fehler = true;
    }
    const frist = setTimeout(() => fertig(null), 8000);
    function fertig(daten) {
      clearTimeout(frist);
      window.removeEventListener('error', pruefeFehler);
      resolve(daten);
    }
    window.addEventListener('error', pruefeFehler);
    script.onload = () => fertig(fehler ? null : {
      lk:window.kursFreigaben, fach:window.fachFreigaben,
      vorschau:location.origin === 'http://127.0.0.1:18765' && window.sommerChemVorschau === true
    });
    script.onerror = () => fertig(null);
    script.src = datei.href;
    document.head.append(script);
  });

  // Dieselbe Auswertung für die LK-Router und den Fachkatalog.
  function auswerten(regel, ids, ort, verfuegbar = ids) {
    const liste = regel?.liste;
    const gueltig = regel && typeof regel === 'object' && !Array.isArray(regel) && Object.keys(regel).length === 2 &&
      Object.hasOwn(regel,'modus') && Object.hasOwn(regel,'liste') &&
      ['alle','gesperrt','einzeln'].includes(regel.modus) &&
      Array.isArray(liste) && (regel.modus === 'einzeln' || !liste.length) &&
      new Set(liste).size === liste.length && [...liste].every(id => ids.includes(id));
    if (!gueltig && ids.length) console.error(ort + ' · Freigabe fehlt, ist widersprüchlich oder enthält unbekannte bzw. doppelte IDs.');
    const alle = Boolean(gueltig && regel.modus === 'alle');
    const offen = new Set(verfuegbar.filter(id => alle || (gueltig && liste.includes(id))));
    const aktiv = offen.size > 0;
    const status = !verfuegbar.length ? 'In Planung' : !aktiv ? 'Gesperrt' :
      offen.size === verfuegbar.length ? 'Offen' : 'Teilweise freigegeben';
    return {alle, einzeln:aktiv && !alle, aktiv, status, erlaubt:id=>offen.has(id)};
  }
  const folge = (zeichen,n) => Array.from({length:n},(_,i)=>zeichen + String(i+1).padStart(2,'0'));
  const lk = {'00':[...folge('B',21),'lernzettel'], '03':[...folge('A',15),'lernzettel']};
  async function fuer(nummer) {
    const daten = await bereit;
    if (!Object.hasOwn(lk,nummer)) {
      console.error('Unbekannte LK-Freigabe',nummer);
      return auswerten(null,[],'LK');
    }
    const regel = auswerten(daten?.lk?.[nummer], lk[nummer], 'LK ' + nummer);
    // Das bisherige technische Beispiel gehört ausschließlich zur vollständigen Freigabe.
    if (nummer === '03' && regel.alle) return {...regel, erlaubt:id=>id === 'beispiel' || regel.erlaubt(id)};
    return regel;
  }
  const modul00 = fuer('00'), modul03 = fuer('03');

  async function vorhanden(k) {
    try {
      const res = await fetch(k.url,{method:'HEAD',cache:'no-store',redirect:'error',signal:AbortSignal.timeout(8000)});
      if (res.ok && res.headers.get('content-type')?.includes('text/html')) return true;
    } catch { /* Bei fehlender Bestätigung kein Link. */ }
    console.error('Kapitelseite nicht erreichbar',k.url);
    return false;
  }
  async function fachzugang() {
    const {register,aktiv,basis} = SommerChemBereiche;
    const b = register[aktiv];
    const daten = await bereit;
    const regeln = new Map();
    if (Array.isArray(daten?.fach)) for (const r of daten.fach) {
      if (typeof r?.bereich !== 'string' || r.bereich === 'lk' || !register[r.bereich]?.module.some(m=>m.id === r.modul)) {
        console.error('Freigabe für unbekannten Bereich oder unbekanntes Modul',r);
        continue;
      }
      if (r.bereich !== aktiv) continue;
      const {bereich,modul,...regel} = r;
      regeln.set(modul,regeln.has(modul) ? null : regel);
    }
    const gruppe = new URLSearchParams(location.search).getAll('gruppe');
    function mitGruppe(ziel) {
      const url = new URL(ziel);
      if (gruppe.length === 1 && SommerChemAuftraege.erlaubt(SommerChemAuftraege.gruppe(gruppe[0])))
        url.searchParams.set('gruppe',gruppe[0]);
      return url;
    }
    const zurueck = mitGruppe(new URL('?bereich=' + aktiv,basis));
    const felder = new Set();
    const module = await Promise.all(b.module.map(async m=>{
      const ids = m.kapitel.map(k=>k.id);
      const da = await Promise.all(m.kapitel.map(vorhanden));
      const vorhandenIds = ids.filter((_,i)=>da[i]);
      const r = daten?.vorschau ? {modus:'alle',liste:[]} : regeln.get(m.id);
      const regel = auswerten(r,ids,aktiv + '/' + m.id,vorhandenIds);
      const kapitel = m.kapitel.filter((_,i)=>da[i]).map(k=>{
        const frei = regel.erlaubt(k.id);
        if (frei) k.keys.forEach(key=>felder.add(key));
        return {...k, href:frei ? mitGruppe(k.url).href : null};
      });
      return {id:m.id, titel:m.titel, kategorie:m.kategorie, kapitel,
        status:kapitel.length ? regel.status : 'In Vorbereitung'};
    }));
    const ziel = (mid,kid) => module.find(m=>m.id===mid)?.kapitel.find(k=>k.id===kid && k.href);
    const punkt = 'sommerchem:' + basis.pathname + aktiv + ':fortsetzen:v1';
    function fortsetzen() {
      try {
        const p = JSON.parse(localStorage.getItem(punkt));
        if (p) return ziel(p.modul,p.kapitel);
      } catch { /* Ein defekter Verweis ist kein Lernfeld. */ }
    }
    function merken(modul,kapitel) {
      if (ziel(modul,kapitel)) localStorage.setItem(punkt,JSON.stringify({modul,kapitel}));
    }
    return {module,ziel,felder,zurueck:zurueck.href,fortsetzen,merken};
  }
  const fach = window.SommerChemBereiche && ![null,'auswahl','lk'].includes(SommerChemBereiche.aktiv)
    ? fachzugang() : null;
  const schloss = '<svg class="kurs-schloss" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><rect x="4.5" y="10" width="15" height="11" rx="2.5"/><path d="M7.5 10V7a4.5 4.5 0 0 1 9 0v3M12 14.5v2"/></svg>';

  // Eine eingefrorene Seite kann noch einen alten Freigabestand enthalten.
  window.addEventListener('pagehide', event => {
    if (event.persisted) document.documentElement.style.visibility = 'hidden';
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) location.reload();
  });
  return { modul00, modul03, schloss, fach, fuer };
})();
