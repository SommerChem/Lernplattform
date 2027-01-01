// SommerChem · S17. Erzeugt mit Entwicklung/V6/6_19M/einbinden.py.
(() => {
'use strict';
const host = document.getElementById('versuch-3d');
const pane = host.closest('[data-pane]');
const root = host.attachShadow({mode:'open'});
root.innerHTML = String.raw`<style>
*{box-sizing:border-box}
:host{font:15px -apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif;color:#142e45;--teal:#007b73;--border:#dae4ec;--muted:#516980;--gap:clamp(15px,1.5vw,26px);--head:76px;--pad:clamp(17px,1.55vw,26px)}
h1,h2,p{margin:0}

header,.brand,nav,button,h2,.line,.buttons,.drag,.segmented,.controls,.stage-options,.temp,.switch,.legend,.legend>*,.compact{display:flex;align-items:center}
header{height:var(--head);padding:0 2.1vw;background:white;border-bottom:1px solid var(--border);gap:clamp(15px,1.6vw,30px)}
.brand{font-size:23px;font-weight:750;letter-spacing:-.95px}
.brand svg{margin-right:10px}
.brand span,.readings div:first-child strong,h2 svg{color:var(--teal)}
h1{font-size:19px;padding:4px 0 4px 1.6vw;border-left:1px solid var(--border);letter-spacing:-.5px;font-weight:640}
nav{gap:7px}
button,select,input{font:inherit;color:inherit}
button,select{cursor:pointer;background:white;border:1px solid #d2dfe8;border-radius:10px;height:40px;padding:0 14px;font-size:14px;font-weight:550;transition:background-color .15s,box-shadow .15s}
button{gap:8px;justify-content:center;white-space:nowrap}
button:not(:disabled):hover,select:hover{background-color:#edf6f6;border-color:#95b9bf}
button:active:not(:disabled){transform:translateY(1px)}
button:disabled{opacity:.42;cursor:default}
:focus-visible{outline:3px solid #00a999;outline-offset:2px}
.primary{color:white;background:var(--teal);border:0}
.primary:not(:disabled):hover{background:#006861}
nav button{border:0;padding:0 10px}
.segmented{background:#edf2f6;padding:4px;border-radius:12px;gap:2px}
.segmented button{background:transparent;border:0;height:34px;color:#496077;font-size:13px;border-radius:9px}
.segmented button svg,.temp svg,#labels svg,.drag svg{width:17px;height:17px}
.segmented button[aria-pressed=true]{color:var(--teal);background:white;box-shadow:0 1px 5px #0e2e451c;font-weight:650}
.modes{margin-left:auto}
main{display:grid;grid-template-columns:minmax(0,1fr) clamp(400px,35vw,566px);gap:var(--gap);padding:var(--gap);min-height:calc(100dvh - var(--head));max-width:1840px;margin:auto}
.lab,aside section,dialog{border:1px solid var(--border);border-radius:19px;box-shadow:0 3px 8px #18335205;background:white}
.lab{display:flex;flex-direction:column;overflow:hidden}
.stage{position:relative;flex:1;min-height:450px;container-type:size;overflow:hidden;background:radial-gradient(ellipse at 54% 40%,#fbfdff,#e6eff6 68%,#d1dfec 110%)}
.stage:before{content:'';position:absolute;inset:0;pointer-events:none;background:url('${new URL('labor.png',document.currentScript.src).href}') center/100% 100% no-repeat;opacity:var(--room-opacity,1);transform-origin:50% 0;transform:scale(var(--room-scale,1))}
#scene{position:absolute;inset:0;--reserve:48px;cursor:grab}
#scene:active{cursor:grabbing}
.tools,.stage-options,.drag,.label,.views,.compact{position:absolute}
.tools,.stage-options button,.label,.views,.compact{box-shadow:0 4px 16px #16365014,0 1px 3px #15395b0c;background:#ffffffed;border:1px solid #ffffffbc;backdrop-filter:blur(14px)}
.tools{left:18px;top:18px;border-radius:12px;overflow:hidden}
.tools button,.buttons button,#close,#full,#undo{width:39px;height:39px;padding:0}
.tools button,.buttons button,#close,#undo{border:none;background:transparent}
.tools button{border-radius:0}
.tools button+button{border-top:1px solid #e5ebf1}
.stage-options{right:18px;top:18px;gap:8px}
#labels{font-size:13px;color:var(--teal)}
#labels[aria-pressed=false]{color:var(--muted);background:#ffffffb8}
.views{bottom:15px;left:18px}
.views button{padding:0 12px}
.views button[aria-pressed=true]{background:#e1f4f0;box-shadow:none;color:#006e66}
.drag{bottom:27px;right:22px;gap:7px;font-size:13px;font-weight:500;color:#3c5870;pointer-events:none}
.label{padding:10px 14px;line-height:1.55;border-radius:12px;color:#3c5870;font-size:13px;pointer-events:none;font-weight:500;top:var(--pos,50%);transform:translateY(-50%)}
.label strong{display:block;color:#19354f;font-size:16px;letter-spacing:-.25px}
.sample span+span:before{content:' · '}
.base{left:calc(var(--end,54%) + var(--length));--length:12cqh}
.sample{right:calc(var(--end,55%) + var(--length));--length:14cqh}
.label:before,.label:after{content:'';position:absolute;top:50%;background:#476a83}
.label:before{height:1.5px;width:var(--length)}
.label:after{width:7px;height:7px;border-radius:50%;margin-top:-3px;box-shadow:0 0 0 2px #ffffffcc}
.base:before{right:100%}.base:after{right:calc(100% + var(--length) - 3px)}
.sample:before{left:100%}.sample:after{left:calc(100% + var(--length) - 3px)}
.dock{padding:17px var(--pad) 21px;border-top:1px solid var(--border)}
.controls{gap:14px}
.line{justify-content:space-between}
h2{font-size:17px;font-weight:660;gap:9px;letter-spacing:-.38px}
h2 svg{width:20px;height:20px}
select{appearance:none;padding:0 29px 0 12px;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='15' height='15' viewBox='0 0 24 24'%3E%3Cpath d='m5 9 7 7 7-7' fill='none' stroke='%23354c64' stroke-width='2'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 10px center}
#rate{height:34px;font-size:13px}
#undo{color:var(--muted);width:32px;height:33px}
.switch{position:relative;gap:8px;font-size:13px;font-weight:550;cursor:pointer}
.switch input{position:absolute;opacity:0;width:100%;height:100%;margin:0;cursor:pointer}
.switch span{background:#a6b6c1;width:32px;border-radius:12px;padding:3px;transition:background-color .2s}
.switch span:before{content:'';display:block;width:13px;height:13px;border-radius:50%;background:white;transition:transform .2s}
.switch input:checked+span{background:var(--teal)}
.switch input:checked+span:before{transform:translateX(13px)}
.switch input:focus-visible+span{outline:3px solid #00a999;outline-offset:2px}
.actions,.fields,.readings{display:grid;gap:10px}
.actions{grid-template-columns:1.36fr 1fr 1fr 1.12fr;margin-top:14px}
.actions button{height:47px;font-size:15px;padding:0 6px}
.actions button:not(.primary){background-color:#f8fafc}
.actions button:not(.primary):not(:disabled):hover{background-color:#e4f6f2}
.actions svg{width:17px}
aside{display:flex;flex-direction:column;gap:calc(var(--gap)*.84);min-width:0}
aside section{padding:var(--pad)}
.temp{color:var(--muted);font-size:13px;font-weight:500;gap:3px}
.fields{grid-template-columns:1fr 1.16fr;margin-top:18px}
label,.readings div>span{font-size:13px;color:var(--muted);font-weight:500}
.fields label{min-width:0}
label select{display:block;width:100%;margin-top:7px;color:#152e45;height:42px}
.data,.graph{flex:1;display:flex;flex-direction:column}
.readings{grid-template-columns:.94fr 1.24fr 1fr;font-variant-numeric:tabular-nums;padding-bottom:var(--pad);border-bottom:1px solid var(--border)}
.readings div+div{border-left:1px solid var(--border);padding-left:clamp(12px,1.24vw,22px)}
.readings strong{display:flex;align-items:baseline;font-size:clamp(28px,2.4vw,40px);margin-top:6px;letter-spacing:-1px;line-height:1.15;gap:5px}
.readings div:last-child strong{font-size:15px;height:clamp(32px,2.76vw,46px);align-items:center;gap:7px;letter-spacing:-.25px;font-weight:600}
#swatch{display:inline-block;width:17px;height:17px;border-radius:50%;box-shadow:inset 0 0 0 1px #132f4615}
small{font-size:15px;letter-spacing:0;font-weight:500}
.graph{padding-top:12px}
.buttons{margin-right:-9px;color:var(--muted)}
#chart{flex:1;min-height:165px;margin-top:7px;position:relative}
.legend{gap:22px;justify-content:center;margin-top:16px;color:var(--muted);font-size:12px;font-weight:500}
.legend>*{gap:7px;font-size:inherit}
.legend span:before,.legend label:before{content:'';width:22px;border-top:3px solid #00847c}
.legend label:before{border-top:2px dashed #8ca6bf}
.legend label,.legend input{cursor:pointer}
.legend input{margin:0;accent-color:var(--teal);width:15px;height:15px;order:2}
.note{background:#e0f4f0;border-color:#bde5dd;color:#174e50;padding-block:15px 19px}
.note h2{font-size:15px;color:#006e66;gap:7px}
.note p{margin-top:6px;line-height:1.48;font-size:14px;min-height:2.96em}
#evaluate{background:transparent;border:none;height:30px;font-size:13px;gap:5px;padding:0 7px;margin-right:-7px;color:#006b64;font-weight:650}
#evaluate span{font-size:18px}
#evaluate:hover{background:#fff9}
dialog{padding:24px;color:inherit;width:min(600px,94vw);max-height:88dvh;box-shadow:0 20px 70px #1127372a}
dialog::backdrop{background:#10283d60;backdrop-filter:blur(4px)}
dialog .line{margin-bottom:12px}
article{line-height:1.55;max-height:65dvh;overflow:auto;overflow-wrap:anywhere;padding:0 4px 4px}
h3,summary{font-size:15px;color:var(--teal);font-weight:620}
summary{cursor:pointer;padding:12px 0}
details{border-top:1px solid var(--border)}
ol{padding-left:22px;margin:0}li,article p{margin-bottom:12px}
dialog.wide{width:min(920px,94vw)}
.wide #chart{height:52dvh}
table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}
th,td{text-align:right;padding:8px;border-bottom:1px solid var(--border)}
th{position:sticky;top:0;background:#f1f6fa}
dialog .buttons{gap:10px;justify-content:flex-end;margin:14px 0 0}
dialog .buttons button{width:auto;padding:0 14px;border:1px solid var(--border)}
dialog .buttons button.primary{background:var(--teal);color:white}
dialog .buttons button.primary:hover{background:#006861}
form{padding:16px;background:#eff6f8;border-radius:14px;margin:14px 0}
form input{width:100%;padding:10px;border:1px solid #b1c8d4;border-radius:8px;margin:6px 0 14px;background:white;font-size:16px}
form .fields{margin-top:0;grid-template-columns:1fr 1fr}
#feedback{font-size:14px;font-weight:550;margin:10px 0 0;color:#8f440f}
#feedback:empty{display:none}
#feedback.correct{color:#006961}
.compact{right:16px;bottom:15px;height:42px;padding:0 12px;border-radius:11px;gap:12px;font-size:14px;font-weight:650;font-variant-numeric:tabular-nums}
.compact span:first-child{color:var(--teal)}
.focused main{grid-template-columns:1fr;max-width:none;padding:10px}
.focused aside,.focused header,.focused .drag{display:none}
.focused main{min-height:100dvh}
.focused .compact{display:flex}
.focused{overflow:auto}
[hidden]{display:none!important}
@container (max-width:660px) or (aspect-ratio < 1.15){
 .drag{display:none}.label{padding:7px 10px;font-size:12px}.label strong{font-size:14px}
 .sample{--length:6cqh}.sample span{display:block}.sample span+span:before{content:none}
 .views{left:50%;transform:translateX(-50%)}
}
@container (max-width:510px) or (aspect-ratio < .95){
 .base{right:10px;left:auto}.sample{right:auto;left:10px}.label:before,.label:after{display:none}
 .label{font-size:11px;padding:6px 8px}
 .base{top:29%}.sample{top:65%}
 .tools{left:10px;top:10px}.stage-options{right:10px;top:10px;gap:4px}#labels{height:36px;font-size:12px;padding:0 9px}#full,.tools button{height:36px;width:36px}
 .views button{font-size:12px;padding:0 10px;gap:5px}.views{bottom:9px}
}
@container (max-width:350px){.views button{padding:0 8px}.views button svg,#labels svg{display:none}.label{padding:5px}.label strong{font-size:12px}}
@media(min-width:916px) and (max-height:790px){
 :host{--head:62px;--gap:12px;--pad:15px}
 .stage{min-height:388px}.dock{padding:12px 16px 16px}.actions{margin-top:10px}.actions button{height:43px}
 .graph{padding-top:7px}#chart{margin-top:3px;min-height:144px}.legend{margin-top:9px}
 .fields{margin-top:10px}.fields select{height:38px;margin-top:5px}
 .note{padding-block:10px 13px}.note p{margin-top:3px;font-size:13px}
}
@media(max-width:1130px){
 nav button span{display:none}nav button{width:37px;padding:0}
 .controls{gap:9px}.actions{gap:6px}.actions button{font-size:13px;gap:4px}
 .dock{padding:12px 14px 15px}.switch{font-size:12px}
 .readings{gap:5px}.readings div:last-child strong{font-size:14px}
}
@media(max-width:940px){.dock h2{font-size:15px}.dock h2 svg{display:none}.controls{gap:6px}.actions button{font-size:12px}.actions svg{width:14px}}
@media(max-width:915px){
 :host{--head:63px;--gap:12px}
 main{grid-template-columns:1fr;max-width:760px}
 header{gap:10px}
 .brand{font-size:19px}.brand svg{width:32px;height:32px;margin-right:6px}
 h1{font-size:16px}.modes button{padding:0 9px}nav{gap:0}
 .stage{min-height:clamp(385px,55dvh,590px)}.actions button{font-size:14px}
 aside,.data{display:contents}
 .lab{grid-row:1}.data .readings,.graph{background:white;border:1px solid var(--border);border-radius:16px;padding:15px 20px}
 .readings{grid-row:2}.note{grid-row:3}.settings{grid-row:4}.graph{grid-row:5}
 .readings div+div{padding-left:12%}
 #chart{min-height:228px}.note p{min-height:0}
 .focused .stage{min-height:calc(100dvh - 163px)}
}
@media(max-width:730px){
 :host{--head:107px;--gap:9px;--pad:14px}
 header{display:grid;grid-template-columns:1fr auto;height:var(--head);padding:8px 13px;gap:6px}
 nav{grid-column:2;grid-row:1/3}
 h1{grid-row:2;font-size:13px;padding:0;margin:-7px 0 0 37px;border:0}
 .modes{grid-column:1/-1;width:100%;margin:0;padding:3px}
 .modes button{flex:1;height:32px;font-size:12px}
 .stage{min-height:clamp(340px,48dvh,470px)}
 .actions button{height:40px;font-size:13px}
 .dock{padding:10px}.actions{margin-top:8px}
 .dock h2{font-size:14px}.controls{gap:7px}
 #rate{font-size:12px;padding:0 20px 0 7px;background-position:right 4px center}
 .switch{gap:5px}.switch span{width:27px}.switch span:before{width:11px;height:11px}.switch input:checked+span:before{transform:translateX(10px)}
 .readings div+div{padding-left:10px}.data .readings{padding:12px 14px}
 .readings strong{font-size:25px}.readings div>span{font-size:12px}.readings div:last-child strong{height:29px;font-size:13px;gap:5px}
 .readings small{font-size:13px}#swatch{width:14px;height:14px}
 .fields{margin-top:12px;gap:7px}.fields select{font-size:13px;padding-left:8px;padding-right:19px;background-position:right 4px center}
 .note{padding:9px 14px 14px}.note p{margin-top:3px;font-size:13px}
 dialog{padding:13px}.focused .compact{right:50%;transform:translateX(50%);bottom:57px;font-size:12px;height:31px}
 .focused #scene{--reserve:90px}
}
@media(max-width:520px){
 .actions{grid-template-columns:1fr 1fr 1.15fr}
 #run{grid-column:1/-1}
 .focused .stage{min-height:calc(100dvh - 190px)}
 .stage:before{background-size:auto 100%}
}
@media(max-width:380px){
 .fields{grid-template-columns:1fr}.dock h2{font-size:12px}.controls{gap:3px}
 .switch{font-size:11px}.readings strong{font-size:21px}.readings div:last-child strong{height:24px;font-size:12px}#swatch{width:11px;height:11px}
 .actions button{font-size:12px}.actions svg{display:none}.readings div>span{font-size:11px}
 .modes button{padding:0 4px}.modes button svg{width:15px}
}
@container(max-width:440px){
 #labels span{display:none}#labels svg{display:block}
 #labels{width:36px;padding:0}
}
@media(min-width:916px) and (max-width:1070px){.readings div:last-child strong{gap:4px;font-size:13px}}
@media(max-width:550px){dialog .buttons{flex-wrap:wrap}dialog .buttons button{padding:0 8px;font-size:13px}}
.fallback .drag{display:flex;font-size:12px}
.fallback #scene{cursor:default}
@container(max-width:660px){.fallback .drag{display:none}}
.sample strong em{font-size:11px;font-style:normal;color:var(--muted);font-weight:500;letter-spacing:0;margin-left:7px}
@container(max-width:660px) or (aspect-ratio < 1.15){.sample strong em{display:block;margin-left:0}}
@container(max-width:510px){.sample{top:61%}}
@media(max-width:360px){.dock h2{font-size:0}.dock h2:after{font-size:13px;content:"NaOH"}.switch{white-space:nowrap}.dock h2{gap:0}}
@media(min-width:916px) and (max-width:950px){.focused .drag{display:none}.focused .views{left:15px;transform:none}}
#universalScale{margin-top:14px}
.spectrum{height:8px;position:relative;border-radius:6px}
.spectrum:before{content:'';position:absolute;left:var(--reading);top:50%;transform:translate(-50%,-50%);width:5px;height:13px;border:2px solid white;box-shadow:0 0 0 1.5px #163348,0 1px 5px #1235;border-radius:4px}
.ticks{display:grid;grid-template-columns:1fr 1fr 1fr;margin-top:6px;color:var(--muted);font-size:11px;font-weight:550}
.ticks span:nth-child(2){text-align:center}
.ticks span:last-child{text-align:right}
.data:has(#universalScale:not([hidden])) .readings{border:0;padding-bottom:0}
@media(min-width:916px) and (max-width:1180px){#indicator{font-size:13px;padding-left:9px;padding-right:24px;background-position:right 6px center}}
@media(max-width:915px){
 #universalScale{grid-row:3;margin:-10px 0 0;padding:4px 18px 10px;background:white;border-radius:0 0 16px 16px;border:1px solid var(--border);border-top:0}
 .data:has(#universalScale:not([hidden])) .readings{border:1px solid var(--border);border-bottom:0;border-radius:16px 16px 0 0;padding-bottom:7px}
 main:has(#universalScale:not([hidden])) .note{grid-row:4}
 main:has(#universalScale:not([hidden])) .settings{grid-row:5}
 main:has(#universalScale:not([hidden])) .graph{grid-row:6}
}

.fallback:before{display:none}

/* S17 übernimmt die Kursfarben. Laborlicht und Indikatorfarben bleiben konstant. */
:host{display:block;color:var(--kurs-text);--border:var(--kurs-linie);--muted:var(--kurs-sekund);--teal:var(--kurs-akzent);--gap:16px;--pad:18px}
.studio{--card:var(--kurs-karte);--soft:var(--kurs-hell);--ink:var(--kurs-text);--page:var(--kurs-seite)}
header{height:auto;min-height:56px;padding:0 0 14px;gap:12px;background:none;border:0}
.titel h2{font:650 24px/1.2 Georgia,serif;letter-spacing:-.6px}
.titel p{margin-top:5px;font-size:13px;color:var(--muted)}
main{padding:0;grid-template-columns:minmax(0,1.52fr) minmax(390px,1fr);min-height:clamp(580px,calc(100dvh - 185px),810px)}
header nav{gap:4px}
header nav button{padding:0 9px}
.lab,aside section,dialog,.readings,.graph{background:var(--card);border-radius:13px}
button,select,form input,.fields select{color:var(--ink);border-color:var(--border);background-color:var(--card)}
select{background-image:none;appearance:auto;padding-inline:10px}
#rate,#indicator,#acid{padding-inline:7px}
button:not(:disabled):hover,select:hover,.actions button:not(.primary):not(:disabled):hover,.actions button:not(.primary),.modes,form,th{background-color:var(--soft)}
.actions button:not(.primary){background-color:var(--page)}
.modes button{color:var(--muted)}
.modes button[aria-pressed=true]{background:var(--card);color:var(--teal)}
.primary,dialog .buttons button.primary{background:#007b73;color:white}
.primary:not(:disabled):hover,dialog .buttons button.primary:hover{background:#00645e}
.note{background:var(--soft);border-color:var(--border);color:var(--ink)}
.note h2,#evaluate,#feedback.correct{color:var(--teal)}
#evaluate:hover,#close:hover,.buttons button:hover{background:var(--page)}
#feedback{color:var(--error)}
/* Diagramm und 3D-Arbeitsfläche behalten feste Messfarben. */
#chart{background:#fff;border-radius:8px;color-scheme:light}
#chart svg{padding:0}
.stage{color:#142e45;color-scheme:light;--teal:#007b73;--muted:#516980}
.stage button{color:#142e45}
.stage button:hover:not(:disabled){background:#e8f4f4}
.stage .views button{background:transparent}
.stage .views button[aria-pressed=true]{color:#006e66;background:#e1f4f0}
.stage .tools button{background:transparent}
.stage #labels,.stage #full{background:#ffffffed}
.stage .tools button+button{border-color:#e5ebf1}
.studio.focused{position:fixed;inset:0;z-index:10000;background:var(--page);overscroll-behavior:contain}
.focused main{grid-template-columns:1fr;min-height:100dvh}
@media(min-width:916px) and (max-height:790px){:host{--gap:12px;--pad:14px}main{min-height:calc(100dvh - 174px)}}
@media(max-width:1050px){:host{--gap:12px;--pad:14px}.controls{gap:6px}.dock h2{font-size:15px}.actions button{font-size:13px}}
@media(max-width:915px){
 main{grid-template-columns:1fr;min-height:0}
 header{max-width:760px;margin:auto}
 .data .readings,.graph,#universalScale{background:var(--card)}
 .stage{min-height:clamp(365px,52dvh,560px)}
}
@media(max-width:730px){
 :host{--gap:10px}
 header{height:auto;grid-template-columns:1fr auto;gap:10px;padding-bottom:10px}
 .titel h2{font-size:20px}.titel p{font-size:12px}
 nav{grid-row:1}.modes{grid-row:2}
 .stage{min-height:clamp(330px,46dvh,455px)}
 .dock h2{font-size:13px}.actions button{font-size:12px}
 .fields select{font-size:13px}
}
@media(max-width:410px){
 .titel p{font-size:11px}
 #indicator,#acid{padding-inline:3px}
 .dock h2{font-size:0;gap:0}.dock h2:after{font-size:13px;content:"NaOH"}
 .switch{white-space:nowrap}
 .readings div:last-child strong{font-size:12px}
}
@media(max-width:370px){.titel h2{font-size:18px}.titel p{font-size:10px}.modes button svg{display:none}}
/* Text und Flächen beim Wechsel der Kurspalette gleichzeitig umschalten. */
button,select{transition:box-shadow .15s}
.graph .buttons,#evaluate{margin-right:0}
</style>
<div class="studio">
<header>
<div class="titel"><h2>3D-Titrationslabor</h2><p>25,00 mL Probe · NaOH 0,100 mol/L</p></div>
<div class="modes segmented" role="group" aria-label="Versuchsmodus">
<button id="explore" data-icon="compass" aria-pressed="true">Erkunden</button>
<button id="unknown" data-icon="flask" aria-pressed="false">Unbekannte Probe</button>
</div>
<nav aria-label="Versuch"><button id="help" data-icon="book" title="Anleitung" aria-label="Anleitung"><span>Anleitung</span></button><button id="reset" data-icon="reset" title="Versuch zurücksetzen" aria-label="Versuch zurücksetzen"><span>Zurücksetzen</span></button></nav>
</header>
<main role="presentation">
<section class="lab" aria-label="Virtuelles Labor">
<div class="stage">
<div id="scene" aria-label="Drehbare Titrationsapparatur mit Bürette, Erlenmeyerkolben und Magnetrührer"></div>
<div class="tools"><button id="home" data-icon="cube" title="Startansicht"></button><button id="plus" data-icon="plus" title="Vergrößern"></button><button id="minus" data-icon="minus" title="Verkleinern"></button></div>
<div class="stage-options"><button id="labels" data-icon="tag" aria-label="Beschriftung" aria-pressed="true" title="Beschriftungen ein- oder ausblenden"><span>Beschriftung</span></button><button id="full" data-icon="expand" title="Labor vergrößern"></button></div>
<div class="label base"><strong>NaOH</strong>0,100 mol/L</div>
<div class="label sample"><strong><b id="formula">HCl</b><em>Vorlage</em></strong><span>25,00 mL</span><span id="concentration">0,100 mol/L</span></div>
<div class="views segmented" role="group" aria-label="Kameraperspektive">
<button data-view="all" aria-pressed="true" data-icon="view">Gesamt</button><button data-view="burette" aria-pressed="false" data-icon="pipette">Bürette</button><button data-view="flask" aria-pressed="false" data-icon="flask">Kolben</button>
</div>
<div class="compact" hidden></div><div class="drag" data-icon="rotate">Ziehen zum Drehen</div>
</div>
<div class="dock">
<div class="line"><h2 data-icon="drop">NaOH-Zugabe</h2>
<div class="controls"><button id="undo" data-icon="undo" title="Letzte manuelle Zugabe zurücknehmen"></button><label class="switch" title="Bei kontinuierlicher Zugabe an wichtigen Stellen pausieren"><input id="auto" type="checkbox" checked><span></span>Auto-Stopp</label>
<select id="rate" aria-label="Geschwindigkeit der kontinuierlichen Zugabe"><option value=".1">0,1 mL/s</option><option value=".5">0,5 mL/s</option><option value="1" selected>1 mL/s</option><option value="2">2 mL/s</option><option value="5">5 mL/s</option></select></div></div>
<div class="actions"><button id="run" class="primary">Starten</button><button data-dose="1">+ 1 mL</button><button data-dose=".1">+ 0,1 mL</button><button data-dose=".05" title="0,05 mL zugeben" data-icon="drop">1 Tropfen</button></div>
</div>
</section>
<aside>
<section class="settings">
<div class="line"><h2 data-icon="sliders">Versuchseinstellungen</h2><span class="temp" data-icon="temp">25 °C</span></div>
<div class="fields">
<label>Probelösung<select id="acid"><option value="hcl">Salzsäure</option><option value="acetic">Essigsäure</option></select></label>
<label>Indikator<select id="indicator"><option value="btb">Bromthymolblau</option><option value="phenol">Phenolphthalein</option><option value="universal">Universalindikator</option><option value="none">Ohne Indikator</option></select></label>
</div>
</section>
<section class="data">
<div class="readings">
<div><span>pH-Wert</span><strong id="ph">1,00</strong></div>
<div><span>NaOH-Zugabe</span><strong><span id="vol">0,00</span> <small>mL</small></strong></div>
<div><span>Färbung</span><strong><i id="swatch"></i><span id="color">Gelb</span></strong></div>
</div>
<div id="universalScale" hidden aria-label="Farbskala des Universalindikators">
<div class="spectrum"></div><div class="ticks"><span>pH 0</span><span>7</span><span>14</span></div>
</div>
<div class="graph">
<div class="line"><h2 data-icon="chart">Titrationskurve</h2><div class="buttons"><button id="table" data-icon="table" title="Messwerte und CSV-Export"></button><button id="expand" data-icon="expand" title="Kurve vergrößern"></button></div></div>
<div id="chart"></div>
<div class="legend"><span>Messreihe</span><label id="modelLabel"><input type="checkbox" id="model" autocomplete="off">Modellkurve</label></div>
</div>
</section>
<section class="note"><div class="line"><h2 data-icon="lamp" id="tipTitle">Laborhinweis</h2><button id="evaluate">Auswerten<span aria-hidden="true">→</span></button></div><p id="hint" aria-live="polite"></p></section>
</aside>
</main>
<dialog aria-labelledby="heading"><div class="line"><h2 id="heading"></h2><button id="close" data-icon="close" title="Schließen"></button></div><article></article></dialog>
</div>`;
const studio = root.querySelector('.studio');

const Chem = window.SommerChemTitration;

// simulation.js
const createSimulation = function createSimulation(onChange) {
  'use strict';
  const {ph, color, eq} = Chem;
  // Volumina intern in Hundertstel mL. Ein Tropfen entspricht 0,05 mL.
  const limit = 5000, drop = 5;
  let acid = 'hcl', indicator = 'btb', c = 0.1, unknown = false;
  let rate = 1, auto = true, amount = 0, stopReason = null;
  let points = [], running = false, frame, lastTime, remainder = 0;
  let equivalence = eq(acid, c) * 100;
  const manual = [];

  function record() {
    const v = amount / 100;
    points.push(Object.freeze([v, ph(acid, v, c)]));
  }
  record();

  function get() {
    const [volume, value] = points[points.length - 1];
    return {acid, indicator, c, unknown, volume, ph: value, color: color(indicator, value),
      running, rate, auto, stopReason, canUndo: !running && manual.length > 0,
      points: points.slice()};
  }

  function stop(reason = null) {
    if (running) cancelAnimationFrame(frame);
    running = false;
    stopReason = reason;
    remainder = 0;
  }

  function pause() {
    if (!running) return;
    stop();
    onChange(get());
  }

  function nextStop() {
    if (auto) {
      // Die Probenkonzentrationen der App legen alle Haltepunkte aufs Tropfenraster.
      const half = equivalence / 2;
      if (acid === 'acetic' && amount < half && Number.isInteger(half)) return [half, 'half'];
      if (amount < equivalence - 100) return [equivalence - 100, 'near'];
      if (amount < equivalence) return [equivalence, 'eq'];
    }
    return [limit, 'limit'];
  }

  function tick(now) {
    if (!running) return;
    // Bei verzögerten Einzelbildern höchstens 250 ms nachholen. Alle Tropfen
    // erfassen, die Anzeige aber nur einmal pro Bild aktualisieren.
    const elapsed = Math.max(0, Math.min(250, now - lastTime));
    lastTime = Math.max(lastTime, now);
    remainder += elapsed * rate / 10;
    const before = amount;
    const [target, reason] = nextStop();
    while (remainder + 1e-9 >= drop && amount < target) {
      amount = Math.min(amount + drop, target);
      remainder -= drop;
      manual.length = 0;
      record();
    }
    if (amount === target) stop(reason);
    else frame = requestAnimationFrame(tick);
    if (amount !== before) onChange(get());
  }

  function toggle() {
    if (running) return pause();
    if (amount >= limit) return;
    running = true;
    stopReason = null;
    lastTime = performance.now();
    frame = requestAnimationFrame(tick);
    onChange(get());
  }

  function dose(ml) {
    if (!Number.isFinite(ml) || Math.round(100 * ml) < 1 || amount >= limit) return;
    manual.push({amount, stopReason});
    amount = Math.min(limit, amount + Math.round(100 * ml));
    stop(amount === limit ? 'limit' : null);
    record();
    onChange(get());
  }

  function undo() {
    if (running || !manual.length) return;
    ({amount, stopReason} = manual.pop());
    points.pop();
    onChange(get());
  }

  function reset(nextAcid = acid, nextIndicator = indicator, nextC = 0.1, nextUnknown = false) {
    // Alle Eingaben prüfen, bevor die bisherige Reihe verworfen wird.
    const target = eq(nextAcid, nextC) * 100;
    color(nextIndicator, 7);
    stop();
    acid = nextAcid;
    indicator = nextIndicator;
    c = nextC;
    unknown = Boolean(nextUnknown);
    equivalence = target;
    amount = 0;
    manual.length = 0;
    points = [];
    record();
    onChange(get());
  }

  function setRate(mlPerSec) {
    if (!Number.isFinite(mlPerSec) || mlPerSec <= 0) return;
    rate = mlPerSec;
    onChange(get());
  }

  function setAuto(enabled) {
    auto = Boolean(enabled);
    onChange(get());
  }

  if (typeof document !== 'undefined') {
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) pause();
    });
  }
  return {dose, undo, toggle, pause, reset, setRate, setAuto, get};
};

