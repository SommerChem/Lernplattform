// Einstieg für neue statische Kapitel. Der Inhalt bleibt bis zur Prüfung im Template.
(async () => {
  'use strict';
  const main = document.querySelector('main');
  const vorlage = document.getElementById('fachinhalt');
  const {basis,register,aktiv,seite} = SommerChemBereiche;
  const bereich = register[aktiv];
  const retour = document.createElement('a');
  retour.href = new URL('?bereich=' + (aktiv || 'auswahl'),basis);
  retour.textContent = '← ' + (bereich?.titel || 'Lernbereich wählen');
  const status = document.createElement('p');
  status.setAttribute('role','status');
  status.textContent = 'Freigabe wird geprüft …';
  const warnung = document.createElement('p');
  warnung.setAttribute('role','alert');
  warnung.id = 'ls-info';
  main.replaceChildren(retour,status,warnung);
  if (!seite || !bereich || bereich.fehler) {
    status.textContent = 'Unbekannter Lernbereich oder fehlerhafter Fachkatalog.';
    return;
  }
  // Klassische Skripte in Abhängigkeitsreihenfolge aus derselben Installation laden.
  function laden(...dateien) {
    return Promise.all(dateien.map(pfad=>new Promise((resolve,reject)=>{
      const script = document.createElement('script');
      script.async = false;
      script.onload = resolve;
      script.onerror = reject;
      script.src = new URL(pfad + '.js?v=7.0d',basis);
      document.head.append(script);
    })));
  }
  try {
    await laden('Lernauftraege/modell','Lernauftraege/gruppen','kurszugang');
    const fach = await kurszugang.fach;
    retour.href = fach.zurueck;
    const modul = fach.module.find(m=>m.id === seite.modul);
    const k = modul?.kapitel.find(k=>k.id === seite.kapitel);
    if (!k || new URL(k.url).pathname !== location.pathname || new URL(k.url).origin !== location.origin) {
      status.textContent = 'Dieses Kapitel ist unter dieser Adresse nicht registriert.';
      return;
    }
    if (!k.href) {
      status.textContent = 'Dieses Kapitel ist gesperrt. Deine bisherigen Einträge bleiben erhalten.';
      return;
    }
    const inhalt = vorlage.content;
    const inputs = new Map();
    for (const el of inhalt.querySelectorAll('[data-feld]')) {
      const key = modul.id + '/' + el.dataset.feld;
      const bool = bereich.felder[key] === 'bool';
      if (!k.keys.includes(key) || inputs.has(key) ||
          !el.matches(bool ? 'input[type=checkbox]' : 'textarea,input[type=text]')) {
        throw Error('Unbekanntes, doppeltes oder ungeeignetes Fachfeld ' + key);
      }
      inputs.set(key,el);
    }
    if (inputs.size !== k.keys.length) throw Error('Registrierte Fachfelder fehlen auf der Seite.');
    await laden('schnellcheck/stand','schnellcheck/register','lernstand-vertrag',
      'lernstand-vergleich','lernstand-bereich','lernstand-speicher');
    const api = await SommerChemStand;
    const offen = new Set();
    function verlassen(e) {
      e.preventDefault();
      e.returnValue = true;
    }
    for (const [key,el] of inputs) {
      const haken = el.type === 'checkbox';
      const prop = haken ? 'checked' : 'value';
      if (!haken) el.maxLength = 16000;
      let vorher;
      try {
        if (api.blocked) throw Error(api.notice);
        vorher = api.feld(key);
        el[prop] = vorher ?? (haken ? false : '');
      } catch {
        el.disabled = true;
        warnung.textContent = api.notice || 'Gespeicherte Eingabe nicht lesbar. Das Feld bleibt zum Schutz deiner Daten gesperrt.';
        continue;
      }
      window.addEventListener('storage',event=>{
        if (!api.betrifft(key,event) || api.blocked) return;
        if (offen.has(key) || document.activeElement === el) {
          warnung.textContent = 'Auch in einem anderen Tab bearbeitet. Kopiere offene Eingaben und lade die Seite neu.';
          return;
        }
        try {
          vorher = api.feld(key);
          el[prop] = vorher ?? (haken ? false : '');
          if (!offen.size) status.textContent = 'Stand aus einem anderen Tab aktualisiert.';
        } catch {
          el.disabled = true;
          warnung.textContent = 'Geänderter Speicherwert nicht lesbar. Das Feld bleibt gesperrt.';
        }
      });
      el.addEventListener('input',()=>{
        try {
          vorher = api.feld(key,el[prop],vorher);
          offen.delete(key);
          if (!offen.size) {
            window.removeEventListener('beforeunload',verlassen);
            status.textContent = 'Änderungen in diesem Browser gespeichert.';
          }
        } catch (e) {
          offen.add(key);
          window.addEventListener('beforeunload',verlassen);
          status.textContent = 'Nicht gespeichert. ' + (e.name === 'QuotaExceededError' ?
            'Speicher voll. Kopiere offene Eingaben und gib Speicherplatz frei.' :
            'Kopiere offene Eingaben und lade die Seite neu. Prüfe den Speicher und andere Tabs.');
        }
      });
    }
    const titel = document.createElement('h1');
    titel.textContent = k.titel;
    document.title = k.titel + ' · ' + bereich.titel + ' · SommerChem';
    status.textContent = modul.titel;
    if (api.notice) warnung.textContent = api.notice;
    main.append(titel,inhalt);
    if (!api.blocked) {
      try { fach.merken(modul.id,k.id); }
      catch { warnung.textContent ||= 'Fortsetzen konnte nicht gespeichert werden. Prüfe den Browserspeicher.'; }
    }
    const anker = document.getElementById(location.hash.slice(1));
    if (anker && main.contains(anker)) anker.scrollIntoView();
  } catch (e) {
    console.error(e);
    status.textContent = 'Das Kapitel konnte nicht vollständig geladen werden. Prüfe die Adresse und lade die Seite neu.';
  }
})();
