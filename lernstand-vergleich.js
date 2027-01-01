// Reine Berechnung. Keine DOM-, Datei- oder Speicherzugriffe.
window.LKVergleich=(()=>{
  'use strict';
  const {own,eq,assert,verify,isMark,groupTasks,reward,fresh,choice}=LKVertrag;
  const union=(a=[],b=[])=>[...new Set([...a,...b])];
  const design=k=>k===choice||k.startsWith('design/');
  const group=k=>/^extras\/L\d\d$/.test(k);
  const proof=k=>/\/(checked|result|binding|self|proof\/[^/]+)$/.test(k);
  const exam=k=>/^(01\/exam|03\/exam|02\/(exam|submitted))\//.test(k);
  function unit(k){
    const [m,id,f,p]=k.split('/');
    if(exam(k))return m+'/exam/'+(m==='02'?f[0]:f);
    if(m==='00'&&f&&f!=='fieldWeg'&&/^(field|proof)/.test(f))
      return m+'/'+id+'/'+(p||f.split('_')[1]||f);
    if(m==='01'&&['values','checked','result'].includes(f))return m+'/'+id+'/values';
    if(m==='01'&&f==='self')return m+'/'+id+'/answer';
    if((m==='02'||m==='03')&&f&&(/^(field|antwort|checked|binding)/.test(f)||id.startsWith('A14-')&&f==='note'))
      return m+'/'+id+'/inputs';
    return k;
  }
  function locked(k,access){
    if(access?.bereich && access.bereich!=='lk')return k.startsWith('la/')
      ? !access.la.has(k.split('/')[1]) : !access.fach?.has(k);
    if(group(k))return groupTasks[Number(k.slice(-2))-1].some(t=>locked(t,access));
    if(k.startsWith('sc/')){
      const id=k.slice(3),m=SommerRegister[id].m;
      if(!['00','03'].includes(m))return false;
      const rule=access[m];
      return !rule||!rule.alle&&!rule.erlaubt(id);
    }
    const [m,id]=k.split('/'),rule=access[m];
    if(m==='la' && rule)return !rule.has(id);
    if(!['00','03'].includes(m))return false;
    return !rule||(!rule.alle&&!(id==='path'?rule.aktiv:rule.erlaubt(m==='03'&&id==='exam'?'A14':id.slice(0,3))));
  }
  function compare(dst,doc,legacy,access){
    const a=dst.fields,b=doc.fields,deleted=new Set(doc.deleted);
    const einzeln=access?.bereich && access.bereich!=='lk';
    const relevant=k=>legacy?k.startsWith('01/')||['extras/L06','extras/L07'].includes(k):
      doc.scope!=='marken'||(einzeln?k.endsWith('/done'):isMark(k));
    const counts={same:0,local:0,file:0,different:0,deleted:0,unknown:0,locked:0};
    const units=new Map(),skip=new Set();
    for(const k of union(Object.keys(a),[...Object.keys(b),...deleted]).filter(relevant).sort()){
      const type=deleted.has(k)?'deleted':!own(a,k)?'file':!own(b,k)?'local':eq(a[k],b[k])?'same':'different';
      counts[type]++;
      if(locked(k,access)){counts.locked++;skip.add(k)}
      if([reward,fresh,'01/visited'].includes(k)||design(k)){
        if(deleted.has(k))counts.unknown++;
        continue;
      }
      const id=einzeln?k:unit(k);
      if(!units.has(id))units.set(id,{id,keys:[],conflict:false,complete:false});
      const u=units.get(id);
      u.keys.push(k);
      const extendsList=type==='different'&&Array.isArray(a[k])&&k.endsWith('/values')&&
        a[k].slice(0,b[k].length).every((v,i)=>eq(v,b[k][i]));
      if(type==='different'&&!extendsList||type==='deleted'&&own(a,k))u.conflict=true;
    }
    const conflicts=[];
    for(const u of units.values()){
      const hasLocal=u.keys.some(k=>own(a,k)),hasFile=u.keys.some(k=>own(b,k));
      // Eine abgegebene Fassung darf nie fremde Entwürfe, Zeiten oder BE erhalten.
      if(!einzeln&&exam(u.id)&&hasLocal&&hasFile){
        const submitted=k=>k.endsWith('/done')||k.startsWith('02/submitted/');
        const bound=u.keys.some(k=>submitted(k)&&(a[k]===true||b[k]===true));
        const differs=u.keys.some(k=>!eq(a[k],b[k]));
        if(bound&&differs)u.conflict=true;
        u.complete=bound&&u.conflict;
      }
      u.rest=u.keys.some(k=>skip.has(k))&&hasLocal;
      if(u.conflict&&!u.rest)conflicts.push(u);
    }
    return {a,b,deleted,units,counts,conflicts,skip};
  }
  function choose(c,decisions,verified,style){
    const {a,b,deleted,units}=c,next={...a},incoming=verified.fields;
    const valid=new Set(c.conflicts.map(u=>u.id));
    for(const [id,v] of Object.entries(decisions))assert(valid.has(id)&&['local','file'].includes(v),'Auswahl nicht mehr gültig.');
    for(const u of units.values()){
      if(u.rest||(u.conflict&&decisions[u.id]!=='file'))continue;
      if(!u.keys.some(k=>own(b,k)||deleted.has(k)))continue;
      // Nur bei ausdrücklich gewähltem Wechsel des ganzen Versuchs ersetzen.
      if(u.complete)for(const k of u.keys)delete next[k];
      const changed=u.keys.some(k=>{
        if(proof(k))return false;
        if(deleted.has(k))return own(a,k);
        if(!own(b,k))return false;
        if(k.endsWith('/values')&&Array.isArray(a[k]))return b[k].some((v,i)=>!eq(v,a[k][i]));
        return !eq(a[k],b[k]);
      });
      if(changed)for(const k of u.keys)if(proof(k))delete next[k];
      for(const k of u.keys){
        if(deleted.has(k)){delete next[k];continue}
        if(!own(b,k))continue;
        if(group(k)&&!own(incoming,k))continue;
        if(k.endsWith('/values')&&Array.isArray(a[k])&&b[k].length<a[k].length){
          // Ein kürzerer Entwurf enthält keinen Löschauftrag für die restlichen Positionen.
          next[k]=[...b[k],...a[k].slice(b[k].length)];
        }else if(own(incoming,k))next[k]=incoming[k];
        else if(proof(k)&&!eq(a[k],b[k]))delete next[k];
      }
      // Eine Löschung des Nachweises darf keinen lokalen Klick rekonstruieren.
      for(const k of u.keys)if(deleted.has(k)){
        const prefix=k.slice(0,k.lastIndexOf('/')+1);
        if(k.endsWith('/binding')&&next[prefix+'checked']===true)next[prefix+'checked']=false;
        if(k.endsWith('/result')&&next[prefix+'checked'])next[prefix+'checked']=null;
      }
    }
    if(own(b,'01/visited'))next['01/visited']=union(a['01/visited'],b['01/visited']);
    const local=a[reward]||[],added=incoming[reward]||[];
    if(own(incoming,reward))next[reward]=union(local,added);
    const parent=id=>({Kat:'W04',Capi:'W12'})[id]||id;
    const unread=a[fresh]||[],more=incoming[fresh]||[];
    if(own(a,fresh)||own(incoming,fresh)&&(!verified.quarantine.length||added.length))
      next[fresh]=union(unread.filter(id=>!added.includes(parent(id))||more.includes(id)),more.filter(id=>!local.includes(parent(id))));
    if(style)for(const k of Object.keys(incoming).filter(design))next[k]=incoming[k];
    return next;
  }
  function evaluate(dst,doc,legacy,access,decisions,style){
    const c=compare(dst,doc,legacy,access),file=verify(doc);
    const candidate=choose(c,decisions,file,style);
    const check=verify({...dst,fields:candidate});
    const next=check.fields;
    // Wie beim Bearbeiten im Modul gilt eine Selbstkontrolle nur für die zugehörige Fassung.
    const all=union(Object.keys(c.a),Object.keys(candidate));
    const changed=new Set(all.filter(k=>!eq(candidate[k],c.a[k])).map(unit));
    const taskGroup=new Map(groupTasks.flatMap((tasks,i)=>tasks.map(t=>[t,'extras/L'+String(i+1).padStart(2,'0')])));
    const edits=new Set(),fileDiff=new Set();
    for(const k of union(all,Object.keys(c.b))){
      const [m,id,f]=k.split('/'),g=taskGroup.get(m+'/'+id+'/');
      if(!g||['marked','revealed','hints'].includes(f))continue;
      if(!eq(candidate[k],c.a[k]))edits.add(g);
      if(!eq(candidate[k],c.b[k]))fileDiff.add(g);
    }
    for(const g of new Set(taskGroup.values())){
      if(locked(g,access))continue;
      if(!edits.has(g)&&!changed.has(g)){
        if(own(c.a,g))next[g]=c.a[g];else delete next[g];
      }else if(next[g]===true&&(file.fields[g]!==true||fileDiff.has(g))){
        delete next[g];check.invalidGroups.push(g);
      }
    }
    // Lokale, bereits ruhende Inhalte und lokale Erwerbungen nie durch eine Prüfung bereinigen.
    for(const k of union(Object.keys(candidate),Object.keys(next))){
      if([reward,fresh,choice].includes(k)||locked(k,access)&&own(c.a,k)||proof(k)&&!changed.has(unit(k))){
        if(own(candidate,k))next[k]=candidate[k];else delete next[k];
      }
    }
    const changes={added:[],updated:[],removed:[]};
    for(const k of union(Object.keys(c.a),Object.keys(next)))if(!eq(c.a[k],next[k]))
      changes[!own(c.a,k)?'added':!own(next,k)?'removed':'updated'].push(k);
    const open=c.conflicts.filter(u=>!own(decisions,u.id)).length;
    const active=g=>edits.has(g)||changed.has(g)||own(c.b,g);
    return {next,changes,counts:c.counts,conflicts:c.conflicts,open,local:c.a,
      invalid:union(file.invalidGroups,check.invalidGroups).filter(k=>active(k)&&!locked(k,access)).length,
      retry:check.retry.filter(k=>!locked(k,access)),held:file.quarantine.length>0,
      groups:[...new Set(taskGroup.values())].filter(k=>!locked(k,access)&&next[k]===true&&!check.invalidGroups.includes(k)).length,
      recognized:(file.fields[reward]||[]).filter(id=>dst.held?.includes(id)),
      added:(next[reward]||[]).filter(id=>!(c.a[reward]||[]).includes(id)).length};
  }
  // Unabhängige Einzelfelder ohne LK-Prüfnachweise, Gruppen oder Belohnungen.
  function bereich(dst,doc,access,decisions){
    const c=compare(dst,doc,false,access),next={...c.a};
    const changes={added:[],updated:[],removed:[]};
    const valid=new Set(c.conflicts.map(u=>u.id));
    for(const [k,v] of Object.entries(decisions))
      assert(valid.has(k)&&['local','file'].includes(v),'Auswahl nicht mehr gültig.');
    for(const [k,v] of Object.entries(c.b)){
      if(eq(c.a[k],v))continue;
      if(own(c.a,k) && (!valid.has(k)||decisions[k]!=='file'))continue;
      next[k]=v;
      changes[own(c.a,k)?'updated':'added'].push(k);
    }
    const open=c.conflicts.filter(u=>!own(decisions,u.id)).length;
    return {next,changes,counts:c.counts,conflicts:c.conflicts,open,local:c.a,
      invalid:0,retry:[],held:false,groups:0,recognized:[],added:0};
  }
  return Object.freeze({compare,evaluate,locked,bereich});
})();
