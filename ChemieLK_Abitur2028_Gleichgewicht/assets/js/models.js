const format = (v, d = 2) => Number(v).toLocaleString('de-DE', { maximumFractionDigits: d });
function diagram(series, { xlabel, ylabel, xmax, ymax, ticks = 4, marker = null, xmin = 0, marks = [], dark = false }) {
    const [W, H, L, R, T, B] = dark ? [365, 207, 48, 328, 24, 160] : [480, 274, 60, 454, 36, 220];
    const x = v => L + (v - xmin) / (xmax - xmin) * (R - L), y = v => B - v / ymax * (B - T);
    const fg = dark ? '#efefe2' : '#435e55', grid = dark ? '#48666b' : '#d9e2da', colors = dark ? ['#9ce7ce', '#f9c271', '#b5bded'] : ['#19705d', '#a54b20', '#4e5894'];
    const label = (a, b, t, align = 'middle', size = dark ? 13 : 12) => '<text x="' + a + '" y="' + b + '" text-anchor="' + align + '" font-size="' + size + '" fill="' + fg + '">' + escapeText(t) + '</text>';
    let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + escapeText(ylabel + ' über ' + xlabel + '. ' + series.map(a => a.name).join(', ')) + '" xmlns="http://www.w3.org/2000/svg" font-family="' + (dark ? 'Arial' : 'system-ui, sans-serif') + '">';
    for (let j = 0; j <= ticks; j++) {
        const yy = y(ymax * j / ticks), xx = x(xmin + (xmax - xmin) * j / ticks);
        s += '<path stroke="' + grid + '" stroke-width=".8" d="M' + L + ' ' + yy + 'H' + R + ' M' + xx + ' ' + T + 'V' + B + '"/>' + label(L - 7, yy + 4, format(ymax * j / ticks, 3), 'end') + label(xx, B + (dark ? 21 : 19), format(xmin + (xmax - xmin) * j / ticks, 1));
    }
    s += dark
        ? label(9, T - 8, ylabel, 'start') + label((L + R) / 2, B + 40, xlabel)
        : label(L, T - 12, ylabel, 'start', 13) + label(R, B + 41, xlabel, 'end', 13);
    if (marker !== null)
        s += '<path d="M' + x(marker) + ' ' + T + 'V' + B + '" stroke="' + fg + '" stroke-dasharray="2 5"/>';
    series.forEach((a, i) => {
        const points = a.xy.map(([xx, yy]) => x(xx).toFixed(2) + ',' + y(yy).toFixed(2)).join(' ');
        s += '<polyline points="' + points + '" stroke="' + colors[i % 3] + '" fill="none" stroke-width="' + (dark ? 2.8 : 3.6) + '" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="' + ((dark ? ['none', '6 3', '2 4'] : ['none', '9 5', '2 4'])[i % 3]) + '"/>';
    });
    marks.forEach(([xx, yy, title]) => s += '<circle cx="' + x(xx) + '" cy="' + y(yy) + '" r="5" fill="' + fg + '" stroke="#fff" stroke-width="2"/>' + (title ? label(x(xx) + 8, y(yy) - 8, title, 'start') : ''));
    return s + '</svg>';
}
function heroDiagram() {
    const pts = Array.from({ length: 81 }, (_, i) => {
        const t = i / 8, b = .7 * (1 - Math.exp(-t * .66));
        return [t, b];
    });
    return '<figure class="hero-figure">' + diagram([
        { name: 'B', xy: pts },
        { name: 'A', xy: pts.map(([x, v]) => [x, 1 - v]) }
    ], { xlabel: 'Zeit / Modelleinheiten', ylabel: 'c / (mol/L)', xmax: 10, ymax: 1, ticks: 4, dark: true }) + '<figcaption>Modell A ⇌ B. Produkt B (durchgezogen) und Edukt A (gestrichelt) nähern sich konstanten Konzentrationen.</figcaption></figure>';
}
function flowDiagram(pass = 1) {
    // One feed portion, 20 % N₂ conversion per pass and complete NH₃ separation.
    const inlet = pass === 1 ? 100 : 80;
    const remainder = inlet * .8, product = inlet * .4;
    const feed = pass === 1 ? 'Frischgas' : 'Rückgas aus Umlauf 1';
    const incoming = inlet + ' mol N₂ + ' + (3*inlet) + ' mol H₂';
    const outgoing = remainder + ' mol N₂ + ' + (3*remainder) + ' mol H₂';
    return `<svg class="flow-svg" viewBox="0 0 460 216" role="img"
        aria-label="Umlauf ${pass}. ${feed}: ${incoming}. Abgetrennt: ${product} mol NH₃. Rückgas: ${outgoing}.">
        <defs><marker id="fl-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#397263"/></marker></defs>
        <g fill="none" stroke="#397263" stroke-width="2.5" marker-end="url(#fl-arrow)">
            <path d="M43 48V80"/><path d="M112 103H152"/><path d="M271 103h34"/>
            <path d="M382 125v32H43v-28"/><path d="M405 82V48"/>
        </g>
        <g fill="#e3eee4" stroke="#6c9480"><rect x="4" y="84" width="108" height="38" rx="5"/><rect x="156" y="84" width="116" height="38" rx="5"/><rect x="310" y="84" width="145" height="38" rx="5"/></g>
        <g font-family="system-ui,sans-serif" font-size="16" text-anchor="middle" fill="#183d36">
            <text x="12" y="17" text-anchor="start">${feed}</text><text x="12" y="38" text-anchor="start">${incoming}</text>
            <text x="57" y="109">Verdichter</text><text x="214" y="109">Reaktor · Fe</text><text x="382" y="109">Kühler / Abscheider</text>
            <text x="405" y="17">NH₃ flüssig</text><text x="405" y="38">${product} mol</text>
            <text x="223" y="183">Rückgas für den nächsten Umlauf</text><text x="223" y="204">${outgoing}</text>
        </g></svg>`;
}
const shiftOptions = [
    ['NO₂ zugeben', .2, 0, 1, 5, 'Nur c(NO₂) springt nach oben. Anschließend wird netto Dimer gebildet.'],
    ['N₂O₄ zugeben', 0, .15, 1, 5, 'Nur c(N₂O₄) springt nach oben. Anschließend zerfällt ein Teil des Dimers.'],
    ['NO₂ entnehmen', -.12, 0, 1, 5, 'c(NO₂) sinkt schlagartig. Ein Teil des Dimers zerfällt und liefert neues NO₂.'],
    ['N₂O₄ entnehmen', 0, -.12, 1, 5, 'c(N₂O₄) sinkt schlagartig. Danach wird Dimer nachgebildet.'],
    ['Volumen halbieren', 0, 0, 2, 5, 'Bei gleicher Stoffmenge verdoppeln sich beide Konzentrationen sofort. Danach begünstigt die Kompression die Dimerbildung.'],
    ['Volumen verdoppeln', 0, 0, .5, 5, 'Beide Konzentrationen halbieren sich sofort. Danach wird durch Dimerzerfall die Seite mit mehr Gasteilchen begünstigt.'],
    ['Temperatur erhöhen', 0, 0, 1, 2, 'Bei festem Volumen gibt es keinen Konzentrationssprung. Die endotherme Rückreaktion wird begünstigt. Kc sinkt.'],
    ['Temperatur senken', 0, 0, 1, 9, 'Bei festem Volumen gibt es keinen Konzentrationssprung. Die exotherme Dimerbildung wird begünstigt. Kc steigt.'],
    ['Katalysator zugeben', 0, 0, 1, 5, 'Beide Richtungen beschleunigen sich gleich stark. Die Konzentrationen bleiben auf dem ursprünglichen Plateau.']
];
function shiftCurve(i) {
    const [, da, db, f, K] = shiftOptions[i];
    let a = .2 * f + da, b = .2 * f + db;
    const curves = [
        { name: 'NO₂ · durchgezogen', xy: [[0, .2], [2, .2], [2, a]] },
        { name: 'N₂O₄ · gestrichelt', xy: [[0, .2], [2, .2], [2, b]] }
    ];
    const kh = i === 6 ? 3 : i === 7 ? .8 : i === 8 ? 4 : 1.5, kr = kh / K;
    for (let step = 1; step <= 2400; step++) {
        const d = (kh * a * a - kr * b) * .005;
        a -= 2 * d;
        b += d;
        if (step % 30 === 0) {
            curves[0].xy.push([2 + step * .005, a]);
            curves[1].xy.push([2 + step * .005, b]);
        }
    }
    return { curves, a, b, K, forward: kh * a * a, reverse: kr * b };
}
const temperatures = [400, 425, 450, 475, 500], pressures = [100, 150, 200];
const yields = [[36, 30, 24, 19, 15], [46, 39, 33, 27, 22], [53, 46, 39, 33, 27]];
const labSolutions = {
  "ester": "<details class=\"loesungsweg\"><summary>Beobachtung erklären</summary><div><p>Beide Ansätze haben dieselbe Gesamtstoffbilanz. Beim Start mit Säure und Alkohol steigt die Esterkonzentration, beim Start mit Ester und Wasser sinkt sie. Am gemeinsamen Plateau laufen Hin- und Rückreaktion mit gleichen positiven mittleren Raten weiter.</p></div></details>",
  "mwg": "<details class=\"loesungsweg\"><summary>Beobachtung erklären</summary><div><p>Bei 2 NO₂ ⇌ N₂O₄ steht das Produkt N₂O₄ im Zähler. Der Koeffizient 2 wird im Nenner zum Exponenten. Kc = c(N₂O₄)/c(NO₂)² hat in dieser Konzentrationsschreibweise die Einheit L/mol. Wasser geht im homogenen Estergemisch als veränderliche Komponente ein. Die Aktivitäten der beiden reinen Festphasen im Kalkbeispiel sind jeweils eins.</p></div></details>",
  "shift": "<details class=\"loesungsweg\"><summary>Beobachtung erklären</summary><div><p>Beim Halbieren des Volumens verdoppeln sich beide Konzentrationen zunächst. Weil die Eduktkonzentration quadratisch eingeht, fällt der Quotient auf Kc/2. Anschließend bildet sich Dimer. Beim Erwärmen gibt es bei festem Volumen keinen sofortigen Konzentrationssprung. Die endotherme Rückreaktion wird begünstigt und Kc sinkt.</p></div></details>",
  "haber": "<details class=\"loesungsweg\"><summary>Beobachtung erklären</summary><div><p>Bei gleichem T begünstigt höherer Druck die NH₃-Seite mit weniger Gasteilchen. Zugleich erhöht sich im Modell die Anfangsrate. Beim Erwärmen steigt der Anfangsratenindex, während die Gleichgewichtsausbeute der exothermen Synthese sinkt. Lies dazu bei festem Druck zwei Temperaturen auf derselben Kurve ab.</p></div></details>",
  "salz": "<details class=\"loesungsweg\"><summary>Beobachtung erklären</summary><div><p>Am Kristall lösen sich Ionenpaare und lagern sich wieder an. Ausgehend von einer makroskopisch gesättigten Lösung steigt das Ionenprodukt bei Chloridzugabe ohne Volumenänderung zunächst über K_L. AgCl fällt aus. In der kleinen Stichprobe erhöht eine Zugabe bei gleicher Zahl gelöster Ag⁺ die Wahrscheinlichkeit der Anlagerung. Einzelne Löseereignisse bleiben möglich. Die Ereigniszahlen schwanken in einem kleinen Teilchenmodell.</p></div></details>"
};
function labMarkup(id) {
    const head = (title, body) => '<span class="kicker">Modelllabor</span><h3>' + title + '</h3>' + body + (labSolutions[id] || labSolutions.salz);
    if (id === 'ester')
        return head('Das Gleichgewicht von beiden Seiten erreichen', '<p>Starte mit den Edukten und danach mit den Produkten. Vergleiche Konzentrationsverläufe und Raten. Beobachte am Plateau, welche Teilchen weiter reagieren.</p>' + eqn(esterEq) + '<a class="btn primary" href="labor/ester.html">Teilchenlabor öffnen →</a><p class="caption">Zwei Startansätze · Teilchenanimation · zwei Zeitdiagramme</p>');
    if (id === 'mwg')
        return head('Vom Reaktionsschema zum MWG', `
            <label for="m-system">Welches System untersuchst du?</label>
            <select id="m-system">
                <option value="gas">Gasgemisch · Stickstoffdioxid</option>
                <option value="ester">Flüssiges Gemisch · Veresterung</option>
                <option value="solid">Zwei Festphasen und ein Gas · Kalk</option>
            </select>
            <div id="m-gas"><p>Stelle für ${dimerEq} das MWG zusammen. Welche Potenz folgt aus der Zahl vor NO₂?</p><label for="m-num">Stoff im Zähler</label><select id="m-num"><option>NO₂</option><option>N₂O₄</option></select><label for="m-pow">Exponent des anderen Stoffs im Nenner</label><select id="m-pow"><option>1</option><option>2</option><option>3</option></select><div id="m-expr" class="equation"></div><button class="action" id="m-check">Ausdruck prüfen</button> <button class="soft" id="m-reset">Zurücksetzen</button><p id="m-feed" role="status"></p></div>
            <div id="m-phase" aria-live="polite"></div>`);
    if (id === 'shift')
        return head('Einen Eingriff untersuchen', '<p>' + dimerEq + ' · Dimerbildung exotherm. Wähle einen Eingriff und trenne Sprung und Neueinstellung.</p><label for="s-input">Eingriff bei t = 2</label><select id="s-input"><option value="-1">Ohne Eingriff</option>' + shiftOptions.map((a, i) => '<option value="' + i + '">' + a[0] + '</option>').join('') + '</select><div class="lab-plot" id="s-plot"></div><p class="caption">━ NO₂ &nbsp; ┄ N₂O₄ · Modellkurven</p><p id="s-caption" role="status"></p><div id="s-data"></div><button class="soft" id="s-reset">Ausgangszustand zeigen</button>');
    if (id === 'haber')
        return head('Ausbeute und Anfangsrate', '<p>Vergleiche zwei Drücke bei gleicher Temperatur. Verändere dann nur die Temperatur. Wie ändern sich die beiden Ergebnisgrößen?</p><label for="h-temp">Temperatur</label><select id="h-temp">' + temperatures.map(t => '<option>' + t + ' °C</option>').join('') + '</select><label for="h-press">Druck</label><select id="h-press">' + pressures.map(p => '<option>' + p + ' bar</option>').join('') + '</select><div class="lab-plot" id="h-plot"></div><p class="caption">━ 100 bar &nbsp; ┄ 150 bar &nbsp; ··· 200 bar</p><p id="h-out" role="status"></p><button class="soft" id="h-reset">Zurücksetzen</button><p class="caption">Didaktische Modelldaten für stöchiometrisches Frischgas. Die Ausbeute bezieht sich auf die stöchiometrisch maximal mögliche NH₃-Menge. Die Anfangsrate ist ein relativer Modellindex für die gleiche anfängliche Eduktzusammensetzung. Der Referenzwert 1,00 gilt bei 450 °C und 150 bar.</p>');
    return head('Austausch am Kristall', '<p>Verfolge Ag⁺ und Cl⁻ im gesättigten Modell. Gib Chlorid hinzu und vergleiche die Zahl gelöster Silber-Ionen vor und nach dem Eingriff.</p><div class="lab-plot" id="salt-scene"></div><div class="button-row"><button id="salt-step">Ein Ereignis</button><button id="salt-play" aria-pressed="false">Start</button><button id="salt-add">Chlorid zugeben</button><button id="salt-reset">Zurücksetzen</button></div><p id="salt-label" aria-live="off"></p><p><strong>Welches Ereignis ist wahrscheinlicher?</strong></p><label for="salt-chance">Anlagerung beim nächsten Ereignis</label> <meter id="salt-chance" min="0" max="1"></meter> <span id="salt-percent"></span><p id="salt-ratio"></p><p class="caption">Bei festem Modellvolumen ist das Zahlenprodukt N(Ag⁺) · N(Cl⁻) proportional zum Ionenprodukt. Der Startwert 8 · 8 = 64 steht für die Sättigung. Der Quotient aus Zahlenprodukt und 64 entspricht im Modell Q/K<sub>L</sub>. Er ist dimensionslos.</p><p class="caption">Vereinfachte Teilchenstichprobe. Jedes Ereignis löst oder bindet ein Ionenpaar. Gegenionen des zugesetzten Chlorids sind ausgeblendet. Die kleinen Teilchenzahlen schwanken. Der Kristall liegt am Boden des Becherglases. Der gestrichelte Ring zeigt, in welche Richtung beim letzten Ereignis ein Ionenpaar gewechselt hat.</p>');
}
let labCleanup = () => { };
function initLab(id, $ = x => document.getElementById(x)) {
    if (id === 'ester')
        return;
    if (id === 'mwg') {
        const draw = () => {
            const mon = $('m-num').selectedIndex === 0;
            const exp = $('m-pow').selectedIndex + 1;
            $('m-expr').innerHTML = 'Dein Ausdruck: ' + frac(mon ? 'c(NO₂)' : 'c(N₂O₄)', (mon ? 'c(N₂O₄)' : 'c(NO₂)') + (exp === 1 ? '' : '<sup>' + exp + '</sup>'));
            $('m-feed').textContent = '';
        };
        $('m-num').onchange = $('m-pow').onchange = draw;
        $('m-check').onclick = () => {
            $('m-feed').textContent = $('m-num').selectedIndex !== 1 ? 'Der Zähler enthält das Produkt der geschriebenen Reaktion.' : $('m-pow').selectedIndex !== 1 ? 'Der Koeffizient vor NO₂ bestimmt seinen Exponenten.' : 'Der Ausdruck stimmt. Die Einheit ergibt sich zu L/mol.';
        };
        $('m-reset').onclick = () => {
            $('m-num').selectedIndex = $('m-pow').selectedIndex = 0;
            draw();
        };
        const phaseViews = {
            ester: eqn(esterEq) + eqn('K<sub>c</sub> = ' + frac('c(Ester) · c(Wasser)', 'c(Säure) · c(Alkohol)')) +
                '<p>Alle vier Stoffe bilden eine flüssige Mischphase. Entsteht Ester, wächst auch c(Wasser). Beim Koeffizienten 1 geht jeder Faktor einmal ein.</p>',
            solid: eqn('CaCO₃(s) ⇌ CaO(s) + CO₂(g)') + eqn('K<sub>c</sub> = c(CO₂)') +
                '<p>Reines CaCO₃ und reines CaO haben jeweils die Aktivität eins. Solange beide Festphasen bei gleicher Temperatur vorliegen, verändert zusätzliches CaCO₃ die Gleichgewichtskonzentration des Gases nicht.</p>'
        };
        $('m-system').onchange = () => {
            const system = $('m-system').value;
            $('m-gas').hidden = system !== 'gas';
            $('m-phase').innerHTML = phaseViews[system] || '';
        };
        draw();
        return;
    }
    if (id === 'shift') {
        const draw = () => {
            let i = Number($('s-input').value);
            let r = i < 0 ? null : shiftCurve(i);
            $('s-plot').innerHTML = diagram(r?.curves ?? ['NO₂', 'N₂O₄'].map(name => ({ name, xy: [[0, .2], [14, .2]] })), { xlabel: 'Zeit / Modelleinheiten', ylabel: 'c / (mol/L)', xmax: 14, ymax: .6, marker: r ? 2 : null });
            $('s-caption').textContent = r ? shiftOptions[i][5] + ' Kc bei dieser Temperatur: ' + format(r.K) + ' L/mol.' : 'Beide Konzentrationen liegen bei 0,20 mol/L. Kc = 5,0 L/mol.';
            const stateRow = (label, a, b, K) => [label, format(a, 3), format(b, 3), format(b / (a*a), 3), format(K)];
            const rows = [stateRow('vorher', .2, .2, 5)];
            if (r) rows.push(stateRow('direkt danach', r.curves[0].xy[2][1], r.curves[1].xy[2][1], r.K),
                stateRow('bei t = 14', r.a, r.b, r.K));
            $('s-data').innerHTML = '<details><summary>Werte zum Diagramm</summary><p>Vergleiche den momentanen Quotienten Q<sub>c</sub> = c(N₂O₄)/c(NO₂)² mit dem bei dieser Temperatur geltenden K<sub>c</sub>. Bei Q<sub>c</sub> &lt; K<sub>c</sub> entsteht netto Dimer, bei Q<sub>c</sub> &gt; K<sub>c</sub> zerfällt es.</p>' +
                table(['Zustand', 'c(NO₂)', 'c(N₂O₄)', 'Q<sub>c</sub>', 'K<sub>c</sub>'], rows,
                    'Konzentrationen in mol/L · Quotient und Konstante in L/mol · gerundete Modellwerte') +
                (i === 8 ? '<p>Je Richtung steigt die Modellrate von 0,060 auf 0,160 mol/(L · Modellzeiteinheit). Beide Konzentrationen bleiben zeitlich konstant.</p>' : '') + '</details>';
            wireScrollRegions($('s-data'));
        };
        $('s-input').onchange = draw;
        $('s-reset').onclick = () => {
            $('s-input').value = '-1';
            draw();
        };
        $('s-input').value = '0';
        draw();
        return;
    }
    if (id === 'haber') {
        const pass = $('flow-pass'), duration = $('flow-duration');
        if (pass && duration) {
            pass.onchange = () => {
                const flow = $('flow-diagram');
                flow.innerHTML = flowDiagram(Number(pass.value));
                flow.setAttribute('aria-label', flow.querySelector('svg').getAttribute('aria-label'));
            };
            duration.onchange = () => {
                const minutes = Number(duration.value);
                $('flow-rate').textContent = 'Über beide Umläufe: (40 + 32) mol / ' + minutes + ' min = ' +
                    format(72/minutes) + ' mol/min NH₃. Insgesamt wurden 36 % des ursprünglichen N₂ umgesetzt.';
            };
            duration.onchange();
        }
        const draw = () => {
            const i = $('h-temp').selectedIndex, j = $('h-press').selectedIndex, t = temperatures[i], p = pressures[j], yy = yields[j][i];
            $('h-plot').innerHTML = diagram(yields.map((row, j) => ({ name: pressures[j] + ' bar', xy: row.map((v, i) => [temperatures[i], v]) })), { xlabel: 'Temperatur / °C', ylabel: 'Gleichgewichtsausbeute / %', xmin: 400, xmax: 500, ymax: 60, marks: [[t, yy]] });
            const index = 2 ** ((t - 450) / 50) * (p / 150);
            $('h-out').innerHTML = '<b>' + yy + ' %</b> Gleichgewichtsausbeute · <b>' + format(index, 2) + '</b> relative Anfangsrate.' +
                ' Bei einem Ansatz aus 100 mol N₂ und 300 mol H₂ entspricht das ' + (2*yy) + ' mol NH₃ im Gleichgewicht.';
        };
        $('h-temp').onchange = $('h-press').onchange = draw;
        $('h-reset').onclick = () => {
            $('h-temp').selectedIndex = 2;
            $('h-press').selectedIndex = 1;
            draw();
        };
        $('h-reset').onclick();
        return;
    }
    let silver = 8, extra = 0, solid = 24, events = 0, last = '', timer = 0;
    const saturationRatio = () => silver * (silver + extra) / 64;
    function draw() {
        const chloride = silver + extra;
        const ratio = saturationRatio();
        const probability = ratio / ((solid ? 1 : 0) + ratio);
        $('salt-chance').value = probability;
        $('salt-percent').textContent = format(100 * probability, 1) + ' %';
        const trend = ratio === 1 ? 'Sättigungswert erreicht.' : ratio > 1
            ? 'Übersättigt. Die Fällung ist begünstigt.' : 'Ungesättigt. Vorhandenes AgCl kann sich weiter lösen.';
        $('salt-ratio').innerHTML = 'Q/K<sub>L</sub> = ' + silver + ' · ' + chloride + ' / 64 = ' + format(ratio, 3) + '. ' + trend;
        const desc = 'Becherglas mit ' + silver + ' gelösten Ag⁺, ' + chloride + ' gelösten Cl⁻ und ' + solid + ' Ionenpaaren am Boden.';
        let svg = '<svg viewBox="0 0 400 265" role="img" aria-label="' + desc + '"><path d="M40 49 Q110 45 195 49 T331 49 V216 Q331 231 316 231 H58 Q43 231 43 216Z" fill="#e3f2f2"/><path d="M30 23 Q43 28 43 40 V215 Q43 231 59 231 H316 Q332 231 332 215 V24" fill="none" stroke="#51797f" stroke-width="3.5"/><path d="M44 49 Q96 45 178 49 T331 49" fill="none" stroke="#67a7b1" stroke-width="2"/><g stroke="#8db0b6" stroke-width="1.5"><path d="M314 77h15m-10 24h10m-15 24h15m-10 24h10m-15 24h15"/></g>';
        const ion = (x,y,ag) => ag
            ? '<circle cx="'+x+'" cy="'+y+'" r="4.5" fill="#207269"/>'
            : '<rect x="'+(x-4)+'" y="'+(y-4)+'" width="8" height="8" fill="#b56632"/>';
        for (let k=0; k<solid; k++) {
            const row = Math.floor(k/12), x=65+(k%12)*18, y=224-row*10;
            svg += ion(x,y,row%2===0) + ion(x+9,y,row%2===1);
        }
        // A permutation distributes distinct liquid positions across the full beaker.
        for (let k=0; k<silver+chloride; k++) {
            const slot=(k*37)%96, col=slot%12, row=Math.floor(slot/12);
            svg += ion(59+col*22+((slot*41)%9)-4, 65+row*17+((slot*19)%11)-5, k<silver);
        }
        if (last==='Lösen' || last==='Anlagern') {
            const surface = 219 - Math.floor(Math.max(0,solid-1)/12)*10;
            const from = last==='Lösen' ? '160 '+surface : '185 154';
            const to = last==='Lösen' ? '185 154' : '160 '+surface;
            svg += '<g aria-hidden="true" transform="translate('+to+')"><circle r="8" fill="none" stroke="#306e73" stroke-width="2" stroke-dasharray="3 2"/><path d="M-3 0h6" stroke="#306e73"/><animateTransform attributeName="transform" type="translate" from="'+from+'" to="'+to+'" dur=".5s" fill="freeze"/></g>';
        }
        svg += '<g class="plot-label" fill="#23464d"><text x="73" y="253">Bodenkörper · AgCl</text><text x="249" y="253">Ag⁺</text><text x="302" y="253">Cl⁻</text></g>' + ion(239,249,true) + ion(292,249,false);
        $('salt-scene').innerHTML = svg + '</svg>';
        $('salt-label').textContent = 'Gelöst: ' + silver + ' Ag⁺ und ' + chloride + ' Cl⁻. Kristall: ' + solid + ' Paare. Ereignisse: ' + events + '. ' + (last ? 'Zuletzt: ' + last + '.' : '');
    }
    function step() {
        const dissolve = solid ? 1 : 0, attach = saturationRatio();
        if (Math.random() * (dissolve + attach) < dissolve) {
            silver++;
            solid--;
            last = 'Lösen';
        }
        else if (silver) {
            silver--;
            solid++;
            last = 'Anlagern';
        }
        events++;
        draw();
    }
    function stop() {
        clearInterval(timer);
        timer = 0;
        $('salt-play').textContent = 'Start';
        $('salt-play').setAttribute('aria-pressed', 'false');
    }
    $('salt-step').onclick = step;
    $('salt-play').onclick = () => {
        if (timer)
            stop();
        else {
            timer = setInterval(() => {
                if (!document.hidden)
                    step();
            }, 650);
            $('salt-play').textContent = 'Pause';
            $('salt-play').setAttribute('aria-pressed', 'true');
        }
    };
    $('salt-add').onclick = () => {
        extra += 8;
        last = 'Zugabe von 8 Cl⁻';
        $('salt-add').disabled = extra >= 24;
        draw();
    };
    $('salt-reset').onclick = () => {
        stop();
        silver = 8;
        solid = 24;
        extra = 0;
        events = 0;
        last = '';
        $('salt-add').disabled = false;
        draw();
    };
    labCleanup = () => clearInterval(timer);
    draw();
}
