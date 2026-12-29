// S18 · Leitfähigkeitstitration. Alle Eingaben gelten nur für diesen Kapitelaufruf.
(()=>{
'use strict';
const host=document.getElementById('leitversuch');
if(!host||!host.attachShadow)return;
const root=host.attachShadow({mode:'open'});
root.innerHTML=`<style>
*{box-sizing:border-box}
:host{display:block;min-width:0;margin:0 auto 24px;scroll-margin-top:12px}
.lab{--ink:var(--kurs-text);--muted:var(--kurs-sekund);--sub:var(--kurs-hell);--bg:var(--kurs-karte);--accent:var(--kurs-akzent);--line:var(--kurs-linie);--rust:var(--error);--hint:var(--kurs-karte);--grid:var(--kurs-linie);color:var(--ink);font:16px/1.49 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-variant-numeric:tabular-nums}
.intro,.top,.row,.actions,.modes,.controls,.meta,.smalltitle,.choice,.score{display:flex;align-items:center;gap:12px}
.intro,.top,.actions,.controls,.meta,.smalltitle,.score{justify-content:space-between}
button,input{font:inherit;accent-color:var(--accent);color:inherit}button{cursor:pointer;border:none;background:none;border-radius:9px;min-height:42px;font-size:15px;font-weight:650;padding:9px 14px;display:inline-flex;align-items:center;justify-content:center;gap:7px;line-height:1.28}
button:hover:not(:disabled){background:var(--sub);color:var(--accent)}
button:focus-visible,summary:focus-visible,input:focus-visible{outline:3px solid #da8c26;outline-offset:3px}button:disabled{opacity:.42;cursor:default}
button svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.intro{margin:24px 0 19px;flex-wrap:wrap;gap:14px}
.over{font-size:12px;font-weight:750;letter-spacing:1.55px;color:var(--accent);text-transform:uppercase}
.title,h2,h3{font-family:Georgia,"Times New Roman",serif;font-weight:500;line-height:1.12;margin:0;letter-spacing:-.035em;text-wrap:balance}
.title{font-size:clamp(31px,3.3vw,44px);margin-top:7px}h2{font-size:clamp(25px,2.1vw,30px)}h3{font-size:23px}
p{margin:0}p+p{margin-top:9px}
.modes{background:var(--bg);border:1px solid var(--line);border-radius:11px;padding:4px;gap:3px}
.modes button{min-height:38px;padding:8px 13px}.modes [aria-pressed=true],.modes [aria-pressed=true]:hover{background:var(--accent);color:var(--bg)}
.grid{display:grid;grid-template-columns:1.13fr 1fr;gap:18px;align-items:stretch}
.scene,.panel,.card,details{border-radius:17px;border:1px solid var(--line);background:var(--bg);min-width:0}
.scene{background:#103039;color:#edfbfb;border:0;overflow:hidden;display:flex;flex-direction:column;justify-content:space-between}
.top{padding:16px 21px 0;font-size:14px;gap:8px}.top b{font-size:17px;color:#ffdd97}.top span{color:#c4e3e3}
#rig{display:block;width:100%;margin:auto 0;background:radial-gradient(ellipse at 42% 52%,#214d58,transparent 71%);font-size:16px;font-weight:550;fill:#edf8f7}
#rig .faint{fill:#b5d5d9;font-size:14px}#rig .ion text{font-size:14px;fill:#112d36;font-weight:760;text-anchor:middle;dominant-baseline:central}
#rig .ion.born circle{stroke:#f9fff9;stroke-width:3px}
#legend{display:grid;grid-template-columns:repeat(4,1fr);background:#0b2831;border-top:1px solid #ffffff1f;padding:14px 0}
#legend button{color:white;display:block;font-size:16px;border-radius:0;padding:1px 5px}
#legend button+button{border-left:1px solid #ffffff35}#legend i{width:11px;height:11px;background:var(--dot);display:inline-block;border-radius:50%;margin-right:6px}
#legend small{display:block;font-weight:500;margin-top:6px;font-size:14px;color:#cde2e4}
#legend button:hover,#legend button[aria-pressed=true]{background:#ffffff15;color:white;box-shadow:inset 0 -3px var(--dot)}
#ioninfo{padding:12px 19px;font-size:15px;background:#1a414b}
.panel{padding:18px 22px;display:flex;flex-direction:column;gap:11px;justify-content:space-between}
.reading{display:flex;gap:8px;align-items:baseline;color:var(--accent);white-space:nowrap}.reading b{font-size:29px;letter-spacing:-.04em}.muted,.small{font-size:14px;color:var(--muted)}
#plot{width:100%;display:block;overflow:visible;font-size:15px;fill:var(--muted)}#plot text{font-weight:550}
#plot .axis{stroke:var(--muted);stroke-width:1.5;fill:none}
#plot path{stroke-linecap:round;stroke-linejoin:round}
.chart{margin:auto 0}
.smalltitle{gap:7px}.meta{font-size:14px;flex-wrap:wrap;gap:4px 12px;color:var(--muted)}
.chem{padding:12px 14px;border-radius:11px;background:var(--sub);font-size:15px}
.chem strong{display:block;color:var(--accent);font-size:17px;margin-bottom:3px}
.card{margin:17px 0;padding:20px 24px}
.guide{display:grid;grid-template-columns:1.1fr 1fr;gap:14px 32px}
#question h2,#free h2{margin:7px 0 9px}
#question p{max-width:60ch}
.choice{gap:7px;flex-wrap:wrap;margin-bottom:10px}
.choice button,.outline{border:1px solid var(--line)}
.choice button{flex:1;min-width:80px;padding:10px 6px}
.choice button[aria-pressed=true]{color:var(--accent);border-color:var(--accent);background:var(--sub)}
.choice button[aria-pressed=true].wrong{color:var(--rust);background:var(--hint);border-color:var(--rust)}
#answer{font-size:15px;color:var(--muted)}#answer.ok{color:var(--accent);font-weight:600}#answer.wrong{color:var(--rust)}
.actions{grid-column:1/-1;border-top:1px solid var(--line);padding-top:14px;flex-wrap:wrap}
.primary{background:var(--accent);color:var(--bg);min-width:145px}.primary:hover:not(:disabled){background:#09544c;color:white}
#reset{color:var(--muted);font-size:14px;padding-inline:5px}
#back{padding-inline:6px}
.controls{margin:16px 0;gap:13px}
input[type=range]{width:100%;min-width:70px;cursor:pointer;height:30px}
#sliderwrap{flex:1}.ticks{display:flex;justify-content:space-between;font-size:13px;color:var(--muted)}
#free .row{flex-wrap:wrap}#free .outline{font-size:14px}
#freeHint{margin-top:14px}
details{margin:12px 0;padding:0 22px;border-radius:12px}
summary{font-weight:650;cursor:pointer;padding:16px 0}
details p{max-width:90ch;margin:0 0 14px}
details[open]{padding-bottom:6px}
table{border-collapse:collapse;font-size:15px;width:100%;max-width:810px;margin:6px 0 18px}
th,td{text-align:right;border-bottom:1px solid var(--line);padding:8px}th:first-child,td:first-child{text-align:left}
tbody tr[aria-current=true]{background:var(--sub);font-weight:700}

[hidden]{display:none!important}
@media(max-width:1020px){.panel{padding:14px}.intro{gap:10px}.grid{gap:12px}.guide{gap:14px 20px}.card{padding:16px}.top{padding:13px 15px 0}.modes button{font-size:14px}}
@media(max-width:825px){.grid,.guide{grid-template-columns:1fr}.scene,.panel{max-width:100%}.panel{gap:6px}.chart{max-width:570px;width:100%;margin:auto}.guide{gap:12px}.intro{margin:18px 0 13px}.card{margin:12px 0}.scene{scroll-margin:8px}.actions{gap:8px}#rig{max-height:357px}.grid{align-items:start}}
@media(max-width:600px){.intro{margin:15px 2px 12px}.modes{padding:3px}.modes button{min-height:34px;padding:7px 10px}.over{font-size:11px;letter-spacing:1.1px}.scene,.panel,.card{border-radius:13px}.top{font-size:12px;padding:10px 11px 0}.top b{font-size:14px}#legend{padding:8px 0}#legend button{font-size:14px;padding:2px}#legend small{font-size:12px;margin-top:4px}.panel,.card{padding:14px}.reading b{font-size:23px}h2{font-size:24px}.smalltitle h2{font-size:22px}.small,.muted,.meta{font-size:13px}.chem{font-size:14px;padding:9px 11px}.chem strong{font-size:15px}.actions button{font-size:14px;padding:9px}.row{gap:7px}.choice button{font-size:14px}details{padding:0 14px}th,td{font-size:13px;padding:6px 3px}#plot{font-size:17px}.primary{min-width:105px}#reset span{display:none}.controls{gap:7px;flex-wrap:wrap}.controls button{padding:8px}#sliderwrap{flex-basis:100%;order:3}#free .row{gap:6px}#free .row button{flex:1 1 43%;padding:8px 3px;min-width:118px}}
@media(max-width:360px){.top{font-size:11px}.top b{font-size:13px}.reading b{font-size:21px}.smalltitle h2{font-size:20px}.actions button{font-size:13px;padding:7px}.card{padding:12px}.choice button{min-width:70px}#legend small{font-size:11px}}
#mobileControls .controls{margin:0;gap:8px;flex-wrap:nowrap}
#mobileControls button{min-width:0;font-size:14px;padding:8px 10px}
#mobileControls #sliderwrap{order:0;flex:1}
#mobileControls .ticks{font-size:11px}
#slider{margin:0}
#marks text{paint-order:stroke;stroke:#12333c;stroke-width:3px}
#plot .lbl{paint-order:stroke;stroke:var(--bg);stroke-width:5px}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}

.links{display:flex;flex-wrap:wrap;gap:6px 20px;font-size:15px;margin-top:16px}
.links a{color:var(--accent);text-underline-offset:3px;font-weight:600}
@media print{:host{display:none!important}}
</style>
<div class="lab">
<div class="intro"><div><div class="over">Interaktiver Leitversuch</div><h2 class="title">Welche Ionen bestimmen die Leitfähigkeit?</h2></div>
<div class="modes" aria-label="Arbeitsweise" role="group"><button id="guided" aria-pressed="true">Leitversuch</button><button id="explore" aria-pressed="false">Frei erkunden</button></div></div>
<div class="grid">
<section class="scene" aria-label="Versuchsaufbau und Ionenbilanz">
<div class="top"><b id="dose">0,0 mL NaOH</b><span>Vorlage · 20,0 mL Salzsäure</span></div>
<svg id="rig" viewBox="0 0 620 362" role="img" aria-labelledby="rigTitle rigDesc" xmlns="http://www.w3.org/2000/svg">
<title id="rigTitle">Bürette mit Natronlauge, Leitfähigkeitsmesszelle und Ionenbilanz</title><desc id="rigDesc"></desc>
<defs>
<pattern id="grid" width="23" height="23" patternUnits="userSpaceOnUse"><path d="M23 0H0V23" fill="none" stroke="#abd3e0" opacity=".10"/></pattern>
<linearGradient id="steel"><stop stop-color="#40616d"/><stop offset=".25" stop-color="#c1dada"/><stop offset=".42" stop-color="#eff8ef"/><stop offset=".72" stop-color="#7b9ba8"/><stop offset="1" stop-color="#294753"/></linearGradient>
<linearGradient id="steelV" x2="0" y2="1"><stop stop-color="#c4dcde"/><stop offset=".16" stop-color="#7d9ca8"/><stop offset="1" stop-color="#2a4552"/></linearGradient>
<linearGradient id="glass"><stop stop-color="#ddffff" stop-opacity=".35"/><stop offset=".15" stop-color="#dbffff" stop-opacity=".06"/><stop offset=".72" stop-color="#9fdcea" stop-opacity=".04"/><stop offset="1" stop-color="#cfeffe" stop-opacity=".34"/></linearGradient>
<linearGradient id="liquid" x2="0" y2="1"><stop stop-color="#6bd3e8" stop-opacity=".7"/><stop offset="1" stop-color="#258aa6" stop-opacity=".65"/></linearGradient>
<radialGradient id="lens"><stop stop-color="#235463"/><stop offset="1" stop-color="#123340"/></radialGradient>
<clipPath id="beaker"><path d="M75 170H257V291Q257 306 242 306H90Q75 306 75 291Z"/></clipPath>
<clipPath id="tube"><rect x="114" y="12" width="19" height="116" rx="4"/></clipPath>
</defs>
<rect width="620" height="362" fill="url(#grid)"/>
<ellipse cx="168" cy="345" rx="140" ry="9" fill="#061e26" opacity=".5"/>
<g stroke="#0f2a35" stroke-width="1.5">
<rect x="39" y="15" width="11" height="315" rx="5" fill="url(#steel)"/>
<rect x="26" y="324" width="88" height="18" rx="5" fill="url(#steelV)"/>
<rect x="38" y="60" width="76" height="9" rx="2" fill="url(#steelV)"/>
<rect x="35" y="51" width="19" height="26" rx="4" fill="url(#steel)"/>
<circle cx="44" cy="64" r="5" fill="#244856"/>
<rect x="108" y="55" width="31" height="16" rx="4" fill="url(#steelV)"/>
<rect x="110" y="59" width="28" height="7" rx="2" fill="#1e3d46"/>
</g>
<rect x="112" y="9" width="23" height="122" rx="5" stroke="#bce2ef" stroke-width="2" fill="url(#glass)"/>
<g clip-path="url(#tube)">
<path id="tubeFill" d="M114 19Q123 23 133 19V133H114Z" fill="#9be3f1" opacity=".8"/>
<path id="meniscus" d="M114 19Q123 23 133 19" fill="none" stroke="#ddfcff" stroke-width="2"/>
</g>
<g id="marks"></g>
<path d="M113 126L120 136V156L124 162L127 156V136L134 126" fill="url(#glass)" stroke="#d3eff5" stroke-width="1.8"/>
<rect x="104" y="130" width="39" height="12" rx="4" fill="url(#steelV)"/><rect x="137" y="126" width="9" height="20" rx="3" fill="#f3b862"/>
<path id="drop" d="M124 159Q112 176 124 178Q136 176 124 159" fill="#a5efff" opacity="0"/>
<text x="167" y="25" fill="#ffdd97">NaOH</text><text x="167" y="45" class="faint">0,100 mol/L</text>
<path d="M215 133V115Q215 97 231 97H249Q269 97 269 77V60" fill="none" stroke="#081e29" stroke-width="7"/><path d="M214 133V115Q214 96 231 96H249Q268 96 268 77V59" fill="none" stroke="#5d8890" stroke-width="2"/>
<rect x="239" y="52" width="110" height="48" rx="8" fill="url(#steelV)" stroke="#0c2731" stroke-width="2"/>
<rect x="245" y="58" width="97" height="32" rx="4" fill="#0c222a" stroke="#6b909e"/>
<text x="254" y="80" fill="#a5d6cb" font-size="15">S</text><text x="332" y="82" text-anchor="end" font-family="ui-monospace,Menlo,monospace" font-size="22" fill="#9bf2c9" id="lcd">4,00</text>
<circle cx="258" cy="95" r="2" fill="#8affc7"/>
<text x="230" y="140" class="faint">Messzelle</text>
<rect x="70" y="314" width="198" height="29" rx="8" stroke="#09232c" stroke-width="2" fill="url(#steelV)"/>
<rect x="63" y="308" width="213" height="11" rx="5" fill="#bbd3d5" stroke="#436271" stroke-width="2"/>
<rect x="90" y="323" width="57" height="13" rx="2" fill="#12323b"/><circle cx="96" cy="329" r="3" fill="#92f2af"/><path d="M104 330H139" stroke="#79a2aa" stroke-dasharray="3 3" stroke-width="6"/>
<circle cx="245" cy="330" r="10" stroke="#183640" stroke-width="2" fill="url(#steel)"/><path d="M245 330L250 324" stroke="#23404c" stroke-width="2"/>
<g clip-path="url(#beaker)">
<rect x="74" y="171" width="184" height="138" fill="url(#glass)"/>
<path id="fluid" fill="url(#liquid)"/>
<ellipse id="surface" cx="166" cy="247" rx="92" ry="6" fill="#7dddee" fill-opacity=".49" stroke="#adf2f7" stroke-width="1.4"/>
<ellipse cx="166" cy="300" rx="91" ry="6" fill="#1d7f98" opacity=".6"/>
<path d="M87 176V287Q87 296 95 298" stroke="#e9ffff" stroke-width="6" stroke-opacity=".35" fill="none"/>
<g id="stir"><rect x="137" y="289" width="55" height="10" rx="5" fill="#e1f3eb" stroke="#869fa1"/><path d="M164 289V299" stroke="#93b3b6" stroke-width="3"/></g>
<path id="eddy" d="" fill="none" stroke="#d7f5fa" stroke-width="1.6" opacity=".7"/>
</g>
<ellipse cx="166" cy="170" rx="92" ry="6" fill="none" stroke="#abd8e0" stroke-width="1.6"/>
<rect x="201" y="127" width="28" height="32" rx="6" fill="url(#steel)" stroke="#15363f" stroke-width="2"/>
<rect x="204" y="151" width="22" height="104" rx="6" fill="url(#steel)"/>
<rect x="201" y="152" width="28" height="8" rx="3" fill="#294e57"/>
<path d="M207 248V276H210V248M220 248V276H223V248" stroke="#c0d8dd" stroke-width="2" fill="#385965"/>
<path d="M200 225V273Q200 280 206 280H224Q230 280 230 273V225" fill="#57b7d1" fill-opacity=".18" stroke="#b4dde9" stroke-width="2"/>
<path d="M75 174V292Q75 306 89 306H243Q257 306 257 292V177L267 170L257 167" fill="none" stroke="#d2e8ee" stroke-width="3" stroke-linecap="round"/>
<g id="beakerMarks"></g>
<path d="M244 257L334 133M244 284L334 298" stroke="#86c8d6" stroke-width="1.8" stroke-dasharray="5 5" fill="none"/>
<circle cx="239" cy="271" r="13" stroke="#c8f4fd" stroke-width="1.6" fill="none"/>
<text x="471" y="28" font-size="18" text-anchor="middle" fill="#e0f6f7">Ionen in der Probe</text>
<text x="471" y="51" class="faint" text-anchor="middle">1 Symbol ≙ 0,20 mmol</text>
<rect x="332" y="76" width="273" height="230" rx="24" fill="url(#lens)" stroke="#6eacb8" stroke-width="2"/>
<rect x="338" y="82" width="261" height="218" rx="19" fill="none" stroke="#5c95a3" stroke-opacity=".42"/>
<g id="ions"></g>
<text x="468" y="335" font-size="16" text-anchor="middle" id="count"></text>
</svg>

<div id="legend" aria-label="Ionen hervorheben" role="group"></div><p id="ioninfo" hidden></p>
</section>
<div id="mobileControls" hidden></div>
<section class="panel">
<div class="smalltitle"><h2>Leitfähigkeitssignal</h2><div class="reading">S = <b id="readout">4,00</b></div></div>
<div class="chart"><svg viewBox="0 0 470 258" id="plot" role="img"></svg></div>
<div class="meta"><span>Verdünnungskorrigiert · relative Einheiten</span><span id="solution"></span></div>
<div class="chem" id="observation"></div>
</section>
</div>
<section class="card" id="work">
<div class="guide" id="guide">
<div id="question"></div><div><div class="choice" id="options" role="group" aria-label="Deine Antwort"></div><p id="answer" role="status"></p></div>
<div class="actions"><button id="reset" aria-label="Leitversuch neu starten"><svg viewBox="0 0 24 24"><path d="M3 11a9 9 0 1 1 2 7M3 4v7h7"/></svg><span>Neu starten</span></button><div class="row"><button id="back">← Zurück</button><button class="primary" id="next"></button></div></div></div>
<div id="free" hidden>
<div class="over">Frei erkunden · 2,0 mL pro Schritt</div><h2>Was ändert die nächste Portion?</h2>
<p>Verändere die Zugabe und vergleiche die Ionenmengen mit dem Kurvenverlauf. Mit dem Regler kannst du auch frühere Zustände aufrufen.</p>
<div class="controls"><button id="minus" class="outline">− 2 mL</button><div id="sliderwrap"><input type="range" min="0" max="24" step="2" value="0" id="slider" aria-label="Zugabe in Millilitern"><div class="ticks"><span>0</span><span>6</span><span>12</span><span>18</span><span>24 mL</span></div></div><button class="primary" id="plus">+ 2 mL</button></div>
<div class="row"><button class="outline" data-jump="0">Anfang</button><button class="outline" data-jump="12">Äquivalenzpunkt</button><button class="outline" data-jump="24">Ende</button><button id="auto" class="outline">▶ Abspielen</button></div>
<p id="freeHint"></p></div>
</section>
<details id="protocol" class="paper"><summary>Messprotokoll und Ionenbilanz</summary>
<p>Die vier Ionenspalten zeigen Stoffmengen in mmol. S ist das verdünnungskorrigierte Signal in relativen Einheiten. Die Rechnung vernachlässigt die Autoprotolyse des Wassers. Am Äquivalenzpunkt sind also noch Spuren von H₃O⁺ und OH⁻ vorhanden, obwohl dort jeweils 0,00 steht.</p>
<table><thead><tr><th scope="col">NaOH<br>in mL</th><th scope="col">H₃O⁺</th><th scope="col">Na⁺</th><th scope="col">Cl⁻</th><th scope="col">OH⁻</th><th scope="col">S</th></tr></thead><tbody id="rows"></tbody></table>
<p id="math"></p></details>
<details><summary>Was hat die Beweglichkeit mit dem Signal zu tun?</summary>
<p>Im elektrischen Feld wandern positive und negative Ionen in entgegengesetzte Richtungen. Beide tragen zum Strom bei. Bei gleicher Temperatur und gleicher Konzentration leiten verschiedene Ionensorten unterschiedlich gut. In verdünnter Lösung gilt für die hier gezeigten Ionen bei 25 °C die Reihenfolge <b>H₃O⁺ &gt; OH⁻ &gt; Cl⁻ &gt; Na⁺</b>.</p>
<p>Bei H₃O⁺ und OH⁻ kann Ladung besonders effektiv durch Protonenübertragungen zwischen Wassermolekülen weitergegeben werden. Die Symbole zeigen die Stoffmengen. Über die Beweglichkeit sagen ihre Positionen nichts aus.</p>
<p>Die Messzelle arbeitet mit zwei Elektroden in der Lösung. Bei einer Messung hältst du Temperatur und Eintauchtiefe möglichst konstant, mischst nach jeder Zugabe und wartest, bis sich der Messwert stabilisiert.</p></details>
<details><summary>Wie liest du das Teilchenbild und die Kurve?</summary>
<p>Jedes Symbol steht für <b>0,20 mmol</b> einer Ionensorte im gesamten Gefäß. Wähle eine Ionensorte unter der Zeichnung aus, um ihren Beitrag zu verfolgen. Wassermoleküle sind ausgeblendet. Die Farben unterscheiden die Symbole. Die Lösungen selbst sind farblos.</p>
<p>Das Teilchenbild veranschaulicht Stoffmengen. Für Konzentrationen zählt auch das Gesamtvolumen. So sind immer 1,20 mmol Cl⁻ vorhanden. Bei Zugabe von 12,0 mL sinkt die Chloridkonzentration von 0,0600 mol/L auf 0,0375 mol/L, weil das Volumen von 20,0 auf 32,0 mL steigt.</p>
<p>Die Kurve übernimmt das vereinfachte Modell aus S18. Das Signal S ist bereits auf das Anfangsvolumen bezogen und wird in relativen Einheiten angegeben. Die Zahlen sind keine Rohmesswerte in mS/cm. Die frei gewählten Steigungen geben die Richtung der Änderung wieder. Die Ionenmengen folgen aus der Neutralisationsgleichung. Die Signalwerte stammen aus zwei vorgegebenen Geraden.</p>
<p>Der Aufbau ist schematisch. Der einzelne animierte Tropfen steht für eine ganze Portion Maßlösung. Die Bürette zeigt den Verbrauch ab 0 mL.</p></details>

<nav class="links" aria-label="Weiter im Kapitel"><a href="#ionen-erklaerung">Zur Erklärung</a><a href="#leitfaehigkeitskurve-im-bild">Zur statischen Kurve</a><a href="#beispiel-leitfaehigkeit">Zum Rechenbeispiel</a><a href="#ueben">Zu den Aufgaben →</a></nav>
</div>`;

const $=id=>root.getElementById(id);
const fmt=(n,d=2)=>n.toFixed(d).replace('.',',');
const ions=['H₃O⁺','Na⁺','Cl⁻','OH⁻'],color=['#ffaf86','#96ddff','#bdb0ff','#7be9ba'];
const volumes=[0,6,12,18,24,14];
const all=Array.from({length:13},(_,i)=>i*2);
const prompts=[
 ['Vorhersage','Was passiert nach der ersten Zugabe?',
 'Die Salzsäure enthält H₃O⁺ und Cl⁻. Mit der Natronlauge kommen Na⁺ und OH⁻ dazu. Wie verändert sich das Signal nach 6,0 mL?',
 ['Es steigt','Es sinkt','Es bleibt gleich'],1,
 ['Überlege, welche der zugegebenen Ionen sofort mit H₃O⁺ reagieren.','Deine Prognose ist gespeichert. Prüfe sie mit der ersten Zugabe.','Auch bei gleicher Ionenzahl können unterschiedliche Ionensorten das Signal verändern.'],
 'Entscheide dich vor der Zugabe. Prüfe deine Vermutung anschließend am Kurvenverlauf.','6 mL zugeben'],
 ['Auswertung','Gleich viele Ionen, kleineres Signal',
 'Vergleiche das Teilchenbild mit dem Start. Welche Ionensorte hat die Hälfte der besonders gut leitenden H₃O⁺ in der Bilanz ersetzt?',
 ['Na⁺','Cl⁻','OH⁻'],0,
 ['Genau. 0,60 mmol Na⁺ sind hinzugekommen. Zugleich wurden 0,60 mmol H₃O⁺ verbraucht. Na⁺ trägt bei gleicher Konzentration weniger zur Leitfähigkeit bei.','Prüfe die violetten Symbole. Die Chloridmenge ist unverändert.','OH⁻ reagiert hier mit H₃O⁺ zu Wasser. Welches Ion der Natronlauge bleibt übrig?'],
 'Tipp · Wähle die Ionen unter der Zeichnung an. Vergleiche H₃O⁺ und Na⁺.','Weitere 6 mL'],
 ['Äquivalenzpunkt','Warum leitet die Lösung noch?',
 'Säure und Lauge wurden im passenden Stoffmengenverhältnis gemischt. Welche Ionen tragen jetzt hauptsächlich den Strom?',
 ['H₃O⁺ und OH⁻','Na⁺ und Cl⁻','Keine Ionen'],1,
 ['H₃O⁺ und OH⁻ sind am Äquivalenzpunkt nur in sehr kleinen Konzentrationen vorhanden. Suche die häufigen Ionen.','Richtig. 1,20 mmol Na⁺ und 1,20 mmol Cl⁻ bleiben in Lösung. Obwohl die Lösung praktisch neutral ist, kann sie Strom leiten.','Neutral bedeutet hier, dass die Konzentrationen von H₃O⁺ und OH⁻ gleich sind. Welche anderen Ionen siehst du?'],
 'Vergleiche das Minimum der Kurve mit der Nulllinie. Welche zwei Ionensorten findest du im Gefäß?','Weitere 6 mL'],
 ['Überschuss','Warum steigt das Signal wieder?',
 'Welche Ionensorte bleibt jetzt zusätzlich zu Na⁺ und Cl⁻ in größerer Menge in der Lösung?',
 ['H₃O⁺','OH⁻','Cl⁻'],1,
 ['Du gibst eine Base zu. Gibt es nach dem Äquivalenzpunkt noch einen Säureüberschuss?','Genau. H₃O⁺ aus der Vorlage ist praktisch aufgebraucht. Nun sammeln sich OH⁻ und Na⁺ an. OH⁻ transportiert Ladung besonders gut.','Chlorid war schon vorher vorhanden. Die Natronlauge bringt kein weiteres Cl⁻ mit.'],
 'Achte auf die neuen grünen Symbole im Teilchenbild.','Letzte 6 mL'],
 ['Bilanz','Wie konzentriert war die Salzsäure?',
 'Beim Knick wurden 12,0 mL NaOH mit 0,100 mol/L verbraucht. Welche Konzentration hatte die 20,0-mL-Probe vor der Titration?',
 ['0,0375 mol/L','0,0600 mol/L','0,120 mol/L'],1,
 ['Du hast offenbar durch 32,0 mL geteilt. Gesucht ist die Konzentration vor der Zugabe.','Richtig. 0,100 mmol/mL · 12,0 mL = 1,20 mmol. Wegen des Verhältnisses 1 ∶ 1 gilt c₀(HCl) = 1,20 mmol / 20,0 mL = 0,0600 mol/L.','24 mL sind die gesamte Zugabe. Welches Volumen gehört zum Äquivalenzpunkt?'],
 'Rechne zuerst n(NaOH) am Äquivalenzpunkt aus. Teile die Stoffmenge der Säure durch das ursprüngliche Probenvolumen.','Messlücke prüfen'],
 ['Transfer','Was, wenn am Knick ein Messwert fehlt?',
 'Bei einer zweiten Messung derselben Probe fehlt der Wert bei 12 mL. Bei 10 mL misst du 2,50 und bei 14 mL nur 2,40. Welches Volumen würdest du als Äquivalenzvolumen angeben?',
 ['10 mL','12 mL','14 mL'],1,
 ['10 mL ist der letzte Messpunkt auf dem fallenden Ast. Verlängere beide Geraden bis zu ihrem Schnitt.','Genau. Der Schnitt liegt bei 12 mL. Der kleinste gemessene Wert bei 14 mL liegt bereits auf dem steigenden Ast.','14 mL liefert den kleinsten Messwert dieser Serie. Zwischen den Messpunkten können aber noch kleinere Werte liegen.'],
 'Verlängere beide Äste in Gedanken. Der markierte Punkt zeigt das kleinste gemessene Signal.','Frei erkunden']
];
let step=0,v=0,mode='guide',freeV=0,selected=-1,answers=[],revealed=false,busy=false,timer=null,auto=false,runId=0;
const narrow=matchMedia('(max-width:825px)');
function placeControls(){
 const controls=root.querySelector('.controls');
 if(narrow.matches)$('mobileControls').appendChild(controls);
 else $('free').insertBefore(controls,$('free').querySelector('.row'));
 $('mobileControls').hidden=!narrow.matches||mode!=='free';
}
narrow.addListener(placeControls);
placeControls();
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const signal=n=>n<=12?4-.15*n:2.2+.10*(n-12);
function counts(n){return [Math.max(0,6-n/2),n/2,6,Math.max(0,n/2-6)]}
function tableVolumes(){return mode==='free'?all:step===5?all.filter(x=>x!==12):all.filter(x=>x<=v)}
function init(){
 $('marks').innerHTML=Array.from({length:26},(_,i)=>'<path d="M132 '+(21+4*i)+'h-'+(i%5?6:13)+'" stroke="#1b4650" stroke-width="1.2"/>'+(i%5?'':'<text x="104" y="'+(26+i*4)+'" class="faint" text-anchor="end">'+i+'</text>')).join('');
 $('beakerMarks').innerHTML=[10,20,30,40].map(n=>'<path d="M251 '+(300-n*2.7)+'h-9" stroke="#d0eff6" stroke-width="1.7"/>').join('');
 $('legend').innerHTML=ions.map((s,i)=>'<button data-ion="'+i+'" style="--dot:'+color[i]+'" aria-pressed="false"><i></i>'+s+'<small id="m'+i+'"></small></button>').join('');
 $('ions').innerHTML=Array.from({length:24},(_,i)=>'<g class="ion" id="i'+i+'"><circle r="19"/><text y="1"></text></g>').join('');
}
function particleMap(n){
 const map=Array(24).fill(-1);
 const positive=[1,15,20,7,10,22],incoming=[0,14,23,8,2,18],chloride=[4,6,9,13,16,19];
 const extra=[1,11,15,21,20,5,7,12,10,17,22,3];
 positive.forEach((k,i)=>{if(i<n/2)map[incoming[i]]=1;else map[k]=0});
 chloride.forEach(k=>map[k]=2);
 for(let i=0;i<n-12;i++)map[extra[i]]=i%2===0?1:3;
 return map;
}
function highlight(){
 const c=counts(v);
 for(let i=0;i<4;i++){
  const b=$('m'+i).parentElement;b.setAttribute('aria-pressed',String(i===selected));
  $('m'+i).textContent=fmt(c[i]*.20)+' mmol';
 }
 $('ioninfo').hidden=selected<0;
 if(selected>=0){
  const amount=c[selected]*.2;
  const note=['Wird durch zugegebenes OH⁻ verbraucht. H₃O⁺ transportiert Ladung besonders gut.','Kommt mit der Natronlauge hinzu. Trägt bei gleicher Konzentration weniger zum Signal bei als H₃O⁺.','Die Stoffmenge bleibt konstant. Durch das wachsende Volumen nimmt die Konzentration ab.','Reagiert zunächst mit H₃O⁺. Im Laugenüberschuss trägt OH⁻ stark zur Leitfähigkeit bei.'][selected];
  $('ioninfo').textContent=ions[selected]+' · '+(amount?fmt(amount)+' mmol / '+fmt(20+v,1)+' mL = '+fmt(amount/(20+v),4)+' mol/L. ':'Im Modell zurzeit 0,00 mmol. ')+note;
 }
}
function drawRig(){
 const pos=4*v, y=300-(20+v)*2.7;
 $('tubeFill').setAttribute('transform','translate(0 '+pos+')');
 $('meniscus').setAttribute('transform','translate(0 '+pos+')');
 $('fluid').setAttribute('d','M75 '+y+'H257V312H75Z');
 $('surface').setAttribute('cy',y);
 $('eddy').setAttribute('d','M106 '+(y+12)+'q35 8 73 0m-65 12q26 6 49 1');
 const map=particleMap(v);
 map.forEach((k,i)=>{
  const e=$('i'+i),x=360+i%6*43.4,yy=111+Math.floor(i/6)*53;
  e.setAttribute('transform','translate('+x+' '+yy+')');
  const born=k>=0&&e.dataset.k!=null&&+e.dataset.k!==k;
  e.classList.toggle('born',born&&!reduce.matches);
  if(born&&!reduce.matches){
   clearTimeout(e.pulse);
   e.pulse=setTimeout(()=>e.classList.remove('born'),340);
  }
  e.style.opacity=k===-1?0:selected<0||selected===k?1:.17;
  e.dataset.k=k;
  if(k>=0){e.firstElementChild.setAttribute('fill',color[k]);e.lastElementChild.textContent=ions[k]}
 });
 const c=counts(v),s=signal(v);
 $('lcd').textContent=$('readout').textContent=fmt(s);
 $('dose').textContent=fmt(v,1)+' mL NaOH';
 $('solution').textContent='V ges. = '+fmt(20+v,1)+' mL';
 $('count').textContent='Σ n(Ionen) = '+fmt(.2*c.reduce((a,b)=>a+b))+' mmol';
 $('rigDesc').textContent='Zugabe '+v+' mL NaOH. '+ions.map((x,i)=>x+' '+fmt(c[i]*.2)+' mmol').join(', ')+'.';
 highlight();
}
function plot(){
 const X=n=>44+16.7*n,Y=s=>211-40*s;
 const transfer=mode==='guide'&&step===5;
 let a='<text x="8" y="16">S</text>';
 for(let i=0;i<=5;i++)a+='<path stroke="var(--grid)" d="M44 '+Y(i)+'H445"/><text x="31" y="'+(Y(i)+5)+'" text-anchor="end">'+i+'</text>';
 for(let n=0;n<=24;n+=4)a+='<path stroke="var(--grid)" d="M'+X(n)+' 11V211"/><text x="'+X(n)+'" y="233" text-anchor="middle">'+n+'</text>';
 a+='<path class="axis" d="M44 11V211H445"/><text x="444" y="255" text-anchor="end">V(NaOH) in mL</text>';
 const end=transfer||mode==='free'?24:v;
 const line=(n,m,shade,dash='')=>'<path stroke="'+shade+'" stroke-width="3.3" fill="none" stroke-dasharray="'+dash+'" d="M'+X(n)+' '+Y(signal(n))+'L'+X(m)+' '+Y(signal(m))+'"/>';
 if(!end)a+='<text x="244" y="135" class="lbl" text-anchor="middle">Mit jeder Zugabe wächst die Kurve.</text>';
 if(end)a+=line(0,transfer?10:Math.min(12,end),'var(--accent)');
 if(end>12)a+=line(transfer?14:12,end,'var(--rust)','8 6');
 if(transfer&&revealed){
  a+=line(10,12,'var(--accent)','3 4')+line(12,14,'var(--rust)','3 4');
 }
 if((!transfer&&end>=12)||(transfer&&revealed)){
  a+='<path d="M'+X(12)+' 123V211" stroke="var(--muted)" stroke-dasharray="4 5"/><text fill="var(--ink)" x="'+X(12)+'" class="lbl" y="186" font-weight="700" text-anchor="middle">ÄP · 12 mL</text>';
 }
 for(let n of tableVolumes())a+='<circle cx="'+X(n)+'" cy="'+Y(signal(n))+'" r="4" fill="var(--bg)" stroke="'+(n<=12?'var(--accent)':'var(--rust)')+'" stroke-width="2.4"/>';
 if(transfer){
  a+='<text x="'+(X(10)-6)+'" class="lbl" y="78" text-anchor="end" fill="var(--accent)">10 mL</text><text x="'+(X(14)+3)+'" class="lbl" y="82" fill="var(--rust)">14 mL</text>';
  if(revealed)a+='<circle cx="'+X(12)+'" cy="123" r="6" fill="var(--bg)" stroke="var(--ink)" stroke-width="3"/>';
 }
 a+='<circle cx="'+X(v)+'" cy="'+Y(signal(v))+'" r="11" fill="#ffce72" stroke="var(--ink)" stroke-width="1.5"/><circle cx="'+X(v)+'" cy="'+Y(signal(v))+'" r="4" fill="#15373c"/>';
 if(!transfer)a+='<text x="'+(v===24?X(v)-6:v===0?X(v)+7:X(v))+'" y="'+(Y(signal(v))-18)+'" text-anchor="'+(v===24?'end':v===0?'start':'middle')+'" fill="var(--ink)">'+fmt(signal(v))+'</text>';
 $('plot').innerHTML=a;
 $('plot').setAttribute('aria-label','Korrigiertes Signal S. Bei '+v+' mL Zugabe beträgt S '+fmt(signal(v))+'. '+(transfer?'Messlücke bei 12 mL. ':'')+'Werte im Messprotokoll.');
}
function observe(){
 let a=v===0?['HCl + H₂O → H₃O⁺ + Cl⁻','Die Säure hat ihr Proton an Wasser abgegeben. Zu Beginn enthält die Probe je 1,20 mmol H₃O⁺ und Cl⁻.']:
 v<12?['H₃O⁺ + OH⁻ → 2 H₂O','Die Lauge liefert je '+fmt(.1*v)+' mmol Na⁺ und OH⁻. Na⁺ bleibt in Lösung. OH⁻ verbraucht ebenso viel H₃O⁺. Die Ionenmenge bleibt bei 2,40 mmol.']:
 v===12?['H₃O⁺ + OH⁻ → 2 H₂O','Die zugegebenen 1,20 mmol OH⁻ haben mit 1,20 mmol H₃O⁺ reagiert. Das Signal erreicht sein Minimum.']:
 ['NaOH(aq) liefert Na⁺ und OH⁻','Nach der Neutralisation bleiben '+fmt(.1*(v-12))+' mmol OH⁻ im Überschuss. Die Stoffmengen von Na⁺ und OH⁻ nehmen mit jeder weiteren Zugabe zu.'];
 if(mode==='guide'&&step===5)a=['Messlücke zwischen 10 und 14 mL','Das Gefäß zeigt den Messpunkt bei 14 mL. Die Kurve enthält alle Messpunkte der zweiten Serie.'];
 $('observation').innerHTML='<strong>'+a[0]+'</strong>'+a[1];
 $('rows').innerHTML=tableVolumes().map(n=>'<tr aria-current="'+(v===n)+'"><th scope="row">'+fmt(n,1)+'</th>'+counts(n).map(k=>'<td>'+fmt(.2*k)+'</td>').join('')+'<td>'+fmt(signal(n))+'</td></tr>').join('');
 $('math').textContent='Bei '+fmt(v,1)+' mL Zugabe gilt n(NaOH) = 0,100 mmol/mL · '+fmt(v,1)+' mL = '+fmt(v*.1)+' mmol. Vergleiche mit 1,20 mmol H₃O⁺ zu Beginn.';
}
function response(){
 const p=prompts[step],pick=answers[step];
 const ok=pick===p[4],done=pick!==undefined;
 $('answer').className=done?(ok?'ok':'wrong'):'';
 $('answer').textContent=done?p[5][pick]:p[6];
 if(step===0&&done)$('answer').textContent='Deine Vermutung ist ausgewählt. Prüfe sie mit der ersten Zugabe.';
 if(step===0)$('answer').className='';
 for(let [i,b] of [...$('options').children].entries()){
   b.setAttribute('aria-pressed',String(i===pick));b.classList.toggle('wrong',step!==0&&i!==p[4]);
 }
 if(step===5&&revealed){
   $('answer').className='ok';
   $('answer').innerHTML='<b>Der Schnitt liegt bei 12,0 mL.</b> Durch Verlängern beider Geraden erhältst du S = 2,20. Der Messwert bei 14 mL liegt bereits auf dem steigenden Ast.';
 }
 $('next').textContent=step===5&&!revealed?'Schnitt zeigen →':p[7]+' →';
}
function guide(){
 const p=prompts[step];
 let lead='';
 if(step===1&&answers[0]!==undefined)lead=answers[0]===1?'Deine Prognose stimmt. ':'Vergleiche mit deiner Prognose. ';
 $('question').innerHTML='<div class="over">'+(step+1)+' / 6 &nbsp;·&nbsp; '+p[0]+'</div><h2>'+p[1]+'</h2><p>'+lead+p[2]+'</p>';
 $('options').innerHTML=p[3].map((s,i)=>'<button data-answer="'+i+'">'+s+'</button>').join('');
 $('options').hidden=step===5&&revealed;
 $('back').disabled=step===0;
 response();
}
function render(){
 drawRig();plot();observe();
 const free=mode==='free';
 $('mobileControls').hidden=!free||!narrow.matches;$('free').hidden=!free;$('guide').hidden=free;
 $('guided').setAttribute('aria-pressed',String(!free));$('explore').setAttribute('aria-pressed',String(free));
 if(!free)guide();
 else{
  $('slider').value=v;$('slider').setAttribute('aria-valuetext',v+' Milliliter');
  $('minus').disabled=v===0;$('plus').disabled=v===24;
  $('freeHint').textContent=v===0?'Starte bei 0 mL. Wähle H₃O⁺ und verfolge, wie sich die Menge verändert.':v<12?'Vor dem Äquivalenzpunkt ersetzt Na⁺ in der Bilanz H₃O⁺. Bei gleicher Konzentration leitet Na⁺ schlechter. Deshalb sinkt das korrigierte Signal.':v===12?'Am Äquivalenzpunkt liefern Na⁺ und Cl⁻ ein Signal größer als null. Der Schnitt beider Äste liegt bei 12,0 mL.':'Im Basenüberschuss erhöhen zusätzliches Na⁺ und das besonders gut leitende OH⁻ das Signal.';
 }
}
function stop(){
 ++runId;busy=false;auto=false;clearTimeout(timer);
 $('drop').style.opacity=0;$('stir').removeAttribute('transform');
 $('auto').textContent='▶ Abspielen';
}
function move(to,finish){
 const token=++runId;
 busy=true;
 const run=()=>{
  if(token!==runId)return;
  if(v>=to||reduce.matches){v=to;busy=false;render();if(finish)finish();return}
  let start=performance.now();
  function frame(){
   if(token!==runId)return;
   let t=Math.min(1,(performance.now()-start)/405);
   $('drop').style.opacity=t>=1?0:1;
   $('drop').setAttribute('transform','translate(0 '+(Math.max(14,79-2.7*v)*t*t)+')');
   $('stir').setAttribute('transform','translate(165 0) scale('+(0.25+.75*Math.abs(Math.cos(t*Math.PI*2)))+' 1) translate(-165 0)');
   if(t<1){timer=setTimeout(frame,18);return}
   v+=2;drawRig();plot();observe();
   if(mode==='free'){freeV=v;$('slider').value=v}
   if(v<to)timer=setTimeout(run,90);else{busy=false;render();if(finish)finish()}
  }
  frame();
 };
 run();
}
function focusExperiment(){
 const e=root.querySelector('.scene');
 if(e.getBoundingClientRect().top<0)e.scrollIntoView({block:'start'});
}
function toStep(i,animate=true){
 stop();selected=-1;step=i;
 if(i!==5)revealed=false;
 const target=volumes[i];
 if(animate&&v<target){
  drawRig();
  $('question').innerHTML='<div class="over">Zugabe läuft</div><h2>Beobachte die Ionen.</h2><p>Vergleiche die Teilchen vor und nach jeder Portion.</p>';
  $('options').innerHTML='';$('answer').textContent='';$('next').disabled=true;
  $('back').disabled=true;
  move(target,()=>{$('next').disabled=false});
 }else{v=target;render();$('next').disabled=false}
 focusExperiment();
}
function setMode(m){
 if(mode===m&&!busy)return;
 stop();selected=-1;mode=m;
 v=m==='guide'?volumes[step]:freeV;
 $('next').disabled=false;render();
}
function manual(n,animate=false){
 stop();freeV=Math.max(0,Math.min(24,n));
 if(animate&&v<freeV)move(freeV);else{v=freeV;render()}
}
function cycle(){
 if(v===24){stop();render();return}
 move(v+2,()=>{freeV=v;if(v===24){stop();return}if(auto)timer=setTimeout(cycle,950)});
}
$('auto').onclick=()=>{
 if(auto){stop();freeV=v;render();return}
 stop();if(v===24)manual(0);auto=true;$('auto').textContent='Ⅱ Pause';cycle();focusExperiment()
};
$('legend').onclick=e=>{
 let b=e.target.closest('button');if(!b)return;
 selected=selected===+b.dataset.ion?-1:+b.dataset.ion;drawRig()
};
$('options').onclick=e=>{
 let b=e.target.closest('button');if(!b||busy)return;
 answers[step]=+b.dataset.answer;response()
};
$('next').onclick=()=>{
 if(busy)return;
 if(step===5){
  if(!revealed){revealed=true;plot();guide();if(matchMedia('(max-width:825px)').matches)$('plot').scrollIntoView({block:'center'});return}
  freeV=12;setMode('free');focusExperiment();return
 }
 toStep(step+1)
};
$('back').onclick=()=>{if(step&&!busy)toStep(step-1,false)};
$('reset').onclick=()=>{answers=[];revealed=false;toStep(0,false)};
$('guided').onclick=()=>setMode('guide');
$('explore').onclick=()=>setMode('free');
$('plus').onclick=()=>manual(v+2,true);
$('minus').onclick=()=>manual(v-2);
$('slider').oninput=e=>manual(+e.target.value);
root.querySelectorAll('[data-jump]').forEach(b=>b.onclick=()=>manual(+b.dataset.jump));

// Beim Verlassen des Versuchs die laufende Zugabe beenden.
function suspend(){
 if(!busy&&!auto)return;
 stop();
 if(mode==='guide')v=volumes[step];else freeV=v;
 $('next').disabled=false;
 render();
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)suspend()});
window.addEventListener('pagehide',suspend);
const pane=host.closest('[data-pane]');
new MutationObserver(()=>{if(pane.hidden)suspend()}).observe(pane,{attributes:true,attributeFilter:['hidden']});
init();render();
})();
