(() => {
  'use strict';
  const basis = new URL('.', document.currentScript.src);
  const anfragen = new Map();

  // Klassische lokale Skripte funktionieren auch beim Öffnen der index.html im Dateisystem.
  function lade(datei) {
    if (!anfragen.has(datei)) {
      const anfrage = new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.onload = resolve;
        script.onerror = () => {
          script.remove();
          reject(new Error(datei));
        };
        script.src = new URL(datei, basis).href;
        document.head.append(script);
      }).catch(fehler => {
        anfragen.delete(datei);
        throw fehler;
      });
      anfragen.set(datei, anfrage);
    }
    return anfragen.get(datei);
  }

  function ersatzdaten(daten) {
    if (daten.fallbackGroups) {
      return {kind:'gruppen', view:daten.view, labels:daten.fallbackGroups.labels,
        points:daten.fallbackGroups.atoms.map(i=>daten.atoms[i].slice(2,5))};
    }
    const helix=daten.secondary?.find(s=>s[0]==='alpha');
    if (!helix || !daten.backbone) throw Error('Ersatzansicht nicht vorhanden');
    return {kind:'spur',view:daten.view,points:daten.backbone.map(([i])=>daten.atoms[i].slice(2,5)),
      helix:helix.slice(1),helixNamen:helix.slice(1).map(r=>daten.groups[r-1].label)};
  }

  customElements.define('naturstoff-modell', class extends HTMLElement {
    connectedCallback() {
      this.schalter = this.querySelector('[data-umschalten]');
      this.buehne = this.querySelector('[data-buehne]');
      this.standbild = this.querySelector('img');
      this.steuerung = this.querySelector('[data-steuerung]');
      this.status = this.querySelector('[data-modellstatus]');
      this.schalter.hidden = false;
      this.schalter.onclick = () => this.umschalten();
      this.steuerung.onclick = event => {
        const richtung = event.target.closest('button')?.dataset.blick;
        if (richtung) this.kamera?.bewegen(richtung);
      };
    }

    disconnectedCallback() {
      this.versuch = null;
      this.kamera?.cleanup?.();
      this.kamera = null;
    }

    async umschalten() {
      if (this.kamera || this.versuch) {
        this.zeigeStandbild('Standbild · Ausgangsansicht');
        return;
      }
      const versuch = this.versuch = {};
      this.status.textContent = 'Das räumliche Modell wird geladen.';
      this.schalter.textContent = 'Laden abbrechen';
      try {
        const id = this.dataset.modell;
        await lade(id + '.js');
        const daten=window.NaturstoffDaten[id];
        const aktuell=()=>this.versuch===versuch && this.isConnected;
        if(!aktuell())return;
        let ersatz=false;
        try {
          const webgl = 'WebGLRenderingContext' in window || 'WebGL2RenderingContext' in window;
          const bibliothek = webgl ? Promise.all([lade('vendor/3dmol-2.5.5/3Dmol-min.js'),lade('webgl-ansicht.js')]).catch(()=>null) : null;
          await Promise.all([bibliothek,lade('raumgrafik.js'),lade('betrachter.js')]);
          if(!aktuell())return;
          this.kamera=window.NaturstoffBetrachter(this,daten);
        } catch {
          if (id.startsWith('atlas-')) {
            if (aktuell()) this.zeigeStandbild('Die räumliche Ansicht ist hier nicht verfügbar. Die Strukturformel zeigt alle Verknüpfungen.');
            return;
          }
          await lade('ansicht.js');
          if(!aktuell())return;
          this.buehne.replaceChildren();
          this.kamera=window.NaturstoffAnsicht(this.buehne,ersatzdaten(daten),this.dataset.modellname);
          this.buehne.hidden=false;this.standbild.hidden=true;this.steuerung.hidden=false;
          this.querySelector('figcaption').hidden=true;
          ersatz=true;
        }
        this.schalter.textContent = 'Standbild anzeigen';
        this.status.textContent = ersatz
          ? 'Vereinfachte SVG-Ansicht. Ziehe zum Drehen oder nutze die Schaltflächen. '+(daten.kind==='protein'?'Die dicke Spur zeigt die α-Helix.':'Volle Keile zeigen nach vorn, gestrichelte nach hinten.')
          : 'Ziehe seitlich zum Drehen oder verwende die Pfeiltasten im Bild. Tippe auf das Modell, um eine Gruppe oder einen Rest auszuwählen.';
        this.versuch = null;
      } catch {
        if (this.versuch === versuch) this.zeigeStandbild('Das 3D-Modell konnte nicht geladen werden. Das beschriftete Standbild ist verfügbar. Du kannst es erneut versuchen.');
      }
    }

    zeigeStandbild(meldung) {
      this.versuch = null;
      this.kamera?.cleanup?.();
      this.kamera = null;
      this.buehne.replaceChildren();
      this.querySelector('figcaption').hidden=false;
      this.buehne.hidden = true;
      this.standbild.hidden = false;
      this.steuerung.hidden = true;
      this.schalter.textContent = '3D-Modell öffnen';
      this.status.textContent = meldung;
    }
  });
})();
