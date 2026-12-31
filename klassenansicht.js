const SommerChemKlassenansicht = (() => {
  'use strict';
  const K = SommerChemKlassen;
  const {register} = SommerChemBereiche;
  function element(tag,text) {
    const e = document.createElement(tag);
    if (text) e.textContent = text;
    return e;
  }
  function knopf(text,klick) {
    const b = element('button',text);
    b.type = 'button';
    b.onclick = klick;
    return b;
  }
  function adresse(bereich,modul,kapitel) {
    const p = new URLSearchParams({bereich});
    if (modul) p.set('modul',modul);
    if (kapitel) p.set('kapitel',kapitel);
    return '?' + p;
  }
  // Keine Kapiteltexte im DOM, bevor beide Regeln geprüft wurden.
  function inhalt(root,bereich,klasse,{modul,kapitel},wechsel,vorschau = false) {
    const module = register[bereich].module;
    function link(text,nr,id) {
      if (vorschau) return knopf(text,()=>wechsel(nr,id));
      const a = element('a',text);
      a.href = adresse(bereich,nr,id);
      a.onclick = e => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.defaultPrevented) return;
        e.preventDefault();
        wechsel(nr,id);
      };
      return a;
    }
    const nav = element('div');
    nav.className = 'klassenlinks';
    if (modul == null && kapitel == null) {
      for (const [nr,m] of Object.entries(module)) {
        const ids = K.sichtbar(bereich,klasse,nr);
        if (ids.length) nav.append(link(m.titel + ' · ' + ids.length + ' Kapitel',nr));
      }
      root.append(nav.childElementCount ? nav : element('p','Für deine Klasse sind noch keine Kapitel freigegeben.'));
      return;
    }
    const ids = modul ? K.sichtbar(bereich,klasse,modul) : [];
    if (!ids.length || (kapitel != null && !ids.includes(kapitel))) {
      root.append(element('p','Dieses Ziel ist für deine Klasse nicht freigegeben oder noch nicht verfügbar.'),link('Zur Klassenübersicht'));
      return;
    }
    const m = module[modul];
    root.append(element('h3',m.titel));
    if (kapitel == null) {
      for (const id of ids) nav.append(link(m.kapitel[id].titel,modul,id));
      root.append(nav,link('Zur Klassenübersicht'));
    } else {
      const i = ids.indexOf(kapitel), seite = m.kapitel[kapitel];
      root.append(element('h4',seite.titel),element('p',seite.inhalt));
      if (i > 0) nav.append(link('← ' + m.kapitel[ids[i-1]].titel,modul,ids[i-1]));
      nav.append(link('Kapitelübersicht',modul));
      if (i+1 < ids.length) nav.append(link(m.kapitel[ids[i+1]].titel + ' →',modul,ids[i+1]));
      root.append(nav);
    }
  }

  function start(bereich,root) {
    root.id = 'klassenwahl';
    root.className = 'startkarte';
    root.setAttribute('aria-label','Meine Klasse');
    const key = 'sommerchem:' + new URL('.',location.href).pathname + 'klasse:v1:' + bereich;
    let temporaer = false, lokal = null, generation = 0;
    function lesen() {
      if (temporaer) return lokal;
      let text;
      try { text = localStorage.getItem(key); }
      catch { temporaer = true; return lokal; }
      try { return JSON.parse(text); } catch { return {}; }
    }
    function merken(k) {
      lokal = k ? {id:k.id,stand:k.stand} : null;
      try {
        if (lokal) localStorage.setItem(key,JSON.stringify(lokal));
        else localStorage.removeItem(key);
        temporaer = false;
      } catch {
        temporaer = true;
        try { localStorage.removeItem(key); } catch { /* Speicher blockiert */ }
      }
    }
    const ziel = () => {
      const p = new URLSearchParams(location.search);
      return {modul:p.get('modul'),kapitel:p.get('kapitel')};
    };
    function wechseln(nr,id) {
      history.pushState(null,'',adresse(bereich,nr,id));
      zeigen(true);
    }
    function meldung(text) {
      const p = element('p',text);
      p.setAttribute('role','status');
      root.append(p);
    }
    async function zeigen(fokus = false) {
      const lauf = ++generation;
      root.hidden = true;
      root.replaceChildren();
      let klassen;
      try { klassen = (await K.laden()).klassen.filter(k => k.bereich === bereich); }
      catch {
        if (lauf !== generation) return;
        meldung('Die Klassenzuordnung konnte nicht geprüft werden. Versuche es später erneut.');
        root.append(knopf('Erneut versuchen',()=>zeigen(true)));
        if (ziel().modul != null || ziel().kapitel != null)
          root.append(knopf('Zur Bereichsübersicht',()=>wechseln()));
        root.hidden = false;
        return;
      }
      if (lauf !== generation) return;
      const gespeichert = lesen();
      const aktuell = klassen.find(k => k.id === gespeichert?.id && k.stand === gespeichert.stand);
      if (gespeichert && !aktuell) {
        merken(null);
        meldung('Deine bisherige Zuordnung ist nicht mehr gültig. Frage deine Lehrkraft nach dem aktuellen Code.');
      }
      const route = ziel();
      if (!klassen.length) {
        if (route.modul != null || route.kapitel != null) {
          meldung('Dieses Ziel ist noch nicht verfügbar.');
          root.append(knopf('Zur Bereichsübersicht',()=>wechseln()));
        }
        root.hidden = !root.childElementCount;
        return;
      }
      const titel = element('h2',aktuell?.name || 'Deine Klasse');
      titel.tabIndex = -1;
      root.prepend(titel);
      if (temporaer) meldung('Dein Browser blockiert das Speichern. Die Zuordnung gilt nur auf dieser Seite bis zum Neuladen.');
      const formular = element('form');
      formular.autocomplete = 'off';
      const feld = element('input');
      feld.id = 'klassencode';
      feld.autocomplete = 'off';
      feld.spellcheck = false;
      feld.autocapitalize = 'characters';
      feld.setAttribute('aria-describedby','codeinfo codefehler');
      const label = element('label','Klassencode');
      label.htmlFor = feld.id;
      const info = element('p','Den Code erhältst du von deiner Lehrkraft. ' + K.format);
      info.id = 'codeinfo';
      const fehler = element('p');
      fehler.id = 'codefehler';
      fehler.setAttribute('role','alert');
      const oeffnen = knopf(aktuell ? 'Klasse wechseln' : 'Code eingeben',()=>{
        oeffnen.hidden = true;
        formular.hidden = false;
        feld.focus();
      });
      // Auch eine bereits laufende Prüfung darf nach Abbruch nichts mehr ändern.
      let versuch = 0;
      const abbrechen = knopf('Abbrechen',()=>{
        versuch++;
        senden.disabled = false;
        feld.readOnly = false;
        formular.hidden = true;
        feld.value = fehler.textContent = '';
        feld.removeAttribute('aria-invalid');
        oeffnen.hidden = false;
        oeffnen.focus();
      });
      const senden = element('button','Bestätigen');
      senden.type = 'submit';
      const zeile = element('div');
      zeile.className = 'klassenlinks';
      zeile.append(feld,senden,abbrechen);
      formular.append(info,label,zeile,fehler);
      formular.onkeydown = e => { if (e.key === 'Escape') abbrechen.click(); };
      formular.onsubmit = async e => {
        e.preventDefault();
        if (senden.disabled) return;
        const nr = ++versuch;
        senden.disabled = true;
        feld.readOnly = true;
        try {
          const wert = await K.kennung(feld.value);
          const daten = await K.laden().catch(()=>{throw Error('Der Code konnte gerade nicht geprüft werden. Bitte erneut versuchen.');});
          if (lauf !== generation || nr !== versuch) return;
          const k = daten.klassen.find(k => k.bereich === bereich && k.kennung === wert);
          if (!k) throw Error('Dieser Code ist hier nicht gültig oder nicht mehr aktiv. Bitte prüfe ihn.');
          merken(k);
          if (aktuell) history.replaceState(null,'',adresse(bereich));
          zeigen(true);
        } catch (err) {
          if (lauf !== generation || nr !== versuch) return;
          fehler.textContent = err.message;
          feld.setAttribute('aria-invalid','true');
          if (!formular.hidden) feld.select();
        } finally {
          if (nr === versuch) {
            senden.disabled = false;
            feld.readOnly = false;
          }
        }
      };
      if (aktuell) {
        inhalt(root,bereich,aktuell,route,wechseln);
        const aktionen = element('div');
        aktionen.className = 'klassenlinks';
        aktionen.append(oeffnen,knopf('Klasse verlassen',()=>{
          merken(null);
          history.replaceState(null,'',adresse(bereich));
          zeigen(true);
        }));
        root.append(aktionen);
      } else {
        if (route.modul != null || route.kapitel != null) {
          meldung('Für diesen Link benötigst du die passende Klassenzuordnung.');
          root.append(knopf('Zur Bereichsübersicht',()=>wechseln()));
        }
        root.append(oeffnen);
      }
      formular.hidden = !!aktuell;
      oeffnen.hidden = !formular.hidden;
      root.append(formular);
      root.hidden = false;
      if (fokus) titel.focus();
    }
    window.addEventListener('storage',e=>{
      if (e.key === key || e.key === null) zeigen();
    });
    window.addEventListener('popstate',()=>zeigen(true));
    window.addEventListener('pagehide',()=>{
      generation++;
      root.replaceChildren();
      root.hidden = true;
    });
    zeigen();
  }
  return {start,inhalt};
})();
