// Nur bestätigte Gruppen und dauerhafte Gestaltung im Extras-Speicher.
// Die Felddefinitionen von 02 stammen aus den Üben-Karten (siehe Matrix 6.14a).
window.lernabschluss = (() => {
  'use strict';
  const base = new URL('.',document.currentScript.src).pathname;
  const prefix = 'chemie-lk-2028:'+base+'extras:v1:';
  const groups = [["B01–B04",52],["B05–B11",114],["B12–B15",48],["B16–B18",28],["B19–B21",36],["grundlagen, mwg, le-chatelier",21],["haber-bosch, loeslichkeit",14],["S01–S06",35],["S07–S10",19],["S11–S14",18],["S15–S18",19],["A01–A04",23],["A05–A06",12],["A08–A11",18],["A12–A13",7]];
  const controls = {"B02-05":["fieldFormel"],"B02-06":["fieldFormel"],"B02-07":["fieldFormel"],"B02-08":["fieldFormel"],"B02-09":["fieldFormel"],"B02-10":["fieldFormel"],"B02-12":["fieldFormel"],"B03-05":["fieldFormel"],"B03-06":["fieldFormel"],"B04-05":["water"],"B04-06":["mg"],"B04-07":["nh"],"B04-08":["al"],"B04-09":["prop"],"B04-10":["fe"],"B04-11":["salt"],"B04-12":["water"],"B04-13":["na"],"B04-14":["k"],"B04-15":["split"],"B04-16":["lime"],"B04-18":["ag"],"B04-20":["neutral","ions","net"],"B05-01":["fieldZahl"],"B05-02":["fieldZahl"],"B05-03":["fieldZahl"],"B05-04":["fieldZahl"],"B05-05":["fieldZahl"],"B05-06":["fieldZahl"],"B05-08":["fieldZahl"],"B05-09":["fieldZahl"],"B05-10":["fieldZahl"],"B05-11":["fieldZahl"],"B05-12":["fieldZahl"],"B05-13":["fieldZahl"],"B05-14":["fieldZahl"],"B05-15":["fieldZahl"],"B06-01":["fieldZahl"],"B06-03":["fieldZahl"],"B06-04":["fieldZahl"],"B06-05":["fieldZahl"],"B06-06":["fieldZahl"],"B06-07":["fieldZahl"],"B06-08":["fieldZahl"],"B06-09":["fieldZahl"],"B06-10":["fieldZahl"],"B06-11":["fieldZahl"],"B06-12":["fieldZahl"],"B06-13":["fieldZahl"],"B06-14":["fieldZahl"],"B06-16":["fieldZahl"],"B07-01":["fieldZahl"],"B07-02":["fieldZahl"],"B07-03":["fieldZahl"],"B07-04":["fieldZahl"],"B07-05":["fieldZahl"],"B07-06":["fieldZahl"],"B07-07":["fieldZahl"],"B07-08":["fieldZahl"],"B07-09":["fieldZahl"],"B07-10":["fieldZahl"],"B07-11":["fieldZahl"],"B07-12":["fieldZahl"],"B07-13":["fieldZahl"],"B07-14":["fieldZahl"],"B07-15":["fieldZahl"],"B07-16":["fieldZahl"],"B07-17":["fieldZahl"],"B07-18":["fieldZahl"],"B08-03":["fieldZahl"],"B08-05":["fieldZahl"],"B08-06":["fieldZahl"],"B08-07":["fieldZahl"],"B08-08":["fieldZahl"],"B08-09":["fieldZahl"],"B08-10":["fieldZahl"],"B08-11":["fieldZahl"],"B08-12":["fieldZahl"],"B08-13":["fieldZahl"],"B08-15":["fieldZahl"],"B09-04":["fieldZahl"],"B09-05":["fieldZahl"],"B09-06":["fieldZahl"],"B09-07":["fieldZahl"],"B09-08":["fieldZahl"],"B09-09":["fieldZahl"],"B09-10":["fieldZahl"],"B09-11":["fieldZahl"],"B09-12":["fieldZahl"],"B09-13":["fieldZahl"],"B09-14":["fieldZahl"],"B09-15":["fieldZahl"],"B09-16":["fieldZahl"],"B09-17":["fieldZahl"],"B09-20":["fieldZahl"],"B10-01":["fieldZahl"],"B10-02":["fieldZahl"],"B10-03":["fieldZahl"],"B10-05":["fieldZahl"],"B10-06":["fieldZahl"],"B10-07":["fieldZahl"],"B10-08":["fieldZahl"],"B10-09":["fieldZahl"],"B10-10":["fieldZahl"],"B10-11":["fieldZahl"],"B10-12":["fieldZahl"],"B10-13":["fieldZahl"],"B10-15":["fieldZahl"],"B11-02":["fieldZahl"],"B11-03":["fieldZahl"],"B11-04":["fieldZahl"],"B11-05":["fieldZahl"],"B11-06":["fieldZahl"],"B11-07":["fieldZahl"],"B11-08":["fieldZahl"],"B11-09":["fieldZahl"],"B11-10":["fieldZahl"],"B11-11":["fieldZahl"],"B11-12":["fieldZahl"],"B11-15":["fieldZahl"]};
  const acid = {
    S01: {"p1":[{"correct":"1"}],"sb2-protonen-1":[],"S01-R01":[],"S01-R02":[],"sb2-protonen-2":[{"fieldKey":"von","correct":"HNO₃"},{"fieldKey":"zu","correct":"H₂O"}],"sb4-protonen":[],"S01-R03":[],"S01-R04":[]},
    S02: {"sb2-paare-1":[],"S02-R01":[],"S02-R02":[],"sb2-paare-3":[],"sb2-paare-4":[]},
    S03: {"S03-R02":[],"sb2-wasser-1":[{"value":"2.5e-10","tol":"1e-12"}],"S03-R01":[],"sb2-wasser-2":[],"sb2-wasser-3":[{"value":"2e-07","tol":"1e-09"}]},
    S04: {"S04-R01":[],"sb2-skala-1":[{"value":"3.9810717055349695e-05","tol":"2e-07"}],"S04-R02":[],"sb2-skala-2":[{"value":"10.79934","tol":"0.012"}],"sb2-skala-3":[{"value":"3.9810717055349722","tol":"0.03"}]},
    S05: {"sb2-konstanten-1":[],"sb2-konstanten-2":[{"value":"0.000032","tol":"0.0000005","fieldKey":"ks"},{"value":"4.49485","tol":"0.012","fieldKey":"0"}],"S05-R01":[],"S05-R02":[],"sb2-konstanten-3":[{"value":"6.79","tol":"0.01"}]},
    S06: {"sb2-staerke-1":[],"S06-R01":[],"s2":[{"value":"4.75","tol":"0.01"}],"sb2-staerke-2":[{"value":"31.622776601683793","tol":"0.15"}],"s4":[{"value":"7.76247","tol":"0.12"}],"s1":[{"value":"4.301","tol":"0.012"}],"S06-R02":[]},
    S07: {"h1":[{"value":"11.602","tol":"0.015"}],"sb2-ph-1":[{"value":"2.69897","tol":"0.012"}],"sb2-ph-2":[{"value":"11.47712","tol":"0.012"}],"sb2-ph-3":[{"value":"2.3773397886916703","tol":"0.015"}],"sb4-ph":[]},
    S08: {"sb2-schwach-1":[{"value":"3.025515","tol":"0.012"}],"sb2-schwach-2":[{"value":"10.92603","tol":"0.012"}],"sb2-schwach-3":[{"value":"0.04044167439982988","tol":"0.00025"}],"sb51-schwach-messwert":[{"value":"3.954243","tol":"0.018"},{"value":"10","tol":"0.05"}],"sb51-schwach-verduennung":[{"value":"10.625","tol":"0.02"}],"sb4-schwach":[]},
    S09: {"sb2-salzloesungen-1":[],"sb2-salzloesungen-2":[{"value":"5.2755","tol":"0.012"}],"sb2-salzloesungen-3":[{"value":"8.375","tol":"0.012"}],"sb4-salzloesungen":[]},
    S10: {"sb2-mehrprotonig-1":[{"fieldKey":"ampholyt","correct":"HCO₃⁻"}],"sb2-mehrprotonig-2":[{"value":"15","tol":"0.02"}],"sb2-mehrprotonig-3":[],"sb4-mehrprotonig":[]},
    S11: {"b1":[],"sb2-puffer-3":[],"sb2-puffer-1":[],"sb2-puffer-2":[{"value":"0.0175","tol":"0.00005","fieldKey":"mol"}],"b2-bilanz":[{"value":"6","tol":"0.005"},{"value":"4","tol":"0.005"}],"sb4-puffer":[]},
    S12: {"sb2-pufferrechnung-1":[{"value":"5.227121","tol":"0.012"}],"sb2-pufferrechnung-3":[{"value":"4.692008","tol":"0.012"}],"sb2-pufferrechnung-2":[{"value":"6.609991","tol":"0.02"}],"sb4-pufferrechnung":[]},
    S13: {"sb2-indikatoren-1":[{"value":"3.1622776601683795","tol":"0.005"}],"sb2-indikatoren-2":[],"sb2-indikatoren-3":[],"sb4-indikatoren":[]},
    S14: {"sb2-chromatografie-1":[{"value":"0.7","tol":"0.005"}],"sb2-chromatografie-3":[],"sb2-chromatografie-2":[],"sb4-chromatografie":[]},
    S15: {"sb2-neutralisation-1":[],"sb2-neutralisation-2":[{"value":"0.06","tol":"0.0005"}],"sb2-neutralisation-3":[{"value":"12.30103","tol":"0.012"}],"sb4-neutralisation":[]},
    S16: {"sb2-massanalyse-1":[{"value":"16.58","tol":"0.005"}],"sb2-massanalyse-2":[{"value":"14.14","tol":"0.005"}],"sb2-massanalyse-3":[],"sb4-massanalyse":[]},
    S17: {"t1":[],"t2":[{"value":"0.102","tol":"0.001"}],"t3":[{"value":"0.4","tol":"0.01"}],"sb2-titration-1":[{"value":"4.5","tol":"0.01"}],"sb2-titration-2":[{"value":"15","tol":"0.05"}],"sb51-titration-ueberschuss":[],"sb4-titration":[]},
    S18: {"sb2-leitfaehigkeit-1":[],"sb2-leitfaehigkeit-2":[{"value":"0.048","tol":"0.0004"}],"sb2-leitfaehigkeit-3":[{"value":"15","tol":"0.03"}],"sb4-leitfaehigkeit":[]}
  };
  const anchors={"b1": "n-", "sb2-puffer-3": "n-", "sb2-puffer-1": "n-", "sb2-puffer-2": "n-", "b2-bilanz": "n-", "sb4-puffer": "n-", "sb2-pufferrechnung-1": "n-", "sb2-pufferrechnung-3": "n-", "sb2-pufferrechnung-2": "n-", "sb4-pufferrechnung": "n-", "sb2-indikatoren-1": "n-", "sb2-indikatoren-2": "n-", "sb2-indikatoren-3": "n-", "sb4-indikatoren": "n-", "sb2-chromatografie-1": "n-", "sb2-chromatografie-3": "n-", "sb2-chromatografie-2": "n-", "sb4-chromatografie": "n-", "sb2-massanalyse-2": "n-", "sb2-massanalyse-3": "n-", "t1": "n-", "t3": "n-", "sb2-titration-1": "n-", "sb2-titration-2": "n-", "sb2-leitfaehigkeit-3": "n-"};
  const acidPages={"S01": "protonen.html", "S02": "paare.html", "S03": "wasser.html", "S04": "skala.html", "S05": "konstanten.html", "S06": "staerke.html", "S07": "ph.html", "S08": "schwach.html", "S09": "salzloesungen.html", "S10": "mehrprotonig.html", "S11": "puffer.html", "S12": "pufferrechnung.html", "S13": "indikatoren.html", "S14": "chromatografie.html", "S15": "neutralisation.html", "S16": "massanalyse.html", "S17": "titration.html", "S18": "leitfaehigkeit.html"};
  const wahl03 = new Set(["A07-01","A07-02","A07-03","A07-04","A07-05","A07-06","A07-07","A08-02","A08-04","A08-06","A09-06","A10-04","A12-03","A13-03"]);
  const ranges = [[0,5],[5,7],[7,11],[11,15]];
  const key = i => prefix+'L'+String(i+1).padStart(2,'0');
  const get = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
  const remove = k => { try { window.lkSchreibspeicher().removeItem(k); } catch {} };
  const groupOf = chapter => groups.findIndex(([label])=>{
    if (!label.includes('–')) return label.split(', ').includes(chapter);
    const [a,b]=label.split('–');
    return chapter>=a && chapter<=b;
  });
  const acidGroup = new Map(Object.entries(acid).flatMap(([k,v])=>Object.keys(v).map(id=>[id,groupOf(k)])));
  const changed = i => { if(i>=0) remove(key(i)); };
  function edit(module,id) {
    if(module===3 && wahl03.has(id)) return;
    if(module===2) return changed(acidGroup.get(id));
    if(module===1) return changed(groupOf(id));
    changed(groupOf(id.slice(0,3)));
  }

  // Bisher hatte 00 keinen gespeicherten Prüfklick. Nur einen Abgleichwert
  // an die tatsächlich geprüfte Eingabe binden, keine zweite Antwort speichern.
  const bp = 'chemie-lk-2028:'+base+'Grundlagen/grundlagen:v1:';
  function stamp(values) {
    let n=2166136261;
    for(const c of JSON.stringify(values)) n=Math.imul(n^c.charCodeAt(0),16777619);
    return 'v1-'+(n>>>0);
  }
  function proof(article,block,ok) {
    if(!article?.id || !controls[article.id]) return;
    const field=block.dataset.case || block.dataset.f;
    const k=bp+article.id+':kontrolle:'+field;
    remove(k);
    if(!ok) return;
    const inputs=block.dataset.case?[...block.querySelectorAll('input')]:[block];
    if(!inputs.every(e=>get(bp+article.id+':'+e.dataset.f)===e.value)) return;
    try { window.lkSchreibspeicher().setItem(k,JSON.stringify(stamp(inputs.map(e=>e.value)))); }
    catch { const msg=document.getElementById('speicher'); if(msg) msg.hidden=false; }
  }
  function basicOK(id) {
    return (controls[id]||[]).every(field=>{
      const k=bp+id+':';
      const values=[];
      if(field.startsWith('field')) values.push(get(k+field));
      else for(let j=0;j<8;j++){
        const v=get(k+'field_'+field+'_'+j);
        if(v===null) break;
        values.push(v);
      }
      return values.length && values.every(v=>typeof v==='string' && v.trim()) &&
        get(k+'kontrolle:'+field)===stamp(values);
    });
  }
  function node(tag,text) {
    const n=document.createElement(tag); n.textContent=text; return n;
  }
  let refresh;
  function show(anchor,module,read) {
    if(!anchor) return;
    const panel=node('details','');
    panel.className='lk-checks';
    const title=node('summary',''), rows=node('div',''), status=node('div','');
    status.setAttribute('role','status');
    panel.append(title,rows,status);
    anchor.after(panel);
    const [start,end]=ranges[module];
    function update(confirmIndex) {
      if(!panel.isConnected) return;
      const list=read();
      const ids=[];
      let total=0, focus, note='', accepted=false;
      rows.replaceChildren();
      for(let i=start;i<end;i++) {
        const [label,count]=groups[i];
        const entries=list.filter(t=>groupOf(t.chapter)===i);
        const locked=entries.length!==count || new Set(entries.map(e=>e.id)).size!==count || entries.some(e=>!e.free);
        const missing=entries.filter(e=>!e.done || !e.right);
        const ready=!locked && !missing.length;
        if(!locked && !ready && get(key(i))===true) changed(i);
        if(ready && i===confirmIndex) window.lkSchreibspeicher().setItem(key(i),'true');
        const done=ready && get(key(i))===true;
        if(done) {
          total++;
          ids.push('ST'+String(i+1).padStart(2,'0'));
          const bonus={
            4:['ST18'], 5:['W05','ST16'],
            8:['W10','ST17'], 9:['W04'], 13:['W12']
          };
          if(bonus[i]) ids.push(...bonus[i]);
        }
        if(done && i===confirmIndex) accepted=true;
        const row=node('div','');
        const title01=i===5?'Grundlagen und Gleichgewichtslage':'Technik und Lösungsgleichgewichte';
        const head=node('strong',module===1?title01:label);
        const progress=node('div','');
        progress.append(head);
        if(!locked){
          const value=count-missing.length;
          const bar=node('progress','');
          bar.max=count;
          bar.value=value;
          bar.setAttribute('aria-label',head.textContent+' · Aufgaben');
          progress.append(bar,node('small',value+' von '+count+' erledigt · '+missing.length+' offen'));
        }
        row.append(progress);
        if(done) row.append(node('span','Fachkapitel abgeschlossen (Selbstkontrolle)'));
        else if(locked) row.append(node('span','Noch nicht vollständig verfügbar'));
        else if(!ready) {
          const first=missing[0];
          const info=node('span','');
          const next=node('a',first.id);
          next.href=first.href;
          info.append(next,!first.done?' nach der Bearbeitung markieren.':' noch kontrollieren oder verbessern.');
          row.append(info);
        } else {
          const button=node('button','Ich habe meine Lösungen verglichen und Fehler verbessert.');
          button.type='button';
          button.addEventListener('click',()=>run(i));
          const confirmation=node('div','');
          confirmation.append(node('p','Alle Kernaufgaben erledigt. Bestätige jetzt deinen Lösungsvergleich.'),button);
          row.append(confirmation);
        }
        if(i===confirmIndex) focus=head;
        rows.append(row);
      }
      const complete=total===end-start;
      title.textContent='Selbstkontrolle · '+(complete?'Fachmodul abgeschlossen':total+' von '+(end-start)+' Gruppen abgeschlossen');
      // Auch bei Altdaten entscheidet erst die vollständige, aktuelle Modulprüfung.
      const moduleWorld={0:'W03',2:'W02'}[module];
      if(complete && moduleWorld) ids.push(moduleWorld);
      const earned=get(prefix+'erworben');
      const known=Array.isArray(earned)?earned.filter(id=>/^(W(0[1-59]|10|12|16)|ST(0[1-9]|1[0-8]))$/.test(id)):[];
      if(ids.some(id=>!known.includes(id))) {
        try { window.lkSchreibspeicher().setItem(prefix+'erworben',JSON.stringify([...new Set([...known,...ids])])); }
        catch(error) { if(accepted) changed(confirmIndex); throw error; }
        window.lkRegulaer(ids.filter(id=>!known.includes(id)));
        note='Neues Design verfügbar. Du findest es in der Farbauswahl.';
        if(!panel.open) title.textContent+=' · Neues Design in der Farbauswahl';
        window.dispatchEvent(new CustomEvent('lk-design',{detail:ids.filter(id=>!known.includes(id))}));
      }
      if(accepted && focus){focus.tabIndex=-1;focus.focus({preventScroll:true});}
      status.textContent=panel.open ? note : '';
    }
    function run(i) {
      try { void localStorage.length; update(i); }
      catch { rows.replaceChildren(); title.textContent='Selbstkontrolle'; status.textContent='Der Lernstand konnte nicht gelesen oder gespeichert werden. Prüfe deinen Browserspeicher.'; }
    }
    refresh=()=>run();
    run();
  }
  // Ein Linkwechsel, Lernauftrag oder Farbwechsel ist kein Anlass für eine Fachprüfung.
  const lernfelder=['Grundlagen/grundlagen:v1:','SaeureBase/saeure-base:v1:',
    'Naturstoffe/Aminosaeuren/naturstoffe:aminosaeuren:v1:','extras:v1:L'];
  window.addEventListener('storage',({key})=>{
    if(key===null)return refresh?.();
    const start='chemie-lk-2028:'+base;
    if(!key.startsWith(start))return;
    const feld=key.slice(start.length);
    if(lernfelder.some(p=>feld.startsWith(p)) || /^(?:ChemieLK_Abitur2028_Gleichgewicht\/){0,2}v1$/.test(feld))refresh?.();
  });
  window.addEventListener('pageshow',e=>{if(e.persisted) refresh?.();});
  if(document.querySelector('#liste') && typeof grundlagen!=='undefined') {
    grundlagen.routen().then(r=>{
      if(!r.regel.aktiv) return;
      show(document.querySelector('#stand'),0,()=>Array.from({length:21},(_,i)=>'B'+String(i+1).padStart(2,'0'))
        .flatMap(chapter=>r.aufgaben(chapter).map(id=>({chapter,id,href:r.link(chapter,id),free:r.offen(chapter),
          done:get(bp+id+':done')===true,right:basicOK(id)}))));
    });
  }
  return {show,edit,istWahl03:id=>wahl03.has(id),proof,acid,acidPages,anchors,get,changed};
})();
