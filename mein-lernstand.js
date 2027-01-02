// Anzeige aus einer flüchtigen, geprüften Kopie. Kein Schreibzugriff auf das Profil.
(async ()=>{
  'use strict';
  const api=await window.SommerChemStand;
  if (!api) return;
  const lk=api.bereich==='lk';
  const by=id=>document.getElementById('ml-'+id);
  const dialog=by('dialog'), body=by('body');
  const node=(tag,text='',cls='')=>{
    const e=document.createElement(tag);
    if(cls)e.className='ml-'+cls;
    e.textContent=text;
    return e;
  };
  const count=(rows,predicate)=>rows.filter(predicate).length;
  const hasText=s=>typeof s==='string'&&!!s.trim();
  const fraction=(n,max)=>n+' von '+max;
  const parent=id=>({Kat:'W04',Capi:'W12'})[id]||id;
  function summarize(doc,basic,amino){
    const {overview,verify,groupTasks}=LKVertrag;
    const {fields:f,right}=verify(doc);
    const allowed=t=>t.m==='00'?basic.offen(t.chapter):t.m==='03'?amino.erlaubt(t.chapter):true;
    const core=new Set(groupTasks.flat());
    const rows=overview.tasks.filter(allowed).map(({key,m,chapter,inputs})=>{
      const done=f[key+'done']===true;
      const auto=inputs.length>0;
      const valid=right.has(key);
      const self=m==='01'&&!auto?f[key+'self']:null;
      const attempt=done||
        inputs.some(field=>field==='values'?f[key+field]?.some(hasText):hasText(f[key+field]))||
        !!doc.fields[key+'checked']||!!doc.fields[key+'result'];
      // Freitext belegt eine Bearbeitung, allein aber keinen Versuch im Prüffeld.
      const started=attempt||hasText(f[key+'note'])||hasText(f[key+'fieldWeg'])||hasText(f[key+'answer']);
      return {key,m,chapter,done,auto,started,self,correct:auto&&valid,pending:auto&&attempt&&!valid,
        eligible:done&&valid,core:core.has(key),training:chapter==='training'||chapter==='A14'};
    });
    const tasks=new Map(rows.map(t=>[t.key,t]));
    const groups=[];
    groupTasks.forEach((keys,i)=>{
      if(!keys.every(k=>tasks.has(k)))return;
      groups.push({m:tasks.get(keys[0]).m,
        title:({5:'Grundlagen und Gleichgewichtslage',6:'Technik und Lösungsgleichgewichte'})[i]||overview.labels[i],
        ready:count(keys,k=>tasks.get(k).eligible),total:keys.length,
        confirmed:f['extras/L'+String(i+1).padStart(2,'0')]===true});
    });
    const originals=count(Object.keys(f),k=>k.startsWith('original/')&&hasText(f[k]));
    const balance='00/B04-20/';
    const proofs=tasks.get(balance)?.started?count(['neutral','ions','net'],p=>!!f[balance+'proof/'+p]):null;
    const examStats=(module,exams)=>exams.map(e=>{
      const prefix=module+'/exam/'+e.id+'/';
      const answers=count(e.parts,p=>hasText(f[prefix+p.id+'/answer']));
      const submitted=f[prefix+'done']===true;
      const points=e.parts.flatMap(p=>p.max.map((max,i)=>({max,value:f[prefix+p.id+'/score/'+i]})));
      const rated=submitted&&answers>0&&points.every(({value,max})=>Number.isInteger(value)&&value>=0&&value<=max);
      return {submitted,answers,parts:e.parts.length,rated,
        score:rated?points.reduce((s,p)=>s+p.value,0):0,max:rated?points.reduce((s,p)=>s+p.max,0):0};
    });
    const cases=examStats('01',overview.exams);
    const proteins=amino.erlaubt('A14')?examStats('03',overview.proteinExams):[];
    const {training}=overview;
    const complexes=training.submitted.map(id=>{
      const parts=training.answers.filter(k=>k.startsWith('antwort-'+id));
      const answers=count(parts,k=>hasText(f['02/exam/'+k.slice(8)]));
      const submitted=answers>0&&f['02/submitted/'+id]===true;
      const points=Object.entries(training.max[id]).flatMap(([part,values])=>values.map((max,i)=>({max,value:f['02/exam/'+id+'/'+part+'/score/'+i]})));
      const rated=submitted&&points.every(p=>Number.isInteger(p.value));
      return {submitted,answers,parts:parts.length,rated,
        score:rated?points.reduce((s,p)=>s+p.value,0):0,max:rated?points.reduce((s,p)=>s+p.max,0):0};
    });
    const checks=Object.entries(SommerRegister).filter(([id,c])=>allowed({m:c.m,chapter:id})&&f['sc/'+id])
      .map(([id,c])=>({...c,id,state:f['sc/'+id]}));
    return {rows,groups,proofs,originals,cases,complexes,proteins,checks};
  }
  function line(label,value){
    const p=node('div','','line');
    p.append(node('span',label),node('strong',value));
    return p;
  }
  function figures(section,title,rows){
    if(!rows.length)return;
    const n=count(rows,t=>t.done), auto=rows.filter(t=>t.auto);
    const block=node('div','','numbers');
    block.append(line(title+' · markiert',fraction(n,rows.length)));
    const meter=node('progress');
    meter.setAttribute('aria-label',title+' als bearbeitet markiert');
    meter.max=rows.length;meter.value=n;block.append(meter);
    if(auto.length)block.append(line('Automatisch richtig',fraction(count(auto,t=>t.correct),auto.length)),
      line('Prüfung offen',count(auto,t=>t.pending)));
    const free=rows.filter(t=>t.m==='01'&&!t.auto);
    if(free.length){
      const selected=count(free,t=>t.self);
      block.append(line('Selbst eingeschätzt',fraction(selected,free.length)));
      if(selected)block.append(node('p',['sicher','teilweise','offen'].map(x=>count(free,t=>t.self===x)+' '+x).join(' · '),'muted'));
    }
    section.append(block);
  }
  function training(card,m,tasks,data){
    if(m==='00'||(m==='03'&&!tasks.length))return;
    const box=node('details');
    box.id='ml-training-'+m;
    const cases=m==='01'?data.cases:m==='03'?data.proteins:data.complexes;
    const status=      fraction(count(cases,t=>t.submitted),cases.length)+' abgegeben';
    box.append(node('summary','Abiturtraining · '+status));
    card.append(box);
    const list=cases;
    const sum=k=>list.reduce((n,e)=>n+e[k],0);
    box.append(line('Fälle mit Entwurf, noch offen',count(list,t=>t.answers&&!t.submitted)),
      line('Abgegebene Fälle',fraction(count(list,t=>t.submitted),list.length)),
      line('Teile mit Antwort',fraction(sum('answers'),sum('parts'))));
    {
      const rated=count(list,t=>t.rated);
      if(rated)box.append(line('Selbstbewertung · '+rated+(rated===1?' Fall':' Fälle'),sum('score')+' / '+sum('max')+' BE'));
      if(list.some(t=>t.submitted&&!t.rated))box.append(node('p','Punkte zählen erst bei einer Abgabe mit Antwort und vollständig ausgefülltem Bewertungsraster.','muted'));
    }
    if(m==='03'){
      box.append(node('p','Weitere Aufgaben und Kurzaufgaben · bisherige Markierungen','muted'));
      for(const [type,title] of [['K','Komplexteile'],['T','Thementeile']]){
        const sub=tasks.filter(t=>t.key.startsWith('03/A14-'+type));
        figures(box,title,sub);
        box.append(line('Mit Eingabe oder Markierung',fraction(count(sub,t=>t.started),sub.length)));
      }
    }
    if(m==='02')figures(box,'Kapitelübungen',tasks);
  }
  function stats(data,basic,amino){
    const {rows,groups,proofs,originals,cases,complexes,proteins}=data;
    const empty=!data.checks.length&&!rows.some(t=>t.started)&&!originals&&![...cases,...complexes,...proteins].some(t=>t.answers||t.submitted);
    if(empty)body.append(node('p','Hier ist noch keine Bearbeitung gespeichert. Öffne ein Modul oder lade deine Sicherung.','hint'));
    const partial=basic.regel.einzeln||amino.einzeln;
    body.append(node('p','Mit dem Häkchen markierst du eine Aufgabe als bearbeitet. „Automatisch richtig“ bezieht sich auf alle prüfbaren Aufgaben. „Prüfung offen“ zählt markierte Aufgaben oder Eingaben im Prüffeld, die du noch prüfen oder verbessern musst.','intro'));
    if(partial)body.append(node('p','Bei Teilfreigabe zählen nur zugängliche Aufgaben und vollständig freigegebene Gruppen.','hint'));
    const grid=node('div','','grid');
    for(const m of ['00','01','02','03']){
      if(m==='00'&&!basic.regel.aktiv||m==='03'&&!amino.aktiv)continue;
      const tile=document.querySelector(({'00':'a#modul00','01':'a.tile[href^="ChemieLK_"]','02':'a.tile[href="SaeureBase/index.html"]','03':'a#modul03'})[m]);
      if(!tile)throw Error('Modulzugang fehlt');
      const list=rows.filter(t=>t.m===m), own=groups.filter(g=>g.m===m);
      const card=node('section','','card');card.dataset.module=m;
      const title=node('h3'), link=node('a');
      link.href=tile.getAttribute('href');
      link.append(node('span',m,'id'),node('span',tile.querySelector('h3').textContent),node('span','→'));
      title.append(link);card.append(title);
      figures(card,'Kernaufgaben',list.filter(t=>t.core));
      if(m==='00'&&proofs!==null)card.append(line('B04-20 · richtige Teilbilanzen',fraction(proofs,3)));
      if(own.length){
        const details=node('details');
        details.id='ml-groups-'+m;
        details.append(node('summary','Selbstkontrolle · '+fraction(count(own,g=>g.confirmed),own.length)+' Gruppen bestätigt'));
        for(const g of own)details.append(line(g.title,g.confirmed?'Bestätigt':g.ready===g.total?'Bestätigung offen':fraction(g.ready,g.total)+' erledigt'));
        details.append(node('p','Vergleiche deine Lösungen und bestätige die Gruppe in der Modulübersicht.','muted'));
        card.append(details);
      }
      figures(card,'Weitere Aufgaben',list.filter(t=>!t.core&&!t.training));
      const checks=data.checks.filter(c=>c.m===m);
      if(checks.length){
        const details=node('details');details.id='ml-check-'+m;
        details.append(node('summary','Schnellchecks · '+checks.length+' begonnen'),
          node('p','Freiwillig. Deine Kapitelabschlüsse bleiben davon unabhängig.','muted'));
        for(const c of checks){
          const a=node('a',c.id+' · '+c.title);a.href=c.href;
          details.append(a,node('p',SommerRunde.beschreibung(c.state),'muted'));
        }
        card.append(details);
      }
      training(card,m,list.filter(t=>t.training),data);
      if(!list.length)card.append(node('p','Zurzeit sind keine Aufgaben freigegeben.'));
      grid.append(card);
    }
    body.append(grid,node('p','Notizen zu Originalaufgaben · '+originals+' belegt. Gemeinsame Notizen zählen einmal. Frühere Aufgaben und das technische Beispiel zählen nicht mit.','muted'));
    body.append(node('p','Nur dauerhaft gespeicherte Angaben dieses Browsers. Bei direkter Dateiöffnung kann dein Browser die Seiten getrennt speichern.','muted'));
  }
  // Eine Erwerbung pro ID. Begleitmotive gehören zu ihrer Welt.
  const bonus=new Set(['W01','W09']);
  function collectionProgress(earned,basic,amino){
    const ids=LKVertrag.earnedIDs.filter(id=>!bonus.has(id));
    const have=id=>earned.includes(id);
    const total=ids.length, got=count(ids,have);
    const box=node('div','','collection');
    const head=node('div','','row');
    head.append(node('h3',fraction(got,total)+' freigeschaltet'),node('strong',Math.round(100*got/total)+' %'));
    const bar=node('progress');
    bar.max=total;bar.value=got;
    bar.setAttribute('aria-label','Sammlung · durch Lernen freigeschaltet');
    const split=node('div','','breakdown');
    for(const [key,label] of [['W','Welten'],['ST','Sticker']]){
      const group=ids.filter(id=>id.startsWith(key));
      split.append(line(label,fraction(count(group,have),group.length)));
    }
    box.append(head,bar,split);
    // Gleiche Gruppen und Modulabschlüsse wie in lernabschluss.js.
    const open=new Set(LKVertrag.overview.tasks.filter(t=>t.m==='00'?basic.offen(t.chapter):t.m==='03'?amino.erlaubt(t.chapter):true).map(t=>t.key));
    const groups=LKVertrag.groupTasks.map(keys=>keys.every(k=>open.has(k)));
    const extras={W16:true,ST18:groups[4],W05:groups[5],ST16:groups[5],W10:groups[8],ST17:groups[8],W04:groups[9],W12:groups[13],W03:groups.slice(0,5).every(Boolean),W02:groups.slice(7,11).every(Boolean)};
    const later=count(ids,id=>!have(id)&&!(extras[id]??groups[Number(id.slice(2))-1]));
    if(later)box.append(node('p',later===1?'Eine Belohnung ist erst später erreichbar.':later+' Belohnungen sind erst später erreichbar.','muted'));
    body.append(box);
  }
  function collection(doc,basic,amino){
    const f=doc.fields, earned=f[LKVertrag.reward]||[], fresh=f[LKVertrag.fresh]||[];
    const items=window.lkSammlung().filter(item=>earned.includes(parent(item.id)));
    collectionProgress(earned,basic,amino);
    const hold=new Set(doc.held||[]);
    if(LKVertrag.volleSammlung(earned)&&!hold.size)earned.forEach(id=>hold.add(id));
    const action=node('button','Farbauswahl öffnen →');
    action.type='button';action.id='ml-colors';
    action.onclick=()=>child(document.querySelector('.palette-toggle'),action);
    const top=node('div','','choice');
    top.append(node('p',items.length?'Wähle deine Motive in der Farbauswahl. Dort kannst du Extras auch ausschalten.':'Hier erscheinen deine freigeschalteten Motive.'),action);
    body.append(top);
    if(hold.size)body.append(node('p','„Nur hier“ bedeutet, dass die Herkunft beim Übertragen unklar ist. Diese Motive bleiben vor Ort verfügbar. Die Übernahme auf ein anderes Gerät ist zurückgestellt.','hint'));
    for(const [kind,title] of [['world','Welten'],['sticker','Sticker und Maskottchen']]){
      const list=items.filter(t=>t.kind===kind);
      if(!list.length)continue;
      const grid=node('div','',kind);
      body.append(node('h3',title),grid);
      for(const item of list){
        const card=node('div','','item');
        const image=node('img');image.alt='';image.src=item.src;
        const info=node('div');info.append(node('strong',item.name));
        const tags=[item.selected?'✓ Ausgewählt':'Verfügbar'];
        if(bonus.has(item.id)||parent(item.id)!==item.id)tags.push('Bonus');
        if(fresh.includes(item.id))tags.push('NEU');
        if(hold.has(parent(item.id)))tags.push('Nur hier');
        info.append(node('span',tags.join(' · ')));
        card.classList.toggle('ml-selected',item.selected);
        card.append(image,info);grid.append(card);
      }
    }
  }
  function bereichsstand(fach){
    const model=LKAuftragModell;
    const {liste,gruppen}=SommerChemAuftraege.auswahl(api.katalog,api.bereich);
    const {aktuell,archiv}=model.auswahl(liste,false);
    const fields=api.view().fields;
    const grid=node('div','','grid');
    let begonnen=false;
    for (const m of fach.module) for (const k of m.kapitel) {
      if (!k.href) continue;
      const card=node('section','','card');
      card.classList.add('ml-auftrag');
      const h=node('h3'),link=node('a');
      link.href=k.href;
      link.append(node('span',k.titel),node('span','→'));
      h.append(link);
      card.append(h,node('p',m.titel,'muted'));
      const texte=k.keys.filter(key=>SommerChemBereiche.register[api.bereich].felder[key]==='text');
      const marken=k.keys.filter(key=>key.endsWith('/done'));
      if (texte.length) card.append(line('Textfelder mit Eintrag',fraction(count(texte,key=>hasText(fields[key])),texte.length)));
      if (marken.length) card.append(line('Als bearbeitet markiert',fraction(count(marken,key=>fields[key]===true),marken.length)));
      if (k.keys.some(key=>hasText(fields[key]) || fields[key]===true)) begonnen=true;
      grid.append(card);
    }
    for(const a of [...aktuell,...archiv]){
      const keys=a.aufgaben.map(t=>model.key(a,t));
      const antworten=count(keys,k=>hasText(fields[k+'answer']));
      const haken=count(keys,k=>fields[k+'done']===true);
      if(antworten||haken)begonnen=true;
      const card=node('section','','card');
      card.classList.add('ml-auftrag');
      const h=node('h3'),link=node('a');
      link.href='#lernauftrag-'+a.id;
      link.append(node('span',a.titel),node('span','→'));
      link.onclick=()=>dialog.close();
      h.append(link);
      card.append(h,node('p',archiv.includes(a)?'Archiv':model.frist(a.bis,model.heute()),'muted'),
        line('Mit Antwort',fraction(antworten,keys.length)),line('Als bearbeitet markiert',fraction(haken,keys.length)));
      grid.append(card);
    }
    const focus=document.activeElement?.getAttribute('href');
    body.replaceChildren();
    const hatKapitel=fach.module.some(m=>m.kapitel.length);
    if(hatKapitel) body.append(node('p','Hier siehst du nur freigegebene Kapitel. Gespeicherte Einträge gesperrter Kapitel bleiben in der Gesamtsicherung enthalten.','hint'));
    if(!begonnen&&!hatKapitel)body.append(node('p',grid.childElementCount ?
      'Hier ist noch nichts bearbeitet. Öffne einen Lernauftrag, um zu beginnen.' :
      'Hier gibt es noch keinen Lernstand. Sobald Lernaufträge verfügbar sind, siehst du hier deine Bearbeitung.','hint'));
    if(grid.childElementCount)body.append(grid);
    if(gruppen)body.append(node('p','Du siehst die Aufträge für diesen Link. Für weitere Aufträge öffne den passenden Gruppenlink.','muted'));
    if (liste.length) body.append(node('p','Gezählt werden gespeicherte Teilaufgaben einschließlich freiwilliger Aufgaben.','muted'));
    if(focus) Array.from(grid.querySelectorAll('a')).find(a=>a.getAttribute('href')===focus)?.focus({preventScroll:true});
  }
  let page='stats',generation=0;
  async function render(reset=false){
    const id=++generation;
    by('stats').setAttribute('aria-pressed',String(page==='stats'));
    by('items').setAttribute('aria-pressed',String(page==='items'));
    if(reset){body.replaceChildren(node('p','Lernstand wird gelesen …'));dialog.scrollTop=0}
    try{
      if(!lk){
        const fach=await kurszugang.fach;
        if(dialog.open&&id===generation)return bereichsstand(fach);
        return;
      }
      const [basic,amino]=await Promise.all([grundlagen.routen(),kurszugang.modul03]);
      if(!dialog.open||id!==generation)return;
      const doc=LKTransfer.view();
      const expanded=[...body.querySelectorAll('details[open]')].map(e=>e.id);
      const focus=document.activeElement, key=focus.closest('.ml-card')?.dataset.module, parentId=focus.closest('details')?.id;
      const scroll=dialog.scrollTop;
      body.replaceChildren();
      if(page==='items')collection(doc,basic,amino);
      else stats(summarize(doc,basic,amino),basic,amino);
      for(const card of body.querySelectorAll('section')){
        for(const details of card.querySelectorAll('details'))details.open=expanded.includes(details.id)||(reset&&details.id==='ml-groups-00'&&innerWidth>730);
        if(key===card.dataset.module)(parentId?document.getElementById(parentId):card)?.querySelector(focus.localName)?.focus({preventScroll:true});
      }
      if(focus.id==='ml-colors')by('colors')?.focus({preventScroll:true});
      dialog.scrollTop=reset?0:scroll;
    }catch(error){
      if(id!==generation)return;
      const msg=node('p','Der Lernstand lässt sich gerade nicht zuverlässig anzeigen. Schließe andere Tabs und lade neu. Behalte deine Browserdaten und Sicherungen.','hint');
      if(String(error.message).includes('Modul-01-Pfade'))msg.textContent='Zu Modul 01 gibt es unterschiedliche Speicherstände. Sichere die Varianten einzeln unter „Sichern und laden“.';
      else if(api.blocked)msg.textContent=api.notice;
      else if(!lk)msg.textContent='Ein gespeicherter Eintrag ist unbekannt oder nicht lesbar. Prüfe den Fach- und Auftragskatalog und behalte deine Browserdaten und Sicherungen.';
      msg.setAttribute('role','alert');body.replaceChildren(msg);
    }
  }
  function child(trigger,origin){
    if(!trigger||trigger.disabled)return;
    const next=document.getElementById(trigger.getAttribute('aria-controls'));
    next.addEventListener('close',()=>{
      if(dialog.open){origin.focus({preventScroll:true});render()}
    },{once:true});
    trigger.click();
  }
  const compact=document.getElementById('kurzstand');
  const meter=compact?.querySelector('progress'), ratio=document.getElementById('anteil');
  const label=document.getElementById('kernzahl');
  async function overview(){
    try {
      const [basic,amino]=await Promise.all([grundlagen.routen(),kurszugang.modul03]);
      const rows=summarize(LKTransfer.view(),basic,amino).rows.filter(t=>t.core);
      const n=count(rows,t=>t.done);
      meter.hidden=!rows.length;
      meter.max=rows.length||1;
      meter.value=n;
      ratio.textContent=rows.length?Math.round(100*n/rows.length)+' %':'';
      label.textContent=rows.length?fraction(n,rows.length)+' Kernaufgaben als bearbeitet markiert':'Keine Kernaufgaben freigegeben';
    } catch {
      meter.hidden=true;
      ratio.textContent='';
      label.textContent='Lernstand derzeit nicht lesbar · Details öffnen';
    }
  }
  let opener;
  by('open').disabled=false;
  by('open').onclick=event=>{
    opener=event.currentTarget;
    dialog.showModal();by('title').focus({preventScroll:true});page='stats';render(true);
  };
  if(compact){
    compact.onclick=by('open').onclick;
    compact.disabled=false;
  }
  by('close').onclick=()=>dialog.close();
  dialog.addEventListener('close',()=>{
    generation++;body.replaceChildren();
    (opener?.getClientRects().length?opener:document.getElementById('menue')).focus({preventScroll:true});
  });
  for(const name of ['stats','items'])by(name).onclick=()=>{page=name;render(true)};
  by('save').onclick=()=>child(document.getElementById('ls-open'),by('save'));
  let timer;
  function schedule(){
    clearTimeout(timer);
    timer=setTimeout(()=>{if(lk)overview();if(dialog.open)render()},50);
  }
  schedule();
  for(const event of ['storage','pageshow','focus'])window.addEventListener(event,schedule);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)schedule()});
})();
