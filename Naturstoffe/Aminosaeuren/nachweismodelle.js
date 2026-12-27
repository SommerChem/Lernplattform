'use strict';

(() => {
  const bindung = [
    ['Aminoende · –NH₃⁺','R–NH₃⁺',0,1,'Vier Bindungen am N lassen hier kein freies Elektronenpaar übrig.'],
    ['Aminoende · –NH₂','R–NH₂',1,0,'Am neutralen Aminoende kann ein freies Paar am N zur Bindung beitragen.'],
    ['Peptidgruppe · –NH–','R–C(=O)–NH–R′',0,2,'Das Elektronenpaar am neutralen Amid-N ist delokalisiert. Diese Form wird hier nicht als N-Donor eingesetzt.'],
    ['Peptidgruppe · –N⁻–','R–C(=O)–N⁻–R′',1,0,'Nach der Protonenabgabe kann ein Elektronenpaar des Amid-N zur Bindung beitragen. Die gezeigte Grenzform lokalisiert die Ladung am N.']
  ];
  const farben = {
    o:['○','fast farblos','#e8f4fc'], b:['●','blau','#4cb8ff'], n:['◆','blauviolett','#8985fc'],
    y:['▲','gelb','#ffcf4a'], v:['★','violett','#c26be4']
  };
  const proben = [
    ['Glycin','n','b'],['Gly–Gly','n','b'],['Prolin','y','b'],['Albumin','n','v'],
    ['Albumin · denaturiert, löslich','n','v'],['Gly–Gly · vollständig hydrolysiert','n','b'],
    ['Kochsalzlösung','o','b'],['Wasser','o','b']
  ];
  function schema(i,art){
    const [name,form,aktiv]=bindung[i], innen=i>=2;
    const label=art===0?'Elektronenpaare am N':aktiv?(art===1?'N → Cu':'N – Cu'):i===0?'Kein freies Paar':'Paar delokalisiert';
    const kontakt=aktiv && art>0;
    const xy=(x,y,s)=>`<text x="${x}" y="${y}">${s}</text>`;
    const linien=d=>`<path d="${d}" stroke="currentColor" fill="none" stroke-width="2"/>`;
    const paar=(x,y)=>`<g class="nw-paar" fill="#ffda86"><circle cx="${x}" cy="${y-4}" r="2.7"/><circle cx="${x}" cy="${y+4}" r="2.7"/></g>`;
    return `<figure class="pep-plate"><div class="pep-title">${form}</div>
      <svg viewBox="0 0 292 160" role="img" aria-label="${form} · ${label} · Ausschnitt mit Cu(II)">
      ${innen?xy(20,86,'R')+linien('M32 80H55 M63 68V42 M69 68V42 M79 80H115')+xy(66,86,'C')+xy(66,35,'O'):xy(66,86,'R')+linien('M79 80H115')}
      ${xy(128,86,'N')}${linien('M128 92V116')}${xy(128,134,innen?'R′':'H')}
      ${i!==3?linien('M128 67V43')+xy(128,35,'H'):paar(128,52)}
      ${i===0?linien('M140 80H168')+xy(181,86,'H')+xy(148,68,'+') : i===3?xy(148,64,'−'):''}
      ${kontakt?`<g stroke="#86f3d9" stroke-width="3" fill="none"><path class="nw-kontakt" d="M142 80H218"/>${art===1?'<path class="nw-spitze" d="M207 73L218 80L207 87"/>':''}</g>`:i!==0?paar(151,80):''}
      <rect x="223" y="59" width="65" height="42" rx="14" fill="#294f68" stroke="#90d5ff"/>${xy(255,86,'Cu(II)')}
      </svg><figcaption><b>${label}</b> · ${kontakt?'Kontakt am N, übrige Liganden ausgeblendet.':i===2?'Punkte in einer Lewis-Grenzform.':'Nur Paare am N sind eingezeichnet.'}</figcaption></figure>`;
  }
  function reihe(i,b,panne){
    const blind=b?'b':'o',positiv=b?'v':'n';
    const signal=panne?blind:proben[i][b+1];
    const glaeser=[['Blindprobe','Wasser',blind],['Negativ',b?'Glycin':'Kochsalz',blind],
      ['Positiv',b?'Albumin':'Glycin',panne?blind:positiv],['Probe',proben[i][0],signal]];
    const urteil=panne?3:signal===blind?0:signal==='y'?2:1;
    const grund=panne?3:signal===blind?2:b?1:0;
    const info=panne?'Die Positivkontrolle bleibt bei der Blindfarbe. Wiederhole die Reihe mit geprüften Reagenzien und Bedingungen.':
      b?(signal==='v'?'Geeignete Peptidgruppen können Cu(II) koordinieren. Die Faltung oder Aktivität lässt sich so nicht prüfen.':'Kein typisches Violett. Auch blaue Cu-Komplexe sind möglich.'):
      signal==='y'?'Die sekundäre Aminofunktion von Prolin liefert hier ein anderes Farbprodukt.':
      signal==='n'?'Das passt zu zugänglichen primären Aminogruppen. Auch ein Peptid oder Protein kann solche Gruppen tragen.':'Kein sichtbarer Unterschied zur Blindprobe. Die Konzentration könnte auch zu klein sein.';
    const view=`<div class="nw-rack">${glaeser.map(([rolle,name,code])=>{
      const [zeichen,farbe,ton]=farben[code];
      return `<figure><b>${rolle}</b><svg viewBox="0 0 84 114" role="img" aria-label="${rolle} · ${name} · ${farbe}">
        <path d="M22 10V84A20 20 0 0 0 62 84V10 M16 9H68" fill="none" stroke="#deeffc" stroke-width="3" stroke-linecap="round"/>
        <path class="nw-fluid" d="M25 42Q42 47 59 42V84A17 17 0 0 1 25 84Z" fill="${ton}"/>
        <path d="M30 21V77" stroke="white" opacity=".55" stroke-width="3" stroke-linecap="round"/></svg>
        <figcaption><strong>${zeichen} ${farbe}</strong><span>${name}</span></figcaption></figure>`;
    }).join('')}</div>`;
    return [view,urteil,grund,info];
  }
  const gruppen=(fragen)=>fragen.map(([titel,...werte],k)=>`<fieldset><legend>${titel}</legend>${werte.map((v,j)=>`<label><input type="radio" name="nw${k}" value="${j}">${v}</label>`).join('')}</fieldset>`).join('');
  customElements.define('nachweis-labor',class extends HTMLElement {
    connectedCallback(){
      if(this.children.length || typeof SVGSVGElement==='undefined')return;
      const bind=this.dataset.kapitel==='A12',find=s=>this.querySelector(s);
      const buttons=(titel,werte)=>`<div class="pep-row" role="group" aria-label="${titel}">${werte.map((x,j)=>`<button class="btn" type="button" data-art="${j}">${x}</button>`).join('')}</div>`;
      this.innerHTML=`<div class="pep-row"><label>${bind?'Bindungsstelle':'Vergleichsprobe'}<select>${(bind?bindung:proben).map(([v],j)=>`<option value="${j}">${!bind&&j===5?"Gly–Gly · Hydrolysat":!bind&&j===4?"Albumin · denaturiert":v}</option>`).join('')}</select></label></div>
        ${bind?buttons('Schreibweise',['Elektronenpaare','Bindungspfeil','Bindungsstrich']):buttons('Reagenz',['Ninhydrin','Biuret'])+'<label class="nw-fault"><input type="checkbox">Reihe mit Panne</label>'}
        <div class="nw-scene" aria-live="polite"></div>
        <div class="dn-choice">${gruppen(bind?[
          ['1 · Bindung über dieses N im Modell?','Kein Kontakt','Kontakt möglich'],
          ['2 · Warum?','Ein Donorpaar steht bereit.','Vier N-Bindungen lassen kein Paar frei.','Das Paar ist am neutralen Amid delokalisiert.']
        ]:[
          ['1 · Wie lautet dein Urteil?','Wie die Blindprobe','Typische Zielfarbe','Gelbes Sonderprodukt','Reihe nicht verwertbar'],
          ['2 · Welche Begründung passt?','Farbstoffbildung mit einer Aminofunktion','Cu(II)-Koordination mit typischer Peptidfarbe','Kontrollen stimmen, kein sichtbares Signal gegenüber Wasser','Die Positivkontrolle versagt']
        ])}</div>
        <div class="pep-row"><button type="button" class="btn" data-nw-check>Auswertung prüfen</button><button type="button" class="btn" data-nw-reset>Zurücksetzen</button></div>
        <p class="feedback" role="status"></p><details><summary>Hilfe zur Entscheidung</summary><p>${bind?'Zähle die Bindungen am N. Beachte beim Amid die Nachbarschaft zur Carbonylgruppe. Vergleiche je zwei Formen derselben Stelle. Bei der Protonenabgabe bleibt das Elektronenpaar der N–H-Bindung am N.':'Prüfe zuerst Wasser, dann Negativ- und Positivkontrolle. Erwarte bei Ninhydrin für Glycin ◆ blauviolett, bei Biuret für Albumin ★ violett. Vergleiche die Probe erst danach mit dem Hintergrund.'}</p></details>`;
      const select=find('select'),panne=find('[type=checkbox]'),fb=find('.feedback');
      let art=0,antwort;
      const render=()=>{
        const i=+select.value;
        this.querySelectorAll('[data-art]').forEach(e=>e.setAttribute('aria-pressed',String(+e.dataset.art===art)));
        this.querySelectorAll('input[type=radio]').forEach(e=>e.checked=false);
        fb.textContent='';
        if(bind){
          antwort=bindung[i].slice(2);
          find('.nw-scene').innerHTML=`<div class="pep-grid">${schema(i,art)}<div><h3>${bindung[i][0]}</h3>
            <p>${!art?(i===3?'Zwei Paare sind am N eingezeichnet. Verfolge beim Umschalten das rechte Paar. Die negative Ladung gehört zur gezeigten Grenzform.':i===2?'Beachte die benachbarte C=O-Gruppe. Ist das eingezeichnete Paar genauso verfügbar wie am Aminoende?':'Zähle die Bindungen am N. Wo könnte ein Bindungspfeil beginnen?'):!antwort[0]?'Bei dieser Form bleibt der Kontakt über N im Modell aus. Wechsle zur anderen Protonierungsform.':art===1?'Der Pfeil beginnt am N. Beide Elektronen des gemeinsamen Bindungspaars stammen von dort. Kupfer bleibt in Stufe +II. Ein noch sichtbares Punktpaar ist an dieser Bindung nicht beteiligt.':'Der Strich stellt dasselbe gemeinsame Paar dar. Seine Herkunft ist nun nicht mehr ablesbar.'}</p>
            <p>Die Vorzeichen am Liganden gelten für die formale Zerlegung. Cu(II) nennt die Oxidationsstufe. Winkel und Gesamtladung sind offen.</p></div></div>`;
        }else{
          const [view,...rest]=reihe(i,art,panne.checked);antwort=rest;
          find('.nw-scene').innerHTML=`<p><b>${art?'Biuret · alkalisches Cu(II)-Reagenz':'Ninhydrin · nach dem Erwärmen'}</b> · Endfarben bei gleicher Ablesezeit</p><p>Prüfe zuerst die Kontrollen. Erwartet werden für Wasser und Negativkontrolle ${art?"● Blau":"○ fast farblos"}, für die Positivkontrolle ${art?"★ Violett":"◆ Blauviolett"}.</p>${view}`;
        }
      };
      this.addEventListener('change',e=>{if(e.target===select||e.target===panne){if(bind)art=0;render();}else fb.textContent='';});
      this.addEventListener('click',e=>{
        const b=e.target.closest('button');
        if(!b)return;
        if(b.hasAttribute('data-nw-check')){
          const a=find('[name=nw0]:checked'),g=find('[name=nw1]:checked');
          fb.textContent=!a||!g?'Wähle ein Urteil und eine Begründung.':
            +a.value!==antwort[0]?'Prüfe dein Urteil. '+(bind?'Vergleiche die Formen mit und ohne Proton.':'Stimmt das Signal der Positivprobe? Vergleiche dann die Farben.'):
            +g.value!==antwort[1]?'Prüfe deine Begründung. '+(bind?'Unterscheide ein fehlendes von einem delokalisierten Paar.':'Welche Kontrollfarbe und welche Reaktion sind hier entscheidend?'):'Richtig. '+antwort[2];
          return;
        }
        if(b.hasAttribute('data-nw-reset')){select.value=bind?'1':'0';if(panne)panne.checked=false;art=0;find('details').open=false;}
        else art=+b.dataset.art;
        render();
      });
      select.value=bind?'1':'0';render();
      const alt=this.parentElement.querySelector('.nw-fallback');
      if(alt&&find('svg'))alt.open=false;
    }
  });
})();