// guide.js
const Guide = (() => {
  'use strict';
  const fmt = (n, digits = 2) => n.toFixed(digits).replace('.', ',');
  const reaction = acid => acid === 'acetic'
    ? 'CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O'
    : 'H₃O⁺ + OH⁻ → 2 H₂O';

  function hint(s) {
    const weak = s.acid === 'acetic';
    const v = Math.round(s.volume * 100);
    const eq = Math.round(Chem.eq(s.acid, s.c) * 100);
    if (!v) return s.unknown
      ? 'Bestimme die Konzentration der Probe. Notiere den Start-pH und gib zuerst 1 mL Natronlauge zu.'
      : 'Wie viel Natronlauge erwartest du am Äquivalenzpunkt? Gib 1 mL zu und beobachte die Kurve.';
    if (weak && 2 * v === eq)
      return 'Am Halbäquivalenzpunkt liegen etwa gleich viel Essigsäure und Acetat vor. Vergleiche den pH mit pKₛ = 4,75.';
    if (v < 0.8 * eq) {
      if (!weak) return 'Noch sind H₃O⁺-Ionen im Überschuss. Vergleiche den pH-Anstieg bei gleich großen Volumenschritten.';
      if (v < 0.1 * eq) return 'OH⁻ reagiert mit Essigsäure zu Acetat und Wasser. Verfolge den pH-Anstieg bei jeder Zugabe.';
      if (2 * v < eq) return 'Essigsäure und Acetat bilden einen Puffer. Achte darauf, wie flach die Kurve jetzt verläuft.';
      return 'Mit jeder Zugabe sinkt die Stoffmenge an Essigsäure. Wie verändert sich die Steigung der Kurve?';
    }
    if (v < eq - 100)
      return 'Der pH-Anstieg wird steiler. Wechsle auf 0,1 mL pro Schritt und beobachte die Kurve.';
    if (v < eq) {
      if (weak && s.indicator === 'btb' && s.ph >= 6)
        return 'Bromthymolblau beginnt schon vor dem Äquivalenzpunkt umzuschlagen. Gib einzelne Tropfen zu.';
      return 'Gib nur noch einzelne Tropfen zu. Vergleiche den pH-Wert vor und nach jedem Tropfen.';
    }
    if (v === eq && s.indicator === 'universal') return weak
      ? 'Am Äquivalenzpunkt ist die Lösung basisch und blau. Warum wäre Grün bei Essigsäure ein zu früher Endpunkt?'
      : 'Am Äquivalenzpunkt ist die Lösung grün. Gib einen Tropfen zu und vergleiche Farbe und pH-Wert.';
    if (v === eq) return weak
      ? 'Äquivalenzpunkt erreicht. Notiere den Verbrauch. Acetat reagiert mit Wasser zu Essigsäure und OH⁻. Daher ist pH > 7.'
      : 'Äquivalenzpunkt erreicht. Notiere den Verbrauch bei pH 7,00. Wie verändert ein weiterer Tropfen den pH?';
    if (v <= eq + 100)
      return 'Jetzt liegt OH⁻ im Überschuss vor. Lies den Verbrauch am Äquivalenzpunkt im steilsten Kurvenabschnitt ab.';
    return s.unknown
      ? 'Lies den Verbrauch am Äquivalenzpunkt ab. Mit der gesamten Zugabe würdest du die Konzentration überschätzen.'
      : 'Vergleiche beide Säuren bei gleicher Stoffmenge. Was ändert sich am Äquivalenzpunkt, was bleibt gleich?';
  }

  function lessons(s) {
    const weak = s.acid === 'acetic';
    const name = weak ? 'Essigsäure' : 'Salzsäure';
    const indicator = s.indicator === 'none'
      ? 'Ohne Indikator bleibt die Lösung farblos. Nutze den pH-Sprung zum Bestimmen des Äquivalenzpunkts.'
      : s.indicator === 'universal'
        ? 'Der Universalindikator enthält mehrere Farbstoffe. Seine Farbe zeigt den pH-Bereich ungefähr an. Die Farbskala hängt vom Gemisch ab. Bestimme den Äquivalenzpunkt am pH-Sprung. ' + (weak
          ? 'Bei Essigsäure ist die Lösung am Äquivalenzpunkt basisch. Grün bei pH 7 würdest du schon vorher beobachten.'
          : 'Bei Salzsäure liegt der Äquivalenzpunkt bei pH 7. Die Lösung ist dort grün.')
      : s.indicator === 'btb'
        ? 'Bromthymolblau wechselt bei pH 6,0 bis 7,6 von Gelb über Grün zu Blau. ' + (weak
          ? 'Bei Essigsäure liegt der grüne Farbton vor dem Äquivalenzpunkt. Wie wirkt sich das auf die berechnete Konzentration aus?'
          : 'Bei Salzsäure liegt der grüne Farbton nahe am Äquivalenzpunkt.')
        : 'Phenolphthalein wechselt bei etwa pH 8,2 bis 10,0 von farblos über Rosa zu Purpur. ' + (weak
          ? 'Der Umschlagsbereich umfasst den basischen Äquivalenzpunkt.'
          : 'Bei Salzsäure beginnt der Umschlag erst kurz nach dem Äquivalenzpunkt.');
    return `<p>${s.unknown
      ? 'Bestimme die Konzentration der ' + name + ' aus dem Verbrauch an Natronlauge.'
      : 'Sage den Verbrauch an Natronlauge voraus. Vergleiche anschließend beide Säuren bei gleicher Konzentration.'}</p>
      <p><strong>Probe</strong> · 25,00 mL ${name}${s.unknown ? '' : ' (0,100 mol/L)'}<br>
      <strong>Maßlösung</strong> · Natronlauge (0,100 mol/L)</p>
      <ol>
        <li>Notiere den Start-pH. Gib zunächst je 1 mL Natronlauge zu oder starte die kontinuierliche Zugabe.</li>
        <li>Wenn die Kurve steiler wird, wechsle auf 0,1 mL und dann auf einzelne Tropfen von 0,05 mL. Miss auch knapp über den Sprung hinaus.</li>
        <li>Suche den steilsten Abschnitt. Lies dort das Volumen am Äquivalenzpunkt (ÄP) ab. ${s.unknown
          ? 'Berechne daraus die Konzentration der Probe.'
          : 'Vergleiche es mit deiner Vorhersage.'}</li>
      </ol>
      <p>Der Auto-Stopp unterbricht die kontinuierliche Zugabe ${weak ? 'am Halbäquivalenzpunkt, ' : ''}1 mL vor dem ÄP und genau am ÄP. Starte die Zugabe jeweils erneut oder dosiere von Hand.</p>
      <details><summary>Was passiert auf Teilchenebene?</summary>
        <p><strong>${reaction(s.acid)}</strong></p>
        <p>Am ÄP entspricht die zugegebene Stoffmenge an OH⁻ der anfänglichen Stoffmenge der einprotonigen Säure.</p>
        ${weak ? '<p>Bei halbem Verbrauch liegen Essigsäure und Acetat in etwa gleicher Konzentration vor. Daher gilt pH ≈ pKₛ = 4,75.</p><p>Am ÄP nimmt Acetat Protonen von Wasser auf. Die Lösung ist basisch.</p><p>CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻</p>'
          : '<p>Na⁺ und Cl⁻ beeinflussen den pH praktisch nicht. Am ÄP ist die Lösung bei 25 °C neutral mit pH 7,00.</p>'}
      </details>
      <details><summary>Farbe und Äquivalenzpunkt</summary>
        <p>${indicator}</p>
        ${s.indicator === 'none' ? '' : '<p>Ein festgelegter Farbumschlag markiert den beobachteten Endpunkt. Liegt er vor dem ÄP, unterschätzt du die Konzentration. Liegt er danach, überschätzt du sie.</p>'}
      </details>
      <details><summary>Rechenhilfe</summary>
        <p>Für das Stoffmengenverhältnis 1 ∶ 1 gilt am ÄP</p>
        <p>c(Säure) · V(Probe) = c(NaOH) · V(NaOH am ÄP).</p>
        <p>Stelle nach c(Säure) um. Verwende für beide Volumina dieselbe Einheit.</p>
      </details>
      <details><summary>Wie rechnet das Modell?</summary>
        <p>Die Simulation löst die Ladungsbilanz für ideale Lösungen bei 25 °C mit pK<sub>W</sub> = 14,00 und pKₛ = 4,75 für Essigsäure. HCl und NaOH dissoziieren vollständig.</p>
        <p>Die Volumina addieren sich. Wir nehmen sofortige Durchmischung an und vernachlässigen den Einfluss des Indikators auf den pH. Farben, Skala und Tropfenanimation sind schematisch. Hellblau stellt farblose Flüssigkeit dar. Die Beschriftung der Vorlage nennt die Anfangswerte. Große Dosierschritte können den Sprung in der Messreihe verdecken.</p>
      </details>`;
  }

  function solution(s) {
    const eq = Chem.eq(s.acid, s.c);
    const measured = s.points?.some(([v]) => Math.abs(v - eq) < 1e-6);
    return `<p><strong>${reaction(s.acid)}</strong></p>
      <p>Die Säure ist einprotonig. Am ÄP gilt daher n(Säure zu Beginn) = n(NaOH zugegeben).</p>
      <p>${measured ? 'Deine Messreihe enthält den ÄP' : 'Der rechnerische ÄP liegt'} bei <strong>${fmt(eq)} mL</strong> NaOH und pH ${fmt(Chem.ph(s.acid, eq, s.c))}.</p>
      ${measured ? '' : '<p>Du hast diesen Punkt nicht direkt gemessen. Mit kleineren Schritten im pH-Sprung kannst du ihn genauer eingrenzen.</p>'}
      <p>n(Säure) = 0,100 mol/L · ${fmt(eq / 1000, 5)} L = ${fmt(0.1 * eq, 3)} mmol</p>
      <p>Teile durch das ursprüngliche Probenvolumen von 25,00 mL.</p>
      <p>c(Säure) = ${fmt(0.1 * eq, 3)} mmol / 25,00 mL = <strong>${fmt(0.1 * eq / 25, 3)} mol/L</strong></p>`;
  }

  return Object.freeze({hint, lessons, solution});
})();

