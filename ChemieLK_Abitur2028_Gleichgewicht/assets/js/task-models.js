// The editable models live next to the instructions, so changing a model preserves the answer.
const taskModels = {
    'lc-kat': 'energy',
    'lc-kompress': 'piston',
    'hb-diagramm': 'haber',
    'hb-ausbeute': 'haber'
};
function taskModelPanel(task) {
    const kind = taskModels[task.id];
    if (!kind) return '';
    const titles = {energy: 'Energie entlang des Reaktionswegs', piston: 'Gasgemisch im Kolben'};
    let content;
    if (kind === 'haber') {
        content = labMarkup('haber');
    } else {
        const controls = kind === 'energy'
            ? '<label class="switch-line"><input type="checkbox" id="energy-catalyst"> Katalysierten Weg einblenden</label><div class="plot-scroll" id="energy-plot"></div>'
            : '<label for="piston-volume">Kolbenvolumen <output id="piston-value" for="piston-volume"></output></label><input id="piston-volume" type="range" min="2" max="3" step="0.1" value="3"><div class="plot-scroll" id="piston-plot"></div><div class="button-row"><button type="button" id="piston-compress">Auf 2,0 L komprimieren</button><button type="button" id="piston-react">Gleichgewicht einstellen</button><button type="button" id="piston-reset">Zurücksetzen</button></div><p id="piston-data" aria-live="polite"></p><p class="caption">Bei jeder Volumenwahl gehst du vom ursprünglichen Gemisch bei 3,0 L aus. Die Temperatur bleibt konstant. Die Teilchenzahlen im Bild sind gerundet.</p>';
        content = '<span class="kicker">Modelllabor</span><h3>' + titles[kind] + '</h3>' + controls;
    }
    return '<section class="lab task-lab" aria-label="Modelllabor zur Aufgabe">' + content.replace(/(id|for)="([^"]+)"/g, (_, attr, name) => attr + '="' + task.id + '-' + name + '"') + '</section>';
}
function esterTaskFigure() {
    // A + B ⇌ E + W, c₀(A) = c₀(B) = 0.75, Kc = 4; c(A,20) = 0.29.
    const coefficient = -Math.log(3/26) / 20;
    const samples = Array.from({length: 81}, (_, i) => {
        const t = i / 2, e = Math.exp(-coefficient * t);
        return [t, .75 - .5 * (1 - e) / (1 - e/3)];
    });
    return '<figure class="task-figure"><figcaption>Methansäure im geschlossenen Esteransatz · Modellkurve der Aufgabe</figcaption>' + '<div class="plot-scroll">' +
        diagram([{name: 'Methansäure', xy: samples}], {xlabel:'Zeit / min', ylabel:'c(Methansäure) / (mol/L)', xmax:40, ymax:1, ticks:4, marker:20, marks:[[20,.29, '0,29 mol/L']]}) +
        '</div><details><summary>Kurvenwerte als Tabelle</summary>' + table(['Zeit / min','0','10','20','30','40'], [['c / (mol/L)', ...[0,20,40,60,80].map(i => format(samples[i][1],2))]]) + '</details></figure>';
}
function drawEnergy(catalysed) {
    const path = (peak, color, dashed) => '<path d="M68 134 C112 134 138 '+peak+' 204 '+peak+' S302 178 357 178" fill="none" stroke="'+color+'" stroke-width="4" '+(dashed?'stroke-dasharray="8 5"':'')+'/>';
    const lines = path(37,'#175e62',false) + (catalysed ? path(85,'#a64d25',true) : '');
    return '<svg class="lab-scene" viewBox="0 0 420 235" role="img" aria-label="Schematisches Energieprofil einer exothermen Reaktion. '+(catalysed?'Beide Wege haben dieselben Endpunkte. Der gestrichelte Weg hat einen niedrigeren Gipfel.':'Gezeigt wird der Weg ohne Katalysator.')+'"><path class="plot-axis" d="M46 25v173h344"/><g class="plot-label"><text x="45" y="17">Energie</text><text x="382" y="221" text-anchor="end">Reaktionskoordinate →</text><text x="65" y="156">Edukte</text><text x="313" y="164">Produkte</text></g>'+lines+'</svg>'+
        '<p class="caption">━ Ohne Katalysator'+(catalysed?' &nbsp; ┄ Mit Katalysator':'')+' · Schematisches Energieprofil</p>';
}
// Initial amounts for 2 NO₂ ⇌ N₂O₄ stay fixed during compression. During relaxation
// the nitrogen balance and, at equilibrium, the original Kc determine both concentrations.
function pistonState(volume, equilibrated) {
    const initialNO2 = .16 * 3 / volume, initialDimer = .12 * 3 / volume;
    if (!equilibrated) return {no2: initialNO2, dimer: initialDimer};
    const total = initialNO2 + 2 * initialDimer, K = .12 / (.16 ** 2);
    const no2 = 2 * total / (1 + Math.sqrt(1 + 8*K*total));
    return {no2, dimer: (total-no2)/2};
}
function pistonPicture(volume, data) {
    const top = 138 - 36 * volume;
    // A linked pair stands for N₂O₄. Rounding the dimers first preserves the NO₂-unit balance.
    const dimers = Math.round(data.dimer*volume/.04), units = 30;
    const monomers = units - 2*dimers, count = dimers + monomers;
    let particles = '';
    for (let i=0; i<count; i++) {
        const slot = (i * 11) % 24, x=69 + (slot % 8)*24, y=top+17 + Math.floor(slot/8)*(122-top)/3;
        const dot = offset => '<circle cx="' + (x+offset) + '" cy="'+y+'" r="4.4" fill="'+(i<monomers?'#ad4e2d':'#246776')+'"/>';
        particles += i<monomers ? dot(0) : '<path d="M'+(x-4)+' '+y+'h9" stroke="#245464" stroke-width="3"/>'+dot(-4.5)+dot(4.5);
    }
    return '<svg class="lab-scene" viewBox="0 0 350 175" role="img" aria-label="Kolben mit '+format(volume,1)+' Litern. Einzelne Punkte stehen für NO₂, verbundene Paare für N₂O₄."><rect x="49" y="'+top+'" width="210" height="'+(139-top)+'" fill="#e5f1ec"/><path d="M48 16v124h213V16" stroke="#597b83" stroke-width="4" fill="none"/><path d="M154 0v'+top+'" stroke="#75898c" stroke-width="9"/><rect x="50" y="'+(top-5)+'" width="209" height="8" rx="2" fill="#4b6970"/>'+particles+
        '<g class="plot-label"><text x="272" y="'+(top+4)+'">'+volume.toLocaleString('de-DE',{minimumFractionDigits:1})+' L</text><text x="52" y="163">● NO₂</text><text x="150" y="163">●–● N₂O₄</text></g></svg>';
}
function wireTaskModel(task, card) {
    const figure = card.querySelector('[data-figure="ester-curve"]');
    if (figure) figure.innerHTML = esterTaskFigure();
    const $ = id => document.getElementById(task.id + '-' + id);
    switch (taskModels[task.id]) {
    case 'haber':
        initLab('haber', $);
        break;
    case 'energy': {
        const toggle = $('energy-catalyst');
        const draw = () => { $('energy-plot').innerHTML = drawEnergy(toggle.checked); };
        toggle.onchange = draw;
        draw();
        break;
    }
    case 'piston': {
        const slider = $('piston-volume');
        let relaxed = false;
        const draw = () => {
            const volume = Number(slider.value), data = pistonState(volume, relaxed);
            $('piston-plot').innerHTML = pistonPicture(volume, data);
            $('piston-value').textContent = volume.toLocaleString('de-DE',{minimumFractionDigits:1})+' L';
            const phase = volume===3 ? 'Ausgangsgleichgewicht' : relaxed ? 'Neues Gleichgewicht' : 'Unmittelbar nach der Kompression';
            $('piston-data').textContent = phase+' · c(NO₂) = '+format(data.no2,3)+' mol/L · c(N₂O₄) = '+format(data.dimer,3)+' mol/L';
            $('piston-react').disabled = volume===3 || relaxed;
        };
        slider.oninput = () => { relaxed=false; draw(); };
        $('piston-compress').onclick = () => { slider.value='2'; slider.oninput(); };
        $('piston-react').onclick = () => { relaxed=true; draw(); };
        $('piston-reset').onclick = () => { slider.value='3'; slider.oninput(); };
        draw();
        break;
    }
    }
}
