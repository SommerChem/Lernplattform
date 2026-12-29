
'use strict';
// A05 · Modell des freien Glycins. Geführter Weg und pH-Vergleich bleiben beim Laborwechsel erhalten.
function createGlyLab(){
const area=document.getElementById('gly');

const $=id=>document.getElementById('gly-'+id);
const fmt=(x,n=2)=>x.toFixed(n).replace('.',',').replace('-','−');
const names=['Kation','Zwitterion','Anion'], forms=['H₃N⁺–CH₂–COOH','H₃N⁺–CH₂–COO⁻','H₂N–CH₂–COO⁻'], signs=['+1','0','−1'];
const col=['#edaa61','#8ed8ba','#80c9f8'], pi=5.97;
function dist(p){
 const a=10**(2.34-p),b=10**(p-9.60),tot=a+1+b;
 return [a/tot,1/tot,b/tot]
}
function mean(p){const v=dist(p);return p===pi?0:v[0]-v[2]}
function populations(p,n=100){
 const v=dist(p).map(x=>n*x),ints=v.map(Math.floor);
 const order=[0,1,2].sort((a,b)=>(v[b]-ints[b])-(v[a]-ints[a]));
 order.slice(0,n-ints.reduce((a,b)=>a+b)).forEach(i=>ints[i]++);
 return ints
}
const integer=x=>Math.round(x).toString().replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const pct=x=>x<.00001?'&lt; 0,001 %':x>.99999?'&gt; 99,999 %':fmt(x*100,3)+' %';
const key=i=>'<i aria-hidden="true" class="key k'+i+'">'+['+','+ −','−'][i]+'</i>';
const legend='<div class="legend">'+names.map((n,i)=>'<span>'+key(i)+n+'</span>').join('')+'</div>';
const bar=(title,badge)=>'<div class="bar row"><h2>'+title+'</h2><span class="tag">'+badge+'</span></div>';
const btn=(a,t,c='',extra='')=>'<button data-act="'+a+'" class="'+c+'" '+extra+'>'+t+'</button>';
const primary=(a,t,dis=false)=>btn(a,t,'primary next',dis?'disabled':'');
const choice=(opts,id='pick')=>'<div class="answers">'+opts.map((t,i)=>btn(id+i,'<b>'+('ABC'[i])+'</b><span>'+t+'</span>','','aria-pressed="false"')).join('')+'</div>';
const feedback='<div id="gly-fb" class="feedback" role="status"></div>';
function symbols(p){
 const v=populations(p);
 let g='';
 for(let i=0;i<100;i++){
 const j=(i*37)%100,k=j<v[0]?0:j<v[0]+v[1]?1:2;
 const x=12+24*(i%10),y=9+18*Math.floor(i/10);
 g+='<g transform="translate('+x+' '+y+')">'+(k===1?'<rect x="-10" y="-6.9" width="20" height="13.8" rx="5.6" fill="#9adbc4" stroke="#468878" stroke-width=".6"/><path d="M-8 0h6M-5 -3v6M2 0h6" stroke="#1c554b" stroke-width="1.7"/>':k===0?'<circle r="7.5" fill="#ffbc77"/><path d="M-4 0h8M0 -4v8" stroke="#59300c" stroke-width="2"/>':'<rect x="-7" y="-7" width="14" height="14" rx="3" fill="#89cff6"/><path d="M-4 0h8" stroke="#133d59" stroke-width="2"/>')+'</g>'
 }
 return '<svg viewBox="0 0 240 180" role="img" aria-label="'+v[0]+' Kationen, '+v[1]+' Zwitterionen und '+v[2]+' Anionen">'+g+'</svg>'
}
function pair(p,zoom=false){
 const cases=[pi,p],max=Math.max(...cases.flatMap(a=>[dist(a)[0],dist(a)[2]]))*1.07;
 return '<div class="duo">'+cases.map((ph,i)=>{
 const f=dist(ph);
 return '<div class="sample stack"><div class="row"><span class="letter">'+(i?'B':'A')+'</span><b>pH '+fmt(ph)+'</b></div>'+(zoom?
 '<div class="summary">'+[0,2].map(k=>'<div class="line"><small>'+key(k)+' '+(k?'Anionen':'Kationen')+'</small><strong>'+(f[k]*1e6<1?'&lt; 1':'≈ '+integer(f[k]*1e6))+'</strong><div class="scale"><i class="c'+k+'" style="width:'+100*f[k]/max+'%"></i></div></div>').join('')+'</div><small>'+pct(f[1])+' Zwitterionen</small>':
 symbols(ph)+'<small>'+populations(ph)[1]+' von 100 Zwitterionen</small>')+'</div>'
 }).join('')+'</div>'+(zoom?'<p class="muted">Je eine Million Glycinteilchen, Anzahlen gerundet. Beide Proben nutzen denselben Balkenmaßstab.</p>':legend+'<p class="muted">Ein Symbol entspricht etwa 1 %. Seltene Formen können durch Rundung im Bild fehlen.</p>')
}
function molecule(k,rx='',final=false,moving=false){
 const am=k!==2,acid=k===0,ac=rx==='acid',base=rx==='base',highlight=rx?ac?'#ffd18c':'#95ddff':'#a6ebce';
 const text=(x,y,t,cls='chem',color='')=>'<text x="'+x+'" y="'+y+'" class="'+cls+'" '+(color?'style="fill:'+color+'"':'')+'>'+t+'</text>';
 const bond=(x,y,u,v)=>'<path d="M'+x+' '+y+'L'+u+' '+v+'" stroke="#b6cecc" stroke-width="3.1" stroke-linecap="round"/>';
 const y=rx?116:99;
 let g='<g transform="translate(0 '+y+')">';
 g+='<rect x="83" y="-35" width="101" height="70" rx="17" fill="#ffbf6930" stroke="'+(base&&(moving||final)?'#ffcd81':'#cb995b')+'" stroke-width="'+(base&&(moving||final)?2.8:1)+'"/>';
 g+='<rect x="300" y="-66" width="155" height="133" rx="18" fill="#63c6ef24" stroke="'+(ac&&(moving||final)?'#8fdaff':'#649db3')+'" stroke-width="'+(ac&&(moving||final)?2.8:1)+'"/>';
 g+=text(124,0,am?'H₃N':'H₂N','chem','#ffdc9b')+(am?text(161,-14,'+','charge','#ffdc9b'):'')+bond(155,0,206,0)+text(241,0,'CH₂')+bond(273,0,318,0)+text(333,0,'C')+bond(344,-9,374,-39)+bond(350,-3,380,-33)+text(390,-44,'O','chem','#abe4ff')+bond(346,9,376,37)+text(390,43,'O','chem','#abe4ff')+(acid?bond(405,43,421,43)+text(436,43,'H','chem',ac?'#ffd18c':'#abe4ff'):text(410,28,'−','charge','#abe4ff'));
 g+='</g>';
 if(!rx){
 g+=text(134,168,am?'Ammoniumgruppe':'Aminogruppe','tiny','#ffdc9b')+text(378,187,acid?'Carboxygruppe':'Carboxylatgruppe','tiny','#abe4ff');
 g+=text(266,23,'z = '+signs[k],'tiny','#c2e9df');
 }else{
 const partner=final?'H₂O':ac?'H₃O⁺':'OH⁻',px=ac?506:45,py=ac?62:42;
 g+='<rect x="'+(px-41)+'" y="'+(py-22)+'" width="82" height="44" rx="14" stroke="'+highlight+'" fill="#18454b"/>'+text(px,py,partner,'chem',highlight);
 if(moving){
 g+='<g class="moving"><rect x="-15" y="-12" width="30" height="24" rx="10" fill="#fbd185"/>'+text(0,0,'H⁺','tiny','#163943')+'</g>';
 g+=ac?'<path d="M506 89 Q511 147 430 153m12 -9 -12 9 14 5" fill="none" stroke="#ffd18c" stroke-width="2.6" stroke-dasharray="5 3"/>':'<path d="M116 85 Q109 47 91 44m9 -7 -9 7 7 9" fill="none" stroke="#95ddff" stroke-width="2.6" stroke-dasharray="5 3"/>';
 }
 g+=text(271,21,final?'Nach der Übertragung':'Ausgangsteilchen','tiny')+text(265,207,final?names[k]+'  ·  z = '+signs[k]:'Zwitterion  ·  z = 0','tiny','#fff')
 }
 return '<div class="scene"><svg viewBox="0 0 554 '+(rx?230:210)+'" role="img" aria-label="'+forms[k]+', Ladungszahl '+signs[k]+(rx?' und '+(final?'Wasser':ac?'Oxonium-Ion':'Hydroxid-Ion'):'')+'">'+g+'</svg></div>'
}


const left=$('left'),right=$('right'),extra=$('extra');
const initial=()=>({step:0,hyp:-1,rx:'acid',done:[false,false],zoom:true,balance:false,transfer:false,choice:-1,expo:false});
let saved=null,g=initial(),isFree=false,ph=7,selected=1,timer=0;
const hypotheses=['Glycin wandert zur Kathode (−).','Die Mitte der Glycinspur bleibt am Start.','Glycin wandert zur Anode (+).'];
const titles=['Vermuten','Protonen','Bilanz','Transfer'];
function side(title,text){
 right.innerHTML='<div class="tabs">'+titles.map((t,i)=>'<span class="'+(g.step===i?'now':i<g.step?'done':'')+'">'+(i+1)+' · '+t+'</span>').join('')+'</div><div class="padded stack"><h2>'+title+'</h2>'+text+'</div><div class="foot row">'+(g.expo?btn('open','← Zur pH-Kurve','subtle'):g.step?btn('back','← Zurück','subtle'):'<small>Schritt 1 von 4</small>')+btn('reset','Neu beginnen','subtle')+'</div>'
}
function mark(prefix,n){
 right.querySelectorAll('button[data-act^="'+prefix+'"]').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===n)))
}
function msg(t,ok=true){$('fb').className='feedback '+(ok?'good':'warn');$('fb').innerHTML=t}
function compare(p,zoom){
 left.innerHTML=bar('Glycin in Wasser','25 °C')+molecule(1)+'<div class="caption"><b>Häufigste Form in beiden Proben</b> · Das Zwitterion trägt zwei entgegengesetzte Ladungen.</div><div class="padded stack"><div class="row"><b>'+(zoom?'Glycin-Kationen und -Anionen':'Je 100 Glycinteilchen')+'</b>'+(g.step>=2&&!(g.step===3&&!g.transfer)?btn('zoom',zoom?'100 Teilchen':'Feiner zählen','subtle'):'')+'</div>'+pair(p,zoom)+'</div>'
}
function drawGuide(){
 const s=g.step;
 extra.innerHTML='';
 if(s===0){
 compare(7,false);
 side('Was vermutest du?','<p>In beiden Bildern siehst du nur Zwitterionen. Was passiert mit der Glycinspur in <b>Probe B bei pH 7,00</b>, wenn du die Spannung einschaltest?</p>'+choice(hypotheses)+feedback+primary('next','Vermutung prüfen →',g.hyp<0)+'<small>Die Kathode ist negativ, die Anode positiv. Du kannst jede Vermutung untersuchen.</small>');
 if(g.hyp!==-1)choose(g.hyp);
 }else if(s===1){drawReaction()}
 else if(s===2){
 compare(7,g.zoom);
 side('Welche Ladung überwiegt?','<p>Ein Kation trägt +1, ein Anion −1. Ein Zwitterion trägt insgesamt 0. Vergleiche die Beiträge der beiden seltenen Formen in Probe A und B.</p>'+choice(['In beiden Proben ist Glycin im Mittel neutral.','Nur in A gleichen sich die Beiträge aus. In B gibt es mehr Glycin-Anionen als Glycin-Kationen.','In A gibt es mehr Glycin-Kationen, in B mehr Glycin-Anionen.'])+feedback+'<div id="gly-continue"></div>');
 if(g.balance)choose(1);
 }else{
 compare(4.94,g.transfer&&g.zoom);
 side('Was ändert sich bei pH 4,94?','<p>Probe A bleibt bei pH 5,97. Probe B ist jetzt saurer. Noch immer siehst du im Hunderterbild nur Zwitterionen. <b>Sage die Richtung für B voraus.</b></p>'+choice(hypotheses)+feedback+'<div id="gly-continue"></div>');
 if(g.transfer)choose(g.choice);
 }
}
function choose(n){
 mark('pick',n);
 if(g.step===0){
 g.hyp=n;
 $('fb').className='feedback';$('fb').textContent='Vermutung festgehalten. Untersuche jetzt, welche Formen im Hunderterbild fehlen könnten.';
 right.querySelector('[data-act=next]').disabled=false;
 }else if(g.step===2){
 g.balance=n===1;
 if(!g.zoom){g.zoom=true;compare(7,true)}
 $('continue').innerHTML='';
 if(!g.balance){msg(n===0?'Bei pH 7 treten viel mehr Anionen als Kationen auf. Können sich ihre Beiträge vollständig aufheben?':'Vergleiche bei pH 5,97 die beiden Anzahlen. Welche Summe ergeben gleich viele positive und negative Ladungen?',false);return}
 msg('<strong>'+(g.hyp===2?'Deine Vermutung stimmt.':'Vergleiche mit deiner Vermutung.')+'</strong>Bei pH 7 ist Glycin im Mittel leicht negativ. Im Modell wandert die Mitte der Spur deshalb sehr langsam zur Anode. Das einzelne Zwitterion bleibt insgesamt neutral.');
 $('continue').innerHTML='<div class="stack"><div class="notice"><small>Deine Vermutung</small><p>'+hypotheses[g.hyp]+'</p></div>'+primary('next','Andere Probe vorhersagen →')+'</div>';
 }else if(g.step===3){
 g.choice=n;g.transfer=true;g.zoom=true;compare(4.94,true);
 $('continue').innerHTML='';
 if(n!==0){msg(n===1?'Das Hunderterbild ist gerundet. Auf eine Million Glycinteilchen kommen in B etwa 2 506 Kationen und 22 Anionen. Welcher Pol zieht Kationen an?':'In B überwiegen unter den beiden seltenen Formen die Kationen. Prüfe das Vorzeichen der Anode.',false);return}
 msg('<strong>Richtig, zur Kathode.</strong>Die Kationen sind jetzt häufiger als die Anionen. Das Vorzeichen der mittleren Ladung hat gewechselt, obwohl das Zwitterion weiterhin die häufigste Form ist.');
 $('continue').innerHTML='<div class="stack"><div class="notice"><b>Zurück zur Leitfrage</b><p>Bei pH 7 liegt der pH-Wert über dem pI von 5,97. Die Glycinspur wandert schwach zur Anode. Am pI gibt es keine gerichtete Nettowanderung.</p></div>'+primary('open','pH-Wert frei verändern →')+'</div>';
 }
}
function drawReaction(){
 const ac=g.rx==='acid',idx=ac?0:1,done=g.done[idx],other=g.done[1-idx],both=done&&other;
 const eq=ac?['H₃N⁺–CH₂–COO⁻ + H₃O⁺','H₃N⁺–CH₂–COOH + H₂O']:['H₃N⁺–CH₂–COO⁻ + OH⁻','H₂N–CH₂–COO⁻ + H₂O'];
 const explanation=ac?'Die Carboxylatgruppe nimmt ein Proton auf. Aus –COO⁻ wird –COOH. Die Ammoniumgruppe bleibt positiv.':'Die Ammoniumgruppe gibt ein Proton an OH⁻ ab. Aus –NH₃⁺ wird –NH₂. Die Carboxylatgruppe bleibt negativ.';
 left.innerHTML=bar('Protonenübertragung',ac?'Saure Lösung':'Alkalische Lösung')+'<div id="gly-molecule">'+molecule(done?(ac?0:2):1,g.rx,done)+'</div><div class="padded stack"><div class="row"><b>'+(done?'Reaktionsgleichung':'Ausgangsteilchen')+'</b>'+(done?btn('replay','↻ Erneut ansehen','subtle'):'')+'</div><div class="equation"><span>'+eq[0]+'</span><span>⇌</span><span>'+(done?eq[1]:'Welche Produkte entstehen?')+'</span></div><p class="muted">'+(done?explanation:'Nach deiner Wahl zeigt ein gestrichelter Pfeil die Richtung der Protonenübertragung. H⁺ am Pfeil bezeichnet das übertragene Proton.')+'</p></div>';
 side('Wie reagiert das Zwitterion?','<p>Untersuche, wie ein Zwitterion mit einem Oxonium-Ion und mit einem Hydroxid-Ion reagiert.</p><div class="reaction">'+['H₃O⁺','OH⁻'].map((l,i)=>btn(i?'base':'acid',l+'<span>'+(g.done[i]?'✓ untersucht':i?'Basenzugabe':'Säurezugabe')+'</span>','','aria-pressed="'+(i===idx)+'"')).join('')+'</div>'+
 (done?'<div class="feedback good"><strong>'+ (ac?'Das Zwitterion wirkt als Base.':'Das Zwitterion wirkt als Säure.')+'</strong>'+ (ac?'Durch Protonenaufnahme steigt z von 0 auf +1.':'Durch Protonenabgabe sinkt z von 0 auf −1.')+'</div>'+(both?'<p>Das Zwitterion kann Protonen aufnehmen und abgeben. Es ist ein <b>Ampholyt</b>. Welches Verhältnis von Kationen und Anionen stellt sich in unseren beiden Proben ein?</p>'+primary('next',g.expo?'Zurück zur pH-Kurve →':'Seltene Formen zählen →'):primary(ac?'base':'acid',ac?'Jetzt OH⁻ untersuchen →':'Jetzt H₃O⁺ untersuchen →')):
 '<p><b>'+(ac?'Welche Gruppe des Zwitterions nimmt ein Proton von H₃O⁺ auf?':'Welche Gruppe des Zwitterions gibt ein Proton an OH⁻ ab?')+'</b></p>'+choice(['Ammoniumgruppe · –NH₃⁺','Carboxylatgruppe · –COO⁻'],'site')+feedback)+
 '<small>Gezeigt ist jeweils eine mögliche Reaktion eines einzelnen Zwitterions. In der Lösung liegen alle drei Formen nebeneinander vor.</small>')
}
function transfer(i,replay=false){
 const ac=g.rx==='acid',idx=ac?0:1;
 if(!replay)mark('site',i);
 if(!replay&&i!==(ac?1:0)){
 msg(ac?'Das Stickstoffatom hat bereits vier Bindungen. Welche Gruppe kann ein Proton binden und dabei ihre negative Ladung verlieren?':'An der Carboxylatgruppe ist kein H-Atom mehr gebunden. Wo kann ein Proton abgegeben werden?',false);return;
 }
 right.querySelectorAll('button').forEach(e=>e.disabled=true);
 $('molecule').innerHTML=molecule(1,g.rx,false,true);
 if($('fb'))msg(ac?'Verfolge, wie aus H₃O⁺ Wasser wird.':'Verfolge, wie aus OH⁻ Wasser wird.');
 const el=$('molecule').querySelector('.moving');
 const delay=matchMedia('(prefers-reduced-motion: reduce)').matches?0:1400;
 if(el&&(!delay||!el.animate))el.remove();if(el&&delay&&el.animate)el.animate((ac?[[506,90],[515,124],[493,149],[435,159]]:[[116,83],[110,62],[100,51],[89,44]]).map(([x,y])=>({transform:'translate('+x+'px,'+y+'px)'})),{duration:delay,easing:'ease-in-out',fill:'forwards'});
 timer=setTimeout(()=>{timer=0;g.done[idx]=true;drawReaction()},delay)
}

