(() => {
  'use strict';
  const by = id => document.getElementById(id);
  const menu = by('menue'), nav = by('hauptmenue');
  const klein = matchMedia('(max-width: 960px)');
  function schalten(offen) {
    menu.setAttribute('aria-expanded', String(offen));
    nav.hidden = klein.matches && !offen;
  }
  schalten(false);
  klein.addEventListener('change', () => schalten(false));
  menu.onclick = () => {
    schalten(nav.hidden);
    if (!nav.hidden) nav.querySelector('a').focus();
  };
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && klein.matches && !nav.hidden) {
      schalten(false);
      menu.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) schalten(false);
  });
  document.addEventListener('focusin', event => {
    if (!nav.contains(event.target) && event.target !== menu) schalten(false);
  });
  document.querySelector('.skip').onclick = event => {
    event.preventDefault();
    by('inhalt').focus();
  };
  // Die Auftragsformulare bleiben beim Ansichtswechsel mitsamt ihren Eingaben erhalten.
  const auftraege = by('lernauftraege'), entdecken = by('entdecken');
  const zurueck = document.querySelector('.rueckweg');
  function seite(sprung) {
    const hash = location.hash;
    const lernen = /^#(themenmodule|grundlagen|gleichgewichte|naturstoffe|modul0[0-5])$/.test(hash);
    const auftrag = hash === '#lernauftraege' || hash === '#lernauftraege-archiv' || hash.startsWith('#auftrag-');
    const element = hash === '#entdecken';
    const ziel = auftrag ? '#lernauftraege' : element ? '#entdecken' : lernen ? '#themenmodule' : '#startseite';
    by('startinhalt').hidden = auftrag || element;
    auftraege.hidden = !auftrag;
    entdecken.hidden = !element;
    zurueck.hidden = !auftrag && !element;
    for (const link of nav.querySelectorAll('a')) {
      if (link.hash === ziel) link.setAttribute('aria-current','page');
      else link.removeAttribute('aria-current');
    }
    schalten(false);
    if (!sprung || hash.startsWith('#auftrag-')) return;
    if (hash === '#startseite' || !hash) {
      by('inhalt').focus({preventScroll:true});
      window.scrollTo(0,0);
    } else if (element || lernen || hash === '#tageselement') {
      const abschnitt = by(hash.slice(1));
      if (!abschnitt) return;
      abschnitt.tabIndex = -1;
      abschnitt.focus({preventScroll:true});
      (element ? zurueck : abschnitt).scrollIntoView({block:'start'});
    }
  }
  // Den bestehenden Link des Grundlagenmoduls erst nach der Freigabe ergänzen.
  window.addEventListener('DOMContentLoaded', async () => {
    const {regel} = await grundlagen.routen();
    const status = by('modul00').querySelector('.go');
    if (regel.einzeln && status) {
      status.classList.add('teilweise');
      status.textContent = 'Teilweise freigegeben';
    }
  });
  seite(false);
  window.addEventListener('hashchange', () => seite(true));
  nav.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (link && link.hash === location.hash && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
      event.preventDefault();
      seite(true);
      if (link.hash === '#lernauftraege') {
        auftraege.focus({preventScroll:true});
        zurueck.scrollIntoView({block:'start'});
      }
    }
  });
})();
