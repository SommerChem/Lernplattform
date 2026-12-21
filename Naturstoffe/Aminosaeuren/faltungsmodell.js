'use strict';

(() => {
  // Eigene Szenarien. v in µmol/min, T in %. Die Formen sind reine Symbole.
  const start = [12,96,'kompakt'];
  const proben = {
    K: {name:'Kontrolle', bedingung:'25 °C · pH 7', werte:[start,start],
        deutung:'Die Ausgangsfaltung mit ihren stabilisierenden Wechselwirkungen bleibt im Schema erhalten. Beide Größen bleiben konstant. Das schließt kleine Strukturänderungen nicht aus.',
        urteil:0, grund:2, ursache:1},
    P: {name:'Säure', bedingung:'25 °C · pH 3', werte:[[4,96,'geöffnet'],[11,96,'wieder kompakter']],
        deutung:'Während der sauren Phase können Carboxylate Protonen aufnehmen. Ionische Anziehung kann entfallen. Nach der Rückkehr zu pH 7 können sich Ladungen rasch, die Faltung aber verzögert wieder einstellen.',
        urteil:2, grund:0, ursache:2},
    H: {name:'Wärme', bedingung:'70 °C · pH 7', werte:[[3,48,'Verband'],[2,36,'größerer Verband']],
        deutung:'Wärme kann das Muster der Wasserstoffbrücken verändern. Werden unpolare Bereiche zugänglich, können sie sich mit denen anderer Ketten zusammenlagern. Solche Verbände könnten Licht streuen.',
        urteil:1, grund:1, ursache:0}
  };
  const formen = {
    kompakt:'M30 90 C8 61 46 12 78 47 S135 105 145 61 S66 9 60 79 S136 103 113 55 S20 76 72 109 Q105 123 143 96',
    geöffnet:'M12 89 C28 35 64 102 73 59 S17 28 40 77 S102 126 116 73 S184 34 150 88 Q137 106 124 102',
    'wieder kompakter':'M22 96 C10 60 46 12 78 47 S136 110 145 61 S66 9 60 79 S141 103 113 55 S18 76 72 109 Q105 123 154 92',
    band:'M12 62 C28 18 42 100 58 50 S105 22 107 67 S162 103 161 51'
  };
  function band(d,farbe,lage='') {
    return `<g transform="${lage}" stroke-linecap="round" fill="none">
      <path d="${d}" stroke="#071d2a" stroke-width="15"/>
      <path d="${d}" stroke="${farbe}" stroke-width="10"/>
      <path d="${d}" stroke="#fff" stroke-opacity=".46" stroke-width="2.3" transform="translate(-1 -2)"/>
    </g>`;
  }
  function bild([v,t,form],titel) {
    const gross = form==='größerer Verband';
    const kurve = formen[form] ? band(formen[form],'#64e0c3') :
      band(formen.band,'#64e0c3','rotate(14 90 65)') +
      band(formen.band,'#ffc779','translate(5 21) rotate(-17 90 65)') +
      (gross ? band(formen.band,'#a4bcff','translate(6 -8) rotate(-26 90 65)') : '');
    return `<figure class="dn-frame">
      <figcaption>${titel}</figcaption>
      <svg viewBox="0 0 280 140" role="img" aria-label="Schema · ${form}. Transmission ${t} Prozent.">
        ${kurve}
        <path d="M183 21V119" stroke="#68828f" stroke-dasharray="3 5"/>
        <g transform="translate(202 15)">
          <path d="M9 10V84 A19 19 0 0 0 47 84V10 M4 10H52" fill="none" stroke="#d6e8f4" stroke-width="3"/>
          <path d="M13 35 Q21 32 28 35 T43 35V84 A15 15 0 0 1 13 84Z" fill="#bef3ff" opacity="${1-t/125}"/>
          <path d="M-5 60H28" stroke="#ffdc7f" stroke-width="5"/>
          <path d="M28 60H65" stroke="#ffdc7f" stroke-width="5" opacity="${t/100}"/>
          ${t<90?'<path d="M28 60l32 -29M28 60l32 27M28 60l15 38" stroke="#ffdc7f" stroke-width="2" stroke-dasharray="4 3"/>':''}
        </g>
      </svg>
      <div class="dn-state">${form} · ${t===96?'klar':'trüb'}</div>
      <div class="dn-metric"><span>v</span><i><b style="width:${100*v/12}%"></b></i><strong>${v} µmol/min</strong></div>
      <div class="dn-metric"><span>T</span><i><b style="width:${t}%"></b></i><strong>${t} %</strong></div>
    </figure>`;
  }
  const auswahl = (name,titel,optionen) => `<fieldset><legend>${titel}</legend>${optionen.map((x,i)=>
    `<label><input type="radio" name="${name}" value="${i}"><span>${x}</span></label>`).join('')}</fieldset>`;
  customElements.define('faltungs-vergleich',class extends HTMLElement {
    connectedCallback() {
      if (this.firstElementChild || typeof SVGSVGElement==='undefined') return;
      this.innerHTML = `
        <div class="pep-row" role="group" aria-label="Vorbehandlung">
          ${Object.entries(proben).map(([k,p])=>`<button type="button" data-probe="${k}">${k} · ${p.name}</button>`).join('')}
          <button type="button" data-dn-reset>Zurücksetzen</button>
        </div>
        <div class="pep-row" role="group" aria-label="Messzeit nach Rückkehr">
          <button type="button" data-zeit="0">Sofort</button>
          <button type="button" data-zeit="1">Nach 30 min</button>
          <strong data-dn-info></strong>
        </div>
        <div class="dn-pair" aria-live="polite" aria-atomic="true"></div>
        <p class="dn-note" data-dn-control aria-live="polite"></p>
        <p class="dn-caption">Schema · Bänder zeigen mögliche Kettenformen. Gelb zeigt den Lichtweg. v ist die Anfangsrate (Skala 0–12 µmol/min), T die Lichtdurchlässigkeit (0–100 %).</p>

        <details><summary>Hilfe zur Entscheidung</summary><p>Starte mit K und vergleiche dann P und H zur gleichen Zeit. Lies die beiden Balken getrennt. Bei welcher Probe sinkt nur die Rate? Prüfe nach 30 min, ob sie den Ausgangswert erreicht. Tab wechselt die Bedienelemente, Leertaste aktiviert sie, Pfeiltasten wechseln die Auswahl innerhalb einer Gruppe von Antworten.</p></details>
        <div class="dn-choice">
          ${auswahl('dn-urteil','Welche Aussage passt zur gewählten Probe?',[
            'Beide Messgrößen entsprechen dem Ausgangswert.',
            'Die Daten passen zu einer Aggregation mit Funktionsverlust.',
            'Die Funktion ist eingeschränkt, obwohl die Probe klar bleibt.'
          ])}
          ${auswahl('dn-grund','Welche Daten stützen deine Wahl?',[
            'Nur v liegt unter dem Ausgangswert.',
            'v und T liegen unter ihren Ausgangswerten.',
            'Die Rate beträgt 12 µmol/min und T beträgt 96 %.'
          ])}
          ${auswahl('dn-ursache','Welche Modellannahme passt zu Behandlung und Befund?',[
            'Wärme verändert das Muster der Wasserstoffbrücken. Freigelegte unpolare Bereiche begünstigen Verbände.',
            'Bei gleichbleibenden Bedingungen bleibt die native Faltung im Modell erhalten.',
            'Ein saurer pH-Wert schwächt die Anziehung zwischen Seitenketten durch Protonierung von Carboxylaten.'
          ])}
        </div>
        <button type="button" class="btn" data-dn-check>Entscheidung prüfen</button>
        <div role="status"><p class="feedback"></p><div class="dn-note" data-dn-idea hidden></div></div>`;
      const find = s=>this.querySelector(s);
      const status = find('.feedback'), idee=find('[data-dn-idea]');
      let probe='P', zeit=0;
      const render = () => {
        const p=proben[probe], werte=p.werte[zeit];
        for (const b of this.querySelectorAll('[data-probe],[data-zeit]')) {
          b.setAttribute('aria-pressed',String(b.dataset.probe===probe || b.dataset.zeit===String(zeit)));
        }
        find('[data-dn-info]').textContent = 'Vorbehandlung '+probe+' · '+p.bedingung;
        find('.dn-pair').innerHTML = bild(start,'Vorher')+bild(werte,zeit?'Nach 30 min':'Nach Rückkehr');
        const [vK,tK]=proben.K.werte[zeit];
        find('[data-dn-control]').textContent='Zeitgleiche Kontrolle K · '+vK+' µmol/min bei '+tK+' % Transmission. Vergleiche zuerst die Raten, dann die Lichtdurchlässigkeit.';
        idee.innerHTML = '<b>Modellannahme</b> · '+p.deutung;
        this.querySelectorAll('input').forEach(e=>e.checked=false);
        status.textContent=''; idee.hidden=true;
      };
      this.addEventListener('change',()=>{status.textContent='';idee.hidden=true;});
      this.addEventListener('click',e=>{
        const b=e.target.closest('button');
        if(!b) return;
        if(b.hasAttribute('data-dn-check')) {
          const u=find('[name=dn-urteil]:checked'), g=find('[name=dn-grund]:checked'), r=find('[name=dn-ursache]:checked'), p=proben[probe];
          const [v,t]=p.werte[zeit];
          idee.hidden=!(u && g && r && +u.value===p.urteil && +g.value===p.grund && +r.value===p.ursache);
          status.textContent = !u||!g||!r ? 'Wähle eine Aussage, den Datenvergleich und eine Modellannahme.' :
            +g.value!==p.grund ? 'Prüfe deine Begründung. Vergleiche v mit 12 µmol/min und T mit 96 %.' :
            +u.value!==p.urteil ? 'Prüfe deine Aussage. Der Datenvergleich stimmt. Welche Größe beschreibt die Klarheit?' :
            +r.value!==p.ursache ? 'Prüfe deine Modellannahme. Was wurde bei der Vorbehandlung verändert?' :
            'Richtig. '+v+' µmol/min bei '+t+' % Transmission. Relativ zu K sind das '+v+' / '+proben.K.werte[zeit][0]+' · 100 % ≈ '+(100*v/proben.K.werte[zeit][0]).toFixed(1).replace('.',',')+' % Aktivität. '+(probe==='K'?'Kein messbarer Unterschied in diesen Größen.':probe==='H'?'Streuung passt zu Verbänden, beweist aber keine vollständige Entfaltung.':zeit?'Die Rate hat sich weitgehend erholt. Rückfaltung bleibt eine mögliche Erklärung.':'Die Rate sinkt trotz gleicher Transmission. Auch eine vorübergehende Hemmung ist denkbar.');
          return;
        }
        if(b.dataset.probe) probe=b.dataset.probe;
        if(b.dataset.zeit!==undefined) zeit=Number(b.dataset.zeit);
        if(b.hasAttribute('data-dn-reset')) {probe='P';zeit=0;find('details').open=false;}
        render();
      });
      render();
      const ersatz=this.parentElement.querySelector('.dn-data');
      if(ersatz && find('svg')) ersatz.open=false;
    }
  });
})();
