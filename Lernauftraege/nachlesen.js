(() => {
  'use strict';
  const model = window.LKAuftragModell;
  if (!model?.liste || !location.search) return;
  const start = new URL('../index.html', document.currentScript.src);
  const params = new URLSearchParams(location.search);
  const {aktuell, archiv} = model.auswahl(model.liste, false);
  const auftrag = [...aktuell, ...archiv].find(a => a.id === params.get('auftrag'));
  const aufgabe = auftrag?.aufgaben.find(t => t.id === params.get('aufgabe'));
  if (!aufgabe?.link) return;

  // Nur am exakt zugeordneten Kapitel und Abschnitt, unabhängig vom Verlauf.
  const ziel = new URL(model.nachlesen(auftrag, aufgabe), start);
  const stelle = document.getElementById(ziel.hash.slice(1))?.querySelector('[data-nachlesen]');
  if (!stelle) return;
  const zurueck = document.createElement('a');
  start.hash = model.aufgabenHash(auftrag, aufgabe);
  zurueck.href = start.href;
  zurueck.className = 'btn primary print-hide';
  zurueck.textContent = '← Zurück zu Aufgabe ' + (auftrag.aufgaben.indexOf(aufgabe) + 1);
  function zeigen() {
    if (location.href !== ziel.href || stelle.closest('[hidden]')) {
      zurueck.remove();
      return;
    }
    stelle.after(zurueck);
    zurueck.focus({preventScroll:true});
    stelle.scrollIntoView({block:'center'});
  }
  window.addEventListener('pageshow', () => setTimeout(zeigen, 80));
  window.addEventListener('hashchange', zeigen);
})();
