// A08 · Freiwillige Pfeilübung. Antworten bleiben nur bis zum Verlassen der Ansicht erhalten.
'use strict';
customElements.define('peptid-mechanismus',class extends HTMLElement{
connectedCallback(){
const root=this.shadowRoot||this.attachShadow({mode:'open'});
root.innerHTML=`<style>
*{box-sizing:border-box}
:host{display:block;min-width:0;max-width:100%;margin-bottom:15px}
.lab{--ink:var(--kurs-text);--dim:var(--kurs-sekund);--paper:var(--kurs-seite);--bg:var(--kurs-karte);--accent:var(--kurs-akzent);--soft:var(--kurs-hell);--line:var(--kurs-linie);--warn:var(--error,#bb571e);--hint:var(--kurs-seite);color:var(--ink);background:var(--paper);font:16px/1.45 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-variant-numeric:tabular-nums}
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
.intro{margin:22px 0 15px}
.banner{display:flex;align-items:center;gap:14px;border:1px solid var(--line);background:var(--soft);border-radius:13px;font-size:15px;padding:13px 18px;margin:12px 0 16px}
.banner strong{color:var(--accent);white-space:nowrap}
#startOver{background:transparent}
nav{display:grid;grid-template-columns:repeat(4,1fr);margin:0 0 17px;gap:4px;padding:4px;border:1px solid var(--line);border-radius:14px;background:var(--bg)}
nav button{background:transparent;border-color:transparent;gap:10px;padding:7px 5px}
nav b{border-radius:50%;width:26px;height:26px;border:1px solid var(--line);display:grid;place-items:center;font-size:13px}
nav button[aria-current=step],nav button[aria-current=step]:hover{color:var(--bg);background:var(--accent)}nav [aria-current=step] b{background:var(--bg);color:var(--accent);border-color:transparent}
.grid{display:grid;grid-template-columns:1.28fr 1fr;gap:16px;align-items:start}
.grid>*{min-width:0}
.scene{border-radius:16px;overflow:hidden;background:#10343c;color:#f5fbfb}
.top,.legend,.foot,.steps,.row,.quizhead{display:flex;align-items:center;gap:10px;justify-content:space-between}
.top{background:#133a40;color:#c4e3e1;font-size:14px;padding:15px 20px;flex-wrap:wrap}
.top b{color:#ffdc91;font-size:16px}
#mol{display:block;width:100%;background:radial-gradient(ellipse at 42% 52%,#214d58,transparent 71%)}
.legend{background:#09262e;min-height:60px;padding:12px 20px;flex-wrap:wrap;justify-content:start;gap:10px 20px;font-size:14px}
.legend span{display:inline-flex;gap:7px;align-items:center}
.dot{width:11px;height:11px;display:inline-block;border-radius:50%}
.card,details{background:var(--bg);border-radius:14px;border:1px solid var(--line);padding:20px 22px}
.card h2{font-size:clamp(25px,2.1vw,30px)}
#material{margin-top:13px;padding:15px 18px;font-size:15px}
#material .over{margin-bottom:7px}
#material p+p{margin-top:7px}
.tags{display:block;font-size:15px;color:var(--dim);margin-top:12px;line-height:1.65}
#left{position:sticky;top:10px}
.small,
.card .steps{gap:7px;justify-content:flex-start;flex-wrap:wrap;margin:15px 0}
.pair{margin:14px 0 0;padding:12px 14px;border-radius:12px;border:1px solid var(--line)}
.pair p{font-size:15px;font-weight:600;margin-bottom:9px}
.pair strong{color:var(--accent)}
.pair .row{align-items:stretch;gap:6px}
.pair button{flex:1;background:transparent;padding:9px 5px;font-weight:600;font-size:14px;overflow-wrap:anywhere;hyphens:auto}
.pair button[aria-pressed=true]{background:var(--soft)}
.pair button.bad[aria-pressed=true]{border-color:var(--warn);color:var(--warn);background:var(--hint)}
.pair .feedback{font-size:14px;margin-top:8px;color:var(--accent)}
.pair .feedback:empty{display:none}.pair .feedback.bad{color:var(--warn)}
.note{background:var(--soft);font-size:15px;padding:13px 15px;border-radius:11px;margin:12px 0 0}
.note b{color:var(--accent)}
#arrows{min-width:130px}
.foot{border-top:1px solid var(--line);margin-top:15px;padding-top:13px;flex-wrap:wrap}
details{margin:13px 0;padding:0 19px;border-radius:12px}
summary{cursor:pointer;padding:15px 0;font-weight:650}
details p{max-width:92ch;margin:0 0 14px}

#mol text{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
@media(max-width:980px){.grid{grid-template-columns:1.05fr 1fr;gap:12px}.card{padding:16px}.top{padding:13px}.pair{padding:10px}.pair button{font-size:13px}.legend{padding:12px}.foot{gap:6px}}
@media(max-width:820px){.grid{grid-template-columns:1fr;max-width:630px;margin:auto}.intro{margin:15px 0 10px}nav button{font-size:14px;gap:5px}nav{gap:2px}.banner{align-items:start;gap:6px;flex-direction:column}.legend{min-height:0}#left{position:static}.top{gap:5px}}
@media(max-width:600px){.over{font-size:11px;letter-spacing:1.05px}nav{margin-bottom:10px;padding:3px;gap:1px}nav button{flex-direction:column;gap:4px;font-size:12px;padding:7px 1px}nav b{width:21px;height:21px;font-size:12px}.intro{gap:3px}.title{font-size:30px}.intro button{font-size:14px;min-height:32px;padding:5px}.scene,.card{border-radius:13px}.top{font-size:12px;padding:10px 12px}.top b{font-size:14px}.card{padding:14px}.legend{font-size:13px;gap:6px 12px}.banner{font-size:14px;padding:11px 13px;margin:6px 0 12px}.foot button{font-size:14px;padding:10px}.foot .ghost{padding-inline:1px}.note,#material{font-size:14px;padding:11px 12px}.pair .row{flex-wrap:wrap}.pair button{flex-basis:42%}.pair button:last-child:nth-child(3){flex-basis:100%}details{padding:0 14px}.steps button{font-size:14px}.tags{font-size:14px}}
@media(max-width:370px){nav button{font-size:11px}.card{padding:12px}.pair button{padding:7px 4px}#arrows{min-width:0}.foot button{font-size:13px}}
.tags,#material p{overflow-wrap:anywhere;hyphens:auto}
.routes{display:grid;grid-template-columns:1fr 1fr;gap:7px;max-width:560px}
.routes button{font-size:15px;min-height:42px}
.routes button[aria-pressed=true]{color:var(--bg);background:var(--accent);border-color:var(--accent)}
#guard{font-size:15px;color:var(--dim);margin:11px 0 15px;max-width:100ch}
nav button[aria-current=step],nav button[aria-current=step]:hover{color:var(--accent);background:var(--soft);border:1px solid var(--accent)}
nav [aria-current=step] b{color:var(--bg);background:var(--accent)}
@media(max-width:600px){.routes button{font-size:13px;padding:7px 4px}#guard{font-size:14px}.banner{font-size:13px;margin:4px 0 10px}.intro{margin-top:11px}}

@media print{:host{display:none!important}}

.lab{background:transparent}
:host{scroll-margin-top:12px}
.routes button,.top,.legend,.intro,.card,.pair,.row,.step,.banner{min-width:0;overflow-wrap:anywhere;hyphens:auto}
.routes,nav,.grid{scroll-margin-top:10px}
@media(max-width:480px){.routes button{padding-inline:3px}.intro{flex-wrap:wrap}.card{padding:10px}.pair{padding:9px}.legend{font-size:13px}.top{padding:11px}}
.lab{container-type:inline-size}
@container(max-width:940px){.grid{grid-template-columns:1.04fr 1fr}.card{padding:14px}.pair{padding:11px}.pair button{font-size:13px}.top{padding:12px}.legend{padding:12px}}
@container(max-width:740px){.grid{grid-template-columns:1fr}#left{position:static}}
@container(max-width:478px){.card{padding:10px}.pair{padding:9px}.top{gap:4px}.banner{padding:10px 12px}.legend{font-size:13px}.intro{margin-top:10px}}
</style>
<div class="lab">
<div class="intro"><div><h2 class="title">Wann geht Wasser ab?</h2></div><button class="ghost" id="startOver">↺ Neu starten</button></div>
<div class="banner"><span>Die Bildung und Hydrolyse der Peptidbindung gehören zum Pflichtstoff. Die beiden Pfeilfolgen musst du für A08 nicht auswendig lernen. Nutze das Material, um die Pfeile herzuleiten.</span></div>
<div class="routes" role="group" aria-label="Modellweg"><button data-route="0">A · Freie Aminosäuren</button><button data-route="1">B · Aktivierter Ester</button></div>
<p id="guard"></p>
<nav aria-label="Schritte des Modellwegs"><button data-step="0"><b>1</b>Angriff</button><button data-step="1"><b>2</b>Abgang</button><button data-step="2"><b>3</b>Proton</button><button data-step="3"><b>4</b>Transfer</button></nav>
<div class="grid">
<div id="left">
<div class="scene">
<div class="top"><b id="species"></b><span id="state"></span></div>
<svg id="mol" viewBox="0 0 610 345" role="img" aria-label="Vereinfachte Strukturformeln"></svg>
<div class="legend"><span><i class="dot" style="background:#ffd17e"></i>Elektronenpaar 1</span><span><i class="dot" style="background:#8ee4ff"></i>Elektronenpaar 2</span><span id="charge">Gesamtladung 0</span></div>
</div>
<article id="material" class="card"><div class="over" id="materialTitle"></div><p id="equation" hidden></p><p id="data"></p>
<div class="tags"><b>X</b> = H₂N–CH₂– &nbsp;·&nbsp; Glycinseite<br><b>Y</b> = –CH(CH₃)–COOH &nbsp;·&nbsp; Alaninseite<span id="rest"><br><b>R</b> = organischer Rest des aktivierten Esters</span></div></article>
</div>
<section class="card">
<div class="over" id="num"></div><h2 id="title"></h2>
<p id="ask"></p><div id="pairs"></div>
<div class="steps"><button id="arrows">Pfeile zeigen</button><button id="hint" class="ghost">Hinweis</button></div>
<div class="note" id="explain" role="status" hidden></div>
<div class="foot"><button class="ghost" id="previous">← Zurück</button><button class="primary" id="next">Zwischenstufe →</button></div></section></div>
<details><summary>Wie liest man die gebogenen Pfeile?</summary>
<p>Ein Pfeil beginnt an einem freien Elektronenpaar oder einer Bindung. Er zeigt, wo sich das Elektronenpaar in der nächsten Struktur befindet. Bei einer neuen Bindung zeigt die Spitze zum angegriffenen Atom oder zwischen die Bindungspartner. Die beiden Pfeile eines Bildes gehören zusammen.</p>
<p>Die Punkte zeigen ausgewählte freie Elektronenpaare. Prüfe an C, N und O die Bindungsanzahl und die Formalladung. Die Zeichnungen verwenden vereinfachte Strukturformeln und zeigen die räumliche Konfiguration der Aminosäuren nicht.</p></details>
<details><summary>Was hat das mit der säurekatalysierten Veresterung gemeinsam?</summary>
<p>In allen drei Darstellungen greift ein Nucleophil am Carbonyl-C an. Über eine tetraedrische Anordnung kann die Carbonylgruppe wieder entstehen, während eine andere Gruppe abgeht.</p>
<p>Bei der säurekatalysierten Veresterung einer Carbonsäure greift ein Alkohol mit einem freien Elektronenpaar am O an. Nach Protonenübertragungen kann Wasser austreten. Bei der Amidbildung greift dagegen ein Amino-N an. In A wird der Wasserabgang formal nachvollzogen. In B ist die Carboxygruppe bereits als Ester aktiviert. Starkes Ansäuern würde die angreifende Aminogruppe weitgehend protonieren.</p></details>
<details><summary>Was müsste für eine direkte Kondensation anders sein?</summary>
<p>In wässriger Lösung nahe dem Neutralpunkt sind H₃N⁺–CH₂–COO⁻ und H₃N⁺–CH(CH₃)–COO⁻ wichtige Formen. Das protonierte N besitzt kein freies Elektronenpaar. Beim Ansäuern steigt zwar der Anteil an –COOH, die Aminogruppe bleibt aber weitgehend protoniert.</p>
<p>Bei geeigneten einfachen Säuren und Aminen können Erwärmen und Entfernen von Wasser die Amidbildung ermöglichen. Aminosäuren besitzen mehrere reaktionsfähige Gruppen. Aus diesen Bedingungen folgt keine gezielte Bildung von Gly–Ala. Auch Ala–Gly und weitere Verknüpfungen sind denkbar.</p>
<p>Die Bilder in A sind eine formale Pfeilübung. Die Protonenübertragung kann über weitere Teilchen vermittelt und mit dem Wasserabgang gekoppelt sein. Das Hilfsbild mit –OH₂⁺ zeigt die Elektronenbilanz unmittelbar vor dem Abgang, keine nachgewiesene langlebige Zwischenstufe.</p></details>
<details><summary>Wie weit trägt der Vergleich mit dem Ribosom?</summary>
<p>Im Modellversuch B aus A08-09 ist die Carboxygruppe des Glycins bereits als Ester aktiviert. Wir betrachten gezielt die Verknüpfung mit der freien Aminogruppe des Alanins. Die Auswahl der Reaktionspartner, Schutzgruppen und weitere Säure-Base-Gleichgewichte bleiben ausgeblendet. Ein einfacher Ester ist nicht automatisch ein aktivierter Ester.</p>
<p>Die Zeichnungen in B trennen die Elektronenbilanz der Bindungsänderungen von der Protonenübertragung. Je nach Abgangsgruppe, Lösungsmittel und beteiligten Basen können Protonen früher oder über weitere Teilchen übertragen werden. Das gezeichnete Ionenpaar ist eine formale Zwischenansicht. Die Darstellung legt keinen eindeutigen zeitlichen Ablauf fest.</p>
<p>Am Ribosom ist die wachsende Kette über eine Esterbindung an tRNA gebunden. Der nächste Baustein wird ebenfalls an tRNA herangeführt. Die genaue Protonenübertragung im Ribosom lässt sich aus dieser Modellreaktion nicht ableiten.</p></details>
</div>`;

const $=id=>root.getElementById(id),all=s=>[...root.querySelectorAll(s)];
const ester=[
 {species:'Aktivierter Ester + Alanin',state:'Ausgangsstoffe',title:'Wer greift wen an?',
 material:'B1 · Zwei Befunde',data:'Beim Mischen von Glycin und Alanin in Wasser ist zunächst kein Peptid nachweisbar. Mit einem aktivierten Glycinester X–C(=O)–OR und reaktionsfähigem H₂N–Y entsteht im Modell Gly–Ala. Die C=O-Bindung ist polar. Das O zieht Elektronendichte an.',
 ask:'Ergänze die beiden Elektronenpaarpfeile. Wähle jeweils das Ziel. Das Carbonyl-C darf dabei sein Oktett nicht überschreiten.',
 pairs:[
 ['Freies Elektronenpaar des Amino-N',['Carbonyl-O','Carbonyl-C','Ester-O'],1,['Das Carbonyl-O trägt eine negative Partialladung. Wo fehlt Elektronendichte?','Das freie Paar bildet die neue C–N-Bindung. Das N wirkt als Nucleophil.','Das Ester-O ist bereits elektronenreich. Suche das positiv polarisierte Atom der C=O-Gruppe.']],
 ['π-Elektronenpaar der C=O-Bindung',['Zum Carbonyl-O','Zum N','Zum C'],0,['Das O erhält ein weiteres freies Elektronenpaar. Aus C=O wird C–O⁻.','Das N bildet gerade eine vierte Bindung. Verfolge die Elektronen der polaren Doppelbindung.','Das C erhält bereits das Elektronenpaar des N. Ein zusätzliches freies Paar würde sein Oktett überschreiten.']]],
 hint:'Das Carbonyl-C ist partiell positiv. Zeichne einen Pfeil vom freien Paar des N zu diesem C. Welche Bindung muss gleichzeitig ihre Bindungsordnung ändern?',
 explain:'In der entstehenden Zwischenstufe besitzt das N vier Bindungen und trägt die Formalladung +1. Das frühere Carbonyl-O trägt −1. Die Summe bleibt null. Betrachte die neue Anordnung im nächsten Bild.',next:'Zwischenstufe →'},
 {species:'Tetraedrische Zwischenstufe',state:'Vier Bindungen am C',title:'Wie entsteht C=O erneut?',
 material:'B2 · Die Abgangsgruppe',data:'Der zentrale Kohlenstoff ist jetzt über vier Einfachbindungen verknüpft. Beim aktivierten Ester kann die Gruppe –OR die Bindungselektronen mitnehmen. Die neu entstandene C–N-Bindung soll erhalten bleiben.',
 ask:'Stelle mit zwei Pfeilen die Carbonylgruppe wieder her. Überlege, welche Bindung dafür gelöst werden muss.',
 pairs:[
 ['Freies Elektronenpaar am O⁻',['In die C–N-Bindung','Zum Ester-O','In die C–O-Bindung'],2,['Eine C=N-Bindung würde hier zu fünf Bindungen am N führen.','Zwischen den O-Atomen entsteht keine Bindung. Wo gehörte das Paar vor dem Angriff hin?','Das zusätzliche Elektronenpaar bildet wieder die π-Bindung zwischen C und O.']],
 ['Elektronenpaar der Bindung C–OR',['Zum O der OR-Gruppe','Zum Carbonyl-C','Zum N'],0,['Die Gruppe geht in dieser formalen Darstellung als RO⁻ ab.','Das C besitzt nach Rückbildung der Doppelbindung bereits vier Bindungseinheiten.','Das N bleibt an das Carbonyl-C gebunden. Beachte den Hinweis zur Abgangsgruppe.']]],
 hint:'Am oberen O ist ein freies Paar markiert. Verfolge das zweite Paar aus der Bindung des C zum unteren O.',
 explain:'Nach dem Abgang ist das Carbonyl-C an N gebunden. Die OR-Gruppe hat sich gelöst. Diesen Austausch nennt man nucleophile Acylsubstitution. Die Protonenbilanz fehlt noch.',next:'Proton zuordnen →'},
 {species:'Formale Ionenbilanz',state:'Protonenübertragung',title:'Wohin geht das Proton?',
 material:'B3 · Ladungen ausgleichen',data:'Das positiv geladene N trägt zwei H-Atome. In der neutralen Peptidgruppe –C(=O)–NH– trägt es nur eines. Das abgetrennte RO⁻ kann ein Proton aufnehmen. Das Bild fasst mögliche Protonentransporte über weitere Teilchen zusammen.',
 ask:'Ergänze die Protonenübertragung. Folge den Elektronenpaaren und achte darauf, dass H nur eine Bindung hat.',
 pairs:[
 ['Freies Elektronenpaar des RO⁻',['Zum Carbonyl-O','Zum unteren H am N','Zum N'],1,['Das obere O ist Teil der fertigen Carbonylgruppe. Welches Atom kann als Proton übertragen werden?','Das O bildet mit dem übertragenen H die O–H-Bindung.','Das N mit vier Bindungen kann kein fünftes Bindungspaar aufnehmen.']],
 ['Elektronenpaar der unteren N–H-Bindung',['Zum H','Zum O von RO⁻','Zum N'],2,['Das H hat in der neuen O–H-Bindung bereits ein Elektronenpaar.','Das O stellt selbst ein Paar für die neue O–H-Bindung bereit.','Das Paar bleibt beim N. Es hat nun drei Bindungen und ein freies Elektronenpaar.']]],
 hint:'Ein Proton nimmt das bisherige Bindungspaar nicht mit. Suche das Atom, das nach Abgabe des Protons wieder neutral ist.',
 explain:'Das Amid-N wird neutral. Aus RO⁻ entsteht ROH. Die Protonenübertragung ist hier als formale Teilbilanz zusammengefasst. Sie kann auch während anderer Schritte erfolgen.',next:'Produkte prüfen →'},
 {species:'Gly–Ala + ROH',state:'Nettogleichung',title:'Was ändert die Aktivierung?',
 material:'B4 · Übertragung am Ribosom',data:'Die wachsende Peptidkette ist über eine Esterbindung an eine tRNA gebunden. Die Aminogruppe des nächsten, an eine zweite tRNA gebundenen Bausteins übernimmt die Kette. Vergleiche die Rolle der ersten tRNA mit der Gruppe –OR.',
 ask:'Beurteile die beiden Fälle mithilfe der Edukte. Begründe deine Entscheidung zunächst selbst und wähle anschließend eine Antwort.',
 pairs:[
 ['Warum entsteht hier ROH?',['Wasser verdunstet.','–OR wird ersetzt und protoniert.','Die Peptidbindung zerfällt.'],1,['Verfolge das an R gebundene O. Es war schon im Ester vorhanden.','Genau. Die Bilanz freier Aminosäuren ergibt H₂O. Im aktivierten Ester steht –OR anstelle von –OH.','Im Produkt ist die neue C–N-Bindung vorhanden. Welche Gruppe fehlt am Carbonyl-C?']],
 ['Was wird bei der Kettenübertragung frei?',['Die bisherige Träger-tRNA','Ein Wassermolekül','Die verlängerte Kette ohne tRNA'],0,['Die bisherige Träger-tRNA erhält ihre freie OH-Gruppe zurück. Die verlängerte Kette bleibt an die zweite tRNA gebunden.','Die Kette war zuvor als Ester an tRNA gebunden. Welche Gruppe nimmt die Stelle von –OR ein?','Der nächste Baustein bringt seine eigene tRNA mit. Diese Bindung bleibt zunächst erhalten.']]],
 hint:'Vergleiche, was vor der Reaktion am Carbonyl-C sitzt. Bei der freien Säure ist es –OH, beim aktivierten Ester –OR und am Ribosom eine über O gebundene tRNA.',
 explain:'Gute Begründung im Abiturstil · Die Stoffbilanz hängt von den Ausgangsstoffen ab. Die formale Kondensation zweier freier Aminosäuren liefert H₂O. Beim aktivierten Ester geht die OR-Gruppe ab und erhält formal ein Proton. Am Ribosom wird entsprechend die bisherige Träger-tRNA frei. Die zweite tRNA und die Auswahl der Sequenz fehlen im Estermodell.',next:'Noch einmal ↺'}
];
const direct=[
 {species:'Glycin + Alanin',state:'Ungeladene Bilanzformeln',title:'Wo entsteht die C–N-Bindung?',
 material:'A1 · Ausgangslage',data:'Bei Raumtemperatur ist nach dem Mischen von Glycin und Alanin in Wasser zunächst kein Peptid nachweisbar. Die Zeichnung nimmt für die Pfeilaufgabe an, dass –COOH und –NH₂ reaktionsfähig vorliegen. Das O der C=O-Gruppe zieht Elektronendichte an.',
 ask:'Übertrage dein Wissen über die Veresterung. Diesmal liefert das N einer Aminogruppe das freie Elektronenpaar. Wähle für beide Pfeile das Ziel.',
 pairs:[
 ['Freies Elektronenpaar des Amino-N',['Carbonyl-O','Carbonyl-C','O der OH-Gruppe'],1,['Am Carbonyl-O liegt bereits eine negative Partialladung. Wo fehlt Elektronendichte?','Das partiell positive Carbonyl-C ist das Ziel. Das Amino-N greift als Nucleophil an.','Die neue Bindung im Dipeptid verknüpft C mit N. Welches C trägt eine positive Partialladung?']],
 ['π-Elektronenpaar der C=O-Bindung',['Zum Carbonyl-O','Zum N','Zum C'],0,['Das O erhält ein weiteres freies Paar. Es entsteht formal C–O⁻.','Das N bildet gerade eine vierte Bindung. Prüfe sein Oktett.','Das C erhält bereits das Elektronenpaar des N. Sein Oktett darf nicht überschritten werden.']]],
 hint:'Bei der Veresterung greift ein Alkohol mit einem freien Paar am O an. Suche hier zuerst das angreifende Atom und dann den positiv polarisierten Bindungspartner.',
 explain:'In der folgenden Zeichnung ist das C mit vier Atomen einfach verbunden. Am O erscheint eine negative, am N eine positive Formalladung. Solche Ladungen helfen dir, die Elektronen zu zählen.',next:'Proton zuordnen →'},
 {species:'Nach der Addition',state:'Tetraedrische Anordnung am C',title:'Wie kann Wasser entstehen?',
 material:'A2 · Eine schlechte Abgangsgruppe',data:'Würde die untere OH-Gruppe das Bindungspaar direkt mitnehmen, entstünde OH⁻. Dieses stark basische Ion ist eine schlechte Abgangsgruppe. Nach Aufnahme eines Protons kann stattdessen neutrales H₂O abgehen.',
 ask:'Ordne dem unteren O formal ein Proton vom N zu. Die Pfeile fassen eine mögliche Vermittlung durch weitere Teilchen zusammen.',
 pairs:[
 ['Freies Elektronenpaar am unteren O',['Zum Carbonyl-C','Zum unteren H am N','Zum N'],1,['Das C hat bereits vier Einfachbindungen. Suche das übertragbare Proton.','Das O bildet mit diesem H die zweite O–H-Bindung des späteren Wassers.','Das N ist vierfach gebunden. Die neue Bindung soll zum H führen.']],
 ['Elektronenpaar der unteren N–H-Bindung',['Zum H','Zum unteren O','Zum N'],2,['Übertragen wird ein Proton. Das bisherige Bindungspaar bleibt zurück.','Das O liefert bereits das Paar für die neue O–H-Bindung.','Das Paar bleibt am N. Mit drei Bindungen und einem freien Paar ist das N wieder neutral.']]],
 hint:'Das H hat vor und nach der Übertragung jeweils nur eine Bindung. Ein Pfeil zeigt zum H, der andere beginnt an der bisherigen N–H-Bindung.',
 explain:'Denke Protonenübertragung und Wasserabgang zusammen. Im nächsten Hilfsbild zeichnen wir –OH₂⁺ noch am C ein, damit du das abgehende Bindungspaar verfolgen kannst. Das Bild belegt keine isolierbare Zwischenstufe.',next:'Wasser abspalten →'},
 {species:'Wasserabgang',state:'Formales Hilfsbild',title:'Welches O bleibt im Peptid?',
 material:'A3 · Zwei Änderungen am selben C',data:'Das untere O ist an zwei H und noch an C gebunden. Mit drei Bindungen trägt es die Formalladung +1. Oben sitzt O⁻. Die Zeichnung trennt die Protonenübertragung gedanklich vom Abgang des Wassers.',
 ask:'Stelle die Carbonylgruppe wieder her und löse gleichzeitig die Bindung zur Abgangsgruppe. Prüfe die Ladungen im Produkt.',
 pairs:[
 ['Freies Elektronenpaar des oberen O⁻',['Zum N','Zum unteren O','In die obere C–O-Bindung'],2,['Die Peptidbindung ist bereits entstanden. Welche Doppelbindung muss zurückkehren?','Die beiden O-Atome bilden keine O–O-Bindung.','Das Elektronenpaar bildet wieder die π-Bindung. Das obere O bleibt im Dipeptid.']],
 ['Elektronenpaar zwischen C und dem unteren O',['Zum unteren O','Zum Carbonyl-C','Zum oberen O'],0,['Das O der Gruppe –OH₂⁺ nimmt das Bindungspaar mit. Es geht als neutrales H₂O ab.','Das C hat nach der Rückbildung von C=O sein Oktett erreicht.','Das obere O nutzt bereits sein freies Paar für die Doppelbindung. Welches O verliert eine Bindung?']]],
 hint:'Das obere O bildet die Doppelbindung zurück. Die Gruppe –OH₂⁺ braucht das Elektronenpaar der bisherigen C–O-Bindung, um als neutrales Wasser abzugehen.',
 explain:'Die Bilanz stimmt. Das untere O hat im Wasser zwei Bindungen. Das obere O ist wieder doppelt an C gebunden. Die neue C–N-Bindung bleibt erhalten.',next:'Bilanz prüfen →'},
 {species:'Gly–Ala + H₂O',state:'Formale Kondensation',title:'Warum genügt Mischen nicht?',
 material:'A4 · Modell und Beobachtung',data:'In Wasser liegen Glycin und Alanin nahe dem Neutralpunkt überwiegend als Zwitterionen vor. Bei stark saurem pH ist die Aminogruppe weitgehend protoniert. Die direkte Amidbildung einfacher Carbonsäuren und Amine kann Wärme und Wasserentzug erfordern. Für eine gezielte Peptidsynthese spielen auch Aktivierung und Selektivität eine Rolle.',
 ask:'Die Gleichung ist ausgeglichen. Kannst du daraus ableiten, dass Gly–Ala beim Mischen in Wasser schnell entsteht?',
 pairs:[
 ['Was folgt aus der Gleichung?',['Eine schnelle Reaktion','Die Stoffmengenbilanz','Nur Gly–Ala kann entstehen'],1,['Aus der Gleichung folgt keine Geschwindigkeit. Vergleiche mit dem Befund aus A1.','Genau. Ein Molekül Wasser pro gebildeter Peptidbindung stimmt als formale Bilanz.','Die Gleichung zeigt eine mögliche Reihenfolge. Weshalb sollte gezielt nur diese Verknüpfung entstehen?']],
 ['Warum hilft starkes Ansäuern allein nicht?',['–NH₃⁺ hat kein freies Elektronenpaar.','–NH₃⁺ ist ein stärkeres Nucleophil.','H₂O kann nie abgehen.'],0,['Das Amino-N hat dann vier Bindungen. Es kann kein freies Paar für den Angriff bereitstellen.','Zähle die Bindungen des protonierten N. Wo wäre das freie Paar?','Eine protonierte OH-Gruppe kann als Wasser abgehen. Betrachte die Wirkung der Säure auf das N.']]],
 hint:'Vergleiche –NH₂ und –NH₃⁺. Welche Form besitzt das Elektronenpaar für den ersten Pfeil? Welche Aussage zur Reaktionsdauer steht in einer Reaktionsgleichung?',
 explain:'Die Bilanz macht das Wasser verständlich. Sie erklärt weder die Geschwindigkeit noch eine gezielte Verknüpfung. Bei einem aktivierten Ester sitzt –OR anstelle von –OH am Carbonyl-C. Sage voraus, welche Gruppe nun abgeht.',next:'Weiter zu B →'}
];
const flags=()=>({picks:direct.map(()=>[-1,-1]),reveals:direct.map(()=>false),step:0});
const work=[flags(),flags()];
let route=0,steps=direct,step=0,picks=work[0].picks,reveals=work[0].reveals,hint=false;
const gold='#ffd17e',blue='#8ee4ff',white='#f3fcfb',mint='#84ebc2',muted='#c0dbdf';
const textAt=(x,y,text,size=32,color=white)=>'<text x="'+x+'" y="'+(y+.34*size)+'" fill="'+color+'" text-anchor="middle" font-size="'+size+'" font-weight="650">'+text+'</text>';
const line=(x,y,u,v,col=white,w=3)=>'<path d="M'+x+' '+y+' L'+u+' '+v+'" stroke="'+col+'" fill="none" stroke-width="'+w+'" stroke-linecap="round"/>';
const pair=(x,y,c,vertical=false)=>[-1,1].map(k=>'<circle cx="'+(x+(vertical?0:k*5))+'" cy="'+(y+(vertical?k*5:0))+'" r="3.1" fill="'+c+'"/>').join('');
const charge=(x,y,s)=>textAt(x+22,y-18,s,24,mint);
const paths=[
 ['M394 162 Q310 77 218 159','M189 116 Q119 103 170 62'],
 ['M210 59 Q151 72 226 119','M238 218 Q309 228 261 272'],
 ['M267 274 Q309 317 359 279','M381 219 Q439 203 403 173']
];
let arrowTimer;
function arrow(d,color){
 return '<g><path class="curved" d="'+d+'" stroke="'+color+'" stroke-width="4" stroke-linecap="round" fill="none"/><path class="tip" fill="'+color+'" d="M3 0L-13 -8L-10 0L-13 8Z"/></g>'
}
function trace(animate){
 clearTimeout(arrowTimer);
 const curves=all('#mol .curved').map(p=>[p,p.nextElementSibling,p.getTotalLength()]);
 if(!curves.length)return;
 const start=performance.now(),motion=animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
 function tick(){
  const f=motion?Math.min(1,(performance.now()-start)/1150):1;
  for(const [p,tip,length] of curves){
   const dist=length*(1-Math.pow(1-f,2));
   const b=p.getPointAtLength(dist),a=p.getPointAtLength(Math.max(0,dist-3));
   p.style.strokeDasharray=length+' '+length;
   p.style.strokeDashoffset=String(length-dist);
   tip.setAttribute('transform','translate('+b.x+' '+b.y+') rotate('+Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI+')');
   tip.style.opacity=dist>12?'1':'0';
  }
  if(f<1)arrowTimer=setTimeout(tick,20);
 }
 tick()
}
function draw(animate=false){
 const x=step===0?194:238,n=step===0?422:381,y=165,h=274,o=58;
 const acid=route===0,prot=acid?1:2,elim=acid?2:1,after=step===3;
 let s='<defs><pattern id="grid" width="23" height="23" patternUnits="userSpaceOnUse"><path d="M23 0H0V23" fill="none" stroke="#abd3e0" opacity=".12"/></pattern></defs><rect width="610" height="345" fill="url(#grid)"/>';
 const atom=(a,b,k,c)=>textAt(a,b,k,34,c);
 s+=atom(x-114,y,'X',muted)+line(x-89,y,x-26,y)+atom(x,y,'C')+atom(x,o,'O');
 if(step>0&&step<=elim){
  s+=line(x,o+24,x,y-24)+charge(x,o,'−')+pair(x-26,o,step===elim?gold:white,true);
 }else for(let d of [-5,5])s+=line(x+d,o+24,x+d,y-24);
 if(step===0)s+=textAt(x+34,y+19,'δ+',21,mint)+textAt(x+36,o-6,'δ−',21,mint);
 if(step>0)s+=line(x+26,y,n-24,y,mint,5);
 else s+=textAt(306,165,'+',35,muted);
 s+=atom(n,y,'N')+atom(n+114,y,'Y',muted)+line(n+26,y,n+89,y)+atom(n,o,'H')+line(n,o+24,n,y-24);
 if(!step)s+=pair(n-26,y,gold,true);
 if(step>0&&step<=prot)s+=charge(n,y,'+');
 if(step>prot)s+=pair(n,y+25,mint);
 s+=atom(x-114,h,acid?'H':'R',acid?white:muted)+line(x-89,h,x-26,h)+atom(x,h,'O');
 if(step<=elim)s+=line(x,y+24,x,h-24);
 if(!acid&&step===2)s+=charge(x-2,h,'−');
 if(step===prot)s+=pair(x+26,h,gold,true);
 if(acid&&step===2)s+=textAt(x-24,h-22,'+',25,mint);
 if(step<=prot)s+=line(n,y+24,n,h-24)+atom(n,h,'H');
 else s+=line(x+24,h,x+79,h)+atom(x+103,h,'H',gold);
 if(step>elim)s+=textAt(73,274,'+',32,muted);
 if(after)s+=textAt(465,276,acid?'Wasser · H₂O':'Nebenprodukt ROH',21,gold);
 if(step<3){
  const show=picks[step].map((p,i)=>reveals[step]||p===steps[step].pairs[i][2]);
  const k=step===0?0:step===prot?2:1;
  show.forEach((v,i)=>{if(v)s+=arrow(paths[k][i],i?blue:gold)});
 }
 $('mol').innerHTML=s;trace(animate);
 const structures=acid?['X–C(=O)–OH und H₂N–Y.','X–C(O⁻)(OH)–NH₂⁺–Y.','Hilfsbild X–C(O⁻)(OH₂⁺)–NH–Y.','X–C(=O)–NH–Y und H₂O.']:['X–C(=O)–OR und H₂N–Y.','C ist einfach an X, O minus, OR und N plus mit zwei H und Y gebunden.','X–C(=O)–NH₂⁺–Y und RO⁻.','X–C(=O)–NH–Y und ROH.'];
 $('mol').setAttribute('aria-label',steps[step].species+'. '+structures[step]);
}
function complete(){return picks[step].every((v,i)=>v===steps[step].pairs[i][2])}
function update(animate=false){
 const cur=steps[step],done=complete();
 cur.pairs.forEach(([q,options,correct,answers],i)=>{
  const pick=reveals[step]?correct:picks[step][i],wrong=pick!==correct&&pick!==-1;
  all('[data-q="'+i+'"]').forEach((el,k)=>{el.setAttribute('aria-pressed',String(pick===k));el.classList.toggle('bad',wrong&&pick===k)});
  $('feed'+i).textContent=pick!==-1?answers[pick]:'';
  $('feed'+i).classList.toggle('bad',wrong);
 });
 $('hint').textContent=hint?'Hinweis ausblenden':'Hinweis';
 $('arrows').textContent=step===3?'Musterlösung':done||reveals[step]?'Pfeile wiederholen':'Pfeile zeigen';
 $('explain').hidden=!(hint||reveals[step]||done);
 $('explain').textContent=hint?cur.hint:(reveals[step]&&!done?'Lösung · ':'')+cur.explain;
 $('next').disabled=!done&&!reveals[step]&&step<3;
 draw(animate)
}
function render(){
 const cur=steps[step];hint=false;
 all('[data-route]').forEach((el,k)=>el.setAttribute('aria-pressed',String(k===route)));
 $('rest').hidden=route===0;
 $('guard').textContent=route?'B · Im aktivierten Ester sitzt –OR anstelle von –OH am Carbonyl-C. Der Rest R ist so gewählt, dass die Gruppe leichter abgeht. Was entsteht jetzt neben dem Peptid?':'A · Die Pfeile zeigen im Modell, wie Wasser abgehen könnte. Beim Mischen in Wasser entsteht bei Raumtemperatur kaum Gly–Ala.';
 const labels=route?['Angriff','Abgang','Proton','Transfer']:['Angriff','Proton','Abgang','Bilanz'];
 all('[data-step]').forEach((el,k)=>el.innerHTML='<b>'+(k+1)+'</b>'+labels[k]);
 all('[data-step]').forEach((el,k)=>{if(k===step)el.setAttribute('aria-current','step');else el.removeAttribute('aria-current')});
 $('equation').hidden=step!==3;
 $('equation').innerHTML=route?'X–C(=O)–OR + H₂N–Y <wbr>→ X–C(=O)–NH–Y + <strong>ROH</strong>':'X–C(=O)–OH + H₂N–Y <wbr>→ X–C(=O)–NH–Y + <strong>H₂O</strong>';
 $('materialTitle').textContent=cur.material;$('data').textContent=cur.data;
 $('num').textContent=(route?'B':'A')+' · '+(step<3?'Pfeilaufgabe '+(step+1)+' von 3':route?'Materialgestützter Transfer':'Modell und Wirklichkeit');
 for(const key of ['species','state','title','ask','next'])$(key).textContent=cur[key];
 $('previous').disabled=step===0&&route===0;
 $('pairs').innerHTML=cur.pairs.map(([q,options],i)=>'<div class="pair"><p><strong>'+(i+1)+' · </strong>'+q+'</p><div class="row">'+options.map((opt,k)=>'<button data-q="'+i+'" data-i="'+k+'">'+opt+'</button>').join('')+'</div><div class="feedback" role="status" id="feed'+i+'"></div></div>').join('');
 all('.legend span').forEach((el,i)=>el.hidden=step===3&&i<2);
 update()
}
function focusModel(){if(root.querySelector('.grid').getBoundingClientRect().top<0||matchMedia('(max-width:820px)').matches)root.querySelector('.grid').scrollIntoView()}
function go(i){step=i;render();focusModel()}
function switchRoute(index){
 work[route].step=step;route=index;steps=route?ester:direct;
 ({step,picks,reveals}=work[route]);render();
 root.querySelector('.routes').scrollIntoView({block:'nearest'});
}
function reset(){
 work[0]=flags();work[1]=flags();route=0;step=0;switchRoute(0);root.host.scrollIntoView({block:'start'})
}
all('[data-route]').forEach(b=>b.onclick=()=>switchRoute(+b.dataset.route));
$('pairs').onclick=e=>{
 const b=e.target.closest('button');if(!b)return;
 const i=+b.dataset.q,k=+b.dataset.i;
 picks[step][i]=k;hint=false;reveals[step]=false;
 update(k===steps[step].pairs[i][2])
};
$('hint').onclick=()=>{hint=!hint;update()};
$('arrows').onclick=()=>{reveals[step]=true;hint=false;update(true);if(step<3)focusModel()};
$('previous').onclick=()=>{if(!step&&route){switchRoute(0);go(3)}else go(Math.max(0,step-1))};
$('next').onclick=()=>{
 if(step<3)go(step+1);
 else if(route)reset();
 else {switchRoute(1);go(0);root.querySelector('.routes').scrollIntoView()}
};
$('startOver').onclick=reset;
all('[data-step]').forEach(b=>b.onclick=()=>go(+b.dataset.step));

render();
const panel=this.closest('details');
const onToggle=()=>{if(panel.open)draw();else clearTimeout(arrowTimer)};
panel?.addEventListener('toggle',onToggle);
this.cleanup=()=>{clearTimeout(arrowTimer);panel?.removeEventListener('toggle',onToggle)};
}
disconnectedCallback(){this.cleanup?.()}
});
