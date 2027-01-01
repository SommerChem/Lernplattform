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
    script.onload = () => fertig(fehler ? null : window.kursFreigaben);
    script.onerror = () => fertig(null);
    script.src = datei.href;
    document.head.append(script);
  });

  async function fuer(nummer, kennungen) {
    const regel = (await bereit)?.[nummer];
    const gueltig = regel && Object.keys(regel).length === 2 &&
      Array.isArray(regel.liste) && [...regel.liste].every(id => kennungen.includes(id));
    const alle = Boolean(gueltig && regel.modus === 'alle');
    const einzeln = Boolean(gueltig && regel.modus === 'einzeln');
    const offen = new Set(einzeln ? regel.liste : []);
    return { alle, einzeln, aktiv: alle || einzeln, erlaubt: id => alle || offen.has(id) };
  }
  const modul03 = fuer('03', [
    ...Array.from({ length: 15 }, (_, i) => 'A' + String(i + 1).padStart(2, '0')), 'lernzettel'
  ]);
  const schloss = '<svg class="kurs-schloss" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><rect x="4.5" y="10" width="15" height="11" rx="2.5"/><path d="M7.5 10V7a4.5 4.5 0 0 1 9 0v3M12 14.5v2"/></svg>';

  // Eine eingefrorene Seite kann noch einen alten Freigabestand enthalten.
  window.addEventListener('pagehide', event => {
    if (event.persisted) document.documentElement.style.visibility = 'hidden';
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) location.reload();
  });
  return { modul03, schloss, fuer };
})();
