const main = document.getElementById('main');
const esc = escapeText;
const nn = n => String(n).padStart(2, '0');
const link = (href, text, cls = 'btn') => '<a class="' + cls + '" href="' + href + '">' + text + '</a>';
const sectionTitle = title => '<h2 class="section-h">' + title + '</h2>';
const chapterUrl = (c, tab = 'wiederholen', id = '') => '#kapitel/' + c.id + '/' + tab + (id ? '/' + id : '');
function taskUrl(t) {
    const c = chapters.find(c => c.tasks.includes(t));
    return chapterUrl(c, c.tasks.indexOf(t) < c.practiceCount ? 'ueben' : 'vertiefen', t.id);
}
function chapterHeader(number, title, description = '') {
    const destinations = chapters.map(c => [chapterUrl(c), c.title]).concat([
        ['#training', 'Abiturtraining'], ['#originale', 'Abituraufgaben']
    ]);
    const options = destinations.map(([url, name], i) =>
        `<option value="${url}">${i + 1} · ${esc(name)}</option>`).join('');
    return `<nav class="crumb" aria-label="Brotkrumennavigation">
        <a href="../index.html">Themen</a><span aria-hidden="true">›</span><a href="#start">Chemisches Gleichgewicht</a><span aria-hidden="true">›</span><span>${esc(title)}</span>
        </nav><header class="chapter-head"><div class="lightline">
        <span class="kicker">Themenmodul 01 · Kapitel ${number} von ${destinations.length}</span>
        <label class="picker">Kapitel wechseln <select id="jump"><option value="">Kapitel wählen …</option>${options}</select></label>
        </div><h1>${esc(title).replace('Löslichkeitsgleichgewichte', 'Löslichkeits&shy;gleichgewichte')}</h1>${description ? '<p class="lede">' + esc(description) + '</p>' : ''}</header>`;
}
function stat(n, label) {
    return '<div class="stat"><strong>' + n + '</strong><span>' + label + '</span></div>';
}
function home() {
    const s = stats(), last = chapters.find(c => c.id === progress.last) || chapters[0];
    const cover = `<div class="crumb"><a href="../index.html">Themen</a><span aria-hidden="true">›</span><span>Chemisches Gleichgewicht</span></div>
        <section class="cover">
            <div><div class="kicker">Themenmodul 01</div><h1>Chemisches Gleichgewicht</h1>
            <p>Vom dynamischen Teilchenmodell zur begründeten Entscheidung im technischen Verfahren.</p>
            </div>
            ${heroDiagram()}
        </section>`;
    const cards = chapters.map((c, i) => chapterCard(i, c.title, c.topic, chapterUrl(c)));
    const exams = chapterCard(5, 'Abiturtraining', '6 Themenaufgaben und 4 Abituraufgaben', '#training') +
        chapterCard(6, 'Abituraufgaben', 'Aufgabenregister zu Haupt- und Nachterminen 2019–2024', '#originale');
    const visited = chapters.filter(c => c.tasks.some(t => isTouched(progress.records[t.id]))).length;
    return cover + `<section class="sheet lernzettel-einstieg" id="lernzettel" aria-labelledby="lernzettel-titel">
        <h2 id="lernzettel-titel">Lernzettel zur Klausurvorbereitung</h2>
        <p>Die fünf Kapitel im Überblick, mit Merksätzen, Beispielrechnungen und Links zum Üben.</p>
        ${link('lernzettel.html', 'Lernzettel öffnen →')}
    </section>
    <h2 class="section-h home-section">Kapitel</h2>
    <h3 class="home-group">Grundlagen und Gleichgewichtslage</h3>
    <div class="chapter-list">${cards.slice(0, 3).join('')}</div>
    <h3 class="home-group">Technik und Lösungsgleichgewichte</h3>
    <div class="chapter-list">${cards.slice(3).join('')}</div>
    <h3 class="home-group">Abiturvorbereitung</h3>
    <div class="chapter-list">${exams}</div>
    <h2 class="section-h home-section hideprint">Direkt ins Labor</h2>
    <div class="button-row hideprint">
        <a class="btn" href="labor/ester.html">Veresterung →</a>
        <a class="btn" href="../Labor/index.html?aus=modul01#le-chatelier">Le Chatelier →</a>
        <a class="btn" href="../Labor/index.html?aus=modul01#loeslichkeit">Löslichkeitslabor →</a>
    </div>
    <h2 class="section-h home-section">Dein Lernstand</h2>
        <div class="home-side">
            <section class="sheet manual" aria-label="Dein Lernstand">
                <div class="stats">${stat(s.touched + ' / ' + s.total, 'Aufgaben bearbeitet')}${stat(s.total - s.touched, 'noch offen')}
                ${stat(s.correct + ' / ' + s.checked, 'automatisch richtig / geprüft')}${stat(s.self, 'selbst bewertet')}</div>
                <div class="meter" aria-hidden="true"><i style="width:${100 * s.touched / s.total}%"></i></div>
                <p class="tiny">${visited} von ${chapters.length} Fachkapiteln bearbeitet · ${progress.visited.length} geöffnet · ${s.marked} markiert · ${s.hints} Hilfestufen genutzt</p>
                ${link(chapterUrl(last), progress.last ? 'Kapitel fortsetzen →' : 'Mit Grundlagen starten →', 'btn primary')} ${link('#fortschritt', 'Lernstand öffnen →')}
            </section>
            <section class="sheet"><h2>Wiedervorlage</h2>
                <p>${s.review ? s.review + ' Aufgaben sind für eine weitere Runde vorgemerkt.' : 'Hier findest du markierte Aufgaben und Aufgaben mit Übungsbedarf.'}</p>
                ${link('#wiederholen', 'Wiedervorlage öffnen →')}
            </section>
        </div>` + additionalModuleLinks();
}
function additionalModuleLinks() {
    if (!additionalModules.length)
        return '';
    return '<section class="panel chapter-progress">' + sectionTitle('Weitere Themenmodule') + additionalModules.map(m => '<div class="chapter-progress"><h3><a href="' + esc(m.href) + '">' + esc(m.title) + '</a></h3><p>' + esc(m.description) + '</p></div>').join('') + '</section>';
}
function chapterCard(i, title, desc, href) {
    return `<a href="${href}" class="chapter-row chapter-link"><span class="num">${nn(i + 1)}</span>
        <span class="link-title"><strong>${title}</strong><small>${desc}</small></span>
        <b class="link-end" aria-hidden="true">→</b></a>`;
}
function chapter(c, tab) {
    if (!progress.visited.includes(c.id))
        progress.visited.push(c.id);
    progress.last = c.id;
    persist();
    const i = chapters.indexOf(c);
    const sheetLink = link('lernzettel.html#' + c.id, 'Zum Abschnitt im Lernzettel', 'hideprint');
    const originalsLink = link('#originale/kapitel-' + c.id, 'Originalaufgaben zu diesem Kapitel', 'hideprint');
    const head = chapterHeader(i + 1, c.title) + '<nav class="tabs" aria-label="Lernphase">' +
        [['wiederholen', 'Wiederholen'], ['schnellcheck', 'Schnellcheck'], ['ueben', 'Üben'], ['vertiefen', 'Vertiefen']].map(([key, title]) =>
            `<a href="${chapterUrl(c, key)}" ${tab === key ? 'aria-current="page"' : ''}>${title}</a>`
        ).join('') + (c.id === 'le-chatelier'
            ? link('../Labor/index.html?aus=' + tab + '#le-chatelier', 'Gaslabor →', 'hideprint')
            : c.id === 'loeslichkeit' && tab !== 'wiederholen'
            ? link('../Labor/index.html?aus=' + tab + '#loeslichkeit', 'AgCl-Labor →', 'hideprint')
            : '') + '</nav>';
    const resources = `<nav class="chapter-resources hideprint" aria-label="Zum Kapitel">${sheetLink} ${originalsLink}</nav>`;
    const chapterEnd = next => `${resources}<div class="pager"><a class="return-link" href="#start">← Modulübersicht</a>${next}</div>`;
    if(tab==='schnellcheck')return head+'<div data-check-host></div>'+chapterEnd(link(chapterUrl(c,'ueben'),'Zum Üben →'));
    const leadExperiment = c.id === 'loeslichkeit'
        ? '<div class="hideprint"><a class="btn primary" href="../Labor/index.html?aus=wiederholen#loeslichkeit">Vor dem Lesen ausprobieren · Kann eine klare Lösung gesättigt sein? →</a></div>' : '';
    const gasLink = c.id === 'le-chatelier' 
        ? '<a class="btn primary hideprint" href="../Labor/index.html?aus=modell#le-chatelier">Mit der Gasspritze experimentieren →</a><p class="caption">Im Gaslabor kannst du den Kolben bewegen und Reaktionen verfolgen. Hier kannst du zusätzlich einzelne Stoffe zugeben und entnehmen.</p>' : '';
    if (tab === 'wiederholen')
        return head + `<div class="course-stack reading-stack">${leadExperiment}${c.reading}
            <aside class="lab" id="modell" tabindex="-1" aria-label="Modelllabor">${gasLink}${labMarkup(c.lab)}
            ${c.id === 'loeslichkeit' ? '<a class="btn hideprint" href="../Labor/index.html?aus=teilchen#loeslichkeit">Fällung und Wiederauflösen im Becherglas untersuchen →</a>' : ''}</aside>
            ${chapterEnd(link(chapterUrl(c, 'ueben'), 'Üben →'))}</div>`;
    const tasks = tab === 'ueben' ? c.tasks.slice(0, c.practiceCount) : c.tasks.slice(c.practiceCount);
    const next = tab === 'ueben' ? link(chapterUrl(c, 'vertiefen'), 'Zur Vertiefung →')
        : i + 1 < chapters.length ? link(chapterUrl(chapters[i + 1]), 'Zum nächsten Kapitel →')
        : link('#training', 'Zum Abiturtraining →');
    return head + `<div class="course-stack task-stack">${tasks.map(t =>
        `<article class="task" id="${t.id}" data-id="${t.id}" tabindex="-1"></article>`).join('')}
        ${chapterEnd(next)}</div>`;
}
function taskForm(t, r) {
    const fields = t.fields.map((f, i) => {
        const id = t.id + '-field-' + i;
        const control = f.type === 'select'
            ? `<select data-field="${i}" id="${id}"><option value="">Bitte wählen …</option>${f.options.map((v, j) =>
                `<option value="${j}" ${String(j) === r.values[i] ? 'selected' : ''}>${esc(v)}</option>`).join('')}</select>`
            : `<input data-field="${i}" id="${id}" type="text" autocomplete="off" spellcheck="false" value="${esc(r.values[i])}">`;
        return `<div class="field"><label for="${id}">${f.label} ${f.unit ? '<span class="unit">' + f.unit + '</span>' : ''}</label>${control}</div>`;
    });
    const inputs = t.id === 'mwg-bilanz'
        ? table(['c / (mol/L)', 'Säure', 'Methanol', 'Ester', 'Wasser'], [
            ['Start', '0,90', '0,60', '0', '0'],
            ['Änderung', 'wie bei Methanol', fields[0], 'Betrag des Methanolverbrauchs', 'wie beim Ester'],
            ['Gleichgewicht', fields[1], '0,24', fields[2], 'wie Ester']
        ], 'Bilanz des homogenen Gemischs') : fields.join('');
    const hints = t.hints.map((hint, i) =>
        `<details class="task-hint" data-level="${i + 1}"><summary>Hinweis ${i + 1} · ${i ? 'Ansatz' : 'Denkanstoß'}</summary><p>${hint}</p></details>`).join('');
    return `<span class="kicker">AFB ${['', 'I', 'II', 'III'][t.afb]} · ${t.fields.length ? 'Automatische Prüfung' : 'Selbstkontrolle'}</span>
        <h2><a class="task-permalink" href="${taskUrl(t)}" title="Direktlink zur Aufgabe">${t.title}</a></h2>
        <div class="prompt">${t.prompt}</div>${taskModelPanel(t)}
        ${inputs}${fields.length ? '<button data-action="check-task">Antwort prüfen</button>' : ''}
        <div data-action="feedback" role="status"></div>
        <label for="${t.id}-notes">${fields.length ? 'Deine Notizen und Begründung' : 'Deine Antwort und Begründung'}</label>
        <textarea id="${t.id}-notes" data-action="written" maxlength="16000">${esc(r.answer)}</textarea>
        ${hints}<div class="task-solutions">${t.worked}</div>
        ${t.id === 'salz-mischen' ? '<p class="hideprint"><a class="btn" href="../Labor/index.html?aus=mischen#loeslichkeit">Eigene Prognose im AgCl-Labor prüfen →</a></p>' : ''}
        <button data-action="show-task" aria-expanded="false" aria-controls="${t.id}-self-box">Selbsteinschätzung</button>
        <div data-action="solution-box" id="${t.id}-self-box"></div>
        <div class="task-marks"><label><input type="checkbox" data-action="done" ${r.done ? 'checked' : ''}> Als bearbeitet markieren</label>
        <label><input type="checkbox" data-action="mark-task" ${r.marked ? 'checked' : ''}> Später wiederholen</label></div>`;
}
function wireTask(el, t) {
    const r = record(t);
    el.innerHTML = taskForm(t, r);
    wireTaskModel(t, el);
    const $ = name => el.querySelector('[data-action="' + name + '"]');
    const feedback = () => {
        const result = currentResult(r);
        if (result)
            showFeedback(evaluate(t.fields, r.values));
        else
            $('feedback').innerHTML = '';
    };
    function showFeedback(test) {
        const ok = test.status === 'right';
        $('feedback').innerHTML = '<div class="feedback ' + (ok ? '' : 'issue') + '">' + (ok ? '<b>Richtig.</b> Prüfe noch deine Einheit und Begründung.' : '<b>' + (test.status === 'invalid' ? 'Prüfe die Eingabe.' : 'Prüfe deinen Ansatz.') + '</b><ul>' + test.items.map((v, i) => v === 'right' ? '' : '<li>' + t.fields[i].label + ' · ' + (v === 'invalid' ? (t.fields[i].type === 'select' ? 'Wähle eine Antwort.' : 'Gib nur den Zahlenwert ein, z. B. 0,025 oder 2,5e-2.') : t.fields[i].tip) + '</li>').join('') + '</ul>') + '</div>';
    }
    el.querySelectorAll('.task-hint').forEach(hint => {
        hint.addEventListener('toggle', () => {
            if (hint.open && r.hints < Number(hint.dataset.level)) {
                r.hints = Number(hint.dataset.level);
                persist();
            }
        });
    });
    function solution(open) {
        $('show-task').setAttribute('aria-expanded', open);
        $('show-task').textContent = open ? 'Selbsteinschätzung schließen' : 'Selbsteinschätzung';
        $('solution-box').innerHTML = open ? '<section class="solution"><h3>Eigene Ausarbeitung prüfen</h3><p>Prüfe, ob du den Arbeitsauftrag vollständig beantwortet, die Materialangaben genutzt und deine Schlussfolgerung begründet hast.</p>' + (!t.fields.length ? '<label for="' + t.id + '-self">Meine Einschätzung</label><select data-action="self" id="' + t.id + '-self"><option value="">Bitte wählen …</option>' + [['offen','Noch unsicher'],['teilweise','Teilweise erfüllt'],['sicher','Alle Kriterien erfüllt']].map(([key,title]) => '<option value="' + key + '" ' + (r.self === key ? 'selected' : '') + '>' + title + '</option>').join('') + '</select>' : '') + '</section>' : '';
        if ($('self')) {
            $('self').disabled = !r.answer.trim();
            $('self').onchange = e => {
                if(chapter) window.lernabschluss?.edit(1,chapter.id);
                r.self = e.target.value || null;
                persist();
            };
        }
    }
    const chapter=chapters.find(c=>c.tasks.slice(0,c.practiceCount).includes(t));
    if(chapter) {
        const reset=()=>window.lernabschluss?.edit(1,chapter.id);
        for(const field of el.querySelectorAll('[data-field],[data-action=written],[data-action=done]')){
            field.addEventListener('input',reset);
            field.addEventListener('change',reset);
        }
    }
    el.querySelectorAll('[data-field]').forEach(input => {
        const update = () => {
            if(chapter && r.values[Number(input.dataset.field)]!==input.value) r.checked=null;
            r.values[Number(input.dataset.field)] = input.value;
            persist();
            feedback();
        };
        input.addEventListener(input.tagName === 'SELECT' ? 'change' : 'input', update);
    });
    if ($('written'))
        $('written').oninput = e => {
            r.answer = e.target.value;
            r.self = null;
            if ($('self')) {
                $('self').value = '';
                $('self').disabled = !r.answer.trim();
            }
            persist();
        };
    if ($('check-task'))
        $('check-task').onclick = () => {
            const test = evaluate(t.fields, r.values);
            if (test.status !== 'invalid') {
                r.checked = t.fields.map((_, i) => r.values[i] ?? '');
                r.result = test.status;
                persist();
            }
            showFeedback(test);
        };
    $('show-task').onclick = () => {
        const open = $('show-task').getAttribute('aria-expanded') !== 'true';
        if (open) {
            r.revealed = true;
            persist();
        }
        solution(open);
    };
    $('mark-task').onchange = e => {
        r.marked = e.target.checked;
        persist();
    };
    $('done').onchange = e => {
        r.done = e.target.checked;
        persist();
    };
    feedback();
}
function review() {
    const list = taskList.filter(t => repeatDue(progress.records[t.id]));
    return '<section class="chapter-head"><span class="kicker">Persönlicher Lernstand</span><h1>Wiedervorlage</h1><p>Hier sammelst du markierte Aufgaben, zuletzt falsch geprüfte Antworten und offene Aufgaben mit weiterem Übungsbedarf.</p></section>' + (list.length ? '<div class="chapter-list">' + list.map((t, i) => {
        const r = progress.records[t.id], c = chapters.find(c => c.tasks.includes(t));
        return chapterCard(chapters.indexOf(c), t.title, c.short + ' · ' + [r.marked ? 'markiert' : '', r.result === 'wrong' ? 'zuletzt falsch' : '', r.self === 'teilweise' || r.self === 'offen' ? 'Selbsteinschätzung' : ''].filter(Boolean).join(' · '), taskUrl(t));
    }).join('') + '</div>' : '<div class="panel empty"><h2>Aktuell ist hier alles frei.</h2><p>Mit „Später wiederholen“ kannst du in jeder Aufgabe einen Eintrag anlegen.</p>' + link('#start', 'Zur Kapitelübersicht') + '</div>');
}
function dashboard() {
    const s = stats();
    return '<header class="chapter-head"><span class="kicker">Chemie LK · Abitur 2028</span><h1>Dein Lernstand</h1><p>Deine Antworten bleiben in diesem Browser. Sichere sie beim Gerätewechsel oder vor dem Löschen der Browserdaten über den Export.</p></header><div class="panel"><div class="stats wide">' + stat(s.touched + ' / ' + s.total, 'Fachaufgaben bearbeitet') + stat(s.total - s.touched, 'noch offen') + stat(s.correct + ' / ' + s.checked, 'aktuell richtig / automatisch geprüft') + stat(s.self, 'offene Aufgaben selbst bewertet') + stat(s.marked, 'zur Wiederholung markiert') + stat(s.hints, 'Hilfestufen genutzt') + stat(s.seen, 'Selbstkontrollen geöffnet') + stat(cases.filter(e => progress.exams[e.id]?.done).length + ' / ' + cases.length, 'Abiturkomplexe abgegeben') + '</div><p class="tiny">„Bearbeitet“ zählt Aufgaben mit eigenen Eingaben oder gesetzter Bearbeitungsmarkierung. Automatische Ergebnisse beziehen sich auf die zuletzt geprüfte, seither unveränderte Antwort. Hilfen und aufgerufene Selbstkontrollen werden gesondert gezählt.</p>' + link('#wiederholen', 'Wiedervorlage öffnen (' + s.review + ')') + '</div><section class="panel chapter-progress"><h2>Nach Kapiteln</h2>' + table(['Kapitel', 'Geöffnet', 'Bearbeitet', 'Richtig / geprüft', 'Selbst bewertet'], chapters.map(c => {
        const rr = c.tasks.map(t => progress.records[t.id]);
        return ['<a href="' + chapterUrl(c) + '">' + c.short + '</a>', progress.visited.includes(c.id) ? 'ja' : '–', rr.filter(isTouched).length + ' / ' + rr.length, rr.filter(r => currentResult(r) === 'right').length + ' / ' + rr.filter(r => currentResult(r)).length, rr.filter(r => r?.self).length];
    })) + '<h2>Abiturtraining</h2>' + table(['Komplex', 'Bearbeitung', 'Selbstbewertung'], cases.map(e => {
        const r = progress.exams[e.id], ss = scoreSummary(e, r);
        return ['<a href="#pruefung/' + e.id + '">' + e.title + '</a>', r?.done ? 'abgegeben' : r && Object.values(r.answers).some(a => a.trim()) ? 'begonnen' : 'offen', ss.complete ? ss.sum + ' / ' + examMax(e) + ' BE' : r?.done ? 'ausstehend / in Arbeit' : '–'];
    })) + '</section><section class="panel noprint"><h2>Lernstand verwalten · nur Modul 01</h2><p>Diese Datei enthält nur Chemisches Gleichgewicht einschließlich Training. Gemeinsame Originalnotizen und Extras sicherst du auf der <a href="../index.html#lernstand">Themenübersicht</a>. Dort kannst du auch eine ältere Datei mit Vorschau und Rücknahme laden.</p><div class="button-row"><button id="export">JSON exportieren</button><button id="import">JSON importieren</button><button id="print">Übersicht drucken</button><button id="reset">Daten zurücksetzen</button></div><input id="upload" type="file" accept=".json,application/json" hidden><p role="status" id="file-msg"></p></section>';
}
function wireDashboard() {
    const $ = x => document.getElementById(x);
    $('export').onclick = () => {
        const url = URL.createObjectURL(new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' }));
        const a = document.createElement('a');
        a.href = url;
        a.download = 'ChemieLK28-Lernstand.json';
        document.body.append(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 3000);
    };
    const upload = $('upload');
    const message = $('file-msg');
    $('import').onclick = () => upload.click();
    upload.onchange = async () => {
        const file = upload.files[0];
        if (!file)
            return;
        const isCurrentSelection = () => upload.isConnected && upload.files[0] === file;
        message.textContent = '';
        try {
            if (file.size > 8 * 1024 * 1024)
                throw Error();
            const candidate = cleanProgress(JSON.parse(await file.text()));
            if (!isCurrentSelection() || !confirm('Nur Modul 01 einschließlich Training ersetzen und seine Gruppenbestätigungen zurücksetzen? Hier gibt es keine Rücknahme. Die Themenübersicht bietet Vorschau und Sicherung.'))
                return;
            window.lernabschluss?.changed(5);
            window.lernabschluss?.changed(6);
            progress = candidate;
            persist();
            render();
            $('file-msg').textContent = storageAvailable ? 'Lernstand geladen.' : 'Nur vorübergehend geladen. Datei aufbewahren.';
        }
        catch {
            if (isCurrentSelection())
                message.textContent = 'Die Datei passt nicht zum Lernstandformat dieser Plattform. Dein bisheriger Lernstand bleibt erhalten.';
        }
        finally {
            if (isCurrentSelection())
                upload.value = '';
        }
    };
    $('print').onclick = () => window.print();
    $('reset').onclick = () => {
        if (!confirm('Alle Antworten, Markierungen und Prüfungssitzungen auf diesem Gerät löschen?'))
            return;
        progress = newProgress();
        persist();
        render();
        $('file-msg').textContent = 'Der Lernstand wurde zurückgesetzt.';
    };
}
function examDirectory() {
    const card = e => {
        const r = progress.exams[e.id], s = scoreSummary(e,r);
        const status = s.complete ? s.sum+' / '+examMax(e)+' BE' : r?.done ? 'Zur Auswertung' :
            r && Object.values(r.answers).some(a => a.trim()) ? 'Fortsetzen' : 'Öffnen';
        return `<a class="gg-card panel" href="#pruefung/${e.id}">
            <span class="kicker">${e.code} · ${examMax(e)} BE · ca. ${e.time} min</span>
            <strong>${e.title}</strong><span>${e.focus}</span><b>${status} →</b></a>`;
    };
    const grid = prefix => '<div class="gg-grid">'+cases.filter(e=>e.code.startsWith(prefix)).map(card).join('')+'</div>';
    const earlier = archivedCases.filter(e=>progress.exams[e.id]);
    return chapterHeader(6,'Abiturtraining','Wähle ein Thema zum Üben oder bearbeite eine vollständige Aufgabe mit 40 BE.') +
        `<div class="gg-hub"><nav class="chapter-resources"><a href="#training/themen">Themenaufgaben ↓</a>
        <a href="#training/abi">Abituraufgaben ↓</a>
        <a href="#fortschritt">Dein Lernstand</a></nav>
        <section id="gg-themen" tabindex="-1"><h2>Gezielt üben</h2>
        <p>Bearbeite die Aufgaben mit den Materialien. Bei Bedarf kannst du jeden Lösungsweg einzeln öffnen.</p>${grid('T')}</section>
        <section id="gg-abi" tabindex="-1"><h2>Abituraufgaben</h2>
        <p>Vier eigene Aufgaben im Abiturformat. Im Prüfungsmodus werden die Lösungen erst nach der Abgabe sichtbar. Halte Papier, Stift, IQB-Formelsammlung und Taschenrechner bereit.</p>${grid('A')}</section>
        ${earlier.length ? '<details class="panel"><summary>Frühere Bearbeitungen ('+earlier.length+')</summary><p>Diese Ergebnisse bleiben getrennt von den aktuellen Aufgaben.</p>'+earlier.map(e=>'<p>'+link('#pruefung/'+e.id,e.title)+'</p>').join('')+'</details>' : ''}
        <nav class="chapter-resources">${link('#start','Zur Modulübersicht')}${link('#originale','Zum Register der Originalaufgaben →')}</nav></div>`;
}

function scoreSummary(e, r) {
    const vals = e.parts.flatMap(p => p.rubric.map((_, i) => r?.scores?.[p.id]?.[i]));
    return { sum: vals.reduce((s, v) => s + (v ?? 0), 0), complete: !!r?.done && vals.every(Number.isInteger), count: vals.filter(Number.isInteger).length, total: vals.length };
}
function examSolution(p, r) {
    const criteria = r.done ? p.rubric.map(([max, text], i) => {
        const id = p.id + '-' + i;
        const options = Array.from({ length: max + 1 }, (_, points) =>
            `<option value="${points}" ${r.scores[p.id]?.[i] === points ? 'selected' : ''}>${points} BE</option>`
        ).join('');
        return `<div class="score"><label for="${id}">${text} (${max} BE)</label>
            <select class="rubric" id="${id}" data-part="${p.id}" data-i="${i}"><option value="">Offen</option>${options}</select></div>`;
    }).join('') : '<ul>' + p.rubric.map(([max, text]) => `<li>${text} (${max} BE)</li>`).join('') + '</ul>';
    return p.worked.replace(/<\/details>$/, `<div><h4>${r.done ? 'Deine Teilpunkte' : 'Bewertungskriterien'}</h4>${criteria}</div></details>`);
}
function examPart(p, r, route) {
    const response = r.done
        ? `<h4>Deine Antwort</h4><div class="exam-answer">${esc(r.answers[p.id]) || 'Ohne Antwort abgegeben.'}</div>`
        : `<label for="${p.id}">Deine Ausarbeitung</label><textarea maxlength="16000" data-part="${p.id}" id="${p.id}">${esc(r.answers[p.id])}</textarea>`;
    const locked = !r.done && r.simulation;
    const refs = (p.refs || []).map(k=>link(route+k,k,'gg-ref')).join(' ');
    return `<section class="panel exam-part" id="teil-${p.id}" tabindex="-1">
        <span class="kicker">${maxPoints(p)} BE${locked?'':' · AFB '+['','I','II','III'][p.afb]}</span>
        <h3>${p.title}</h3><p>${p.prompt}</p>
        ${refs ? '<nav class="gg-links" aria-label="Material zu '+p.title.slice(0,1)+'">Zum Material '+refs+'</nav>':''}
        ${response}${locked?'':examSolution(p,r)}</section>`;
}
function examView(e) {
    const r = currentExam(e), s = scoreSummary(e,r);
    const route = '#pruefung/'+e.id+'/';
    const locked = !r.done && r.simulation;
    const full = e.code?.startsWith('A');
    const materialLinks = e.materials.map(([id,title])=>link(route+id,esc(id+' · '+title),'gg-ref')).join(' ');
    const taskLinks = list => list.map(p=>link(route+p.id,'Aufgabe '+p.title.split(')')[0]+')','gg-ref')).join(' ');
    const references = (e.chapters || []).map(id=>link('lernzettel.html#'+id,'Lernzettel · G '+nn(chapters.findIndex(c=>c.id===id)+1),'hideprint')).join(' ');
    const materials = e.materials.map(([id,title,body])=>{
        const parts = e.parts.filter(p=>!p.refs || p.refs.includes(id));
        return `<section class="exam-material panel" id="material-${id}" tabindex="-1">
            <span class="kicker">Material ${id}</span><h3>${title}</h3>${body}
            <nav aria-label="Aufgaben zu ${id}" class="gg-links">${taskLinks(parts)}</nav></section>`;
    }).join('');
    const actions = r.done ? `<section class="panel"><h2>Deine Bewertung</h2>
        <p>Öffne die Lösungswege und vergib Teilpunkte. Berücksichtige auch deine Zeichnungen auf Papier. Fachlich gleichwertige Wege zählen. Ziehe für einen Folgefehler bei richtiger Weiterrechnung keine weiteren Punkte ab.</p>
        <p id="exam-total" role="status">${scoreLabel(e,s)}</p>
        <button class="soft" id="exam-restart">Aufgabe erneut bearbeiten</button></section>`
        : '<div class="button-row"><button class="primary" id="submit-exam">Abgeben und auswerten</button></div>';
    const mode = !full || r.done ? '' : locked ?
        '<p><b>Prüfungsmodus</b> · Lösungen und Bewertung siehst du nach der Abgabe.</p>' :
        '<div class="gg-mode"><p><b>Übungsmodus</b> · Du kannst die Lösungswege einzeln öffnen. Im Prüfungsmodus bleiben sie bis zur Abgabe geschlossen. Deine bisherigen Eingaben bleiben erhalten.</p><button class="soft" id="gg-sim">Prüfungsmodus starten</button></div>';
    const timer = r.done ? '' : `<button class="soft" id="timer">${r.timer?'Zeitmessung pausieren':r.seconds?'Zeitmessung fortsetzen':'Zeitmessung starten'}</button>`;
    return chapterHeader(6,'Abiturtraining') + `<div class="gg-view">
      <nav class="chapter-resources">${link('#training'+(full?'/abi':''),'← Aufgabenauswahl')}</nav>
      <div class="exam-lead"><span class="kicker">${e.code || 'Frühere Fassung'} · ${examMax(e)} BE · ca. ${e.time} min</span>
      <h2>${e.title}</h2><p>${e.intro}</p></div>
      ${mode}
      <p class="tiny">${r.done?'Nutze die Kriterien unter jeder Lösung zur Selbstbewertung.':'Zeichne auf Papier und notiere im Antwortfeld, was du gezeichnet hast. Die Uhr zählt nur bei sichtbarer Aufgabe und gibt nicht automatisch ab.'}</p>
      <div class="statusline exam-status"><b>${r.done?'Auswertung · Selbstbewertung':'In Bearbeitung'}</b><span id="clock"></span>${timer}</div>
      <nav class="gg-links" aria-label="Materialien">${materialLinks}</nav>
      <nav class="gg-links" aria-label="Arbeitsaufträge">${taskLinks(e.parts)}</nav>
      <div class="exam-workspace"><section class="sheet"><h2>Arbeitsaufträge</h2>
      ${e.parts.map(p=>examPart(p,r,route)).join('')}${actions}</section>
      <section class="gg-column"><div class="gg-pane"><h2>Materialien</h2>${materials}</div></section></div>
      <nav class="chapter-resources">${link('#training','← Aufgabenauswahl')}${locked?'':references}</nav></div>`;
}

function scoreLabel(e, s) {
    return s.complete ? 'Selbstbewertung abgeschlossen: ' + s.sum + ' von ' + examMax(e) + ' BE.' : s.count + ' von ' + s.total + ' Kriterien bewertet · bisher ' + s.sum + ' BE.';
}
function originalNote(id, label) {
    return `<details class="exam-draft">
        <summary>Eigene Ausarbeitung</summary>
        <label>Notizen zu ${esc(label)}
            <textarea data-original="${id}" maxlength="32000" placeholder="Teilaufgabe und Lösungsweg"></textarea>
        </label>
    </details>`;
}
function originalCard(entry) {
    const parts = entry.teile.map(part => `<li>
        <p><strong>Teil ${esc(part.teil)}</strong> · ${esc(part.kompetenz)}${part.transfer ? ' <small>(Transfer)</small>' : ''}</p>
        <p class="tiny">Material · ${part.materialien.map(material => esc(material.angabe)).join(' • ')}</p>
        <p class="plain-links">${part.kapitel.map(id => {
            const index = chapters.findIndex(chapter => chapter.id === id);
            return link(chapterUrl(chapters[index]), 'G ' + nn(index + 1), 'hideprint');
        }).join(' · ')}</p>
    </li>`).join('');
    const appendices = entry.anlagen.length
        ? `<p class="tiny">Anlagen zur gesamten Hauptaufgabe · ${entry.anlagen.map(esc).join(' • ')}</p>`
        : '';
    return `<article class="sheet original" id="${entry.id}" tabindex="-1">
        <h4>${esc(entry.kennung)} · ${esc(entry.thema)}</h4>
        <p class="tiny">Amtliches Aufgabenheft · PDF-S. ${esc(entry.heftseiten)}</p>
        <ul>${parts}</ul>
        ${appendices}
        ${originalNote(entry.id, entry.kennung)}
    </article>`;
}
function renderOriginals() {
    const yearGroups = [...new Set(originalTerms.map(term => term.jahr))];
    const years = yearGroups.map(year => link('#originale/jahr-' + year, year)).join('');
    const entries = originalTerms.flatMap(term => (term.aufgaben || []).map(entry => ({
        ...entry, year: term.jahr, term: term.termin
    })));
    const topics = chapters.map((chapter, i) => {
        const targets = entries.filter(entry => entry.teile.some(part => part.kapitel.includes(chapter.id)));
        return `<div id="kapitel-${chapter.id}" tabindex="-1">
            <h3>G ${nn(i + 1)} · ${esc(chapter.short)}</h3>
            <ul>${targets.map(entry => `<li>${link('#originale/' + entry.id,
                entry.year + ' ' + entry.term + ' · ' + esc(entry.kennung) + ' · ' + esc(entry.thema), '')}</li>`).join('')}</ul>
            <p>${link('lernzettel.html#' + chapter.id, 'Zum Abschnitt im Lernzettel', 'hideprint')}</p>
        </div>`;
    }).join('');
    const register = yearGroups.map(year => `<section class="archive-year" aria-labelledby="jahr-${year}">
        <h2 id="jahr-${year}" tabindex="-1">${year}</h2>
        ${originalTerms.filter(term => term.jahr === year).map(term => {
            const title = term.termin === 'HT' ? 'Haupttermin' : 'Nachtermin';
            if (term.luecke) {
                return `<h3>${title} ${year}</h3>
                    <p>Amtliches Heft und Anlagen fehlen als Beleg. Gespeicherte Ausarbeitungen sind hier weiterhin abrufbar.</p>
                    ${term.notizen.map(note => `<article class="sheet original" id="${note.id}" tabindex="-1">
                        <h4>${esc(note.thema)}</h4>${originalNote(note.id, note.thema)}
                    </article>`).join('')}`;
            }
            return `<h3>${title} ${year}</h3>` + (term.aufgaben.map(originalCard).join('') ||
                '<p>Das amtliche Heft wurde geprüft. Für G 01–05 wurde kein Teilauftrag zugeordnet.</p>');
        }).join('')}
    </section>`).join('');
    return chapterHeader(7, 'Abituraufgaben') + `<div class="original-archive">
        <p class="lede">Das Register zeigt passende Teilaufgaben und ihre Materialfundstellen. Die vollständigen Originale und Anlagen sind für den geschlossenen Chemie-LK-Kurs auf itslearning vorgesehen.</p>
        <nav class="exam-actions original-years" aria-label="Prüfungsjahr">${years}
            ${link('#originale/nach-kapitel', 'Nach Kapitel')}
        </nav>
        ${register}
        <section class="sheet" id="nach-kapitel" tabindex="-1">
            <h2>Nach Kapitel</h2>
            <p>Die Verweise führen zur Hauptaufgabe. Dort stehen die jeweils zugeordneten Teilaufgaben.</p>
            ${topics}
        </section>
        <div class="pager">${link('#training', '← Zum eigenen Abiturtraining')}
            ${link('lernzettel.html', 'Zum Lernzettel →')}</div>
    </div>`;
}
function setScrollRegionFocus(region) {
    region.tabIndex = region.scrollWidth > region.clientWidth + 1 ? 0 : -1;
}
const scrollRegions = new ResizeObserver(entries => {
    for (const { target } of entries)
        setScrollRegionFocus(target);
});
main.addEventListener('toggle', event => {
    if (event.target.matches('.exam-part .loesungsweg[open]'))
        event.target.querySelectorAll('.scroll-region').forEach(setScrollRegionFocus);
}, true);
function wireScrollRegions(root = main) {
    root.querySelectorAll('.table-wrap, .gg-fig, .lab-plot, .exam-plot, #flow-diagram, .plot-scroll').forEach(el => {
        el.classList.add('scroll-region');
        el.setAttribute('role', 'region');
        el.setAttribute('aria-label', el.querySelector('caption')?.textContent ||
            el.querySelector('svg')?.getAttribute('aria-label') ||
            (el.classList.contains('table-wrap') ? 'Tabelle' : 'Modellgrafik'));
        setScrollRegionFocus(el);
        scrollRegions.observe(el);
    });
}
let examCleanup = () => { };
function focusExamSection(target) {
    target.focus({preventScroll:true});
    const pane = target.closest('.gg-pane');
    if (pane && matchMedia('(min-width:1040px)').matches) {
        pane.positionInGrid();
        const rect = pane.getBoundingClientRect();
        if (rect.top > innerHeight / 3 || rect.bottom < innerHeight / 3)
            pane.closest('.exam-workspace').scrollIntoView({block:'start'});
        pane.scrollTop += target.getBoundingClientRect().top - pane.getBoundingClientRect().top - 12;
    } else target.scrollIntoView({block:'start'});
}
function wireExam(e) {
    
    main.querySelectorAll('a.gg-ref').forEach(a=>a.onclick=ev=>{
        if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
        const id=a.hash.split('/')[2];
        const target=document.getElementById('material-'+id) || document.getElementById('teil-'+id);
        if (!target) return;
        ev.preventDefault();
        if (location.hash !== a.hash) { try { history.replaceState(null,'',a.hash); } catch { /* Lokale Vorschau ohne History-API */ } }
        focusExamSection(target);
    });
    const r = currentExam(e), $ = x => document.getElementById(x);
    const pane = main.querySelector('.gg-pane');
    const column = pane.parentElement;
    const pin = () => {
        if (!matchMedia('screen and (min-width:1040px)').matches) {
            pane.style.removeProperty('--gg-offset');
            return;
        }
        // Im Aufgabenbereich halten, auch wenn ein langer Lösungsweg geöffnet wird.
        const rect = column.getBoundingClientRect();
        const top = 5 * parseFloat(getComputedStyle(document.documentElement).fontSize);
        const offset = Math.max(0, Math.min(top - rect.top, rect.height - pane.offsetHeight));
        pane.style.setProperty('--gg-offset',offset+'px');
    };
    const observer = new ResizeObserver(pin);
    observer.observe(column);
    observer.observe(pane);
    window.addEventListener('scroll',pin,{passive:true});
    window.addEventListener('resize',pin);
    pane.positionInGrid = pin;
    pin();
    const chart = main.querySelector('.exam-plot');
    if (chart) {
        const pts = [[0, .2, .2], [2, .2, .2], [2, .4, .4], [3, .342, .429], [4, .318, .441], [5, .308, .446], [7, .30, .45], [8, .30, .45]];
        chart.innerHTML = diagram([
            { name: 'A', xy: pts.map(a => [a[0], a[1]]) },
            { name: 'A₂', xy: pts.map(a => [a[0], a[2]]) }
        ], { xlabel: 'Zeit / Modelleinheiten', ylabel: 'c / (mol/L)', xmax: 8, ymax: .6, marker: 2 }) + '<p class="caption">Versuch I · ━ A, ┄ A₂. Schematische Verbindung der Modellwerte.</p>';
    }
    let prev = Date.now();
    const clock = () => {
        if (r.timer && !r.done && !document.hidden) {
            const now = Date.now();
            r.seconds += Math.max(0, now - prev) / 1000;
        }
        prev = Date.now();
        const n = Math.floor(r.seconds);
        $('clock').textContent = (r.timer || r.seconds > 0 ? 'Bearbeitungszeit ' + Math.floor(n / 60) + ':' + String(n % 60).padStart(2, '0') : '');
    };
    const checkpoint = () => {
        pin();
        clock();
        if (r.timer)
            persist();
    };
    const interval = setInterval(checkpoint, 1000);
    const visibility = () => {
        prev = Date.now();
    };
    document.addEventListener('visibilitychange', visibility);
    window.addEventListener('pagehide', checkpoint);
    examCleanup = () => {
        checkpoint();
        observer.disconnect();
        window.removeEventListener('scroll',pin);
        window.removeEventListener('resize',pin);
        clearInterval(interval);
        document.removeEventListener('visibilitychange', visibility);
        window.removeEventListener('pagehide', checkpoint);
    };
    clock();
    main.querySelectorAll('textarea[data-part]').forEach(ta => ta.oninput = () => {
        r.answers[ta.dataset.part] = ta.value;
        persist();
    });
    if ($('gg-sim')) $('gg-sim').onclick = () => {
        clock();
        r.simulation = true;
        r.timer = true;
        persist();
        render(true);
    };
    if ($('timer'))
        $('timer').onclick = () => {
            clock();
            r.timer = !r.timer;
            prev = Date.now();
            $('timer').textContent = r.timer ? 'Zeitmessung pausieren' : 'Zeitmessung fortsetzen';
            clock();
            persist();
        };
    if ($('submit-exam'))
        $('submit-exam').onclick = () => {
            const missing = e.parts.filter(p => !r.answers[p.id]?.trim()).length;
            if (!confirm((missing ? missing + ' Teilaufgabe(n) ohne Antwort. ' : '') + 'Jetzt abgeben und die Punkteübersicht öffnen?'))
                return;
            clock();
            r.timer = false;
            r.done = true;
            persist();
            render(true);
        };
    main.querySelectorAll('.rubric').forEach(sel => sel.onchange = () => {
        const pid = sel.dataset.part;
        r.scores[pid] ??= Array(e.parts.find(p => p.id === pid).rubric.length).fill(null);
        r.scores[pid][Number(sel.dataset.i)] = sel.value === '' ? null : Number(sel.value);
        $('exam-total').textContent = scoreLabel(e, scoreSummary(e, r));
        persist();
    });
    if ($('exam-restart'))
        $('exam-restart').onclick = () => {
            if (!confirm('Eigene Antworten und Teilpunkte dieses Komplexes für einen neuen Versuch löschen?'))
                return;
            delete progress.exams[e.id];
            persist();
            render(true);
        };
}
function render(move = false) {
    labCleanup();
    labCleanup = () => { };
    examCleanup();
    examCleanup = () => { };
    scrollRegions.disconnect();
    let target;
    const [route = 'start', cid, area, id] = location.hash.slice(1).split('/');
    if (route === 'kapitel' && ['originale','abiturtraining'].includes(area)) {
        location.replace(area === 'originale' ? '#originale' : '#training');
        return;
    }
    let c = chapters.find(x => x.id === cid), e = [...cases, ...archivedCases].find(x => x.id === cid);
    let active = 'start', tab = ['wiederholen', 'schnellcheck', 'ueben', 'vertiefen', 'abiturtraining', 'originale'].includes(area) ? area : 'wiederholen';
    if (route === 'kapitel' && c && (tab === 'ueben' || tab === 'vertiefen') && Object.hasOwn(replacedTasks, id)) {
        const replacement = c.tasks.find(t => t.id === replacedTasks[id]);
        if (replacement && taskUrl(replacement) !== chapterUrl(c, tab, replacement.id)) {
            location.replace(taskUrl(replacement));
            return;
        }
    }
    if (route === 'kapitel' && c) {
        main.innerHTML = chapter(c, tab);
        if(tab==='schnellcheck')SommerCheck.mount(main.querySelector('[data-check-host]'),'G'+String(chapters.indexOf(c)+1).padStart(2,'0'),chapterUrl(c,'ueben'),chapterUrl(c));
    } else if (route === 'originale') {
        active = 'originale';
        main.innerHTML = renderOriginals();
        target = [...main.querySelectorAll('.original-archive [tabindex="-1"]')]
            .find(element => element.id === cid);
    }
    else if (route === 'training') {
        active = 'training';
        main.innerHTML = examDirectory();
        if (cid === 'abi' || cid === 'themen') target = document.getElementById('gg-'+cid);
    }
    else if (route === 'pruefung' && e) {
        active = 'training';
        main.innerHTML = examView(e);
        wireExam(e);
        target = document.getElementById('material-' + area) || document.getElementById('teil-' + area);
    }
    else if (route === 'fortschritt') {
        active = 'fortschritt';
        main.innerHTML = dashboard();
        wireDashboard();
    }
    else if (route === 'wiederholen') {
        active = 'fortschritt';
        main.innerHTML = review();
    }
    else
        main.innerHTML = home();
    main.querySelectorAll('#jump').forEach(select => {
        select.onchange = () => {
            if (select.value)
                location.hash = select.value;
        };
    });
    if (route === 'kapitel' && c) {
        if (tab === 'wiederholen') {
            const reading = main.querySelector('.reading-stack > .reading');
            if (reading) {
                const lead = document.createElement('p');
                lead.className = 'chapter-question';
                lead.textContent = c.intro;
                reading.querySelector('h3').after(lead);
            }
            main.querySelectorAll('.reading-stack > :is(.reading, .example) > h3').forEach(heading => {
                const title = document.createElement('h2');
                if (heading.id) title.id = heading.id;
                title.append(...heading.childNodes);
                heading.replaceWith(title);
            });
            const flow = document.getElementById('flow-diagram');
            if (flow)
                flow.innerHTML = flowDiagram();
            const plant = main.querySelector('sc-haber-bosch');
            if (plant) {
                if (!customElements.get('sc-haber-bosch') && !document.getElementById('hb-module')) {
                    const script = document.createElement('script');
                    script.id = 'hb-module';
                    script.src = 'assets/js/haber-bosch.js?v=1';
                    script.onerror = () => script.remove();
                    document.head.appendChild(script);
                }
                if (id === 'anlage') target = document.getElementById('anlage');
            }
            const balance = main.querySelector('sc-konzentration');
            if (balance) {
                if (!customElements.get('sc-konzentration') && !document.getElementById('mwg-module')) {
                    const script = document.createElement('script');
                    script.id = 'mwg-module';
                    script.src = 'assets/js/konzentration.js?v=g02-1';
                    script.onerror = () => script.remove();
                    document.head.appendChild(script);
                }
                if (id === 'konzentration') target = balance;
            }
            initLab(c.lab);
            if (id === 'modell')
                target = document.getElementById('modell');
        }
        else if (tab === 'ueben' || tab === 'vertiefen') {
            main.querySelectorAll('.task[data-id]').forEach(el => {
                wireTask(el, taskList.find(t => t.id === el.dataset.id));
            });
            target = id && main.querySelector('.task-stack > .task[data-id="' + CSS.escape(replacedTasks[id] || id) + '"]');

        }
    }
    document.querySelectorAll('[data-nav]').forEach(a => {
        if (a.dataset.nav === active)
            a.setAttribute('aria-current', 'page');
        else
            a.removeAttribute('aria-current');
    });
    const title = main.querySelector('h1')?.textContent;
    document.title = active === 'start' && route !== 'kapitel' ? 'Chemie LK – Lernplattform | Abitur 2028' : title + ' | Chemie LK · Abitur 2028';
    storageNotice();
    if(route==='fortschritt' || (active==='start' && route!=='kapitel')) {
        window.lernabschluss?.show(main.querySelector('header,.home-side'),1,()=>{
            if(!storageAvailable) throw Error();
            const saved=loadProgress();
            return chapters.flatMap(c=>c.tasks.slice(0,c.practiceCount).map(t=>{
                const r=saved.records[t.id];
                return {chapter:c.id,id:t.id,href:taskUrl(t),free:true,done:r?.done===true,
                    right:t.fields.length ? currentResult(r)==='right' : !['offen','teilweise'].includes(r?.self)};
            }));
        });
    }
    wireScrollRegions();
    if (target) {
        if (route==='pruefung') focusExamSection(target);
        else {target.focus(); target.scrollIntoView();}
    }
    else if (move && route === 'kapitel' && c && main.dataset.chapter === c.id) {
        const activeTab = main.querySelector('.tabs a[aria-current]');
        activeTab.focus({preventScroll: true});
        activeTab.parentElement.scrollIntoView({block: 'start'});
    }
    else if (move) {
        window.scrollTo(0, 0);
        main.focus({ preventScroll: true });
    }
    main.dataset.chapter = route === 'kapitel' && c ? c.id : '';
}
window.addEventListener('hashchange', () => render(true));
render();
