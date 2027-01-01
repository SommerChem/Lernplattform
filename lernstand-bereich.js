// Fachfelder der weiteren Bereiche. Nur registrierte IDs gelangen in den Speicher.
// Der Gruppenfilter betrifft die Anzeige, niemals die Identität eines Feldes.
window.SommerChemVertrag = (bereich, basis, katalog) => {
  'use strict';
  const {assert,own,readJSON,json} = LKVertrag;
  const eintrag = SommerChemBereiche.register[bereich];
  assert(bereich === SommerChemBereiche.aktiv && bereich !== 'lk' && eintrag, 'Unbekannter Lernbereich.');
  const prefix = 'sommerchem:' + basis + bereich + ':';
  const auftrag = prefix + 'lernauftraege:v1:', fach = prefix + 'fach:v1:';
  const keys = Object.create(null), regeln = new Map();
  function feld(key, name, test) {
    assert(!own(keys,key) && key.length <= 160, 'Ungültige Feldkennung.');
    keys[key] = name;
    regeln.set(key,test);
  }
  const text = v => typeof v === 'string' && v.length <= 16000;
  const bool = v => typeof v === 'boolean';
  for (const a of katalog.auftraege.filter(a=>a.bereich === bereich)) {
    for (const t of a.aufgaben) {
      const key = LKAuftragModell.key(a,t);
      feld(key+'answer',auftrag+key+'answer',v=>text(v) &&
        (t.typ !== 'auswahl' || v === '' || t.optionen.some(o=>o.id === v)));
      feld(key+'done',auftrag+key+'done',bool);
    }
  }
  // Einträge im Bereichsregister wie Modul/Aufgabe/Feld mit dem Typ text oder bool.
  for (const [k,typ] of Object.entries(eintrag.felder || {})) {
    assert(/^[a-zA-Z0-9_-]+\/[a-zA-Z0-9_-]+\/[a-zA-Z0-9_-]+$/.test(k) &&
      !/^(la|sc|design|extras|original)\//.test(k) && eintrag.module.some(m=>m.id === k.split('/')[0]) && ['text','bool'].includes(typ),'Ungültiges Fachfeld.');
    feld(k,fach+k,typ === 'text' ? text : bool);
  }
  function pruefen(k,v) {
    assert(regeln.has(k),'Unbekannte Aufgabe oder unbekanntes Feld · '+k+'. Prüfe den Fach- und Auftragskatalog.');
    assert(regeln.get(k)(v),'Ungültiger Wert bei '+k+'. Der vorhandene Stand bleibt erhalten.');
  }
  const content = bereich + '-v1';
  function decode(doc) {
    assert(doc.contentVersion === content && ['voll','marken'].includes(doc.scope) &&
      Object.keys(doc).every(k=>['formatVersion','platformVersion','contentVersion','fields','deleted','scope'].includes(k)) &&
      doc.fields && typeof doc.fields === 'object' && !Array.isArray(doc.fields) &&
      Array.isArray(doc.deleted) && !doc.deleted.length, 'Ungültige oder unvollständige Bereichssicherung.');
    for (const [k,v] of Object.entries(doc.fields)) {
      pruefen(k,v);
      assert(doc.scope === 'voll' || isMark(k),'Unerwartete Antwort in der Teilsicherung.');
    }
    return doc;
  }
  const isMark = k => k.endsWith('/done') && regeln.get(k) === bool;
  function current(raw) {
    const fields = {};
    for (const [key,name] of Object.entries(keys)) {
      if (own(raw,name)) fields[key] = readJSON(raw[name]);
    }
    return decode({formatVersion:2,platformVersion:'7.0d',contentVersion:content,scope:'voll',fields,deleted:[]});
  }
  function encode(fields) {
    return Object.fromEntries(Object.entries(fields).map(([k,v])=>{
      pruefen(k,v);
      return [keys[k],json(v)];
    }));
  }
  return {keys,prefixes:[auftrag,fach],journal:prefix+'transfer:v1:journal',pruefen,decode,current,encode,isMark};
};
