'use strict';

const polarZahl = (wert, stellen = 1) => wert.toLocaleString('de-DE', {maximumFractionDigits:stellen});
const polarWinkel = wert => (wert > 0 ? '+' : '') + polarZahl(wert).replace('-', '−') + '°';
const polarRad = grad => grad * Math.PI / 180;

// Schrägansicht. Der Lichtweg verläuft horizontal, jede Filterachse liegt quer dazu.
function polarBank(id, laenge, alpha, theta, intensitaet, messen) {
  const x = 225, ende = x + 96 + 5.4 * laenge;
  const glass = 'url(#' + id + '-glas)', metall = 'url(#' + id + '-metall)';
  const licht = 'url(#' + id + '-strahl)';
  function filter(cx, winkel) {
    const r=polarRad(winkel), dx=13*Math.sin(r), dy=44*Math.cos(r);
    return `<g transform="translate(${cx} 100)"><path d="M-5 41V68H7V41" fill="${metall}"/>
      <ellipse cx="-5" rx="18" ry="51" fill="#435561" stroke="#90a5af"/>
      <ellipse rx="18" ry="51" fill="#132434" stroke="#b3c2c9" stroke-width="2"/>
      <ellipse rx="14" ry="45" fill="#5c8ca2" fill-opacity=".72"/>
      <path d="M${-dx} ${dy}L${dx} ${-dy}" stroke="#fff4c4" stroke-width="3"/></g>`;
  }
  const station = (cx,n) => `<g transform="translate(${cx} 184)"><circle r="11" fill="#263c4b" stroke="#7d97a7"/><text y="4" text-anchor="middle" fill="#fff" font-size="12">${n}</text></g>`;
  const querschnitt=(cx,a)=>{const r=polarRad(a), dx=9*Math.sin(r),dy=23*Math.cos(r);return `<path d="M${cx-dx} ${100+dy}l${2*dx} ${-2*dy}" stroke="#fff6c1" stroke-width="2.8"/>`;};
  return `<svg class="pol-bank" viewBox="0 0 680 206" role="img" aria-label="Optische Bank. Von links nach rechts: Lampe, Polarisator, transparentes Probenrohr, drehbarer Analysator und Okular. Das Licht läuft gerade durch alle fünf Stationen.">
    <defs>
      <linearGradient id="${id}-glas" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#b2ecf6" stop-opacity=".85"/><stop offset=".18" stop-color="#44687b" stop-opacity=".48"/><stop offset=".44" stop-color="#74c9ce" stop-opacity=".48"/><stop offset=".74" stop-color="#358b97" stop-opacity=".78"/><stop offset="1" stop-color="#a8e0de" stop-opacity=".78"/></linearGradient>
      <linearGradient id="${id}-metall" x2="0" y2="1"><stop stop-color="#9aafb9"/><stop offset=".24" stop-color="#506674"/><stop offset=".65" stop-color="#293b49"/><stop offset="1" stop-color="#849da6"/></linearGradient>
      <linearGradient id="${id}-strahl"><stop stop-color="#ffd776" stop-opacity=".95"/><stop offset="1" stop-color="#fff5c3" stop-opacity=".68"/></linearGradient>
    </defs>
    <path d="M31 165H632l15 7H43Z" fill="#5d7786"/><path d="M43 172H647v5H43Z" fill="#253b46"/>
    <path d="M64 100H606" stroke="#efb44d" stroke-width="13" opacity=".14"/><path d="M64 100H606" stroke="${licht}" stroke-width="3"/>
    <g><path d="M50 122v42h14v-42" fill="${metall}"/><path d="M24 78l49 -6v56l-49 -7Z" fill="${metall}" stroke="#8fa3b0"/>
      <ellipse cx="74" cy="100" rx="11" ry="28" fill="#785629" stroke="#dbc387"/><ellipse cx="76" cy="100" rx="7" ry="21" fill="#fff1b3"/></g>
    <g stroke="#ffe8a6" stroke-width="2"><path d="M101 84v32m-6-27 12 22m-13-5 14-13m8-3 7 19m-8-7 12-6"/></g>
    ${filter(154,0)}${querschnitt(189,0)}
    <path d="M${x+24} 128v36h11v-36 M${ende-26} 128v36h11v-36" fill="${metall}"/>
    <path d="M${x} 64H${ende}a12 36 0 0 1 0 72H${x}a12 36 0 0 1 0-72Z" fill="${glass}" stroke="#a9d8db" stroke-width="1.6"/>
    <path d="M${x+9} 77H${ende-4}" stroke="#e0fcff" opacity=".8" stroke-width="3"/>
    <ellipse cx="${x}" cy="100" rx="10" ry="37" fill="none" stroke="#b4c6cc" stroke-width="5"/><ellipse cx="${ende}" cy="100" rx="11" ry="37" fill="none" stroke="#a7bcc3" stroke-width="5"/>
    <path d="M${x-4} 100H${ende+18}" stroke="#ffedac" stroke-width="2"/>
    ${messen ? '' : [0,.5,1].map(t=>querschnitt(x+17+t*(ende-x-33),t*alpha)).join('')}
    ${filter(503,90+theta)}
    <g><path d="M584 119v46h12v-46" fill="${metall}"/><path d="M559 87l37-6v38l-37-6Z" fill="${metall}" stroke="#99adb6"/><path d="M595 80h20v40h-20Z" fill="#344c5c" stroke="#92a5af"/><ellipse cx="616" cy="100" rx="9" ry="21" fill="#172632" stroke="#90a4ae"/><ellipse cx="617" cy="100" rx="5" ry="16" fill="rgb(${okularFarbe(intensitaet)})"/></g>
    <g stroke="#c3d6df" fill="none"><path d="M45 32h81l-6-4m6 4-6 4 M632 32h-78l6-4m-6 4 6 4"/></g>
    <g fill="#e1e9ed" font-size="13"><text x="44" y="23">Lichtweg</text><text x="554" y="23">Blick zur Quelle</text></g>
    ${[54,154,(x+ende)/2,503,600].map((cx,i)=>station(cx,i+1)).join('')}</svg>`;
}

