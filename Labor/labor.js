(() => {
'use strict';
const $=id=>document.getElementById(id),fmt=(x,n=2)=>Number(x).toFixed(n).replace('.',','),red=matchMedia('(prefers-reduced-motion: reduce)').matches;
const line=(x,y,u,v,s='grid')=>'<path class="'+s+'" d="M'+x+' '+y+' L'+u+' '+v+'"/>',txt=(x,y,t,a='middle',c='')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+a+'" class="'+c+'">'+t+'</text>';
const svg=(w,h,body,aria)=>'<svg viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+aria+'">'+body+'</svg>';
function stat(label,value,unit,col='var(--a)'){return '<div class="stat" style="border-color:'+col+'"><span>'+label+'</span><div class="num" style="color:'+col+'">'+value+' <small>'+unit+'</small></div></div>'}
function plot(id,sets,xx,yy,xname,yname,marks=[],n=2,minX=0,low=0,points=false){
let X=x=>50+(x-minX)*432/xx,Y=y=>204-168*(y-low)/yy,body=txt(50,17,yname,'start');
let rows=low<0?8:n===0?7:4;
for(let i=0;i<=rows;i++){let y=low+i*yy/rows;body+=line(50,Y(y),482,Y(y))+txt(41,Y(y)+4,fmt(y,n),'end')}
let cols=xx===35?7:xx===30?6:5;
for(let i=0;i<=cols;i++){let x=minX+i*xx/cols;body+=line(X(x),36,X(x),204)+txt(X(x),223,fmt(x,xx===1?2:xx===10&&minX>0?1:0))}
if(low<0)body+=line(50,Y(0),482,Y(0),'axis');
body+=line(50,36,50,204,'axis')+line(50,204,482,204,'axis')+txt(266,246,xname);
for(let [x,label] of marks){if(x<minX||x>minX+xx)continue;body+='<path d="M'+X(x)+' 29V204" stroke="currentColor" opacity=".65" stroke-dasharray="3 4"/>'+(label==='↓'?'':txt(X(x),18,label))}
for(let [arr,col,dash] of sets){
if(points)for(let [x,y] of arr.slice(0,-1)){
 body+='<circle cx="'+X(x)+'" cy="'+Y(y)+'" r="3" stroke="'+col+'" stroke-width="1.8" fill="'+(dash?'var(--bg)':col)+'"/>';
}
let poly=arr.map(([x,y])=>X(x).toFixed(2)+','+Y(y).toFixed(2)).join(' '),p=arr[arr.length-1];body+='<polyline fill="none" stroke="'+col+'" stroke-width="3.1" stroke-linecap="round" stroke-linejoin="round" '+(dash?'stroke-dasharray="7 6"':'')+' points="'+poly+'"/><circle cx="'+X(p[0])+'" cy="'+Y(p[1])+'" r="'+(dash?4.1:5)+'" stroke="'+col+'" stroke-width="2.6" fill="'+(dash?'var(--bg)':col)+'"/>'}
$(id).innerHTML=svg(504,254,body,yname+' gegen '+xname)}
const defs='<defs><linearGradient id="steel"><stop stop-color="#52747b"/><stop offset=".18" stop-color="#b6cece"/><stop offset=".35" stop-color="#f8ffff"/><stop offset=".6" stop-color="#95b1b5"/><stop offset=".93" stop-color="#506f78"/><stop offset="1" stop-color="#aec6c6"/></linearGradient><linearGradient id="glass"><stop stop-color="#5894a4" stop-opacity=".36"/><stop offset=".07" stop-color="white" stop-opacity=".66"/><stop offset=".15" stop-color="white" stop-opacity=".08"/><stop offset=".73" stop-color="#c1e3e5" stop-opacity=".1"/><stop offset=".9" stop-color="#709da6" stop-opacity=".19"/><stop offset="1" stop-color="#e4ffff" stop-opacity=".7"/></linearGradient><linearGradient id="darkmetal" x2="0" y2="1"><stop stop-color="#60838a"/><stop offset="1" stop-color="#264950"/></linearGradient></defs>';

const rust='var(--rust)',blue='var(--blue)',teal='var(--a)';
let active='gas',run=true,clock=0,age=0,a=.2,b=.2,V=2,K=5,kh=1.5,cat=false,events=[],mols=[],rings=[],historyG=[],marks=[],before=null,after=null,drag=null,creditF=0,creditR=.5;
const cap=(x,l,h)=>Math.max(l,Math.min(x,h)),rnd=Math.random;
function grad(id,colors,vert=false){return '<linearGradient id="'+id+'" '+(vert?'x1="0" x2="0" y1="0" y2="1"':'')+'>'+colors.split(' ').map((v,i,arr)=>'<stop offset="'+(i/(arr.length-1))+'" stop-color="#'+v.split('/')[0]+'" stop-opacity="'+(v.split('/')[1]||1)+'"/>').join('')+'</linearGradient>'}
// Gasphase und gekoppelte Teilchenansicht. Die Modellraten steuern beide Darstellungen.
function cylinder(){
let scale='';for(let i=0;i<=30;i++){let x=57+i*12;scale+='<path d="M'+x+' 57v'+(i%5?7:13)+'" stroke="#264446" opacity=".8"/>';if(i%5===0)scale+=txt(x,38,fmt(i/10,1),'middle','fine')}
$('chamber').innerHTML=svg(600,186,defs+'<defs>'+grad('gasBackdrop','cedfdd f1f6f1 dceae7 b3cbc9',true)+grad('rod','496369 9eafb5 f4fcfc c2d0d5 92a4ad 4c676d 213e47',true)+grad('tube','35616d/.6 d6efee/.5 ffffff/.65 ffffff/.04 607e81/.08 39565c/.22 ffffff/.48 436a70/.65',true)+grad('seal','203437 48616a 203337 142128 273d42',true)+'<filter id="fog"><feGaussianBlur stdDeviation="4"/></filter></defs>'+
'<rect width="600" height="186" fill="url(#gasBackdrop)"/><path d="M0 148H600" stroke="white" opacity=".9"/><ellipse cx="268" cy="158" rx="237" ry="8" fill="#466262" opacity=".3" filter="url(#fog)"/>'+
'<g fill="url(#steel)" stroke="#51747c"><path d="M72 127L62 157H101L95 127Z"/><path d="M381 127L372 157H412L403 127Z"/></g><path d="M51 157h58M362 157h58" stroke="#28454a" stroke-width="5" stroke-linecap="round"/>'+
'<rect x="28" y="80" width="31" height="28" rx="5" fill="url(#rod)"/><rect x="21" y="76" width="14" height="36" rx="3" fill="url(#seal)"/>'+
'<rect x="52" y="52" width="384" height="86" rx="8" fill="#fff" fill-opacity=".29" stroke="#65858b" stroke-width="2"/><rect id="shade" x="57" y="56" height="78" rx="4" fill="#a1420b"/><path id="ram" fill="url(#rod)" stroke="#60787d"/>'+
'<rect x="52" y="52" width="384" height="86" rx="8" fill="url(#tube)"/><path d="M59 60H431M60 129H430" stroke="white" opacity=".9" stroke-width="2"/><rect x="429" y="46" width="13" height="98" rx="4" fill="url(#steel)" stroke="#84969a"/>'+scale+txt(447,38,'L','start')+
'<g id="plunger"><rect y="56" width="22" height="78" rx="4" fill="url(#seal)"/><rect x="5" y="57" width="4" height="76" fill="url(#rod)"/><rect x="14" y="57" width="4" height="76" fill="url(#rod)"/><path d="M0 54l-5-9h10Z" fill="#ae4c27"/><g id="handle"><rect y="61" width="21" height="68" rx="5" fill="url(#steel)" stroke="#577179"/><rect x="12" y="49" width="25" height="92" rx="10" fill="url(#seal)"/><path d="M17 59V130" stroke="#71888c" stroke-width="2"/><rect x="-14" y="30" width="75" height="132" fill="transparent"/><path d="M-12 25h75m-8-7 8 7-8 7m-59-14-8 7 8 7" fill="none" stroke="#17695c" stroke-width="2.5" stroke-linecap="round"/></g><rect x="-10" y="44" width="55" height="100" fill="transparent"/></g>'+txt(292,179,'NO₂ braun    ·    N₂O₄ farblos','middle','fine'),'Gasspritze mit verschiebbarem Kolben. Der Regler darunter verändert dasselbe Volumen.');
const p=$('plunger');
function xpos(e){const s=p.ownerSVGElement,pt=s.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;return pt.matrixTransform(s.getScreenCTM().inverse()).x}
p.onpointerdown=e=>{drag={x:xpos(e),scale:e.target.closest("#handle")?43:120,v:V,initial:snapshot(),moved:false};p.setPointerCapture(e.pointerId)};
p.onpointermove=e=>{if(!drag)return;let v=cap(Math.round((drag.v+(xpos(e)-drag.x)/drag.scale)*20)/20,1,3);if(v!==V){drag.moved=true;$('vol').value=v;changeGas('Volumen',drag.initial)}};
p.onpointerup=p.onpointercancel=p.onlostpointercapture=()=>{drag=null;drawGas()};
$('vol').onpointerdown=()=>drag={initial:snapshot()};
window.addEventListener('pointerup',()=>{if(drag&&drag.x==null){drag=null;drawGas()}});
window.addEventListener('pointercancel',()=>drag=null)
}
const ctx=$('particles').getContext('2d');ctx.scale(2,2);
function widthG(){return 197*V}
function mol(pair,x,y){
let theta=rnd()*Math.PI*2,s=(pair?40:58)*(1+rnd()*.8);
return {pair,x,y,vx:Math.cos(theta)*s,vy:Math.sin(theta)*s,r:pair?8:5.3,angle:rnd()*6,spin:(rnd()-.5)*4,flash:0}}
function confine(p){let w=widthG(),lo=300-w/2+p.r+1,hi=300+w/2-p.r-1;
if(p.x<lo||p.x>hi){p.vx=p.x<lo?Math.abs(p.vx):-Math.abs(p.vx);p.x=cap(p.x,lo,hi)}
if(p.y<p.r+1||p.y>171-p.r){p.vy=p.y<70?Math.abs(p.vy):-Math.abs(p.vy);p.y=cap(p.y,p.r+1,171-p.r)}}
function populate(){
mols=[];for(let i=0;i<80;i++){let p,n=0;do{p=mol(i<40,300+(rnd()-.5)*(widthG()-20),11+rnd()*150)}while(++n<70&&mols.some(q=>Math.hypot(p.x-q.x,p.y-q.y)<p.r+q.r+3));mols.push(p)}}
function move(dt){
let speed=K===2?1.18:K===9 ? .85 : 1;
for(let p of mols){p.x+=dt*p.vx*speed;p.y+=dt*p.vy*speed;p.angle+=p.spin*dt;confine(p)}
for(let i=0;i<mols.length;i++){let p=mols[i];for(let j=i+1;j<mols.length;j++){
 let q=mols[j],x=q.x-p.x,y=q.y-p.y,r=p.r+q.r;if(Math.abs(x)>r||Math.abs(y)>r)continue;
 let d=Math.hypot(x,y)||.001;if(d>r)continue;x/=d;y/=d;
 let h=(r-d)/2;p.x-=x*h;p.y-=y*h;q.x+=x*h;q.y+=y*h;
 let u=(q.vx-p.vx)*x+(q.vy-p.vy)*y;if(u<0){let m=p.pair?2:1,n=q.pair?2:1,jump=-2*u/(m+n);p.vx-=jump*n*x;p.vy-=jump*n*y;q.vx+=jump*m*x;q.vy+=jump*m*y}
}}}
function react(forward){
let x,y;
if(forward){
let i0=-1,j0=-1,d0=Infinity;
for(let i=0;i<mols.length;i++){let p=mols[i];if(p.pair)continue;for(let j=i+1;j<mols.length;j++){let q=mols[j];if(q.pair)continue;
let dx=p.x-q.x,dy=p.y-q.y,d=dx*dx+dy*dy;if(d<d0){i0=i;j0=j;d0=d}}}
if(i0<0)return;let p=mols[i0],q=mols[j0];x=(p.x+q.x)/2;y=(p.y+q.y)/2;
let r=mol(true,x,y);r.angle=Math.atan2(q.y-p.y,q.x-p.x);r.flash=.48;confine(r);mols[i0]=r;mols.splice(j0,1)
}else{
let ds=mols.filter(p=>p.pair&&p.flash<.15);if(!ds.length)ds=mols.filter(p=>p.pair);if(!ds.length)return;
let d=ds[Math.floor(rnd()*ds.length)];x=d.x;y=d.y;mols.splice(mols.indexOf(d),1);
for(let f of [-1,1]){let dx=f*Math.cos(d.angle),dy=f*Math.sin(d.angle),p=mol(false,x+6*dx,y+6*dy);p.vx=dx*72+d.vx*.35;p.vy=dy*72+d.vy*.35;p.flash=.48;confine(p);mols.push(p)}
}
rings.push({x,y,forward,life:.52});events.push([age,forward])
}
function ball(x,y,c){let g=ctx.createRadialGradient(x-1.6,y-2,.35,x,y,5);g.addColorStop(0,'#fff');g.addColorStop(.24,c?'#a1ebff':'#ffd699');g.addColorStop(.64,c?'#52b9ed':'#ff884c');g.addColorStop(1,c?'#2773a5':'#bc451b');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,5,0,Math.PI*2);ctx.fill()}
function paint(){
let w=widthG(),lo=300-w/2;
ctx.clearRect(0,0,600,172);ctx.fillStyle='#06182077';ctx.fillRect(0,0,lo,172);ctx.fillRect(600-lo,0,lo,172);
ctx.fillStyle='#638593';ctx.fillRect(lo,0,1,172);ctx.fillRect(600-lo,0,1,172);
for(let p of mols){if(p.pair){let x=4.4*Math.cos(p.angle),y=4.4*Math.sin(p.angle);ball(p.x-x,p.y-y,true);ball(p.x+x,p.y+y,true)}else ball(p.x,p.y,false)}
if($('motion').checked)for(let r of rings){ctx.beginPath();ctx.strokeStyle=r.forward?'#8ee5ff':'#ffa36e';ctx.globalAlpha=Math.min(1,r.life*2.9);ctx.arc(r.x,r.y,11+(.52-r.life)*27,0,Math.PI*2);ctx.lineWidth=1.9;ctx.stroke();ctx.globalAlpha=1}
}
function rates(){return [kh*a*a,kh*b/K]}
function snapshot(){return {a,b,V,K,cat,rate:rates(),t:clock}}
function sample(){return [clock,a,b,...rates()]}
function resetGas(){V=2;K=5;kh=1.5;cat=false;run=!red;clock=1;age=0;a=b=.2;creditF=0;creditR=.5;events=[];rings=[];drag=before=after=null;
$('vol').value=2;$('temp').value=5;$('slow').checked=$('auto').checked=$('cat').checked=false;$('graph').value='c';$('because').hidden=true;$('explain').textContent='Erklärung einblenden';historyG=[[0,.2,.2,.06,.06],sample()];marks=[];populate();drawGas()}
function changeGas(type,initial){
let old=V,nv=+$('vol').value,newK=+$('temp').value,newCat=$('cat').checked;
if(nv===V&&newK===K&&newCat===cat)return;
before=initial||snapshot();let w=widthG();a*=V/nv;b*=V/nv;V=nv;K=newK;cat=newCat;kh=(K===2?3:K===9?.8:1.5)*(cat?8/3:1);
for(let p of mols){p.x=300+(p.x-300)*widthG()/w;confine(p)}if(old!==V)rings=[];
after={...snapshot(),type};if($('auto').checked)run=false;
if(marks[marks.length-1]!==clock){historyG.push([clock,before.a,before.b,...before.rate]);marks.push(clock)}else historyG.pop();
historyG.push(sample());drawGas()}
function advance(dt,seconds){
age+=seconds;
while(dt>1e-8){const h=Math.min(.002,dt),[f,r]=rates(),dn=(f-r)*h;
a-=2*dn;b+=dn;dt-=h;clock+=h;creditF+=f*V*h*100;creditR+=r*V*h*100;
while(creditF>=1){react(true);creditF--}while(creditR>=1){react(false);creditR--}
}
events=events.filter(e=>age-e[0]<=5);
if($('motion').checked){let rem=Math.min(.18,seconds);while(rem>0){move(Math.min(rem,.02));rem-=.02}}
for(let p of mols)p.flash-=seconds;for(let r of rings)r.life-=seconds;rings=rings.filter(r=>r.life>0);
if(clock-historyG[historyG.length-1][0]>.025)historyG.push(sample());
while(historyG.length>2&&historyG[1][0]<clock-12)historyG.shift();
marks=marks.filter(t=>t>=clock-12)
}
function drawGas(){
let v=$('graph').value==='v',i=v?3:1,[f,r]=rates(),units=v?'mol/(L · ZE)':'mol/L',stable=Math.abs(f-r)<.00015;
let width=120*V,end=57+width;
$('shade').setAttribute('width',width);$('shade').setAttribute('opacity',1-Math.exp(-3.1*a));$('plunger').setAttribute('transform','translate('+end+' 0)');
$('handle').setAttribute('transform','translate('+(455+43*(V-1)-end)+' 0)');
$('ram').setAttribute('d','M'+(end+10)+' 83H'+(460+43*(V-1))+'V107H'+(end+10)+'Z');
$('half').disabled=V===1;$('expand').disabled=V===3;$('vtext').textContent=fmt(V)+' L';$('state').textContent=drag?'Kolben bewegen':!run?'Pausiert':stable?'Dynamisches Gleichgewicht':f>r?'Netto mehr N₂O₄':'Netto mehr NO₂';
$('state').classList.toggle('changing',!stable);$('go') .textContent=run?'Ⅱ  Pause':'▶  Weiter';$('step').disabled=run;
$('single').textContent=mols.filter(p=>!p.pair).length;$('pair').textContent=mols.filter(p=>p.pair).length;
$('ff').textContent=events.filter(e=>e[1]).length;$('rr').textContent=events.filter(e=>!e[1]).length;
$('gt').textContent=v?'Hin- und Rückreaktion':'Konzentrationen';
$('gstats').innerHTML=stat(v?'→ Hinreaktion':'NO₂',fmt(v?f:a,3),units,rust)+stat('<i class="dash"></i> '+(v?'← Rückreaktion':'N₂O₄'),fmt(v?r:b,3),units,blue);
let lo=Math.max(0,clock-9),data=historyG.filter(h=>h[0]>=lo).concat([sample()]);
let ymax=v?Math.max(.20,Math.ceil(Math.max(...data.map(h=>Math.max(h[3],h[4])))/.20)*.20):Math.max(.60,Math.ceil(Math.max(...data.map(h=>Math.max(h[1],h[2])))/.20)*.20);
let series=j=>data.map(h=>[h[0],h[j]]);
plot('gplot',[[series(i),rust],[series(i+1),blue,true]],10,ymax,'Zeit / Modelleinheiten (ZE)',v?'v / (mol/(L · ZE))':'c / (mol/L)',marks.map(t=>[t,'↓']),2,lo);
$('time').textContent='t = '+fmt(clock,1)+' ZE';$('kval').innerHTML='K<sub>c</sub> = '+fmt(K,1)+' L/mol';$('pressure').textContent='p / p₀ = '+fmt((a+b)/.4*(K===2?1.08:K===9?.95:1));
$('gphase').textContent=after?'Letzter Eingriff · '+after.type:'Beobachten';
$('ask').textContent=!after?'Reagiert das Gas im Gleichgewicht weiter?':after.type==='Volumen'?'Was springt, was ändert sich allmählich?':after.type==='Temperatur'?'Verschiebt sich die Gleichgewichtslage?':'Was bewirkt der Katalysator?';
let showRate=v||after?.type==='Katalysator';
function tr(title,o){return '<tr><td>'+title+'</td><td>'+fmt(showRate?o.rate[0]:o.a,3)+'</td><td>'+fmt(showRate?o.rate[1]:o.b,3)+'</td></tr>'}
$('historyBox').innerHTML=!after?'':'<table id="history"><thead><tr><th>'+(showRate?'mol/(L · ZE)':'mol/L')+'</th><th>'+(showRate?'v hin':'c(NO₂)')+'</th><th>'+(showRate?'v rück':'c(N₂O₄)')+'</th></tr></thead><tbody>'+tr('Vorher',before)+tr('Sofort',after)+tr('Jetzt',snapshot())+'</tbody></table>';
$('guide').textContent=!run?'Drücke „Weiter“ oder verfolge die Reaktion in einzelnen Schritten.':!after?($('lens').checked?'Die Ringe markieren die Bildung von N₂O₄ (blau) und seinen Zerfall (orange). Wähle dann „Auf 1 L drücken“.':'Vergleiche die Farbe des Gases direkt nach dem Zusammendrücken mit der Farbe einige Sekunden später.'):after.type==='Katalysator'?'Schalte auf Reaktionsraten und vergleiche die beiden Richtungen.':stable?'Vergleiche die Werte direkt nach dem Eingriff mit denen im neuen Gleichgewicht.':'Beobachte die Gasfarbe, die beiden Kurven und die Ereigniszähler.';
let sign=after?after.rate[0]-after.rate[1]:0;
$('because').innerHTML=!after?'Hin- und Rückreaktion laufen im Mittel gleich schnell. Die Konzentrationen bleiben konstant, auch wenn weiterhin Moleküle umgesetzt werden.':(after.type==='Volumen'?'Das Volumen ändert sich von '+fmt(before.V)+' auf '+fmt(after.V)+' L. Zunächst bleiben beide Stoffmengen gleich. Beide Konzentrationen ändern sich um den Faktor '+fmt(before.V/after.V)+'. ':after.type==='Temperatur'?'Die Dimerbildung ist exotherm. Bei höherer Temperatur ist K<sub>c</sub> kleiner, bei niedrigerer größer. Die Konzentrationen springen bei festem Volumen nicht. ':'Der Katalysator beschleunigt beide Richtungen im gleichen Verhältnis. K<sub>c</sub> bleibt gleich. ')+(Math.abs(sign)<1e-7?'Beide Raten sind unmittelbar danach gleich.':sign>0?'Zunächst überwiegt die Dimerbildung. Je zwei NO₂ bilden ein N₂O₄.':'Zunächst überwiegt der Zerfall. Jedes zerfallende N₂O₄ liefert zwei NO₂.');
paint()
}
$('vol').oninput=()=>changeGas('Volumen',drag?.initial);$('vol').onchange=()=>{drag=null;drawGas()};
$('temp').onchange=()=>changeGas('Temperatur');$('cat').onchange=()=>changeGas('Katalysator');
$('half').onclick=()=>{$('vol').value=1;changeGas('Volumen')};$('expand').onclick=()=>{$('vol').value=3;changeGas('Volumen')};
$('lens').onchange=()=>{$('micro').hidden=!$('lens').checked;drawGas()};
$('graph').onchange=drawGas;$('go').onclick=()=>{run=!run;drawGas()};$('step').onclick=()=>{advance(.1,.4);drawGas()};$('greset').onclick=resetGas;
$('explain').onclick=()=>{$('because').hidden=!$('because').hidden;$('explain').textContent=$('because').hidden?'Erklärung einblenden':'Erklärung ausblenden'};
$('motion').checked=!red;

// Titration mit dem Rechenkern aus S17. Die Elektrode erfasst die durchmischte Teilmenge.
function sampleC(){return mode===2?unknown:.1}
function ph(v,kind=$('sample').value){return AcidModels.titration(kind,v,{sampleC:sampleC(),volume:20,titrantC:.1})}
function colour(p){
let key=$('ind').value,def=AcidModels.indicators[key],clear=[201,226,228];
if(key==='universal'){
    const scale=window.SommerChemTitration;
    const hex=scale.color(key,p);
    return [scale.colorName(key,p).toLowerCase(),[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16))];
}
if(!def)return ['farblos',clear];
let t=Math.min(1,Math.max(0,(p-def.low)/(def.high-def.low))),points={
pp:[['farblos',clear],['rosa',[250,173,211]],['pink',[219,40,130]]],
btb:[['gelb',[250,208,37]],['grün',[77,171,94]],['blau',[38,115,214]]],
mr:[['rot',[216,52,54]],['orange',[239,131,41]],['gelb',[251,217,54]]]}[key],i=t<.5?0:1;
return [points[t===0?0:t===1?2:1][0],points[i][1].map((k,j)=>Math.round(k+(points[i+1][1][j]-k)*(2*t-i)))]
}
let ml=0,mode=0,unknown=.08,flow=false,inFlight=null,free=0,swirl=0,ripple=0,clouds=[],lag=0,spin=450;
const bottle='M234 195L234 226Q234 233 226 244L174 318Q161 340 187 347Q249 358 355 348Q393 343 375 318L318 242Q311 232 311 225V195Z';
function labGlass(){
let marks='';for(let i=0;i<=35;i++){let y=12+i*3.4;marks+='<path d="M265 '+y+'h-'+(i%5?7:15)+'" stroke="#173f48" stroke-width=".92"/>';if(i%5===0)marks+=txt(274,y+4,i,'start','fine')}
const metal=grad('m','344c5a 708c99 dee7e7 ffffff 95adb5 3a5562 8da3a8'),soft=grad('base','edf3f1 c7d7d9 b4c9cb 809ba3',true);
$('apparatus').innerHTML=svg(600,431,defs+'<defs>'+metal+soft+grad('room','b5cfce eaf2ee f6f7ed dbe9e5',true)+grad('bench','afc6c7 d5e3df f4f6ed',true)+grad('accent','6b9b9b 306267 18454c 133136',true)+grad('inner','38677c/.33 e0ffff/.25 ffffff/.45 eaffff/.02 ffffff/.20 598498/.33 d9f5fc/.5')+grad('light','f9ffff/.83 ffffff/.08 9dbec3/.12 356b72/.4',true)+
'<filter id="blur"><feGaussianBlur stdDeviation="4"/></filter><filter id="plume"><feGaussianBlur stdDeviation="2.4"/></filter><clipPath id="inside"><path d="'+bottle+'"/></clipPath><clipPath id="liquidclip"><path id="liquidShape"/></clipPath><clipPath id="mag"><rect x="407" y="20" width="157" height="135" rx="14"/></clipPath></defs>'+
'<rect width="600" height="431" fill="url(#room)"/><path d="M0 333H600V431H0Z" fill="url(#bench)"/><path d="M0 335H600" stroke="white"/><g opacity=".17" fill="#fff" filter="url(#blur)"><path d="M10 0H63L86 329H19Z"/><path d="M321 0H364L394 333H352Z"/></g>'+
'<g fill="#234654" opacity=".27" filter="url(#blur)"><ellipse cx="116" cy="394" rx="96" ry="12"/><ellipse cx="286" cy="407" rx="148" ry="14"/><ellipse cx="495" cy="387" rx="80" ry="10"/></g>'+
'<path d="M32 355H168L188 381V393H22V381Z" fill="url(#accent)"/><path d="M32 353H169L188 381H22Z" fill="#42666f"/><ellipse cx="88" cy="367" rx="20" ry="6" fill="#233d46"/><rect x="79" width="18" height="367" fill="url(#m)"/>'+
'<rect x="80" y="64" width="150" height="11" rx="5" fill="url(#rod2)"/><defs>'+grad('rod2','314854 b6c9cc ffffff 778e9c 284551',true)+'</defs>'+
'<rect x="66" y="47" width="44" height="43" rx="6" fill="url(#accent)"/><circle cx="87" cy="68" r="13" fill="url(#m)"/><path d="M82 68h10" stroke="#31444b" stroke-width="3"/><rect x="213" y="59" width="29" height="21" rx="6" fill="url(#accent)"/>'+
'<path d="M236 -3V134L248 147V172L253 168V147L266 134V-3" fill="url(#inner)" stroke="#668f98" stroke-width="1.7"/><path id="titrant" fill="#85c8dc" fill-opacity=".49"/><path d="M241 0V133" stroke="#fff" stroke-width="3" opacity=".8"/>'+marks+
'<path d="M228 60Q252 51 270 61V72Q251 62 228 73Z" fill="url(#rod2)" stroke="#4a646d"/><path d="M132 113H227" stroke="#24565c" opacity=".5"/>'+txt(136,105,'NaOH','start')+
'<rect x="229" y="141" width="42" height="15" rx="5" fill="url(#rod2)" stroke="#41606c"/><g id="tap"><rect x="215" y="143" width="70" height="12" rx="5" fill="url(#accent)" stroke="#13383c"/><circle cx="250" cy="149" r="8" fill="url(#m)"/><path d="M244 149h12" stroke="#1b4a53" stroke-width="2"/><rect x="214" y="134" width="72" height="30" fill="transparent"/></g>'+
'<rect x="138" y="352" width="272" height="55" rx="11" fill="url(#accent)"/><path d="M149 331H392L410 358H138Z" fill="url(#base)" stroke="#718a91"/><rect x="141" y="353" width="266" height="9" rx="3" fill="url(#rod2)"/><ellipse cx="274" cy="346" rx="115" ry="11" fill="#f3f5ef" stroke="#789399"/><ellipse cx="274" cy="347" rx="95" ry="6" fill="#729093" opacity=".5"/>'+
'<rect x="155" y="372" width="74" height="23" rx="4" fill="#071f22" stroke="#658489"/><text id="rpmText" x="221" y="389" text-anchor="end" style="fill:#abf6d5;font: bold 16px monospace"></text><text x="237" y="388" style="fill:#d7e7e4;font-size:13px">min⁻¹</text><circle id="led" cx="307" cy="384" r="4" fill="#7be094"/><g id="dial"><circle cx="366" cy="383" r="20" fill="#13363c"/><circle cx="366" cy="383" r="17" fill="url(#m)"/><circle cx="366" cy="383" r="12" fill="url(#rod2)"/><path id="needle" d="M366 366v10" stroke="#1f454d" stroke-width="3"/></g>'+
'<path d="'+bottle+'" fill="url(#inner)" stroke="#58848e" stroke-width="2"/><g clip-path="url(#inside)"><g clip-path="url(#liquidclip)"><rect x="163" y="224" width="230" height="140" id="liq" opacity=".86"/><rect x="163" y="242" width="230" height="115" fill="url(#light)"/><g id="whorls" filter="url(#plume)"></g><path id="wave" stroke="white" opacity=".73" fill="none" stroke-width="2"/><ellipse id="surface" cx="274" rx="104" ry="6" opacity=".63" stroke="#faffff" stroke-width="1.5"/><ellipse id="ring" cx="251" cy="300" rx="0" ry="0" stroke="#fff" stroke-width="1.9" fill="none"/><ellipse cx="274" cy="342" rx="98" ry="9" fill="#1d5d75" opacity=".16"/><rect id="stir" x="242" y="333" width="65" height="11" rx="5.5" fill="url(#base)" stroke="#64848e"/></g>'+
'<path d="M243 198V226Q242 237 232 251L183 324Q177 336 200 339" stroke="white" stroke-width="6" fill="none" opacity=".72"/><path d="M306 196V228Q306 238 318 253L369 322" stroke="#fff" stroke-width="4" fill="none" opacity=".94"/><path d="M292 202L292 234 353 322Q362 337 336 337" stroke="#f8ffff" stroke-width="10" opacity=".28" fill="none"/><path d="M197 316h23m-12-13h12m-5-13h17m-11-13h12" stroke="#466b74" stroke-width="1.6"/></g>'+
'<path d="M232 194Q271 186 313 194V202Q273 209 232 202Z" fill="url(#inner)" stroke="#56828b"/><ellipse cx="272" cy="194" rx="41" ry="5" fill="#ffffff38" stroke="#89a6a8"/>'+
'<path d="M318 142C366 70 380 205 463 220V246" fill="none" stroke="#25434c" stroke-width="5"/><g transform="rotate(10 318 150)"><rect x="311" y="151" width="15" height="177" rx="6" fill="url(#m)" stroke="#375767"/><rect x="307" y="137" width="23" height="36" rx="4" fill="url(#accent)"/><circle cx="318" cy="328" r="6.5" fill="#1e6a71"/></g>'+
'<rect x="426" y="238" width="145" height="143" rx="16" fill="url(#accent)"/><rect x="426" y="234" width="145" height="137" rx="16" fill="url(#base)" stroke="#52787b"/><rect x="437" y="247" width="123" height="78" rx="8" fill="#143138"/><rect x="441" y="251" width="115" height="70" rx="5" fill="#dcebc8"/><text x="450" y="270" class="labelfill" style="font-size:13px;font-weight:bold">pH</text><text x="547" y="306" text-anchor="end" class="labelfill" style="font:bold 33px monospace" id="meter"></text><circle cx="451" cy="346" r="5" id="stableLed" fill="#10745a"/>'+txt(467,351,'Elektrode','start','fine')+
'<path id="pointerLine" stroke="#295961" opacity=".65" fill="none" stroke-dasharray="3 4"/><rect x="407" y="20" width="157" height="135" rx="14" fill="#f6fbf9" stroke="#91aaa9"/><g clip-path="url(#mag)" style="color:#15373c"><path d="M425 18V157H504V18" fill="url(#inner)" stroke="#6796a1"/><path d="M426 79Q466 99 503 79V157H426Z" fill="#b3dfea" stroke="#4c8294"/><g id="zoomScale"></g><path stroke="#b04623" d="M407 89h96" stroke-dasharray="4 3"/><path d="M410 84l10 5-10 5Z" fill="#b04623"/></g>'+txt(485,177,'Bürette / mL')+txt(149,256,'20,00 mL')+txt(149,274,'Probe')+'<path d="M165 281h27" stroke="#295961" opacity=".65"/><g id="drop" opacity="0"><path d="M0 0C0 6 -6 8 -6 13A6 6 0 0 0 6 13C6 8 0 6 0 0Z" fill="#7dc7d7" stroke="#377682"/><ellipse cx="-2" cy="12" rx="1.3" ry="3" fill="white"/></g>','Bürette mit vergrößertem Meniskus, pH-Elektrode, Erlenmeyerkolben und Magnetrührer').replace(/(steel|glass|darkmetal)/g,'acid-$1');
$('tap').onclick=()=>$('flow').click();$('dial').onclick=()=>{$('rpm').value=spin?0:450;rpmChange()}
}
function level(){return 358-35*Math.pow((20+ml)/20,1.08)-6}
function fillGlass(){
let y=12+ml*3.4;
$('titrant').setAttribute('d','M237 '+(y-2)+'q14 4 28 0V134L253 147V168H248V147L237 134Z');
$('pointerLine').setAttribute('d','M304 '+y+' L407 89');
let scale='';for(let k=Math.max(0,Math.floor(10*ml)-6);k<=Math.min(350,Math.ceil(10*ml)+6);k++){let Y=89+(k-ml*10)*10;scale+='<path d="M504 '+Y+'h-'+(k%5?17:36)+'" stroke="#315361"/>';if(k%5===0)scale+=txt(511,Y+4,fmt(k/10,1),'start','fine')}
$('zoomScale').innerHTML=scale;
fluid(0)
}
function rpmChange(){
spin=+$('rpm').value;$('rpmText').textContent=spin;$('rpmOut').textContent=spin?spin+' min⁻¹':'Aus';$('needle').setAttribute('transform','rotate('+(-130+260*spin/800)+' 366 383)');$('led').setAttribute('fill',spin?'#7be094':'#658187');fluid(0)
}
function fluid(dt){
let speed=.12+spin*.0067;swirl+=dt*spin/61;ripple=Math.max(0,ripple-dt);
free*=Math.exp(-speed*dt);if(free<.00012)free=0;
let mixed=ml-free,p=ph(mixed),goal=ph(ml),[name,rgb]=colour(p),col='rgb('+rgb.join(',')+')';
$('meter').textContent=fmt(p);$('colour').textContent='Lösung · '+name;
let unstable=free>.001||fmt(p)!==fmt(goal);
$('stableLed').setAttribute('fill',unstable?'#b76823':'#10745a');
let note=inFlight?'Zugabe läuft. Beobachte die Spitze der Bürette.':unstable?(spin?'Die Lösung wird durchmischt. Vergleiche Elektrode und Kurve.':'Rührer aus. Die Lauge verteilt sich langsam. Beobachte die Schlieren und schalte den Rührer wieder ein.'):(spin?'Lösung durchmischt.':'Rührer aus.')+' '+(ml===0?'Öffne den Hahn oder gib einen Tropfen zu.':mode===2?'Lies Bürette und Elektrode ab.':'Die Elektrode zeigt pH '+fmt(p)+'.');
if($('mixInfo').textContent!==note)$('mixInfo').textContent=note;
let z=level(),u=red?0:spin/800,dy=u*1.6*Math.sin(swirl*.58),amp=ripple*4;
$('liq').setAttribute('fill',col);$('liquidShape').setAttribute('d','M152 '+(z-4)+'Q213 '+(z+dy)+' 249 '+(z-amp)+'Q274 '+(z+u*10)+' 297 '+(z+dy)+'L400 '+(z-4)+'V360H152Z');
$('surface').setAttribute('fill',col);$('surface').setAttribute('cy',z+1);
$('wave').setAttribute('d','M180 '+(z+7)+'Q237 '+(z+14+dy)+' 267 '+(z+9)+'T370 '+(z+4));
$('stir').setAttribute('transform','translate(274 0) scale('+(red?1:.18+.82*Math.abs(Math.cos(swirl)))+' 1) translate(-274 0)');
let sz=1-ripple/.69;$('ring').setAttribute('rx',red?0:sz*44);$('ring').setAttribute('ry',sz*6);$('ring').setAttribute('cy',z+4);$('ring').setAttribute('opacity',ripple);
let lines='',cc=colour(12)[1].join(',');
for(let c of clouds){c.t+=dt*(.24+spin/230);let t=c.t,x=251+Math.sin(t*2)*24,y=z+Math.min(337-z,5+t*12),opacity=Math.min(.94,Math.exp(-t*.95)*1.8);
if($('ind').value==='none'||red)continue;
for(let i=0;i<3;i++){let dir=i===1?-1:1,reach=dir*(12+Math.sin(t+i)*13+12*t);
let tipX=251+Math.sin(1.7*t+.3*i)*(13+12*t),tipY=z+Math.min(340-z,12+18*t+i*2),curl=Math.sin(t*2.7+i)*16;
lines+='<path d="M'+(251+i*2)+' '+z+' C'+(244+curl)+' '+(z+7)+' '+(x-reach*.4)+' '+(y+9)+' '+tipX+' '+tipY+' q'+(-reach*.5)+' 7 '+(-reach*.75)+' 1 t'+(-10*dir)+' 0" stroke="rgb('+cc+')" stroke-linecap="round" fill="none" stroke-width="'+(7-i*2)+'" opacity="'+opacity*(1-.18*i)+'"/>'}}
$('whorls').innerHTML=lines;clouds=clouds.filter(c=>c.t<4.2&&free>0)
}
function stopFlow(){flow=false;$('flow').textContent='▶  Hahn öffnen';$('tap').setAttribute('transform','rotate(0 250 149)')}
function dose(d){
if(ml>=35||inFlight)return;
inFlight={d:Math.min(d,35-ml),t:0,duration:red ? .1 : flow ? .49 : d>.05 ? .45 : .9};$('drop').setAttribute('opacity',red?0:1);busy(true)
}
function busy(value){
document.querySelectorAll('[data-dose]').forEach(x=>x.disabled=value||!!inFlight||ml+Number(x.dataset.dose)>35.00001);
$('near').disabled=value;$('check').disabled=value
}
function dripStep(dt){
if(!inFlight)return;let d=inFlight;d.t+=dt;let f=Math.min(1,d.t/d.duration),s=cap(f/.57,.05,1),y=171+Math.pow(Math.max(0,(f-.57)/.43),2)*(level()-181);
$('drop').setAttribute('transform','translate(251 '+y+') scale('+s+' '+s+')');
if(f>=1){$('drop').setAttribute('opacity',0);inFlight=null;ml=Math.round((ml+d.d)*100)/100;free+=d.d;ripple=.69;clouds.push({t:0});if(clouds.length>6)clouds.shift();busy(false);updateAcid();if(flow&&ml<35)dose(.05)}
}
function jump(x){stopFlow();inFlight=null;$('drop').setAttribute('opacity',0);ml=x;free=0;clouds=[];ripple=0;busy(false);updateAcid()}
function resetAcid(){$('zoom').checked=false;$('result').textContent=$('guess').value='';jump(0)}
function newUnknown(){let k;do{k=(Math.floor(Math.random()*91)+50)/1000}while(k===unknown||k===.1);unknown=k;resetAcid()}
$('doses').onclick=e=>{if(e.target.dataset.dose){stopFlow();dose(+e.target.dataset.dose)}};
$('flow').onclick=()=>{if(flow)return stopFlow();if(ml>=35)return;flow=true;$('flow').textContent='Ⅱ  Hahn schließen';$('tap').setAttribute('transform','rotate(90 250 149)');dose(.05)};
$('near').onclick=()=>{if(mode===2)return;$('zoom').checked=true;jump(19.9)};
$('rpm').oninput=rpmChange;

