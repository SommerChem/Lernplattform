// Immer vor dem ersten automatischen Schreiben auf der Themenübersicht laden.
window.SommerChemStand = (async () => {
  'use strict';
  const {aktiv:bereich,register,seite,basis} = SommerChemBereiche;
  if (!Object.hasOwn(register,bereich)) return null;
  const lk = bereich === 'lk';
  const base = basis.pathname;
  if (register[bereich].fehler) return {blocked:true,bereich,notice:'Der Fachkatalog enthält Fehler. Deine gespeicherten Angaben bleiben erhalten.'};
  const {json,eq,assert,own,readJSON,decode,oldG,snapshot,encodeLegacy,verify,compare,
    keyG,tag,prefixes,reward,fresh,choice,limit,earnedIDs,lengthUTF}=LKVertrag;
  // Die LK-Wiederherstellung läuft synchron vor theme.js. Für die anderen Bereiche
  // genau einen geprüften Katalog für Anzeige, Feldzugriff und Sicherung laden.
  let katalog = {auftraege:[]};
  if (register[bereich].auftraege) {
    try { katalog = await SommerChemAuftraege.laden(); }
    catch { return {blocked:true,bereich,notice:'Der Auftragskatalog ist nicht lesbar. Lade die Seite neu. Deine gespeicherten Angaben bleiben erhalten.'}; }
  }
  const fach = lk ? null : await kurszugang.fach;
  // Auch direkte Aufrufe der Übertragung dürfen ausgeblendete Werte nicht ersetzen.
  function zugriff(access) {
    if (lk) return access;
    const {liste} = SommerChemAuftraege.auswahl(katalog,bereich);
    const {aktuell,archiv} = LKAuftragModell.auswahl(liste,false);
    return {bereich,fach:fach.felder,la:new Set([...aktuell,...archiv].map(a=>a.id))};
  }
  const vertrag = lk ? null : SommerChemVertrag(bereich,base,katalog);
  const keys = lk ? LKVertrag.keys : vertrag.keys;
  const physical = k => lk ? LKVertrag.physical(base,k) : keys[k];
  const seitenfelder = seite ? fach.ziel(seite.modul,seite.kapitel)?.keys || [] : null;
  const isMark = lk ? LKVertrag.isMark : vertrag.isMark;
  const version='6.20', prefix=tag+base, regular=prefix+'transfer:v1:regulaer';
  const journal=lk ? prefix+'transfer:v1:journal' : vertrag.journal;
  const paths=lk ? [keyG,'',keyG+keyG].map(p=>prefix+p+'v1') : [];
  const allowed=new Set([...Object.keys(keys).map(physical),...paths]);
  if(lk)allowed.add(regular);
  const starts=lk ? [base+'abi-original:',...Object.values(prefixes).map(p=>prefix+p)] : vertrag.prefixes;
  const design=k=>lk&&(k===choice||k.startsWith('design/'));
  const learning=k=>!lk||(!design(k)&&k!==reward&&k!==fresh);
  const privateText=k=>k.startsWith('original/')||k.startsWith('02/exam/')||/\/(note|answer|fieldWeg)$/.test(k);
  const conflict='Der Stand hat sich geändert. Schließe andere Tabs und prüfe die Datei erneut.';
  const pending='Offene Wiederherstellung. Schließe andere Tabs, gib bei Bedarf Speicherplatz frei und lade diese Seite neu. Browserdaten behalten. Bewahre deine externe Sicherung auf.';
  const heldMsg='Einige Extras haben keine eindeutige Herkunft. Sie bleiben in der Datei und werden nicht aktiviert.';
  const count=(o,f)=>Object.keys(o).filter(f).length;
  function readStore(s){
    // Nur bekannte Werte lesen. Unbekannte Einträge im selben Lernbereich verhindern Ersatz.
    const raw={};
    for(const k of allowed){
      const v=s.getItem(k);
      if(v!==null)raw[k]=v;
    }
    for(let i=0;i<s.length;i++){
      const k=s.key(i);
      assert(k!==null,conflict);
      if(lk&&k.startsWith(prefix)&&LKVertrag.vorschauKeys.has(k.slice(prefix.length)))continue;
      if(!allowed.has(k)&&starts.some(p=>k.startsWith(p)))
        throw Error('Unbekannte Lernfelder in diesem Browser. Keine vollständige Sicherung oder Übernahme möglich.');
    }
    return raw;
  }
  function regularIDs(raw){
    const ids=own(raw,regular)?readJSON(raw[regular]):[];
    assert(Array.isArray(ids)&&ids.every(id=>earnedIDs.includes(id))&&new Set(ids).size===ids.length,'Unklare Herkunft der Extras.');
    return ids;
  }
  function current(raw){
    if(!lk)return vertrag.current(raw);
    const {doc,warnings}=snapshot(raw,base,version);
    assert(!warnings.length,'Unvollständig gelesen. '+warnings.join(' ')+'. Der lokale Stand bleibt erhalten.');
    const earned=doc.fields[reward]||[], known=regularIDs(raw);
    // Vollständige Altbestände ohne Nachweis bleiben beim Export zurückgestellt.
    const held=earned.filter(id=>!known.includes(id)&&(LKVertrag.volleSammlung(earned)));
    if(held.length)doc.held=held;
    return doc;
  }
  function exportText(raw,full,createdAt=new Date().toISOString()){
    let doc=current(raw);
    if(!full)doc={...doc,scope:'marken',fields:Object.fromEntries(Object.entries(doc.fields).filter(([k])=>isMark(k)))};
    const text=json({...doc,formatVersion:2,platformVersion:'7.0e',bereich,createdAt});
    assert(eq(source(text).doc,doc),'Die Sicherung ließ sich nicht zurücklesen.');
    return text;
  }
  function source(text){
    const x=readJSON(text);
    const altG=x?.version===1&&!own(x,'formatVersion');
    const alt=altG||x?.formatVersion===1;
    const legacy=altG || (x?.formatVersion===2 && x.scope==='modul-01');
    assert(alt||x?.formatVersion===2,'Unbekannte Formatversion. Bitte mit einer passenden Plattform öffnen.');
    const ziel=alt?'lk':x.bereich;
    assert(typeof ziel==='string'&&own(register,ziel),'Unbekannter Lernbereich. Prüfe die Sicherungsdatei.');
    assert(ziel===bereich,'Diese Sicherung gehört zu „'+register[ziel].titel+'“. Wähle dort „Mein Lernstand“ und dann „Sichern und laden“.');
    let doc;
    if(alt)doc=altG?oldG(text,version):decode(text);
    else {
      const {bereich:id,createdAt,...data}=x;
      const zeit=new Date(createdAt);
      assert(typeof createdAt==='string'&&Number.isFinite(zeit.getTime())&&zeit.toISOString()===createdAt,
        'Erstellungszeitpunkt fehlt oder ist ungültig.');
      assert(['7.0c','7.0d','7.0e'].includes(data.platformVersion),'Plattformstand nicht unterstützt.');
      if(!lk)return {legacy:false,doc:vertrag.decode(data)};
      // Format 2 kapselt den unveränderten LK-Feldvertrag einschließlich der 6.20-Runden.
      if(legacy){
        assert(data.contentVersion==='gleichgewicht-v1'&&Object.keys(data).every(k=>
          ['formatVersion','platformVersion','contentVersion','scope','modul'].includes(k)),'Unbekannte Moduldatei.');
        doc=oldG(json(data.modul),version);
      }else doc=decode(json({...data,formatVersion:1,platformVersion:version}));
    }
    // Die vorhandenen Abgabemasken erzeugen Rasterpunkte nur bei abgegebenem Fall.
    for(const [k,v] of Object.entries(doc.fields)){
      if(k.startsWith('01/exam/')&&k.includes('/score/')){
        const parts=k.split('/');
        assert(v===null||doc.fields['01/exam/'+parts[2]+'/done']===true,'Bewertung ohne Abgabe in Modul 01.');
        for(let i=0;i<Number(parts[5]);i++)assert(own(doc.fields,k.slice(0,k.lastIndexOf('/')+1)+i),'Lücke im Bewertungsraster.');
      }
    }
    for(const [k,v] of Object.entries(doc.fields)){
      if(k.startsWith('03/exam/')){
        const prefix='03/exam/'+k.split('/')[2]+'/';
        const done=doc.fields[prefix+'done']===true;
        if(k.includes('/score/')&&v!==null)assert(done,'Bewertung ohne Abgabe in Modul 03.');
        if(k.endsWith('/timer')&&v===true)assert(!done,'Laufende Uhr nach Abgabe in Modul 03.');
        if(k.endsWith('/done')&&done)assert(Object.keys(doc.fields).some(f=>f.startsWith(prefix)&&f.endsWith('/answer')&&doc.fields[f].trim()),'Abgabe ohne Antwort in Modul 03.');
      }
      if(k.startsWith('02/exam/')&&k.includes('/score/')&&v!==null)
        assert(doc.fields['02/submitted/'+k.split('/')[2]]===true,'Bewertung ohne Abgabe in Modul 02.');
      if(k.startsWith('02/exam/')&&k.endsWith('/timer')&&v===true)
        assert(!doc.fields['02/submitted/'+k.split('/')[2]],'Laufende Uhr bei abgegebenem Fall.');
      if(v===true&&k.startsWith('02/submitted/'))
        assert(Object.keys(doc.fields).some(f=>f.startsWith('02/exam/'+k.at(-1))&&typeof doc.fields[f]==='string'&&doc.fields[f].trim()),'Abgabe ohne Antwort in Modul 02.');
      if(v===true&&/^01\/exam\/[^/]+\/timer$/.test(k))
        assert(!doc.fields[k.slice(0,-5)+'done'],'Laufende Uhr bei abgegebenem Fall.');
    }
    return {legacy,doc};
  }
  async function fileText(file){
    assert(file&&file.size>0&&file.size<=limit,'Leere Datei oder größer als 8 MiB.');
    const bytes=await file.arrayBuffer();
    assert(bytes.byteLength===file.size,'Datei unvollständig gelesen.');
    try{return new TextDecoder('utf-8',{fatal:true}).decode(bytes)}
    catch{throw Error('Die Datei ist kein gültiger UTF-8-Text.')}
  }
  function plan(raw,text,style=false,access){
    const {legacy,doc}=source(text), dst=current(raw), before=dst.fields;
    const verified=lk?verify(doc):{fields:doc.fields,retry:[],invalidGroups:[],quarantine:[]};
    const incoming={...verified.fields};
    const small=doc.scope==='marken';
    const inScope=!lk?()=>true:legacy?k=>k.startsWith('01/')||['extras/L06','extras/L07'].includes(k):k=>learning(k)&&(!k.startsWith('sc/')||doc.platformVersion==='6.20'||own(incoming,k));
    const srcKeys=Object.keys(incoming).filter(inScope), dstKeys=Object.keys(before).filter(inScope);
    const same=srcKeys.every(k=>eq(before[k],incoming[k]));
    const replace=!!(srcKeys.length&&dstKeys.length&&!same);
    const remove=replace?dstKeys.filter(k=>!own(incoming,k)):[];
    const changed=compare(dst,doc).filter(({key})=>inScope(key)).length;
    const next={...before};
    let reason='';
    if(doc.deleted.length)reason='Ausdrückliche Löschungen brauchen einen Variantenvergleich. Beide Stände bleiben getrennt.';
    if(replace&&small)reason='Wähle „Zusammenführen“. Deine bisherigen Antworten und Notizen bleiben erhalten.';
    else if(replace&&!legacy&&doc.scope!=='voll')reason='Der Umfang dieser Teildatei ist für einen Ersatz nicht eindeutig. Verwende ein leeres Profil.';
    if(replace)for(const k of dstKeys)delete next[k];
    for(const k of srcKeys)next[k]=incoming[k];
    // Über ein gesperrtes Kapitel kann im Dialog keine informierte Auswahl getroffen werden.
    const protectedData=replace&&access&&dstKeys.some(k=>LKVergleich.locked(k,access)&&!eq(before[k],next[k]));
    if(protectedData)reason=!lk?'Der Ersatz würde gesperrte Fachfelder oder ausgeblendete Aufträge ändern. Nutze „Zusammenführen“.':'Ein Ersatz würde gesperrte Daten ändern. Nutze „Zusammenführen“, damit diese Daten erhalten bleiben.';
    if(lk&&!legacy){
      // Mengen von Extras erhalten. Gelesene Hinweise nie wieder als neu anzeigen.
      const existing=before[reward]||[], acquired=incoming[reward]||[];
      if(own(incoming,reward))next[reward]=[...new Set([...existing,...acquired])];
      const parent=id=>({Kat:'W04',Capi:'W12'})[id]||id;
      if((own(incoming,fresh)&&(!verified.quarantine.length||acquired.length))||own(before,fresh)){
        const unread=before[fresh]||[], added=incoming[fresh]||[];
        next[fresh]=[...new Set([...unread.filter(id=>!acquired.includes(parent(id))||added.includes(id)),
          ...added.filter(id=>!existing.includes(parent(id)))])];
      }
      if(style)for(const k of Object.keys(incoming).filter(design))next[k]=incoming[k];
    }
    const prepared=prepare(raw,before,next,reason,false);
    const {after,rows,added}=prepared;
    reason=prepared.reason;
    const covered=!lk?'Gespeicherte Einträge dieses Lernbereichs einschließlich aller Gruppen und des Archivs.':legacy?'Modul 01 mit Training und den zwei Gruppenbestätigungen. Originalnotizen und andere Module bleiben erhalten.':
      'Module 00 bis 03 mit '+(doc.platformVersion==='6.20'?'Schnellchecks, ':'')+'Training, Gruppenbestätigungen, gemeinsamen Originalnotizen und allen Lernaufträgen einschließlich Archiv.';
    const scope=legacy?'Einzeldatei · nur Modul 01':small?'Teilsicherung ohne Antworten':doc.scope?'Gesamtsicherung':'Ältere Datei mit offenem Umfang';
    const omitted=count(doc.fields,k=>!own(incoming,k)||(!style&&design(k)));
    return {raw,after,rows,replace,reason,access,dst,protectedData,covered,scope,legacy,doc,style,text,changed,omitted,
      missing:remove.length,recheck:verified.retry.length,retry:verified.retry,styleSkipped:count(doc.fields,k=>!style&&design(k)),invalid:verified.invalidGroups.length,
      held:verified.quarantine.length?heldMsg:'',privateCount:count(doc.fields,privateText),
      amount:['00','01','02','03'].map(id=>count(doc.fields,k=>k.startsWith(id+'/'))),
      originals:count(doc.fields,k=>k.startsWith('original/')),added:added.length};
  }

  function prepare(raw,before,next,reason,merge,recognized=[]){
    const historical=paths.slice(1).some(k=>own(raw,k));
    const after={...raw}, encoded=lk?encodeLegacy(next,base):vertrag.encode(next);
    // Erhaltene Schlüssel nicht umformatieren. Bei 01 ist das ganze Objekt die Schreibeinheit.
    const diff=k=>!eq(next[k],before[k]);
    for(const k of Object.keys(keys).filter(diff)){
      const key=physical(k);
      if(own(encoded,key))after[key]=encoded[key];else delete after[key];
    }
    if(lk&&[...Object.keys(before),...Object.keys(next)].some(k=>k.startsWith('01/')&&diff(k))){
      if(historical&&merge)for(const path of paths.slice(1))delete after[path];
      else if(historical)reason='Ein historischer Speicher von Modul 01 ist vorhanden. Sichere ihn separat und verwende für den Wechsel ein leeres Profil.';
      if(own(encoded,paths[0]))after[paths[0]]=encoded[paths[0]];else delete after[paths[0]];
    }
    const added=(next[reward]||[]).filter(id=>!(before[reward]||[]).includes(id));
    if(added.length||recognized.length)after[regular]=json([...new Set([...regularIDs(raw),...added,...recognized])]);
    if(!reason){
      const final=current(after);
      assert(eq(final.fields,next),'Kein verlustfreier Schreibplan möglich.');
      if(lk)source(json(final));
    }
    const rows=[...allowed].filter(k=>raw[k]!==after[k]).map(k=>[k,raw[k]??null,after[k]??null]);
    return {reason,rows,after,added,consolidate:historical&&rows.some(r=>paths.includes(r[0]))};
  }
  function merge(text,style,access,decisions={},s=localStorage){
    access=zugriff(access);
    const previous=stableJournal(s);
    const raw=readStore(s),dst=current(raw),{legacy,doc}=source(text);
    const preview=lk ? LKVergleich.evaluate(dst,doc,legacy,access,decisions,style)
      : LKVergleich.bereich(dst,doc,access,decisions);
    const {next,changes,counts,open}=preview;
    let reason='';
    if(counts.unknown)reason='Löschvermerk für eine Sammlung, Gestaltung oder Besuchsliste nicht eindeutig. Übernahme gesperrt.';
    if(open)reason='Wähle für jede offene Variante eine Fassung.';
    const staged=reason?{reason,rows:[],after:raw}:prepare(raw,dst.fields,next,'',true,preview.recognized);
    return {...preview,...staged,createdAt:new Date().toISOString(),added:preview.added,raw,text,doc,style,legacy,previous,
      replace:!!(changes.updated.length||changes.removed.length||preview.recognized.length||staged.consolidate),
      access,decisions:{...decisions},merge:true};
  }

  // Ein Journal je Lernbereich. P = laufender Import, U = Rücknahmepunkt, R = laufende Rücknahme.
  // Der erste Buchstabe ändert sich ohne zusätzlichen Platz für eine zweite Journaldatei.
  function write(s,k,v){
    if(v===null)s.removeItem(k);else s.setItem(k,v);
    assert(s.getItem(k)===v,'Lesekontrolle fehlgeschlagen.');
  }
  function unpack(value){
    assert(value&&/^[PUR]/.test(value),pending);
    const rows=readJSON(value.slice(1),limit*6), seen=new Set();
    assert(Array.isArray(rows)&&rows.length&&rows.length<=allowed.size,pending);
    for(const row of rows){
      assert(Array.isArray(row)&&row.length===3&&allowed.has(row[0])&&!seen.has(row[0])&&
        row.slice(1).every(v=>v===null||typeof v==='string'),pending);
      seen.add(row[0]);
    }
    return rows;
  }
  function applyRows(s,rows,index,lock,restore=false){
    // Zuerst Platz freigeben. Vor jeder Änderung sowohl Eigentum als auch Wert prüfen.
    const size=(r,i)=>r[i]===null?0:r[0].length+r[i].length;
    const delta=r=>size(r,index)-size(r,3-index);
    let collision=false;
    for(const row of [...rows].sort((a,b)=>delta(a)-delta(b))){
      assert(s.getItem(journal)===lock,conflict);
      const k=row[0],value=s.getItem(k);
      if(restore&&value===row[index])continue;
      if(value!==row[3-index]){
        if(restore){collision=true;continue}
        throw Error(conflict);
      }
      write(s,k,row[index]);
    }
    assert(!collision&&rows.every(r=>s.getItem(r[0])===r[index])&&s.getItem(journal)===lock,pending);
  }
  function recover(s){
    const lock=s.getItem(journal);
    if(lock===null)return '';
    if(lock.startsWith('U')){unpack(lock);return ''}
    const rows=unpack(lock),reverse=lock[0]==='R';
    // Auch nach einem Abbruch zuerst die gesamte Zielfassung prüfen.
    const target=readStore(s);
    for(const row of rows){
      const key=row[0],value=row[reverse?2:1];
      assert(row.slice(1).includes(target[key]??null),pending);
      if(value===null)delete target[key];else target[key]=value;
    }
    current(target);
    applyRows(s,rows,reverse?2:1,lock,true);
    write(s,journal,reverse?'U'+json(rows):null);
    return 'Ein unterbrochener Vorgang wurde zurückgesetzt. Bitte kontrolliere deinen Stand.';
  }
  function transaction(s,raw,after,rows,previous,reverse){
    assert(rows.length&&eq(readStore(s),raw)&&s.getItem(journal)===previous,conflict);
    const body=json(rows), lock=(reverse?'R':'P')+body;
    const growth=rows.reduce((n,[k,a,b])=>{
      const size=v=>v===null?0:k.length+v.length;
      return n+Math.max(0,(reverse?-1:1)*(size(b)-size(a)));
    },0);
    // Vor dem ersten Nutzwertschreiben Journal + Wachstum + Reserve tatsächlich belegen.
    const probe=lock+' '.repeat(growth+4096);
    assert(lengthUTF(probe)<=limit*6,'Zu wenig Platz für die Rücknahme.');
    try{
      write(s,journal,probe);
      assert(s.getItem(journal)===probe&&eq(readStore(s),raw),conflict);
      write(s,journal,lock);
      assert(eq(readStore(s),raw),conflict);
      applyRows(s,rows,reverse?1:2,lock);
      assert(eq(readStore(s),after)&&s.getItem(journal)===lock,conflict);
      write(s,journal,reverse?null:'U'+body);
    }catch(error){
      try{
        const marker=s.getItem(journal);
        if(marker===lock||marker===probe){
          recover(s);
          if(!reverse&&previous!==null&&s.getItem(journal)===null)write(s,journal,previous);
        }
        else if(marker!==previous)throw Error(pending);
      }catch{throw Error(pending)}
      throw error;
    }
  }
  function stableJournal(s){
    if(s===localStorage){
      assert(!blocked,notice||pending);
      if(lk&&window.lkSchreibspeicher)window.lkSchreibspeicher();
    }
    const marker=s.getItem(journal);
    if(marker!==null){
      assert(marker.startsWith('U'),pending);
      try{unpack(marker)}catch{throw Error(pending)}
    }
    return marker;
  }
  function stableRead(fn){
    const s=localStorage,marker=stableJournal(s),raw=readStore(s);
    const value=fn(raw);
    assert(eq(raw,readStore(s))&&marker===stableJournal(s),conflict);
    return value;
  }
  function inspect(text,style,s=localStorage,access){
    const previous=stableJournal(s);
    return {...plan(readStore(s),text,style,zugriff(access)),previous,createdAt:new Date().toISOString()};
  }
  function commit(p,backup,confirmed,s=localStorage){
    assert(eq(readStore(s),p.raw)&&s.getItem(journal)===p.previous,conflict);
    const freshPlan=p.merge?merge(p.text,p.style,p.access,p.decisions,s):inspect(p.text,p.style,s,p.access);
    if(p.merge)assert(confirmed&&eq(freshPlan.changes,p.changes)&&eq(freshPlan.next,p.next),'Bestätige die aktuelle Zusammenfassung.');
    assert(eq(freshPlan.raw,p.raw)&&eq(freshPlan.rows,p.rows)&&freshPlan.previous===p.previous,conflict);
    assert(!freshPlan.reason&&freshPlan.rows.length,'Keine Übernahme möglich.');
    if(freshPlan.replace)assert(confirmed&&backup===exportText(p.raw,true,p.createdAt),'Geprüfte Sicherung und Zustimmung fehlen.');
    transaction(s,freshPlan.raw,freshPlan.after,freshPlan.rows,freshPlan.previous,false);
  }
  function undo(s=localStorage){
    const marker=stableJournal(s);
    assert(marker?.startsWith('U'),'Kein Rücknahmepunkt verfügbar.');
    const rows=unpack(marker), raw=readStore(s), after={...raw};
    for(const [k,old,v] of rows){
      assert((raw[k]??null)===v,'Spätere Änderungen geschützt. Sichere zuerst den aktuellen Stand. Rücknahme gesperrt.');
      if(old===null)delete after[k];else after[k]=old;
    }
    current(after);
    transaction(s,raw,after,rows,marker,true);
  }
  let notice='',blocked=false;
  try{notice=recover(localStorage)}catch(e){
    blocked=true;
    notice=e.name==='SecurityError'?'Der Browser sperrt den Speicher. Es ist keine verlässliche Sicherung möglich. Prüfe die Browsereinstellungen und behalte offene Eingaben.':pending;
  }
  if(!lk)window.addEventListener('storage',event=>{
    if(event.key!==journal)return;
    blocked=true;
    notice='Ein anderer Tab hat diesen Lernstand übertragen. Kopiere offene Eingaben und lade die Seite neu. Änderungen werden hier nicht mehr gespeichert.';
    const warn=()=>{
      const info=document.getElementById('ls-info');
      if(info){info.textContent=notice;info.hidden=false;}
    };
    if(document.readyState==='loading')window.addEventListener('DOMContentLoaded',warn,{once:true});
    else warn();
  });
  // Nur registrierte Einzelfelder. Ein zweiter Tab darf keine fremde Fassung überschreiben.
  function feld(k,value,previous){
    assert(own(keys,k)&&(!lk||k.startsWith('la/')),'Unbekannte Aufgabe');
    if (!lk && !k.startsWith('la/')) {
      assert(fach.felder.has(k) && (!seitenfelder || seitenfelder.includes(k)),
        'Dieses Fachfeld ist hier nicht freigegeben.');
    }
    const s=localStorage, name=physical(k);
    stableJournal(s);
    const raw=s.getItem(name);
    const old=raw===null?undefined:readJSON(raw);
    const valid=v=>k.endsWith('/done')?typeof v==='boolean':typeof v==='string'&&v.length<=16000;
    if(!lk){
      if(raw!==null)vertrag.pruefen(k,old);
      if(value!==undefined)vertrag.pruefen(k,value);
    }else assert(raw===null||valid(old),'Unlesbarer Lernauftrag');
    if(value===undefined)return old;
    assert((!lk||valid(value))&&old===previous,conflict);
    write(s,name,json(value));
    return value;
  }
  const api=Object.freeze({bereich,katalog,feld,
    betrifft:(k,event)=>seitenfelder?.includes(k) && (event.key===null || event.key===physical(k)),
    auftragFeld:(k,...args)=>{
      assert(k.startsWith('la/'),'Unbekannter Lernauftrag');
      return feld(k,...args);
    },fileText,inspect,merge,commit,undo,get notice(){return notice},get blocked(){return blocked},base,
    // Keine Wiederherstellung, Probe-Schreibvorgänge oder Änderung des Journals beim Anzeigen.
    view:()=>stableRead(raw=>{
      const doc=current(raw);
      if(lk)source(json(doc));
      return doc;
    }),
    hasUndo:()=>stableJournal(localStorage)!==null,
    save:full=>stableRead(raw=>exportText(raw,full)),
    backup:p=>exportText(p.raw,true,p.createdAt),
    variants:()=>stableRead(raw=>{
      return paths.map(k=>{
        if(!own(raw,k))return null;
        const selected={...raw};
        for(const other of paths)if(other!==k)delete selected[other];
        return exportText(selected,true);
      });
    }),
    heldMsg});
  if(lk)window.LKTransfer=api;
  return api;
})();