// chart.js
const createChart = (() => {
  'use strict';
  let sequence = 0;
  const fmt = n => n.toFixed(2).replace('.', ',');
  return function createChart(container) {
    const id = 'titration-fill-' + ++sequence;
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.style.cssText = 'position:absolute;inset:0;display:block;width:100%;height:100%;touch-action:pan-y;cursor:crosshair;user-select:none;font-variant-numeric:tabular-nums';
    svg.setAttribute('tabindex', '0');
    svg.setAttribute('role', 'slider');
    svg.setAttribute('aria-label', 'Messpunkte der Titrationskurve. Mit Pfeiltasten ablesen.');
    svg.setAttribute('aria-valuemin', '0');
    svg.innerHTML = `
      <defs><linearGradient id="${id}" x1="0" x2="0" y1="0" y2="1">
        <stop stop-color="#00847c" stop-opacity=".20"/>
        <stop offset="1" stop-color="#00847c" stop-opacity=".025"/>
      </linearGradient></defs>
      <g fill="#51677d"></g>
      <path fill="url(#${id})"/>
      <path stroke="#8ca6bf" stroke-width="2" stroke-dasharray="5 5" fill="none" stroke-linecap="round"/>
      <path stroke="#00847c" stroke-width="2.6" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
      <g display="none" fill="#00685f">
        <title>Äquivalenzpunkt</title>
        <circle r="4" fill="white" stroke="#00847c" stroke-width="2"/>
        <text x="-10" y="4" font-size="11.5" font-weight="650" text-anchor="end" stroke="white" stroke-width="3" paint-order="stroke">ÄP</text>
      </g>
      <g fill="#00847c"><circle r="8" opacity=".16"/><circle r="5" stroke="white" stroke-width="1.8"/></g>
      <g display="none" pointer-events="none">
        <path stroke="#00847c" stroke-dasharray="3 3" fill="none"/>
        <circle fill="white" stroke="#00847c" stroke-width="2" r="4"/>
        <g><rect width="146" height="27" rx="6" fill="#163347"/>
          <text x="73" y="18" font-size="12" font-weight="550" text-anchor="middle" fill="white"></text>
        </g>
      </g>`;
    container.replaceChildren(svg);
    const [, grid, area, model, line, mark, dot, tooltip] = svg.children;
    const [guide, ring, box] = tooltip.children;
    let points = [], w, h, left, right, top, bottom, index = -1;
    let state, modelKey, modelData = [], pathKey, eqIndex = -1;
    const x = v => left + v / 50 * (right - left);
    const y = ph => bottom - ph / 14 * (bottom - top);
    const path = data => 'M' + data.map(([a,b]) => x(a).toFixed(2) + ',' + y(b).toFixed(2)).join('L');
    const move = (el,a,b) => el.setAttribute('transform', `translate(${a} ${b})`);

    function layout() {
      w = svg.clientWidth;
      h = svg.clientHeight;
      if (!w || !h) return;
      const fs = w < 340 || h < 180 ? 11 : 12;
      left = fs === 11 ? 27 : 31; right = w - 13; top = 10; bottom = h - 38;
      grid.setAttribute('font-size', fs);
      let ticks = '';
      for (let i = 0; i <= 14; i += 2) {
        ticks += `<path d="M${left} ${y(i)}H${right}" stroke="${i ? '#e2eaf1' : '#a9bdcc'}"/>
          <text x="${left-8}" y="${y(i)+4}" text-anchor="end">${i}</text>`;
      }
      for (let i = 0; i <= 50; i += w >= 460 ? 5 : 10) {
        ticks += `<path d="M${x(i)} ${top}V${bottom}" stroke="${i ? '#e2eaf1' : '#a9bdcc'}"/>
          <text x="${x(i)}" y="${bottom+16}" text-anchor="middle">${i}</text>`;
      }
      grid.innerHTML = ticks + `<text x="${left+8}" y="${top+15}" font-weight="650" stroke="white" stroke-width="3" paint-order="stroke">pH</text>
        <text x="${x(25)}" y="${h-3}" text-anchor="middle" font-weight="500">NaOH-Zugabe (mL)</text>`;
      draw();
    }

    function drawModel() {
      if (!state.model || state.unknown) {
        model.removeAttribute('d');
        pathKey = null;
        return;
      }
      // Die Modellreihe bleibt unabhängig von der Schrittweite der Messungen.
      const key = state.acid + ':' + state.c;
      if (key !== modelKey) {
        modelKey = key;
        modelData = Array.from({length: 1001}, (_,i) => [i / 20, Chem.ph(state.acid, i / 20, state.c)]);
      }
      const signature = key + ':' + w + ':' + h;
      if (signature !== pathKey) {
        pathKey = signature;
        model.setAttribute('d', path(modelData));
      }
    }

    function select(i) {
      if (!points.length) return;
      index = points[i] ? i : -1;
      const active = index < 0 ? points.length - 1 : index;
      const [v, ph] = points[active], a = x(v), b = y(ph);
      const value = fmt(v) + ' mL · pH ' + fmt(ph);
      svg.setAttribute('aria-valuenow', active);
      svg.setAttribute('aria-valuetext', (active === eqIndex ? 'Äquivalenzpunkt, ' : '') + value);
      tooltip.setAttribute('display', index < 0 ? 'none' : 'inline');
      if (index < 0) return;
      guide.setAttribute('d', `M${left} ${b}H${a}V${bottom}`);
      move(ring, a, b);
      move(box, Math.max(left, Math.min(w-146,a-73)), b < 40 ? b+10 : b-37);
      box.lastElementChild.textContent = value;
    }
    function draw() {
      if (!w || !h || !points.length) return;
      drawModel();
      const [v, ph] = points[points.length-1];
      const d = path(points);
      line.setAttribute('d', d);
      area.setAttribute('d', d + `V${bottom}H${left}Z`);
      move(dot, x(v), y(ph));
      // Nur tatsächlich erfasste Messwerte beschriften. Kein Lösungsverrat bei unbekannter Probe.
      const eq = Chem.eq(state.acid, state.c);
      eqIndex = state.unknown || v < eq ? -1 : points.findIndex(([a]) => a === eq);
      mark.setAttribute('display', eqIndex < 0 ? 'none' : 'inline');
      if (eqIndex >= 0) move(mark, x(eq), y(points[eqIndex][1]));
      svg.setAttribute('aria-valuemax', points.length-1);
      select(index);
    }
    function inspect(e) {
      if (!points.length) return;
      const rect = svg.getBoundingClientRect();
      let nearest = -1, distance = (e.pointerType === 'touch' ? 38 : 28) ** 2;
      points.forEach(([v, ph], i) => {
        const d = (x(v) - e.clientX + rect.left)**2 + (y(ph) - e.clientY + rect.top)**2;
        if (d < distance) { distance = d; nearest = i; }
      });
      if (index !== nearest) select(nearest);
    }
    svg.addEventListener('pointermove', inspect);
    svg.addEventListener('pointerdown', inspect);
    svg.addEventListener('pointerleave', e => { if (e.pointerType !== 'touch') select(-1); });
    svg.addEventListener('blur', () => select(-1));
    svg.addEventListener('keydown', e => {
      const last = points.length - 1;
      const now = index < 0 ? last : index;
      const keys = {ArrowLeft: now-1, ArrowDown: now-1, ArrowRight: now+1, ArrowUp: now+1,
        PageDown: now-10, PageUp: now+10, Home: 0, End: last};
      if (e.key === 'Escape' && index !== -1) {
        e.preventDefault();
        select(-1);
      }
      if (!Object.hasOwn(keys,e.key)) return;
      e.preventDefault();
      select(Math.max(0, Math.min(last,keys[e.key])));
    });
    new ResizeObserver(layout).observe(svg);
    layout();
    return next => {
      if (next.points[0] !== points[0]) index = -1;
      points = next.points;
      state = next;
      draw();
    };
  };
})();