function updateAcid(){
let p=ph(ml),weak=$('sample').value==='weak',comp=mode!==2&&$('compare').checked,kind=$('sample').value,other=weak?'hcl':'weak',eq=sampleC()*200;
fillGlass();$('conc').textContent=mode===2?'c der Probe unbekannt':'Probe · 0,100 mol/L';
$('astats').innerHTML=stat('NaOH zugegeben',fmt(ml),'mL')+stat('pH gemischt · '+(weak?'Essigsäure':'Salzsäure'),fmt(p),'',weak?rust:teal);
let zoom=$('zoom').checked,lo=zoom?Math.max(0,Math.min(34,ml-.5)):0;
let data=id=>{let vs=new Set([lo,ml]);for(let i=1;i<(ml-lo)*(zoom?100:10);i++)vs.add(lo+i/(zoom?100:10));for(let d of [-.05,-.01,-.001,0,.001,.01,.05])if(eq+d<=ml&&eq+d>=lo)vs.add(eq+d);return [Array.from(vs).sort((a,b)=>a-b).map(v=>[v,ph(v,id)]),id==='weak'?rust:teal,id==='weak']};
let sets=comp?[data('hcl'),data('weak')]:[data(kind)];
plot('aplot',sets,zoom?1:35,14,'Zugegebene Natronlauge / mL','pH',mode===1?[[eq/2,'½'],[eq,'ÄP']]:[],0,lo);
$('afoot').innerHTML=comp?'<b style="color:var(--a)">━ Salzsäure · pH '+fmt(ph(ml,'hcl'))+'</b><b style="color:var(--rust)"><i class="dash"></i> Essigsäure · pH '+fmt(ph(ml,'weak'))+'</b>':'<span>'+(weak?'┄ Essigsäure':'━ Salzsäure')+'</span><span>Gesamtvolumen '+fmt(ml+20)+' mL</span>';
$('challenge').hidden=mode!==2;$('compareWrap').hidden=mode===2;
$('akick').textContent=['Beobachtungsauftrag','Kurve lesen','Unbekannte Probe'][mode];
if(mode===2){
$('atitle').textContent='Bestimme die Konzentration der Säure.';
$('atext').innerHTML='<p>Dosiere nahe dem Umschlag tropfenweise. Schätze das Äquivalenzvolumen aus der Kurve oder der Farbe. Rechne mit 20,00 mL Probe und 0,100 mol/L NaOH.</p>'
}else if(mode===0){
$('atitle').textContent=ml<15?'Welche Säure startet bei höherem pH?':ml<19?'Wann lohnt es sich, feiner zu dosieren?':ml<21?'Wie viel verändert ein einziger Tropfen?':'Warum nähern sich die Kurven an?';
$('atext').innerHTML='<p>'+(ml<15?'Aktiviere den Vergleich. Gib in 5-mL-Schritten Natronlauge zu und vergleiche die pH-Werte beider Proben.':ml<19?'Gehe jetzt in 1-mL-Schritten bis 19 mL. Beobachte die Steigung beider Kurven.':ml<21?'Vergleiche bei 19,95 mL, 20,00 mL und 20,05 mL den pH und den Indikator. Im Modus „Verstehen“ kannst du diese Stellen direkt ansteuern.':'Vergleiche das Verhalten beider Säuren bei einem Überschuss an Natronlauge. Wechsle zu „Verstehen“, um den Sprung genauer zu untersuchen.')+'</p>'
}else{
let left=Math.abs(2-ml*.1),label=ml===0?'Ausgangslösung':ml===10?'Halbes Äquivalenzvolumen':ml===20?'Äquivalenzpunkt':ml>20?'Laugenüberschuss':weak?'Pufferbereich und Übergang':'Vor dem Äquivalenzpunkt';
$('atitle').textContent=label;
let t=ml===0?(weak?'Essigsäure reagiert nur teilweise mit Wasser.':'Chlorwasserstoff hat seine Protonen praktisch vollständig an Wasser abgegeben.'):ml===20?'2,000 mmol OH⁻ wurden zu 2,000 mmol Säure gegeben. '+(weak?'Acetat wirkt als Base. Der pH liegt über 7.':'Die Lösung ist bei 25 °C neutral.'):ml>20?'Es liegen rechnerisch '+fmt(left,3)+' mmol OH⁻ im Überschuss vor. Die zugegebene Lauge bestimmt jetzt weitgehend den pH.':weak?(ml===10?'Annähernd gleiche Mengen Essigsäure und Acetat liegen vor. Daher ist der pH näherungsweise gleich dem pKₛ von 4,75.':'OH⁻ reagiert mit Essigsäure zu Acetat und Wasser. Nach der Stoffmengenbilanz bleiben '+fmt(left,3)+' mmol Essigsäure. Das Gleichgewicht stellt sich neu ein.'):'Nach der Neutralisation verbleiben rechnerisch '+fmt(left,3)+' mmol H₃O⁺ im Gesamtvolumen.';
$('atext').innerHTML='<p>'+t+'</p><div class="actions">'+[0,10,19.95,20,20.05].map(x=>'<button data-jump="'+x+'">'+fmt(x,x%1?2:0)+' mL</button>').join('')+'</div>';
}
document.querySelectorAll('[data-dose]').forEach(x=>x.disabled=!!inFlight||ml+Number(x.dataset.dose)>35.00001);
$('flow').disabled=ml>=35;if(ml>=35)stopFlow();$('near').hidden=mode===2||ml>=19.9
}
$('areset').onclick=resetAcid;$('new').onclick=newUnknown;
$('sample').onchange=()=>mode===2?newUnknown():resetAcid();
$('zoom').onchange=$('ind').onchange=$('compare').onchange=()=>{stopFlow();updateAcid()};
$('modes').onclick=e=>{let k=[...$('modes').children].indexOf(e.target);if(k<0||k===mode)return;stopFlow();let clear=k===2||mode===2;mode=k;[...$('modes').children].forEach((el,i)=>el.setAttribute('aria-pressed',i===k));if(mode===2)newUnknown();else if(clear)resetAcid();else updateAcid()};
$('atext').onclick=e=>{if(e.target.dataset.jump){stopFlow();jump(+e.target.dataset.jump);document.querySelector('[data-jump="'+ml+'"]').focus({preventScroll:true})}};
$('check').onclick=()=>{stopFlow();let v=Number($('guess').value.trim().replace(',','.')),err=100*(v-unknown)/unknown;$('result').textContent=ml===0?'Führe zuerst eine Titration durch.':!Number.isFinite(v)||v<=0?'Gib einen positiven Zahlenwert in mol/L ein.':(Math.abs(err)<=1.00001?'Treffer innerhalb von ±1 %. ':'Vergleiche deine Ablesung mit dem Kurvensprung. ')+'Sollwert '+fmt(unknown,3)+' mol/L · Abweichung '+(err>0?'+':'')+fmt(err,1)+' % · V(ÄP) = '+fmt(unknown*200)+' mL.'};
$('guess').onkeydown=e=>{if(e.key==='Enter')$('check').click()};
$('full').hidden=!document.fullscreenEnabled;$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('full').hidden=true}};
// Pufferlabor. Der gemeinsame Rechenkern versorgt auch den Kurzversuch im Kapitel.
const bufferLab=(()=>{
const $=id=>document.getElementById('p-'+id);
const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
const {buffer}=AcidModels;
const start=buffer(0,0);
let doses=[],series=[start],showDelta=false,busy=false,timer;
const delta=(x,y)=>(x-y>0.005?'+':'')+fmt(Math.abs(x-y)<.005?0:x-y);
const colors=['#236c8e','#ab4b28'];
function station(i,v){
 const y=275-v*.94;
 let ticks='';
 for(let n=20;n<=140;n+=10){
    let h=275-.94*n;
    ticks+='<path d="M66 '+h+'h'+(n%20?10:17)+'" stroke="#37585c"/>';
    if(!(n%20))ticks+=txt(89,h+4,n,'start','mark');
 }
 return '<g transform="translate('+340*i+' 0)">'+`
 <ellipse cx="176" cy="320" rx="149" ry="15" fill="#204853" opacity=".19"/>
 <rect x="22" y="284" width="297" height="42" rx="10" fill="url(#p-case)"/>
 <rect x="24" y="283" width="293" height="9" rx="5" fill="#ccdede" stroke="#f8ffff"/>
 <rect x="38" y="297" width="163" height="23" rx="5" fill="${colors[i]}"/>
 ${txt(119,314,i?'P · Acetatpuffer':'W · Wasser','middle','name')}
 <circle cx="238" cy="308" r="3" fill="#91ffb4"/>
 <circle cx="280" cy="308" r="16" fill="#0c282d"/><circle cx="280" cy="307" r="14" fill="url(#p-steel)"/>
 <path d="M280 307l7-9" stroke="#2e494e" stroke-width="3" stroke-linecap="round"/>
 <rect x="263" y="93" width="14" height="189" fill="url(#p-steel)"/>
 <path d="M206 62Q205 17 161 17Q129 17 126 80" fill="none" stroke="#20393d" stroke-width="6"/>
 <path d="M50 110H222L216 121V260Q216 282 200 282H67Q49 282 49 260V122L37 112Z" fill="url(#p-glass)" stroke="#75999d" stroke-width="2"/>
 <ellipse cx="130" cy="111" rx="92" ry="7" stroke="#76989c" stroke-width="2" fill="#f3ffff" fill-opacity=".29"/>
 <path d="M54 ${y}V261Q54 276 69 276H197Q211 276 211 261V${y}Z" fill="url(#p-clear)"/>
 <path d="M131 71l18 166" stroke="#374c51" stroke-width="17" stroke-linecap="round"/>
 <g transform="rotate(-6 130 72)"><rect x="119" y="62" width="22" height="45" rx="6" fill="url(#p-case)"/>
 <rect x="122" y="106" width="16" height="132" rx="2" fill="url(#p-steel)"/>
 <rect x="123" y="229" width="14" height="18" rx="7" fill="#324c56"/></g>
 <ellipse cx="132.5" cy="${y}" rx="78.5" ry="6" fill="#cff4f7" fill-opacity=".38" stroke="#699da4"/>
 <g class="ripple" opacity="0"><ellipse cx="85" cy="${y}" rx="24" ry="5" fill="none" stroke="white" stroke-width="2"/></g>
 <ellipse class="rodShadow" cx="133" cy="269" rx="39" ry="5" fill="#506a70" opacity=".3"/>
 <g transform="translate(133 264)"><rect class="stir" x="-35" y="-6" width="70" height="12" rx="6" fill="url(#p-rod)" stroke="#8faeaf"/></g>
 <path d="M60 126v130q0 12 7 12M203 130v125" stroke="#fff" stroke-width="6" opacity=".64" fill="none"/>
 ${ticks}
 <rect x="189" y="38" width="134" height="80" rx="12" fill="url(#p-case)" stroke="#36595a"/>
 <rect x="199" y="47" width="114" height="56" rx="6" fill="#dbeecf" stroke="#0f3038" stroke-width="3"/>
 ${txt(207,66,'pH','start')}<text class="meter" id="p-lcd${i}" x="304" y="93" text-anchor="end"></text>
 <path d="M215 112h80" stroke="${colors[i]}" stroke-width="6" stroke-linecap="round"/>
 <path d="M71 -3H99V46L89 60L87 89H83L81 60L71 46Z" fill="url(#p-glass)" stroke="#75999d" stroke-width="2"/>
 <path d="M74 13h22v32l-10 14-1 26-1-26-10-14Z" fill="#6ba6b7" opacity=".55"/>
 <path d="M76 0v45" stroke="white" stroke-width="3" opacity=".8"/>
 <path d="M95 8H82M95 16H88M95 24H82M95 32H88M95 40H82" stroke="#405962"/>
 <path class="drop" d="M85 88q-11 17 0 17q11 0 0-17Z" fill="#85c6d4" stroke="#478292" opacity="0"/>
 </g>`;
}
// Projektion der Drehung in der horizontalen Ebene. Die Phase bleibt bei neuen Messwerten erhalten.
let stirrers=[];
function rotateBars(){
 const angle=performance.now()*2*Math.PI/580;
 for(const [i,{bar,shadow}] of stirrers.entries()){
   const phase=angle+i*0.83;
   const x=29*Math.cos(phase), y=4.2*Math.sin(phase);
   const length=Math.hypot(x,y);
   bar.setAttribute('x',-length-6);
   bar.setAttribute('width',2*length+12);
   bar.setAttribute('transform','rotate('+(Math.atan2(y,x)*180/Math.PI)+')');
   shadow.setAttribute('rx',Math.abs(x)+10);
 }
}
function syncMotor(){
 if(motionPreference.matches){
   for(const {bar,shadow} of stirrers){
     bar.setAttribute('x',-35);
     bar.setAttribute('width',70);
     bar.removeAttribute('transform');
     shadow.setAttribute('rx',39);
   }
 }else{
   rotateBars();
 }
}
motionPreference.addEventListener('change',syncMotor);
function bench(b){
 const gradients=grad('p-case','739298 355a61 173a41',true)+grad('p-rod','f6ffff ffffff 95b7ba',true)+grad('p-clear','e0f6f7/0.55 b2d7de/0.6 93bac2/0.75',true)+grad('p-room','c2d6d7 f5f8f3 c5d9d6',true);
 $('bench').innerHTML=svg(680,347,defs.replaceAll('id="','id="p-')+'<defs>'+gradients+'</defs><rect width="680" height="347" fill="url(#p-room)"/><path d="M0 248H680V348H0Z" fill="#96b6bd" opacity=".4"/><path d="M0 248H680" stroke="white"/>'+station(0,b.volume)+station(1,b.volume),'Links Wasser und rechts Acetatpuffer mit je einer Dosiervorrichtung und einer pH-Elektrode');
 stirrers=Array.from($('bench').querySelectorAll('.stir'),bar=>({
   bar,shadow:bar.parentNode.parentNode.querySelector('.rodShadow')
 }));
 if(!motionPreference.matches)rotateBars();
 $('lcd0').textContent=fmt(b.water);$('lcd1').textContent=fmt(b.p);
}
function graph(){
 let span=Math.max(10,Math.ceil(doses.length/10)*10);
 let sets=['water','p'].map((key,i)=>[series.map((b,j)=>[j,b[key]-(showDelta?start[key]:0)]),i?rust:blue,i]);
 plot('p-chart',sets,span,showDelta?16:14,'Anzahl der Zugaben',showDelta?'ΔpH':'pH',[],0,0,showDelta?-8:0,true);
}
function draw(){
 const n=doses.length,a=doses.filter(x=>x==='HCl').length,b=series[n],net=n-2*a;
 bench(b);
 $('readings').innerHTML=['water','p'].map((k,i)=>'<div><span>'+(i?'Acetatpuffer':'Wasser')+'</span><b style="color:'+(i?rust:blue)+'">pH '+fmt(b[k])+'</b><small>ΔpH '+delta(b[k],start[k])+'</small></div>').join('');
 $('level').textContent=fmt(b.volume,1)+' mL je Probe';
 $('totals').textContent='Je Gefäß zugegeben · '+fmt(a*.1,3)+' mmol HCl und '+fmt((n-a)*.1,3)+' mmol NaOH';
 $('amounts').innerHTML='<div style="color:var(--blue)">Acetat · CH₃COO⁻<b>'+fmt(b.anion,3)+' mmol</b></div><div style="color:var(--rust)">Essigsäure · CH₃COOH<b>'+fmt(b.ha,3)+' mmol</b></div>';
 $('part').style.width=b.anion*50+'%';
 $('feedback').textContent=n===40?'40 Zugaben erreicht. Prüfe dein Messprotokoll oder starte einen neuen Versuch.':n===0?'Starte mit einer Dosis. Über die Schaltfläche ΔpH kannst du beide Änderungen vom gleichen Nullpunkt aus betrachten.':!net?'Du hast gleiche Stoffmengen HCl und NaOH zugegeben. Vergleiche die Messwerte mit dem Start und achte auf das Volumen.':Math.abs(net)<9?'Gib als Nächstes '+(net<0?'Salzsäure':'Natronlauge')+' zu. Bei welcher Dosis ändert sich der pH des Puffers besonders stark?':Math.abs(net)===9?'Sage vor der nächsten gleichartigen Zugabe voraus, wie viel '+(net<0?'Acetat':'Essigsäure')+' dann rechnerisch übrig bleibt.':'Gib eine Dosis der anderen Lösung zu. Wie verändern sich die Mengen beider Pufferpartner?';
 const acid=net<0,partner=acid?'Acetat':'Essigsäure';
 $('why').innerHTML=!net?'<p>Beide Pufferpartner liegen in ähnlicher Menge vor. Acetat kann Protonen aufnehmen, Essigsäure kann Protonen abgeben.</p>'+(n?'<p>Die zugegebenen Mengen H₃O⁺ und OH⁻ gleichen sich aus. Die Lösungen sind jetzt stärker verdünnt.</p>':''):
 '<p>'+(acid?'Acetat nimmt Protonen auf.':'Essigsäure gibt Protonen ab.')+'</p><strong>'+(acid?'CH₃COO⁻ + H₃O⁺ → CH₃COOH + H₂O':'CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O')+'</strong><p>Nach Verrechnung beider Zugaben ergibt sich ein Überschuss von '+fmt(Math.abs(net)*.1,2)+' mmol '+(acid?'HCl':'NaOH')+' gegenüber der anderen zugegebenen Lösung. '+(Math.abs(net)<10?'Die Stoffmengenbilanz ergibt noch '+fmt(1-Math.abs(net)*.1)+' mmol '+partner+'. Die Anzeige berücksichtigt zusätzlich das Gleichgewicht.':'Die ursprünglich angesetzten 1,00 mmol '+partner+' sind rechnerisch verbraucht. Im Gleichgewicht kann sich ein kleiner Teil zurückbilden. Die Pufferwirkung in dieser Richtung ist stark vermindert.')+'</p>';
 $('undo').disabled=!n;
 $('hcl').disabled=$('naoh').disabled=n>=40;
 graph();
 $('log').innerHTML='<table><thead><tr><th>Zugabe</th><th>pH · W</th><th>ΔpH · W</th><th>pH · P</th><th>ΔpH · P</th></tr></thead><tbody>'+series.map((v,i)=>'<tr><td>'+(i?i+' · '+doses[i-1]:'Start')+'</td><td>'+fmt(v.water)+'</td><td>'+delta(v.water,start.water)+'</td><td>'+fmt(v.p)+'</td><td>'+delta(v.p,start.p)+'</td></tr>').reverse().join('')+'</tbody></table>';
}
function add(kind){
 if(busy||doses.length>=40)return;
 busy=true;
 $('hcl').disabled=$('naoh').disabled=$('undo').disabled=true;
 function finish(){
    doses.push(kind);
    let acid=doses.filter(x=>x==='HCl').length;
    series.push(buffer(acid,doses.length-acid));
    busy=false;draw();
 }
 if(motionPreference.matches)return finish();
 if(typeof Element.prototype.animate==='function'){
   for(let el of $('bench').querySelectorAll('.drop'))el.animate([{opacity:1,transform:'translateY(0)'},{opacity:1,transform:'translateY('+(275-series.at(-1).volume*.94-102)+'px)'},{opacity:0}],{duration:320,easing:'ease-in'});
   for(let el of $('bench').querySelectorAll('.ripple'))el.animate([{opacity:0},{opacity:1},{opacity:0}],{duration:330,delay:260});
 }
 timer=setTimeout(finish,610);
}
$('reset').onclick=()=>{clearTimeout(timer);busy=false;doses=[];series=[start];draw()};
$('undo').onclick=()=>{if(busy||!doses.length)return;doses.pop();series.pop();draw()};
$('hcl').onclick=()=>add('HCl');
$('naoh').onclick=()=>add('NaOH');
for(let id of ['abs','diff'])$(id).onclick=()=>{showDelta=id==='diff';$('abs').setAttribute('aria-pressed',!showDelta);$('diff').setAttribute('aria-pressed',showDelta);graph()};
$('explain').onclick=()=>{let reveal=$('why').hidden;$('why').hidden=!reveal;$('explain').setAttribute('aria-expanded',reveal);$('explain').textContent=reveal?'Erklärung ausblenden':'Erklärung einblenden'};
return {
    open(){if(!stirrers.length)draw();syncMotor()},
    tick(){if(!motionPreference.matches)rotateBars()}
};
})();

