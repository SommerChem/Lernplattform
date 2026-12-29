'use strict';

(()=>{
  const line=(x,y,u,v,c='',w=2)=>`<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" class="${c}" stroke="currentColor" stroke-width="${w}" stroke-linecap="round"/>`;
  const atom=(x,y,v,c='')=>`<text class="${c}" x="${x}" y="${y+5}">${v}</text>`;
  const svg=(h,label,body)=>`<svg viewBox="0 0 308 ${h}" role="img" aria-label="${label}">${body}</svg>`;
  const gold='pep-gold',mint='pep-lime',small='pep-label';
  const carbonyl=(x,y)=>line(x-3,y-12,x-3,y-38)+line(x+3,y-12,x+3,y-38)+atom(x,y-50,'O');
  const box=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" stroke="#8bf4cf" stroke-dasharray="4 3" fill="#8bf4cf" fill-opacity=".08"/>`;
  // Nur Bilanzbilder. Der zweite Schritt hebt intakte Bindungen hervor.
  function free(mark){
    const c=mark?gold:'',d=mark?mint:'';
    return svg(174,'Glycin und Alanin. Das OH von Gly und ein H am Amino-N von Ala liefern formal Wasser.',
      atom(48,69,'H₂N')+line(67,69,101,69)+atom(121,69,'CH₂')+line(141,69,175,69)+atom(186,69,'C',d)+carbonyl(186,69)+line(197,69,228,69,c)+atom(245,69,'OH',c)+
      atom(21,93,'+')+atom(44,118,'H',c)+line(55,118,84,118,c)+atom(95,118,'N',d)+line(95,130,95,148)+atom(95,159,'H')+
      line(107,118,141,118)+atom(158,118,'CH')+line(158,130,158,148)+atom(158,159,'CH₃')+line(176,118,212,118)+atom(240,118,'COOH'));
  }
  function peptide(mark){
    const c=mark?mint:'',d=mark?gold:'';
    return svg(182,'Gly–Ala und Wasser. Bindung vom Gly-Carbonyl-C zum Ala-N, Peptidgruppe C(O)NH.',
      (mark?box(103,7,92,124):'')+atom(23,69,'H₂N')+line(42,69,54,69)+atom(74,69,'CH₂')+line(94,69,110,69)+atom(121,69,'C',c)+carbonyl(121,69)+line(132,69,165,69,c,mark?4:2)+atom(177,69,'N',c)+line(177,81,177,106)+atom(177,118,'H')+
      line(189,69,205,69)+atom(222,69,'CH')+line(222,81,222,106)+atom(222,118,'CH₃')+line(239,69,250,69)+atom(278,69,'COOH')+
      atom(67,158,'+')+atom(111,158,'H',d)+line(122,158,142,158,d)+atom(154,158,'O',d)+line(166,158,186,158,d)+atom(197,158,'H',d));
  }
  function resonance(ionic,arrows){
    const pair=(x,y,h=false)=>line(x,y,x+(h?10:0),y+(h?0:10),gold,2.7);
    const arrow=(path,head)=>`<path d="${path}" fill="none" stroke="#8bf4cf" stroke-width="2.1"/><path d="${head}Z" fill="#8bf4cf"/>`;
    return svg(173,ionic?'Grenzform mit O minus und drei freien Paaren, N plus ohne freies Paar, C=N.':'Neutrale Grenzform mit zwei freien Paaren an O und einem an N. C=O.'+(arrows?' Pfeile vom N-Paar in C–N und von der π-Bindung zu O.':''),
      atom(30,132,'H₂N')+line(49,132,62,132)+atom(82,132,'CH₂')+line(96,121,116,94)+
      atom(124,85,'C')+atom(124,32,'O')+pair(119,16,true)+pair(108,27)+
      (ionic?line(124,44,124,73)+pair(140,27)+atom(154,24,'−',gold):line(121,44,121,73)+line(127,44,127,73))+
      (ionic?line(136,82,174,82)+line(136,88,174,88)+atom(185,65,'+',gold):line(136,85,174,85)+pair(181,67,true))+
      atom(186,85,'N')+line(186,97,186,136)+atom(186,148,'H')+line(195,79,215,56)+atom(229,45,'CH')+
      line(229,33,229,24)+atom(229,13,'CH₃')+line(246,45,251,45)+atom(279,45,'COOH')+
      (!ionic&&arrows?arrow('M127 58 Q166 48 137 36','M133 34 L143 34 L139 42')+arrow('M186 67 Q160 48 154 79','M153 84 L150 74 L159 76'):''));
  }
  const opts=(list,val)=>list.map(([k,label])=>`<option value="${k}"${k===val?' selected':''}>${label}</option>`).join('');
  const key=(k,text,extra='')=>`<button type="button" data-do="${k}" ${extra}>${text}</button>`;
  const names={Gly:'Glycin',Ala:'Alanin',Glu:'Glutaminsäure',Lys:'Lysin'};
  const base=(ph,pk)=>1/(1+10**(pk-ph));
  const sign=z=>z>0?'+'+z:String(z).replace('-','−');
  const dec=(x,n=2)=>x.toFixed(n).replace('.',',').replace('-','−');
  // Jede Stelle wird einzeln bilanziert. Bei Gleichstand beginnt die Ansicht mit der protonierten Form.
  function build(seq,ph,removed=0){
    const groups=[];
    function group(name,pk,basic,acid,anion){
      const frac=base(ph,pk),proton=ph<pk||(ph===pk&&!(removed&(1<<groups.length)));
      const item={name,pk,form:proton?acid:anion,z:Number(basic)-Number(!proton),mean:Number(basic)-frac,other:ph===pk?(proton?anion:acid):''};
      groups.push(item);return item;
    }
    const n=group('N-Ende',8,true,'NH₃⁺','NH₂');
    const side=seq.map((r,i)=>{
      const label=(i+1)+' · '+r;
      if(r==='Glu')return 'CH₂–CH₂–'+group(label,4.25,false,'COOH','COO⁻').form;
      if(r==='Lys')return '(CH₂)₄–'+group(label,10.4,true,'NH₃⁺','NH₂').form;
      return r==='Ala'?'CH₃':'H';
    });
    const c=group('C-Ende',3.67,false,'COOH','COO⁻');
    const z=groups.reduce((s,g)=>s+g.z,0),mean=groups.reduce((s,g)=>s+g.mean,0);
    const water=seq.length-1,seqText=seq.join('–');
    let body=atom(94,22,n.form,mint)+atom(207,22,'N-Ende',small)+line(94,35,94,53);
    seq.forEach((r,i)=>{
      const y=65+i*126;
      body+=atom(32,y,(i+1)+' · '+r,small)+atom(94,y,r==='Gly'?'CH₂':'CH');
      if(r!=='Gly')body+=line(112,y,143,y)+`<text x="151" y="${y+5}" style="text-anchor:start">${side[i]}</text>`;
      body+=line(94,y+12,94,y+30);
      if(i<water){
        body+=box(35,y+32,122,82)+atom(94,y+45,'C')+line(105,y+42,132,y+42)+line(105,y+48,132,y+48)+atom(144,y+45,'O')+
        line(94,y+57,94,y+77,mint,4)+atom(94,y+89,'N')+line(82,y+89,59,y+89)+atom(48,y+89,'H')+line(94,y+101,94,y+114)+
        atom(225,y+67,'Bindung '+(i+1)+'–'+(i+2),small+' '+mint);
      }else body+=atom(94,y+45,c.form,mint)+atom(207,y+45,'C-Ende',small);
    });
    const label=seqText+' von oben nach unten. '+groups.map(g=>g.name+' '+g.form).join(', ')+'. '+water+' Peptidbindungen.';
    return {image:svg(136+126*water,label,body),seqText,z,mean,groups,water};
  }
  class PeptidLabor extends HTMLElement {
    connectedCallback(){
      this.builder=this.hasAttribute('bau');this.reset();
      this.onclick=e=>{
        const b=e.target.closest('button[data-do]');if(!b)return;
        const k=b.dataset.do;
        if(k==='reset'){this.reset();this.querySelector('[data-do=reset]').focus();return;}
        if(k==='check'){
          const v=this.querySelector('#pep-answer').value;
          this.querySelector('[role=status]').textContent=!v?'Wähle zuerst eine Antwort.':v===this.answer?'Richtig. '+this.why:'Prüfe noch einmal. '+this.tip;
          return;
        }
        if(k==='toggle'){
          this.removed^=1<<Number(b.dataset.group);
          this.draw('[data-group="'+b.dataset.group+'"]');return;
        }
        this.removed=0;
        if(k==='next'||k==='prev')this.step+=k==='next'?1:-1;
        else if(k==='reverse')this.seq.reverse();
        else if(k==='length')this.seq.length===2?this.seq.push('Gly'):this.seq.pop();
        else if(k==='arrows')this.arrows=!this.arrows;
        else {this.mode=k;this.step=0;this.arrows=true;}
        this.draw('[data-do='+k+']');
      };
      this.onchange=e=>{
        const f=e.target;if(f.id==='pep-answer'){this.querySelector('[role=status]').textContent='';return;}
        if(f.id==='pep-ph')this.ph=Number(f.value);
        else if(f.hasAttribute('data-pos'))this.seq[Number(f.dataset.pos)]=f.value;
        else return;
        this.removed=0;this.draw('#'+f.id);
      };
    }
    reset(){this.removed=0;this.mode=this.hasAttribute('mesomerie')?'res':'make';this.step=0;this.arrows=true;this.seq=['Gly','Ala'];this.ph=6;this.draw();}
    test(question,choices,correct,tip,why){
      this.answer=String(correct);this.tip=tip;this.why=why;
      return `<div class="pep-test"><label for="pep-answer">${question}</label><select id="pep-answer"><option value="">Bitte wählen</option>${opts(choices)}</select>${key('check','Antwort prüfen')}<div role="status"></div></div><details><summary>Hilfe</summary><p>${tip}</p></details>`;
    }
    draw(focus){
      const help=this.querySelector('details')?.open;
      const showMean=this.querySelector('details:last-child')?.open;
      this.innerHTML=this.builder?this.chain():this.reaction();
      if(help&&focus)this.querySelector('details').open=true;
      if(showMean&&focus&&this.builder)this.querySelector('details:last-child').open=true;
      if(focus){
        const b=this.querySelector(focus);
        (b.disabled?this.querySelector('[data-do=prev]:enabled,[data-do=next]:enabled'):b).focus({preventScroll:true});
      }
    }
    reaction(){
      const mes=this.mode==='res',split=this.mode==='split',s=this.step;
      const tabs=[['make','Bildung'],['split','Hydrolyse'],['res','Mesomerie']].map(([k,t])=>key(k,t,'aria-pressed="'+(k===this.mode)+'"')).join('');
      const row=`<div class="pep-row">${tabs}${key('reset','Reset')}</div>`;
      if(mes)return row+`<div class="pep-grid"><figure class="pep-plate"><div class="pep-title">Gly–Ala · zwei Grenzformeln</div>${resonance(false,this.arrows)}<div class="pep-arrow" aria-label="Mesomeriepfeil">↕</div>${resonance(true,false)}<figcaption>Goldene Striche sind freie Paare an Amid-N und Carbonyl-O. Nur dort sind freie Paare eingezeichnet. ${this.arrows?'Grün zeigt die Verschiebung zweier Elektronenpaare.':''}</figcaption></figure>
      <div><h3>Eine Gruppe, zwei Schreibweisen</h3><div class="pep-row">${key('arrows',this.arrows?'Pfeile ausblenden':'Pfeile zeigen','aria-pressed="'+this.arrows+'"')}</div>
      <p>Vergleiche die Kernpositionen. Die gebogenen Pfeile beschreiben, wie du die obere Formel in die untere umzeichnest. Der gerade Doppelpfeil verbindet Grenzformeln desselben Teilchens.</p>
      ${this.test('Welche Bewegung muss die Bildung der C=N-Bindung begleiten?',[['a','C=O-Paar zum O'],['b','N–H-Paar zum H'],['c','O-Paar zum C']],'a','Zähle die Elektronen am Carbonyl-C. Sein Oktett muss erhalten bleiben.','Das π-Paar geht zum O. O trägt dann −1, N trägt +1.')}
      <p>Die delokalisierten Elektronen stabilisieren die annähernd ebene Anordnung am Amid. Die Zeichnung zeigt keine räumliche Konformation der ganzen Kette.</p></div></div>`;
      const joined=split?s<2:s===2;
      const steps=split?['Schnittstelle finden','Wasser zuordnen','Freie Gruppen prüfen']:['Partner auswählen','Atome zuordnen','Peptidgruppe prüfen'];
      const description=(split?[
        'Suche die C–N-Bindung zwischen zwei Resten. Woran erkennst du das richtige C?',
        'Die dicke Linie markiert die zu trennende Bindung. Ordne dem Carbonyl-C formal OH aus dem Wasser zu, dem N das zweite H.',
        'Gly trägt wieder COOH und Ala wieder NH₂. Ein Wasser wurde verbraucht. Die beiden ursprünglichen äußeren Enden bleiben erhalten.'
      ]:[
        'Glycin liefert das Carboxyl-C, Alanin das Amino-N. Sage voraus, welche Gruppen an den Enden frei bleiben.',
        'Gold markiert OH vom Glycin und ein H vom Alanin. Diese Atome ergeben zusammen H₂O. Die grün markierten Atome werden verknüpft.',
        'Die dicke C–N-Linie ist neu. Der Rahmen umfasst die Peptidgruppe. Das Carbonyl-O bleibt beim Gly-Rest. Ein Wasser entsteht formal.'
      ])[s];
      return row+`<div class="pep-grid"><div><figure class="pep-plate"><div class="pep-title">${joined?'Gly–Ala + H₂O':'Glycin + Alanin'}</div>${joined?peptide(s>0):free(s>0)}<figcaption>Beide Seiten · C 5 · H 12 · N 2 · O 4 · z = 0</figcaption></figure>
        <div class="pep-row">${key('prev','← Zurück',s===0?'disabled':'')}<b>${s+1} / 3</b>${key('next','Weiter →',s===2?'disabled':'')}</div></div>
        <div><div aria-live="polite"><h3>${steps[s]}</h3><p>${description}</p></div>
        ${split?this.test('Welches Ende entsteht am Gly-Rest neu?',[['n','Aminoende'],['c','Carboxyende']],'c','Suche das C der aufgetrennten Amidgruppe.','Am Gly-Rest wird aus C(=O)–NH durch Spaltung und Ergänzen von OH wieder COOH.'):
        this.test('Welches Atom liefert das O des Wassers im Bilanzbild?',[['a','OH-O von Ala'],['g','OH-O von Gly'],['o','Carbonyl-O von Gly']],'g','Finde den Rest, der die freie Aminogruppe behält.','Das Carboxyl-C von Gly verliert formal OH. Sein Carbonyl-O bleibt erhalten.')}
        </div></div><p>Unverändert bleiben das N-Ende von Gly und das C-Ende von Ala. Gezeigt sind ungeladene Bilanzformeln ohne räumliche Konfiguration. Schritt 2 markiert Atome im Ausgangszustand. Er steht für keine isolierbare Zwischenstufe.</p>`;
    }
    chain(){
      const x=build(this.seq,this.ph,this.removed),tie=x.groups.find(g=>g.other);
      const positions=this.seq.map((r,i)=>`<label>Platz ${i+1}<select data-pos="${i}" id="pep-${i}">${opts(Object.entries(names).map(([k,v])=>[k,k+' · '+v]),r)}</select></label>`).join('');
      const effects=this.seq.map((r,i)=>`${i+1} · ${r} ${({Gly:'trägt H',Ala:'trägt eine unpolare Methylgruppe',Glu:'bringt eine zusätzliche Säuregruppe ein',Lys:'bringt eine zusätzliche basische Gruppe ein'})[r]}`).join('. ');
      return `<div class="pep-row">${positions}<label>pH<select id="pep-ph">${opts([2,3.67,4.25,6,8,10.4,12].map(v=>[v,dec(v)]),this.ph)}</select></label></div>
        <div class="pep-row">${key('length',x.water===1?'Dritten Rest anhängen':'Letzten Rest entfernen')}${key('reverse','Folge umkehren')}${key('reset','Reset')}</div>
        <div class="pep-grid"><div><figure class="pep-plate"><div class="pep-title">N → C · ${x.seqText}</div>${x.image}
        <figcaption>Von oben nach unten · dicke Linie für die Peptidbindung, Rahmen für die Peptidgruppe. Bei Gly steht die Seitenkette H im CH₂.</figcaption></figure>
        <p>${effects}.</p></div>
        <div><div aria-live="polite"><h3>${this.seq.length} Reste · pH ${dec(this.ph)}</h3>
        <p>Aus ${this.seq.length} freien Aminosäuren entstehen formal ${x.water} H₂O. Vollständige Hydrolyse verbraucht ${x.water} H₂O. Die ${x.water===1?'Amidgruppe bleibt neutral':'beiden Amidgruppen bleiben neutral'}.</p>
        <div class="pep-sum">${x.groups.map((g,i)=>`<div><b>${g.name} · ${g.form}</b> · z = ${sign(g.z)}<br>pKₛ ${dec(g.pk)}${g.other?`<br>Ebenso häufig · ${g.other}<br>${key('toggle',g.name+' wechseln','data-group="'+i+'"')}`:''}</div>`).join('')}</div>
        ${tie?'<p><b>Gleichstand.</b> Bei pH = pKₛ sind beide Formen der jeweiligen Gruppe gleich häufig. Wechsle die Form und vergleiche die Ladung des gezeichneten Teilchens.</p>':''}</div>
        ${this.test('Welche Ladungszahl hat das gezeichnete Teilchen?',Array.from({length:9},(_,i)=>[String(i-4),sign(i-4)]),x.z,'Addiere nur die Ladungen der gezeichneten Enden und Seitenketten.','Die Einzelbeiträge '+x.groups.map(g=>sign(g.z)).join(', ')+' ergeben z = '+sign(x.z)+'.')}
        <details><summary>Modellwert der Probe zum Vergleich</summary><p>Mittlere Ladungszahl z̄ ≈ ${dec(x.mean,4)}. Das Modell berücksichtigt die Anteile aller Formen. Ein Wechsel der Zeichnung bei gleichem pH ändert die Mischung nicht.</p></details></div></div>`;
    }
  }
  customElements.define('peptid-labor',PeptidLabor);
})();