// scene.js
const createScene = function (container, onDrop, onFocus) {
  const T = THREE, PI = Math.PI
  const renderer = new T.WebGLRenderer({antialias:true, alpha:true, powerPreference:'low-power'})
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)')
  const canvas = renderer.domElement
  canvas.style.cssText = 'display:block;width:100%;height:100%;touch-action:none;cursor:grab'
  canvas.setAttribute('aria-label','3D-Aufbau der Titration. Ziehen oder Pfeiltasten zum Drehen, Hahn antippen für einen Tropfen. Plus oder Minus zum Zoomen, Pos1 für die Startansicht.')
  canvas.tabIndex=0
  container.append(canvas)
  const scene = new T.Scene(), camera = new T.OrthographicCamera(-8,8,6,-6,.1,550)
  function texture(w,h,draw) {
    const c=document.createElement('canvas')
    c.width=w; c.height=h
    draw(c.getContext('2d'),w,h)
    const tex=new T.CanvasTexture(c)
    tex.colorSpace=T.SRGBColorSpace
    tex.anisotropy=Math.min(renderer.capabilities.getMaxAnisotropy(),8)
    return tex
  }
  const studio=texture(1024,512,(g,w,h)=>{
    const grad=g.createLinearGradient(0,0,0,h)
    for (const [p,c] of [[0,'#ffffff'],[.41,'#cadce7'],[.49,'#384659'],[.58,'#6c7f93'],[1,'#e1e9fa']]) grad.addColorStop(p,c)
    g.fillStyle=grad;g.fillRect(0,0,w,h)
    for (let x of [30,200,380,660,810,960]) {
      g.fillStyle='#192e44';g.fillRect(x-21,55,17,362)
      g.fillStyle='#fff';g.fillRect(x,63, x%3?58:25,340)
    }
  })
  studio.mapping=T.EquirectangularReflectionMapping
  scene.environment=studio
  scene.add(new T.HemisphereLight(0xe4f6ff,0xa9bbc9,.67))
  const sun=new T.DirectionalLight(0xfffaf6,1.52)
  sun.position.set(-5,9,6);scene.add(sun)
  const rim=new T.DirectionalLight(0xc3eeff,1.05)
  rim.position.set(6,4,-3);scene.add(rim)
  const material=(color,metalness=0,roughness=.38,opts={})=>new T.MeshStandardMaterial({color,metalness,roughness,...opts})
  const metal=material(0xe4edf4,.96,.105), dark=material(0x243b51,.62,.27)
  const blue=material(0x075bc6,.17,.22), white=material(0xe7f0f3,.1), trim=material(0x95acbb,.42)
  const enamel=material(0x0b817e,.18,.25),rubber=material(0x142232,.1,.56)
  function mesh(geo,mat,x=0,y=0,z=0,parent=scene){
    const m=new T.Mesh(geo,mat)
    m.position.set(x,y,z);parent.add(m);return m
  }
  function cyl(r,h,mat,x,y,z=0,parent=scene){
    return mesh(new T.CylinderGeometry(r,r,h,48),mat,x,y,z,parent)
  }
  function spin(profile,mat,x=0,y=0,z=0){
    return mesh(new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),96),mat,x,y,z)
  }
  function ring(r,t,mat,y,x=0,z=0){
    const m=mesh(new T.TorusGeometry(r,t,12,80),mat,x,y,z)
    m.rotation.x=PI/2
    return m
  }
  function box(w,h,d,r,mat,x,y,z) {
    const shape=new T.Shape()
    const l=-w/2+r,b=-d/2+r
    shape.absarc(l,b,.001,PI,1.5*PI)
    shape.absarc(-l,b,.001,1.5*PI,2*PI)
    shape.absarc(-l,-b,.001,0,PI/2)
    shape.absarc(l,-b,.001,PI/2,PI)
    shape.closePath()
    const geo=new T.ExtrudeGeometry(shape,{depth:h-2*r,bevelThickness:r,bevelSize:r,bevelSegments:6,curveSegments:2})
    geo.center()
    const m=mesh(geo,mat,x,y,z)
    m.rotation.x=-PI/2
    return m
  }
  function shadow(x,y,z,w,d,a) {
    const tex=texture(128,128,g=>{
      const grad=g.createRadialGradient(64,64,0,64,64,64)
      for (let [p,c] of [[0,1],[.46,.75],[.79,.16],[1,0]]) grad.addColorStop(p,'rgba(24,56,86,'+c+')')
      g.fillStyle=grad;g.fillRect(0,0,128,128)
    })
    const mat=new T.MeshBasicMaterial({map:tex,transparent:true,opacity:a,depthWrite:false})
    const m=mesh(new T.PlaneGeometry(w,d),mat,x,y,z)
    m.rotation.x=-PI/2;m.renderOrder=-2
  }
  // The feet rest at y=0. The tabletop and all contact shadows are projected
  // by the same camera. Its rear edge follows the viewing azimuth.
  const rear = 10.8
  const worktop = mesh(new T.PlaneGeometry(320,250).translate(0,rear-125,0),new T.ShaderMaterial({
    uniforms:{fade:{value:0}},
    transparent:true,depthWrite:false,
    vertexShader:`varying vec2 plane;
      void main(){
        plane=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`varying vec2 plane; uniform float fade;
      void main(){
        float light=exp(-0.006*dot(plane-vec2(-3.,3.),plane-vec2(-3.,3.)));
        float glint=.034*exp(-.26*pow(abs(plane.x+6.6),2.))+.014*exp(-.75*pow(abs(plane.x+4.4),2.));
        vec3 base=mix(vec3(.735,.821,.893),vec3(.926,.962,.987),light);
        gl_FragColor=vec4(base+glint,1.-fade*smoothstep(4.,10.8,plane.y));
      }`
  }))
  worktop.renderOrder=-3
  worktop.rotation.order='YXZ'
  worktop.rotation.x=-PI/2
  const stage=container.parentElement
  const backEdge=new T.Vector3()
  function placeBench(){
    worktop.position.set(target.x,0,target.z)
    worktop.rotation.y=yaw
    backEdge.set(0,rear,0).applyQuaternion(worktop.quaternion).add(worktop.position).project(camera)
    // Only the space above the real worktop uses the photograph. Fade the
    // room away at steep angles, where the view looks down onto the bench.
    const edge=(1-backEdge.y)/2
    stage.style.setProperty('--room-scale',T.MathUtils.clamp(edge/.715,1,1.4))
    const fade=T.MathUtils.smoothstep(pitch,.23,.69)
    worktop.material.uniforms.fade.value=fade
    stage.style.setProperty('--room-opacity',.91*(1-fade))
  }
  shadow(.58,.01,-.94,10.6,7.6,.24)
  shadow(-.28,.018,-.22,8.25,6.42,.39)
  shadow(-.63,.02,0,6.8,5.25,.82)
  for(const x of [-2.7,1.44])for(const z of [-1.52,1.52]){
    cyl(.14,.08,rubber,x,.04,z)
    shadow(x,.005,z,.84,.83,.66)
  }
  box(4.85,.22,3.54,.09,dark,-.63,.17,0)
  box(4.84,.12,3.53,.05,trim,-.63,.29,0)
  const px=-2.32,pz=-.376
  cyl(.122,10.66,metal,px,5.72,pz)
  cyl(.131,.09,dark,px,11.06,pz)
  shadow(px,.353,pz,1.18,1.18,.73)
  cyl(.36,.18,dark,px,.43,pz)
  ring(.286,.024,metal,.519,px,pz)
  cyl(.21,.32,metal,px,.61,pz)
  cyl(.22,.06,dark,px,.76,pz)
  for(const y of [6.65,10.18]){
    cyl(.24,.49,metal,px,y,pz)
    cyl(.246,.37,dark,px,y,pz)
    cyl(.089,2.54,metal,-1.34,y,pz).rotation.z=PI/2
    cyl(.098,.07,dark,-2.61,y,pz).rotation.z=PI/2
    box(.81,.318,.288,.065,trim,-.265,y,pz)
    for (const x of [px,-.515]){
      cyl(.09,.4,metal,x,y,-.164).rotation.x=PI/2
      cyl(.141,.094,dark,x,y,.046).rotation.x=PI/2
      box(.344,.094,.1,.037,blue,x,y,.101).rotation.z=.39
      cyl(.066,.06,metal,x,y,.138).rotation.x=PI/2
    }
    for (const s of [-1,1]){
      box(.166,.23,.54,.045,metal,s*.326,y,-.183)
      box(.099,.256,.298,.041,blue,s*.25,y,.016)
      box(.117,.256,.141,.04,blue,s*.317,y,.103)
      cyl(.051,.026,metal,s*.31,y,.18).rotation.x=PI/2
    }
  }
  // Magnetrührer
  shadow(.03,.356,0,4.35,4.1,.56)
  box(3.28,.6,3.19,.146,white,0,.678,0)
  box(3.22,.16,3.13,.07,dark,0,.457,0)
  box(3.275,.037,3.174,.018,enamel,0,.549,0)
  const vents=texture(512,96,g=>{
    g.fillStyle='#324a61'
    for(let i=0;i<18;i++)g.fillRect(10+i*28,0,11,96)
  })
  for(const side of [-1,1]){
    mesh(new T.PlaneGeometry(1.34,.182),new T.MeshBasicMaterial({map:vents,transparent:true}),1.644*side,.72,-.55).rotation.y=side*PI/2
  }
  box(3.12,.42,.09,.038,dark,0,.707,1.568)
  box(1.37,.31,.045,.02,enamel,-.65,.706,1.613)
  const display=texture(512,120,g=>{
    g.fillStyle='#052334';g.fillRect(0,0,512,120)
    g.fillStyle='#8bfff8';g.font='600 108px monospace';g.fillText('350',44,99)
    g.font='56px sans-serif';g.fillText('rpm',296,92)
  })
  mesh(new T.PlaneGeometry(1.28,.281),new T.MeshBasicMaterial({map:display}),-.65,.71,1.639)
  for(const x of [.55,1.14]){
    cyl(.196,.102,metal,x,.7,1.65).rotation.x=PI/2
    cyl(.165,.173,blue,x,.7,1.718).rotation.x=PI/2
    box(.026,.093,.017,.007,white,x,.801,1.808)
  }
  cyl(.047,.04,material(0x42ebbf,0,.2,{emissive:0x38bf9a}),.19,.71,1.624).rotation.x=PI/2
  cyl(1.498,.081,metal,0,1.01)
  cyl(1.457,.093,white,0,1.075)
  ring(1.411,.012,trim,1.123)
  shadow(0,1.123,0,2.97,2.97,.5)
  // Analytic glass shading keeps the transparent backdrop and crisp highlights.
  const glass=new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    vertexShader:`varying vec3 n; varying float height;
    void main(){ n=normalMatrix*normal; height=position.y; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader:`varying vec3 n; varying float height;
    void main(){
      vec3 v=normalize(n);
      float edge=pow(1.-min(abs(v.z),1.),2.);
      float stripe=abs(v.x+.58+v.y*.31);
      float pane=1.-smoothstep(.056,.067,stripe);
      float light=.33*pane+.72*exp(-520.*stripe*stripe)+.88*exp(-1500.*pow(abs(v.x-.65+v.y*.32),2.))+.38*pow(abs(v.y),4.);
      light+=.56*exp(-4500.*pow(abs(stripe-.113),2.));
      light+=.72*exp(-3600.*pow(abs(abs(v.x)-.927),2.));
      light*=1.-.53*exp(-880.*pow(abs(height-2.95),2.));
      float shade=.38*exp(-190.*pow(abs(v.x+.81),2.))+.12*exp(-120.*pow(abs(v.x-.42),2.));
      vec3 c=mix(vec3(.42,.77,.94),vec3(.022,.105,.17),clamp(2.4*edge+shade*3.,0.,1.));
      gl_FragColor=vec4(mix(c,vec3(1.),min(light*1.8,1.)),min(.95,.095+edge*1.62+light+shade));
      #include <colorspace_fragment>
    }`
  })
  const edge=material(0xbde3f3,.54,.12,{transparent:true,opacity:.66,depthWrite:false})
  const outline=(r,t,y)=>{ring(r,t,edge,y).renderOrder=4}
  spin([[0,1.13],[1.13,1.13],[1.21,1.15],[1.27,1.2],[1.3,1.29],[1.3,1.38],[1.28,1.48],[.48,3.54],[.438,3.68],[.43,3.78],[.43,4.44],[.48,4.49],[.48,4.52]],glass).renderOrder=3
  outline(1.19,.045,1.195);outline(1.268,.021,1.3);outline(.459,.052,4.53)
  // Surface shape is a shallow vortex with transient concentric waves on impact.
  const liquidMat=material(0xffcc00,.01,.23,{transparent:true,opacity:.84,depthWrite:false,side:T.DoubleSide,envMapIntensity:.47})
  const liquid=spin([[0,0],[1.134,0],[1.217,.06],[1.24,.146],[1.24,.236],[1.185,.336],[1,1]],liquidMat,0,1.24)
  liquid.renderOrder=1;liquid.geometry.attributes.position.setUsage(T.DynamicDrawUsage)
  const surfaceMat=new T.ShaderMaterial({
    uniforms:{t:{value:0},elapsed:{value:1},tint:{value:liquidMat.color},density:{value:.84}},
    transparent:true,depthWrite:false,side:T.DoubleSide,
    vertexShader:`uniform float t, elapsed; varying vec2 uv0; varying float ripple;
    void main(){
      uv0=position.xz; float r=length(uv0);
      vec3 p=position;
      float a=atan(p.z,p.x+.00001);
      float wave=sin(28.*(r-elapsed*1.72))*exp(-25.*pow(abs(r-elapsed*1.75),2.))*max(0.,1.-elapsed);
      float swirl=sin(13.*r+2.*a+t*4.)*r*(1.-r);
      ripple=wave+swirl;
      p.y=.022*ripple-.085*exp(-5.*r*r)+.033*pow(r,28.)-.033;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }`,
    fragmentShader:`uniform vec3 tint;uniform float density; varying vec2 uv0; varying float ripple;
    void main(){
      float r=length(uv0);
      float shine=.25+.18*ripple+.28*exp(-170.*pow(abs(r-.95),2.));
      gl_FragColor=vec4(mix(tint,vec3(1.),shine),density);
      #include <colorspace_fragment>
    }`
  })
  const surface=spin(Array.from({length:41},(_,i)=>[1-i/40,0]),surfaceMat)
  surface.renderOrder=2
  const meniscus=ring(1,.013,liquidMat,2);meniscus.renderOrder=2
  const stir=mesh(new T.CapsuleGeometry(.071,.59,8,24),white,0,1.33)
  stir.rotation.order='YXZ';stir.rotation.z=PI/2
  const top=11.39,bottom=6.03
  spin([[.055,4.88],[.055,5.16],[.09,5.24],[.09,5.72],[.18,5.88],[.205,5.97],[.205,11.58],[.244,11.66]],glass).renderOrder=3
  outline(.224,.03,11.66);outline(.051,.012,4.88)
  const water=material(0x77caed,.06,.24,{transparent:true,opacity:.4,depthWrite:false})
  const burette=cyl(.181,1,water,0,8.6)
  spin([[.048,4.89],[.048,5.16],[.077,5.24],[.077,5.72],[.163,5.88],[.181,5.97],[.181,bottom]],water)
  const level=spin([[.181,0],[.181,.024],[.178,.016],[.168,.009],[.143,.004],[.11,.0015],[.064,.0004],[0,0]],water,0,top)
  const meniscusLine=ring(.177,.0018,new T.MeshBasicMaterial({color:0x145579,transparent:true,opacity:.96,depthWrite:false}),top)
  meniscusLine.renderOrder=4
  const tap=new T.Group();scene.add(tap);tap.position.set(0,5.52,0)
  cyl(.18,.63,white,0,0,0,tap).rotation.x=PI/2
  cyl(.147,.22,blue,0,0,.354,tap).rotation.x=PI/2
  cyl(.068,.98,blue,0,0,.42,tap).rotation.z=PI/2
  for(const x of [-.47,.47]) cyl(.097,.117,blue,x,0,.42,tap).rotation.z=PI/2
  cyl(.051,.025,metal,0,0,.47,tap).rotation.x=PI/2
  // Centre each tick precisely on the calibrated reading. Use fine graduations
  // only at close range to prevent moiré patterns in the overall view.
  function scaleMap(fine){return texture(512,4096,(g,w,h)=>{
    g.fillStyle='#0c243d';g.textAlign='right';g.textBaseline='middle'
    g.font=fine?'bold 61px Arial':'bold 94px Arial'
    for(let i=0;i<=500;i+=fine?1:5){
      const y=48+i*8, major=i%10===0
      const height=fine?(major?3:2):(i%50===0?10:6)
      const width=major?229:i%5===0?145:83
      g.fillRect(436-width,y-height/2,width,height)
      if(i%(fine?10:50)===0)g.fillText(i/10,190,y)
    }
  })}
  const coarse=scaleMap(false),fine=scaleMap(true)
  const markings=new T.MeshBasicMaterial({map:coarse,transparent:true,depthWrite:false})
  mesh(new T.CylinderGeometry(.208,.208,(top-bottom)*4096/4000,64,1,true,-.98,2.1),markings,0,(top+bottom)/2).renderOrder=5
  const capacity=texture(512,128,g=>{
    g.fillStyle='#15364f';g.font='600 106px Arial';g.textAlign='center'
    g.fillText('50 mL',256,104)
  })
  mesh(new T.CylinderGeometry(.208,.208,.093,48,1,true,-.91,1.82),new T.MeshBasicMaterial({map:capacity,transparent:true,depthWrite:false}),0,11.507).renderOrder=5
  // Integrate the tapered section by subtracting similar cones. The same
  // volume-to-height function places the liquid and the flask graduations.
  function fill(totalML){
    const slope=.8/2.06, r=Math.cbrt(1.185**3-3*slope*(.61*totalML/25-.493))
    return {r,h:.336+(1.185-r)/slope}
  }
  const ink=texture(512,1024,g=>{
    g.fillStyle='white';g.textBaseline='middle'
    g.shadowColor='#10324380';g.shadowBlur=6
    for(let ml=25;ml<=75;ml+=5){
      const {r,h}=fill(ml)
      const y=(3.54-1.24-h)*1024/2.06
      g.fillRect(25,y-5,ml%25===0?215:ml%10===0?160:99,10)
      if(ml%25===0){
        g.save();g.translate(268,y)
        g.scale(1/(r+.045),1)
        g.font='bold 76px Arial';g.fillText(ml,0,0)
        g.restore()
      }
    }
    g.font='bold 94px Arial';g.fillText('mL',260,202)
  })
  mesh(new T.CylinderGeometry(.489,1.289,2.06,48,1,true,.42,.90),new T.MeshBasicMaterial({map:ink,transparent:true,opacity:.93,depthWrite:false}),0,2.51).renderOrder=5
  const dropMat=material(0x60bafa,.51,.08,{transparent:true,opacity:.88,depthWrite:false})
  const beads=Array.from({length:6},()=>{
    const bead=mesh(new T.SphereGeometry(.074,18,14),dropMat)
    bead.visible=false;bead.scale.y=1.48
    return bead
  })
  let lastDrop=-Infinity,lastImpact=-Infinity,index=0,running=false,dirty=true
  function drop(){
    const t=performance.now()
    if(reduced.matches||t-lastDrop<85)return
    const b=beads[index++%beads.length]
    b.visible=true;b.userData.start=lastDrop=t
  }
  const pos=liquid.geometry.attributes.position
  const rest=pos.array.slice()
  let previous=0
  function update({volume,color,running:flow}){
    dirty=true
    if(volume>previous)drop()
    previous=volume
    running=flow
    const height=(top-bottom)*(1-volume/50)
    burette.visible=height>0
    burette.scale.y=height;burette.position.y=bottom+height/2
    level.position.y=meniscusLine.position.y=bottom+height
    liquidMat.color.set(color);liquidMat.opacity=color==='#def4ff'?.33:.855
    surfaceMat.uniforms.density.value=liquidMat.opacity
    const {r,h}=fill(25+volume)
    meniscus.scale.setScalar(r);meniscus.position.y=1.24+h
    surface.scale.set(r,1,r);surface.position.y=1.24+h
    for(let i=0;i<pos.count;i++){
      const j=3*i
      if(rest[j+1]>.98) pos.setXYZ(i,rest[j]*r,h+(rest[j+1]>.999?.008:0),rest[j+2]*r)
    }
    pos.needsUpdate=true
    liquid.geometry.computeVertexNormals()
    if(volume===0){
      beads.forEach(b=>b.visible=false)
      lastDrop=lastImpact=-Infinity
    }
    if(view==='burette'&&!move){
      target.y=level.position.y
      position()
    }
  }
  const target=new T.Vector3(-.57,5.72,0)
  let yaw=.31,pitch=.175,drag=null,view='all',move=null
  function labels(){
    const stage=container.parentElement
    for(const [which,y,r] of [['base',8.8,.26],['sample',1.64,-1.29]]){
      const p=new T.Vector3(0,y,0).project(camera)
      const label=stage.querySelector('.'+which)
      if(!label)continue
      const x=(p.x+1)*container.clientWidth/2 + r*camera.view.fullHeight*camera.zoom/(2*camera.top)
      const top=(1-p.y)*50
      label.style.visibility=move||view!=='all'||top<8||top>92?'hidden':''
      label.style.setProperty('--pos',(container.offsetTop+container.clientHeight*top/100)+'px')
      label.style.setProperty('--end',(r>0?x:container.clientWidth-x)+'px')
    }
  }
  function position(){
    dirty=true
    camera.position.setFromSphericalCoords(250,PI/2-pitch,yaw).add(target)
    camera.lookAt(target);camera.updateMatrixWorld()
    placeBench()
    if(view==='all'||move)labels()
  }
  function resize(){
    const w=container.clientWidth,fullH=container.clientHeight
    const h=fullH-parseFloat(getComputedStyle(container).getPropertyValue('--reserve'))
    if(!w||!h)return
    renderer.setPixelRatio(Math.min(2,devicePixelRatio))
    renderer.setSize(w,fullH,false)
    const v=Math.max(6.39,3.42*h/w)
    camera.top=v;camera.bottom=-v;camera.right=v*w/h;camera.left=-camera.right
    camera.setViewOffset(w,h,0,0,w,fullH)
    camera.updateProjectionMatrix();position()
  }
  new ResizeObserver(resize).observe(container);resize()
  function applyZoom(value){
    camera.zoom=value
    camera.updateProjectionMatrix()
    markings.map=value>=5?fine:coarse
  }
  function travel(now){
    const u=reduced.matches?1:T.MathUtils.clamp((now-move.start)/520,0,1)
    const k=u*u*(3-2*u)
    const dest=view==='burette'?[0,level.position.y,0,0,11.5]:
      view==='flask'?[-.1,3.13,.19,.239,2.13]:[-.57,5.72,.31,.175,1]
    // Interpolate in screen space so the new target stays in the frame.
    const z=move.zoom*(1-k)+dest[4]*k
    target.x=T.MathUtils.lerp(move.x,dest[0],k*dest[4]/z)
    target.y=T.MathUtils.lerp(move.y,dest[1],k*dest[4]/z)
    yaw=move.yaw+Math.atan2(Math.sin(dest[2]-move.yaw),Math.cos(dest[2]-move.yaw))*k
    pitch=T.MathUtils.lerp(move.pitch,dest[3],k)
    applyZoom(z)
    if(u===1)move=null
    position()
  }
  function focus(mode){
    if(!['flask','burette','all'].includes(mode))return
    view=mode
    drag=null
    move={yaw,pitch,x:target.x,y:target.y,zoom:camera.zoom,start:performance.now()}
    labels()
    travel(move.start)
    onFocus?.(mode)
  }
  function finishMove(){
    if(move)travel(move.start+520)
  }
  function zoom(factor){
    finishMove()
    const bounds=view==='burette'?[1.6,22]:view==='flask'?[.85,4.7]:[.72,2.4]
    applyZoom(T.MathUtils.clamp(camera.zoom*factor,...bounds))
    position()
  }
  function resetView(){focus('all')}
  canvas.addEventListener('keydown',e=>{
    if(e.ctrlKey||e.altKey||e.metaKey)return
    finishMove()
    switch(e.key){
      case 'ArrowLeft':yaw+=.12;break
      case 'ArrowRight':yaw-=.12;break
      case 'ArrowUp':pitch=Math.min(.91,pitch+.075);break
      case 'ArrowDown':pitch=Math.max(view==='burette'?0:.085,pitch-.075);break
      case '+':case '=':zoom(1.2);break
      case '-':zoom(1/1.2);break
      case 'Home':resetView();break
      default:return
    }
    e.preventDefault();position()
  })
  const ray=new T.Raycaster()
  function hits(e){
    const rect=canvas.getBoundingClientRect()
    ray.setFromCamera({x:2*(e.clientX-rect.left)/rect.width-1,y:1-2*(e.clientY-rect.top)/rect.height},camera)
    return ray.ray.distanceToPoint(new T.Vector3(0,5.52,.38))<.61
  }
  const touches=new Map()
  function pinchDistance(){
    const [a,b]=touches.values()
    return Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))
  }
  canvas.addEventListener('pointerdown',e=>{
    if(e.pointerType==='touch'){
      touches.set(e.pointerId,{x:e.clientX,y:e.clientY})
      canvas.setPointerCapture(e.pointerId)
      if(touches.size>1){drag=null;return}
    }
    if(!e.isPrimary||e.button!==0)return
    finishMove()
    drag={x:e.clientX,y:e.clientY,yaw,pitch,moved:false}
    canvas.setPointerCapture(e.pointerId)
  })
  canvas.addEventListener('pointermove',e=>{
    if(touches.has(e.pointerId)){
      const old=touches.size===2?pinchDistance():0
      touches.set(e.pointerId,{x:e.clientX,y:e.clientY})
      if(old){zoom(pinchDistance()/old);return}
    }
    if(!e.isPrimary)return
    if(!drag){canvas.style.cursor=hits(e)?'pointer':'grab';return}
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y
    if(Math.hypot(dx,dy)>4)drag.moved=true
    if(!drag.moved)return
    canvas.style.cursor='grabbing'
    yaw=drag.yaw-dx*.009;pitch=T.MathUtils.clamp(drag.pitch+dy*.006,view==='burette'?0:.085,.91)
    position()
  })
  canvas.addEventListener('pointerup',e=>{
    if(!e.isPrimary)return
    if(drag&&!drag.moved&&hits(e))onDrop()
    drag=null;canvas.style.cursor='grab'
  })
  canvas.addEventListener('lostpointercapture',e=>{
    touches.delete(e.pointerId)
    if(e.isPrimary){drag=null;canvas.style.cursor='grab'}
  })
  canvas.addEventListener('wheel',e=>{
    if(e.ctrlKey)return
    e.preventDefault();zoom(Math.exp(-e.deltaY*.001))
  },{passive:false})
  update({volume:0,color:'#ffbf08',running:false})
  let last=-Infinity
  canvas.addEventListener('webglcontextrestored',()=>{dirty=true})
  let visible=true
  if(window.IntersectionObserver)new IntersectionObserver(entries=>{
    visible=entries[0].isIntersecting;dirty=true
  }).observe(canvas)
  function render(now){
    requestAnimationFrame(render)
    if(!visible||document.hidden)return
    if(!dirty&&!move&&(reduced.matches||view==='burette'))return
    if(now-last<30&&!drag&&!move&&!dirty)return
    last=now
    if(move)travel(now)
    for(const b of beads) if(b.visible){
      const age=Math.max(0,now-b.userData.start)
      b.scale.y=1+.48*Math.exp(-age/103)
      b.position.y=4.83-3.1*(age/339)**2
      if(b.position.y<meniscus.position.y-.052){
        b.visible=false
        lastImpact=now
      }
    }
    surfaceMat.uniforms.t.value=reduced.matches?0:now/1000
    surfaceMat.uniforms.elapsed.value=reduced.matches?1:Math.min(1,(now-lastImpact)/1000)
    stir.rotation.y=reduced.matches?0:now*350*2*PI/60000
    tap.rotation.z=running?PI/2:Math.max(0,1-(now-lastDrop)/156)*PI/2
    renderer.render(scene,camera)
    dirty=false
  }
  requestAnimationFrame(render)
  return {update,drop,resetView,zoom,focus}
}

