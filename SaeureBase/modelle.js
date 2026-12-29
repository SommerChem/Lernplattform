/* Konzentrationen in mol/L; mmol/mL hat denselben Zahlenwert. Ideale Lösungen bei 25 °C. */
const AcidModels = (() => {
  const kw = 1e-14, ks = 10 ** -4.75;
  const fmt = (v, digits=2) => v.toLocaleString('de-DE',{minimumFractionDigits:digits,maximumFractionDigits:digits});
  // charge = [Na+] - [Cl-]. Materialbilanz für HA / A- und Elektroneutralität.
  function equilibrium(total, charge, k=ks) {
    let lower = -2, upper = 16;
    for (let i=0;i<75;i++) {
      const p=(lower+upper)/2, h=10**(-p);
      const residual=h+charge-kw/h-total*k/(k+h);
      if(residual>0) lower=p; else upper=p;
    }
    return (lower+upper)/2;
  }
  const systems = {
    hcl:  {name:'Salzsäure', titrant:'NaOH', other:'weak', weak:false},
    weak: {name:'Essigsäure', titrant:'NaOH', other:'hcl', weak:true},
    naoh: {name:'Natronlauge', titrant:'HCl', other:'nh3', weak:false},
    nh3:  {name:'Ammoniaklösung', titrant:'HCl', other:'naoh', weak:true}
  };
  const indicators = {
    btb: {name:'Bromthymolblau', low:6.0, high:7.6},
    mr:  {name:'Methylrot', low:4.2, high:6.2},
    pp:  {name:'Phenolphthalein', low:8.2, high:10.0}
  };
  const referenceSetup = {volume:20, sampleC:0.1, titrantC:0.1};
  function titration(kind, ml, setup=referenceSetup) {
    const totalVolume = setup.volume + ml;
    const sample = setup.sampleC * setup.volume / totalVolume;
    const titrant = setup.titrantC * ml / totalVolume;
    switch (kind) {
      case 'hcl':  return equilibrium(0, titrant - sample);
      case 'weak': return equilibrium(sample, titrant);
      case 'naoh': return equilibrium(0, sample - titrant);
      // [NH₄⁺] = c(N gesamt) − [NH₃]. Die dissoziierte Form in equilibrium ist hier NH₃.
      case 'nh3':  return equilibrium(sample, sample - titrant, 10 ** -9.25);
    }
  }
  function buffer(acidSteps,baseSteps) {
    const volume=100+acidSteps+baseSteps, change=.1*(baseSteps-acidSteps);
    const p=equilibrium(2/volume,(1+change)/volume);
    const anion=2*ks/(ks+10**(-p));
    return {volume,water:equilibrium(0,change/volume),p,anion,ha:2-anion,change};
  }
  const svg=(vb,body,label,cls='chart')=>'<svg class="'+cls+'" role="img" viewBox="0 0 '+vb+'" aria-label="'+label+'">'+body+'</svg>';
  const line=(x,y,xx,yy,cls)=>'<line x1="'+x+'" y1="'+y+'" x2="'+xx+'" y2="'+yy+'" class="'+cls+'"/>';
  const label=(x,y,t,anchor='middle')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'">'+t+'</text>';
  function curve(ml, kind, setup, compare, eq, indicator) {
    const X = v => 46 + v * 6.4, Y = p => 222 - p * 13.8;
    let shapes = '';
    if (indicator) {
      shapes += `<rect x="46" y="${Y(indicator.high)}" width="320" height="${Y(indicator.low)-Y(indicator.high)}" fill="var(--accent)" opacity=".15"/>`;
    }
    for (let ph=0; ph<=14; ph+=2) shapes += line(46,Y(ph),366,Y(ph),'gridline') + label(35,Y(ph)+4,ph,'end');
    for (let v=0; v<=50; v+=10) shapes += line(X(v),29,X(v),222,'gridline') + label(X(v),241,v);
    shapes += line(46,29,46,222,'axis') + line(46,222,366,222,'axis') + label(20,19,'pH');
    shapes += label(206,264,'zugegebene '+systems[kind].titrant+'-Lösung / mL');
    for (const [v, title] of [[eq/2,'½'],[eq,'ÄP']]) {
      shapes += '<g stroke-dasharray="2 4">'+line(X(v),29,X(v),222,'axis')+'</g>' + label(X(v),21,title);
    }
    const volumes = new Set([0, ml]);
    for (let step=1; step<ml*10; step++) volumes.add(step/10);
    for (const v of [eq/2,eq-.05,eq-.01,eq-.001,eq,eq+.001,eq+.01,eq+.05]) {
      if (v<=ml) volumes.add(v);
    }
    const sorted = [...volumes].sort((a,b)=>a-b);
    function trace(id) {
      const weak = systems[id].weak;
      const color = weak ? 'var(--gold)' : 'var(--accent)';
      const points = sorted.map(v=>X(v).toFixed(2)+','+Y(titration(id,v,setup)).toFixed(2));
      let traceSvg = `<polyline fill="none" stroke="${color}" stroke-width="3" ${weak?'stroke-dasharray="6 3"':''} points="${points.join(' ')}"/>`;
      for (const v of new Set([0,eq/2,eq,ml])) {
        if (v>ml) continue;
        const x=X(v), y=Y(titration(id,v,setup));
        traceSvg += weak ? `<path d="M ${x} ${y-4} l 4 4 -4 4 -4 -4 Z" fill="${color}"/>`
                         : `<circle cx="${x}" cy="${y}" r="3.6" fill="${color}"/>`;
      }
      return traceSvg;
    }
    if (compare) shapes += trace(systems[kind].other);
    shapes += trace(kind);
    return svg('390 274',shapes,'pH gegen Zugabevolumen bis '+fmt(ml,1)+' mL. Halbes Äquivalenzvolumen bei '+fmt(eq/2,1)+' mL, Äquivalenz bei '+fmt(eq,1)+' mL.');
  }
  function burette(ml) {
    const top=18, height=150, surface=top+3*ml;
    let s='<rect x="21" y="'+top+'" width="19" height="'+height+'" fill="var(--panel)" stroke="currentColor"/><rect x="22" y="'+surface+'" width="17" height="'+(168-surface)+'" fill="var(--accent)" opacity=".55"/>';
    for(let n=0;n<=50;n+=5){let y=top+3*n;s+=line(28,y,40,y,'axis');if(n%10===0)s+=label(45,y+4,n,'start')}
    s+=line(22,surface,39,surface,'axis')+'<path d="M 22 168 L 29 179 V 192 L 33 188 V 179 L 40 168 M 22 180 H 40" stroke="currentColor" fill="none"/>'+label(31,12,'mL');
    return svg('70 200',s,'Bürette, Ablesung '+fmt(ml,1)+' Milliliter');
  }
  function interpretation(kind, ml, setup, eq) {
    const weak=systems[kind].weak, acid=systems[kind].titrant==='NaOH';
    const initial=setup.sampleC*setup.volume, added=setup.titrantC*ml;
    const total=setup.volume+ml, leftIon=acid?'H₃O⁺':'OH⁻', excessIon=acid?'OH⁻':'H₃O⁺';
    const pair=acid?'CH₃COOH und CH₃COO⁻':'NH₃ und NH₄⁺';
    if (ml===0) {
      if (!weak) return ['Beginn · starke Probe', 'Die Probe liefert in Wasser praktisch vollständig '+leftIon+'.',
        'c('+leftIon+') ≈ c₀ = '+fmt(setup.sampleC,3)+' mol/L. '+(acid?'pH ≈ −lg(c₀ / (mol/L)).':'pOH ≈ −lg(c₀ / (mol/L)), pH = 14 − pOH.')];
      return ['Beginn · schwache Probe', acid?'Essigsäure gibt einen kleinen Teil ihrer Protonen an Wasser ab. Dabei entstehen H₃O⁺ und Acetat.':'Ammoniak nimmt von Wasser Protonen auf. Dabei entstehen NH₄⁺ und OH⁻.',
        (acid?'c(H₃O⁺) ≈ √(Kₛ · c₀)':'c(OH⁻) ≈ √(Kᵦ · c₀)')+' bei c₀ = '+fmt(setup.sampleC,3)+' mol/L. Für die wählbaren Konzentrationen reagieren weniger als 2 % der Probe. '+(acid?'Aus c(H₃O⁺) folgt der pH.':'Aus c(OH⁻) folgt der pOH und dann pH = 14 − pOH.')];
    }
    if (ml===eq) {
      if (!weak) return ['Äquivalenzpunkt · neutrale Salzlösung','Nach der Neutralisation verbleiben Na⁺ und Cl⁻. Die Autoprotolyse des Wassers bestimmt den pH.',
        'c(H₃O⁺) = c(OH⁻) = √Kᵂ. Bei 25 °C ist pH = 7,00.'];
      return ['Äquivalenzpunkt · '+(acid?'Acetatlösung':'Ammoniumlösung'),
        acid?'Acetat nimmt von Wasser Protonen auf. CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻.':'Ammonium gibt Protonen an Wasser ab. NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺.',
        'Formale Salzkonzentration c = '+fmt(initial,3)+' mmol / '+fmt(total,1)+' mL = '+fmt(initial/total,4)+' mol/L. '+(acid?'c(OH⁻) ≈ √(Kᵦ · c) mit pKᵦ = 9,25. Daraus folgt pH = 14 − pOH.':'c(H₃O⁺) ≈ √(Kₛ · c) mit pKₛ = 9,25. Daraus folgt der saure pH.')];
    }
    if (ml<eq && weak) {
      const remaining=initial-added, half=ml===eq/2;
      const ratio=acid?added/remaining:remaining/added;
      return [half?'Halbäquivalenz · Pufferpartner etwa 1 : 1':'Vor dem Äquivalenzpunkt · Pufferpaar',
        (acid?'OH⁻ setzt Essigsäure zu Acetat um. ':'H₃O⁺ protoniert NH₃ zu NH₄⁺. ')+'Die Stoffmengenbilanz ergibt für '+pair+' rund '+fmt(remaining,3)+' und '+fmt(added,3)+' mmol.',
        (acid?'pH ≈ 4,75 + lg(n(Acetat)/n(Essigsäure))':'pH ≈ 9,25 + lg(n(NH₃)/n(NH₄⁺))')+'. '+(half?'Bei gleichen formalen Mengen ist lg(1) = 0.':ratio>=.1 && ratio<=10?'Das Verhältnis Base/Säure von '+fmt(ratio,2)+' liegt im üblichen Pufferbereich.':'Außerhalb des üblichen Pufferbereichs von 1 : 10 bis 10 : 1 kann die Näherung mit den formalen Mengen abweichen. Die Anzeige löst die vollständige Bilanz.')];
    }
    const before=ml<eq, ion=before?leftIon:excessIon;
    return [before?(ml===eq/2?'Halbes Äquivalenzvolumen · starke Probe':'Vor dem Äquivalenzpunkt · Rest der Probe'):'Nach dem Äquivalenzpunkt · Überschuss',
      before?'Die Maßlösung hat nur einen Teil der Probe neutralisiert. Überschüssige '+ion+' bestimmen den pH. Auch bei halbem Verbrauch entsteht kein Pufferpaar.':
        'Die Maßlösung liefert jetzt mehr '+ion+' als für die Neutralisation erforderlich. Der Überschuss bestimmt zunehmend den pH.',
      'Überschussrechnung: c('+ion+') ≈ '+fmt(Math.abs(initial-added),3)+' mmol / '+fmt(total,1)+' mL. '+(ion==='OH⁻'?'Aus c(OH⁻) folgt pOH und daraus pH = 14 − pOH.':'Aus c(H₃O⁺) folgt unmittelbar der pH.')];
  }

  function initTitration(root) {
    const q=s=>root.querySelector(s);
    const system=q('[data-system]'), comparison=q('[data-compare]'), slider=q('[data-volume-slider]');
    const sampleVolume=q('[data-sample-volume]'), sampleC=q('[data-sample-c]'), titrantC=q('[data-titrant-c]');
    const indicatorMenu=q('[data-indicator]');
    function update() {
      const kind=system.value, active=systems[kind], other=systems[active.other];
      const setup={volume:Number(sampleVolume.value), sampleC:Number(sampleC.value), titrantC:Number(titrantC.value)};
      const eq=setup.sampleC*setup.volume/setup.titrantC, ml=Number(slider.value);
      const indicator=indicators[indicatorMenu.value];
      const valueAt=v=>titration(kind,v,setup);
      q('[data-titrant]').textContent='Maßlösung · '+(active.titrant==='NaOH'?'Natronlauge (NaOH)':'Salzsäure (HCl)');
      q('[data-dose-label]').textContent=active.titrant+' zugegeben';
      q('[data-compare-label]').textContent='Mit '+other.name+' bei gleichen Mengen vergleichen';
      q('[data-volume]').textContent=fmt(ml,1)+' mL';
      slider.setAttribute('aria-valuetext',fmt(ml,1)+' Milliliter');
      q('[data-ph]').textContent=fmt(valueAt(ml));
      q('[data-other]').textContent=comparison.checked?'Vergleichsprobe · '+other.name+' · pH '+fmt(titration(active.other,ml,setup)):'';
      q('[data-landmarks]').textContent='½ bei '+fmt(eq/2,1)+' mL · ÄP bei '+fmt(eq,1)+' mL. Für die 1 : 1-Reaktion gilt V(ÄP) = n₀ / c(Maßlösung) = '+fmt(setup.volume*setup.sampleC,3)+' mmol / '+fmt(setup.titrantC,3)+' mmol/mL.';
      q('[data-figure]').innerHTML=burette(ml)+curve(ml,kind,setup,comparison.checked,eq,indicator);
      const legend=id=>systems[id].weak?'<span><i class="other"></i> ◆ '+systems[id].name+'</span>':'<span><i></i> ● '+systems[id].name+'</span>';
      q('[data-legend]').innerHTML=legend(kind)+(comparison.checked?legend(active.other):'');
      const [phase,reason,calculation]=interpretation(kind,ml,setup,eq);
      q('[data-phase]').textContent=phase;
      q('[data-reason]').textContent=reason;
      q('[data-calculation]').textContent=calculation;
      const result=q('[data-indicator-result]');
      if (indicator) {
        const first=valueAt(eq-.1), last=valueAt(eq+.1);
        const fits=Math.min(first,last)<=indicator.low && Math.max(first,last)>=indicator.high;
        result.textContent=indicator.name+' schlägt zwischen pH '+fmt(indicator.low,1)+' und '+fmt(indicator.high,1)+' um (schattiertes Band, IQB S. 63). Als Endpunkttoleranz prüfen wir hier ±0,1 mL um den ÄP. Von '+fmt(eq-.1,1)+' bis '+fmt(eq+.1,1)+' mL läuft der pH von '+fmt(first)+' bis '+fmt(last)+'. '+(fits?'Der gesamte Farbumschlag liegt im Toleranzfenster. Dieser Indikator erfüllt das Kriterium.':'Ein Teil des Farbumschlags liegt außerhalb des Toleranzfensters. Dieser Indikator verfehlt das Kriterium.');
      } else result.textContent='';
      root.querySelectorAll('[data-dose]').forEach(button=>button.disabled=Math.round(ml*10)+Number(button.dataset.dose)>500);
    }
    root.addEventListener('click',event=>{
      const button=event.target.closest('button');
      if (!button) return;
      if (button.hasAttribute('data-dose')) slider.value=(Math.round(Number(slider.value)*10)+Number(button.dataset.dose))/10;
      else if (button.hasAttribute('data-reset')) slider.value=0;
      else if (button.hasAttribute('data-reference')) {
        system.value='hcl';
        sampleVolume.value=referenceSetup.volume;
        sampleC.value=referenceSetup.sampleC;
        titrantC.value=referenceSetup.titrantC;
        indicatorMenu.value='';
        comparison.checked=false;
        slider.value=0;
      } else return;
      update();
    });
    slider.addEventListener('input',update);
    root.addEventListener('change',update);
    update();
  }
  function initBuffer(root) {
    let acid=0, base=0;
    function update(){
      const b=buffer(acid,base),initial=buffer(0,0);
      const delta=(val,ref)=>(val-ref>0?'+':'')+fmt(val-ref);
      root.querySelector('[data-water]').textContent=fmt(b.water);
      root.querySelector('[data-buffer]').textContent=fmt(b.p);
      root.querySelector('[data-dw]').textContent='ΔpH '+delta(b.water,initial.water);
      root.querySelector('[data-db]').textContent='ΔpH '+delta(b.p,initial.p);
      root.querySelector('[data-totals]').textContent='Je Gefäß: '+fmt(.1*acid,2)+' mmol HCl und '+fmt(.1*base,2)+' mmol NaOH zugegeben · Gesamtvolumen '+fmt(b.volume,1)+' mL.';
      root.querySelector('[data-species]').textContent='Im Gleichgewicht: '+fmt(b.anion,3)+' mmol Acetat und '+fmt(b.ha,3)+' mmol Essigsäure.';
      root.querySelector('.bars i').style.width=(50*b.anion)+'%';
      const netAcid=b.change<0;
      const reserve=Math.abs(b.change);
      const reaction=netAcid
        ? 'Acetat nimmt von H₃O⁺ ein Proton auf: CH₃COO⁻ + H₃O⁺ → CH₃COOH + H₂O.'
        : 'Essigsäure reagiert mit zugegebenem OH⁻: CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O.';
      let meaning='Beide Pufferpartner liegen in ähnlicher Menge vor. In der Wasserprobe sind die Konzentrationen von H₃O⁺ und OH⁻ gleich.';
      if (reserve>0) {
        const ion=netAcid?'Oxonium-Ionen':'Hydroxid-Ionen';
        meaning=reaction+' In der Wasserprobe überwiegen '+ion+'.';
        if (reserve>=1) {
          meaning+=' Die stöchiometrische Reserve gegen '+(netAcid?'Säure':'Lauge')+' ist erschöpft.';
          meaning+=reserve>1
            ? ' Die Nettozugabe übersteigt den formalen Vorrat des reagierenden Partners. Überschüssige '+ion+' bestimmen den pH zunehmend.'
            : ' Das Gleichgewicht bildet einen kleinen Teil der formal verbrauchten Pufferform zurück.';
        }
      }
      root.querySelector('[data-meaning]').textContent=meaning;
      let shapes='';const x=p=>47+p*19.6;
      for(let j=0;j<=14;j+=2)shapes+=line(x(j),21,x(j),91,'gridline')+label(x(j),111,j);
      shapes+=line(47,39,x(14),39,'axis')+line(47,76,x(14),76,'axis')+label(40,43,'W','end')+label(40,80,'P','end')+label(345,111,'pH');
      shapes+='<circle cx="'+x(b.water)+'" cy="39" r="6" fill="var(--accent)"/><rect x="'+(x(b.p)-5.5)+'" y="70.5" width="11" height="11" fill="var(--gold)"/>';
      root.querySelector('[data-scale]').innerHTML=svg('365 119',shapes,'pH-Skala für Wasser und Puffer. Beide Werte stehen über der Skala.');
      root.querySelectorAll('[data-share]').forEach(el=>el.disabled=acid+base>=40);
    }
    root.addEventListener('click',e=>{const btn=e.target.closest('button');if(!btn)return;
      if(btn.hasAttribute('data-reset')){acid=0;base=0}else if(acid+base<40&&btn.dataset.share==='acid')acid++;else if(acid+base<40&&btn.dataset.share==='base')base++;else return;update()});
    update();
  }
  return {equilibrium,titration,buffer,indicators,initTitration,initBuffer};
})();
document.querySelectorAll('[data-lab=titration]').forEach(AcidModels.initTitration);
document.querySelectorAll('[data-lab=puffer]').forEach(AcidModels.initBuffer);
