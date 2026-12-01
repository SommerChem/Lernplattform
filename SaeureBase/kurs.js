(() => {
  'use strict';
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
    try{localStorage.setItem(prefix+key,JSON.stringify(value))}
    catch{available=false;status()}
  }
  function status(){
    document.querySelectorAll('[data-status]').forEach(el=>{el.textContent=available?'Antworten und Markierungen werden in diesem Browser gespeichert.':'Der Browserspeicher ist gesperrt oder voll. Änderungen bleiben nur bis zum Verlassen dieser Seite verfügbar.'});
  }
  const tasks=[...document.querySelectorAll('[data-task]')];
  function touch(task,key,value){set(task.dataset.task+':'+key,value)}
  function restore(task){
    const id=task.dataset.task,note=task.querySelector('[data-note]'),done=task.querySelector('[data-done]');
    note.value=get(id+':note')||'';done.checked=get(id+':done')===true;
    note.addEventListener('input',()=>touch(task,'note',note.value));
    done.addEventListener('change',()=>touch(task,'done',done.checked));
    const fields=[...task.querySelectorAll('[data-value],[data-correct]')];
    const feedback=task.querySelector('.feedback');
    function grade(){
      let blank=false;
      const results=fields.map(el=>{
        if(el.value.trim()===''){blank=true;return false}
        if(el.hasAttribute('data-correct'))return el.value===el.dataset.correct;
        const raw=el.value.trim().replace(/−/g,'-').replace(',','.');
        if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(raw)){blank=true;return false}
        return Math.abs(Number(raw)-Number(el.dataset.value))<=Number(el.dataset.tol)+1e-12;
      });
      const right=results.every(Boolean);
      feedback.textContent=blank?'Fülle alle Ergebnisfelder aus. Verwende bei Rechnungen eine Zahl.':right?'Das Ergebnis stimmt. Halte deinen Rechenweg oder deine Begründung fest.':results.length>1?'Prüfe Ergebnisfeld '+results.map((ok,i)=>ok?null:i+1).filter(Boolean).join(' und ')+'. Die Hinweise helfen beim nächsten Schritt.':'Prüfe deinen Ansatz mithilfe der Hinweise.';
      feedback.classList.toggle('wrong',!right);
    }
    fields.forEach((el,i)=>{
      el.value=get(id+':field'+i)??'';
      el.addEventListener(el.tagName==='SELECT'?'change':'input',()=>{touch(task,'field'+i,el.value);touch(task,'checked',false);feedback.textContent=''});
    });
    if(fields.length){task.querySelector('[data-check]').addEventListener('click',()=>{touch(task,'checked',true);grade()});if(get(id+':checked'))grade()}
  }
  tasks.forEach(restore);
  document.querySelectorAll('[data-exam]').forEach(el=>{el.value=get(el.dataset.exam)||'';el.addEventListener('input',()=>set(el.dataset.exam,el.value))});
  const nav=document.querySelector('.tabs'),panes=[...document.querySelectorAll('[data-pane]')];
  const file=location.pathname.split('/').pop()||'index.html';
  const chapters={"protonen": "Säuren und Basen nach Brønsted", "paare": "Korrespondierende Paare und Ampholyte", "nachweise": "Ammonium und Carbonat nachweisen", "wasser": "Autoprotolyse und Ionenprodukt", "skala": "pH und pOH lesen und umrechnen", "staerke": "Säure- und Basenstärke vergleichen", "konstanten": "Vom MWG zu Kₛ und Kᵦ", "ph": "pH starker Säuren und Hydroxidlösungen", "schwach": "pH schwacher Säuren und Basen", "salzloesungen": "Warum Salzlösungen sauer oder alkalisch sind", "mehrprotonig": "Mehrprotonige Säuren", "puffer": "Pufferwirkung und Pufferkapazität", "pufferrechnung": "Puffer berechnen und auslegen", "indikatoren": "Säure-Base-Indikatoren", "chromatografie": "Indikatorgemische chromatografieren", "neutralisation": "Neutralisation und Stoffmengenbilanz", "massanalyse": "Eine Säure-Base-Titration planen", "titration": "Titrationskurven und Halbäquivalenz", "leitfaehigkeit": "Leitfähigkeitstitration"};
  const chapterKey=file.replace('.html','');
  function selectPane(scroll=false){
    if(!nav||!panes.length)return;
    const fragment=location.hash.slice(1);
    if(fragment==='inhalt' && panes.some(p=>p.hidden)){document.getElementById('inhalt')?.focus();return}
    const anchored=document.getElementById(fragment)?.closest('[data-pane]');
    const pane=anchored||panes.find(p=>fragment===p.dataset.pane||fragment.startsWith(p.dataset.pane+'-'))||panes[0];
    for(const p of panes)p.hidden=p!==pane;
    nav.querySelectorAll('a').forEach(a=>{if(a.hash==='#'+pane.dataset.pane)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
    if(Object.hasOwn(chapters,chapterKey))set('last',file+'#'+pane.dataset.pane);
    const target=document.getElementById(fragment);
    if(target && target!==pane)target.scrollIntoView();else if(scroll || fragment)nav.scrollIntoView({block:'start'});
  }
  selectPane();window.addEventListener('hashchange',()=>selectPane(true));
  document.querySelector('[data-jump]')?.addEventListener('change',e=>{if(e.target.value)location.href=e.target.value});
  function summary(){
    const el=document.querySelector('[data-summary]');if(!el)return;
    const ids=["p1", "p2", "p3", "p4", "s1", "s2", "s3", "s4", "h1", "h2", "h3", "h4", "h5", "b1", "b2", "b3", "b4", "t1", "t2", "t3", "t4", "t5", "sb2-protonen-1", "sb2-protonen-2", "sb2-protonen-3", "sb2-protonen-4", "sb2-protonen-5", "sb2-paare-1", "sb2-paare-2", "sb2-paare-3", "sb2-paare-4", "sb2-paare-5", "sb2-nachweise-1", "sb2-nachweise-2", "sb2-nachweise-3", "sb2-nachweise-4", "sb2-nachweise-5", "sb2-wasser-1", "sb2-wasser-2", "sb2-wasser-3", "sb2-wasser-4", "sb2-wasser-5", "sb2-skala-1", "sb2-skala-2", "sb2-skala-3", "sb2-skala-4", "sb2-skala-5", "sb2-staerke-1", "sb2-staerke-2", "sb2-staerke-3", "sb2-staerke-4", "sb2-staerke-5", "sb2-konstanten-1", "sb2-konstanten-2", "sb2-konstanten-3", "sb2-konstanten-4", "sb2-konstanten-5", "sb2-ph-1", "sb2-ph-2", "sb2-ph-3", "sb2-ph-4", "sb2-ph-5", "sb2-schwach-1", "sb2-schwach-2", "sb2-schwach-3", "sb2-schwach-4", "sb2-schwach-5", "sb2-salzloesungen-1", "sb2-salzloesungen-2", "sb2-salzloesungen-3", "sb2-salzloesungen-4", "sb2-salzloesungen-5", "sb2-mehrprotonig-1", "sb2-mehrprotonig-2", "sb2-mehrprotonig-3", "sb2-mehrprotonig-4", "sb2-mehrprotonig-5", "sb2-puffer-1", "sb2-puffer-2", "sb2-puffer-3", "sb2-puffer-4", "sb2-puffer-5", "sb2-pufferrechnung-1", "sb2-pufferrechnung-2", "sb2-pufferrechnung-3", "sb2-pufferrechnung-4", "sb2-pufferrechnung-5", "sb2-indikatoren-1", "sb2-indikatoren-2", "sb2-indikatoren-3", "sb2-indikatoren-4", "sb2-indikatoren-5", "sb2-chromatografie-1", "sb2-chromatografie-2", "sb2-chromatografie-3", "sb2-chromatografie-4", "sb2-chromatografie-5", "sb2-neutralisation-1", "sb2-neutralisation-2", "sb2-neutralisation-3", "sb2-neutralisation-4", "sb2-neutralisation-5", "sb2-massanalyse-1", "sb2-massanalyse-2", "sb2-massanalyse-3", "sb2-massanalyse-4", "sb2-massanalyse-5", "sb2-titration-1", "sb2-titration-2", "sb2-titration-3", "sb2-titration-4", "sb2-titration-5", "sb2-leitfaehigkeit-1", "sb2-leitfaehigkeit-2", "sb2-leitfaehigkeit-3", "sb2-leitfaehigkeit-4", "sb2-leitfaehigkeit-5"];
    const done=ids.filter(id=>get(id+':done')===true).length;
    const started=ids.filter(id=>get(id+':note')||get(id+':field0')||get(id+':done')).length;
    const exams=['Aa','Ab','Ac','Ad','Ba','Bb','Bc','Bd'].filter(id=>(get('antwort-'+id)||'').trim()).length;
    el.textContent=done+' von '+ids.length+' Aufgaben als bearbeitet markiert · '+started+' begonnen · '+exams+' von 8 Teilaufgaben im Abiturtraining mit Entwurf.';
    const target=document.querySelector('[data-continue]'),last=get('last')||'';
    const [pg,tab]=last.split('#'),k=pg.replace('.html','');
    target.replaceChildren();
    if(Object.hasOwn(chapters,k)&&["wiederholen", "ueben", "vertiefen", "abiturtraining", "originale", "lernzettel"].includes(tab)){
      const a=document.createElement('a');a.href=last;a.textContent='Fortsetzen · '+chapters[k]+' →';a.className='btn';target.append(a);
    }
  }
  summary();status();window.addEventListener('pageshow',summary);
})();