// fallback.js
// SVG keeps all measurements and dosing available on machines without WebGL.
const createFallback = function(container,onDrop,onFocus){
  const stage=container.parentElement;
  stage.classList.add('fallback');
  stage.querySelector('.drag').textContent='2D-Ansicht · WebGL nicht verfügbar';
  const ticks=Array.from({length:501},(_,n)=>{
    const y=30+n*.52;
    return '<path d="M'+(n%10===0?215:n%5===0?218:220)+' '+y+'H222" stroke="#1b374a" stroke-width=".18"/>'+
      (n%10===0?'<text x="214" y="'+(y+1.25)+'" text-anchor="end" font-family="Arial" font-size="3.3" fill="#18374c">'+n/10+'</text>':'');
  }).join('');
  container.innerHTML=`<svg role="img" aria-label="Zweidimensionale Ersatzansicht ohne WebGL" width="100%" height="100%" viewBox="0 0 380 620">
  <defs>
   <linearGradient id="steel"><stop stop-color="#324762"/><stop offset=".4" stop-color="#f6fbff"/><stop offset=".7" stop-color="#70879a"/><stop offset="1" stop-color="#193647"/></linearGradient>
   <linearGradient id="glass"><stop stop-color="#417a98" stop-opacity=".8"/><stop offset=".13" stop-color="white" stop-opacity=".88"/><stop offset=".38" stop-color="white" stop-opacity=".06"/><stop offset=".81" stop-color="white" stop-opacity=".42"/><stop offset="1" stop-color="#376282" stop-opacity=".78"/></linearGradient>
   <path id="flaskPath" d="M195 354h40v40l44 104q8 20-64 20t-64-20l44-104Z"/>
   <clipPath id="flaskClip"><use href="#flaskPath"/></clipPath>
  </defs>
  <ellipse cx="187" cy="559" rx="151" ry="12" fill="#375169" opacity=".19"/>
  <rect x="68" y="547" width="240" height="12" rx="4" fill="#2c4a60"/>
  <rect x="95" y="35" width="12" height="515" fill="url(#steel)"/>
  <path d="M97 85H222M97 255H222" stroke="#57718a" stroke-width="9"/>
  <path d="M97 83H222M97 253H222" stroke="#d7e4f0" stroke-width="3"/>
  <rect id="column" x="206" width="18" y="30" height="260" fill="#8fcce6"/>
  <path d="M205 15v277l8 13v36h4v-36l8-13V15Z" stroke="#598499" fill="url(#glass)"/>
  <ellipse cx="215" cy="15" rx="12" ry="2" fill="#d6e8f4" stroke="#63879d"/>
  ${ticks}
  <path id="surface" d="M206 -1Q215 1 224 -1" stroke="#175675" stroke-width=".28" fill="none"/>
  <g id="tap2d" style="cursor:pointer"><rect x="190" y="311" width="50" height="8" rx="3" fill="#174eae"/><circle cx="215" cy="315" r="8" fill="#0c4788"/></g>
  <rect x="134" width="162" height="33" y="516" rx="7" fill="#eef6fc" stroke="#57718a"/>
  <rect x="137" width="156" height="21" y="525" rx="4" fill="#182d42"/>
  <text x="150" y="540" font-size="12" font-family="monospace" fill="#88eff4">350 rpm</text>
  <circle cx="245" cy="535" r="8" fill="#2263a6"/><circle cx="270" cy="535" r="8" fill="#2263a6"/>
  <rect id="fill2d" clip-path="url(#flaskClip)" x="144" y="480" height="140" width="144"/>
  <use href="#flaskPath" fill="url(#glass)" stroke="#50849d" stroke-width="2"/>
  <ellipse cx="215" cy="354" rx="23" ry="4" stroke="#6595ab" stroke-width="2" fill="#cfe4ee"/>
  </svg>`;
  const svg=container.querySelector('svg');
  const get=id=>svg.querySelector('#'+id);
  get('tap2d').onclick=onDrop;
  let mode='all',scale=1,level=30;
  function fit(){
    const [x,y,size]=mode==='all'?[190,310,620]:mode==='flask'?[215,430,292]:[215,level,60];
    const h=size/scale,w=h*container.clientWidth/Math.max(1,container.clientHeight);
    svg.setAttribute('viewBox',[x-w/2,y-h/2,w,h].join(' '));
    for(const [name,point,offset] of [['base',154,35],['sample',480,40]]){
      const label=stage.querySelector('.'+name);
      label.style.visibility=mode!=='all'||scale!==1?'hidden':'';
      label.style.setProperty('--pos',point/6.2+'%');
      label.style.setProperty('--end','calc(50% + '+offset/6.2+'cqh)');
    }
  }
  function focus(name){mode=name;scale=1;onFocus(mode);fit()}
  new ResizeObserver(fit).observe(container);
  return {focus,resetView:()=>focus('all'),zoom(f){scale=Math.max(.75,Math.min(2.5,scale*f));fit()},
    update({color,volume,running}){
      level=30+volume*5.2;
      get('column').setAttribute('y',level);
      get('column').setAttribute('height',Math.max(0,290-level));
      get('surface').setAttribute('transform','translate(0 '+level+')');
      get('fill2d').setAttribute('fill',color);
      get('fill2d').setAttribute('y',484-volume*1.25);
      get('tap2d').setAttribute('transform','rotate('+(running?90:0)+' 215 315)');
      fit();
    }};
};

