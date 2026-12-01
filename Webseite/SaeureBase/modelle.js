/* Konzentrationen in mol/L; mmol/mL hat denselben Zahlenwert. Ideale Lösungen bei 25 °C. */
const AcidModels = (() => {
  const kw = 1e-14, ks = 10 ** -4.76;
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
  function titration(acid, ml) {
    const volume=20+ml, sodium=.1*ml/volume;
    return acid==='hcl' ? equilibrium(0,sodium-2/volume) : equilibrium(2/volume,sodium);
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
  function curve(ml,acid,comparison) {
    const X=v=>46+v*6.4, Y=p=>222-p*13.8;
    let shapes='';
    for(let j=0;j<=14;j+=2){shapes+=line(46,Y(j),366,Y(j),'gridline')+label(35,Y(j)+4,j,'end')}
    for(let j=0;j<=50;j+=10){shapes+=line(X(j),29,X(j),222,'gridline')+label(X(j),241,j)}
    shapes+=line(46,29,46,222,'axis')+line(46,222,366,222,'axis')+label(14,19,'pH')+label(206,264,'zugegebene NaOH-Lösung / mL');
    function trace(kind) {
      const pts=[]; const vset=new Set([0,ml]);
      for(let k=0;k<ml*10;k++)vset.add(k/10);
      for(const v of [19.95,19.99,19.999,20,20.001,20.01,20.05]) if(v<=ml)vset.add(v);
      for(const v of [...vset].sort((a,b)=>a-b))pts.push(X(v).toFixed(2)+','+Y(titration(kind,v)).toFixed(2));
      const strong=kind==='hcl',color=strong?'var(--accent)':'var(--gold)', y=Y(titration(kind,ml)),x=X(ml);
      return '<polyline fill="none" stroke="'+color+'" stroke-width="3" '+(strong?'':'stroke-dasharray="6 3"')+' points="'+pts.join(' ')+'"/>'+(strong?'<circle cx="'+x+'" cy="'+y+'" r="4" fill="'+color+'"/>':'<path d="M '+x+' '+(y-5)+' l 5 5 -5 5 -5 -5 Z" fill="'+color+'"/>');
    }
    if(comparison)shapes+=trace(acid==='hcl'?'weak':'hcl');shapes+=trace(acid);
    return svg('390 274',shapes,'Titrationskurve bis '+fmt(ml,1)+' Milliliter. Zahlenwerte stehen über der Grafik.');
  }
  function burette(ml) {
    const top=18, height=150, surface=top+3*ml;
    let s='<rect x="21" y="'+top+'" width="19" height="'+height+'" fill="var(--panel)" stroke="currentColor"/><rect x="22" y="'+surface+'" width="17" height="'+(168-surface)+'" fill="var(--accent)" opacity=".55"/>';
    for(let n=0;n<=50;n+=5){let y=top+3*n;s+=line(28,y,40,y,'axis');if(n%10===0)s+=label(45,y+4,n,'start')}
    s+=line(22,surface,39,surface,'axis')+'<path d="M 22 168 L 29 179 V 192 L 33 188 V 179 L 40 168 M 22 180 H 40" stroke="currentColor" fill="none"/>'+label(31,12,'mL');
    return svg('70 200',s,'Bürette, Ablesung '+fmt(ml,1)+' Milliliter');
  }
  function initTitration(root) {
    let tenth=0;
    const sel=root.querySelector('select'), both=root.querySelector('[type=checkbox]');
    function update(){
      const ml=tenth/10, acid=sel.value, other=acid==='hcl'?'weak':'hcl';
      root.querySelector('[data-volume]').textContent=fmt(ml,1)+' mL';
      root.querySelector('[data-ph]').textContent=fmt(titration(acid,ml));
      root.querySelector('[data-other]').textContent=both.checked?'Vergleichsprobe · '+(other==='weak'?'Essigsäure':'Salzsäure')+' · pH '+fmt(titration(other,ml)):'';
      root.querySelector('[data-figure]').innerHTML=burette(ml)+curve(ml,acid,both.checked);
      root.querySelectorAll('[data-dose]').forEach(b=>b.disabled=tenth+Number(b.dataset.dose)>500);
    }
    root.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.hasAttribute('data-dose'))tenth=Math.min(500,tenth+Number(b.dataset.dose));else if(b.hasAttribute('data-reset'))tenth=0;else return;update()});
    root.addEventListener('change',update);update();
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
      const text=b.change<-.00001?'Acetat nimmt Protonen auf: CH₃COO⁻ + H₃O⁺ → CH₃COOH + H₂O. In der Wasserprobe bleiben überschüssige Oxonium-Ionen.':b.change>.00001?'Essigsäure gibt Protonen ab: CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O. In der Wasserprobe bleiben überschüssige Hydroxid-Ionen.':'Beide Pufferpartner liegen in ähnlicher Menge vor. In der Wasserprobe sind die Konzentrationen von H₃O⁺ und OH⁻ gleich.';
      root.querySelector('[data-meaning]').textContent=text+(Math.abs(b.change)>=.99999?' Die stöchiometrische Reserve für weitere Zugaben in dieser Richtung ist aufgebraucht.':'');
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
  return {equilibrium,titration,buffer,initTitration,initBuffer};
})();
document.querySelectorAll('[data-lab=titration]').forEach(AcidModels.initTitration);
document.querySelectorAll('[data-lab=puffer]').forEach(AcidModels.initBuffer);
