// G04 · Einbettung des Kreislaufmodells. Reiner Ansichtsstatus je Kapitelaufruf.
(() => {
  const view = `<style>
:host{display:block;min-width:0;container-type:inline-size}
*{box-sizing:border-box}
.hb{--bg:var(--kurs-karte);--ink:var(--kurs-text);--sub:var(--kurs-sekund);--line:var(--kurs-linie);--accent:var(--kurs-akzent);--soft:var(--kurs-hell);--btn:var(--kurs-akzent);--warn:var(--example-accent);color:var(--ink);font:16px/1.48 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-variant-numeric:tabular-nums}
.transport,.actions,.legend,.stats,.titlebar,.intro{display:flex;align-items:center;gap:12px}
.transport,.actions,.titlebar,.intro{justify-content:space-between}
.intro{margin:12px 0;flex-wrap:wrap;gap:6px 15px}
button,input{font:inherit;color:inherit;accent-color:var(--btn)}button{cursor:pointer;border:none;background:none;border-radius:9px;min-height:42px;font-size:15px;font-weight:650;padding:9px 14px;display:inline-flex;align-items:center;justify-content:center;gap:7px;line-height:1.28}
button:hover:not(:disabled){background:var(--soft);color:var(--accent)}
button:focus-visible,summary:focus-visible,input:focus-visible{outline:3px solid #d88a26;outline-offset:3px}
button:disabled{opacity:.42;cursor:default}
button svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
#zoom{border:1px solid #ffffff47;font-size:14px;padding:7px 11px;color:white;min-height:37px}
#zoom:hover,#play:hover{background:#fff2;color:white}

.over{font-size:12px;font-weight:750;letter-spacing:1.7px;color:var(--accent);text-transform:uppercase}
h1,h2,h3,h4{font-family:Georgia,"Times New Roman",serif;font-weight:500;line-height:1.11;margin:0;letter-spacing:-.035em;text-wrap:balance}
h4{font-size:clamp(26px,2.1vw,32px)}h3{font-size:24px}
.formula{font-size:19px;font-weight:650;letter-spacing:.015em;padding:8px 0;color:var(--accent);white-space:nowrap}.formula span{font-size:.77em;font-weight:400}
.grid{display:grid;grid-template-columns:minmax(0,2.08fr) minmax(330px,1fr);gap:18px;align-items:stretch}
.scene{border-radius:19px;background:#102e36;color:#e5f7f6;overflow:hidden;min-width:0;display:flex;flex-direction:column;justify-content:space-between;position:relative}
.scene .titlebar{padding:14px 20px 2px;color:#c3dfdd;font-size:14px;font-weight:550;flex-wrap:wrap;gap:6px}
#pass{color:#fff;font-size:16px}.atom{width:11px;height:11px;border-radius:50%;display:inline-block;background:#ffd36b;box-shadow:0 0 0 4px #f7bd4629;margin-right:5px}
#zoom{display:none}.drawing{position:relative;background:radial-gradient(ellipse at 50% 50%,#1e4652,transparent 71%)}#plant{display:block;width:100%;height:auto}
#plant text{font-family:inherit;font-weight:600;fill:#edf9f7;font-size:17px;text-anchor:middle}
#plant .hot{fill:#ffd580}#plant .gas{fill:#ade4ff}#plant .product{fill:#7df2ce}
#plant .tag{font-size:15px;fill:#17333d;font-weight:800}
#plant .unit.active rect{fill:#ffd580;stroke:#ffd580}#plant .unit.active text{fill:#16353a}#plant .unit text{font-size:18px}
#plant .unit rect{stroke:#6f9297;fill:#153740}
#plant .pipe{stroke-linejoin:round;stroke-linecap:round;fill:none}
#plant .stream{stroke-dasharray:3 14;stroke-width:4;stroke-linecap:round;fill:none;opacity:0}
#plant .stream.on{opacity:1;animation:flow 1.65s linear infinite}
#plant.paused .stream.on{animation-play-state:paused}#rate strong{display:block;color:var(--accent)}@keyframes flow{to{stroke-dashoffset:-51}}
.transport{padding:12px 18px;border-top:1px solid #c8faf022;background:#0d282f;gap:12px;color:#c8e3e3;font-size:14px}
#play{padding:7px 10px 7px 5px;color:white;min-width:96px;justify-content:flex-start}
#play svg{color:#ffda8b}
input[type=range]{min-width:0;flex:1;cursor:pointer;margin:0;width:100%;height:28px;accent-color:#ffd580}#timeline{white-space:nowrap}
#again{padding:7px;color:white}#again:hover{background:#fff2}
.paper{border:1px solid var(--line);border-radius:18px;background:var(--bg)}
.hb-info{padding:clamp(19px,2vw,28px);display:flex;flex-direction:column;gap:14px}
.hb-info p{margin:0}.hb-info h4{margin-bottom:13px}#copy{font-size:16px}
#copy p+p{margin-top:8px}.calc{border-radius:10px;padding:13px 15px;background:var(--soft);font-size:15px;margin-top:16px}.calc strong{display:block;color:var(--accent);font-size:17px}
.actions{margin-top:auto;gap:6px}.actions button{min-height:45px}
.primary{background:var(--btn);color:white}.primary:hover:not(:disabled){background:#08524b;color:white}
#back{padding-left:4px;padding-right:6px;color:var(--sub)}
.choices{display:flex;gap:6px;margin:12px 0}.choices button{flex:1;border:1px solid var(--line);padding:10px 4px;font-size:15px}
.choices [aria-pressed=true]{color:var(--accent);background:var(--soft);border-color:var(--accent)}
#feedback{font-size:15px;color:var(--accent);font-weight:550}
#feedback.wrong{color:var(--warn)}
.stats{margin:18px 0;gap:30px;justify-content:space-between;padding:20px 25px}
.barblock{flex:1;min-width:0}.bar{height:16px;background:#86b6d2;border-radius:6px;overflow:hidden;display:flex;margin:12px 0}
.bar i{display:block;background:#08796c;transition:width .5s ease;width:0}.bar i+i{background:repeating-linear-gradient(130deg,#42b4a1,#42b4a1 5px,#9fe0cd 5px,#9fe0cd 9px)}
.legend{font-size:14px;color:var(--sub);flex-wrap:wrap;gap:6px 21px}.legend>span:before{content:"";display:inline-block;width:11px;height:11px;background:#08796c;border-radius:3px;margin-right:7px}.legend>span:nth-child(2):before{background:repeating-linear-gradient(130deg,#42b4a1,#42b4a1 3px,#9fe0cd 3px,#9fe0cd 6px)}.legend>span:nth-child(3):before{background:#86b6d2}
.legend b{color:var(--ink)}.out{border-left:1px solid var(--line);padding-left:27px;min-width:190px}.out b{display:block;line-height:1.25;font-size:29px;letter-spacing:-.04em;color:var(--accent)}.out span,.muted{color:var(--sub);font-size:14px}
details{margin:12px 0;padding:0 24px}summary{cursor:pointer;font-weight:650;padding:17px 0}details p{max-width:90ch;margin:0 0 14px}details[open]{padding-bottom:8px}
@container (max-width:1050px){.grid{gap:12px;grid-template-columns:minmax(0,1.9fr) minmax(305px,1fr)}.hb-info{padding:17px}.scene .titlebar{padding:14px 14px 0}.formula{font-size:17px}.stats{gap:18px}.actions button{font-size:14px}}
@container (max-width:890px){.grid{grid-template-columns:1fr}#zoom{display:inline-flex}.scene .titlebar{padding:12px 16px 3px}.hb-info{gap:10px}.stats{padding:18px}.hb-info h4{margin-bottom:8px}.actions{margin-top:7px}}
@container (max-width:600px){.formula{padding:1px 0;font-size:16px}.over{font-size:11px;letter-spacing:1.15px}.scene .titlebar{font-size:12px;padding:9px 12px 2px}#pass{font-size:14px}#zoom{font-size:12px;padding:6px;min-height:33px}.transport{padding:3px 10px;font-size:13px;gap:6px}#play{font-size:14px;min-width:83px;padding:4px}.stats{display:block;margin:12px 0}.out{margin:14px 0 0;border-left:0;border-top:1px solid var(--line);padding:12px 0 0;display:flex;align-items:center;justify-content:space-between;gap:5px}.out b{font-size:22px}.legend{gap:6px 14px;font-size:13px}.legend>span{display:block}.stats h3{font-size:22px}details{padding:0 16px}#copy{font-size:15px}.calc{margin-top:12px;padding:11px}.hb-info{padding:16px}.scene,.paper{border-radius:14px}.atom{width:9px;height:9px}.titlebar .trace{letter-spacing:-.25px}.unit text{font-size:21px!important}}
@container (max-width:365px){#pass{font-size:12px}.titlebar .trace{font-size:11px}.actions button{font-size:13px;padding:8px}#zoom{font-size:11px}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}

#extra{margin:0 16px 14px;padding:12px 16px 16px;background:#224852;border:1px solid #50747c;color:#f5fbfb;border-radius:12px;font-size:15px}
#extra .titlebar{padding:0 0 6px;font-size:16px;color:#ffdc91}
#close{min-height:32px;padding:5px 9px;color:white}
.unit{cursor:pointer;outline:none}.unit:hover rect,.unit:focus-visible rect{stroke:white!important;stroke-width:3}
#plant .unit rect.hotspot{fill:transparent!important;stroke:none!important}
#plant .unit.active .hotspot{fill:transparent;stroke:none}
#plant .unit:hover .hotspot,#plant .unit:focus-visible .hotspot{stroke:none!important}
#plant .unit text{font-weight:650}
#rate{font-size:15px}
@container (min-width:891px){.drawing{margin:auto 0}.scene{justify-content:flex-start}.scene .titlebar{min-height:44px}}
@container (max-width:600px){#extra{margin:4px 10px 10px;font-size:14px}#plant .unit text{font-size:21px}}

.hb .formula{white-space:normal;padding:0}
.hb .primary{color:var(--bg)}
.hb .primary:hover{color:white}
.hb .scene{scroll-margin-block-start:12px}
.hb .scene button{color:#fff}
.hb .over{letter-spacing:1px}
.hb .actions{flex-wrap:wrap}
.hb .unit:focus-visible rect:not(.hotspot){stroke:#fff!important;stroke-width:4}
.hb #tracer{pointer-events:none}
@container(max-width:480px){
 .hb .stats{padding:14px}.hb .out{flex-wrap:wrap}
 .hb .grid{gap:10px}.hb .paper{padding-inline:12px}
 .hb .scene .titlebar{flex-wrap:wrap}.hb .trace{font-size:11px}
 .hb .titlebar{gap:5px}.hb #play{min-width:74px}
 .hb #zoom{min-height:36px}.hb .choices button{font-size:14px}
}
@container(max-width:305px){
 .hb .titlebar .trace{order:3;flex-basis:100%}
 .hb .transport{gap:3px}.hb .actions{justify-content:flex-end}
 .hb .actions #back{margin-right:auto}.hb .formula{font-size:15px}
}
@media print{:host{display:none}}
</style><div class="hb"><div class="intro"><h3>Warum lohnt sich der zweite Umlauf?</h3>
<div class="formula">N₂<span>(g)</span> + 3 H₂<span>(g)</span> ⇌ 2 NH₃<span>(g)</span></div></div>
<div class="grid">
<section class="scene" aria-label="Animiertes Fließbild">
<div class="titlebar"><span id="pass">1. Umlauf</span><span class="trace"><i class="atom"></i> Markiertes N-Atom</span><button id="zoom" aria-pressed="false">Detail</button></div>
<div class="drawing"><svg id="plant" viewBox="0 0 840 440" xmlns="http://www.w3.org/2000/svg" role="group" aria-labelledby="dt dd">
<title id="dt">Ammoniaksynthese mit Rückführung des Restgases</title><desc id="dd">Frischgas gelangt durch den Verdichter in den Reaktor. Hinter dem Kühler trennt der Abscheider flüssiges Ammoniak ab. Stickstoff und Wasserstoff strömen über die obere Leitung zurück.</desc>
<defs><pattern id="grid" width="26" height="26" patternUnits="userSpaceOnUse">
<path d="M26 0H0V26" fill="none" stroke="#abd3e0" opacity=".09"/></pattern>
<radialGradient id="glass"><stop stop-color="#f8ffff"/><stop offset="1" stop-color="#b3d2d3"/></radialGradient>
<radialGradient id="fire"><stop stop-color="#ffad45"/><stop offset="1" stop-color="#a34925"/></radialGradient>
<radialGradient id="shine"><stop stop-color="#ffe89a"/><stop offset="1" stop-color="#ffcf54" stop-opacity="0"/></radialGradient><linearGradient id="metal" ><stop offset="0.0" stop-color="#5b7b85"/><stop offset="0.16666666666666666" stop-color="#b7d1d2"/><stop offset="0.3333333333333333" stop-color="#f2faf3"/><stop offset="0.5" stop-color="#d8e7e4"/><stop offset="0.6666666666666666" stop-color="#b4cacc"/><stop offset="0.8333333333333334" stop-color="#7999a2"/><stop offset="1.0" stop-color="#456674"/></linearGradient><linearGradient id="base" x1="0" x2="0" y1="0" y2="1"><stop offset="0.0" stop-color="#314f5d"/><stop offset="0.25" stop-color="#85a1ac"/><stop offset="0.5" stop-color="#b7cacc"/><stop offset="0.75" stop-color="#5a7784"/><stop offset="1.0" stop-color="#213e4d"/></linearGradient><linearGradient id="edge" ><stop offset="0.0" stop-color="#395660"/><stop offset="0.25" stop-color="#789299"/><stop offset="0.5" stop-color="#b4cacc"/><stop offset="0.75" stop-color="#698890"/><stop offset="1.0" stop-color="#243e4d"/></linearGradient><linearGradient id="cool" ><stop offset="0.0" stop-color="#0c475e"/><stop offset="0.25" stop-color="#1b809b"/><stop offset="0.5" stop-color="#64c8dc"/><stop offset="0.75" stop-color="#30899e"/><stop offset="1.0" stop-color="#164d67"/></linearGradient><linearGradient id="pool" ><stop offset="0.0" stop-color="#038d8a"/><stop offset="0.25" stop-color="#27c6ac"/><stop offset="0.5" stop-color="#8ef2d4"/><stop offset="0.75" stop-color="#2cd5b0"/><stop offset="1.0" stop-color="#057467"/></linearGradient><linearGradient id="copper" ><stop offset="0.0" stop-color="#884529"/><stop offset="0.25" stop-color="#e09754"/><stop offset="0.5" stop-color="#ffe6ac"/><stop offset="0.75" stop-color="#e59352"/><stop offset="1.0" stop-color="#9b452e"/></linearGradient><pattern id="pellets" width="15" height="13" patternUnits="userSpaceOnUse">
<rect width="15" height="13" fill="#723827"/>
<circle cx="4" cy="3" r="3" fill="url(#copper)"/>
<circle cx="11" cy="9" r="3.3" fill="url(#copper)"/></pattern>
<g id="dial">
<circle r="20" fill="url(#metal)" stroke="#123541" stroke-width="2"/>
<circle r="16" stroke="#64797b" stroke-width="2" fill="url(#glass)"/>
<path d="M-11 0A11 11 0 0 1 11 0" fill="none" stroke="#33535a" stroke-width="3" stroke-dasharray="1 3"/>
<path d="M5 -10A11 11 0 0 1 11 0" fill="none" stroke="#be582b" stroke-width="3"/>
<path d="M-3 4L6 -8" stroke="#ae4b26" stroke-width="2"/>
<circle r="2.8" fill="#2c4b50"/></g>
<g id="joint">
<rect x="-6" y="-13" width="12" height="26" rx="2" fill="url(#base)" stroke="#173540"/>
<path d="M0 -12V12" stroke="#365561" stroke-width="2"/></g>
<g id="valve" stroke="#132d37" stroke-width="1.5">
<path d="M-14 -10L14 10V-10L-14 10Z" fill="url(#metal)"/>
<path d="M0 -3V-19" stroke="#8caeae" stroke-width="5"/>
<rect x="-12" y="-23" width="24" height="6" rx="3" fill="#ee9c54"/></g>
</defs>
<rect x="0" y="0" width="840" height="440" fill="url(#grid)"/><ellipse cx="157" cy="341" rx="84.96" ry="8" fill="#0b232c" opacity=".7"/>
<rect x="85.0" y="326" width="144" height="14" rx="3" fill="url(#base)" stroke="#112f3d" stroke-width="1.5"/>
<rect x="91.0" y="339" width="132" height="5" rx="1" fill="#486976" stroke="#112f3d" stroke-width="1.5"/>
<circle cx="93.0" cy="333" r="2" fill="#d7e8e4" stroke="none" stroke-width="1"/>
<circle cx="221.0" cy="333" r="2" fill="#d7e8e4" stroke="none" stroke-width="1"/><ellipse cx="340" cy="341" rx="87.32" ry="8" fill="#0b232c" opacity=".7"/>
<rect x="266.0" y="326" width="148" height="14" rx="3" fill="url(#base)" stroke="#112f3d" stroke-width="1.5"/>
<rect x="272.0" y="339" width="136" height="5" rx="1" fill="#486976" stroke="#112f3d" stroke-width="1.5"/>
<circle cx="274.0" cy="333" r="2" fill="#d7e8e4" stroke="none" stroke-width="1"/>
<circle cx="406.0" cy="333" r="2" fill="#d7e8e4" stroke="none" stroke-width="1"/><ellipse cx="518" cy="341" rx="75.52" ry="8" fill="#0b232c" opacity=".7"/>
<rect x="454.0" y="326" width="128" height="14" rx="3" fill="url(#base)" stroke="#112f3d" stroke-width="1.5"/>
<rect x="460.0" y="339" width="116" height="5" rx="1" fill="#486976" stroke="#112f3d" stroke-width="1.5"/>
<circle cx="462.0" cy="333" r="2" fill="#d7e8e4" stroke="none" stroke-width="1"/>
<circle cx="574.0" cy="333" r="2" fill="#d7e8e4" stroke="none" stroke-width="1"/><ellipse cx="689" cy="341" rx="71.97999999999999" ry="8" fill="#0b232c" opacity=".7"/>
<rect x="628.0" y="326" width="122" height="14" rx="3" fill="url(#base)" stroke="#112f3d" stroke-width="1.5"/>
<rect x="634.0" y="339" width="110" height="5" rx="1" fill="#486976" stroke="#112f3d" stroke-width="1.5"/>
<circle cx="636.0" cy="333" r="2" fill="#d7e8e4" stroke="none" stroke-width="1"/>
<circle cx="742.0" cy="333" r="2" fill="#d7e8e4" stroke="none" stroke-width="1"/>
<path class="pipe" d="M19 226H58" stroke="#0a202b" stroke-width="21"/>
<path class="pipe" d="M19 226H58" stroke="#52747d" stroke-width="17"/>
<path class="pipe" d="M19 226H58" stroke="#9bb3b9" stroke-width="13"/>
<path class="pipe" d="M19 226H58" stroke="#305566" stroke-width="10"/>
<path class="pipe" d="M19 226H58" stroke="#163d4b" stroke-width="7"/>
<path id="inlet" class="stream" d="M19 226H58" stroke="#97dcff"/>
<path class="pipe" d="M58 226H118" stroke="#0a202b" stroke-width="21"/>
<path class="pipe" d="M58 226H118" stroke="#52747d" stroke-width="17"/>
<path class="pipe" d="M58 226H118" stroke="#9bb3b9" stroke-width="13"/>
<path class="pipe" d="M58 226H118" stroke="#305566" stroke-width="10"/>
<path class="pipe" d="M58 226H118" stroke="#163d4b" stroke-width="7"/>
<path id="feed" class="stream" d="M58 226H118" stroke="#97dcff"/>
<path class="pipe" d="M178 192V150Q178 132 196 132H250Q268 132 268 150V169Q268 186 285 186H315" stroke="#0a202b" stroke-width="21"/>
<path class="pipe" d="M178 192V150Q178 132 196 132H250Q268 132 268 150V169Q268 186 285 186H315" stroke="#52747d" stroke-width="17"/>
<path class="pipe" d="M178 192V150Q178 132 196 132H250Q268 132 268 150V169Q268 186 285 186H315" stroke="#9bb3b9" stroke-width="13"/>
<path class="pipe" d="M178 192V150Q178 132 196 132H250Q268 132 268 150V169Q268 186 285 186H315" stroke="#305566" stroke-width="10"/>
<path class="pipe" d="M178 192V150Q178 132 196 132H250Q268 132 268 150V169Q268 186 285 186H315" stroke="#163d4b" stroke-width="7"/>
<path id="compressed" class="stream" d="M178 192V150Q178 132 196 132H250Q268 132 268 150V169Q268 186 285 186H315" stroke="#97dcff"/>
<path class="pipe" d="M370 275H418Q435 275 435 258V182Q435 165 452 165H495" stroke="#0a202b" stroke-width="21"/>
<path class="pipe" d="M370 275H418Q435 275 435 258V182Q435 165 452 165H495" stroke="#52747d" stroke-width="17"/>
<path class="pipe" d="M370 275H418Q435 275 435 258V182Q435 165 452 165H495" stroke="#9bb3b9" stroke-width="13"/>
<path class="pipe" d="M370 275H418Q435 275 435 258V182Q435 165 452 165H495" stroke="#305566" stroke-width="10"/>
<path class="pipe" d="M370 275H418Q435 275 435 258V182Q435 165 452 165H495" stroke="#163d4b" stroke-width="7"/>
<path id="hotgas" class="stream" d="M370 275H418Q435 275 435 258V182Q435 165 452 165H495" stroke="#ffd688"/>
<path class="pipe" d="M543 277H591Q605 277 605 263V230Q605 216 619 216H662" stroke="#0a202b" stroke-width="21"/>
<path class="pipe" d="M543 277H591Q605 277 605 263V230Q605 216 619 216H662" stroke="#52747d" stroke-width="17"/>
<path class="pipe" d="M543 277H591Q605 277 605 263V230Q605 216 619 216H662" stroke="#9bb3b9" stroke-width="13"/>
<path class="pipe" d="M543 277H591Q605 277 605 263V230Q605 216 619 216H662" stroke="#305566" stroke-width="10"/>
<path class="pipe" d="M543 277H591Q605 277 605 263V230Q605 216 619 216H662" stroke="#163d4b" stroke-width="7"/>
<path id="coldgas" class="stream" d="M543 277H591Q605 277 605 263V230Q605 216 619 216H662" stroke="#60f5cc"/>
<path class="pipe" d="M689 149V83Q689 58 664 58H83Q58 58 58 83V226" stroke="#0a202b" stroke-width="21"/>
<path class="pipe" d="M689 149V83Q689 58 664 58H83Q58 58 58 83V226" stroke="#52747d" stroke-width="17"/>
<path class="pipe" d="M689 149V83Q689 58 664 58H83Q58 58 58 83V226" stroke="#9bb3b9" stroke-width="13"/>
<path class="pipe" d="M689 149V83Q689 58 664 58H83Q58 58 58 83V226" stroke="#305566" stroke-width="10"/>
<path class="pipe" d="M689 149V83Q689 58 664 58H83Q58 58 58 83V226" stroke="#163d4b" stroke-width="7"/>
<path id="return" class="stream" d="M689 149V83Q689 58 664 58H83Q58 58 58 83V226" stroke="#97dcff"/>
<path class="pipe" d="M689 290V303Q689 316 702 316H816" stroke="#0a202b" stroke-width="21"/>
<path class="pipe" d="M689 290V303Q689 316 702 316H816" stroke="#52747d" stroke-width="17"/>
<path class="pipe" d="M689 290V303Q689 316 702 316H816" stroke="#9bb3b9" stroke-width="13"/>
<path class="pipe" d="M689 290V303Q689 316 702 316H816" stroke="#305566" stroke-width="10"/>
<path class="pipe" d="M689 290V303Q689 316 702 316H816" stroke="#163d4b" stroke-width="7"/>
<path id="liq" class="stream" d="M689 290V303Q689 316 702 316H816" stroke="#60f5cc"/><use href="#joint" transform="translate(58 114) rotate(90)"/><use href="#joint" transform="translate(58 197) rotate(90)"/><use href="#joint" transform="translate(208 132) rotate(0)"/><use href="#joint" transform="translate(268 155) rotate(90)"/><use href="#joint" transform="translate(435 247) rotate(90)"/><use href="#joint" transform="translate(462 165) rotate(0)"/><use href="#joint" transform="translate(605 244) rotate(90)"/><use href="#joint" transform="translate(689 94) rotate(90)"/><use href="#joint" transform="translate(302 58) rotate(0)"/><use href="#joint" transform="translate(559 58) rotate(0)"/><use href="#joint" transform="translate(738 316) rotate(0)"/><use href="#joint" transform="translate(80 226) rotate(0)"/><use href="#valve" transform="translate(159 58) rotate(0)"/><use href="#valve" transform="translate(765 316) rotate(0)"/>
<path transform="translate(33 226) rotate(0)" d="M-5 -6L3 0L-5 6" stroke="#bfeafd" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<path transform="translate(58 154) rotate(90)" d="M-5 -6L3 0L-5 6" stroke="#bfeafd" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<path transform="translate(236 132) rotate(0)" d="M-5 -6L3 0L-5 6" stroke="#bfeafd" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<path transform="translate(629 58) rotate(180)" d="M-5 -6L3 0L-5 6" stroke="#bfeafd" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<path transform="translate(460 58) rotate(180)" d="M-5 -6L3 0L-5 6" stroke="#bfeafd" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<path transform="translate(232 58) rotate(180)" d="M-5 -6L3 0L-5 6" stroke="#bfeafd" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<path transform="translate(105 58) rotate(180)" d="M-5 -6L3 0L-5 6" stroke="#bfeafd" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<path transform="translate(689 118) rotate(-90)" d="M-5 -6L3 0L-5 6" stroke="#bfeafd" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<path transform="translate(435 212) rotate(-90)" d="M-5 -6L3 0L-5 6" stroke="#ffd688" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<path transform="translate(581 277) rotate(0)" d="M-5 -6L3 0L-5 6" stroke="#60f5cc" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<path transform="translate(805 316) rotate(0)" d="M-5 -6L3 0L-5 6" stroke="#60f5cc" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<text x="387" y="34" class="gas" id="topgas">Rückgas  ·  N₂ + H₂</text>
<text x="53" y="260" class="gas" id="fresh">Frischgas</text>
<text x="53" y="282" class="gas" id="fresh2">N₂ + H₂</text>
<text x="782" y="266" class="product" >NH₃</text>
<text x="782" y="287" class="product" >flüssig</text>
<rect x="98" y="276" width="116" height="48" rx="5" fill="url(#edge)" stroke="#112f3d" stroke-width="1.5"/>
<rect x="110" y="289" width="5" height="28" rx="1" fill="url(#base)" stroke="#385863" stroke-width="1"/>
<rect x="120" y="289" width="5" height="28" rx="1" fill="url(#base)" stroke="#385863" stroke-width="1"/>
<rect x="130" y="289" width="5" height="28" rx="1" fill="url(#base)" stroke="#385863" stroke-width="1"/>
<rect x="140" y="289" width="5" height="28" rx="1" fill="url(#base)" stroke="#385863" stroke-width="1"/>
<rect x="150" y="289" width="5" height="28" rx="1" fill="url(#base)" stroke="#385863" stroke-width="1"/>
<rect x="160" y="289" width="5" height="28" rx="1" fill="url(#base)" stroke="#385863" stroke-width="1"/>
<rect x="170" y="289" width="5" height="28" rx="1" fill="url(#base)" stroke="#385863" stroke-width="1"/>
<rect x="180" y="289" width="5" height="28" rx="1" fill="url(#base)" stroke="#385863" stroke-width="1"/>
<rect x="190" y="289" width="5" height="28" rx="1" fill="url(#base)" stroke="#385863" stroke-width="1"/>
<rect x="200" y="289" width="5" height="28" rx="1" fill="url(#base)" stroke="#385863" stroke-width="1"/>
<rect x="93" y="271" width="126" height="13" rx="3" fill="url(#metal)" stroke="#112f3d" stroke-width="1.5"/>
<rect x="118" y="127" width="11" height="53" rx="3" fill="url(#metal)" stroke="#112f3d" stroke-width="1.5"/><use href="#dial" transform="translate(123 129) rotate(0)"/>
<circle cx="157" cy="226" r="63" fill="url(#edge)" stroke="#112e3a" stroke-width="3"/>
<circle cx="157" cy="226" r="57" fill="url(#metal)" stroke="#b9cecc" stroke-width="1"/>
<circle cx="157" cy="226" r="45" fill="#163945" stroke="#253f4c" stroke-width="3"/>
<circle cx="208.0" cy="226.0" r="2.6" fill="url(#base)" stroke="#33515c" stroke-width="1"/>
<circle cx="204.11785615807563" cy="245.51685505061957" r="2.6" fill="url(#base)" stroke="#33515c" stroke-width="1"/>
<circle cx="193.06244584051393" cy="262.06244584051393" r="2.6" fill="url(#base)" stroke="#33515c" stroke-width="1"/>
<circle cx="176.5168550506196" cy="273.1178561580756" r="2.6" fill="url(#base)" stroke="#33515c" stroke-width="1"/>
<circle cx="157.0" cy="277.0" r="2.6" fill="url(#base)" stroke="#33515c" stroke-width="1"/>
<circle cx="137.48314494938043" cy="273.1178561580756" r="2.6" fill="url(#base)" stroke="#33515c" stroke-width="1"/>
<circle cx="120.93755415948607" cy="262.06244584051393" r="2.6" fill="url(#base)" stroke="#33515c" stroke-width="1"/>
<circle cx="109.88214384192437" cy="245.5168550506196" r="2.6" fill="url(#base)" stroke="#33515c" stroke-width="1"/>
<circle cx="106.0" cy="226.0" r="2.6" fill="url(#base)" stroke="#33515c" stroke-width="1"/>
<circle cx="109.88214384192437" cy="206.48314494938043" r="2.6" fill="url(#base)" stroke="#33515c" stroke-width="1"/>
<circle cx="120.93755415948607" cy="189.93755415948607" r="2.6" fill="url(#base)" stroke="#33515c" stroke-width="1"/>
<circle cx="137.4831449493804" cy="178.8821438419244" r="2.6" fill="url(#base)" stroke="#33515c" stroke-width="1"/>
<circle cx="157.0" cy="175.0" r="2.6" fill="url(#base)" stroke="#33515c" stroke-width="1"/>
<circle cx="176.5168550506196" cy="178.88214384192437" r="2.6" fill="url(#base)" stroke="#33515c" stroke-width="1"/>
<circle cx="193.06244584051393" cy="189.93755415948607" r="2.6" fill="url(#base)" stroke="#33515c" stroke-width="1"/>
<circle cx="204.1178561580756" cy="206.4831449493804" r="2.6" fill="url(#base)" stroke="#33515c" stroke-width="1"/>
<g transform="translate(157 226)">
<g id="wheel">
<path transform="rotate(0)" d="M0 -9Q-19 -18 -14 -39Q-2 -37 4 -39Q-10 -25 6 -10Z" fill="url(#metal)" stroke="#1b4353" stroke-width="1"/>
<path transform="rotate(30)" d="M0 -9Q-19 -18 -14 -39Q-2 -37 4 -39Q-10 -25 6 -10Z" fill="url(#metal)" stroke="#1b4353" stroke-width="1"/>
<path transform="rotate(60)" d="M0 -9Q-19 -18 -14 -39Q-2 -37 4 -39Q-10 -25 6 -10Z" fill="url(#metal)" stroke="#1b4353" stroke-width="1"/>
<path transform="rotate(90)" d="M0 -9Q-19 -18 -14 -39Q-2 -37 4 -39Q-10 -25 6 -10Z" fill="url(#metal)" stroke="#1b4353" stroke-width="1"/>
<path transform="rotate(120)" d="M0 -9Q-19 -18 -14 -39Q-2 -37 4 -39Q-10 -25 6 -10Z" fill="url(#metal)" stroke="#1b4353" stroke-width="1"/>
<path transform="rotate(150)" d="M0 -9Q-19 -18 -14 -39Q-2 -37 4 -39Q-10 -25 6 -10Z" fill="url(#metal)" stroke="#1b4353" stroke-width="1"/>
<path transform="rotate(180)" d="M0 -9Q-19 -18 -14 -39Q-2 -37 4 -39Q-10 -25 6 -10Z" fill="url(#metal)" stroke="#1b4353" stroke-width="1"/>
<path transform="rotate(210)" d="M0 -9Q-19 -18 -14 -39Q-2 -37 4 -39Q-10 -25 6 -10Z" fill="url(#metal)" stroke="#1b4353" stroke-width="1"/>
<path transform="rotate(240)" d="M0 -9Q-19 -18 -14 -39Q-2 -37 4 -39Q-10 -25 6 -10Z" fill="url(#metal)" stroke="#1b4353" stroke-width="1"/>
<path transform="rotate(270)" d="M0 -9Q-19 -18 -14 -39Q-2 -37 4 -39Q-10 -25 6 -10Z" fill="url(#metal)" stroke="#1b4353" stroke-width="1"/>
<path transform="rotate(300)" d="M0 -9Q-19 -18 -14 -39Q-2 -37 4 -39Q-10 -25 6 -10Z" fill="url(#metal)" stroke="#1b4353" stroke-width="1"/>
<path transform="rotate(330)" d="M0 -9Q-19 -18 -14 -39Q-2 -37 4 -39Q-10 -25 6 -10Z" fill="url(#metal)" stroke="#1b4353" stroke-width="1"/>
<circle cx="0" cy="0" r="14" fill="url(#metal)" stroke="#0b2836" stroke-width="2"/>
<circle cx="0" cy="0" r="7" fill="url(#edge)" stroke="none" stroke-width="1"/></g></g>
<rect x="295" y="277" width="16" height="49" rx="3" fill="url(#edge)" stroke="#112f3d" stroke-width="1.5"/>
<rect x="368" y="277" width="16" height="49" rx="3" fill="url(#edge)" stroke="#112f3d" stroke-width="1.5"/>
<rect x="327" y="85" width="26" height="34" rx="3" fill="url(#metal)" stroke="#112f3d" stroke-width="1.5"/>
<rect x="321" y="86" width="38" height="12" rx="2" fill="url(#metal)" stroke="#112f3d" stroke-width="1.5"/>
<rect x="325.0" y="84" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="328.7142857142857" y="84" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="332.42857142857144" y="84" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="336.14285714285717" y="84" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="339.85714285714283" y="84" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="343.57142857142856" y="84" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="347.2857142857143" y="84" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="351.0" y="84" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="284" y="104" width="112" height="211" rx="46" fill="url(#metal)" stroke="#112f3d" stroke-width="1.5"/>
<rect x="297" y="126" width="86" height="160" rx="15" fill="url(#edge)" stroke="#112f3d" stroke-width="1.5"/>
<rect x="304" y="135" width="72" height="144" rx="9" fill="url(#fire)" stroke="#112f3d" stroke-width="1.5"/>
<rect x="305" y="157" width="70" height="43" rx="2" fill="url(#pellets)" stroke="#793e28" stroke-width="1.5"/>
<rect x="302" y="154" width="76" height="4" rx="1" fill="url(#base)" stroke="#112f3d" stroke-width="1.5"/>
<rect x="302" y="200" width="76" height="4" rx="1" fill="url(#base)" stroke="#112f3d" stroke-width="1.5"/>
<rect x="305" y="213" width="70" height="43" rx="2" fill="url(#pellets)" stroke="#793e28" stroke-width="1.5"/>
<rect x="302" y="210" width="76" height="4" rx="1" fill="url(#base)" stroke="#112f3d" stroke-width="1.5"/>
<rect x="302" y="256" width="76" height="4" rx="1" fill="url(#base)" stroke="#112f3d" stroke-width="1.5"/>
<rect x="276" y="120" width="128" height="12" rx="2" fill="url(#metal)" stroke="#112f3d" stroke-width="1.5"/>
<rect x="280.0" y="118" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="296.57142857142856" y="118" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="313.14285714285717" y="118" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="329.7142857142857" y="118" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="346.2857142857143" y="118" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="362.8571428571429" y="118" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="379.42857142857144" y="118" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="396.0" y="118" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="276" y="283" width="128" height="12" rx="2" fill="url(#metal)" stroke="#112f3d" stroke-width="1.5"/>
<rect x="280.0" y="281" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="296.57142857142856" y="281" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="313.14285714285717" y="281" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="329.7142857142857" y="281" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="346.2857142857143" y="281" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="362.8571428571429" y="281" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="379.42857142857144" y="281" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="396.0" y="281" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="321" y="190" width="38" height="28" rx="5" fill="#fff0c9" stroke="#8e4d24" stroke-width="1.5"/>
<text x="340" y="209" class="tag" >Fe</text>
<path class="pipe" d="M308 144v129" stroke="#ffe2a078" stroke-width="2"/>
<path class="pipe" d="M372 144v129" stroke="#ffe2a078" stroke-width="2"/>
<rect x="391" y="157" width="12" height="8" rx="3" fill="url(#metal)" stroke="#112f3d" stroke-width="1.5"/>
<rect x="391" y="242" width="12" height="8" rx="3" fill="url(#metal)" stroke="#112f3d" stroke-width="1.5"/>
<rect x="391" y="267" width="12" height="8" rx="3" fill="url(#metal)" stroke="#112f3d" stroke-width="1.5"/>
<path class="pipe" d="M403 159V269" stroke="#8ba0a3" stroke-width="4"/><use href="#dial" transform="translate(392 123) rotate(0)"/>
<rect x="484" y="288" width="14" height="39" rx="3" fill="url(#edge)" stroke="#112f3d" stroke-width="1.5"/>
<rect x="539" y="288" width="14" height="39" rx="3" fill="url(#edge)" stroke="#112f3d" stroke-width="1.5"/>
<rect x="472" y="126" width="92" height="185" rx="29" fill="url(#metal)" stroke="#112f3d" stroke-width="1.5"/>
<rect x="480" y="144" width="76" height="146" rx="8" fill="url(#cool)" stroke="#112f3d" stroke-width="1.5"/>
<rect x="464" y="143" width="108" height="12" rx="2" fill="url(#metal)" stroke="#112f3d" stroke-width="1.5"/>
<rect x="468.0" y="141" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="481.7142857142857" y="141" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="495.42857142857144" y="141" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="509.14285714285717" y="141" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="522.8571428571429" y="141" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="536.5714285714286" y="141" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="550.2857142857143" y="141" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="564.0" y="141" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="464" y="279" width="108" height="12" rx="2" fill="url(#metal)" stroke="#112f3d" stroke-width="1.5"/>
<rect x="468.0" y="277" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="481.7142857142857" y="277" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="495.42857142857144" y="277" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="509.14285714285717" y="277" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="522.8571428571429" y="277" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="536.5714285714286" y="277" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="550.2857142857143" y="277" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="564.0" y="277" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<path class="pipe" d="M489 166Q518 176 547 163" stroke="#113952" stroke-width="11"/>
<path class="pipe" d="M489 166Q518 176 547 163" stroke="#95e0f0" stroke-width="8"/>
<path class="pipe" d="M489 164Q518 174 547 161" stroke="#ebfcff" stroke-width="2"/>
<path class="pipe" d="M489 185Q518 195 547 182" stroke="#113952" stroke-width="11"/>
<path class="pipe" d="M489 185Q518 195 547 182" stroke="#95e0f0" stroke-width="8"/>
<path class="pipe" d="M489 183Q518 193 547 180" stroke="#ebfcff" stroke-width="2"/>
<path class="pipe" d="M489 204Q518 214 547 201" stroke="#113952" stroke-width="11"/>
<path class="pipe" d="M489 204Q518 214 547 201" stroke="#95e0f0" stroke-width="8"/>
<path class="pipe" d="M489 202Q518 212 547 199" stroke="#ebfcff" stroke-width="2"/>
<path class="pipe" d="M489 223Q518 233 547 220" stroke="#113952" stroke-width="11"/>
<path class="pipe" d="M489 223Q518 233 547 220" stroke="#95e0f0" stroke-width="8"/>
<path class="pipe" d="M489 221Q518 231 547 218" stroke="#ebfcff" stroke-width="2"/>
<path class="pipe" d="M489 242Q518 252 547 239" stroke="#113952" stroke-width="11"/>
<path class="pipe" d="M489 242Q518 252 547 239" stroke="#95e0f0" stroke-width="8"/>
<path class="pipe" d="M489 240Q518 250 547 237" stroke="#ebfcff" stroke-width="2"/>
<path class="pipe" d="M489 261Q518 271 547 258" stroke="#113952" stroke-width="11"/>
<path class="pipe" d="M489 261Q518 271 547 258" stroke="#95e0f0" stroke-width="8"/>
<path class="pipe" d="M489 259Q518 269 547 256" stroke="#ebfcff" stroke-width="2"/>
<path class="pipe" d="M490 181Q484 173 490 166" stroke="#81c4d2" stroke-width="4"/>
<path class="pipe" d="M490 202Q484 194 490 187" stroke="#81c4d2" stroke-width="4"/>
<path class="pipe" d="M490 223Q484 215 490 208" stroke="#81c4d2" stroke-width="4"/>
<path class="pipe" d="M490 244Q484 236 490 229" stroke="#81c4d2" stroke-width="4"/>
<path class="pipe" d="M490 265Q484 257 490 250" stroke="#81c4d2" stroke-width="4"/>
<path transform="translate(518 104) rotate(0)" d="M0 0V-16M-5 -11L0 -6L5 -11" stroke="#a3e6fa" stroke-width="2.6" fill="none" stroke-linecap="round"/>
<path transform="translate(518 104) rotate(60)" d="M0 0V-16M-5 -11L0 -6L5 -11" stroke="#a3e6fa" stroke-width="2.6" fill="none" stroke-linecap="round"/>
<path transform="translate(518 104) rotate(120)" d="M0 0V-16M-5 -11L0 -6L5 -11" stroke="#a3e6fa" stroke-width="2.6" fill="none" stroke-linecap="round"/>
<path transform="translate(518 104) rotate(180)" d="M0 0V-16M-5 -11L0 -6L5 -11" stroke="#a3e6fa" stroke-width="2.6" fill="none" stroke-linecap="round"/>
<path transform="translate(518 104) rotate(240)" d="M0 0V-16M-5 -11L0 -6L5 -11" stroke="#a3e6fa" stroke-width="2.6" fill="none" stroke-linecap="round"/>
<path transform="translate(518 104) rotate(300)" d="M0 0V-16M-5 -11L0 -6L5 -11" stroke="#a3e6fa" stroke-width="2.6" fill="none" stroke-linecap="round"/>
<rect x="647" y="268" width="13" height="58" rx="3" fill="url(#edge)" stroke="#112f3d" stroke-width="1.5"/>
<rect x="718" y="268" width="13" height="58" rx="3" fill="url(#edge)" stroke="#112f3d" stroke-width="1.5"/>
<rect x="637" y="129" width="104" height="170" rx="40" fill="url(#metal)" stroke="#112f3d" stroke-width="1.5"/>
<rect x="647" y="152" width="84" height="119" rx="20" fill="#234859" stroke="#112f3d" stroke-width="1.5"/><clipPath id="window">
<rect x="647" y="152" width="84" height="119" rx="20"/></clipPath>
<g clip-path="url(#window)">
<g id="level">
<path d="M647 235Q663 228 688 235T731 235V279H647Z" fill="url(#pool)"/>
<path d="M647 235Q663 228 688 235T731 235" stroke="#acffeb" fill="none" stroke-width="3"/></g>
<path class="drop" transform="translate(666 198)" d="M0 -10Q-11 4 0 6Q11 4 0 -10" fill="#7ef3ce"/>
<path class="drop" transform="translate(689 184)" d="M0 -10Q-11 4 0 6Q11 4 0 -10" fill="#7ef3ce"/>
<path class="drop" transform="translate(712 198)" d="M0 -10Q-11 4 0 6Q11 4 0 -10" fill="#7ef3ce"/>
<path class="pipe" d="M657 160V268" stroke="#f8ffff3d" stroke-width="5"/></g>
<rect x="632" y="146" width="115" height="12" rx="2" fill="url(#metal)" stroke="#112f3d" stroke-width="1.5"/>
<rect x="636.0" y="144" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="650.7142857142857" y="144" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="665.4285714285714" y="144" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="680.1428571428571" y="144" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="694.8571428571429" y="144" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="709.5714285714286" y="144" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="724.2857142857143" y="144" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="739.0" y="144" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="632" y="264" width="115" height="12" rx="2" fill="url(#metal)" stroke="#112f3d" stroke-width="1.5"/>
<rect x="636.0" y="262" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="650.7142857142857" y="262" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="665.4285714285714" y="262" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="680.1428571428571" y="262" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="694.8571428571429" y="262" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="709.5714285714286" y="262" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="724.2857142857143" y="262" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<rect x="739.0" y="262" width="4" height="16" rx="1" fill="url(#base)" stroke="#42606d" stroke-width="0.5"/>
<path class="pipe" d="M718 171H726" stroke="#bdd6d7" stroke-width="1.8"/>
<path class="pipe" d="M718 182H726" stroke="#bdd6d7" stroke-width="1.8"/>
<path class="pipe" d="M718 193H726" stroke="#bdd6d7" stroke-width="1.8"/>
<path class="pipe" d="M718 204H726" stroke="#bdd6d7" stroke-width="1.8"/>
<path class="pipe" d="M718 215H726" stroke="#bdd6d7" stroke-width="1.8"/>
<path class="pipe" d="M718 226H726" stroke="#bdd6d7" stroke-width="1.8"/>
<path class="pipe" d="M718 237H726" stroke="#bdd6d7" stroke-width="1.8"/>
<path class="pipe" d="M718 248H726" stroke="#bdd6d7" stroke-width="1.8"/>
<path class="pipe" d="M718 259H726" stroke="#bdd6d7" stroke-width="1.8"/>
<g class="unit" id="u0" tabindex="0" role="button" aria-label="Verdichter erklären" aria-expanded="false" aria-controls="extra">
<rect class="hotspot" x="81.5" y="99" width="143" height="265"/>
<rect x="81.5" y="363" width="143" height="37" rx="18"/>
<text x="153" y="388">Verdichter</text></g>
<g class="unit" id="u1" tabindex="0" role="button" aria-label="Reaktor erklären" aria-expanded="false" aria-controls="extra">
<rect class="hotspot" x="276.0" y="99" width="128" height="265"/>
<rect x="276.0" y="363" width="128" height="37" rx="18"/>
<text x="340" y="388">Reaktor</text></g>
<g class="unit" id="u2" tabindex="0" role="button" aria-label="Kühler erklären" aria-expanded="false" aria-controls="extra">
<rect class="hotspot" x="462.0" y="99" width="112" height="265"/>
<rect x="462.0" y="363" width="112" height="37" rx="18"/>
<text x="518" y="388">Kühler</text></g>
<g class="unit" id="u3" tabindex="0" role="button" aria-label="Abscheider erklären" aria-expanded="false" aria-controls="extra">
<rect class="hotspot" x="616.5" y="99" width="147" height="265"/>
<rect x="616.5" y="363" width="147" height="37" rx="18"/>
<text x="690" y="388">Abscheider</text></g>
<g id="tracer" transform="translate(29 226)">
<circle r="25" fill="url(#shine)" opacity=".8"/>
<circle r="10" stroke="#132d36" stroke-width="2" fill="#ffd36b"/>
<circle r="3" cx="-2" cy="-3" fill="#fff3c8"/></g>
</svg></div>
<div id="extra" hidden><div class="titlebar"><strong id="extraTitle"></strong><button id="close" aria-label="Erklärung schließen">✕</button></div><div id="extraText"></div></div>
<div class="transport"><button id="play"></button><input id="scrub" type="range" min="0" max="6" step="1" value="0" aria-label="Station wählen"><span id="timeline">1 / 7</span><button id="again" aria-label="Von vorn beginnen" title="Von vorn beginnen"><svg viewBox="0 0 24 24">
<path d="M3 11a9 9 0 1 1 2 7M3 4v7h7"/></svg></button></div>
</section>
<div class="paper hb-info"><div id="phase" class="over"></div><div id="copy" aria-live="polite"></div><div class="actions"><button id="back">← Zurück</button><button class="primary" id="next"></button></div></div>
</div>
<section class="paper stats" aria-label="Laufende Bilanz"><div class="barblock"><h3>Wo steckt der Stickstoff?</h3>
<div class="bar" aria-hidden="true"><i id="first"></i><i id="second"></i></div>
<div class="legend"><span>NH₃ aus Umlauf 1 &nbsp;<b id="p1"></b></span><span>NH₃ aus Umlauf 2 &nbsp;<b id="p2"></b></span><span>Noch in N₂ &nbsp;<b id="unused"></b></span></div></div>
<div class="out"><span>NH₃ abgetrennt</span><b id="sum"></b></div></section>
<details class="paper"><summary>Wie liest du die Animation?</summary>
<p>Der gelbe Punkt steht für ein bestimmtes Stickstoffatom. Auf seinem hier gewählten Weg bleibt es zuerst in einem N₂-Molekül und verlässt den Reaktor beim zweiten Durchgang in einem NH₃-Molekül. Ein anderes N-Atom kann schon im ersten Umlauf im Produkt landen oder länger im Kreislauf bleiben.</p>
<p>Die Prozentangaben beziehen sich auf alle Stickstoffatome der ursprünglichen Portion. 100 mol N₂ enthalten 200 mol N-Atome. Ein NH₃-Molekül enthält nur ein N-Atom. Deshalb können höchstens 200 mol NH₃ entstehen.</p>
<p>Die Lichtpunkte in den Leitungen zeigen die Fließrichtung. Ihre Anzahl und Geschwindigkeit sind schematisch. Wähle einen Apparat in der Zeichnung für eine Erklärung seiner Funktion. Mit dem Regler kannst du jede Station direkt anwählen.</p></details>
<details class="paper"><summary>Warum hoher Druck, Wärme und ein Katalysator?</summary>
<p><b>Druck.</b> Aus vier Mol gasförmiger Edukte entstehen bei vollständigem Umsatz zwei Mol Ammoniakgas. Eine Volumenverkleinerung bei gleicher Temperatur begünstigt deshalb die Ammoniakbildung. Das Verdichten kostet Energie.</p>
<p><b>Temperatur.</b> Die Hinreaktion ist exotherm. Bei niedrigerer Temperatur ist die Gleichgewichtsausbeute höher. Eine höhere Temperatur beschleunigt jedoch die Einstellung des Gleichgewichts. Die Anlage braucht einen Kompromiss zwischen Ausbeute und Reaktionsgeschwindigkeit.</p>
<p><b>Eisenkatalysator.</b> An seiner Oberfläche können Hin- und Rückreaktion mit geringerer Aktivierungsenergie ablaufen. Die Lage des Gleichgewichts bleibt dabei gleich.</p></details>
<details class="paper"><summary>Was vereinfacht das Modell?</summary>
<p>Wir verfolgen eine einzige Frischgasportion über zwei Umläufe. Die Anlage trennt das gebildete NH₃ vollständig ab und führt das übrige Gas ohne Verluste zurück. In realen Anlagen strömt laufend Frischgas zu. Die Trennung ist unvollständig und ein Teil des Kreislaufgases wird ausgeschleust.</p>
<p>Die 20&nbsp;% pro Durchgang sind ein vorgegebener Umsatz für dieses Rechenbeispiel. Die Gleichgewichtsausbeute bei einer bestimmten Temperatur und einem bestimmten Druck kann davon abweichen. Wärmeübertrager zur Vorwärmung und weitere technische Details sind im Fließbild weggelassen.</p></details>
</div>`;
  function mount(host, root) {
    root.innerHTML = view;
    const $=id=>root.getElementById(id);
    const steps=[
    ['Frischgas','Wohin gelangt das N-Atom?',
    '<p>Eine Portion aus <b>100 mol N₂</b> und <b>300 mol H₂</b> tritt in die Anlage ein. Der gelbe Punkt markiert ein N-Atom in einem N₂-Molekül.</p><p>Der Verdichter erhöht den Druck des Gasgemischs. Dadurch wird die Bildung von Ammoniak begünstigt.</p>',
    'Bei jedem Durchgang reagieren 20 % des eintretenden N₂. Verfolge, was mit dem übrigen Stickstoff passiert.','Zum Reaktor',0],
    ['Reaktion','Wie viel NH₃ entsteht?',
    '<p>Am Eisenkatalysator reagieren netto 20 von 100 mol N₂ mit 60 mol H₂. Die Reaktionsgleichung zeigt, dass pro Mol N₂ zwei Mol NH₃ entstehen.</p><p>Unser markiertes Atom bleibt vorerst in einem N₂-Molekül.</p>',
    '<strong>20 mol N₂ + 60 mol H₂ → 40 mol NH₃</strong>Außerdem verlassen 80 mol N₂ und 240 mol H₂ den Reaktor. Alle drei Stoffe sind gasförmig.','Gase trennen',1],
    ['Kühlen und trennen','Was lässt sich abtrennen?',
    '<p>Das Gasgemisch strömt durch den Kühler. Unter hohem Druck kondensiert beim Abkühlen Ammoniak. Stickstoff und Wasserstoff bleiben gasförmig.</p><p>Im Abscheider fließt flüssiges NH₃ unten ab. Das markierte Atom bleibt im gasförmigen Stickstoff. Wo führt die obere Leitung hin?</p>',
    '<strong>40 mol NH₃ abgetrennt</strong>Oben bleiben 80 mol N₂ und 240 mol H₂ für den nächsten Durchgang.','Rückgas verfolgen',3],
    ['Vorhersage','Noch einmal 40 mol?',
    '<p>Jetzt strömen 80 mol N₂ und 240 mol H₂ zurück. Es kommt kein Frischgas hinzu. Wieder reagieren 20 % des eintretenden N₂.</p><p><b>Wie viel NH₃ entsteht im zweiten Durchgang zusätzlich?</b></p>',
    '','Umlauf 2 starten',0],
    ['Erneute Reaktion','Die Bezugsmenge ist kleiner',
    '<p>Jetzt gelangen <b>80 mol N₂</b> in den Reaktor. Davon reagieren 20 %, also 16 mol N₂. Sie verbrauchen 48 mol H₂.</p><p>Diesmal wird das markierte N-Atom in ein NH₃-Molekül eingebaut.</p>',
    '<strong>16 mol N₂ + 48 mol H₂ → 32 mol NH₃</strong>Im Gasgemisch bleiben außerdem 64 mol N₂ und 192 mol H₂.','NH₃ abtrennen',1],
    ['Zweite Trennung','Wo ist das markierte Atom?',
    '<p>Nach dem Kühlen verlässt es die Anlage mit dem flüssigen Ammoniak. Die übrigen 64 mol N₂ und 192 mol H₂ könnten erneut in den Kreislauf gelangen.</p>',
    '<strong>40 + 32 = 72 mol NH₃</strong>Wären alle 100 mol N₂ umgesetzt worden, wären 200 mol NH₃ entstanden. Welchen Anteil davon haben wir erreicht?','Bilanz ansehen',3],
    ['Auswertung','20 % je Umlauf, 36 % insgesamt',
    '<p>Im ersten Umlauf reagieren 20 mol N₂, im zweiten weitere 16 mol. So stecken <b>36 % des ursprünglichen Stickstoffs</b> im Produkt. Durch die Rückführung kann mehr vom eingesetzten Gas reagieren.</p>',
    '<strong>72 mol NH₃ von 200 mol</strong>72 ÷ 200 = 0,36. Wie viel Ammoniak liefert die Anlage im Mittel pro Minute?','Von vorn',-1]
    ];
    const routes=[
    'M24 226H58H145',
    'M24 226H145Q178 226 178 195V150Q178 132 196 132H250Q268 132 268 150V169Q268 186 285 186H324V266',
    'M324 266Q324 275 340 275H418Q435 275 435 258V182Q435 165 452 165H508Q518 165 518 175V266Q518 277 530 277H591Q605 277 605 263V230Q605 216 619 216H689V173',
    'M689 173V83Q689 58 664 58H83Q58 58 58 83V226H145',
    'M145 226Q178 226 178 195V150Q178 132 196 132H250Q268 132 268 150V169Q268 186 285 186H324V266',
    'M324 266Q324 275 340 275H418Q435 275 435 258V182Q435 165 452 165H508Q518 165 518 175V266Q518 277 530 277H591Q605 277 605 263V230Q605 216 619 216H689V303Q689 316 702 316H807',
    'M807 316H808'
    ].map(d=>{let p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',d);return p});
    const active=[['inlet','feed'],['feed','compressed','hotgas'],['hotgas','coldgas','liq','return'],['return','feed'],['feed','compressed','hotgas'],['hotgas','coldgas','liq','return'],[]];
    let fallback=0,fromWheel=false,step=0,auto=false,answer=0,zoom=false,frame=0,delay=0,frac=1,spin=0,elapsed=12;
    let reduce=matchMedia('(prefers-reduced-motion: reduce)');
    const small={get matches(){return host.clientWidth<=890}};
    const duration=[1300,2800,3600,4000,2800,4100,0];
    let lastBalance='';
    function position(f){
     frac=f;
     let path=(step===1&&fromWheel)?routes[4]:routes[step],point=path.getPointAtLength(f*path.getTotalLength());
     const fill=step===2||step===5?Math.min(1,Math.max(0,(f-.48)*3)):step===3||step===6?1:0;
     $('level').setAttribute('transform','translate(0 '+((1-fill)*40)+')');
     $('level').style.opacity=fill>0?1:0;
     root.querySelectorAll('.drop').forEach((el,i)=>{
       el.style.opacity=(step===2||step===5)&&f>.45?1:0;
       el.setAttribute('transform','translate('+(666+i*23)+' '+(179-10*(i%2)+((f*3+i*.3)%1)*44)+')');
     });
     const converted1=step>1||(step===1&&f>.85)?20:0;
     const converted2=step>4||(step===4&&f>.85)?16:0;
     const amount=(step>5||(step===5&&f>.85)?72:step>2||(step===2&&f>.85)?40:0);
     const balance=[converted1,converted2,amount].join('/');
     if(balance!==lastBalance){
      lastBalance=balance;
      $('first').style.width=converted1+'%';
      $('second').style.width=converted2+'%';
      $('p1').textContent=converted1+' %';
      $('p2').textContent=converted2+' %';
      $('unused').textContent=(100-converted1-converted2)+' %';
      $('sum').textContent=amount+' mol';
     }
     $('tracer').setAttribute('transform','translate('+point.x+' '+point.y+')');
     let view='0 0 840 440';let center=387;
     if(zoom && small.matches){
       const x=Math.min(445,Math.max(0,point.x-198));
       view=x+' 0 395 440';center=x+197.5;
     }
     $('plant').setAttribute('viewBox',view);$('topgas').setAttribute('x',center);
    }
    function schedule(tick){
     // Einige eingebettete Webansichten liefern erst nach einem Fensterwechsel Animationsframes.
     frame=requestAnimationFrame(t=>{clearTimeout(fallback);tick(t)});
     fallback=setTimeout(()=>{cancelAnimationFrame(frame);tick(performance.now())},90);
    }
    function cancel(){
     cancelAnimationFrame(frame);clearTimeout(fallback);clearTimeout(delay);frame=0;delay=0;
    }
    function playLabel(){
     let running=auto||frame!==0;
     $('play').innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+(running?'<path d="M8 5V19M16 5V19" stroke-width="4"/>':'<path d="M5 4L20 12L5 20Z" fill="currentColor"/>')+'</svg>'+(running?'Pause':frac<1&&frac>0?'Weiter':step===6?'Neustart':'Abspielen');
     $('plant').classList.toggle('paused',!running);
    }
    function stop(){cancel();auto=false;playLabel()}
    function advance(){
     frame=0;
     if(auto && step!==3 && step!==6){
       delay=setTimeout(()=>{if(auto)show(step+1,true,true)},step===0?2300:4200)
     } else auto=false;
     playLabel();
    }
    function run(){
     cancel();
     if(reduce.matches||!duration[step]||frac===1){position(1);advance();return}
     let t0,from=frac;
     const tick=t=>{
       if(t0==null)t0=t;
       let f=Math.max(frac,Math.min(1,from+(t-t0)/duration[step]));
       position(f);
       if([0,1,3,4].includes(step)){
         spin=(spin+2.6)%360;$('wheel').setAttribute('transform','rotate('+spin+')');
       }
       if(f<1)schedule(tick);
       else advance();
     };
     schedule(tick);playLabel();
    }
    function feedback(){
     if(!answer)return;
     root.querySelectorAll('[data-guess]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.guess===answer)));
     $('feedback').className=answer===32?'':'wrong';
     $('feedback').textContent=answer===32?'Richtig. 20 % von 80 mol N₂ sind 16 mol N₂. Daraus entstehen 32 mol NH₃.':answer===16?'16 mol N₂ reagieren. Vergleiche die Koeffizienten von N₂ und NH₃ in der Gleichung.':'40 mol NH₃ entstanden aus einer größeren Ausgangsportion. Wie viel N₂ tritt jetzt noch ein?';
    }
    function timeCalc(){
     $('rate').innerHTML='<strong>72 mol ÷ '+elapsed+' min = '+(72/elapsed)+' mol/min</strong>Bei '+elapsed+' Minuten für beide Umläufe beträgt die Gesamtnutzung weiterhin 36 %. '+(elapsed===24?'In der doppelten Zeit halbiert sich der mittlere Produktstrom.':'Was ändert sich bei doppelter Dauer und gleichem Umsatz?');
     root.querySelectorAll('[data-time]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.time===elapsed)));
    }
    function show(index,animate=false,autoplay=false){
     cancel();hideExtra();
     fromWheel=index===1&&step===0&&frac===1;step=index;auto=autoplay;
     const [phase,title,body,calc,next,unit]=steps[step];
     $('phase').textContent='0'+(step+1)+' / 07   ·   '+phase;
     $('copy').innerHTML='<h4>'+title+'</h4>'+body+(calc?'<div class="calc">'+calc+'</div>':'');
     if(step===3){
       $('copy').insertAdjacentHTML('beforeend','<div class="choices" role="group" aria-label="Zusätzlich gebildetes Ammoniak">'+[16,32,40].map(n=>'<button data-guess="'+n+'" aria-pressed="false">'+n+' mol</button>').join('')+'</div><div id="feedback" role="status">Tipp · Rechne zuerst mit der Menge an N₂ im Rückgas.</div>');
       feedback()
     }
     if(step===6){
       $('copy').insertAdjacentHTML('beforeend','<div class="choices" role="group" aria-label="Gesamtdauer beider Umläufe"><button data-time="12">12 min</button><button data-time="24">24 min</button></div><div id="rate" role="status"></div>');
       timeCalc();
     }
     $('pass').textContent=step===6?'Bilanz':step<4?'1. Umlauf':'2. Umlauf';
     $('next').textContent=next+(step===6?' ↺':' →');
     $('back').disabled=step===0;
     $('scrub').value=step;$('scrub').setAttribute('aria-valuetext',phase);$('timeline').textContent=(step+1)+' / 7';
     root.querySelectorAll('.unit').forEach((el,i)=>el.classList.toggle('active',i===unit||((step===2||step===5)&&i===2)));
     root.querySelectorAll('.stream').forEach(el=>el.classList.toggle('on',active[step].includes(el.id)));
     $('topgas').textContent=step<2?'Rückgas  ·  N₂ + H₂':step<5?'Rückgas  ·  80 mol N₂ + 240 mol H₂':'Rückgas  ·  64 mol N₂ + 192 mol H₂';
     ['inlet','fresh','fresh2'].forEach(id=>$(id).style.opacity=step>=3?.22:1);
     position(animate||step===0?0:1);
     if(animate)run();else playLabel();
    }
    const machines=[
     ['Verdichter','Das Gas wird auf einen höheren Druck gebracht. Vier Mol gasförmige Edukte ergeben bei vollständigem Umsatz zwei Mol NH₃. Die Verdichtung begünstigt daher bei gleicher Temperatur die Produktseite.'],
     ['Reaktor','Im heißen Reaktor strömt das Gemisch über einen Eisenkatalysator. Er beschleunigt Hin- und Rückreaktion. Die Hinreaktion setzt Wärme frei. Ein Teil der Edukte verlässt den Reaktor unverbraucht.'],
     ['Kühler','Das heiße Gemisch gibt Wärme ab. Bei geeignetem Druck und geeigneter Temperatur kondensiert das Ammoniak. N₂ und H₂ bleiben gasförmig. Die blaue Spirale stellt den Wärmeaustausch schematisch dar.'],
     ['Abscheider','Das flüssige Ammoniak sammelt sich unten und wird abgezogen. N₂ und H₂ strömen oben ab. Nach der Abtrennung enthält das Rückgas im Modell kein NH₃ mehr. Beim nächsten Durchgang kann weiteres Ammoniak entstehen.']
    ];
    let openUnit=null;
    function hideExtra(){
     $('extra').hidden=true;
     if(openUnit)openUnit.setAttribute('aria-expanded','false');
     openUnit=null;
    }
    root.querySelectorAll('.unit').forEach((el,i)=>{
     el.onclick=()=>{
      stop();let close=openUnit===el;hideExtra();if(close)return;
      openUnit=el;el.setAttribute('aria-expanded','true');
      $('extraTitle').textContent=machines[i][0];$('extraText').textContent=machines[i][1];$('extra').hidden=false;
     };
     el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();el.onclick()}};
    });
    $('close').onclick=()=>{openUnit?.focus({preventScroll:true});hideExtra()};
    root.addEventListener('keydown',e=>{if(e.key==='Escape'&&openUnit)$('close').click()});
    function reset(){answer=0;elapsed=Number(durationField.value);zoom=false;$('zoom').setAttribute('aria-pressed','false');$('zoom').textContent='Detail';show(0);position(0);playLabel()}
    $('copy').addEventListener('click',e=>{
     let b=e.target.closest('button');if(!b)return;
     if(b.dataset.guess){answer=+b.dataset.guess;feedback()}
     if(b.dataset.time){elapsed=+b.dataset.time;timeCalc();durationField.value=String(elapsed);durationField.onchange?.()}
    });
    function alignScene(){if(small.matches&&root.querySelector('.scene').getBoundingClientRect().top<0)root.querySelector('.scene').scrollIntoView({block:'start'})}
    $('next').onclick=()=>{step===6?reset():show(step+1,true);alignScene()};
    $('back').onclick=()=>{show(Math.max(0,step-1));alignScene()};
    $('again').onclick=reset;
    $('scrub').oninput=e=>show(+e.target.value);
    $('play').onclick=()=>{
     hideExtra();if(auto||frame){stop();return}
     if(step===6){reset();show(0,true,true);return}
     if(frac<1){auto=true;run();return}
     show(step+1,true,true)
    };
    $('zoom').onclick=()=>{zoom=!zoom;$('zoom').textContent=zoom?'Gesamt':'Detail';$('zoom').setAttribute('aria-pressed',String(zoom));position(frac)};
    
    
    let isNarrow=small.matches;
    const resize=new ResizeObserver(()=>{
      if(!host.isConnected || isNarrow===small.matches)return;
      isNarrow=small.matches;
      if(zoom && !isNarrow){
        zoom=false;
        $('zoom').setAttribute('aria-pressed','false');
        $('zoom').textContent='Detail';
        position(frac);
      }
    });
    resize.observe(host);
    const compact=host.nextElementSibling;
    const durationField=host.parentElement.parentElement.querySelector('#flow-duration');
    const syncTime=()=>{elapsed=Number(durationField.value);if(step===6)timeCalc()};
    durationField.addEventListener('change',syncTime);
    const onVisibility=()=>{if(document.hidden)stop()};
    let wasOpen=false;
    const beforePrint=()=>{stop();wasOpen=compact.open;compact.open=true};
    const afterPrint=()=>{compact.open=wasOpen};
    window.addEventListener('beforeprint',beforePrint);
    window.addEventListener('afterprint',afterPrint);
    document.addEventListener('visibilitychange',onVisibility);
    reset();syncTime();
    return ()=>{
     cancel();
     resize.disconnect();
     durationField.removeEventListener('change',syncTime);
     window.removeEventListener('beforeprint',beforePrint);
     window.removeEventListener('afterprint',afterPrint);
     document.removeEventListener('visibilitychange',onVisibility);
    };
  }
  customElements.define('sc-haber-bosch', class extends HTMLElement {
    connectedCallback() {
      this.dispose = mount(this, this.shadowRoot || this.attachShadow({mode:'open'}));
    }
    disconnectedCallback() {
      this.dispose?.();
      this.dispose = null;
    }
  });
})();