// app.js
'use strict';
const $=id=>root.getElementById(id);
const paths={
compass:"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Zm-5.7-4.3-2.6 6-6 2.6 2.6-6Z",flask:"M9 3h6m-5 0v7L4 20a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1L14 10V3M8 14h8",temp:"M9 14V5a3 3 0 0 1 6 0v9a5 5 0 1 1-6 0ZM12 10v8M18 5h2m-2 4h1",undo:"M8 4 3 9l5 5M3 9h12a6 6 0 0 1 0 12h-2",pipette:"m14 5 5 5m-4-4 3-3a2 2 0 0 1 3 3l-3 3M14 7 4 17v3h3L17 10M4 20l-1 1",view:"M3 8V5a2 2 0 0 1 2-2h3m8 0h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0",shrink:"M9 3v6H3m12-6v6h6M3 15h6v6m6 0v-6h6",
book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
reset:'M3 4v6h6M3 10a9 9 0 1 1 2 8',
cube:'M12 2 2 7.5v10L12 23l10-5.5v-10Z M2 7.5 12 13l10-5.5M12 13v10',
plus:'M4 12h16M12 4v16',minus:'M4 12h16',close:'M5 5l14 14M5 19 19 5',
tag:'M3 3h9l10 10-9 9L3 12Z M8 8h.1',
rotate:'M5 8C-5 13 8 19 18 15Q26 12 19 8M7 12l3 4-4 3M12 3v7',
drop:'M12 2C10 6 5 10 5 15a7 7 0 0 0 14 0c0-5-5-9-7-13Z',
sliders:'M2 7h3m6 0h11M2 17h11m6 0h3M5 7a3 3 0 1 0 6 0 3 3 0 1 0-6 0M13 17a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
chart:'M3 3v18h18M6 17c10 0 2-12 15-12',
table:'M3 4h18v16H3ZM3 10h18M3 15h18M11 4v16',
expand:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
lamp:'M9 18c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9ZM10 22h4',
play:'M6 4v16l13-8Z',pause:'M8 5v14M16 5v14'
};
function icon(k){return `<svg width="19" height="19" viewBox="0 0 24 24" fill="${k==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="${k==='pause'?4:1.85}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[k]}"/></svg>`}
root.querySelectorAll('[data-icon]').forEach(el=>{
 if(!el.textContent)el.setAttribute('aria-label',el.title);
 el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon));
});
const fmt=(x,n=2)=>x.toFixed(n).replace('.',',');
const dialog=root.querySelector('dialog'),article=root.querySelector('article');
const plot=createChart($('chart')),sim=createSimulation(render);
const views=root.querySelectorAll('[data-view]'),compact=root.querySelector('.compact');
const pressed=(button,active)=>button.setAttribute('aria-pressed',String(active));
let scene,runLabel,answers=['',''];
function camera(mode){
 views.forEach(b=>pressed(b,b.dataset.view===mode));
 $('labels').hidden=mode!=='all';
}
function drop(){sim.dose(.05)}
try{scene=createScene($('scene'),drop,camera)}
catch(error){console.warn('2D-Ersatzansicht',error);scene=createFallback($('scene'),drop,camera)}
const scaleBar=$('universalScale').querySelector('.spectrum');
scaleBar.style.background='linear-gradient(to right,'+Array.from({length:15},(_,i)=>Chem.color('universal',i)).join(',')+')';
function render(s){
 scene.update(s);
 plot({...s,model:$('model').checked});
 $('modelLabel').hidden=s.unknown;
 $('ph').textContent=fmt(s.ph);$('vol').textContent=fmt(s.volume);
 compact.innerHTML='<span>pH '+fmt(s.ph)+'</span><span>'+fmt(s.volume)+' mL</span>';
 $('swatch').style.background=s.color;
 $('universalScale').hidden=s.indicator!=='universal';
 if(s.indicator==='universal')scaleBar.style.setProperty('--reading',s.ph/14*100+'%');
 $('color').textContent=Chem.colorName(s.indicator,s.ph);
 $('formula').textContent=s.acid==='hcl'?'HCl':'CH₃COOH';
 $('concentration').textContent=s.unknown?'c unbekannt':'0,100 mol/L';
 pressed($('explore'),!s.unknown);pressed($('unknown'),s.unknown);
 const hint=s.volume===50?'Die 50-mL-Marke ist erreicht. Werte deine Messreihe aus oder exportiere sie über das Tabellensymbol.':Guide.hint(s);
 if($('hint').textContent!==hint)$('hint').textContent=hint;
 const title=s.stopReason&&s.stopReason!=='limit'?'Auto-Stopp':'Laborhinweis';
 if($('tipTitle').textContent!==title)$('tipTitle').innerHTML=icon('lamp')+title;
 const label=s.running?'Pause':s.volume>=50?'Fertig':s.volume?'Weiter':'Starten';
 if(runLabel!==label)$('run').innerHTML=icon(s.running?'pause':'play')+label;
 runLabel=label;
 $('run').disabled=s.volume>=50;
 $('undo').disabled=!s.canUndo;
 root.querySelectorAll('[data-dose]').forEach(b=>b.disabled=s.volume+Number(b.dataset.dose)>50.001);
}
root.querySelectorAll('[data-dose]').forEach(b=>b.onclick=()=>sim.dose(+b.dataset.dose));
$('run').onclick=sim.toggle;
$('undo').onclick=sim.undo;
$('rate').onchange=e=>sim.setRate(+e.target.value);
$('auto').onchange=e=>sim.setAuto(e.target.checked);
$('model').onchange=()=>render(sim.get());
$('plus').onclick=()=>scene.zoom(1.2);
$('minus').onclick=()=>scene.zoom(1/1.2);
$('home').onclick=()=>scene.resetView();
views.forEach(b=>b.onclick=()=>scene.focus(b.dataset.view));
$('labels').onclick=()=>{
 const hidden=$('labels').getAttribute('aria-pressed')==='true';
 pressed($('labels'),!hidden);
 root.querySelectorAll('.label').forEach(l=>l.hidden=hidden);
};
$('full').onclick=()=>{
 const active=studio.classList.toggle('focused');
 compact.hidden=!active;
 $('full').title=active?'Zurück zum Labor':'Labor vergrößern';
 $('full').setAttribute('aria-label',$('full').title);
 $('full').innerHTML=icon(active?'shrink':'expand');
 host.toggleAttribute('data-gross',active);
 studio.scrollTop=0;
 $('full').focus({preventScroll:true});
};
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!dialog.open&&studio.classList.contains('focused'))$('full').click();
});
function openPanel(title,html){
 sim.pause();$('heading').textContent=title;article.innerHTML=html;dialog.showModal();article.scrollTop=0;
}
$('close').onclick=closePanel;
dialog.oncancel=e=>{e.preventDefault();closePanel()};
function closePanel(){
 if(article.contains($('chart')))root.querySelector('.legend').before($('chart'));
 dialog.classList.remove('wide');
 dialog.close();
 const s=sim.get();$('acid').value=s.acid;$('indicator').value=s.indicator;
}
function newC(previous){
 const options=Array.from({length:21},(_,i)=>(60+4*i)/1000).filter(c=>c!==previous&&c!==.1);
 return options[Math.floor(Math.random()*options.length)];
}
function restart(action){
 const s=sim.get(),a=$('acid').value,i=$('indicator').value;
 const unknown=action==='unknown'||(s.unknown&&action!=='explore');
 const fresh=unknown&&(!s.unknown||action==='new'||a!==s.acid);
 const apply=(newSample=false)=>{
   const c=unknown?(fresh||newSample?newC(s.c):s.c):.1;
   answers=['',''];sim.reset(a,i,c,unknown);closePanel();
   if(action==='reset')scene.resetView();
 };
 if(!s.volume&&!(s.unknown&&action==='reset'))return apply();
 openPanel('Versuch neu starten?','<p>Beim Neustart wird die aktuelle Messreihe gelöscht.'+
 (fresh?' Du erhältst eine neue unbekannte Probe.':'')+'</p>'+
 '<div class="buttons"><button id="cancel">Abbrechen</button>'+
 (s.unknown&&action==='reset'?'<button id="new">Neue Probe</button>':'')+
 '<button id="ok" class="primary">'+(s.unknown&&action==='reset'?'Gleiche Probe':'Neu starten')+'</button></div>');
 $('cancel').onclick=closePanel;$('ok').onclick=()=>apply();if($('new'))$('new').onclick=()=>apply(true);
}
$('reset').onclick=()=>restart('reset');
$('acid').onchange=$('indicator').onchange=()=>restart('change');
$('explore').onclick=()=>{if(sim.get().unknown)restart('explore')};
$('unknown').onclick=()=>{if(!sim.get().unknown)restart('unknown')};
$('help').onclick=()=>openPanel('Versuchsanleitung',Guide.lessons(sim.get())+
 '<details><summary>Bedienung und Messdaten</summary><p>„Starten“ öffnet den Hahn. Tippe auf den blauen Hahn oder „1 Tropfen“, um einmalig 0,05 mL zu dosieren. Jede manuelle Zugabe beendet den Dauerlauf. Mit dem gebogenen Pfeil kannst du manuelle Schritte zurücknehmen.</p><p>In der 3D-Ansicht kannst du den Aufbau durch Ziehen drehen. Alternativ fokussiere ihn mit der Tabulatortaste und drehe ihn mit den Pfeiltasten. Die Ansicht „Bürette“ folgt dem Meniskus. Lies am unteren Rand ab. Der Würfel stellt die Startansicht wieder her.</p><p>Die durchgezogene Linie verbindet die Messpunkte. Beim Erkunden kannst du die gestrichelte Modellkurve bei Bedarf einblenden. Lies die Werte mit dem Zeiger oder mit den Pfeiltasten ab. Über das Tabellensymbol kannst du die Messreihe als CSV speichern.</p><p>Bei einer unbekannten Probe kannst du über „Zurücksetzen“ dieselbe Probe wiederholen oder eine neue wählen. Die Messdaten bleiben nur bis zum Neustart oder Schließen der Seite erhalten.</p></details>');
