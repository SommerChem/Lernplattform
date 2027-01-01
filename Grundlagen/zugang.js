// Derselbe Freigabeentscheid für Themenstart, Übersicht und spätere Kapitel.
const grundlagen = (() => {
  'use strict';
  if (window.SommerChemBereiche && SommerChemBereiche.aktiv !== 'lk') return;
  const nummer = '00';
  const ids = Array.from({length:21}, (_,i) => 'B' + String(i+1).padStart(2,'0'));
  // Nur abgenommene Dateien mit ihren tatsächlichen Aufgaben-IDs und Phasen eintragen.
  const aufgaben = (id,n) => new Map(Array.from({length:n},(_,i)=>[id+'-'+String(i+1).padStart(2,'0'),'ueben']));
  const bestand = new Map([['B21', aufgaben('B21',10)],['B20', aufgaben('B20',14)],['B19', aufgaben('B19',12)],['B18', aufgaben('B18',8)],['B17', aufgaben('B17',12)],['B16', aufgaben('B16',8)],['B15', aufgaben('B15',10)],['B14', aufgaben('B14',14)],['B13', aufgaben('B13',14)],['B12', aufgaben('B12',10)],['B01', aufgaben('B01',8)],['B02', aufgaben('B02',12)],['B03', aufgaben('B03',12)],['B04', aufgaben('B04',20)],['B05', aufgaben('B05',15)],['B06', aufgaben('B06',16)],['B07', aufgaben('B07',18)],['B08', aufgaben('B08',15)],['B09', aufgaben('B09',20)],['B10', aufgaben('B10',15)],['B11', aufgaben('B11',15)]]);
  const basis = new URL('.',document.currentScript.src);
  const prefix = 'chemie-lk-2028:' + basis.pathname + 'grundlagen:v1:';
  const bereit = typeof kurszugang === 'undefined' ? Promise.resolve({aktiv:false})
    : kurszugang.fuer(nummer,[...ids,'lernzettel']);
  const cache = new Map();
  function warnen() {
    const meldung = document.getElementById('speicher');
    if (meldung) meldung.hidden = false;
  }
  function lesen(key) {
    if (cache.has(key)) return cache.get(key);
    try {
      const wert = localStorage.getItem(prefix+key);
      if (wert !== null) return JSON.parse(wert);
    } catch { warnen(); }
    return cache.get(key);
  }
  function sichern(key,wert) {
    cache.set(key,wert);
    try { window.lkSchreibspeicher().setItem(prefix+key,JSON.stringify(wert)); cache.delete(key); }
    catch { warnen(); }
  }
  // Nur bekannte Ursprünge, Phasen und erreichbare Schritte. Keine Rücksprung-URL.
  const gruppen = {
    traeger:['Welche Teilchen transportieren Ladung? Vergleiche die Lösung mit einer Salzschmelze.','B12-05'],
    hydroxid:['Wie viele OH⁻ je Formeleinheit? Übe das Zählen, den Faktor am Chlorid und dann den Säurebedarf.','B03-07 B06-16 B08-09'],
    wasser:['Auf welches Volumen füllst du auf?','B07-12 B07-13'],
    sauer:['Transfer · Zwei saure Beiträge. Addiere zuerst die Stoffmengen wie beim Salzmischen. Deute erst danach den pH.','B07-15 B11-15'],
    gleichung:['Welche Gleichung fehlt?','B04-20'],
    volumen:['Welches Volumen brauchst du?','B07-09'],
    faktor:['Welcher Faktor gilt in welcher Richtung?','B08-09 B08-10'],
    rest:['Was bleibt? Vergleiche Äquivalenz, Säure- und Basenüberschuss.','B09-11 B09-15 B09-16']
  };
  const ausgang = new Map();
  function quelle(datei,phase,aufgaben,themen) {
    for(const id of aufgaben.split(' ')) ausgang.set(id,{datei,phase,themen:themen.split(' ')});
  }
  quelle('ph','ueben','sb2-ph-1','wasser sauer');
  quelle('ph','ueben','sb2-ph-2','hydroxid');
  quelle('ph','ueben','sb4-ph','hydroxid wasser');
  quelle('ph','vertiefen','h4','wasser sauer');
  quelle('neutralisation','ueben','sb2-neutralisation-1 sb4-neutralisation','gleichung faktor');
  quelle('neutralisation','ueben','sb2-neutralisation-2','volumen faktor');
  quelle('neutralisation','ueben','sb2-neutralisation-3','rest');
  quelle('neutralisation','vertiefen','sb3-neutralisation-transfer','gleichung volumen faktor rest');
  quelle('neutralisation','vertiefen','sb2-neutralisation-4','faktor');
  quelle('massanalyse','ueben','sb2-massanalyse-1','volumen');
  quelle('massanalyse','ueben','sb4-massanalyse','gleichung volumen faktor');
  quelle('massanalyse','vertiefen','sb3-massanalyse-transfer','volumen faktor');
  quelle('titration','ueben','t2 sb4-titration','volumen faktor');
  quelle('titration','ueben','sb51-titration-ueberschuss','volumen rest');
  quelle('titration','vertiefen','t4','gleichung faktor');
  quelle('leitfaehigkeit','ueben','sb2-leitfaehigkeit-1','traeger');
  quelle('leitfaehigkeit','ueben','sb2-leitfaehigkeit-2 sb4-leitfaehigkeit','gleichung volumen faktor');
  quelle('leitfaehigkeit','vertiefen','sb2-leitfaehigkeit-4','rest');
  const lokal = new Map([
    ['D1','B02-06 B02-09'],['D2','B03-07 B03-09'],['D3','B04-08 B04-17 B04-12'],
    ['D4','B05-04'],['D5','B06-06'],['D6','B07-12 B07-13 B07-14'],
    ['D7','B08-05 B08-06'],['D8','B09-08 B09-20 B11-11'],['D9','B10-06 B10-04'],
    ['D10','B01-07'],
    ['D11','B12-05 B15-10'],
    ['D12','B13-10 B14-06'],
    ['D13','B16-04 B16-08'],
    ['D14','B17-10 B18-05'],
    ['D15','B19-02 B21-02'],
    ['D16','B20-14'],
    ['bilanzweg','B03-07 B04-05 B04-08 B04-17'],
    ['blatt1','B02-06 B03-09 B04-17'],['blatt2','B05-04 B06-06 B07-08 B07-09 B07-12'],
    ['blatt5','B17-10 B18-05 B19-12 B20-14 B21-02 B21-10'],
    ['blatt4','B01-04 B12-05 B13-10 B14-06 B15-10 B16-04 B16-08'],
    ['blatt3','B08-05 B08-06 B09-20 B10-06 B11-15']
  ]);
  async function routen() {
    const regel = await bereit;
    const sichtbar = id => regel.aktiv && ids.includes(id) && regel.erlaubt(id);
    const offen = id => sichtbar(id) && bestand.has(id);
    const seite = id => offen(id) ? id.toLowerCase()+'.html' : 'index.html';
    function ziel(id,aufgabe) {
      if (!offen(id)) return null;
      const phase = bestand.get(id).get(aufgabe);
      return phase ? {id,aufgabe,phase} : null;
    }
    function link(id,aufgabe,von) {
      const z = ziel(id,aufgabe);
      if (!z) return 'index.html';
      const params = new URLSearchParams();
      const start = von && von.modul === nummer && ziel(von.id,von.aufgabe);
      if (start && start.phase === von.phase) {
        params.set('modul',nummer);
        params.set('von',start.id);
        params.set('aufgabe',start.aufgabe);
        params.set('phase',start.phase);
      }
      return seite(id)+(params.size ? '?'+params : '')+'#'+z.aufgabe;
    }
    const blatt = regel.aktiv && regel.erlaubt('lernzettel');
    function schritte(von) {
      const s = ausgang.get(von);
      const liste = s ? s.themen.map(t=>gruppen[t][1]).join(' ') : lokal.get(von);
      if(!liste || (von.startsWith('blatt') && !blatt)) return [];
      const ok = liste.split(' ').filter(k=>ziel(k.slice(0,3),k));
      if(!['D11','D12','D14','D15'].includes(von) && von.startsWith('D') && ok[0]!==liste.split(' ')[0]) return [];
      return ok;
    }
    function hilfe(von,k) {
      if(!schritte(von).includes(k)) return '';
      const s=ausgang.get(von);
      const params=new URLSearchParams({start:von,phase:s?.phase || 'lesen'});
      return (s?'../Grundlagen/':'')+seite(k.slice(0,3))+'?'+params+'#'+k;
    }
    function rueckweg() {
      const p = new URLSearchParams(location.search);
      const start=p.get('start');
      if(start){
        const s=ausgang.get(start);
        if(!schritte(start).length || p.get('phase')!==(s?.phase || 'lesen')) return 'index.html';
        if(s) return '../SaeureBase/'+s.datei+'.html#'+start;
        return (start.startsWith('blatt')?'lernzettel':'index')+'.html#'+start;
      }
      const z = ziel(p.get('von'),p.get('aufgabe'));
      return z && p.get('modul') === nummer && z.phase === p.get('phase')
        ? link(z.id,z.aufgabe) : 'index.html';
    }
    // Zuerst mit verborgenem Inhalt laden. Erst bei positivem Ergebnis einblenden.
    function oeffnen(id) {
      if (!offen(id) || location.pathname !== new URL(seite(id),basis).pathname) return false;
      const z = ziel(id,location.hash.slice(1));
      if (!location.hash) return true;
      if (!z) return false;
      const el = document.getElementById(z.aufgabe);
      const pane = el?.closest('[data-pane]');
      if (pane?.dataset.pane !== z.phase) return false;
      document.querySelectorAll('[data-pane]').forEach(p => p.hidden = p !== pane);
      el.tabIndex = -1;
      queueMicrotask(() => { el.focus(); el.scrollIntoView({block:'start'}); });
      return true;
    }
    function speicher(id,aufgabe) {
      if (!ziel(id,aufgabe)) return null;
      const key = feld => {
        if (!/^(note|done|field[\w-]+)$/.test(feld)) throw new TypeError('Unbekanntes Feld');
        return aufgabe+':'+feld;
      };
      return {lesen:feld => lesen(key(feld)), sichern:(feld,wert) => sichern(key(feld),wert)};
    }
    return {blatt,schritte,hilfe,aufgaben:id=>offen(id)?[...bestand.get(id).keys()]:[],regel,sichtbar,offen,seite,link,rueckweg,oeffnen,speicher};
  }
  // Vor dem vorhandenen Phasenrouter die fehlenden Aufgabenanker ergänzen.
  function anschluss() {
    const datei=location.pathname.split('/').pop();
    const stellen=[];
    for(const [id,s] of ausgang) {
      if(datei!==s.datei+'.html') continue;
      const el=document.querySelector('[data-task="'+id+'"]');
      if(!el || el.closest('[data-pane]')?.dataset.pane!==s.phase) continue;
      if(!el.id && !document.getElementById(id)) el.id=id;
      if(el.id===id) stellen.push([el,s]);
    }
    routen().then(r=>{
      for(const [el,s] of stellen) {
        const d=document.createElement('details');
        d.className='print-hide grundhilfe';
        d.innerHTML='<summary>Grundlagen gezielt üben</summary>';
        for(const t of s.themen) {
          const [titel,kette]=gruppen[t];
          const p=document.createElement('p');
          p.append(titel+' ');
          for(const k of kette.split(' ')) {
            const href=r.hilfe(el.id,k);
            if(!href) continue;
            const a=document.createElement('a');
            a.href=href;
            a.textContent=k;
            if(p.children.length) p.append(' → ');
            p.append(a);
          }
          if(p.children.length){
            if(p.children.length<kette.split(' ').length) {
              p.firstChild.textContent={
                hydroxid:'Wie viele Ionen je Formeleinheit? ',wasser:'Verdünnung üben · ',
                sauer:'Gleichartige Beiträge mischen · ',faktor:'Welcher Faktor gilt? ',rest:'Verbrauch und Rest klären · '
              }[t] || titel+' ';
            }
            d.append(p);
          }
        }
        if(d.children.length>1) el.querySelector('h2')?.after(d);
      }
      function fokus(){
        const el=stellen.find(([e])=>'#'+e.id===location.hash)?.[0];
        if(el && !el.closest('[hidden]')) {
          el.tabIndex=-1;
          el.focus();
          el.scrollIntoView({block:'start'});
        }
      }
      if(document.readyState==='complete') fokus();
      else window.addEventListener('load',fokus,{once:true});
      window.addEventListener('hashchange',()=>queueMicrotask(fokus));
    });
  }
  if(document.currentScript.hasAttribute('data-anschluss')) anschluss();
  // Auch der Browserverlauf soll beim Zurückgehen die Ausgangsstelle kennen.
  document.addEventListener('click',event=>{
    const a=event.target.closest('a');
    if(!a || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const container=a.closest('.grundhilfe,.diagnose,#bilanzweg,.blatt');
    if(!container) return;
    const start=container.closest('[data-task],.diagnose,#bilanzweg,.blatt')?.id;
    if(!start || (!lokal.has(start) && !ausgang.has(start))) return;
    try { history.replaceState(history.state,'','#'+start); }
    catch { /* Bei eingeschränktem Verlauf bleibt der explizite Rücklink verfügbar. */ }
  });
  const tile = document.getElementById('modul00');
  if (tile) bereit.then(regel => {
    if (!regel.aktiv) {
      if (typeof kurszugang !== 'undefined') tile.querySelector('.sperrstatus').insertAdjacentHTML('afterbegin',kurszugang.schloss+' ');
      tile.tabIndex = -1;
      if (location.hash === '#modul00') tile.focus();
      return;
    }
    const a = document.createElement('a');
    a.id = tile.id;
    a.className = 'tile';
    a.href = 'Grundlagen/index.html';
    const p = document.createElement('p'), go = document.createElement('span');
    p.textContent = 'Übe Atombau, Bindungen und räumliche Strukturen oder arbeite mit Formeln, Gleichungen und Stoffmengen.';
    go.className = 'go';
    go.textContent = 'Übersicht öffnen →';
    a.append(tile.querySelector('.over'),tile.querySelector('h3'),p,go);
    tile.replaceWith(a);
    if (location.hash === '#modul00') a.focus();
  });
  return {routen,lesen,sichern};
})();
