window.LKAuftragModell = (() => {
  'use strict';
  const kalender = new Intl.DateTimeFormat('sv-SE', {timeZone:'Europe/Berlin'});
  const heute = (zeit = new Date()) => kalender.format(zeit);
  const stunde = new Intl.DateTimeFormat('de-DE', {timeZone:'Europe/Berlin', hour:'2-digit', hourCycle:'h23'});
  const folgetag = tag => new Date(Date.parse(tag) + 86400000).toISOString().slice(0,10);
  function mitternacht(tag) {
    // Um 00:00 UTC gilt in Berlin noch der Versatz der lokalen Mitternacht.
    // So liegt die nächste Grenze auch an 23- und 25-Stunden-Tagen richtig.
    const utc = Date.parse(folgetag(tag));
    return utc - Number(stunde.formatToParts(utc).find(t => t.type === 'hour').value) * 3600000;
  }
  function frist(bis, tag) {
    if (!bis) return 'Ohne Frist';
    const wann = bis.split('-').reverse().join('.');
    if (bis < tag) return 'Frist abgelaufen am ' + wann;
    if (bis === tag) return 'Heute fällig · ' + wann;
    if (bis === folgetag(tag)) return 'Morgen fällig · ' + wann;
    return 'Fällig am ' + wann;
  }
  const datum = s => typeof s === 'string' && !s.startsWith('0000') && /^\d{4}-\d{2}-\d{2}$/.test(s) && Number.isFinite(Date.parse(s)) &&
    new Date(s).toISOString().slice(0,10) === s;
  const text = s => typeof s === 'string' && s.trim().length > 0;
  function eindeutig(liste) {
    return Array.isArray(liste) && liste.every(x => x && typeof x.id === 'string' &&
      /^[a-z][a-z0-9-]{0,39}$/.test(x.id)) && new Set(liste.map(x => x.id)).size === liste.length;
  }
  function format(t) {
    if (t.typ === undefined || t.typ === 'freitext') return true;
    if (!Array.isArray(t.hinweise) || t.hinweise.length !== 2 || !t.hinweise.every(text)) return false;
    if (t.typ === 'auswahl') {
      return eindeutig(t.optionen) && t.optionen.length >= 2 &&
        t.optionen.every(o => text(o.text) && text(o.feedback)) &&
        t.optionen.some(o => o.id === t.richtig);
    }
    return t.typ === 'zahl' && text(t.feld) && text(t.feedback) &&
      typeof t.soll === 'string' && /^-?\d+(?:\.\d+)?$/.test(t.soll);
  }
  // Die Nachkommastellen des Solltexts bestimmen die Genauigkeit.
  // Dezimalziffern direkt runden, damit halbe Schritte exakt bleiben.
  function gerundet(zahl, stellen) {
    const [ganz, rest = ''] = zahl.replace(/^[+-]/, '').split('.');
    const ziffern = ganz + rest.slice(0, stellen).padEnd(stellen, '0');
    const betrag = BigInt(ziffern) + (rest[stellen] >= '5' ? 1n : 0n);
    return zahl.startsWith('-') ? -betrag : betrag;
  }
  function bewerten(t, antwort) {
    const wert = antwort.trim();
    if (t.typ === 'auswahl') {
      if (!wert) return {status:'leer', text:'Wähle zuerst eine Antwort aus.'};
      const option = t.optionen.find(o => o.id === wert);
      if (!option) return {status:'ungueltig', text:'Diese Auswahl ist ungültig. Wähle eine der angegebenen Antworten.'};
      return {status:option.id === t.richtig ? 'richtig' : 'falsch', text:option.feedback};
    }
    if (t.typ !== 'zahl') return null;
    if (!wert) return {status:'leer', text:'Trage zuerst deinen Zahlenwert ein.'};
    const zahl = wert.replace('−', '-').replace(',', '.');
    if (!/^[+-]?\d+(?:\.\d+)?$/.test(zahl)) {
      return {status:'ungueltig', text:'Ungültige Eingabe. Gib nur eine Zahl ein. Setze ein Komma oder einen Punkt zwischen die Ziffern.'};
    }
    const stellen = t.soll.split('.')[1]?.length ?? 0;
    if (gerundet(zahl, stellen) !== gerundet(t.soll, stellen)) return {status:'falsch', text:t.feedback};
    return {status:'richtig', text:'Dein Wert stimmt bei der geforderten Genauigkeit.'};
  }
  function pruefen(liste) {
    if (!eindeutig(liste)) return false;
    return liste.every(a =>
      text(a.titel) && text(a.ziel) && text(a.sicherung) &&
      Number.isInteger(a.minuten) && a.minuten > 0 &&
      (a.vorschau === undefined || typeof a.vorschau === 'boolean') &&
      (a.start === undefined || datum(a.start)) && (a.bis === undefined || datum(a.bis)) &&
      (!a.start || !a.bis || a.start <= a.bis) &&
      eindeutig(a.aufgaben) && a.aufgaben.some(t => !t.freiwillig) &&
      a.aufgaben.every(t => text(t.titel) && text(t.text) && format(t) &&
        (t.freiwillig === undefined || typeof t.freiwillig === 'boolean') &&
        (!t.hinweis || text(t.hinweis)) &&
        (!t.link || (text(t.link.titel) && /^(Grundlagen|SaeureBase|ChemieLK_Abitur2028_Gleichgewicht)\/[a-zA-Z0-9_/-]+\.html(#[a-zA-Z0-9_/-]+)?$/.test(t.link.pfad)))));
  }
  function auswahl(liste, entwicklung, tag = heute()) {
    const aktuell = [], archiv = [];
    for (const a of liste) {
      if ((a.vorschau && !entwicklung) || (a.start && tag < a.start)) continue;
      (a.bis && tag > a.bis ? archiv : aktuell).push(a);
    }
    aktuell.sort((a,b) => a.bis && b.bis ? a.bis.localeCompare(b.bis) : Number(!!b.bis) - Number(!!a.bis));
    archiv.sort((a,b) => b.bis.localeCompare(a.bis));
    return {aktuell, archiv};
  }
  // Beide Richtungen verwenden nur geprüfte Katalog-IDs und den hinterlegten Fachpfad.
  const aufgabenHash = (a,t) => '#auftrag-' + a.id + '/' + t.id;
  function nachlesen(a,t) {
    const [pfad, abschnitt] = t.link.pfad.split('#');
    return pfad + '?auftrag=' + a.id + '&aufgabe=' + t.id + (abschnitt ? '#' + abschnitt : '');
  }
  const key = (a,t) => 'la/' + a.id + '/' + t.id + '/';
  const liste = pruefen(window.LKAuftraege) ? window.LKAuftraege : null;
  return Object.freeze({liste, pruefen, bewerten, heute, mitternacht, frist, auswahl, key, aufgabenHash, nachlesen});
})();