function curve(){
 const X=x=>44+42*(x-1),Y=y=>184-152*y;
 let lines='';
 for(let i=0;i<5;i++){
 const y=Y(i/4);lines+='<path d="M44 '+y+'H548" stroke="var(--line)"/><text x="34" y="'+(y+5)+'" text-anchor="end">'+i*25+'</text>';
 }
 for(let i=1;i<=13;i+=2)lines+='<text x="'+X(i)+'" y="204" text-anchor="middle">'+i+'</text>';
 for(let [v,label] of [[2.34,'pKₛ₁'],[5.97,'pI'],[9.6,'pKₛ₂']])lines+='<path d="M'+X(v)+' 30V184" stroke="var(--sub)" stroke-dasharray="3 5"/><text x="'+X(v)+'" y="19" text-anchor="middle">'+label+'</text>';
 const paths=[0,1,2].map(k=>'<polyline points="'+Array.from({length:301},(_,i)=>{const p=1+i*.04;return X(p).toFixed(2)+','+Y(dist(p)[k]).toFixed(2)}).join(' ')+'" stroke="'+['var(--rust)','var(--a)','var(--blue)'][k]+'" stroke-width="3.5" stroke-dasharray="'+['8 4','none','2 5'][k]+'" stroke-linecap="round" fill="none"/>').join('');
 return '<div class="chartbox"><svg class="chart" id="gly-curve" role="img" aria-label="Anteile in Prozent über dem pH-Wert. Kation gestrichelt, Zwitterion durchgezogen, Anion gepunktet." viewBox="0 0 572 222"><g style="font-size:15px">'+lines+'<text x="546" y="220" text-anchor="end">pH</text></g>'+paths+'<g id="gly-marker"></g></svg></div>'
}
function drawFree(){
 left.innerHTML='<div id="gly-struct"></div><div class="padded stack"><div class="row"><label for="gly-ph"><b>pH der Lösung</b></label><output class="num" for="gly-ph" id="gly-number"></output></div><div class="slider">'+btn('less','−','','aria-label="pH um 0,01 senken"')+'<input id="gly-ph" type="range" min="1" max="13" step=".01" value="'+ph+'">'+btn('more','+','','aria-label="pH um 0,01 erhöhen"')+'</div><div class="preset">'+[1,2.34,4.94,5.97,7,9.6,12].map(x=>btn('ph'+x,fmt(x),'','aria-pressed="false"')).join('')+'</div><div><b>Anteile der Glycinformen in %</b>'+curve()+'<div class="legend"><span style="color:var(--rust)">┄ Kation</span><span style="color:var(--a)">━ Zwitterion</span><span style="color:var(--blue)">··· Anion</span></div></div></div>';
 right.innerHTML='<div class="padded stack"><h2>Welche Form überwiegt?</h2><p class="muted">Wähle eine Form, um ihre Struktur zu sehen. Wenn du den pH-Wert veränderst, erscheint wieder die häufigste Form.</p><div class="formlist" id="gly-forms"></div><div id="gly-note" class="notice"></div><div id="gly-pol"></div><div id="gly-transferBox" class="stack"><b>Vom Zwitterion aus</b><div class="reaction">'+btn('learnAcid','H₃O⁺ zugeben<span>Proton aufnehmen</span>')+btn('learnBase','OH⁻ zugeben<span>Proton abgeben</span>')+'</div><small>Öffnet die Einzelreaktion im geführten Modell. Der pH-Wert hier bleibt erhalten.</small></div></div><div class="foot row">'+btn('resetfree','Auf pH 7 zurücksetzen','subtle')+btn('return','Zum Lernweg →','subtle')+'</div>';
 extra.innerHTML='<article class="card padded stack"><div class="row"><h2>Vergleich mit dem pI</h2><span class="tag">A · pH 5,97 &nbsp; / &nbsp; B · aktueller pH</span></div><div class="layout"><div id="gly-grid" class="stack"></div><div id="gly-rare" class="stack"></div></div></article>';
 $('ph').oninput=e=>update(Number(e.target.value));
 function point(e){
 const r=$('curve').getBoundingClientRect();update(1+(572*(e.clientX-r.left)/r.width-44)/42)
 }
 $('curve').onpointerdown=e=>{if(e.button===0){e.currentTarget.setPointerCapture(e.pointerId);point(e)}};
 $('curve').onpointermove=e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))point(e)};
 update(ph,selected);
}
function struct(){
 const f=dist(ph),tie=ph===2.34||ph===9.6,main=Math.abs(f[selected]-Math.max(...f))<1e-12;
 $('struct').innerHTML=bar(names[selected],main?tie?'Zwei gleich häufige Formen':'Häufigste Form':'Ausgewählte Form')+molecule(selected)+'<div class="caption">'+['Die Carboxygruppe ist protoniert. Die Ammoniumgruppe trägt die positive Ladung.','Ammonium- und Carboxylatgruppe tragen entgegengesetzte Ladungen.','Die Aminogruppe ist ungeladen. Die Carboxylatgruppe trägt die negative Ladung.'][selected]+'</div>';
 mark('form',selected)
}
function update(value,inspect){
 ph=Math.max(1,Math.min(13,Math.round(value*100)/100));
 const f=dist(ph),m=mean(ph),tie=ph===2.34||ph===9.60;
 selected=inspect??(ph<2.34?0:ph>9.6?2:1);
 $('ph').value=ph;$('number').textContent=fmt(ph);$('ph').setAttribute('aria-valuetext','pH '+fmt(ph));
 area.querySelectorAll('.preset button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.act.slice(2)===ph));
 const x=44+(ph-1)*42;
 $('marker').innerHTML='<path d="M'+x+' 27V184" stroke="var(--ink)" stroke-width="1.7"/>'+f.map((n,i)=>'<circle cx="'+x+'" cy="'+(184-152*n)+'" r="5" stroke="var(--ink)" stroke-width="1.4" fill="'+col[i]+'"/>').join('');
 $('forms').innerHTML=names.map((n,i)=>btn('form'+i,'<span>'+key(i)+' '+n+'<small>'+forms[i]+'</small></span><b>'+pct(f[i])+'</b><span class="scale"><i class="c'+i+'" style="width:'+100*f[i]+'%"></i></span>')).join('');
 struct();
 $('note').innerHTML=tie?'<b>pH = pKₛ</b><br>'+(ph===2.34?'Kation und Zwitterion':'Zwitterion und Anion')+' kommen gleich häufig vor. Die dritte Form ist nur in Spuren vorhanden.':ph===pi?'<b>pH = pI</b><br>Gleich viele Kationen und Anionen. Die mittlere Ladung ist null.':(m>0?'<b>pH &lt; pI</b><br>Es gibt mehr Kationen als Anionen.':'<b>pH &gt; pI</b><br>Es gibt mehr Anionen als Kationen.')+(f[1]>0.5?' Gleichzeitig überwiegt das Zwitterion.':'');
 $('pol').innerHTML='<div class="row"><b>Mittlere Ladungszahl</b><b class="high">'+(m===0?'0':'≈ '+(m>0?'+':'')+fmt(m,Math.abs(m)<.001?7:5))+'</b></div><div class="pol"><span>Kathode (−)</span><span>'+(m>0?'←':m<0?'→':'●')+'</span><span>Anode (+)</span></div><small>'+(m===0?'Keine gerichtete Nettowanderung.':'Der Pfeil zeigt nur die Richtung der Nettowanderung.')+' Die Ladungszahl eines einzelnen Teilchens ist ganzzahlig.</small>';
 $('grid').innerHTML=pair(ph);$('rare').innerHTML=pair(ph,true);
}
function draw(){
 clearTimeout(timer);timer=0;
 $('guided').setAttribute('aria-pressed',!isFree);$('free').setAttribute('aria-pressed',isFree);
 $('title').textContent=isFree?'Glycin im pH-Vergleich':'Bleibt Glycin bei pH 7 am Start?';
 $('lead').textContent=isFree?'Stelle den pH-Wert ein. Verfolge, welche Gruppen protoniert sind und wie sich die Verteilung der drei Formen verändert.':'Zwei Glycinproben im elektrischen Feld. Bei pH 5,97 bleibt die Mitte der Spur am Start. Was erwartest du bei pH 7,00?';
 if(!isFree&&g.step===3)$('lead').textContent='Vergleiche den isoelektrischen Punkt mit einer saureren Probe. Kannst du die Richtung der Glycinspur auch diesmal erklären?';
 if(!isFree&&g.step===1)$('lead').textContent='Untersuche zuerst ein einzelnes Glycinteilchen. Welche Reaktionen führen vom Zwitterion zum Kation oder Anion?';
 if(!isFree&&g.step===2)$('lead').textContent='Vergleiche nun die beiden Proben genauer. Wie beeinflussen die seltenen Glycinformen die mittlere Ladung?';
 if(isFree&&saved){g=saved;saved=null}if(isFree)drawFree();else drawGuide()
}
const scrollTopModel=()=>{if(innerWidth<=800||$('layout').getBoundingClientRect().top<0)$('layout').scrollIntoView({block:'start'})};
$('free').onclick=()=>{isFree=true;draw()};$('guided').onclick=()=>{isFree=false;draw()};
area.addEventListener('click',e=>{
 const b=e.target.closest('button[data-act]');if(!b||timer)return;
 const a=b.dataset.act;
 if(a.startsWith('pick')){choose(+a.slice(4));if(g.step===3&&innerWidth<=800)left.querySelector('.padded').scrollIntoView({block:'start'});return}
 if(a.startsWith('site')){if(innerWidth<=800&&+a.slice(4)===(g.rx==='acid'?1:0))scrollTopModel();return transfer(+a.slice(4))}
 if(a.startsWith('form')){selected=+a.slice(4);struct();if(innerWidth<=800)scrollTopModel();return}
 if(a.startsWith('ph'))return update(+a.slice(2));
 if(a==='less'||a==='more')return update(ph+(a==='less'?-.01:.01));
 if(a==='resetfree')return update(7);
 if(a==='zoom'){g.zoom=!g.zoom;compare(g.step===2?7:4.94,g.zoom);return}
 if(a==='replay'){scrollTopModel();return transfer(0,true)}
 if(a==='acid'||a==='base'){g.rx=a;drawReaction();scrollTopModel();return}
 if(a==='learnAcid'||a==='learnBase'){saved=g;g=initial();g.expo=true;g.rx=a==='learnAcid'?'acid':'base';g.step=1;g.done[g.rx==='acid'?0:1]=false;isFree=false}
 if(a==='open'){if(saved){g=saved;saved=null}isFree=true}
 if(a==='return')isFree=false;
 if(a==='reset'){g=initial();saved=null}
 if(a==='next'){if(g.expo)isFree=true;else {g.step++;g.zoom=true}}
 if(a==='back'){g.step--;g.zoom=true}
 draw();scrollTopModel();
});


draw();
function suspend(){
 // Beim Wechsel während der Übertragung zur letzten abgeschlossenen Ansicht zurückkehren.
 if(timer)draw();
}
return {suspend};
}
