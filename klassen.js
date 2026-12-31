// Öffentliche Anzeigezuordnung, kein Zugangsschutz. Keine Lernstandsdaten.
const SommerChemKlassen = (() => {
  'use strict';
  const {register} = SommerChemBereiche;
  const quelle = new URL('klassen.json', document.currentScript.src);
  const bereiche = Object.keys(register).filter(id => register[id].klassencode);
  const objekt = x => x && typeof x === 'object' && !Array.isArray(x);
  const exakt = (x, keys) => objekt(x) && Object.keys(x).length === keys.length &&
    keys.every(k => Object.hasOwn(x,k));
  const pruefe = (ok, text) => { if (!ok) throw new Error(text); };
  const id = x => typeof x === 'string' && /^[a-f0-9]{32}$/.test(x);
  const hash = x => typeof x === 'string' && /^[a-f0-9]{64}$/.test(x);
  const hex = bytes => Array.from(bytes, n => n.toString(16).padStart(2,'0')).join('');
  const neu = () => hex(crypto.getRandomValues(new Uint8Array(16)));
  const format = '6–10 Zeichen aus A–Z und 2–9, ohne I und O.';
  function code(text) {
    const wert = typeof text === 'string' ? text.trim() : '';
    pruefe(wert, 'Bitte gib einen Klassencode ein.');
    pruefe(/^[A-HJ-NP-Za-hj-np-z2-9]{6,10}$/.test(wert), format);
    return wert.toUpperCase();
  }
  async function kennung(text) {
    const bytes = new TextEncoder().encode(code(text));
    pruefe(crypto.subtle, 'Bitte öffne SommerChem über HTTPS oder die lokale Vorschau.');
    return hex(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)));
  }
  function lesen(text) {
    let daten;
    try { daten = JSON.parse(text); }
    catch { throw Error('Die Datei enthält kein gültiges JSON.'); }
    // JSON.parse behält bei doppelten Schlüsseln nur den letzten Wert.
    const tokens = text.match(/"(?:[^"\\]|\\.)*"(?:\s*:)?/g) || [];
    const anzahl = tokens.filter(token=>token.endsWith(':')).length;
    let felder = 0;
    JSON.stringify(daten, (_, wert) => {
      if (objekt(wert)) felder += Object.keys(wert).length;
      return wert;
    });
    pruefe(anzahl === felder, 'Doppelte Feldnamen in der Datei.');
    return daten;
  }
  function validieren(daten, privat = false) {
    const basis = ['version','klassen'];
    if (privat) basis.push('ausgemustert');
    pruefe(exakt(daten,basis) && daten.version === 1 && Array.isArray(daten.klassen),
      privat ? 'Arbeitsdatei der Lehrkraft (Version 1) erwartet.' : 'Ungültiger Schülerexport.');
    const ids = new Set(), codes = new Set();
    if (privat) pruefe(Array.isArray(daten.ausgemustert) && daten.ausgemustert.every(hash),
      'Ungültige Liste ersetzter Codes.');
    const keys = ['id','stand','bereich','name','regeln',...(privat ? ['jahr','status','code'] : ['kennung'])];
    for (const [i,k] of daten.klassen.entries()) {
      pruefe(exakt(k,keys), 'Klasse Nr. ' + (i+1) + ' enthält fehlende oder unerwartete Felder.');
      pruefe(typeof k.name === 'string' && k.name.trim() === k.name && k.name.length > 0 &&
        k.name.length <= 60 && !/[\x00-\x1f]/.test(k.name), 'Klassenname mit 1–60 Zeichen erforderlich.');
      const ort = k.name + ' · ';
      pruefe(bereiche.includes(k.bereich), ort + 'Unbekannter Klassenbereich.');
      pruefe(id(k.id) && id(k.stand) && !ids.has(k.id), ort + 'Ungültige oder doppelte ID bzw. ungültiger Codestand.');
      ids.add(k.id);
      if (privat) {
        pruefe(['aktiv','inaktiv','archiviert'].includes(k.status), ort + 'Ungültiger Zustand.');
        pruefe(typeof k.jahr === 'string' && /^\d{4}\/\d{2}$/.test(k.jahr) &&
          k.jahr.slice(-2) === String(Number(k.jahr.slice(0,4))+1).slice(-2), ort + 'Schuljahr z. B. 2026/27.');
        pruefe(k.code === code(k.code), ort + 'Code bitte in Großbuchstaben speichern.');
      } else pruefe(hash(k.kennung), ort + 'Ungültige Codekennung.');
      const key = privat ? k.code : k.kennung;
      pruefe(!codes.has(key), ort + 'Dieser Code ist bereits vergeben.');
      codes.add(key);
      pruefe(objekt(k.regeln), ort + 'Modulregeln fehlen.');
      for (const [nr,regel] of Object.entries(k.regeln)) {
        const module = register[k.bereich].module;
        pruefe(Object.hasOwn(module,nr) && module[nr]?.kapitel, ort + 'Unbekanntes Modul „' + nr + '“.');
        const fehler = kurszugang.fehler(regel,Object.keys(module[nr].kapitel));
        pruefe(!fehler, ort + nr + ' · ' + fehler);
      }
    }
    return daten;
  }
  async function laden() {
    const res = await fetch(quelle, {cache:'no-store',signal:AbortSignal.timeout(8000)});
    pruefe(res.ok,'Klassenkonfiguration nicht erreichbar.');
    return validieren(lesen(await res.text()));
  }

  // Gemeinsame Schnittmenge für Kacheln, Direktziele, Nachbarn und Vorschau.
  function sichtbar(bereich, klasse, nr) {
    if (!bereiche.includes(bereich) || klasse?.bereich !== bereich ||
        (Object.hasOwn(klasse,'status') && klasse.status !== 'aktiv')) return [];
    const module = register[bereich].module;
    if (!Object.hasOwn(module,nr) || !module[nr]?.kapitel) return [];
    const {kapitel,regel} = module[nr], ids = Object.keys(kapitel);
    const allgemein = kurszugang.auswerten(regel,ids);
    const speziell = kurszugang.auswerten(klasse.regeln?.[nr],ids);
    return ids.filter(id => allgemein.erlaubt(id) && speziell.erlaubt(id) &&
      kapitel[id]?.titel && typeof kapitel[id].inhalt === 'string' && kapitel[id].inhalt.trim());
  }
  return {bereiche, neu, code, format, kennung, validieren, lesen, laden, sichtbar};
})();
