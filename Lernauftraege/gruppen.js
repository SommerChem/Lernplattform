// Eine Gruppe filtert die Aufgaben im Link. Es gibt keine Mitgliedschaft.
// Für den LK bleibt der bestehende Katalog mit seinem Sicherungsvertrag zuständig.
const SommerChemAuftraege = (() => {
  'use strict';
  const datei = new URL('auftraege.json',document.currentScript.src);
  const basis = new URL('../',datei);
  const modell = window.LKAuftragModell;
  const bereiche = ['klasse-10'];
  const gruppe = wert => wert.trim().toLowerCase();
  const erlaubt = wert => typeof wert === 'string' && /^[a-z0-9][a-z0-9-]{0,31}$/.test(wert);
  function felder(obj, keys) {
    return obj && typeof obj === 'object' && !Array.isArray(obj) &&
      Object.keys(obj).every(k=>keys.includes(k));
  }
  function pruefen(daten) {
    if (!felder(daten,['version','auftraege']) || daten.version !== 1 || !Array.isArray(daten.auftraege))
      throw Error('Bitte eine Auftragsdatei der Version 1 laden.');
    const ids = new Set();
    for (const [i,a] of daten.auftraege.entries()) {
      const ort = 'Lernauftrag ' + (i+1) + ' · ';
      if (!felder(a,['bereich','gruppe','id','titel','minuten','start','bis','ziel','sicherung','aufgaben']) ||
          !bereiche.includes(a.bereich) || (a.gruppe !== undefined && !erlaubt(a.gruppe)))
        throw Error(ort + 'Bereich, Gruppenbezeichnung oder Datenfelder ungültig.');
      if (ids.has(a.id)) throw Error(ort + 'Kennung doppelt vergeben.');
      ids.add(a.id);
      if (a.start && a.bis && a.start > a.bis) throw Error(ort + 'Frist liegt vor dem Start.');
      if (!modell.pruefen([a])) throw Error(ort + 'Bitte Angaben, Termine und mindestens eine Pflichtaufgabe prüfen.');
      for (const t of a.aufgaben) {
        const keys = ['id','titel','text','freiwillig'];
        if (!t.typ || t.typ === 'freitext') keys.push('typ','hinweis');
        if (t.typ === 'zahl') keys.push('typ','hinweise','feld','soll','feedback');
        if (t.typ === 'auswahl') keys.push('typ','hinweise','optionen','richtig');
        if (!felder(t,keys) || (t.optionen && !t.optionen.every(o=>felder(o,['id','text','feedback']))))
          throw Error(ort + 'Ungültige Felder in der Teilaufgabe „' + t.titel + '“.');
      }
    }
    return daten;
  }
  async function laden() {
    const res = await fetch(datei,{cache:'no-store',signal:AbortSignal.timeout(8000)});
    if (!res.ok) throw Error('Auftragsdatei nicht erreichbar.');
    return pruefen(await res.json());
  }
  function link(bereich, zielgruppe, id, start = basis) {
    const url = new URL(start);
    url.search = new URLSearchParams({bereich});
    if (zielgruppe) url.searchParams.set('gruppe',zielgruppe);
    url.hash = id ? 'lernauftrag-' + id : 'auftraege';
    return url.href;
  }
  function auswahl(daten,bereich) {
    const parameter = new URLSearchParams(location.search).getAll('gruppe');
    const ziel = parameter.length === 1 ? gruppe(parameter[0]) : '';
    const alle = daten.auftraege.filter(a=>a.bereich === bereich);
    const unbekannt = parameter.length > 0 && (!erlaubt(ziel) || !alle.some(a=>a.gruppe === ziel));
    const liste = alle.filter(a=>!a.gruppe || (!unbekannt && a.gruppe === ziel));
    return {liste,ziel,unbekannt,gruppen:alle.some(a=>a.gruppe)};
  }
  // Keine LK-Felder lesen oder schreiben. Ein Duplikat hat eine neue Auftrags-ID.
  function speicher(bereich) {
    const prefix = 'sommerchem:' + basis.pathname + bereich + ':lernauftraege:v1:';
    return (feld,wert,vorher)=>{
      const key = prefix + feld;
      const roh = localStorage.getItem(key);
      const alt = roh === null ? undefined : JSON.parse(roh);
      const gueltig = v=>feld.endsWith('/done') ? typeof v === 'boolean' :
        typeof v === 'string' && v.length <= 16000;
      if (roh !== null && !gueltig(alt)) throw Error('Unlesbare Antwort.');
      if (wert === undefined) return alt;
      if (vorher !== alt || !gueltig(wert)) throw Error('Antwort wurde inzwischen geändert.');
      localStorage.setItem(key,JSON.stringify(wert));
      return wert;
    };
  }
  return {gruppe,erlaubt,pruefen,laden,link,auswahl,speicher};
})();
