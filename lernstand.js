(async () => {
  'use strict';
  const api=await window.SommerChemStand;
  if (!api) return;
  const lk=api.bereich==='lk', name=SommerChemBereiche.register[api.bereich].titel;
  const el=id=>document.getElementById('ls-'+id);
  const dlg=el('dialog'), status=el('status');
  el('title').textContent='Sichern und laden · '+name;
  if(!lk){
    el('full').nextElementSibling.textContent='Gesamter Lernstand · Alle gespeicherten Antworten und Markierungen dieses Bereichs, auch aus anderen Gruppenlinks und dem Archiv.';
    el('small').nextElementSibling.textContent='Nur Bearbeitungsmarken · Ohne Antworten.';
    el('load').querySelector('p').textContent='Wähle deine Sicherung für '+name+'. Schließe vorher alle anderen Tabs der Lernplattform.';
  }
  let opener=el('open');
  function entwurf(){
    const ort=window.sommerChemAuftragsentwurf?.();
    const text=ort?'Nicht gespeichert · '+ort+'. Die Datei enthält nur den letzten gespeicherten Stand. Vor dem Laden oder Rückgängigmachen schließe dieses Fenster, kopiere offene Eingaben separat und wähle bei der Aufgabe „Erneut speichern“.':'';
    el('draft').textContent=text;
    show('draft',!!text);
    return text;
  }
  function schutz(){
    const meldung=entwurf();
    if(meldung)say(meldung);
    return !!meldung;
  }
  let generation=0, plan, verified, access, refresh=false;
  const show=(id,on)=>{el(id).hidden=!on};
  function say(text,focus=true){
    status.textContent=text;
    status.hidden=!text;
    if(text&&focus){status.focus();status.scrollIntoView({block:'nearest'})}
  }
  function failure(e){
    if(e.name==='QuotaExceededError')return 'Speicher voll. Kein bestätigter Import. Behalte beide Dateien, gib Speicherplatz frei und lade die Seite neu.';
    if(e.name==='SecurityError')return 'Der Browser sperrt den Speicher. Prüfe deine Einstellungen und bewahre die Datei auf.';
    if(e.name==='SyntaxError'||e.name==='TypeError')return 'Datei oder Speicherwert nicht lesbar. Verwende eine unveränderte JSON-Sicherung.';
    return e.message||'Keine Übernahme möglich. Bewahre die Dateien auf.';
  }
  function save(text,kind){
    const url=URL.createObjectURL(new Blob([text],{type:'application/json;charset=utf-8'}));
    const a=document.createElement('a');
    a.href=url;
    a.download=(lk?'Chemie-LK-2028':'SommerChem-'+api.bereich)+'-'+kind+'-'+new Date().toISOString().slice(0,10)+'.json';
    document.body.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),60000);
  }
  function clearPlan(){
    generation++;
    plan=verified=null;
    el('options').replaceChildren();el('list').open=false;
    el('tasks').open=false;el('tasks').lastElementChild.textContent='';show('tasks',false);
    el('changes').textContent=el('impact').textContent='';
    selectMethod('');
    el('confirm').checked=el('design').checked=false;
    el('confirm').disabled=el('verify').disabled=el('apply').disabled=true;
    el('file').value=el('verify').value='';
    show('preview',false);
    say('');
  }
  function mode(load){
    clearPlan();
    el('alternatives').replaceChildren();
    el('full').checked=el('small').checked=false;
    el('download').disabled=true;
    for(const id of ['in','out'])el(id).setAttribute('aria-pressed',String((id==='in')===load));
    show('load',load);show('save',!load);
    show('undo-section',false);
    try{if(!api.blocked)show('undo-section',api.hasUndo())}catch{}
    if(api.blocked)say(api.notice,false);
  }
  function open(origin=el('open')){
    if(!api||dlg.open)return;
    opener=origin;
    mode(false);entwurf();
    dlg.showModal();
    dlg.scrollTop=0;el('title').focus({preventScroll:true});
  }
  el('open').onclick=()=>open();
  el('out').onclick=()=>mode(false);
  el('in').onclick=()=>mode(true);
  el('close').onclick=el('cancel').onclick=()=>dlg.close();
  dlg.addEventListener('close',()=>{
    mode(false);opener.focus({preventScroll:true});
    if(refresh)location.reload();
  });
  if(api.blocked)el('file').disabled=true;
  if(api.notice){el('info').textContent=api.notice;show('info',true)}
  else if(new URLSearchParams(location.search).get('wahl')==='temporär'){
    el('info').textContent='Der Browser konnte die Bereichswahl nicht speichern. Prüfe den freien Speicherplatz und kopiere ungesicherte Eingaben vor dem Verlassen.';
    show('info',true);
  }
  function fromHash(){
    if(lk&&location.hash==='#lernstand'&&!dlg.open){
      open();
      if(new URLSearchParams(location.search).get('laden')==='modul-01')mode(true);
    }
  }
  window.addEventListener('hashchange',fromHash);
  fromHash();
  for(const id of ['full','small'])el(id).onchange=()=>{
    el('download').disabled=api.blocked;
    el('alternatives').replaceChildren();say(api.blocked?api.notice:'',false);
  };
  el('download').onclick=()=>{
    const full=el('full').checked;
    try{
      const data=api.save(full),doc=JSON.parse(data);
      save(data,full?'Lernstand':'Markierungen');
      say('Download angefordert · '+Object.keys(doc.fields).length+' Felder. Bei direkter Dateiöffnung kann dein Browser die Seiten getrennt speichern. Prüfe, ob die Datei gespeichert wurde. Nur im Tab vorhandene Eingaben fehlen.'+
        (entwurf()?'\n'+el('draft').textContent:'')+
        (doc.held?.length?'\n'+api.heldMsg:''));
    }catch(e){
      say(failure(e));
      if(full&&e.message.includes('Modul-01-Pfade')){
        const box=el('alternatives');box.replaceChildren();
        let variants;
        try{variants=api.variants()}catch(error){say(failure(error));return}
        say('Mehrere Fassungen von Modul 01 gefunden. Sichere jede Variante einzeln. Jede Datei enthält auch die anderen Module und private Texte. Für einen Vergleich beide Dateien aufbewahren.');
        variants.forEach((value,i)=>{
          if(value===null)return;
          const btn=document.createElement('button');
          btn.textContent='Gesamtstand mit 01 aus '+['Modulordner','Elternordner','Doppelordner'][i]+' sichern';
          btn.onclick=()=>save(value,'Gesamt-Variante-'+(i+1));
          box.append(btn);
        });
      }
    }
  };
  function node(parent,tag,text,css){
    const n=document.createElement(tag);
    if(css)n.className=css;
    n.textContent=text;parent.append(n);
    return n;
  }
  function sichtbareAuftraege(){
    const m=window.LKAuftragModell;
    const gefiltert=lk ? m.liste : SommerChemAuftraege.auswahl(api.katalog,api.bereich).liste;
    if(!gefiltert)return new Map();
    const {aktuell,archiv}=m.auswahl(gefiltert,false);
    const liste=[...aktuell,...archiv];
    return new Map(liste.map(a=>{
      const gleich=liste.some(b=>a!==b&&a.titel===b.titel);
      return [a.id,{a,name:(archiv.includes(a)?'Archiv':'Lernauftrag')+' · '+a.titel+(gleich?' ('+a.id+')':'')}];
    }));
  }
  function auftragsVorschau(doc){
    const keys=Object.keys(doc.fields).filter(k=>k.startsWith('la/'));
    const sichtbar=keys.filter(k=>!LKVergleich.locked(k,access));
    const zeilen=sichtbar.map(k=>title(k)+' · '+label(k));
    if(keys.length>sichtbar.length)zeilen.push((keys.length-sichtbar.length)+(lk?' gesperrte Felder':' Felder aus ausgeblendeten Aufträgen'));
    const box=el('tasks');
    box.firstElementChild.textContent='Lernaufträge in der Datei · '+keys.length+' Felder';
    box.lastElementChild.textContent=zeilen.join('\n');
    show('tasks',!!keys.length);
  }
  function title(k){
    const [m,id,f]=k.split('/');
    if(m==='la'){
      const eintrag=access.la.get(id);
      if(!eintrag)return 'Gesperrter Lernauftrag';
      const i=eintrag.a.aufgaben.findIndex(t=>t.id===f);
      return eintrag.name+' · '+(i+1)+'. '+eintrag.a.aufgaben[i].titel;
    }
    if(!lk)return 'Aufgabe '+m+' · '+id;
    if(m==='sc')return 'Schnellcheck · '+id+' · '+SommerRegister[id].title;
    if(m==='original')return 'Originalnotiz · '+id;
    if(m==='extras')return 'Selbstkontrolle · Gruppe '+id.slice(1);
    const prefix='Modul '+m+' · ';
    if(id==='exam'||id==='submitted')return prefix+'Training · Fall '+(m==='02'?f[0]:f);
    const chapter=LKVertrag.chaptersByTask[m+'/'+id];
    return prefix+(chapter?chapter+' · Aufgabe ':'')+({path:'Lernweg',visited:'Besuchte Kapitel',last:'Letzte Seite'}[id]||id)+
      (LKVertrag.historical.has(m+'/'+id)?' · frühere Aufgabe':'');
  }
  function label(k){
    const [m,id,f,p,sub,i]=k.split('/');
    if(!lk&&m!=='la')return ({note:'Notiz / Antwort',answer:'Antwort',done:'Bearbeitet'})[f] || f;
    if(m==='sc')return 'Gesamte Runde';
    if(m==='la')return p==='answer'?'Antwort':'Bearbeitet';
    if(id==='exam'&&sub)return p+' · '+(sub==='answer'?'Antwort':'BE '+(Number(i)+1));
    if(id==='submitted')return 'Abgegeben';
    if(m==='02'&&id==='exam')return 'Antwort '+f;
    if(f==='proof')return 'Prüfnachweis · '+p;
    if(f==='antwort')return 'Eingabe · '+p;
    if(f==='done'&&id==='exam')return 'Abgegeben';
    return ({note:'Notiz / Antwort',answer:'Antwort',values:'Teilantworten',fieldWeg:'Lösungsweg',
      fieldFormel:'Formel',fieldZahl:'Zahlenwert',done:'Bearbeitet',timer:'Uhr läuft',seconds:'Zeit in Sekunden',
      checked:'Geprüft',binding:'Bei der Prüfung',result:'Ergebnis',self:'Selbsteinschätzung',
      hints:'Hinweisstufe',revealed:'Selbsteinschätzung geöffnet',marked:'Markiert'})[f]||
      (f?.startsWith('field')?'Eingabe '+f.slice(5).replaceAll('_',' '):'Eintrag');
  }
  function display(v){
    if(v===undefined)return 'Nicht vorhanden';
    if(v===null)return 'Nicht belegt (null)';
    if(v==='')return 'Leerer Text';
    if(v?.first&&v.last&&v.list)return SommerRunde.beschreibung(v);
    if(typeof v==='boolean')return v?'Ja':'Nein';
    if(Array.isArray(v))return v.length?v.map((x,i)=>(i+1)+'. '+display(x)).join('\n'):'Leere Liste';
    if(typeof v==='string'&&!v.trim())return 'Nur Leerraum · '+JSON.stringify(v);
    return String(v);
  }
  function variants(p){
    const area=el('options');area.replaceChildren();
    p.conflicts.forEach((u,i)=>{
      const box=node(area,'fieldset','','ls-unit');
      node(box,'legend',(i+1)+' / '+p.conflicts.length+' · '+title(u.id));
      if(u.complete)node(box,'p','Wähle einen ganzen Versuch. Nur dessen Antworten, Abgabe, Punkte und Zeit bleiben im Browser. Sichere beide Fassungen.');
      if(lk&&u.id.endsWith('/values')&&p.local[u.id]?.length>p.doc.fields[u.id]?.length)
        node(box,'p','Bei der Dateifassung bleiben die hinteren, nur hier belegten Plätze erhalten. Prüfe danach erneut.');
      const pair=node(box,'div','','ls-pair');
      for(const side of ['local','file']){
        const left=side==='local',source=left?p.local:p.doc.fields;
        const card=node(pair,'label',''),heading=node(card,'strong',left?'Dieser Browser':'Datei');
        const input=document.createElement('input');
        input.type='radio';input.name='ls-pick-'+i;input.id=input.name+'-'+side;
        input.checked=p.decisions[u.id]===side;
        input.onchange=()=>updateMerge({...plan.decisions,[u.id]:side});
        heading.prepend(input);
        for(const k of u.keys){
          const removed=!left&&p.doc.deleted.includes(k),v=source[k];
          node(card,'span',label(k),'ls-name');
          const val=removed?'Ausdrücklich löschen':lk&&k.endsWith('/result')&&v?(v==='right'?'Richtig':'Falsch'):display(v);
          const option=k.startsWith('la/')&&k.endsWith('/answer')&&!removed&&
            access.la.get(k.split('/')[1])?.a.aufgaben.find(t=>t.id===k.split('/')[2])?.optionen?.find(o=>o.id===v);
          node(card,'span',option?option.text:val,'ls-value'+(removed||v==null||v===''?' ls-empty':''));
        }
      }
    });
  }
  function summary(c){
    el('summary').textContent='Gleich · '+c.same+'   |   Abweichend · '+c.different+
      '\nNur in diesem Browser · '+c.local+'   |   Nur in der Datei · '+c.file+
      '\nAusdrücklich gelöscht · '+c.deleted+'   |   Nicht zuordenbar · '+c.unknown+
      (lk?'\nDavon gesperrt · ':'\nDavon hier ausgeblendet · ')+c.locked+
      (c.locked?' (vorhandene Werte dafür bleiben beim Zusammenführen unverändert)':'');
  }
  function selectMethod(method){
    for(const id of ['merge','single'])el(id).setAttribute('aria-pressed',String(method===id));
    show('details',method==='single');show('comparison',method==='merge');
  }
  function updateMerge(decisions,first=false){
    try{
      generation++;
      const p=api.merge(plan.text,el('design').checked,access,decisions);
      if(!LKVertrag.eq(p.raw,plan.raw)||p.previous!==plan.previous)throw Error('Der Browserstand hat sich geändert. Wähle die Datei erneut und prüfe alle Varianten.');
      plan=p;verified=null;el('verify').value='';el('verify').disabled=true;
      el('confirm').checked=false;el('apply').disabled=true;say('');
      selectMethod('merge');
      if(first)variants(p);
      const ready=!p.reason&&p.rows.length>0;
      const {added,updated,removed}=p.changes;
      const lines=[p.conflicts.length?'Noch offen · '+p.open+' von '+p.conflicts.length:'Keine Auswahl nötig.',
        (p.open?'Vorläufig mit Browserwerten':'Nach der Übernahme')+' · '+added.length+' ergänzt · '+updated.length+' geändert · '+removed.length+' entfernt'];
      if(lk)lines.push('Bestätigte Gruppen · '+p.groups+'   |   Ungültige Bestätigungen · '+p.invalid,
        'Neue Extras · '+p.added+'   |   '+(p.style?'Design aus der Datei':'Design dieses Browsers'));
      if(p.retry.length)lines.push('Erneut prüfen · '+p.retry.length+'. Kontrolliere deine Eingaben und drücke „Prüfen“ bei '+p.retry.slice(0,8).map(title).join(', ')+(p.retry.length>8?' …':'')+'.');
      if(p.held)lines.push(api.heldMsg);
      if(p.recognized.length)lines.push('Schon vorhanden und in der Datei regulär erworben · '+p.recognized.length);
      if(p.consolidate)lines.push('Modul 01 wird am aktuellen Speicherort zusammengefasst. Alte Pfade werden entfernt.');
      if(p.reason)lines.push(p.reason);
      else if(!ready)lines.push('Keine Änderung nötig.');
      else if(p.previous)lines.push('Dein bisheriger Rücknahmepunkt wird ersetzt.');
      el('impact').textContent=lines.join('\n');
      const detail=[];
      for(const [keys,verb] of [[added,'Ergänzt'],[updated,'Geändert'],[removed,'Entfernt']]){
        let hidden=0;
        for(const k of keys){
          if(LKVergleich.locked(k,access)){hidden++;continue}
          const info=k.startsWith('design/')||k==='extras/choice'?'Gestaltung':
            /^extras\/(earned|unread)$/.test(k)?'Extras und Hinweise':title(k)+' · '+label(k);
          detail.push(verb+' · '+info);
        }
        if(hidden)detail.push(verb+' · '+hidden+(lk?' gesperrte Felder':' ausgeblendete Felder'));
      }
      el('changes').textContent=detail.join('\n');
      show('list',!!detail.length);
      show('replace',ready&&p.replace);show('consent',ready);
      el('confirm').disabled=!ready||p.replace;
      el('consequence').textContent='Ich bestätige die Zusammenführung mit den gewählten Fassungen. '+updated.length+' Angaben werden geändert und '+removed.length+' entfernt.';
      if(first)el('heading').focus();
    }catch(e){clearPlan();say(failure(e))}
  }
  el('merge').onclick=()=>{if(!plan.merge)updateMerge({},true);else el('heading').focus()};
  el('single').onclick=()=>{
    try{generation++;render(plan.text,true);el('review').focus()}catch(e){clearPlan();say(failure(e))}
  };
  function render(text,explicit=false){
    const p=api.inspect(text,el('design').checked,localStorage,access);
    if(plan&&(!LKVertrag.eq(p.raw,plan.raw)||p.previous!==plan.previous))throw Error('Der Browserstand hat sich geändert. Prüfe die Datei erneut.');
    const comparison=LKVergleich.compare(p.dst,p.doc,p.legacy,access);
    summary(comparison.counts);
    auftragsVorschau(p.doc);
    el('summary').textContent=p.scope+'\n'+el('summary').textContent;
    const choose=!explicit&&(p.replace||p.reason);
    selectMethod(choose?'':'single');
    el('single').textContent=p.replace?'Vollständig ersetzen':'Einfach übernehmen';
    el('single').disabled=!!p.reason;
    if(p.protectedData||(p.reason&&p.doc.scope==='marken'))el('summary').textContent+='\n'+p.reason;
    else if(p.reason)el('summary').textContent+='\nEinfacher Import gesperrt. Nutze den Vergleich.';
    el('options').replaceChildren();
    plan=p;verified=null;
    el('verify').value='';
    el('confirm').checked=false;
    el('confirm').disabled=el('verify').disabled=true;
    const details=el('details');details.replaceChildren();
    const line=message=>{const node=document.createElement('p');node.textContent=message;details.append(node)};
    const datei=JSON.parse(text);
    if(datei.formatVersion===2)line(name+' · Format 2 · '+new Date(datei.createdAt).toLocaleString('de-DE'));
    else line(p.scope+(p.legacy?' · Version 1':' · Plattform '+p.doc.platformVersion+' · Format 1 · '+p.doc.contentVersion));
    if(lk){
      line('Felder einschließlich Training\n'+p.amount.map((n,i)=>'0'+i+'  '+['Grundlagen','Gleichgewicht','Säure-Base','Naturstoffe'][i]+' · '+n).join('\n'));
      line('Lernaufträge · '+Object.keys(p.doc.fields).filter(k=>k.startsWith('la/')).length+' Felder');
      const locked=Object.keys(p.doc.fields).filter(k=>LKVergleich.locked(k,access)).length;
      line('Textfelder mit Notizen oder Ausarbeitungen · '+p.privateCount+' (davon '+p.originals+' gemeinsame Originalnotizen)');
      line('Konflikte · '+p.changed+'\nBei Ersatz entfallen · '+p.missing+
        '\nAusgelassene Felder · '+p.omitted+(p.styleSkipped?' (davon Design · '+p.styleSkipped+')':'')+'\nLöschvermerke · '+p.doc.deleted.length+
        '\nGesperrte Felder · '+locked+(locked?' (bleiben bis zur Freigabe unsichtbar)':'')+
        '\nErneut prüfen · '+p.recheck+'\nUngültige Gruppenbestätigungen · '+p.invalid);
      if(p.recheck){
        const ids=p.retry.filter(k=>{
          const [m,id]=k.split('/');
          return !access[m]||access[m].alle||access[m].erlaubt(id.slice(0,3));
        });
        if(ids.length)line('Kontrolliere deine Eingaben und drücke erneut „Prüfen“. Die Eingaben bleiben erhalten.\n'+
          ids.slice(0,8).map(k=>k.split('/').slice(0,2).join(' · ')).join(', ')+(ids.length>8?' …':''));
      }
      if(p.held)line(p.held);
      line('Bisherige Extras bleiben erhalten. Hinzu kommen '+p.added+'. '+(p.style?'Gespeicherte Designwerte werden übernommen.':'Dein Design bleibt erhalten.'));
    }else{
      const fach = Object.keys(p.doc.fields).filter(k=>!k.startsWith('la/'));
      if (fach.length) line('Fachfelder · '+fach.length+' · davon gesperrt '+fach.filter(k=>LKVergleich.locked(k,access)).length);
      line('Konflikte · '+p.changed+'\nBei Ersatz entfallen · '+p.missing);
    }
    if(p.reason)line(p.reason);
    else if(!p.rows.length)line('Keine Änderung nötig. Alle übertragbaren Daten sind bereits vorhanden oder es fehlen übertragbare Werte.');
    else {
      line((p.replace?'Vollständiger Ersatz · ':'Übernahme · ')+(p.doc.scope==='marken'?(lk?'Nur Markierungen, Lernweg, letzte Seiten und Extras.':'Nur Bearbeitungsmarken.'):p.covered));
      if(p.previous)line('Der bisherige Rücknahmepunkt wird ersetzt.');
    }
    show('design-box',!p.legacy&&Object.keys(p.doc.fields).some(k=>k.startsWith('design/')||k==='extras/choice'));
    show('replace',!choose&&!p.reason&&p.replace);show('consent',!choose&&!p.reason&&p.replace);
    el('consequence').textContent='Ich bestätige den vollständigen Ersatz. '+p.covered+' Nur hier vorhandene Einträge in diesem Bereich gehen verloren.';
    el('apply').disabled=!!p.reason||!p.rows.length||p.replace;
    show('preview',true);say('');
  }
  el('file').onchange=async()=>{
    const file=el('file').files[0];
    clearPlan();
    if(!file)return;
    const id=generation;
    try{
      say('Datei wird lokal geprüft …',false);
      const [text,b,a]=lk?await Promise.all([api.fileText(file),kurszugang.modul00,kurszugang.modul03]):[await api.fileText(file)];
      if(id!==generation)return;
      access={bereich:api.bereich,'00':b,'03':a,la:sichtbareAuftraege(),fach:lk?null:(await kurszugang.fach).felder};
      render(text);el('review').focus();
    }catch(e){if(id===generation)say(failure(e))}
  };
  el('design').onchange=()=>{
    generation++;
    if(plan.merge)return updateMerge(plan.decisions);
    try{render(plan.text,el('single').getAttribute('aria-pressed')==='true')}catch(e){clearPlan();say(failure(e))}
  };
  el('backup').onclick=()=>{
    try{
      save(api.backup(plan),'Ziel-vor-Übernahme');
      el('verify').disabled=false;
      el('verify').focus();
    }catch(e){say(failure(e))}
  };
  el('verify').onchange=async()=>{
    const id=++generation;
    el('confirm').checked=false;
    el('confirm').disabled=el('apply').disabled=true;verified=null;
    try{
      const text=await api.fileText(el('verify').files[0]);
      if(id!==generation)return;
      if(text!==api.backup(plan))throw Error('Das ist nicht die passende Zielsicherung. Wähle die gerade heruntergeladene Datei.');
      verified=text;
      el('confirm').disabled=false;
      say('Zielsicherung stimmt vollständig überein.',false);el('confirm').focus();
    }catch(e){if(id===generation)say(failure(e))}
  };
  el('confirm').onchange=()=>{el('apply').disabled=(plan.replace&&!verified)||!el('confirm').checked};
  function done(message){
    refresh=true;mode(false);
    say(message+' Beim Schließen wird die Seite neu geladen. Vergleiche die Eingaben, bevor du die alte Datei entfernst.');
  }
  el('apply').onclick=()=>{
    if(schutz())return;
    try{
      api.commit(plan,verified,el('confirm').checked);
      done('Lernstand übernommen und zurückgelesen.');
    }catch(e){clearPlan();say(failure(e))}
  };
  el('undo').onclick=()=>{
    if(schutz())return;
    if(!confirm('Die letzte Übernahme rückgängig machen und die vorherigen Werte wiederherstellen?'))return;
    try{api.undo();done('Vorheriger Stand wiederhergestellt und geprüft.')}
    catch(e){clearPlan();say(failure(e))}
  };
})();
