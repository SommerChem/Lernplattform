'use strict';

customElements.define('stereo-vergleich', class extends HTMLElement {
  connectedCallback() {
    const {plaetze,alanin,drehen,struktur,ausrichten} = stereoGeometrie;
    this.innerHTML = `
      <label>Modellpaar <select><option value="spiegel">Alanin und sein Spiegelbild</option><option value="kopie">Alanin und seine gedrehte Kopie</option><option value="glycin">Glycin und sein Spiegelbild</option></select></label>
      <div class="stereo-paar"><figure><figcaption>Referenz · fest</figcaption><div data-links></div></figure>
      <figure><figcaption>Vergleich · drehbar</figcaption><div data-rechts tabindex="0" role="group" aria-label="Vergleichsmodell drehen. Pfeiltasten oder Ziehen, Pos1 setzt die Ansicht zurück."></div></figure></div>
      <div class="stereo-steuerung"><button data-aktion="links">← Drehen</button><button data-aktion="rechts">Drehen →</button><button data-aktion="hoch">Nach oben kippen</button><button data-aktion="tief">Nach unten kippen</button></div>
      <div class="stereo-steuerung"><button class="btn" data-aktion="abgleich">An NH₂ und COOH ausrichten</button><button data-aktion="start">Ansicht zurücksetzen</button></div>
      <figure data-deckung hidden><figcaption>Überlagerung · Referenz und ausgerichtetes Modell</figcaption><div></div><p>Eine gemeinsame Beschriftung bedeutet Deckung. Zwei Angaben stehen in der Reihenfolge Referenz / Vergleich.</p></figure>
      <p role="status"></p><details><summary>Hilfe zum Vergleichen</summary><p>Jede Linie beginnt am zentralen Kohlenstoffatom. Ein breiter, voller Keil kommt dir entgegen, ein gestrichelter weist nach hinten. Ziehe am rechten Modell oder benutze die Pfeiltasten. Auf dem Touchscreen dreht seitliches Wischen, die Kipptasten ändern die Höhe. Richte beide Modelle an den ersten zwei Gruppen aus und vergleiche dann die übrigen Plätze.</p></details>`;
    const feld = this.querySelector('select'), rechts=this.querySelector('[data-rechts]'), status=this.querySelector('[role=status]');
    const deckung=this.querySelector("[data-deckung]");
    let basis, gier, nick;
    function zeichne() {
      deckung.hidden=true;
      const namen=feld.value==='glycin' ? ['NH₂','COOH','H','H'] : alanin;
      const beschreibung=(punkte) => punkte.map(([x,y,z],i)=>namen[i]+' '+(Math.abs(x)<.1?'mittig':x<0?'links':'rechts')+', '+(Math.abs(y)<.1?'auf Zentrumshöhe':y>0?'oben':'unten')+', '+(Math.abs(z)<.08?'in der Ebene':z>0?'vorn':'hinten')).join('. ');
      const ansicht=basis.map(p=>drehen(p,gier,nick));
      rechts.innerHTML=struktur(ansicht,namen,'Räumliche Vergleichsansicht. '+beschreibung(ansicht));
      return namen;
    }
    const start=() => {
      const namen=feld.value==='glycin' ? ['NH₂','COOH','H','H'] : alanin;
      this.querySelector('[data-links]').innerHTML=struktur(plaetze,namen,'Referenz. Aminogruppe links vorn, H rechts vorn, COOH oben hinten, '+namen[2]+' unten hinten.');
      basis=feld.value==='kopie' ? plaetze.map(p=>drehen(p,0,0,70)) : plaetze.map(([x,y,z])=>[-x,y,z]);
      gier=0; nick=0; zeichne();
      status.textContent='Welche Gruppen kannst du gleichzeitig an denselben Platz bringen?';
    };
    function aktion(action) {
      if (action==='start') return start();
      if (action==='abgleich') {
        basis=ausrichten(basis.map(p=>drehen(p,gier,nick))); gier=0; nick=0;
        const namen=zeichne();
        const belegung=plaetze.map((p,i)=>{
          const j=basis.findIndex(b=>Math.hypot(...b.map((x,k)=>x-p[k]))<1e-6);
          return namen[i]===namen[j] ? namen[i] : namen[i]+' / '+namen[j];
        });
        deckung.querySelector('div').innerHTML=struktur(plaetze,belegung,'Überlagerung. Links vorn '+belegung[0]+', oben hinten '+belegung[1]+', unten hinten '+belegung[2]+', rechts vorn '+belegung[3]+'.');
        deckung.hidden=false;
        status.textContent=feld.value==='spiegel' ? 'NH₂ und COOH decken sich. Am unteren hinteren Platz steht links CH₃ und rechts H. Am rechten vorderen Platz ist es umgekehrt. Die vier Gruppen lassen sich nicht gleichzeitig überlagern.' :
          feld.value==='glycin' ? 'NH₂ und COOH decken sich. An beiden übrigen Plätzen liegt jeweils H auf H. Alle vier Bindungsrichtungen sind gleich besetzt.' :
          'An allen vier Plätzen stehen dieselben Gruppen in derselben Tiefe. Die gedrehte Kopie deckt sich vollständig mit der Referenz.';
      } else {
        gier += ({links:-15,rechts:15}[action]||0); nick += ({hoch:15,tief:-15}[action]||0);
        zeichne(); status.textContent='Vergleiche Position und Tiefe der vier Gruppen.';
      }
    }
    this.onclick=e=>{const a=e.target.closest('[data-aktion]');if(a) aktion(a.dataset.aktion);};
    feld.onchange=start;
    rechts.onkeydown=e=>{
      const a={ArrowLeft:'links',ArrowRight:'rechts',ArrowUp:'hoch',ArrowDown:'tief',Home:'start'}[e.key];
      if(a){e.preventDefault();aktion(a);}
    };
    let zug=null;
    rechts.onpointerdown=e=>{
      if(!e.isPrimary || e.button!==0) return;
      zug={id:e.pointerId,x:e.clientX,y:e.clientY};
      try { rechts.setPointerCapture(e.pointerId); } catch { /* synthetischer Zeiger */ }
    };
    rechts.onpointermove=e=>{
      if(zug?.id!==e.pointerId) return;
      gier+=(e.clientX-zug.x)*.7;
      if(e.pointerType!=='touch') nick-=(e.clientY-zug.y)*.7;
      zug.x=e.clientX; zug.y=e.clientY; zeichne();
      status.textContent='Vergleiche Position und Tiefe der vier Gruppen.';
    };
    rechts.onlostpointercapture=rechts.onpointercancel=rechts.onpointerup=()=>{zug=null;};
    start();
  }
});

