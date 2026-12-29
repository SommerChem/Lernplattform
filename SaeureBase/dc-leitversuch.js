// S14 · Dünnschichtchromatografie. Der Versuchsstand lebt nur im aktuellen Kapitel.
(()=>{
'use strict';
const host=document.getElementById('dc-leitversuch');
if(!host||!host.attachShadow)return;
const root=host.attachShadow({mode:'open'});
root.innerHTML=`<style>
*{box-sizing:border-box}
:host{display:block;min-width:0;margin:0 auto 24px;scroll-margin-top:12px}
.lab{--ink:var(--kurs-text);--dim:var(--kurs-sekund);--paper:var(--kurs-seite);--bg:var(--kurs-karte);--accent:var(--kurs-akzent);--soft:var(--kurs-hell);--line:var(--kurs-linie);--warn:var(--error);--hint:var(--kurs-seite);color:var(--ink);background:var(--paper);font:16px/1.45 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-variant-numeric:tabular-nums}
[hidden]{display:none!important}
.intro,.top,.row,.foot,.between,.vial,.tags,.strip,.calc,.track,.transport{display:flex;align-items:center;gap:12px}
.intro,.top,.between,.foot,.transport{justify-content:space-between}
button,input{font:inherit;accent-color:var(--accent);color:inherit}button{cursor:pointer;border:1px solid var(--line);background:var(--bg);border-radius:10px;min-height:42px;font-size:15px;font-weight:650;padding:9px 14px;display:inline-flex;align-items:center;justify-content:center;gap:8px;line-height:1.28}
button:hover:enabled,button[aria-pressed=true]{background:var(--soft);color:var(--accent);border-color:var(--accent)}
button:focus-visible,summary:focus-visible,input:focus-visible{outline:3px solid #da8c26;outline-offset:3px}button:disabled{opacity:.5;cursor:default}
.primary,.primary:hover:enabled{background:var(--accent);border-color:var(--accent);color:var(--bg)}.primary:hover:enabled{filter:brightness(.92)}
.ghost{color:var(--dim);background:transparent;border-color:transparent;padding-inline:5px}
.intro{margin:23px 0 17px;flex-wrap:wrap;gap:8px}
.over{font-size:12px;font-weight:750;letter-spacing:1.55px;color:var(--accent);text-transform:uppercase}
.title,h2,h3{font-family:Georgia,"Times New Roman",serif;font-weight:500;line-height:1.14;margin:0;letter-spacing:-.035em;text-wrap:balance}
.title{font-size:clamp(31px,3.3vw,43px);margin-top:5px}h2{font-size:clamp(26px,2.4vw,32px);margin:7px 0 10px}h3{font-size:23px}
p{margin:0}p+p{margin-top:10px}
nav{display:grid;grid-template-columns:repeat(4,1fr);margin:0 0 16px;gap:5px;padding:5px;border:1px solid var(--line);border-radius:14px;background:var(--bg)}
nav button{background:transparent;border-color:transparent;gap:11px;padding:7px 5px}
nav b{border-radius:50%;width:26px;height:26px;border:1px solid var(--line);display:grid;place-items:center;font-size:13px}
nav button[aria-current=step],nav button[aria-current=step]:hover{color:var(--bg);background:var(--accent)}nav [aria-current=step] b{background:var(--bg);color:var(--accent);border-color:transparent}
.grid{display:grid;grid-template-columns:1.06fr 1fr;gap:18px;align-items:start}
.scene,.panel,details{border-radius:17px;min-width:0;border:1px solid var(--line);background:var(--bg)}
.scene{background:#0d2f37;color:#efffff;overflow:hidden;border:none;position:sticky;top:8px}
.top{padding:16px 21px 14px;font-size:14px;color:#c5e0df;background:#11383e}
.top b{color:#ffdc91;font-size:16px}
#stage{width:100%;display:block;max-height:58vh;min-height:310px;background:radial-gradient(ellipse at 50% 46%,#275760,transparent 71%);font-weight:550;font-size:16px;fill:#d7eded}
#stage .paper{fill:#4a4b41}#stage .tiny{font-size:14px}
#stage .dash{stroke:#bcdedf;stroke-width:1.5;stroke-dasharray:4 4;fill:none}
#stage.measuring{touch-action:pan-x;cursor:ns-resize}
#caption{background:#09262e;min-height:77px;display:flex;align-items:center;color:#dbedec;font-size:15px;padding:13px 22px}
.panel{padding:24px;min-height:100%}
section{min-width:0}
.subtle,.small,
.stack{display:grid;gap:10px;margin:17px 0}
.note,.feedback,.explain{margin:15px 0;padding:13px 15px;border-radius:11px;background:var(--soft);font-size:15px}
.note strong{display:block;color:var(--accent);margin-bottom:4px}
.explain{color:var(--dim);background:var(--paper)}
.feedback:empty{display:none}.feedback{color:var(--accent);font-weight:550}.feedback.try{color:var(--warn);background:var(--hint)}
.vial{text-align:left;justify-content:start;padding:12px 15px;gap:17px}
.vial svg{width:42px;height:58px;flex:none}
.vial b{display:block;font-size:17px;margin-bottom:4px}.vial span{line-height:1.37}
.vial small{font-size:14px;font-weight:450;color:var(--dim)}
.vial em{margin-left:auto;font-style:normal;color:var(--accent);font-size:21px}
.vial.done{border-color:var(--accent);background:var(--soft);opacity:1;color:var(--accent)}
.foot{border-top:1px solid var(--line);padding-top:15px;margin-top:18px;flex-wrap:wrap;gap:8px}
.transport{gap:10px;margin:14px 0 8px;flex-wrap:wrap}
.transport .primary{min-width:126px}
input[type=range]{width:100%;cursor:pointer;min-width:54px;height:32px;margin:0}
.track{font-size:13px;color:var(--dim);margin-bottom:10px}
#micro{width:100%;display:block;border-radius:10px;margin:10px 0;background:#0d323a}
#micro text{fill:#efffff;font-weight:600;font-size:15px}
#micro .mut{fill:#b7d8d8;font-weight:450;font-size:14px}
summary{cursor:pointer;font-weight:650;padding:15px 0}
details{margin:12px 0;padding:0 20px;border-radius:12px}details p{max-width:92ch;margin:0 0 14px}
.answers button{justify-content:flex-start;text-align:left;line-height:1.42;padding:12px 14px;font-weight:550}
button.bad[aria-pressed=true]{color:var(--warn);background:var(--hint);border-color:var(--warn)}
.targets{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin:12px 0}
.targets button{justify-content:space-between;font-size:14px;padding:10px;gap:4px}
.targets b{font-size:14px;white-space:nowrap}
#read{min-width:75px;color:var(--accent);font-size:21px}
.strip{gap:8px}.strip button{font-size:19px;padding:8px 13px}
.calc{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:12px 0}
.calc label{font-size:14px;font-weight:600}
.calc input{width:100%;background:var(--bg);border:1px solid var(--line);border-radius:9px;font-weight:550;font-size:17px;padding:9px;margin-top:4px}
.calc input[aria-invalid=true]{border-color:var(--warn)}
.calc input.good{border-color:var(--accent);background:var(--soft)}
.row{flex-wrap:wrap;gap:8px}
#rulerPad{padding:12px;background:var(--soft);border-radius:10px}
#rulerPad .between{gap:6px}#rulerPad button{min-height:38px}
#rulerPad .primary{width:100%;margin-top:6px}
#transferBtns{margin:14px 0}
#transferBtns button{flex:1}
@media(max-width:980px){.grid{gap:12px}.panel{padding:17px}.scene{top:5px}.top{padding:13px}.targets{grid-template-columns:1fr}.small{font-size:13px}}
@media(max-width:820px){.grid{grid-template-columns:1fr;max-width:625px;margin:auto}.scene{position:static}.panel{min-height:0}#stage{max-height:435px;min-height:0}.intro{margin:16px 0 14px}.targets{grid-template-columns:1fr 1fr}nav button{font-size:14px;gap:5px}nav{gap:2px}.intro .row{gap:12px}#caption{min-height:0}}
@media(max-width:600px){.over{font-size:11px;letter-spacing:1.25px}nav{margin-bottom:10px;padding:3px;gap:1px}nav button{flex-direction:column;gap:4px;font-size:13px;padding:7px 1px}nav b{width:21px;height:21px;font-size:12px}.intro{gap:4px;margin-bottom:6px}.intro button{font-size:14px;min-height:36px;padding:5px}.scene,.panel{border-radius:13px}.top{font-size:12px;padding:10px 13px}.top b{font-size:14px}#caption{font-size:14px;padding:10px 14px}.panel{padding:15px}h2{font-size:25px}.foot{gap:6px}.foot button{font-size:14px;padding:10px}.foot .ghost{padding-inline:1px}.note,.feedback,.explain{font-size:14px;padding:11px 12px}.vial{gap:10px;padding:10px}.vial b{font-size:16px}.vial small{font-size:13px}.targets button{font-size:13px;flex-direction:column;justify-content:center;padding:5px}.targets b{font-size:13px}.stack{margin:13px 0}.calc{gap:8px}.transport{gap:6px}.transport button{padding:8px}.transport .primary{min-width:110px}.track{gap:7px}.strip{gap:6px}details{padding:0 14px}}
@media(max-width:365px){nav button{font-size:11.5px}.top{font-size:11px}.top b{font-size:12px}.panel{padding:12px}.foot .primary{padding:10px 7px}.foot button{font-size:13px}.vial svg{width:31px}.vial b{font-size:15px}.small{font-size:13px}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
@media(max-width:820px){
.grid[data-at="1"] #caption,.grid[data-at="2"] #caption{display:none}
.grid[data-at="1"] #stage,.grid[data-at="2"] #stage{max-height:41vh}
#s1,#s2{display:flex;flex-direction:column}
#s1 .transport,#s1 .track,#s1 .between,#s1 #micro{order:-2}
#s1 .transport{margin-top:0}
#s1 .over{margin-top:6px}
#s2 #targets,#s2 #rulerPad,#s2 #measureFeedback{order:-2}
#s2 #targets{margin:0 0 8px}
#s2 .over{margin-top:14px}
#s2 h2{margin-bottom:6px}
#s2 #measureHelp{font-size:14px}
#stage.measuring{touch-action:pan-x pinch-zoom}
}
@media(max-width:420px){#s1 .transport button{font-size:13px;padding:7px;min-width:auto}.transport{gap:4px}#stage{font-size:17px}}

.links{display:flex;flex-wrap:wrap;gap:6px 20px;font-size:15px;margin-top:16px}
.links a{color:var(--accent);text-underline-offset:3px;font-weight:600}
@media print{:host{display:none!important}}
</style>
<div class="lab"><div class="intro"><div><div class="over">Interaktiver Leitversuch</div><h2 class="title">Was steckt im Universalindikator?</h2></div>
<div class="row"><button id="skip">Fertige Platte ansehen ↓</button><button class="ghost" id="reset">↺ Neu starten</button></div></div>
<nav aria-label="Versuchsschritte"><button data-step="0"><b>1</b>Auftragen</button><button data-step="1"><b>2</b>Trennen</button><button data-step="2"><b>3</b>Messen</button><button data-step="3"><b>4</b>Zuordnen</button></nav>
<div class="grid">
<section class="scene" aria-label="Versuchsansicht">
<div class="top"><b id="stageTitle"></b><span id="stageStatus"></span></div>
<svg id="stage" viewBox="0 0 550 472" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="pictureTitle pictureDesc">
<title id="pictureTitle">DC-Platte mit Proben- und Referenzspur</title><desc id="pictureDesc"></desc>
<defs>
<pattern id="grid" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0V22" stroke="#a9ddde" stroke-opacity=".105" fill="none"/></pattern>
<pattern id="dust" width="15" height="13" patternUnits="userSpaceOnUse"><path d="M1 3h1m6 6h1m3-8h1m-9 10h1" stroke="#968965" stroke-opacity=".17" stroke-width="1.4"/></pattern>
<linearGradient id="glass"><stop stop-color="#b2ecf6" stop-opacity=".5"/><stop offset=".04" stop-color="#f6ffff" stop-opacity=".15"/><stop offset=".16" stop-color="#b4eaff" stop-opacity=".05"/><stop offset=".84" stop-color="#a1d9ee" stop-opacity=".04"/><stop offset=".97" stop-color="#c5f8ff" stop-opacity=".26"/><stop offset="1" stop-color="#bdedf6" stop-opacity=".58"/></linearGradient>
<linearGradient id="plate"><stop stop-color="#e7dfc7"/><stop offset=".07" stop-color="#f9f4e3"/><stop offset=".62" stop-color="#fffcef"/><stop offset="1" stop-color="#ede7d2"/></linearGradient>
<linearGradient id="metal" x2="0" y2="1"><stop stop-color="#c5e1e4"/><stop offset=".21" stop-color="#658690"/><stop offset=".43" stop-color="#eefcfc"/><stop offset=".52" stop-color="#bed6df"/><stop offset=".87" stop-color="#48626b"/><stop offset="1" stop-color="#b6dade"/></linearGradient>
<linearGradient id="solvent" x2="0" y2="1"><stop stop-color="#9ce5f0" stop-opacity=".6"/><stop offset="1" stop-color="#40b4ce" stop-opacity=".85"/></linearGradient>
<radialGradient id="pink"><stop stop-color="#a02359"/><stop offset=".53" stop-color="#cf3d70" stop-opacity=".93"/><stop offset=".8" stop-color="#e75888" stop-opacity=".56"/><stop offset="1" stop-color="#f04d6e" stop-opacity="0"/></radialGradient>
<radialGradient id="blue"><stop stop-color="#153ca0"/><stop offset=".56" stop-color="#235cd7" stop-opacity=".95"/><stop offset=".8" stop-color="#4884df" stop-opacity=".66"/><stop offset="1" stop-color="#486cda" stop-opacity="0"/></radialGradient>
<radialGradient id="purple"><stop stop-color="#4a246e"/><stop offset=".55" stop-color="#6b3e98"/><stop offset="1" stop-color="#8250ae" stop-opacity="0"/></radialGradient>
<clipPath id="inPlate"><rect x="134" y="58" width="230" height="371" rx="3"/></clipPath>
</defs>
<rect width="550" height="472" fill="url(#grid)"/>
<ellipse cx="249" cy="450" rx="195" ry="12" fill="#051d25" opacity=".58"/>
<g id="jar">
<rect x="86" y="33" width="326" height="414" rx="16" stroke="#bce6ed" stroke-width="2.3" fill="url(#glass)"/>
<rect x="92" y="39" width="314" height="402" rx="13" stroke="#90bbc5" fill="none"/>
<path d="M102 57V405Q102 427 118 428" fill="none" stroke="#defaff" stroke-opacity=".35" stroke-width="6"/>
<path d="M397 76V218" stroke="#b0dce5" stroke-width="4" opacity=".45"/>
<rect x="72" y="15" width="354" height="25" rx="6" fill="url(#metal)" stroke="#d7eff2"/>
<rect x="80" y="40" width="338" height="6" rx="3" fill="#607985"/>
<path d="M221 15L228 6H270L277 15" fill="url(#metal)" stroke="#bde3e7"/>
<text x="440" y="33">Deckel</text>
</g>
<rect x="138" y="63" width="230" height="371" rx="4" fill="#031e23" opacity=".42"/>
<rect x="134" y="58" width="230" height="371" rx="3" fill="url(#plate)" stroke="#fff9db"/>
<g clip-path="url(#inPlate)">
<rect id="wet" x="134" y="429" width="230" height="0" fill="#89c8c0" opacity=".29"/>
<rect x="133" y="57" width="232" height="375" fill="url(#dust)"/>
<path d="M134 369H364" stroke="#706e5f" stroke-width="1.8"/>
<path d="M197 364v10m104-10v10" stroke="#716d5f" stroke-width="1.4"/>
<g id="dots">
<ellipse id="low" cx="197" cy="369" rx="14" ry="13" fill="url(#pink)"/>
<ellipse id="high" cx="197" cy="369" rx="14" ry="13" fill="url(#blue)"/>
<ellipse id="mix" cx="197" cy="369" rx="12" ry="12" fill="url(#purple)"/>
<ellipse id="reference" cx="301" cy="369" rx="13" ry="13" fill="url(#blue)"/>
</g>
<g id="places" stroke="#8a8368" stroke-dasharray="3 4" stroke-width="1.5" fill="none"><circle cx="197" cy="369" r="12"/><circle cx="301" cy="369" r="12"/></g>
<g id="compare"></g>
</g>
<g class="paper" font-size="16" font-weight="650" text-anchor="middle"><text x="197" y="394">Probe</text><text x="301" y="394">R</text></g>
<g id="bath">
<path d="M92 402Q100 398 110 402H390Q399 398 406 402V426Q406 441 392 441H106Q92 441 92 426Z" fill="url(#solvent)"/>
<path d="M92 402Q100 398 110 402H390Q399 398 406 402" stroke="#c1f7f6" stroke-width="2" fill="none"/>
<path d="M406 402h18" class="dash"/><text x="431" y="408">Laufmittel</text>
</g>
<path d="M364 369h60" class="dash"/><text x="431" y="375">Startlinie</text>
<g id="front"><path id="edge" stroke="#126959" stroke-width="2" d="M134 0H364" fill="none"/><path d="M364 0H424" class="dash"/><text x="431" y="5" fill="#a2f6d9">Front</text></g>
<g id="preLabels">
<path d="M341 123h72" stroke="#b7cfc9" stroke-width="1.6"/><circle cx="341" cy="123" r="4" fill="#426d65"/><text x="421" y="120">Kieselgel</text><text x="421" y="141" class="tiny">feste Schicht</text>
<g transform="translate(103 421) rotate(-17)">
<path d="M-9 -241h18v200H-9Z" fill="#eba844"/><path d="M-5 -241h6v200h-6Z" fill="#ffda86"/><path d="M-9 -41h18L0 0Z" fill="#eac599"/><path d="M-3 -13h6L0 0Z" fill="#363839"/>
<rect x="-9" y="-262" width="18" height="22" rx="4" fill="#dd837f"/><path d="M-10 -250H10V-228H-10Z" fill="url(#metal)"/>
</g>
</g>
<g id="pipette">
<path d="M-5 -210H5V-12L2 -3H-2L-5 -12Z" stroke="#567b89" stroke-width="1.5" fill="#d6eff2"/>
<path id="pipInk" d="M-2.8 -94H2.8V-13L0 -3L-2.8 -13Z" fill="#763b9e"/>
<path d="M-2 -206V-95" stroke="white" stroke-width="2.5"/><path d="M-6 -210H6" stroke="#426775" stroke-width="2.8"/>
</g>
<g id="rule">
<rect x="50" y="63" width="79" height="324" rx="5" fill="#ffdf9a" stroke="#f6b856" stroke-width="1.6"/>
<text x="59" y="85" fill="#614520" font-size="15">cm</text>
<g id="ticks" fill="#382a1a" text-anchor="end"></g>
<path d="M129 369h6" stroke="#fbe8c7" stroke-width="2"/>
</g>
<g id="cursor"><path d="M120 0H373" stroke="white" stroke-width="3.3"/><path d="M120 0H373" stroke="#9b4515" stroke-width="1.9" stroke-dasharray="6 3"/><path d="M133 0L114 -8V8Z" fill="#a34816"/><rect x="365" y="-17" width="62" height="34" rx="8" fill="#ffce72"/><text x="396" y="6" id="pointerText" text-anchor="middle" fill="#3e2d17" font-size="18">0,0</text></g>
<g id="guidance"></g>
</svg>

<div id="caption"></div>
</section>
<div class="panel">
<section id="s0">
<div class="over">01 &nbsp; Vorbereitung</div><h2>Eine Probe, eine Referenz</h2>
<p>Wie viele Farbstoffe kannst du in der Probe erkennen? Vergleiche sie mit dem bekannten Farbstoff R auf derselben Platte.</p>
<div class="stack">
<button id="sample" class="vial"><span><b>Probe auftragen</b><small>Universalindikator · linke Spur</small></span><em>+</em></button>
<button id="ref" class="vial"><span><b>Referenz auftragen</b><small>Farbstoff R · rechte Spur</small></span><em>+</em></button></div>
<div class="note"><strong>Warum mit Bleistift?</strong>Tinte kann sich im Laufmittel lösen und zusätzliche Flecken erzeugen. Der Graphit der Startlinie bleibt an seinem Platz.</div>
<p class="small" id="prep" role="status"></p>
<div class="foot"><button class="ghost" id="drySkip">Direkt zur Trennung</button><button class="primary" id="place" disabled>Platte einsetzen →</button></div>
</section>
<section id="s1" hidden>
<div class="over">02 &nbsp; Geschlossene Kammer</div><h2>Warum trennen sich die Farben?</h2>
<p>Das Laufmittel steigt durch Kapillarkräfte im Kieselgel auf. Beobachte, wie sich die Flecken von der Startlinie entfernen.</p>
<div class="transport"><button class="primary" id="play">▶ Starten</button><button id="replay">↺ Zurücksetzen</button><button id="end">Zum Ende</button></div>
<label class="track">Start<input id="time" type="range" min="0" max="1000" value="0" aria-label="Zeitlicher Verlauf der Trennung">Ende</label>
<div class="between"><b>Im Kieselgel</b><span class="small">Teilchenmodell</span></div>
<svg viewBox="0 0 460 169" role="img" id="micro" aria-labelledby="microTitle miniDesc" xmlns="http://www.w3.org/2000/svg">
<title id="microTitle">Anlagern am Kieselgel und Weitertransport im Laufmittel</title><desc id="miniDesc"></desc>
<defs>
<marker id="tip" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path fill="#94dbd4" d="M0 0L10 5L0 10Z"/></marker></defs>
<text x="15" y="25">Laufmittel</text><path d="M55 139V43" stroke="#94dbd4" stroke-width="3" marker-end="url(#tip)"/>
<g id="pores"></g>
<circle id="circle" r="9" fill="#ff8fad" stroke="#fff2f3" stroke-width="1.8"/>
<path id="diamond" d="M0 -11L10 0L0 11L-10 0Z" stroke="#d9f6ff" stroke-width="1.8" fill="#6ba6ff"/>
<circle cx="307" cy="38" r="7" fill="#ff8fad"/><text x="324" y="43">Kreis</text>
<text class="mut" x="299" y="66" id="state0"></text>
<path transform="translate(307 98)" d="M0 -9L8 0L0 9L-8 0Z" fill="#6ba6ff"/><text x="324" y="103">Raute</text>
<text class="mut" x="299" y="126" id="state1"></text>
<text x="189" y="160" class="mut" text-anchor="middle">Kieselgel</text>
</svg>

<p class="small">Das Laufmittel ist die mobile Phase. Es nimmt freie Teilchen mit. Der Kreis steht für den rosa Farbstoff, die Raute für den blauen. Welches Teilchen haftet länger am Kieselgel?</p>
<div class="feedback" id="runHelp" role="status"></div>
<div class="foot"><button class="ghost" data-go="0">← Auftragen</button><button id="mark" class="primary" disabled>Front markieren →</button></div>
</section>
<section id="s2" hidden>
<div class="over">03 &nbsp; Auswertung</div><h2>Von der Linie zur Fleckmitte</h2>
<p id="measureHelp">Wähle ein Ziel. Ziehe die Messlinie auf der Platte zur richtigen Höhe oder nutze den Regler. Der Nullpunkt liegt auf der Startlinie.</p>
<div class="targets" id="targets"></div>
<div id="rulerPad">
<div class="between"><b id="target"></b><output id="read" for="slider">0,0 cm</output></div>
<div class="strip"><button id="minus" aria-label="0,1 Zentimeter abwärts">−</button><input id="slider" type="range" min="0" max="65" step="1" value="0" aria-label="Messhöhe ab Startlinie"><button id="plus" aria-label="0,1 Zentimeter aufwärts">+</button></div>
<button class="primary" id="take">Strecke übernehmen</button>
</div>
<p class="feedback" id="measureFeedback" role="status"></p>
<div class="row"><button id="measureHint" class="ghost">Messhilfe</button><button id="fill" class="ghost">Messwerte anzeigen</button></div>
<div id="math" hidden>
<div class="note"><strong>R<sub>f</sub> = Strecke zur Fleckmitte / Frontstrecke</strong>Teile beide Strecken in derselben Einheit. Gib die Ergebnisse ohne Einheit mit zwei Nachkommastellen an.</div>
<div class="calc"><label>Unterer Fleck<input id="rf0" inputmode="decimal" autocomplete="off" placeholder="0,…"></label><label>Oberer Fleck<input id="rf1" inputmode="decimal" autocomplete="off" placeholder="0,…"></label></div>
<button id="check">Werte prüfen</button>
<button class="ghost" id="solve">Rechenweg</button>
<div class="feedback" id="mathFeedback" role="status"></div>
</div>
<div class="foot"><button class="ghost" data-go="1">← Trennen</button><button class="primary" data-go="3">Zuordnen →</button></div>
</section>
<section id="s3" hidden>
<div class="over">04 &nbsp; Zuordnung</div><h2>Ist Farbstoff R enthalten?</h2>
<p>Die Probe zeigt zwei getrennte Zonen. Der obere Fleck und die Referenz haben beide R<sub>f</sub> = 0,70. Welche Aussage ist durch die Platte gedeckt?</p>
<div class="stack answers" id="choices">
<button>Die Probe enthält sicher genau zwei Farbstoffe, einer davon ist R.</button>
<button>Der obere Fleck könnte R sein. Auch andere Stoffe können gleich weit wandern.</button>
<button>Der untere Fleck passt besser zu R, weil er länger am Kieselgel haftet.</button></div>
<p class="feedback" id="verdict" role="status"></p>
<div class="foot"><button class="ghost" data-go="2">← Messen</button><button class="primary" id="transfer">Zweites Beispiel →</button></div>
</section>
<section id="s4" hidden>
<div class="over">Transfer &nbsp; / &nbsp; Neue Probe</div><h2>Ein Fleck, ein Stoff?</h2>
<p>Eine andere Probe und R wandern in Laufmittel A gleich weit. Untersuche beide noch einmal auf einer frischen Platte mit Laufmittel B.</p>
<div class="row" id="transferBtns"><button id="solA">Laufmittel A</button><button id="solB">Laufmittel B</button></div>
<p class="note" id="solInfo"></p>
<p><b>Wie viele Farbstoffe kannst du in dieser Probe mindestens unterscheiden?</b></p>
<div class="stack answers" id="transferChoices"><button>Einen</button><button>Zwei</button><button>Drei</button></div>
<p class="feedback" id="transferFeedback" role="status"></p>
<div class="foot"><button class="ghost" data-go="3">← Zurück</button><button class="primary" id="again">↺ Neu starten</button></div>
</section>
</div></div>
<details><summary>Was zeigt das Modell, was bleibt offen?</summary>
<p>Die Modellplatte stammt aus S14. Ein Punkt der Probe kann anfangs mehrere Farbstoffe enthalten. Die Farben sind zur Unterscheidung gewählt. Sie erlauben keine Bestimmung von pH-Wert oder Stoffidentität. Sehr schwache oder farblose Zonen können unsichtbar bleiben.</p>
<p>Das Teilchenmodell zeigt beispielhaft wiederholtes Anlagern und Ablösen in zwei Ausschnitten derselben Kieselgelschicht. Die Bewegungen sind schematisch und zeitlich gerafft. Die Messwerte stammen aus der Modellplatte. Die Lage eines einzelnen Teilchens bestimmt weder die Fleckmitte noch den R<sub>f</sub>-Wert.</p>
<p>Vergleiche Probe und Referenz jeweils auf derselben Platte unter gleichen Bedingungen. Ein Wechsel des Laufmittels kann verändern, wie oft sich die Stoffe in der mobilen Phase aufhalten. Im zweiten Beispiel werden zwei neue Platten mit einer anderen Probe verglichen. Für Laufmittel A ist nur die relative Höhe vorgegeben.</p>
</details>

<div class="links" role="navigation" aria-label="Weiter im Kapitel"><a href="#dc-erklaerung">Zur Erklärung</a><a href="#dc-spuren-im-bild">Zur statischen Platte</a><a href="#beispiel-rf">Zum Rechenbeispiel</a><a href="#ueben">Zu den Aufgaben →</a></div>
</div>`;

const $=id=>root.getElementById(id),all=s=>[...root.querySelectorAll(s)];
const fmt=(n,d=1)=>n.toFixed(d).replace('.',','), attr=(id,k,v)=>$(id).setAttribute(k,v);
const vis=(id,b)=>$(id).style.display=b?'':'none';
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let step=0,applied=[false,false],busy=false,t=0,playing=false,version=0,animation=0;
let reading=0,target=0,measured=[false,false,false,false],hint=false,solvent=0,seenB=false;
const names=['Front','Unterer Fleck','Oberer Fleck','Referenz R'],distances=[60,18,42,42];
const setFeedback=(id,msg='',bad=false)=>{
 const e=$(id);
 if(e.textContent!==msg){
  e.textContent='';
  msg.split('Rf').forEach((part,i)=>{
   if(i){const sub=document.createElement('sub');sub.textContent='f';e.append('R',sub)}
   e.append(part)
  })
 }
 e.classList.toggle('try',bad)
};
function vial(ink){
 return '<svg viewBox="0 0 42 60" aria-hidden="true"><rect x="10" y="2" width="22" height="10" rx="3" fill="#20454b"/><path d="M14 4v6m4-6v6m6-6v6m4-6v6" stroke="#688389"/><path d="M12 12H30V20Q38 22 38 29V53Q38 58 33 58H9Q4 58 4 53V29Q4 22 12 20Z" fill="#d2e7e7" stroke="#69888e" stroke-width="1.5"/><path d="M7 31H35V52Q35 55 31 55H11Q7 55 7 52Z" fill="'+ink+'"/><rect x="6" y="35" width="30" height="13" rx="1" fill="#f3edda"/><path d="M10 26V50" stroke="white" opacity=".65" stroke-width="3"/><path d="M15 40h13m-13 4h8" stroke="#536f76" stroke-width="1.6"/></svg>'
}
['sample','ref'].forEach((id,i)=>{$(id).insertAdjacentHTML('afterbegin',vial(i?'#275fc9':'#7b408c'));$(id).onclick=()=>apply(i)});
$('ticks').innerHTML=Array.from({length:66},(_,i)=>{
 const y=369-4.5*i;
 return '<path d="M129 '+y+'h-'+(i%10===0?32:i%5===0?21:11)+'" stroke="#513e24" stroke-width="'+(i%5?1:1.9)+'"/>'+(i%10?'':'<text x="89" y="'+(y+6)+'" font-size="17">'+i/10+'</text>')
}).join('');
$('pores').innerHTML=[100,196].map(x=>'<rect x="'+x+'" y="9" width="82" height="132" fill="#226373" rx="8"/>'+[x+9,x+73].map(cx=>Array.from({length:7},(_,i)=>'<circle cx="'+cx+'" cy="'+(18+19*i)+'" r="8.6" fill="#cfded4" stroke="#eff4da"/>').join('')).join('')+'<path d="M'+(x+41)+' 132v-112" stroke="#6ea8af" stroke-width="1.4" stroke-dasharray="4 4"/>').join('');
function prep(){
 ['sample','ref'].forEach((id,i)=>{
   const b=$(id);b.disabled=busy||applied[i];b.classList.toggle('done',applied[i]);
   b.querySelector('em').textContent=applied[i]?'✓':'+';
   b.querySelector('b').textContent=(i?'Referenz':'Probe')+(applied[i]?' aufgetragen':' auftragen');
 });
 let ready=applied.every(Boolean);
 $('place').disabled=busy||!ready;
 $('prep').textContent=busy?'Die Kapillare berührt die Platte kurz. Der Fleck trocknet.':ready?'Beide Flecken sind trocken. Die Startlinie muss beim Einsetzen über dem Laufmittel liegen.':'Trage beide Lösungen mit je einer eigenen Kapillare auf. Halte die Flecken klein.';
 $('stageStatus').textContent=applied.filter(Boolean).length+' von 2 Spuren';
}
function apply(i){
 if(busy||applied[i])return;
 if(matchMedia('(max-width:820px)').matches)root.querySelector('.scene').scrollIntoView();
 busy=true;prep();const id=++version,begin=performance.now();
 function frame(){
  if(id!==version)return;
  const f=reduce.matches?1:Math.min(1,(performance.now()-begin)/850);
  const x=i?301:197,d=Math.max(0,Math.abs(f-.46)-.12);
  vis('pipette',f<.88);
  attr('pipette','transform','translate('+x+' '+(369-146*d)+') rotate('+(i?18:-18)+')');
  attr('pipInk','fill',i?'#295bc9':'#773e93');
  if(f>=.34&&!applied[i]){applied[i]=true;draw()}
  if(f<1){animation=setTimeout(frame,18);return}
  busy=false;vis('pipette',false);draw()
 }
 frame();
}
function micro(progress){
 const status=[];
 [0,1].forEach(i=>{
  const mobile=i ? .7 : .3;
  const q=progress*4,cycle=Math.min(3,Math.floor(q)),local=q-cycle;
  const carried=local<mobile;
  const dist=cycle*mobile+Math.min(local,mobile);
  const lateral=carried?Math.sin(Math.PI*local/mobile):0;
  let x=100+96*i+27+17*lateral,y=129-36*dist;
  attr(i?'diamond':'circle','transform','translate('+x+' '+y+')');
  const label=progress===0?'am Start':progress===1?'Lauf beendet':carried?'wird mitgeführt':'haftet am Gel';
  $('state'+i).textContent=label;status.push(label);
 });
 $('miniDesc').textContent='Kreis '+status[0]+', Raute '+status[1]+'.';
}
function draw(){
 const prepStep=step===0,run=step===1,meas=step===2,alt=step===4;
 const progress=prepStep?0:run?Math.max(0,(303*Math.sqrt(t)-33)/270):1;
 const frontY=run?402-303*Math.sqrt(t):99;
 const low=369-(alt&&!solvent?135:81)*progress,upper=369-(alt?135:189)*progress;
 vis('preLabels',prepStep);vis('places',prepStep);vis('jar',run);vis('bath',run);vis('wet',run);
 attr('wet','y',frontY);attr('wet','height',429-frontY);
 vis('front',!prepStep);attr('front','transform','translate(0 '+frontY+')');
 $('front').querySelector('text').style.display=frontY>343?'none':'';
 $('front').querySelector('.dash').style.display=frontY>343?'none':'';
 attr('edge','d',run?'M134 -2Q142 1 152 0H346Q356 1 364 -2':'M134 0H364');
 attr('edge','stroke',run?'#267d81':'#5f6556');
 vis('mix',applied[0]&&progress<.055);
 attr('mix','opacity',Math.max(0,1-progress/.055));
 vis('low',applied[0]&&progress>0&&!(alt&&!solvent));vis('high',applied[0]&&progress>0);
 vis('reference',applied[1]);attr('low','cy',low);attr('high','cy',upper);attr('reference','cy',upper);
 for(let id of ['low','high','reference']){
  attr(id,'rx',12+5*progress);attr(id,'ry',11+3*progress);
  attr(id,'opacity',id==='reference'?1:Math.min(1,progress/.055));
 }
 vis('rule',meas);vis('cursor',meas);vis('guidance',meas&&hint);vis('compare',step>=3);
 $('stage').classList.toggle('measuring',meas);
 if(step>=3){
  let y=alt?234:180, a=alt?'0,50':'0,70';
  const tag=(y,txt,wide)=>'<path d="M165 '+y+' H'+(wide?336:229)+'" stroke="#233d45" stroke-width="1.4" stroke-dasharray="4 4"/><text x="145" y="'+(y-14)+'" class="paper" font-size="17">'+txt+'</text>';
  $('compare').innerHTML=tag(y,'R<tspan dy="4" font-size="12">f</tspan><tspan dy="-4"> = </tspan>'+a,true)+(alt&&!solvent?'':tag(288,'R<tspan dy="4" font-size="12">f</tspan><tspan dy="-4"> = 0,30</tspan>',false))
 }
 $('stageTitle').textContent=['DC-Platte','Trennkammer','Messplatte','Vergleich der Spuren','Neue Probe · '+(solvent?'B':'A')][step];
 $('stageStatus').textContent=run?(playing?'Trennung läuft':t===1?'Front erreicht':t?'Angehalten':'Startbereit'):meas?'Messlinie ziehen · cm':alt?'Laufmittel '+(solvent?'B':'A'):'Probe und R';
 $('caption').textContent=prepStep?'Die Kreise zeigen die beiden Auftragsstellen. Beide liegen auf derselben Bleistiftlinie.':run?(t===1?'Nimm die Platte vor Erreichen des oberen Randes heraus. Markiere die Laufmittelfront sofort, bevor das Laufmittel verdunstet.':progress>.22?'Die Probe trennt sich in zwei Zonen. Der rosafarbene Fleck bleibt näher an der Startlinie.':'Der Flüssigkeitsspiegel liegt unter der Startlinie. So löst sich die Probe nicht direkt im Laufmittelbad.'):meas?'Lies die Höhe der Fleckmitte ab. Die Größe der Bildschirmansicht ändert die eingezeichnete Skala nicht.':alt?'Vergleiche die relativen Höhen jeweils innerhalb einer Platte. A und B stehen für unterschiedliche Laufmittel.':'Die gestrichelte Linie verbindet die Fleckmitten auf gleicher Höhe. Vergleiche die beiden Spuren.';
 $('pictureDesc').textContent=prepStep?'Linke Spur '+(applied[0]?'mit Probe':'leer')+', rechte Spur '+(applied[1]?'mit R':'leer'):run?'Laufmittelfront '+(frontY>369?'unter':'über')+' der Startlinie. '+$('caption').textContent:alt?$('solInfo').textContent:'Ab Startlinie in cm. Front 6,0. Probe 1,8 und 4,2. Referenz 4,2.';
 if(prepStep)prep();
 if(run){
  micro(progress);
  $('time').value=Math.round(1000*t);
  attr('time','aria-valuetext',Math.round(100*t)+' Prozent des Laufs');
  $('play').textContent=playing?'Ⅱ Pause':t===1?'▶ Erneut':t?'▶ Weiter':'▶ Starten';
  $('mark').disabled=t<1;
  setFeedback('runHelp',t===1?'Der Kreis war länger gebunden. Der zugehörige Farbstoff ist deshalb weniger weit gewandert. Nimm die Platte heraus und markiere die Front sofort, bevor das Laufmittel verdunstet.':'');
 }
 if(meas)updateRuler()
}
function stop(){
 ++version;clearTimeout(animation);playing=false;busy=false;vis('pipette',false);
}
function play(){
 if(!playing&&matchMedia('(max-width:820px)').matches)root.querySelector('.scene').scrollIntoView();
 const was=playing;stop();if(was){draw();return}
 if(t===1)t=0;
 const id=version,begin=performance.now(),start=t;playing=true;
 function frame(){
  if(id!==version)return;
  t=Math.min(1,start+(performance.now()-begin)/13500);
  if(t===1)playing=false;
  draw();if(playing)animation=setTimeout(frame,reduce.matches?600:34)
 }
 frame()
}
function seek(n){stop();t=n;draw()}
$('time').oninput=e=>seek(+e.target.value/1000);
$('play').onclick=play;$('replay').onclick=()=>seek(0);$('end').onclick=()=>seek(1);
function scrollLab(){
 const node=root.querySelector('.scene');
 if(node.getBoundingClientRect().top<0||matchMedia('(max-width:820px)').matches&&window.scrollY>0)node.scrollIntoView({block:'start'})
}
function go(n,scroll=true){
 stop();step=n;
 root.querySelector('.grid').dataset.at=n;
 if(n>0)applied=[true,true];
 for(let i=0;i<5;i++)$('s'+i).hidden=i!==n;
 all('[data-step]').forEach((b,i)=>{if(i===Math.min(n,3))b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')});
 if(n===4)setSolvent(solvent);
 draw();if(scroll)scrollLab();
}
all('[data-step],[data-go]').forEach(b=>b.onclick=()=>go(+(b.dataset.step??b.dataset.go)));
$('place').onclick=()=>{t=0;go(1)};$('drySkip').onclick=()=>{t=0;go(1)};
$('mark').onclick=$('skip').onclick=()=>go(2);
$('transfer').onclick=()=>go(4);
function updateRuler(){
 reading=Math.min(65,Math.max(0,Math.round(reading)));
 $('slider').value=reading;const val=fmt(reading/10);
 attr('slider','aria-valuetext',val+' Zentimeter');
 $('read').textContent=val+' cm';$('pointerText').textContent=val;
 attr('cursor','transform','translate(0 '+(369-reading*4.5)+')');
 $('minus').disabled=reading===0;$('plus').disabled=reading===65;
 $('target').textContent=names[target];$('take').textContent=names[target]+' übernehmen';
 [...$('targets').children].forEach((b,i)=>{
  b.setAttribute('aria-pressed',String(i===target));
  b.querySelector('b').textContent=measured[i]?fmt(distances[i]/10)+' cm':'—';
 });
 $('math').hidden=!measured.every(Boolean);
 $('guidance').innerHTML=target===0?'<path d="M134 99H364" stroke="#bd5717" stroke-width="3"/>':'<circle cx="'+(target===3?301:197)+'" cy="'+(target===1?288:180)+'" r="20" stroke="#a64721" stroke-width="2.5" fill="none"/>';
 vis('guidance',hint)
}
function adjust(n){reading=n;setFeedback('measureFeedback');updateRuler()}
$('targets').innerHTML=names.map(n=>'<button>'+n+'<b>—</b></button>').join('');
[...$('targets').children].forEach((b,i)=>b.onclick=()=>{target=i;hint=false;adjust(measured[i]?distances[i]:reading)});
$('minus').onclick=()=>adjust(reading-1);$('plus').onclick=()=>adjust(reading+1);
$('slider').oninput=e=>adjust(+e.target.value);
let dragging=null;
function drag(e){
 const svg=$('stage'),p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;
 const y=p.matrixTransform(svg.getScreenCTM().inverse()).y;
 adjust((369-y)/4.5);
}
$('stage').onpointerdown=e=>{
 if(step!==2||e.button!==0)return;
 dragging=e.pointerId;$('stage').setPointerCapture(e.pointerId);drag(e)
};
$('stage').onpointermove=e=>{if(step===2&&dragging===e.pointerId)drag(e)};
$('stage').onlostpointercapture=$('stage').onpointercancel=$('stage').onpointerup=()=>dragging=null;
$('take').onclick=()=>{
 const err=reading-distances[target];
 if(err){
  setFeedback('measureFeedback',(err>0?'Die Linie liegt zu hoch. ':'Die Linie liegt zu tief. ')+(Math.abs(err)===1?'Korrigiere um einen Teilstrich.':target===0?'Suche den Strich am oberen Ende der Laufstrecke.':'Miss bis zur Mitte des Flecks, nicht bis zum Rand.'),true);return;
 }
 measured[target]=true;
 const next=measured.indexOf(false);
 setFeedback('measureFeedback',names[target]+' · '+fmt(reading/10)+' cm stimmt. '+(next<0?'Berechne jetzt beide Rf-Werte.':'Miss als Nächstes die Strecke für „'+names[next]+'“.'));
 if(next>=0)target=next;hint=false;updateRuler();
};
$('measureHint').onclick=()=>{
 hint=!hint;updateRuler();
 setFeedback('measureFeedback',hint?'Das Ziel ist auf der Platte markiert. Jeder kleine Teilstrich entspricht 0,1 cm.':'')
};
$('fill').onclick=()=>{
 measured.fill(true);hint=false;reading=distances[target];updateRuler();
 setFeedback('measureFeedback','Die Modellwerte sind eingetragen. Vergleiche den oberen Fleck mit R und berechne die beiden Quotienten.')
};
$('check').onclick=()=>{
 let n=0;
 [0,1].forEach(i=>{
  const f=$('rf'+i),raw=f.value.trim().replace(',','.');
  const ok=/^(?:0)?[.][0-9]+$/.test(raw)&&+raw===(i ? .7 : .3);
  f.setAttribute('aria-invalid',String(!ok));f.classList.toggle('good',ok);n+=+ok;
 });
 setFeedback('mathFeedback',n===2?'Beide Werte stimmen. Die Probe hat Rf = 0,30 und 0,70. Die Referenz liegt ebenfalls bei 0,70.':(n?'Ein Wert stimmt. ':'')+'Teile die jeweilige Fleckstrecke durch 6,0 cm. Das Ergebnis liegt hier zwischen 0 und 1.',n<2)
};
$('solve').onclick=()=>setFeedback('mathFeedback','Unten gilt 1,8 cm / 6,0 cm = 0,30. Oben und für R gilt 4,2 cm / 6,0 cm = 0,70. Die Längeneinheiten kürzen sich.');
for(let f of [$('rf0'),$('rf1')]){
 f.oninput=()=>{f.removeAttribute('aria-invalid');f.classList.remove('good');setFeedback('mathFeedback')};
 f.onkeydown=e=>{if(e.key==='Enter')$('check').click()}
}
function quiz(id,out,messages){
 [...$(id).children].forEach((b,i)=>b.onclick=()=>{
  if(id==='transferChoices'&&!seenB){setFeedback(out,'Vergleiche zuerst beide Platten. Wähle Laufmittel B.',true);return}
  for(const other of $(id).children){other.setAttribute('aria-pressed',String(b===other));other.classList.toggle('bad',b===other&&i!==1)}
  setFeedback(out,messages[i],i!==1);
 });
}
quiz('choices','verdict',['Zwei sichtbare Zonen belegen bei stabilen Farbstoffen mindestens zwei Komponenten. Mehrere Stoffe können in derselben Zone liegen. Was bedeutet das für R?','R ist möglich. Gleiche Wanderstrecken unter denselben Bedingungen sind ein Hinweis. Prüfe die Zuordnung mit einem anderen Laufmittel.','Vergleiche die Fleckmitten. R ist 4,2 cm gewandert, der untere Fleck nur 1,8 cm.']);
quiz('transferChoices','transferFeedback',['Ein Fleck in A kann mehrere Stoffe enthalten. Zähle die sichtbaren Zonen der Probe in B.','Genau. B trennt mindestens zwei Farbstoffe, sofern jeder stabile Stoff nur eine Zone bildet. R passt in beiden Läufen zu einer Zone. Die Identität bleibt offen.','Zähle nur die linke Spur. R wurde zum Vergleich separat aufgetragen.']);
function setSolvent(k){
 solvent=k;seenB=seenB||k===1;
 attr('solA','aria-pressed',String(!k));attr('solB','aria-pressed',String(!!k));
 $('solInfo').textContent=k?'B · Bei 60 mm Frontstrecke liegen die Flecken der Probe bei 18 und 30 mm. R liegt bei 30 mm.':'A · Probe und R erreichen jeweils die Hälfte der Frontstrecke. Beide zeigen einen sichtbaren Fleck mit Rf = 0,50.';
 if(!$('transferChoices').querySelector('[aria-pressed=true]'))setFeedback('transferFeedback');
 draw()
}
$('solA').onclick=()=>{setSolvent(0);scrollLab()};$('solB').onclick=()=>{setSolvent(1);scrollLab()};
function reset(){
 applied=[false,false];measured.fill(false);t=0;reading=target=solvent=0;hint=seenB=false;
 all('.answers button').forEach(b=>{b.removeAttribute('aria-pressed');b.classList.remove('bad')});
 all('.feedback').forEach(e=>setFeedback(e.id));all('.calc input').forEach(f=>{f.value='';f.oninput()});
 go(0);host.scrollIntoView()
}
$('reset').onclick=$('again').onclick=reset;

// Keine laufende Animation im Hintergrund. Die Platte bleibt für die Rückkehr erhalten.
function suspend(){
 if(!busy&&!playing)return;
 stop();draw();
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)suspend()});
window.addEventListener('pagehide',suspend);
const pane=host.closest('[data-pane]');
new MutationObserver(()=>{if(pane.hidden)suspend()}).observe(pane,{attributes:true,attributeFilter:['hidden']});
go(0,false);
})();
