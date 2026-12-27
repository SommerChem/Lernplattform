'use strict';

// Glycin bei 25 °C. Volumen in mL, Stoffmengen in mmol, c in mol/L.
const glycinLabor = (() => {
  const {pk} = ladungen.daten.Gly;
  const fmt = (x,k=2) => x.toFixed(k).replace('.',',');
  function punkt(v, b, sauer) {
    const V=20+v, na=b*v, cl=sauer?2:0;
    let lo=0, hi=14;
    // In allen vier Ansätzen streng fallende Nettoladung mit Vorzeichenwechsel.
    for(let i=0;i<52;i++){
      const p=(lo+hi)/2, h=10**(-p);
      const z=ladungen.verteilung('Gly',p).z;
      if(V*(h-1e-14/h)+na-cl+2*z>0) lo=p;
      else hi=p;
    }
    const p=(lo+hi)/2;
    return {v,V,na,cl,p,f:ladungen.verteilung('Gly',p).f};
  }
  const farben=['#ffbe72','#ecf5f8','#71e0ee'], muster=['','8 4','2 5'];
  const menge=x=>x<.0005?'&lt; 0,0005':fmt(x,4);
  const prozent=x=> (x<.0001?'&lt; 0,01':x>.9999?'&gt; 99,99':fmt(100*x))+' %';
  class Labor extends HTMLElement {
    connectedCallback(){
      if(this.children.length) return;
      this.innerHTML=`
        <div class="ion-controls tit-wahl">
          <label>Glycin · 20,00 mL · 0,100 mol/L
            <select id="tit-probe"><option value="s">S · Mit 2,00 mmol HCl</option><option value="f">F · Frei, ohne HCl</option></select>
          </label>
          <label>Natronlauge · mol/L
            <select id="tit-base"><option value="0.1">0,100</option><option value="0.2">0,200</option></select>
          </label>
        </div>
        <div class="tit-labor">
          <div class="tit-bild">
            <div class="tit-kopf"><output for="tit-v" id="tit-ml"></output><output for="tit-v" id="tit-ph"></output></div>
            <div class="tit-svg"></div>
            <div class="tit-anteile">${['H₂G⁺ · Kation','HG · Zwitterion','G⁻ · Anion'].map((name,i)=>`<div><span><i style="border-color:${farben[i]}"></i>${name}</span><output></output></div>`).join('')}</div>
          </div>
          <div class="tit-panel">
            <div class="ion-controls"><div>
              <label for="tit-v">Zugabe NaOH-Lösung in mL</label>
              <div class="ion-fine"><button data-dv="-1" aria-label="0,01 mL weniger">−</button><input id="tit-v" type="range" min="0" max="50" step="0.01" value="0"><button data-dv="1" aria-label="0,01 mL mehr">+</button></div>
            </div></div>
            <div class="ion-actions tit-spruenge"></div>
            <details><summary>Stoffmengen im Modell</summary><div class="tit-bilanz"></div><p>Das sind Gleichgewichtswerte. Für eine Vorbilanz rechne zuerst so, als würde die Zugabe vollständig mit dem jeweiligen Partner reagieren.</p></details>
            <b>Gleiche Anteile · nächster Modellpunkt</b>
            <div class="ion-actions tit-gleich"></div>
            <label class="tit-band"><input type="checkbox" checked> Pufferbereiche schattieren</label>
            <p class="tit-zone"></p><p class="tit-phase" role="status"></p>
            <div class="ion-actions"><button data-reset>Zurücksetzen</button></div>
          </div>
        </div>
        <details><summary>Hilfe zu Kurve und Bedienung</summary><p>Tippe ins Diagramm oder wähle ein Volumen. Nutze die Pfeiltasten am Regler oder ± für 0,01 mL. Beide Diagramme teilen sich die Volumenachse. Die senkrechte Linie zeigt dasselbe Zugabevolumen. Die Schattierung oben gilt für pKₛ ± 1. Unten beziehen sich die Anteile nur auf Glycin. Kleine Restanteile bleiben erhalten, Rundung kann die Summe verändern.</p>
        <p>Vergleiche bei gleicher Zugabe beide Proben. Ein Wechsel behält das Volumen bei. Für die Zuordnung teile n(NaOH) durch die 2,00 mmol Glycin. Jede volle Stufe kostet ein Äquivalent. Die Tasten für gleiche Anteile springen zum nächsten einstellbaren Volumen bei pH = pKₛ. Bei F liegt der erste Schnittpunkt schon unter dem Start-pH und ist mit Lauge unerreichbar.</p></details>
        <div class="tit-check"><h3>Welcher Punkt passt zur Begründung?</h3>
        <label for="tit-frage">Wähle einen Auftrag, stelle das Volumen ein und prüfe deine Zuordnung.</label>
        <select id="tit-frage"></select>
        <button class="btn" type="button" data-test>Zuordnung prüfen</button>
        <p role="status" class="tit-antwort"></p></div>`;
      const q=s=>this.querySelector(s), slider=q('#tit-v'), probe=q('#tit-probe'), base=q('#tit-base');
      const chart=q('.tit-svg'), frage=q('#tit-frage'), band=q('.tit-band input');
      const antwort=q('.tit-antwort');
      let b,sauer,punkte,werte;
      const zeichnen=()=>{
        const breite=Math.max(210,chart.clientWidth), links=37, rechts=breite-17;
        const x=v=>links+(rechts-links)*v/50, y=p=>201-12*p, u=f=>375-120*f;
        const text=(a,h,t,anker='middle')=>`<text x="${a}" y="${h}" text-anchor="${anker}">${t}</text>`;
        const linie=(a,c,d,e)=>`<path d="M${a} ${c}L${d} ${e}" stroke="#7894a4" opacity=".55"/>`;
        let svg=text(links,19,'pH','start')+text(links,240,'Glycinanteil in %','start')+text((links+rechts)/2,420,'V(NaOH) in mL');
        for(const p of pk) svg+=`<rect class="tit-flaeche" x="${links}" width="${rechts-links}" y="${y(p+1)}" height="24" fill="#67e5c4" opacity=".19"/>`;
        for(let i=0;i<=14;i+=2)svg+=linie(links,y(i),rechts,y(i))+text(links-8,y(i)+4,i,'end');
        for(let i=0;i<=100;i+=25)svg+=linie(links,u(i/100),rechts,u(i/100))+text(links-8,u(i/100)+4,i,'end');
        for(let i=0;i<=50;i+=10)svg+=linie(x(i),y(14),x(i),y(0))+linie(x(i),u(1),x(i),u(0))+text(x(i),395,i);
        const pfad=(fn,color,dash='')=>`<path fill="none" stroke="${color}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${dash}" d="M${werte.map(r=>x(r.v).toFixed(3)+' '+fn(r).toFixed(3)).join('L')}"/>`;
        svg+=pfad(r=>y(r.p),'#86f3ce');
        farben.forEach((c,i)=>svg+=pfad(r=>u(r.f[i]),c,muster[i]));
        chart.innerHTML=`<svg role="img" aria-label="pH und Anteile über dem Volumen der zugegebenen Natronlauge von 0 bis 50 mL. Aktuelle Werte unmittelbar am Diagramm." viewBox="0 0 ${breite} 432">${svg}<g class="tit-marker"></g></svg>`;
        chart.onclick=e=>{
          const rect=chart.getBoundingClientRect();
          slider.value=50*((e.clientX-rect.left)*breite/rect.width-links)/(rechts-links);
          messen();
        };
        const messen=()=>{
          const r=punkt(+slider.value,b,sauer), a=x(r.v);
          antwort.textContent='';
          q('#tit-ml').textContent=fmt(r.v)+' mL';
          q('#tit-ph').textContent='pH '+fmt(r.p);
          slider.setAttribute('aria-valuetext',fmt(r.v)+' mL, pH '+fmt(r.p));
          q('.tit-marker').innerHTML=`<path d="M${a} 27V207 M${a} 250V380" stroke="#fff" stroke-dasharray="4 3"/>`+
           [y(r.p),...r.f.map(u)].map((h,i)=>`<circle cx="${a}" cy="${h}" r="4.3" stroke="#0f2432" stroke-width="1.5" fill="${i?farben[i-1]:'#86f3ce'}"/>`).join('');
          this.querySelectorAll('.tit-anteile output').forEach((el,i)=>el.innerHTML=prozent(r.f[i]));
          q('.tit-bilanz').innerHTML=`<b>Bilanz · ${fmt(r.V)} mL gesamt</b><br>Na⁺ · ${fmt(r.na,3)} mmol<br>Cl⁻ · ${fmt(r.cl)} mmol<br>NaOH je Glycin · ${fmt(r.na/2,4)} Äq.<br>H₃O⁺ · ${menge(r.V*10**(-r.p))} mmol<br>OH⁻ · ${menge(r.V*10**(r.p-14))} mmol`;
          const marke=punkte.find(([,f])=>Math.abs(r.v-2*f/b)<.005);
          const phase=marke ? marke[0] : r.v===0 ? 'Start' : r.na>(sauer?4:2) ? 'Laugenüberschuss' : sauer && r.na<2 ? 'Erste Stufe' : sauer ? 'Zweite Stufe' : 'Stufe von HG zu G⁻';
          const form=['H₂G⁺','HG','G⁻'][r.f.indexOf(Math.max(...r.f))];
          q('.tit-phase').textContent=(sauer?'S mit HCl':'F ohne HCl')+' · '+phase+' · '+(Math.max(...r.f)>.51 ? form+' überwiegt' : 'beide Pufferpartner ähnlich häufig');
          const stufe=pk.findIndex(p=>Math.abs(p-r.p)<=1);
          q('.tit-zone').textContent=stufe<0?'Außerhalb beider Pufferbereiche.':
           'Pufferpaar '+(stufe?'HG / G⁻':'H₂G⁺ / HG')+' · pKₛ '+fmt(pk[stufe])+' · Verhältnis Base zu Säure ≈ '+fmt(10**(r.p-pk[stufe]),3);
        }
        slider.oninput=messen;
        messen();
      };
      function einstellen(){
        b=+base.value;
        sauer=probe.value==='s';
        const schritt=2/b;
        punkte=[
          ['HÄP 1 · halbe erste Stufe',.5,'Die Hälfte der vorgelegten HCl-Menge ist formal neutralisiert. Das freie Oxonium verschiebt das Verhältnis.'],
          ['ÄP 1 · HCl ausgeglichen',1,'Na⁺ und Cl⁻ liegen in gleicher Menge vor. HG überwiegt.'],
          ['HÄP 2 · halbe zweite Stufe',1.5,'Nach Ausgleich der HCl reicht die übrige Base formal für die Hälfte des HG.'],
          ['ÄP 2 · formal nur G⁻',2,'Zur HCl-Menge kommt die gleiche Menge für HG hinzu. G⁻ reagiert teilweise mit Wasser.']
        ];
        if(!sauer) punkte=[['HÄP · halbe Stufe',.5,'Ohne HCl beginnt die Bilanz bei HG. Eine halbe Portion Base setzt formal die Hälfte um.'],['ÄP · formal nur G⁻',1,'Ohne HCl genügt eine Portion Base für die ganze HG-Menge.']];
        frage.innerHTML=punkte.map(([t],i)=>`<option value="${i}">${t}</option>`).join('');
        q('.tit-spruenge').innerHTML=[0,...punkte.map(p=>p[1]*schritt),50].map(v=>`<button data-vol="${v}">${fmt(v,Number.isInteger(v)?0:1)} mL</button>`).join('');
        // An einem Schnittpunkt ist der pH vorgegeben. Nach v aufgelöste Ladungsbilanz.
        q('.tit-gleich').innerHTML=pk.map((p,i)=>{
          const h=10**(-p), wasser=h-1e-14/h;
          const v=((sauer?2:0)-2*ladungen.verteilung('Gly',p).z-20*wasser)/(b+wasser);
          if(v<0 || v>50)return '';
          return `<button data-vol="${v.toFixed(2)}">${i?'HG und G⁻':'H₂G⁺ und HG'}</button>`;
        }).join('');
        // Standardraster plus lokale Stützstellen für den steilen ersten Sprung.
        const raster=new Set(Array.from({length:501},(_,i)=>i/10));
        for(const [,f] of punkte) for(let j=-49;j<=49;j++)raster.add(f*schritt+j/100);
        werte=Array.from(raster).sort((a,b)=>a-b).map(v=>punkt(v,b,sauer));
        zeichnen();
      }
      probe.onchange=base.onchange=einstellen;
      frage.onchange=()=>antwort.textContent='';
      band.onchange=()=>chart.classList.toggle('tit-ohne',!band.checked);
      this.onclick=e=>{
        const d=e.target.dataset;
        if(!d)return;
        if('vol' in d || 'dv' in d){
          slider.value=d.vol??(+slider.value+Number(d.dv)/100);
          slider.oninput();
        }
        if('test' in d){
          const [,f,grund]=punkte[+frage.value], diff=+slider.value-2*f/b;
          antwort.textContent=Math.abs(diff)<.005 ? 'Richtig. '+fmt(+slider.value)+' mL liefern '+fmt(2*f)+' mmol NaOH. '+grund :
           (diff<0?'Noch zu wenig Base. ':'Schon zu viel Base. ')+'Berechne zuerst die benötigten mmol und teile durch die Konzentration in mmol/mL.';
        }
        if('reset' in d){
          probe.selectedIndex=base.selectedIndex=0;
          slider.value=0; band.checked=true;band.onchange();this.querySelectorAll('details').forEach(el=>el.open=false);einstellen();
        }
      };
      einstellen();
      this.resize=new ResizeObserver(zeichnen);
      this.resize.observe(chart);
    }
    disconnectedCallback(){this.resize?.disconnect();}
  }
  customElements.define('glycin-labor',Labor);
  return {punkt};
})();
