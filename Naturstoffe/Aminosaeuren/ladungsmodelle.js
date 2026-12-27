'use strict';

const ladungen = (() => {
  // Freie Aminosäuren bei 25 °C, Qing et al., Chem. Rev., Tabelle 1.
  const daten = {
    Gly: {name:'Glycin', pk:[2.34,9.60], start:1},
    Glu: {name:'Glutaminsäure', pk:[2.19,4.25,9.67], start:1},
    Lys: {name:'Lysin', pk:[2.18,8.95,10.53], start:2}
  };
  const n = (x,k=2) => x.toFixed(k).replace('.',',').replace('-','−');
  const vor = z => z>0?'+'+z:String(z).replace('-','−');
  function verteilung(key,ph) {
    const {name,pk,start}=daten[key];
    const gewichte=[1];
    for(const p of pk) gewichte.push(gewichte[gewichte.length-1]*10**(ph-p));
    const summe=gewichte.reduce((a,b)=>a+b);
    const f=gewichte.map(x=>x/summe);
    const z=f.reduce((a,x,i)=>a+x*(start-i),0);
    const pi=(Math.round(pk[start-1]*100)+Math.round(pk[start]*100))/200;
    return {key,name,pk,start,pi,f,z};
  }
  const glyph=(x,y,j) => `<g transform="translate(${x} ${y})">
    ${j===0?'<circle r="8" fill="#ffbe72"/><path d="M-4 0H4 M0 -4V4" stroke="#37230b" stroke-width="2"/>':
      j===1?'<rect x="-9" y="-6" width="18" height="12" rx="5" fill="#e1edf0"/><path d="M-7 0H-1 M-4 -3V3 M1 0H7" stroke="#153441" stroke-width="1.6"/>':
      '<path d="M0 -9L10 0 0 9 -10 0Z" fill="#71e0ee"/><path d="M-4 0H4" stroke="#123849" stroke-width="2"/>'}
    </g>`;
  function wolke(f) {
    // Größte Reste erhalten die noch nicht zugeordneten Plätze.
    const counts=f.map(v=>Math.floor(100*v));
    const order=[0,1,2].sort((a,b)=>(100*f[b]-counts[b])-(100*f[a]-counts[a]));
    order.slice(0,100-counts.reduce((x,y)=>x+y)).forEach(j=>counts[j]++);
    const dots=Array.from({length:100},(_,i)=>{
      const p=i*37%100;
      return glyph(15+25*(i%10),14+20*Math.floor(i/10),p<counts[0]?0:p<counts[0]+counts[1]?1:2);
    });
    const fehlt=namen.filter((_,i)=>f[i]>0 && counts[i]===0);
    const rundung=fehlt.length ? '0 Symbole durch Rundung für '+fehlt.join(' und ')+'. Der jeweilige Anteil ist größer als null.' : '';
    return `<figure class="ion-cloud"><svg viewBox="0 0 255 208" role="img" aria-label="100 Symbole, davon ${counts.join(', ')} in der Reihenfolge Kation, Zwitterion, Anion. ${rundung}">${dots.join('')}</svg>
      <figcaption>100 Symbole · je ≈ 1 %<br>${rundung || "Momentbild ohne räumlichen Maßstab"}</figcaption></figure>`;
  }
  const formen=['H₃N⁺–CH₂–COOH','H₃N⁺–CH₂–COO⁻','H₂N–CH₂–COO⁻'];
  const namen=['Kation','Zwitterion','Anion'];
  function prozent(x){return x<.0001?'&lt; 0,01':x>.9999?'&gt; 99,99':n(x*100);}
  function teilchen({f}){
    return `<div class="ion-grid">${wolke(f)}<div class="ion-rows">${formen.map((form,i)=>`
      <div class="ion-row"><div><svg aria-hidden="true" viewBox="0 0 23 22">${glyph(11,11,i)}</svg><b>${namen[i]} · z = ${vor(1-i)}</b></div>
      <div class="ion-values"><span>${form}</span><strong>${prozent(f[i])} %</strong></div>
      <div class="ion-bar"><i style="width:${100*f[i]}%"></i></div></div>`).join('')}
      <small>Balken von 0 bis 100 % · Anteile einzeln gerundet</small></div></div>`;
  }
  function bahnen(rows,key,flip){
    const kat='Kathode (−)',ano='Anode (+)';
    return `<figure class="ion-plate"><div class="ion-ends"><span>${flip?ano:kat}</span><span>${flip?kat:ano}</span></div>
      <div class="ion-paper">${rows.map(r=>{
        const dir=r.richtung*(flip?-1:1);
        const x=140+90*dir;
        return `<div class="ion-lane${key===r.key?' active':''}"><div class="ion-values"><strong>${r.key} · pI ${n(r.pi)}</strong><span>${dir?(dir>0?'→ ':'← ')+ (r.richtung>0?'Anode':'Kathode'):'am Start'}</span></div>
        <svg viewBox="0 0 280 26" preserveAspectRatio="none" aria-hidden="true">
        <path d="M7 13H273" stroke="#73969f" stroke-dasharray="2 5"/>
        <path d="M140 0V26" stroke="white" stroke-width="1.5"/>
        ${dir?`<path d="M140 13H${x-dir*16}" fill="none" stroke="#fff" stroke-width="2"/><path d="M${x-dir*23} 7 l${dir*8} 6 ${-dir*8} 6" fill="none" stroke="#fff" stroke-width="2"/>`:''}
        <ellipse cx="${x}" cy="13" rx="10" ry="11" fill="${r.richtung>0?'#71e0ee':r.richtung<0?'#ffbe72':'#e1edf0'}"/></svg></div>`;
      }).join('')}</div>
      <figcaption>Mittellinie = Start · drei getrennte Spuren<br>Nur Richtung, keine Weg- oder Zeitskala</figcaption></figure>`;
  }
  function stufen(r) {
    const {pk,start,pi,name}=r;
    return `<div class="ion-chain"><b>${name}</b>${pk.map((p,i)=>`<div class="${i===start-1||i===start?'ion-pair':''}">z = ${vor(start-i)} → ${vor(start-i-1)} <span>pKₛ = ${n(p)}</span></div>`).join('')}
      <small>Die markierten Übergänge führen zu z = 0 und wieder davon weg.</small>
      <p>pI ≈ (${n(pk[start-1])} + ${n(pk[start])}) / 2 = <b>${n(pi)}</b></p></div>`;
  }
  class Ladungslabor extends HTMLElement {
    connectedCallback(){
      const feld=this.hasAttribute('feld');
      this.innerHTML=`
        <div class="ion-controls">
        ${feld?`<label>Probe im Fokus<select name="stoff">${Object.entries(daten).map(([v,d])=>`<option value="${v}">${d.name} (${v})</option>`).join('')}</select></label>`:''}
        <div><label class="ion-values" for="ion-ph">pH der Lösung <output aria-hidden="true"></output></label>
        <div class="ion-fine"><button type="button" data-step="-1" aria-label="pH um 0,01 senken">−</button><div><input type="range" id="ion-ph" min="1" max="13" step="0.01" value="5.97">
        <div class="ion-values"><small>1,00</small><small>7,00</small><small>13,00</small></div></div><button type="button" data-step="1" aria-label="pH um 0,01 erhöhen">+</button></div></div></div>
        <div class="ion-actions">${(feld?[[1,'sauer'],[7,'neutral'],[12,'basisch'],['pi','Zum pI']]:[[1.34,'1,34'],[2.34,'2,34'],[3.34,'3,34'],[5.97,'5,97'],[7,'7,00'],[9.6,'9,60'],[12,'12,00']]).map(([v,l])=>`<button type="button" data-ph="${v}">${l}</button>`).join('')}
        ${feld?'<button type="button" data-flip aria-pressed="false">Pole tauschen</button>':''}
        <button type="button" data-reset>Zurücksetzen</button></div>
        <div data-bild></div><div class="ion-read" role="status"></div>
        <details class="ion-numbers"><summary>Mittlere Ladungszahl anzeigen</summary><p></p></details>
        <details><summary>Hilfe zur Bedienung</summary><p>Verschiebe den Regler oder verwende die Tasten − und + neben dem Regler oder die Pfeiltasten für Schritte von 0,01. ${feld?'Wähle die Probe für die Ladungsfolge. Der pH gilt für alle drei Spuren. „Zum pI“ setzt ihn auf den pI der gewählten Probe. Tausche die Pole und vergleiche die Pfeile. Orange steht für eine positive mittlere Ladung, Türkis für eine negative, Weiß für null.':'Die Zahlen stellen feste pH-Werte ein. Ordne die Symbole den Formeln zu. Eine seltene Form kann im Hunderterbild fehlen. Lies kleine Anteile rechts bzw. darunter ab.'} Zurücksetzen stellt pH 5,97${feld?', Glycin und die Kathode links':''} wieder her.</p></details>`;
      const $=s=>this.querySelector(s), slider=$('input'), select=$('select'), flip=$('[data-flip]');
      const draw=()=>{
        const key=feld?select.value:'Gly', ph=Number(slider.value);
        const rows=Object.keys(daten).map(k=>{
          const r=verteilung(k,ph);
          r.richtung=Math.sign(ph-r.pi);
          return r;
        });
        const r=rows.find(x=>x.key===key);
        $('output').textContent=n(ph);
        slider.setAttribute('aria-valuetext','pH '+n(ph));
        const getauscht=feld&&flip.getAttribute('aria-pressed')==='true';
        $('[data-bild]').innerHTML=feld?`<div class="ion-grid">${bahnen(rows,key,getauscht)}${stufen(r)}</div>`:teilchen(r);
        const mittel=r.richtung===0?'0':(r.z>0?'+':'−')+(Math.abs(r.z)<.0001?n(Math.abs(r.z),7):n(Math.abs(r.z),4));
        const ziel=r.richtung===0?'am Modell-pI · keine gerichtete Nettowanderung':r.richtung>0?'über dem pI · zur Anode (+)':'unter dem pI · zur Kathode (−)';
        const haupt=r.f.map((x,i)=>Math.abs(x-Math.max(...r.f))<1e-12?namen[i]:'').filter(Boolean);
        $('.ion-read').textContent=r.name+' bei pH '+n(ph)+' · '+(feld?ziel:haupt.length===2?haupt.join(' und ')+' gleich häufig':haupt[0]+' am häufigsten')+(feld?' · '+(r.richtung===0?'im Mittel neutral':r.richtung>0?'im Mittel negativ':'im Mittel positiv'):'');
        if(!feld){
          $('.ion-numbers').open=false;
          $('.ion-numbers summary').textContent=ph===7?'Vorhersage prüfen · mittlere Ladungszahl':'Mittlere Ladungszahl anzeigen';
        }
        $('.ion-numbers p').textContent='z̄ ≈ '+mittel+(feld && r.richtung===0 && key!=='Gly'?' (am gerundeten Modell-pI als null behandelt)':'')+' · Mittelwert über alle Teilchen dieser Aminosäure. Ein einzelnes Teilchen hat eine ganzzahlige Ladungszahl.'+
          (!feld&&ph===7?' Die meisten Teilchen sind Zwitterionen (z = 0). Es gibt etwas mehr Anionen (−1) als Kationen (+1). Deshalb ist der Mittelwert leicht negativ. Er beruht auf den ungerundeten Anteilen.':'');
      };
      slider.oninput=draw;
      if(feld)select.onchange=draw;
      this.onclick=e=>{
        const b=e.target.closest('button');
        if(!b)return;
        if(b.dataset.step)slider.stepUp(Number(b.dataset.step));
        else if(b.hasAttribute('data-reset')){
          slider.value='5.97';
          if(feld){select.value='Gly';flip.setAttribute('aria-pressed','false');}
        }else if(b===flip)flip.setAttribute('aria-pressed',String(flip.getAttribute('aria-pressed')!=='true'));
        else slider.value=b.dataset.ph==='pi'?verteilung(select.value,7).pi:b.dataset.ph;
        draw();
      };
      draw();
    }
  }
  customElements.define('ladungs-labor',Ladungslabor);
  return {daten,verteilung};
})();