function okularFarbe(intensitaet) {
  const hell=Math.sqrt(Math.max(0,intensitaet));
  return [255,227,154].map(c=>Math.round(c*hell)).join(',');
}
const polarLegende = '<figcaption><span>① Lichtquelle</span><span>② Polarisator</span><span>③ Probenrohr</span><span>④ Analysator</span><span>⑤ Okular</span></figcaption>';
const polarAufbau = '<figure class="pol-instrument">' + polarBank('pol-info',10,16,0,Math.sin(polarRad(16))**2,false) + polarLegende + '</figure>';

function achsenbild(winkel, verdeckt = false) {
  return `<svg viewBox="0 0 68 68" role="img" aria-label="${verdeckt?'Schwingungsrichtung unbekannt':'Achsenansicht'}"><circle cx="34" cy="34" r="28" fill="none" stroke="currentColor" opacity=".38"/>
    <path d="M34 5v58M5 34h58" stroke="currentColor" opacity=".4" stroke-dasharray="2 4"/>
    ${verdeckt?'<text x="34" y="41" text-anchor="middle" fill="currentColor" font-size="22">?</text>':`<path d="M34 10v48m-4-42 4-6 4 6m-8 36 4 6 4-6" fill="none" stroke="currentColor" stroke-width="2.8" transform="rotate(${winkel} 34 34)"/>`}</svg>`;
}

function messSkala() {
  const ticks=[];
  for(let a=-45;a<=45;a+=2.5) {
    const major=a%15===0;
    ticks.push(`<path d="M115 18v${major?10:4}" transform="rotate(${a} 115 131)" stroke="currentColor" opacity="${major?1:.6}"/>`);
    if(major){const r=polarRad(a);ticks.push(`<text x="${115+91*Math.sin(r)}" y="${135-91*Math.cos(r)}" text-anchor="middle" fill="currentColor" font-size="11">${a>0?'+':''}${a}°</text>`);}
  }
  return `<svg data-skala class="pol-skala" viewBox="0 0 230 150" role="img" aria-label="Analysatorverstellung relativ zur gekreuzten Stellung, von minus 45 bis plus 45 Grad. Zum Drehen auf dem Skalenbogen ziehen.">
    <path d="M34.4 50.4A114 114 0 0 1 195.6 50.4" fill="none" stroke="currentColor"/>${ticks.join('')}
    <g data-zeiger><path d="M115 131V16" stroke="var(--accent)" stroke-width="2.8"/><path d="m115 14 -4 9h8Z" fill="var(--accent)"/></g><circle cx="115" cy="131" r="5" fill="currentColor"/></svg>`;
}