customElements.define('fischer-werkstatt', class extends HTMLElement {
  connectedCallback(){
    const {plaetze,alanin,drehen,struktur}=stereoGeometrie;
    this.innerHTML=`
      <label>Ausgangsmodell <select><option value="L">Alanin · Modell A</option><option value="D">Alanin · Modell B</option></select></label>
      <figure><div data-zeichnung></div><figcaption aria-live="polite"></figcaption></figure>
      <label data-drehung>Ausrichtung des Moleküls <input type="range" min="0" max="100" value="0"> <output>0 %</output></label>
      <label data-uebergang hidden>Keile in Projektionslinien überführen <input type="range" min="0" max="100" value="0"> <output>0 %</output></label>
      <div class="stereo-steuerung"><button data-zurueck>Zurück</button><button class="btn" data-weiter>Weiter</button><button data-reset>Zurücksetzen</button></div>
      <details><summary>Hilfe zur Projektion</summary><p>Der Schieberegler dreht das gesamte Tetraeder in die Ableselage. Du kannst diese Bewegung auch mit „Weiter“ abschließen. Verfolge dabei die Bindung zur Aminogruppe. Im fertigen Kreuz ersetzt die Richtung der Linien die Keile. Mit „Zurück“ kannst du die beiden Darstellungen direkt vergleichen.</p></details>`;
    const auswahl=this.querySelector('select'), regler=this.querySelector('input'), weiter=this.querySelector('[data-weiter]'), zurueck=this.querySelector('[data-zurueck]');
    const titel=['1 · Keilstrichmodell ausrichten','2 · Die vier Bindungen lesen','3 · Das Fischer-Kreuz zeichnen','4 · Die Konfiguration zuordnen'];
    const uebergang=this.querySelector('[data-uebergang]'), anteil=uebergang.querySelector('input');
    let schritt=0;
    const zeichne=()=>{
      const l=auswahl.value==='L', t=schritt===0 ? 1-Number(regler.value)/100 : 0;
      const punkte=plaetze.map(([x,y,z])=>drehen([l?x:-x,y,z],28*t,-16*t,32*t));
      const seite=l?'links':'rechts';
      const text=[
        'Suche die Carboxygruppe und die Methylgruppe. Drehe mit dem Regler, bis COOH oben und CH₃ unten liegen und beide nach hinten weisen.',
        'COOH oben und CH₃ unten zeigen nach hinten. Die Aminogruppe '+seite+' und H gegenüber zeigen nach vorn. Halte diese Blickrichtung fest. Ziehe den zweiten Regler: Die Keile werden zu Linien, während jede Gruppe an ihrem Platz bleibt.',
        'Ersetze jeden Keil durch eine Linie an derselben Stelle. Die Kreuzung steht für das zentrale Kohlenstoffatom. Welche Konfiguration liest du ab?',
        'COOH steht oben und der Rest unten. Die Aminogruppe steht '+seite+'. Damit zeigt das Kreuz '+auswahl.value+'-Alanin.'
      ][schritt];
      this.querySelector('[data-zeichnung]').innerHTML=struktur(punkte,alanin,titel[schritt]+'. '+text,schritt>=2,schritt===1?Number(anteil.value)/100:0);
      this.querySelector('figcaption').innerHTML='<strong>'+titel[schritt]+'</strong><br>'+text;
      this.querySelector('[data-drehung]').hidden=schritt!==0;
      this.querySelector('output').textContent=regler.value+' %';
      uebergang.hidden=schritt!==1; uebergang.querySelector('output').textContent=anteil.value+' %';
      zurueck.disabled=schritt===0; weiter.disabled=schritt===3;
    };
    const reset=()=>{schritt=0;anteil.value='0';regler.value='0';zeichne();};
    auswahl.onchange=reset; regler.oninput=anteil.oninput=zeichne;
    weiter.onclick=()=>{if(schritt<3){schritt++;if(schritt===1)anteil.value='0';zeichne();if(weiter.disabled)zurueck.focus();}};
    zurueck.onclick=()=>{if(schritt>0){schritt--;if(schritt===1)anteil.value='100';if(!schritt)regler.value='100';zeichne();if(zurueck.disabled)weiter.focus();}};
    this.querySelector('[data-reset]').onclick=()=>{auswahl.value='L';reset();};
    reset();
  }
});

