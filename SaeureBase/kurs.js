(() => {
  'use strict';

  // Im Druck würde das Textfeld nur den sichtbaren Ausschnitt wiedergeben.
  function drucktexteEntfernen() {
    document.querySelectorAll('[data-drucktext]').forEach(el => el.remove());
  }
  window.addEventListener('beforeprint', () => {
    drucktexteEntfernen();
    for (const feld of document.querySelectorAll('textarea[data-note], textarea[data-exam], #sb-root textarea[data-part]')) {
      if (!feld.value.trim() || feld.closest('[hidden], details:not([open])')) continue;
      const absatz = document.createElement('div');
      absatz.setAttribute('data-drucktext', '');
      absatz.textContent = feld.value;
      feld.after(absatz);
    }
  });
  window.addEventListener('afterprint', drucktexteEntfernen);

  const here=new URL('.',location.href), prefix='chemie-lk-2028:'+here.pathname+'saeure-base:v1:';
  const memory=new Map();
  let available=true;
  function get(key) {
    if(memory.has(key))return memory.get(key);
    try{const raw=localStorage.getItem(prefix+key);if(raw!==null)return JSON.parse(raw)}
    catch{available=false}
    return memory.get(key);
  }
  function set(key,value) {
    memory.set(key,value);
    try{window.lkSchreibspeicher().setItem(prefix+key,JSON.stringify(value))}
    catch{available=false;status()}
  }
  function tasksWithAnswers(){
    const keys=new Set(memory.keys());
    try{
      for(let i=0;i<localStorage.length;i++){
        const key=localStorage.key(i);
        if(key?.startsWith(prefix))keys.add(key.slice(prefix.length));
      }
    }catch{available=false}
    const answered=new Set();
    for(const key of keys){
      const [id,field]=key.split(':');
      if(field?.startsWith('field') && String(get(key)??'').trim())answered.add(id);
    }
    return answered;
  }
  function status(){
    document.querySelectorAll('[data-status]').forEach(el=>{el.textContent=available?'Antworten und Markierungen werden in diesem Browser gespeichert.':'Der Browserspeicher ist gesperrt oder voll. Änderungen bleiben nur bis zum Verlassen dieser Seite verfügbar.'});
  }
  const tasks=[...document.querySelectorAll('[data-task]')];
  function evaluateFields(fields){
      let blank=false;
      const results=fields.map(el=>{
        if(el.value.trim()===''){blank=true;return false}
        if(Object.hasOwn(el.dataset,'correct'))return el.value===el.dataset.correct;
        // Leerraum um das Multiplikationszeichen ist erlaubt, innerhalb der Ziffernfolge nicht.
        if (/\d\s+\d/.test(el.value)) {blank=true;return false}
        const raw=el.value.trim().replace(/−/g,'-').replace(',','.').replace(/\s+/g,'')
          .replace(/[·×*]10([⁺⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)$/u,(_,exponent)=>
            'e'+Array.from(exponent,ch=>'+-0123456789'['⁺⁻⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(ch)]).join(''))
          .replace(/[·×*]10(?:\^([+-]?\d+)|([+-]\d+))$/,'e$1$2');
        if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(raw)){blank=true;return false}
        const expected=Number(el.dataset.value), actual=Number(raw), tolerance=Number(el.dataset.tol);
        const roundoff=Number.EPSILON*Math.max(Math.abs(expected),tolerance);
        return Math.abs(actual-expected)<=tolerance+roundoff;
      });
      const right=results.every(Boolean);
      return {blank,results,right};
  }
  const lk=window.lernabschluss;
  if(lk && document.querySelector('[data-summary]')) {
    lk.show(document.querySelector('[data-summary]'),2,()=>Object.entries(lk.acid).flatMap(([chapter,tasks])=>
      Object.entries(tasks).map(([id,defs])=>{
        const read=k=>lk.get(prefix+id+':'+k);
        const fields=defs.map((dataset,i)=>({dataset,value:read('field'+(dataset.fieldKey??i))}));
        return {chapter,id,href:lk.acidPages[chapter]+"#"+(lk.anchors[id]||"")+id,free:true,done:read('done')===true,right:!fields.length ||
          (read('checked')===true && fields.every(f=>typeof f.value==='string') && evaluateFields(fields).right)};
      })));
  }
  function touch(task,key,value){
    if(key!=='checked') lk?.edit(2,task.dataset.task);
    set(task.dataset.task+':'+key,value)}
  function restore(task){
    const id=task.dataset.task,note=task.querySelector('[data-note]'),done=task.querySelector('[data-done]');
    note.value=get(id+':note')||'';done.checked=get(id+':done')===true;
    note.addEventListener('input',()=>touch(task,'note',note.value));
    done.addEventListener('change',()=>touch(task,'done',done.checked));
    const fields=[...task.querySelectorAll('[data-value],[data-correct]')];
    const feedback=task.querySelector('.feedback');
    function grade(){
      const {blank,results,right}=evaluateFields(fields);
      feedback.textContent=blank?'Vervollständige die Auswahl oder trage in jedes Zahlenfeld eine Zahl ein.':right?'Das Ergebnis stimmt. Halte deinen Rechenweg oder deine Begründung fest.':results.length>1?'Prüfe Ergebnisfeld '+results.map((ok,i)=>ok?null:i+1).filter(Boolean).join(' und ')+'. Die Hinweise helfen beim nächsten Schritt.':'Prüfe deinen Ansatz mithilfe der Hinweise.';
      feedback.classList.toggle('wrong',!right);
    }
    fields.forEach((el,i)=>{
      const fieldKey=el.dataset.fieldKey ?? i;
      el.value=get(id+':field'+fieldKey)??'';
      el.addEventListener(el.tagName==='SELECT'?'change':'input',()=>{touch(task,'checked',false);touch(task,'field'+fieldKey,el.value);feedback.textContent=''});
    });
    if(fields.length){task.querySelector('[data-check]').addEventListener('click',()=>{touch(task,'checked',true);grade()});if(get(id+':checked'))grade()}
  }
  tasks.forEach(restore);
  // Frühere Antworten bleiben lesbar, ohne die neue Aufgabe zu bearbeiten.
  for(const task of tasks.filter(t=>t.dataset.frueher)){
    const old=task.dataset.frueher;
    const note=get(old+':note'), ph=old==='b2' && get(old+':field0');
    if(!note && !ph && get(old+':done')!==true)continue;
    const archive=document.createElement('details');
    archive.className='print-hide';
    const title=document.createElement('summary');
    title.textContent='Frühere Fassung · eigener Stand';
    archive.append(title);
    const text=document.createElement('p');
    text.style.whiteSpace='pre-wrap';
    text.style.overflowWrap='anywhere';
    text.textContent=[old==='b2'?'Frühere pH-Rechnung':'Frühere Planung ohne Skizze',
      get(old+':done')===true?'Damals als bearbeitet markiert.':'Damals offen.',
      ph?'Deine damalige pH-Eingabe: '+ph:'',note||'',
      'Diese Angaben zählen nur für die frühere Fassung.'].filter(Boolean).join('\n');
    archive.append(text);
    task.append(archive);
  }
  document.querySelectorAll('[data-marker]').forEach(group=>{
    const select=group.querySelector('select');
    const label=select.closest('label');
    const marker=document.createElement('div');
    marker.className='marker-buttons';
    marker.setAttribute('role','group');
    marker.setAttribute('aria-label','Ampholyt markieren');
    const buttons=Array.from(select.options).filter(option=>option.value).map(option=>{
      const button=document.createElement('button');
      button.type='button';
      button.textContent=option.textContent;
      button.addEventListener('click',()=>{
        select.value=option.value;
        select.dispatchEvent(new Event('change'));
      });
      marker.append(button);
      return button;
    });
    function update(){
      buttons.forEach(button=>button.setAttribute('aria-pressed',String(button.textContent===select.value)));
    }
    label.hidden=true;
    group.append(marker);
    select.addEventListener('change',update);
    update();
  });
  document.querySelectorAll('[data-exam]').forEach(el=>{el.value=get(el.dataset.exam)||'';el.addEventListener('input',()=>set(el.dataset.exam,el.value))});
  document.querySelectorAll('[data-exam-submit]').forEach(form=>{
    const pane=form.closest('[data-pane]');
    const fields=[...pane.querySelectorAll('[data-exam]')];
    const button=form.querySelector('button');
    const feedback=form.querySelector('[role="status"]');
    const key='exam-submitted:'+pane.dataset.pane;
    if(!pane.querySelector('[data-status]')){
      const statusText=document.createElement('p');
      statusText.className='status print-hide';
      statusText.setAttribute('data-status','');
      statusText.setAttribute('role','status');
      form.after(statusText);
    }
    let submitted=get(key)===true;
    function update(){
      fields.forEach(field=>{field.readOnly=submitted});
      button.textContent=submitted?'Weiterbearbeiten':'Komplex '+pane.dataset.pane+' lokal abgeben';
      feedback.textContent=submitted
        ?(available?'Lokal abgegeben. Öffne die Lösungswege einzeln zur Selbstkontrolle.'
          :'Zur Selbstkontrolle gesperrt. Speichern ist eingeschränkt. Sichere deine Antworten vor dem Verlassen der Seite.')
        :'Du kannst auch mit offenen Teilaufgaben abgeben und später weiterbearbeiten.';
    }
    button.addEventListener('click',()=>{
      if(!submitted && !fields.some(field=>field.value.trim())){
        feedback.textContent='Trage vor der Abgabe mindestens eine Antwort ein.';
        return;
      }
      submitted=!submitted;
      set(key,submitted);
      update();
    });
    update();
  });
  const nav=document.querySelector('.tabs'),panes=[...document.querySelectorAll('[data-pane]')];
  const file=location.pathname.split('/').pop()||'index.html';
  const chapters={"protonen": "Säuren und Basen nach Brønsted", "paare": "Korrespondierende Paare und Ampholyte", "wasser": "Autoprotolyse und Ionenprodukt", "skala": "pH und pOH lesen und umrechnen", "konstanten": "Vom MWG zu KS und KB", "staerke": "Säure- und Basenstärke vergleichen", "ph": "pH starker Säuren und Hydroxidlösungen", "schwach": "pH schwacher Säuren und Basen", "salzloesungen": "Warum Salzlösungen sauer oder alkalisch sind", "mehrprotonig": "Mehrprotonige Säuren", "puffer": "Pufferwirkung und Pufferkapazität", "pufferrechnung": "Puffer berechnen und auslegen", "indikatoren": "Säure-Base-Indikatoren", "chromatografie": "Indikatorgemische chromatografieren", "neutralisation": "Neutralisation und Stoffmengenbilanz", "massanalyse": "Eine Säure-Base-Titration planen", "titration": "Titrationskurven und Halbäquivalenz", "leitfaehigkeit": "Leitfähigkeitstitration", "training": "Abiturtraining", "originale": "Abituraufgaben"};
  const chapterKey=file.replace('.html','');
  if(chapterKey==='originale'){
    const openOriginalRoute=()=>{
      const route=document.getElementById(location.hash.slice(1));
      if(!route?.hasAttribute('data-original-route'))return;
      const details=route.closest('details')||route.querySelector('.original-reader');
      if(details)details.open=true;
      set('last',file+'#'+route.id);
      if(details)route.scrollIntoView();
    };
    openOriginalRoute();
    window.addEventListener('hashchange',openOriginalRoute);
    const rememberOriginal=event=>{
      const control=event.target.closest('article[data-original-route] summary, textarea[data-original]');
      const route=control?.closest('[data-original-route]');
      if(route)set('last',file+'#'+route.id);
    };
    document.addEventListener('click',rememberOriginal);
    document.addEventListener('input',rememberOriginal);
  }
  const previous=document.getElementById('sb-old');
  if(previous)window.sbStore={get,set};
  function selectPane(scroll=false){
    if(!nav||!panes.length)return;
    const fragment=location.hash.slice(1);
    if(Object.hasOwn(chapters,chapterKey) && chapterKey!=='training'){
      if(fragment==='abiturtraining'){location.replace('training.html#training-'+chapterKey);return}
      if(fragment==='originale'){location.replace('originale.html');return}
      if(fragment==='lernzettel'){location.replace(file+'#wiederholen');return}
    }
    if(fragment==='inhalt' && panes.some(p=>p.hidden)){document.getElementById('inhalt')?.focus();return}
    const anchored=document.getElementById(fragment)?.closest('[data-pane]');
    if(previous){
      const legacy=!!anchored||/^(?:[A-G](?:-|$)|aufgaben$|training-)/.test(fragment);
      previous.hidden=!legacy;
      document.getElementById('sb-root').hidden=legacy;
      if(!legacy)return;
    }
    const pane=anchored||panes.find(p=>fragment===p.dataset.pane||fragment.startsWith(p.dataset.pane+'-'))||panes[0];
    for(const p of panes)p.hidden=p!==pane;
    if(pane.id==='schnellcheck')SommerCheck.mount(pane.querySelector('[data-check-host]'),pane.dataset.kapitel,'#ueben','#wiederholen');
    const versuch=document.getElementById('versuch-link');
    if(versuch)versuch.search='?aus='+pane.dataset.pane;
    nav.querySelectorAll('a').forEach(a=>{if(a.hash==='#'+pane.dataset.pane)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
    if(Object.hasOwn(chapters,chapterKey))set('last',file+'#'+(anchored ? fragment : pane.dataset.pane));
    const target=document.getElementById(fragment);
    for(let parent=target?.parentElement;parent;parent=parent.parentElement){
      if(parent.tagName==='DETAILS')parent.open=true;
    }
    if(target?.closest('[data-rechenweg]') || target?.matches('[data-rechenweg]')){
      if(!target.hasAttribute('tabindex') && !target.matches('textarea,summary'))target.tabIndex=-1;
      target.focus({preventScroll:true});
    }
    if(target && target!==pane)target.scrollIntoView();else if(scroll || fragment)nav.scrollIntoView({block:'start'});
  }
  selectPane();window.addEventListener('hashchange',()=>selectPane(true));
  document.querySelectorAll('[data-jump]').forEach(menu=>menu.addEventListener('change',()=>{if(menu.value)location.href=menu.value}));
  // Nur bekannte lokale Aufgaben als Rückziel in die Paarübersicht übernehmen.
  const registerLinks={
    p1:{G12:'NH₄⁺',G03:'HCl'},
    'sb2-konstanten-3':{G08:'H₂PO₄⁻'},
    s2:{G12:'NH₄⁺'},
    'S06-R01':{G03:'HCl',G13:'HCOOH',G12:'NH₄⁺'},
    'S06-R02':{G13:'HCOOH',G08:'HPO₄²⁻',G12:'NH₄⁺',G14:'Acetat'}
  };
  function registerLink(container,text,pair='',task=''){
    const a=document.createElement('a');
    a.textContent=text;
    const update=()=>{
      const route=task || location.hash.slice(1) || panes.find(p=>!p.hidden)?.dataset.pane || '';
      const q=new URLSearchParams({von:chapterKey,ziel:route});
      if(pair)q.set('paar',pair);
      a.href='paare-uebersicht.html?'+q;
    };
    update();
    if(!task)window.addEventListener('hashchange',update);
    container.append(a);
  }
  const entrance=document.querySelector('.chapterhead h1,.cover h1');
  if(entrance && (chapterKey==='index'||Object.hasOwn(chapters,chapterKey))){
    const box=document.createElement('p');
    box.className='print-hide';
    registerLink(box,'Säure-Base-Übersicht →');
    entrance.after(box);
  }
  for(const [id,pairs] of Object.entries(registerLinks)){
    const heading=document.getElementById(id)?.querySelector('h2');
    if(!heading)continue;
    const bar=document.createElement('p');
    bar.className='print-hide';
    bar.append('Paare nachschlagen ');
    for(const [key,name] of Object.entries(pairs)){
      if(bar.children.length)bar.append(' · ');
      registerLink(bar,name,key,id);
    }
    heading.after(bar);
  }
  function summary(){
    const el=document.querySelector('[data-summary]');if(!el)return;
    const ids=["p1", "p2", "sb2-protonen-1", "sb2-protonen-2", "p3", "sb2-paare-1", "sb2-paare-2", "sb2-paare-3", "p4", "sb2-paare-4", "sb2-wasser-1", "sb2-wasser-2", "sb2-wasser-3", "sb2-wasser-4", "sb2-skala-1", "sb2-skala-2", "sb2-skala-3", "sb2-skala-4", "sb3-skala-transfer", "sb2-konstanten-1", "sb2-konstanten-2", "sb2-konstanten-3", "sb3-konstanten-transfer", "s1", "s2", "sb2-staerke-1", "sb2-staerke-2", "s3", "s4", "h1", "sb2-ph-1", "sb2-ph-2", "sb2-ph-3", "h4", "h5", "S07-R01", "sb2-schwach-1", "sb2-schwach-2", "sb2-schwach-3", "sb51-schwach-messwert", "sb51-schwach-verduennung", "S08-R01", "sb2-staerke-3", "sb2-salzloesungen-1", "sb2-salzloesungen-2", "sb2-salzloesungen-3", "sb2-salzloesungen-4", "sb3-salzloesungen-transfer", "sb2-mehrprotonig-1", "sb2-mehrprotonig-2", "sb2-mehrprotonig-3", "sb2-mehrprotonig-4", "sb3-mehrprotonig-transfer", "b1", "b2-bilanz", "sb2-puffer-1", "sb2-puffer-2", "sb2-puffer-3", "b3", "b4", "sb2-puffer-4", "sb2-pufferrechnung-1", "sb2-pufferrechnung-2", "sb2-pufferrechnung-3", "sb2-pufferrechnung-4", "sb3-pufferrechnung-transfer", "sb2-indikatoren-1", "sb2-indikatoren-2", "sb2-indikatoren-3", "sb2-indikatoren-4", "sb3-indikatoren-transfer", "sb2-chromatografie-1", "sb2-chromatografie-2", "sb2-chromatografie-3", "sb2-chromatografie-4", "sb3-chromatografie-transfer", "sb2-neutralisation-1", "sb2-neutralisation-2", "sb2-neutralisation-3", "sb2-neutralisation-4", "sb3-neutralisation-transfer", "sb2-massanalyse-1", "sb2-massanalyse-2", "sb2-massanalyse-3", "sb2-massanalyse-4", "sb3-massanalyse-transfer", "t1", "t2", "t3", "sb2-titration-1", "sb2-titration-2", "sb51-titration-ueberschuss", "t4", "t5", "sb2-titration-4", "sb2-leitfaehigkeit-1", "sb2-leitfaehigkeit-2", "sb2-leitfaehigkeit-3", "sb2-leitfaehigkeit-4", "sb3-leitfaehigkeit-transfer", "sb2-protonen-5", "sb2-paare-5", "sb2-wasser-5", "sb2-skala-5", "sb51-konstanten-bilanz", "sb2-staerke-5", "sb2-ph-5", "sb2-schwach-5", "sb2-salzloesungen-5", "sb2-mehrprotonig-5", "sb2-puffer-5", "sb2-pufferrechnung-5", "sb2-indikatoren-5", "sb2-chromatografie-5", "sb2-neutralisation-5", "sb2-massanalyse-skizze", "sb2-titration-5", "sb2-leitfaehigkeit-5", "sb4-protonen", "sb4-wasser", "sb4-konstanten", "sb4-staerke", "sb4-ph", "sb4-schwach", "sb4-salzloesungen", "sb4-mehrprotonig", "sb4-puffer", "sb4-pufferrechnung", "sb4-indikatoren", "sb4-chromatografie", "sb4-neutralisation", "sb4-massanalyse", "sb4-titration", "sb4-leitfaehigkeit", "S01-R01", "S01-R02", "S01-R03", "S01-R04", "S02-R01", "S02-R02", "S02-R03", "S03-R02", "S03-R01", "S04-R01", "S04-R02", "S05-R01", "S05-R02", "S06-R01", "S06-R02"];
    const done=ids.filter(id=>get(id+':done')===true).length;
    const answered=tasksWithAnswers();
    const started=ids.filter(id=>get(id+':note')||answered.has(id)||get(id+':done')).length;
    const examParts=["Ha","Hb","Hc","Hd","Ia","Ib","Ic","Id","Ja","Jb","Jc","Jd","Ka","Kb","Kc","Kd","La","Lb","Lc","Ld","Ma","Mb","Mc","Md","Na","Nb","Nc","Nd","Ne","Nf","Oa","Ob","Oc","Od","Oe","Of","Pa","Pb","Pc","Pd","Pe","Pf","Qa","Qb","Qc","Qd","Qe","Qf"];
    const exams=examParts.filter(id=>(get('antwort-'+id)||'').trim()).length;
    el.textContent=done+' von '+ids.length+' Aufgaben als bearbeitet markiert (131 Fachaufgaben und 18 Themenaufgaben) · '+started+' begonnen · '+exams+' von '+examParts.length+' Teilaufgaben im Abiturtraining mit Entwurf.';
    const target=document.querySelector('[data-continue]'),last=get('last')||'';
    const route=/^([a-z]+)\.html#([a-z][a-z0-9_-]*)$/i.exec(last);
    target.replaceChildren();
    if(route && Object.hasOwn(chapters,route[1])){
      const a=document.createElement('a');a.href=last;a.textContent='Fortsetzen · '+chapters[route[1]]+' →';a.className='btn';target.append(a);
    }
  }
  summary();status();window.addEventListener('pageshow',summary);
})();