$('expand').onclick=()=>{
 dialog.classList.add('wide');openPanel('Titrationskurve','');
 article.append($('chart'));$('chart').querySelector('svg').focus();
};
$('table').onclick=()=>{
 const {points,acid,unknown}=sim.get(),rows=points.map(pair=>pair.map(n=>fmt(n)));
 openPanel('Messwerte','<button class="primary" id="csv">CSV herunterladen</button><table><thead><tr><th>NaOH-Zugabe in mL</th><th>pH-Wert</th></tr></thead><tbody>'+rows.slice().reverse().map(([v,p])=>'<tr><td>'+v+'</td><td>'+p+'</td></tr>').join('')+'</tbody></table>');
 $('csv').onclick=()=>{
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob(['\ufeffNaOH-Zugabe in mL;pH-Wert\r\n'+rows.map(r=>r.join(';')).join('\r\n')],{type:'text/csv;charset=utf-8'}));
 a.download='Titration-'+(acid==='hcl'?'Salzsaeure':'Essigsaeure')+(unknown?'-Probe':'')+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
 };
};
$('evaluate').onclick=()=>{
 const s=sim.get(),eq=Chem.eq(s.acid,s.c);
 const task=s.unknown?'Bestimme die Konzentration deiner Probe.':'Überprüfe die Konzentration deiner Probe mithilfe des Laugenverbrauchs.';
 openPanel('Auswertung','<p>'+task+' Die Probe enthält zu Beginn 25,00 mL '+(s.acid==='hcl'?'Salzsäure':'Essigsäure')+'. Die Maßlösung ist Natronlauge (0,100 mol/L).</p>'+
 (s.volume<eq?'<p><strong>Der pH-Sprung ist noch unvollständig.</strong> Dosiere weiter und beobachte den steilsten Abschnitt.</p>':'<p>Lies die NaOH-Zugabe am Äquivalenzpunkt (ÄP) ab. Gib die Konzentration auf drei Nachkommastellen an.</p>')+
 '<form><div class="fields"><label>NaOH am ÄP (mL)<input id="vInput" required inputmode="decimal" autocomplete="off"></label><label>c der Probe (mol/L)<input id="cInput" required inputmode="decimal" autocomplete="off"></label></div><button class="primary">Ergebnis prüfen</button><p id="feedback" role="status"></p></form>'+
 '<details><summary>Rechenhilfe</summary><p>Für beide Säuren gilt am ÄP das Verhältnis 1 ∶ 1. Multipliziere c(NaOH) mit dem Volumen am ÄP und teile durch das ursprüngliche Probenvolumen. Verwende für beide Volumina dieselbe Einheit.</p></details>'+
 '<details><summary>Musterlösung anzeigen</summary>'+Guide.solution(s)+'</details>');
 const inputs=[$('vInput'),$('cInput')];
 inputs.forEach((el,i)=>{el.value=answers[i];el.oninput=()=>{answers[i]=el.value;$('feedback').textContent=''}});
 article.querySelector('form').onsubmit=e=>{
   e.preventDefault();
   const [v,c]=answers.map(str=>/^\d*([.,]\d+)?$/.test(str.trim())?Number(str.trim().replace(',','.')):NaN);
   const feedback=$('feedback');
   feedback.className='';
   if(!(v>0&&v<=50&&c>0&&Number.isFinite(c)))feedback.textContent='Gib positive Zahlen ohne Einheiten ein. Die Bürette fasst 50 mL.';
   else if(Math.abs(v-eq)>.050001)feedback.textContent='Prüfe das Volumen am ÄP. Orientiere dich am steilsten Anstieg der Kurve. Die gesamte Zugabe kann größer sein.';
   else if(Math.abs(c-s.c)>.00050001)feedback.textContent='Der Verbrauch stimmt. Prüfe deine Rechnung mit 25,00 mL Probenvolumen und achte auf die Einheiten.';
   else {feedback.className='correct';feedback.textContent='Richtig! Bei '+fmt(eq)+' mL liegt der ÄP. Die Probe hat eine Konzentration von '+fmt(s.c,3)+' mol/L.'}
 };
};
render(sim.get());

// Beim Wechsel der Lernphase Messreihe behalten und Bürette schließen.
function phase(){
 if(!pane.hidden)return;
 sim.pause();
 if(dialog.open)closePanel();
 if(studio.classList.contains('focused'))$('full').click();
}
new MutationObserver(phase).observe(pane,{attributes:true,attributeFilter:['hidden']});
window.addEventListener('pagehide',sim.pause);
phase();
})();