customElements.define('polarimeter-labor', class extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `<div class="pol-betrieb" role="group" aria-label="Betriebsart"><button type="button" data-modus="erkunden">Erkunden</button><button type="button" data-modus="messen">Selbst messen</button></div>
      <p data-auftrag></p>
      <figure class="pol-instrument"><div data-bank></div>${polarLegende}</figure>
      <form><div class="pol-parameter">
        <label>Probe<select name="probe"><option value="p">Enantiomer P</option><option value="q">Enantiomer Q</option><option value="mix">Gemisch P und Q</option><option value="puffer">Puffer · Nullprobe</option></select></label>
        <label>Gesamtmassenkonzentration <output data-masse></output><input name="masse" type="range" min="0" max="10" step="1" value="4"></label>
        <label>Schichtlänge <output data-weg></output><input name="weg" type="range" min="5" max="20" step="5" value="10"></label>
        <label data-mischfeld hidden>Massenanteile <output data-mischung></output><input name="anteil" type="range" min="0" max="100" step="5" value="50" aria-label="Massenanteil von P in Prozent"></label></div>
        <div data-erkunden><div class="pol-resultat"><div><span>Optischer Drehwinkel α</span><strong data-alpha></strong></div><p data-rechnung></p></div></div>
        <div data-messung hidden><div class="pol-messplatz"><div><h3>Analysatorskala</h3>${messSkala()}<label>Analysator drehen <output data-winkel></output><input name="winkel" type="range" min="-45" max="45" step=".1" value="0"></label>
          <div class="pol-fein"><button type="button" data-schritt="-0.1">−0,1°</button><button type="button" data-schritt="0.1">+0,1°</button></div></div>
          <div class="pol-okular"><h3>Blick ins Okular</h3><span data-okular></span><output data-intensitaet></output><small>Relative Lichtintensität</small></div></div>
          <button type="button" class="btn" data-nullen>Nullstellung übernehmen</button><p role="status" data-messstatus></p></div>
        <div class="pol-achsen" aria-label="Blick entlang der optischen Achse"><div><span data-vor></span>Vor der Probe</div><div><span data-nach></span>Nach der Probe</div><div><span data-filter></span>Durchlass&shy;achse</div></div>
        <details><summary>Die Ansichten lesen</summary><p>Vor dem ersten Filter ist das Licht unpolarisiert. Die kleinen Striche an der Quelle stehen für wechselnde Schwingungsrichtungen. In den drei runden Ansichten blickst du vom Okular zur Quelle. Die Doppelpfeile geben die Schwingungsrichtung oder die Durchlassachse quer zum Strahl an. Vor der Probe steht die Richtung senkrecht. Positiv bedeutet eine Drehung im Uhrzeigersinn. Im Messbetrieb bleibt die Richtung nach der Probe verborgen. Bei der Dunkelstellung steht die Durchlassachse senkrecht zur eintreffenden Schwingungsrichtung. Die Skala zählt ab dieser gekreuzten Referenzstellung.</p></details>
        <button type="reset">Versuch zurücksetzen</button></form>`;
    const el=s=>this.querySelector(s), form=el('form'), f=form.elements;
    let messen=false, genullt=false;
    const anzeigen=()=>{
      const probe=f.probe.value, blank=probe==='puffer', mix=probe==='mix';
      const anteil=mix?Number(f.anteil.value)/100:probe==='p'?1:0;
      const masse=blank?0:Number(f.masse.value), cm=Number(f.weg.value);
      const spezifisch=blank?0:Math.round(200*(2*anteil-1));
      // Intern nach IQB, Druck S. 14. Bei 20 °C und der D-Linie sind ±200 fiktive Modellwerte in °·mL·g⁻¹·dm⁻¹.
      const beta=masse/100, dm=cm/10;
      const alpha=Math.round(spezifisch*beta*dm*100)/100;
      const theta=messen?Number(f.winkel.value):0;
      const licht=Math.sin(polarRad(theta-alpha))**2;
      for(const b of this.querySelectorAll('[data-modus]')) b.setAttribute('aria-pressed',String((b.dataset.modus==='messen')===messen));
      f.masse.disabled=blank; el('[data-mischfeld]').hidden=!mix;
      el('[data-erkunden]').hidden=messen; el('[data-messung]').hidden=!messen;
      el('[data-auftrag]').textContent=messen?(genullt?'Setze eine Probe ein. Suche die dunkelste Stellung, lies den Winkel ab und deute sein Vorzeichen.':'Drehe bei eingesetztem Puffer den Analysator bis zur dunkelsten Stellung. Übernimm sie als Nullstellung.'):'Ändere jeweils nur eine Einstellung. Beobachte Betrag und Richtung der Drehung.';
      el('[data-bank]').innerHTML=polarBank('pol-labor',cm,alpha,theta,licht,messen);
      el('[data-masse]').textContent=masse+' g/100 mL'; el('[data-weg]').textContent=cm+' cm';
      el('[data-mischung]').textContent=polarZahl(100*anteil)+' % P · '+polarZahl(100*(1-anteil))+' % Q';
      el('[data-alpha]').textContent=messen?'':polarWinkel(alpha);
      el('[data-rechnung]').textContent=messen?'':blank?'Der Puffer enthält keinen Modellstoff. Er liefert die Referenz.':
        masse===0?'Ohne gelösten Modellstoff erhältst du den Blindwert.':
        alpha===0?'Gleiche Anteile von P und Q heben ihre Drehwirkungen auf.':
        (mix && anteil>0 && anteil<1?'Die Beiträge wirken gegeneinander. '+(anteil>.5?'P':'Q')+' überwiegt. ':'')+
        'Vom Okular zur Quelle betrachtet dreht sich die Schwingungsrichtung '+(alpha>0?'im':'gegen den')+' Uhrzeigersinn.';
      el('[data-winkel]').textContent=polarWinkel(theta);el('[data-zeiger]').setAttribute('transform',`rotate(${theta} 115 131)`);
      el('[data-okular]').style.backgroundColor='rgb('+okularFarbe(licht)+')';
      const prozent=100*licht;
      el('[data-intensitaet]').textContent=(prozent>0 && prozent<.01?'< 0,01':polarZahl(prozent,2))+' %';
      el('[data-vor]').innerHTML=achsenbild(0);el('[data-nach]').innerHTML=achsenbild(alpha,messen);el('[data-filter]').innerHTML=achsenbild(90+theta);
      el('[data-nullen]').hidden=genullt;el('[data-nullen]').disabled=!blank || Math.abs(theta)>.001;
      el('[data-messstatus]').textContent=genullt?'Referenz gespeichert · 0°. Lies die Verstellung am Zeiger ab.':'Die Referenz lässt sich im Minimum übernehmen.';
      for(const option of f.probe.options) option.disabled=messen && !genullt && option.value!=='puffer';
    };
    const start=()=>{
      f.probe.value=messen?'puffer':'p';f.masse.value='4';f.weg.value='10';f.anteil.value='50';
      f.winkel.value=messen?'-28':'0';genullt=false;anzeigen();
    };
    this.querySelectorAll('[data-modus]').forEach(b=>b.onclick=()=>{const neu=b.dataset.modus==='messen';if(messen!==neu){messen=neu;start();}});
    el('[data-nullen]').onclick=()=>{genullt=true;anzeigen();f.probe.focus();};
    this.querySelectorAll('[data-schritt]').forEach(b=>b.onclick=()=>{f.winkel.value=Number(f.winkel.value)+Number(b.dataset.schritt);anzeigen();});
    form.oninput=form.onchange=anzeigen;form.onreset=e=>{e.preventDefault();start();};
    const skala=el('[data-skala]');
    function drehen(e) {
      const punkt=skala.createSVGPoint();punkt.x=e.clientX;punkt.y=e.clientY;
      const p=punkt.matrixTransform(skala.getScreenCTM().inverse());
      f.winkel.value=Math.max(-45,Math.min(45,Math.atan2(p.x-115,131-p.y)*180/Math.PI)).toFixed(1);
      anzeigen();
    }
    let zeiger=null;
    skala.onpointerdown=e=>{if(!e.isPrimary || e.button!==0)return;zeiger=e.pointerId;try{skala.setPointerCapture(zeiger);}catch{}drehen(e);};
    skala.onpointermove=e=>{if(e.pointerId===zeiger)drehen(e);};
    skala.onpointerup=skala.onpointercancel=skala.onlostpointercapture=()=>{zeiger=null;};
    start();
  }
});
