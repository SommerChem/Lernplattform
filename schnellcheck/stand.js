// Eine Runde ist eine atomare Einheit im Lernstand. Der Fachabschluss bleibt unabhängig.
window.SommerRunde=(()=>{
'use strict';
const base=new URL('../',document.currentScript.src).pathname;
const frage=(id,i)=>id+'-'+String(i+1).padStart(2,'0');
const buchstaben=n=>'abcd'.slice(0,n).split('');
const passt=(soll,auswahl)=>soll.length===auswahl.length&&soll.every(a=>auswahl.includes(a));
const korrekt=(q,auswahl)=>passt(q.richtig,auswahl);
function mischen(liste){
 const a=liste.slice();
 for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a;
}
function runde(qs,list=Object.keys(qs),alt=null){
 return {list,pos:0,order:list.map(i=>mischen(qs[i].ids)),pick:[],checked:false,hint:false,
   attempts:alt?alt.attempts+1:0,first:alt?.first||{},last:alt?.last||{}};
}
function pruefen(s,qs){
 const i=s.list[s.pos],q=qs[i];
 if(!q||s.checked||!s.pick.length)return;
 s.last[i]=korrekt(q,s.pick);
 s.first[i]??=s.last[i];s.checked=true;s.hint=false;
}
function weiter(s){
 if(!s.checked)return;
 s.pos++;s.checked=false;s.pick=[];s.hint=false;
}
// In 6.20 hatten alle damaligen Kapitel fünf Fragen, S09 sieben.
// Bei Wiederholungen enthält nur der Erstversuch noch den ganzen Fragensatz.
const umfang620=new Map();
for(const [modul,anzahl] of Object.entries({B:21,G:5,S:18,A:13})){
 for(let i=1;i<=anzahl;i++){
  const id=modul+String(i).padStart(2,'0');
  umfang620.set(id,id==='S09'?7:5);
 }
}
function rundenIds(s,qs){
 const ids=Object.keys(qs),n=s.attempts?Object.keys(s.first).length:s.list.length;
 if(n===ids.length)return ids;
 return n<ids.length&&n===umfang620.get(ids[0]?.split('-')[0])?ids.slice(0,n):[];
}
function gueltig(s,qs){
 const teil=(a,b)=>Array.isArray(a)&&a.length<=b.length&&new Set(a).size===a.length&&a.every(k=>b.includes(k));
 const bool=v=>typeof v==='boolean';
 const objekt=v=>v&&typeof v==='object'&&!Array.isArray(v);
 if(!objekt(s)||!passt(Object.keys(s),['list','pos','order','pick','checked','hint','attempts','first','last'])||
    !Array.isArray(s.list)||!s.list.length||!objekt(s.first)||!objekt(s.last)||
    !Number.isInteger(s.pos)||s.pos<0||s.pos>s.list.length||
    !Number.isSafeInteger(s.attempts)||s.attempts<0||!bool(s.checked)||!bool(s.hint))return false;
 const ids=rundenIds(s,qs);
 if(!teil(s.list,ids)||
    !Array.isArray(s.order)||s.order.length!==s.list.length||!s.order.every((row,j)=>Array.isArray(row)&&passt(qs[s.list[j]].ids,row)))return false;
 const q=qs[s.list[s.pos]],next=s.pos+Number(s.checked);
 if(!teil(s.pick,q?.ids||[])||(!q?.multi&&s.pick.length>1)||(!q&&s.hint)||s.checked&&(!s.pick.length||s.hint||!q))return false;
 const answered=s.attempts?ids:s.list.slice(0,next);
 if(![s.first,s.last].every(o=>passt(Object.keys(o),answered)&&Object.values(o).every(bool)))return false;
 if(!s.attempts&&(s.list.join()!==ids.join()||answered.some(i=>s.first[i]!==s.last[i])))return false;
 if(s.attempts&&ids.some(i=>s.list.includes(i)?s.first[i]||s.list.indexOf(i)>=next&&s.last[i]:!s.last[i]))return false;
 return !s.checked||s.last[s.list[s.pos]]===korrekt(q,s.pick);
}
function beschreibung(s){
 const n=Object.keys(s.first).length;
 return (s.pos===s.list.length?'Ausgewertet':(s.attempts?'Wiederholung':'Frage')+' '+(s.pos+1)+' von '+s.list.length+(s.checked?' · geprüft':s.pick.length?' · Auswahl begonnen':''))+
   (n?' · Erstversuch '+Object.values(s.first).filter(Boolean).length+' von '+n+' richtig'+(s.attempts?' · jetzt '+Object.values(s.last).filter(Boolean).length+' richtig':''):' · noch keine Antwort geprüft');
}
// Erst nach der Auswertung laden Kapitel das gemeinsame Register nach.
const registerURL=new URL('register.js?v=6.24',document.currentScript.src);
function belohnung(){
 if(!window.lkSchreibspeicher || (window.SommerChemBereiche && SommerChemBereiche.aktiv !== 'lk'))return;
 try{
  const store=window.lkSchreibspeicher(),prefix='chemie-lk-2028:'+base;
  const key=prefix+'extras:v1:erworben', earned=JSON.parse(store.getItem(key)??'[]');
  if(!Array.isArray(earned)||earned.includes('W16'))return;
  if(!window.SommerRegister){
   const script=document.createElement('script');
   script.src=registerURL;
   script.onload=()=>{if(window.SommerRegister)belohnung()};
   document.head.append(script);
   return;
  }
  const modules=['00','01','02'];
  const checks=Object.entries(SommerRegister).filter(([,c])=>modules.includes(c.m));
  if(!modules.every(m=>checks.some(([,c])=>c.m===m)))return;
  for(const [id,{shape}] of checks){
   const state=JSON.parse(store.getItem(prefix+'schnellcheck:v1:'+id));
   // Eine gezielte Wiederholung setzt bereits eine komplette erste Runde voraus.
   if(!state||(!state.attempts&&state.pos!==state.list?.length))return;
   const qs=Object.fromEntries(shape.map(([n,...richtig],i)=>[frage(id,i),{
    ids:buchstaben(Number(n)),richtig,multi:richtig.length>1
   }]));
   if(!gueltig(state,qs))return;
  }
  store.setItem(key,JSON.stringify([...earned,'W16']));
  window.lkRegulaer(['W16']);
  window.dispatchEvent(new CustomEvent('lk-design',{detail:['W16']}));
 }catch{/* Gesperrte oder beschädigte Speicherstände unverändert lassen. */}
}
window.addEventListener('pageshow',()=>{if(window.SommerRegister)belohnung()});
return {belohnung,base,frage,buchstaben,korrekt,runde,pruefen,weiter,gueltig,beschreibung,rundenIds};
})();
