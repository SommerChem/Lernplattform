(() => {
  'use strict';
  const gg = 'Chemisches Gleichgewicht', sb = 'Säure und Base', dc = 'Stofftrennung';
  const modul = SommerChemBereiche.register.lk.module['01'];
  // Nur freigegebene Angebote. Skriptpfade stammen ausschließlich aus diesem Katalog.
  const katalog = [
    {id:'gas',thema:gg,art:'Labor',name:'Gasgleichgewicht unter Druck',info:'Verändere das Volumen der Gasspritze und beobachte den Farbwechsel.',suche:'Le Chatelier NO2 N2O4',ziel:'Labor/index.html#le-chatelier'},
    {id:'ammoniak',thema:gg,art:'Animation',name:'Haber-Bosch-Verfahren',info:'Verfolge den Weg der Gase durch die Ammoniakanlage.',suche:'Synthese Kreislauf NH3',tag:'sc-haber-bosch',js:modul+'assets/js/haber-bosch.js'},
    {id:'ester',thema:gg,art:'Labor',name:'Veresterung',info:'Beobachte, wie sich aus Methansäure und Methanol ein Gleichgewicht einstellt.',suche:'Ester Hydrolyse',ziel:modul+'labor/ester.html'},
    {id:'konzentration',thema:gg,art:'Modell',name:'Konzentrationstabelle',info:'Verfolge die Stoffbilanz beim Estergleichgewicht Schritt für Schritt.',suche:'Massenwirkungsgesetz MWG Kc',tag:'sc-konzentration',js:modul+'assets/js/konzentration.js'},
    {id:'silberchlorid',thema:gg,art:'Labor',name:'Löslichkeit von Silberchlorid',info:'Prüfe, ob ein klares Filtrat noch Silberchlorid lösen kann.',suche:'AgCl Fällung Löslichkeitsprodukt Salz',ziel:'Labor/index.html#loeslichkeit'},
    {id:'ph-skala',thema:sb,art:'Modell',name:'pH-Skala',info:'Vergleiche zwei pH-Werte und die Konzentrationen der Oxoniumionen.',suche:'Logarithmus H3O',kapitel:'skala'},
    {id:'salz-versuch',thema:sb,art:'Modell',name:'Salzlösungen',info:'Untersuche, welche Ionen den pH-Wert der Lösung verändern.',suche:'Protolyse Hydrolyse',kapitel:'salzloesungen'},
    {id:'neutralisation-versuch',thema:sb,art:'Modell',name:'Neutralisation',info:'Bestimme im Teilchenmodell, wie viel Salzsäure mit Calciumhydroxid reagiert.',suche:'Lauge Stoffmenge',kapitel:'neutralisation'},
    {id:'puffer',thema:sb,art:'Labor',name:'Pufferwirkung',info:'Vergleiche die pH-Änderung nach Zugabe von Säure oder Lauge.',suche:'Pufferkapazität',ziel:'Labor/index.html#puffer'},
    {id:'titration',thema:sb,art:'Labor',name:'Säure-Base-Titration',info:'Gib Maßlösung hinzu und verfolge den Verlauf der Titrationskurve.',suche:'Äquivalenzpunkt pH',ziel:'Labor/index.html#titration'},
    {id:'versuch-3d',thema:sb,art:'Labor',name:'Titration in 3D',info:'Titriere Salzsäure oder Essigsäure und protokolliere deine Messwerte.',suche:'Bürette Natronlauge pH',js:'SaeureBase/titration-3d/start.js'},
    {id:'leitversuch',thema:sb,art:'Labor',name:'Leitfähigkeitstitration',info:'Ordne den Verlauf der Messkurve den beteiligten Ionen zu.',suche:'Konduktometrie Leitwert',kapitel:'leitfaehigkeit'},
    {id:'dc-leitversuch',thema:dc,art:'Labor',name:'Dünnschichtchromatografie',info:'Trenne die Farbstoffe eines Universalindikators und werte die Platte aus.',suche:'DC Rf Chromatographie Laufmittel',kapitel:'chromatografie'}
  ];
  const el = (tag,text) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    return node;
  };
  const q = s => document.querySelector(s);
  const params = new URLSearchParams(location.search);
  const von = params.get('von'), back = q('.rueckweg');
  const sammlung = q('#sammlung'), versuch = q('#versuch');
  const eintrag = katalog.find(e => e.id === params.get('modell'));
  if (eintrag && !eintrag.ziel) {
    params.delete('modell');
    back.href = 'bibliothek.html' + (params.size ? '?' + params : '');
    back.textContent = '← Modelle und Labore';
    sammlung.remove();
    versuch.hidden = false;
    document.title = eintrag.name + ' · SommerChem';
    const host = el(eintrag.tag || 'div');
    host.id = eintrag.id;
    versuch.append(el('h1',eintrag.name),host);
    const script = el('script');
    script.src = eintrag.js || 'SaeureBase/' + eintrag.id + '.js';
    script.onerror = () => { host.textContent = 'Laden fehlgeschlagen. Bitte lade die Seite neu.'; };
    script.onload = () => {
      // Die eingebetteten Leitversuche verweisen normalerweise auf das umgebende Kapitel.
      if (eintrag.kapitel) for (const link of host.shadowRoot.querySelectorAll('.links a[href^="#"]')) {
        link.href = 'SaeureBase/' + eintrag.kapitel + '.html' + link.hash;
      }
    };
    document.head.append(script);
    return;
  }
  if (von && Object.hasOwn(SommerChemBereiche.register,von)) {
    back.href = 'index.html?bereich=' + encodeURIComponent(von);
    back.textContent = '← ' + SommerChemBereiche.register[von].titel;
  }
  const input = q('.b-suche input'), select = q('.b-filter select'), gruppe = q('.b-filter [role=group]');
  const liste = q('#ergebnisse'), reset = q('.b-info button');
  const themen = [...new Set(katalog.map(e => e.thema))];
  const arten = {Labor:'Labore',Modell:'Modelle',Animation:'Animationen'};
  for (const thema of themen) select.append(new Option(thema,thema));
  input.value = (params.get('q') || '').slice(0,100);
  if (themen.includes(params.get('thema'))) select.value = params.get('thema');
  let art = Object.hasOwn(arten,params.get('art')) ? params.get('art') : '';
  for (const [wert,name] of Object.entries({'':'Alle',...arten})) {
    const b = el('button',name);
    b.value = wert;
    b.onclick = () => { art = wert; zeigen(); };
    gruppe.append(b);
  }
  const symbole = {
    Labor:'M8 3h8M9 3v7L3 20q0 1 1 1h16q1 0 1-1l-6-10V3M6 15q3-2 6 0t6 0',
    Animation:'M8 5v14l11-7z',
    Modell:'M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10'
  };
  const norm = s => s.toLowerCase().replaceAll('₂','2').replaceAll('₃','3').replaceAll('₄','4').replaceAll('ß','ss').normalize('NFD').replace(/\p{M}/gu,'').replace(/[^a-z0-9]+/g,' ').trim();
  function zeigen() {
    const filter = new URLSearchParams();
    if (von && Object.hasOwn(SommerChemBereiche.register,von)) filter.set('von',von);
    if (art) filter.set('art',art);
    if (select.value) filter.set('thema',select.value);
    if (input.value.trim()) filter.set('q',input.value.trim());
    const url = new URL(location.href);
    url.search = filter;
    if (url.href !== location.href && location.protocol !== 'file:') history.replaceState(null,'',url);
    for (const b of gruppe.children) b.setAttribute('aria-pressed',String(b.value === art));
    const worte = norm(input.value).split(' ');
    const treffer = katalog.filter(e => {
      const text = norm([e.name,e.thema,e.info,e.suche,e.art].join(' '));
      return (!art || art === e.art) && (!select.value || select.value === e.thema) && worte.every(w => text.includes(w));
    });
    q('.b-info span').textContent = treffer.length + ' von ' + katalog.length + ' Angeboten';
    reset.hidden = !(art || select.value || input.value);
    liste.replaceChildren();
    if (!treffer.length) liste.append(el('p','Keine Treffer. Versuche ein anderes Stichwort oder setze die Filter zurück.'));
    for (const thema of themen) {
      const auswahl = treffer.filter(e => e.thema === thema);
      if (!auswahl.length) continue;
      const block = el('section');
      block.append(el('h2',thema));
      for (const e of auswahl) {
        const a = el('a'), ziel = new URL(e.ziel || 'bibliothek.html',location.href);
        ziel.search = filter;
        if (e.ziel) ziel.searchParams.set('aus','bibliothek');
        else ziel.searchParams.set('modell',e.id);
        a.href = ziel.href;
        const icon = el('span'), text = el('span');
        icon.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.7"><path d="'+symbole[e.art]+'"/></svg>';
        text.append(el('strong',e.name),el('small',e.info));
        a.append(icon,text,el('b',e.art),el('i','→'));
        block.append(a);
      }
      liste.append(block);
    }
  }
  input.oninput = select.onchange = zeigen;
  reset.onclick = () => { art = select.value = input.value = ''; zeigen(); input.focus(); };
  zeigen();
})();