// Rückziele sind auf bekannte Seiten und Abschnitte des Kurses beschränkt.
let agclLab, electroLab, glyLab, dnLab;
const electroPath='../Naturstoffe/Aminosaeuren/index.html#';
let electroAllowed=false, glyAllowed=false, dnAllowed=false;
const labRoutes = [
    {id:'dn',hash:'denaturierung',title:'Denaturierung',module:'modul03',
     root:electroPath+'A11/',alt:'modell',label:'Faltungsmodell aus A11',
     origins:{a11:['information','A11 · Denaturierung'],faltung:['modell','A11 · Faltungsmodell']}},
    {id:'gly',hash:'protonierung',title:'Protonierung von Glycin',module:'modul03',
     root:electroPath+'A05/',alt:'modell',label:'Teilchenmodell aus A05',
     origins:{a05:['information','A05 · Zwitterionen'],glycin:['modell','A05 · Teilchenmodell']}},
    {id:'electro',hash:'elektrophorese',title:'Elektrophorese',module:'modul03',
     root:electroPath+'A06/',alt:'modell',label:'Ladungen und Zielpol',
     origins:{a06:['information','A06 · Isoelektrischer Punkt'],richtung:['modell','A06 · Richtungsmodell']}},
    {id:'agcl', hash:'loeslichkeit', title:'Löslichkeitsgleichgewichte', module:'modul01',
     root:'../ChemieLK_Abitur2028_Gleichgewicht/index.html#kapitel/loeslichkeit/',
     alt:'wiederholen/modell', label:'Teilchenmodell am Kristall',
     origins:{teilchen:['wiederholen/modell','Zum Teilchenmodell'], mischen:['ueben/salz-mischen','Zur Mischaufgabe']}},
    {id:'gas', hash:'le-chatelier', title:'Le Chatelier', module:'modul01',
     root:'../ChemieLK_Abitur2028_Gleichgewicht/index.html#kapitel/le-chatelier/',
     alt:'wiederholen/modell', label:'Stoffe zugeben und entnehmen', origins:{modell:['wiederholen/modell','Zum Diagramm']}},
    {id:'acid', hash:'titration', title:'Titration', module:'modul02',
     root:'../SaeureBase/titration.html#', alt:'titrationslabor', label:'Kurvenvergleich und Protokoll',
     origins:{kurven:['titrationslabor','Zum Kurvenvergleich'],'labor-3d':['labor-3d','Zum 3D-Titrationslabor']}},
    {id:'buffer', hash:'puffer', title:'Pufferwirkung', module:'modul02',
     root:'../SaeureBase/puffer.html#', alt:'puffer-kurz', label:'Kurzversuch im Kapitel',
     origins:{b1:['versuch-b1','Zur Aufgabe b1'], b3:['versuch-b3','Zur Aufgabe b3'], reserve:['reserve-labor','Zu den drei Messpunkten']}}
];
function selectedLab(){
    return labRoutes.find(lab => (lab.id!=='dn' || dnAllowed) && (lab.id!=='gly' || glyAllowed) && (lab.id!=='electro' || electroAllowed) && lab.hash === location.hash.slice(1)) || labRoutes.find(lab => lab.id==='gas');
}
const originLab = location.hash.slice(1);
const originPane = new URLSearchParams(location.search).get('aus');
function route(){
    const lab = selectedLab();
    const from = originLab === lab.hash ? originPane : null;
    const module01 = lab.module === 'modul01';
    const electro = lab.id==='electro';
    const dn = lab.id==='dn';
    const gly = lab.id==='gly';
    const module03 = lab.module==='modul03';
    const module = module03 ? electroPath+'start' : module01 ? '../ChemieLK_Abitur2028_Gleichgewicht/index.html#start' : '../SaeureBase/index.html';
    const pane = ['schnellcheck','ueben','vertiefen'].includes(from) ? from : 'wiederholen';
    const paneTitle = {schnellcheck:'Schnellcheck',ueben:'Üben',vertiefen:'Vertiefen',wiederholen:'Wiederholen'}[pane];
    const [target, label] = Object.hasOwn(lab.origins,from) ? lab.origins[from] : dn ? lab.origins.a11 : gly ? ['information','A05 · Zwitterionen'] : electro ? ['information','A06 · Isoelektrischer Punkt'] : [pane,lab.title+' · '+paneTitle];
    const over = from === lab.module;
    $('modul').href = module;
    $('back').href = over ? module : lab.root+target;
    $('back').textContent = '← ' + (over ? (module01 ? 'Chemisches Gleichgewicht' : 'Säure-Base-Gleichgewichte') : label);
    if(module03 && over)$('back').textContent='← Aminosäuren, Peptide und Proteine';
    if(electro && glyAllowed && from==='glycin'){
        $('back').href=electroPath+'A05/modell';
        $('back').textContent='← A05 · Teilchenmodell';
    }
    if(originPane === 'bibliothek') {
        const ziel = new URL('../bibliothek.html',location.href);
        const params = new URLSearchParams(location.search);
        params.delete('aus');
        ziel.search = params;
        $('back').href = ziel;
        $('back').textContent = '← Modelle und Labore';
    }
    $('chapter').href = lab.root+(module03?'information':'wiederholen');
    const partner=$('partner');
    partner.hidden=!((gly || electro) && glyAllowed && electroAllowed);
    if(!partner.hidden){
        partner.href=gly?'#elektrophorese':'#protonierung';
        partner.textContent=gly?'A06 · Elektrophorese':'A05 · Protonierung';
    }else partner.removeAttribute('href');
    $('practice').href = lab.root+'ueben';
    $('comparison').href = lab.root+lab.alt;
    $('comparison').textContent = lab.label;
    document.title = lab.title+' · Virtuelles Labor · SommerChem';
    stopFlow();
    if(agclLab && active==='agcl' && lab.id!=='agcl')agclLab.suspend(true);
    if(lab.id==='agcl'){
        if(!agclLab)agclLab=createAgClLab(from);
        else if(active!=='agcl')agclLab.suspend(false);
    }
    if(electroLab && active==='electro' && !electro)electroLab.suspend();
    if(electro && !electroLab)electroLab=createElectroLab();
    if(glyLab && active==='gly' && !gly)glyLab.suspend();
    if(gly && !glyLab)glyLab=createGlyLab();
    if(dnLab && active==='dn' && !dn)dnLab.suspend();
    if(dn && !dnLab)dnLab=createDenaturationLab();
    active=lab.id;
    for(const entry of labRoutes){
        $(entry.id).hidden = entry !== lab;
        $(entry.id+'Tab').setAttribute('aria-pressed',String(entry === lab));
    }
    if(lab.id==='acid'){updateAcid();busy(!!inFlight)}
    if(lab.id==='gas')drawGas();
    if(lab.id==='buffer')bufferLab.open();
}
for(const lab of labRoutes)$(lab.id+'Tab').onclick=()=>{location.hash=lab.hash};
$('partner').onclick=e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    e.preventDefault();
    location.hash=$('partner').hash;
    $('inhalt').focus({preventScroll:true});
    window.scrollTo(0,0);
};
window.addEventListener('hashchange',route);
if(typeof kurszugang!=='undefined')kurszugang.modul03.then(zugang=>{
    glyAllowed=zugang.erlaubt('A05');
    electroAllowed=zugang.erlaubt('A06');
    dnAllowed=zugang.erlaubt('A11');
    $('dnTab').hidden=!dnAllowed;
    $('glyTab').hidden=!glyAllowed;
    $('electroTab').hidden=!electroAllowed;
    if((location.hash==='#denaturierung' && dnAllowed) || (location.hash==='#elektrophorese' && electroAllowed) || (location.hash==='#protonierung' && glyAllowed))route();
});
document.querySelector('.sprung').onclick=e=>{e.preventDefault();$('inhalt').focus()};

document.addEventListener('visibilitychange',()=>{if(document.hidden)stopFlow();last=performance.now()});
let last=performance.now(),painted=0;
function tick(){
let now=performance.now(),dt=Math.min(.17,(now-last)/1000);if(dt<.012)return;last=now;
if(active==='gas'){
 if(run&&!drag){let s=$('slow').checked ? .25 : 1;advance(dt*.25*s,dt*s);
 if(now-painted>100){drawGas();painted=now}else if(!$('micro').hidden)paint()}
}else if(active==='acid'){dripStep(dt);fluid(dt)}
else if(active==='buffer'){bufferLab.tick()}
else if(active==='agcl'){agclLab.tick()}
}
cylinder();labGlass();resetGas();rpmChange();updateAcid();route();
function animate(){tick();requestAnimationFrame(animate)}
requestAnimationFrame(animate);
setInterval(()=>{if(performance.now()-last>44)tick()},42);


})();