// Jede Kreuzung steht für ein Zentrum einer Fischer-Projektion.
function doppelkreuz(enden, links, rechts, spiegelachse = false) {
  const reihe = (y, l, r) => `<path class="strich" d="M66 ${y}H154"/>
    <text x="44" y="${y+5}">${l === 'OH' ? 'HO' : l === 'NH₂' ? 'H₂N' : l}</text><text x="178" y="${y+5}">${r}</text>`;
  return `<svg class="stereo-zeichnung" viewBox="0 0 220 202" role="img" aria-label="${enden[0]} oben, ${enden[1]} unten. Obere Kreuzung links ${links[0]}, rechts ${rechts[0]}. Untere Kreuzung links ${links[1]}, rechts ${rechts[1]}.">
    <text x="110" y="23">${enden[0]}</text><path class="strich" d="M110 33V166"/>
    ${reihe(68,links[0],rechts[0])}${reihe(132,links[1],rechts[1])}<text x="110" y="190">${enden[1]}</text>
    ${spiegelachse ? '<path d="M25 100H195" stroke="currentColor" stroke-dasharray="4 4"/>' : ''}</svg>`;
}

customElements.define('weinsaeure-vergleich', class extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `<label>Hydroxygruppen am Ausgangsmolekül <select><option value="gleich">Beide rechts</option><option value="verschieden">Oben rechts, unten links</option></select></label>
      <div class="stereo-paar"><figure><figcaption>Ausgangsmolekül</figcaption><div></div></figure>
      <figure><figcaption>Spiegelbild</figcaption><div></div></figure></div>
      <button type="button" class="btn" aria-pressed="false">Spiegelbild um 180° drehen</button><p role="status"></p>`;
    const feld=this.querySelector('select'), taste=this.querySelector('button');
    let gedreht=false;
    const zeichnen=()=>{
      const gleich=feld.value==='gleich', l=['H',gleich?'H':'OH'], r=['OH',gleich?'OH':'H'];
      const b=this.querySelectorAll('figure div'), enden=['COOH','COOH'];
      b[0].innerHTML=doppelkreuz(enden,l,r,gleich && gedreht);
      b[1].innerHTML=gedreht ? doppelkreuz(enden,l.slice().reverse(),r.slice().reverse(),gleich) : doppelkreuz(enden,r,l);
      this.querySelectorAll('figcaption')[1].textContent=gedreht?'Spiegelbild · 180° gedreht':'Spiegelbild';
      taste.setAttribute('aria-pressed',String(gedreht));
      taste.textContent=gedreht?'Zur Spiegelansicht':'Spiegelbild um 180° drehen';
      this.querySelector('[role=status]').textContent=gedreht ? (gleich?'Beide Kreuze stimmen überein. Die gleichen Endgruppen erlauben den Tausch von oben und unten. Die gestrichelte Linie zeigt die innere Symmetrie in dieser Projektion. Die meso-Form ist achiral.':'Beide OH-Gruppen stehen weiterhin auf der jeweils anderen Seite. Das Paar besteht aus zwei verschiedenen Enantiomeren.') : 'Vergleiche erst jede Kreuzung, dann beide Endgruppen. Kannst du die Zeichnungen durch eine halbe Drehung zur Deckung bringen?';
    };
    feld.onchange=()=>{gedreht=false;zeichnen();}; taste.onclick=()=>{gedreht=!gedreht;zeichnen();};zeichnen();
  }
});
