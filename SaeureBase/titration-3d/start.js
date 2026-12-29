// Die Grafikbibliothek und das Labor werden erst beim ersten Aufruf geladen.
(() => {
  'use strict';
  const base = new URL('.', document.currentScript.src);
  const host = document.getElementById('versuch-3d');
  const pane = host.closest('[data-pane]');
  function load(file) {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = new URL(file, base);
      script.onload = resolve;
      script.onerror = reject;
      document.head.append(script);
    });
  }
  async function start() {
    if (pane.hidden) return;
    watcher.disconnect();
    host.setAttribute('aria-busy','true');
    try {
      // Bei fehlender WebGL-Bibliothek bleibt die SVG-Ansicht verfügbar.
      await Promise.all([load('chem.js'), load('three.min.js').catch(() => {})]);
      await load('labor.js?v=6.19m');
    } catch {
      host.textContent = 'Das 3D-Labor konnte nicht geladen werden. Lade die Seite neu oder nutze den Kurvenvergleich unten.';
    } finally {
      host.removeAttribute('aria-busy');
    }
  }
  const watcher = new MutationObserver(start);
  watcher.observe(pane,{attributes:true,attributeFilter:['hidden']});
  start();
})();
