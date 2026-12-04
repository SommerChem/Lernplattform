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
function chapterPicker() {
    return '<div class="crumb"><a href="#start">← Modulübersicht</a><label class="picker"><span class="visually-hidden">Kapitel wechseln</span><select id="jump"><option value="">Kapitel wechseln …</option>' + chapters.map((c, i) => '<option value="' + chapterUrl(c) + '">' + nn(i + 1) + ' · ' + c.short + '</option>').join('') + '<option value="#training">06 · Abiturtraining</option><option value="#originale">07 · Abituraufgaben</option></select></label></div>';
}
function stat(n, label) {
    return '<div class="stat"><strong>' + n + '</strong><span>' + label + '</span></div>';
}
function home() {
    const s = stats(), last = chapters.find(c => c.id === progress.last) || chapters[0];
    const cover = `<div class="crumb"><a href="../index.html">Themen</a><span aria-hidden="true">›</span><span>Chemisches Gleichgewicht</span></div>
        <section class="cover hero">
            <div class="hero-copy"><div class="kicker">Themenmodul 01</div><h1>Chemisches Gleichgewicht</h1>
            <p>Vom dynamischen Teilchenmodell zur begründeten Entscheidung im technischen Verfahren.</p>
            ${link(chapterUrl(last), progress.last ? 'Kapitel fortsetzen →' : 'Mit Grundlagen starten →', 'btn primary')}</div>
            ${heroDiagram()}
        </section>`;
    const list = chapters.map((c, i) => chapterCard(i, c.title, c.topic, chapterUrl(c))).join('');
    const exams = chapterCard(5, 'Abiturtraining', cases.length + ' materialgestützte Aufgabenkomplexe', '#training') +
        chapterCard(6, 'Abituraufgaben', 'Aufgabenregister zu Haupt- und Nachterminen 2019–2024', '#originale');
    const visited = chapters.filter(c => c.tasks.some(t => isTouched(progress.records[t.id]))).length;
    return cover + `<section class="sheet lernzettel-einstieg" aria-labelledby="lernzettel-titel">
        <h2 id="lernzettel-titel">Lernzettel zur Klausur- und Abiturvorbereitung</h2>
        <p>Die fünf Kapitel im Überblick, mit Merksätzen, Beispielrechnungen und Links zum Üben.</p>
        ${link('lernzettel.html', 'Lernzettel öffnen →')}
    </section><div class="home-grid">
        <section>${sectionTitle('Kapitel')}<div class="chapter-list">${list}</div></section>
        <section>${sectionTitle('Abiturvorbereitung')}<div class="chapter-list">${exams}</div></section>
        <div class="home-side">
            <section class="sheet manual"><h2>Dein Lernstand</h2>
                <div class="stats">${stat(s.touched + ' / ' + s.total, 'Aufgaben bearbeitet')}${stat(s.total - s.touched, 'noch offen')}
                ${stat(s.correct + ' / ' + s.checked, 'automatisch richtig / geprüft')}${stat(s.self, 'selbst bewertet')}</div>
                <div class="meter" aria-hidden="true"><i style="width:${100 * s.touched / s.total}%"></i></div>
                <p class="tiny">${visited} von ${chapters.length} Fachkapiteln bearbeitet · ${progress.visited.length} geöffnet · ${s.marked} markiert · ${s.hints} Hilfestufen genutzt</p>
                ${link('#fortschritt', 'Lernstand öffnen →')}
            </section>
            <section class="sheet"><h2>Wiedervorlage</h2>
                <p>${s.review ? s.review + ' Aufgaben sind für eine weitere Runde vorgemerkt.' : 'Hier findest du markierte Aufgaben und Aufgaben mit Übungsbedarf.'}</p>
                ${link('#wiederholen', 'Wiedervorlage öffnen →')}
            </section>
        </div>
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
        <span class="link-end" aria-hidden="true">→</span></a>`;
}
function chapter(c, tab, id) {
    if (!progress.visited.includes(c.id))
        progress.visited.push(c.id);
    progress.last = c.id;
    persist();
    const i = chapters.indexOf(c);
    const sheetLink = link('lernzettel.html#' + c.id, 'Zum Abschnitt im Lernzettel', 'hideprint');
    const originalsLink = link('#originale/kapitel-' + c.id, 'Originalaufgaben zu diesem Kapitel', 'hideprint');
    const head = chapterPicker() + '<div class="chapter-head"><span class="kicker">Chemisches Gleichgewicht · Kapitel ' + nn(i + 1) + '</span><h1>' + c.title + '</h1><p>' + c.intro + '</p>' + sheetLink + ' ' + originalsLink + '</div><nav class="tabs" aria-label="Lernbereiche">' + [['wiederholen', 'Wiederholen'], ['ueben', 'Üben'], ['vertiefen', 'Vertiefen']].map(([k, t]) => '<a href="' + chapterUrl(c, k) + '" ' + (tab === k ? 'aria-current="page"' : '') + '>' + t + '</a>').join('') + '</nav>';
    if (tab === 'wiederholen')
        return head + '<div class="learning-grid"><div class="reading-card">' + c.reading + '</div><aside class="lab" id="modell" tabindex="-1" aria-label="Modelllabor">' + labMarkup(c.lab) + '<p>' + sheetLink + '</p></aside></div><div class="pager"><span></span>' + link(chapterUrl(c, 'ueben'), 'Zu den Übungen →') + '</div>';
    const slice = tab === 'ueben' ? c.tasks.slice(0, c.practiceCount) : c.tasks.slice(c.practiceCount), t = slice.find(x => x.id === (replacedTasks[id] || id)) || slice[0], idx = slice.indexOf(t);
    const menu = '<nav class="task-menu" aria-label="Aufgaben in diesem Bereich">' + slice.map((x, n) => '<a href="' + taskUrl(x) + '" aria-label="' + (tab === 'vertiefen' ? 'Vertiefung ' : 'Aufgabe ') + (n + 1) + ': ' + esc(x.title) + '" ' + (t.id === x.id ? 'aria-current="step"' : '') + '><span class="cell-num">' + nn(n + 1) + '</span> <span>' + x.title + '</span></a>').join('') + '</nav>';
    const next = idx < slice.length - 1 ? link(taskUrl(slice[idx + 1]), 'Nächste Aufgabe →') : tab === 'ueben' ? link(chapterUrl(c, 'vertiefen'), 'Zur Vertiefung →') : i + 1 < chapters.length ? link(chapterUrl(chapters[i + 1]), 'Zum nächsten Kapitel →') : link('#training', 'Zum Abiturtraining →');
    const picker = `<label class="picker task-picker">Aufgabe
        <select id="task-jump">${slice.map((x, n) => `<option value="${taskUrl(x)}" ${x === t ? 'selected' : ''}>${n + 1} · ${esc(x.title)}</option>`).join('')}</select>
    </label>`;
    return head + '<div class="workspace">' + menu + picker + '<div><article class="task" id="active-task" data-id="' + t.id + '"></article><div class="pager">' + (idx ? link(taskUrl(slice[idx - 1]), '← Vorherige Aufgabe') : '<span></span>') + next + '</div></div></div>';
}
function taskForm(t) {
    const r = record(t);
    const renderedFields = t.fields.map((f, i) => {
        const fid = 'field-' + i;
        return '<div class="field"><label for="' + fid + '">' + f.label + (f.unit ? ' <span class="unit">' + f.unit + '</span>' : '') + '</label>' + (f.type === 'select' ? '<select data-field="' + i + '" id="' + fid + '"><option value="">Bitte wählen …</option>' + f.options.map((v, j) => '<option value="' + j + '" ' + (String(j) === r.values[i] ? 'selected' : '') + '>' + esc(v) + '</option>').join('') + '</select>' : '<input data-field="' + i + '" id="' + fid + '" type="text" autocomplete="off" spellcheck="false" value="' + esc(r.values[i]) + '">') + '</div>';
    });
    const fields = t.id === 'mwg-bilanz' ? table(['c / (mol/L)', 'Säure', 'Methanol', 'Ester', 'Wasser'], [['Start', '0,90', '0,60', '0', '0'], ['Änderung', 'wie bei Methanol', renderedFields[0], 'Betrag des Methanolverbrauchs', 'wie beim Ester'], ['Gleichgewicht', renderedFields[1], '0,24', renderedFields[2], 'wie Ester']], 'Bilanz des homogenen Gemischs') : renderedFields.join('');
    return '<div class="statusline"><span class="kicker">AFB ' + ['', 'I', 'II', 'III'][t.afb] + ' · ' + (t.fields.length ? 'Automatische Prüfung' : 'Selbstkontrolle') + '</span><button class="soft mark" id="mark-task" aria-pressed="' + r.marked + '">' + (r.marked ? '✓ Zur Wiederholung markiert' : '☆ Später wiederholen') + '</button></div><h2>' + t.title + '</h2><div class="prompt">' + t.prompt + '</div>' + taskModelPanel(t) + '<div class="answer-area">' + (t.fields.length ? (t.id === 'mwg-bilanz' ? fields : '<div class="field-grid">' + fields + '</div>') + (t.fields.some(f => f.type === 'number') ? '<details class="working"' + (r.answer.trim() ? ' open' : '') + '><summary>Eigenen Rechenweg festhalten</summary><label for="working-notes">Ansatz, Rechnung und Einheit</label><textarea id="working-notes" maxlength="16000">' + esc(r.answer) + '</textarea></details>' : '') : '<label for="written">Deine Antwort</label><textarea id="written" maxlength="16000" placeholder="Formuliere deine Begründung …">' + esc(r.answer) + '</textarea>') + '<div class="button-row">' + (t.fields.length ? '<button class="primary" id="check-task">Antwort prüfen</button>' : '') + '<button id="hint-task" aria-controls="hint-box" ' + (r.hints >= t.hints.length ? 'disabled' : '') + '>' + (r.hints < t.hints.length ? 'Hinweis ' + (r.hints + 1) + ' von '+t.hints.length : 'Alle Hinweise genutzt') + '</button><button id="show-task" aria-expanded="false" aria-controls="solution-box">Selbsteinschätzung</button></div><div id="feedback" role="status"></div></div><div id="hint-box" aria-live="polite" tabindex="-1"></div><div id="solution-box"></div>';
}
function wireTask(t) {
    const el = document.getElementById('active-task'), r = record(t);
    el.innerHTML = taskForm(t) + '<div class="task-solutions">' + t.worked + '</div>';
    wireTaskModel(t);
    const $ = x => document.getElementById(x);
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
    function hints() {
        const tags = ['Denkanstoß', 'Ansatz', 'Lösungsweg'];
        $('hint-box').innerHTML = r.hints ? '<section class="help"><h3>Hilfestellungen</h3><ol>' + t.hints.slice(0, r.hints).map((s, i) => '<li><strong>' + tags[i] + '</strong> · ' + s + '</li>').join('') + '</ol></section>' : '';
    }
    function solution(open) {
        $('show-task').setAttribute('aria-expanded', open);
        $('show-task').textContent = open ? 'Selbsteinschätzung schließen' : 'Selbsteinschätzung';
        $('solution-box').innerHTML = open ? '<section class="solution"><h3>Eigene Ausarbeitung prüfen</h3><p>Prüfe, ob du den Arbeitsauftrag vollständig beantwortet, die Materialangaben genutzt und deine Schlussfolgerung begründet hast.</p>' + (!t.fields.length ? '<label for="self">Meine Einschätzung</label><select id="self"><option value="">Bitte wählen …</option>' + [['offen','Noch unsicher'],['teilweise','Teilweise erfüllt'],['sicher','Alle Kriterien erfüllt']].map(([key,title]) => '<option value="' + key + '" ' + (r.self === key ? 'selected' : '') + '>' + title + '</option>').join('') + '</select>' : '') + '</section>' : '';
        if ($('self')) {
            $('self').disabled = !r.answer.trim();
            $('self').onchange = e => {
                r.self = e.target.value || null;
                persist();
            };
        }
    }
    el.querySelectorAll('[data-field]').forEach(input => {
        const update = () => {
            r.values[Number(input.dataset.field)] = input.value;
            persist();
            feedback();
        };
        input.addEventListener(input.tagName === 'SELECT' ? 'change' : 'input', update);
    });
    if ($('working-notes'))
        $('working-notes').oninput = e => {
            r.answer = e.target.value;
            persist();
        };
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
    $('hint-task').onclick = e => {
        r.hints = Math.min(t.hints.length, r.hints + 1);
        persist();
        hints();
        const usedAll = r.hints >= t.hints.length;
        if (usedAll && document.activeElement === e.currentTarget)
            $('hint-box').focus();
        e.currentTarget.disabled = usedAll;
        e.currentTarget.textContent = usedAll ? 'Alle Hinweise genutzt' : 'Hinweis ' + (r.hints + 1) + ' von ' + t.hints.length;
    };
    $('show-task').onclick = () => {
        const open = $('show-task').getAttribute('aria-expanded') !== 'true';
        if (open) {
            r.revealed = true;
            persist();
        }
        solution(open);
    };
    $('mark-task').onclick = e => {
        r.marked = !r.marked;
        e.target.setAttribute('aria-pressed', r.marked);
        e.target.textContent = r.marked ? '✓ Zur Wiederholung markiert' : '☆ Später wiederholen';
        persist();
    };
    hints();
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
    return '<header class="chapter-head"><span class="kicker">Chemie LK · Abitur 2028</span><h1>Dein Lernstand</h1><p>Deine Antworten bleiben in diesem Browser. Sichere sie beim Gerätewechsel oder vor dem Löschen der Browserdaten über den Export.</p></header><div class="panel"><div class="stats wide">' + stat(s.touched + ' / ' + s.total, 'Fachaufgaben bearbeitet') + stat(s.total - s.touched, 'noch ohne eigene Antwort') + stat(s.correct + ' / ' + s.checked, 'aktuell richtig / automatisch geprüft') + stat(s.self, 'offene Aufgaben selbst bewertet') + stat(s.marked, 'zur Wiederholung markiert') + stat(s.hints, 'Hilfestufen genutzt') + stat(s.seen, 'Selbstkontrollen geöffnet') + stat(Object.values(progress.exams).filter(e => e.done).length + ' / ' + cases.length, 'Abiturkomplexe abgegeben') + '</div><p class="tiny">„Bearbeitet“ zählt eigene Eingaben. Automatische Ergebnisse beziehen sich auf die zuletzt geprüfte, seither unveränderte Antwort. Hilfen und aufgerufene Selbstkontrollen werden gesondert gezählt.</p>' + link('#wiederholen', 'Wiedervorlage öffnen (' + s.review + ')') + '</div><section class="panel chapter-progress"><h2>Nach Kapiteln</h2>' + table(['Kapitel', 'Geöffnet', 'Bearbeitet', 'Richtig / geprüft', 'Selbst bewertet'], chapters.map(c => {
        const rr = c.tasks.map(t => progress.records[t.id]);
        return ['<a href="' + chapterUrl(c) + '">' + c.short + '</a>', progress.visited.includes(c.id) ? 'ja' : '–', rr.filter(isTouched).length + ' / ' + rr.length, rr.filter(r => currentResult(r) === 'right').length + ' / ' + rr.filter(r => currentResult(r)).length, rr.filter(r => r?.self).length];
    })) + '<h2>Abiturtraining</h2>' + table(['Komplex', 'Bearbeitung', 'Selbstbewertung'], cases.map(e => {
        const r = progress.exams[e.id], ss = scoreSummary(e, r);
        return ['<a href="#pruefung/' + e.id + '">' + e.title + '</a>', r?.done ? 'abgegeben' : r && Object.values(r.answers).some(a => a.trim()) ? 'begonnen' : 'offen', ss.complete ? ss.sum + ' / ' + examMax(e) + ' BE' : r?.done ? 'ausstehend / in Arbeit' : '–'];
    })) + '</section><section class="panel noprint"><h2>Lernstand verwalten</h2><div class="button-row"><button id="export">JSON exportieren</button><button id="import">JSON importieren</button><button id="print">Übersicht drucken</button><button id="reset">Daten zurücksetzen</button></div><input id="upload" type="file" accept=".json,application/json" hidden><p role="status" id="file-msg"></p></section>';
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
            if (file.size > 4e6)
                throw Error();
            const candidate = cleanProgress(JSON.parse(await file.text()));
            if (!isCurrentSelection() || !confirm('Gesicherten Lernstand laden und die derzeitigen Antworten in diesem Browser ersetzen?'))
                return;
            progress = candidate;
            persist();
            render();
            $('file-msg').textContent = 'Lernstand geladen.';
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
function training() {
    return chapterPicker() + '<div class="chapter-head"><span class="kicker">Chemisches Gleichgewicht · Kapitel 06</span><h1>Abiturtraining</h1><p>Wähle einen Aufgabenkomplex. Bearbeite die Materialien im Zusammenhang. Zu jeder Teilaufgabe kannst du den Lösungsweg mit Bewertungskriterien öffnen. Nach der Abgabe vergibst du dort deine BE.</p></div>' + trainingTabs() + '<div class="case-grid">' + cases.map((e, i) => '<section class="panel case-card"><span class="kicker">Komplex ' + nn(i + 1) + ' · ' + e.time + ' min · ' + examMax(e) + ' BE</span><h2>' + e.title + '</h2><strong class="tiny">' + e.focus + '</strong><p>' + e.intro + '</p>' + link('#pruefung/' + e.id, progress.exams[e.id]?.done ? 'Zur Auswertung →' : progress.exams[e.id] ? 'Komplex fortsetzen →' : 'Abiturmodus öffnen →') + '</section>').join('') + '</div><div class="pager"><span></span>' + link('#originale', 'Zu den Abituraufgaben →') + '</div>';
}
function trainingTabs(current) {
    return `<nav class="tabs" aria-label="Aufgabenkomplex">${cases.map((e, i) =>
        `<a href="#pruefung/${e.id}" ${e === current ? 'aria-current="page"' : ''}>Komplex ${i + 1}</a>`
    ).join('')}</nav>`;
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
function examPart(p, r) {
    const response = r.done
        ? `<h4>Deine Antwort</h4><div class="exam-answer">${esc(r.answers[p.id]) || 'Ohne Antwort abgegeben.'}</div>`
        : `<label for="${p.id}">Deine Ausarbeitung</label><textarea maxlength="16000" data-part="${p.id}" id="${p.id}">${esc(r.answers[p.id])}</textarea>`;
    return `<section class="panel exam-part" id="teil-${p.id}" tabindex="-1">
        <span class="kicker">${maxPoints(p)} BE · AFB ${['', 'I', 'II', 'III'][p.afb]}</span>
        <h3>${p.title}</h3><p>${p.prompt}</p>
        ${response}${examSolution(p, r)}</section>`;
}
function examView(e) {
    const r = currentExam(e), s = scoreSummary(e, r);
    const route = '#pruefung/' + e.id + '/';
    const contents = '<nav class="crumb" aria-label="Materialien und Arbeitsaufträge">' +
        e.materials.map(([id]) => link(route + id, 'Material ' + id, 'btn')).join('') +
        e.parts.map(p => link(route + p.id, 'Aufgabe ' + p.title.split(')')[0] + ')', 'btn')).join('') + '</nav>';
    const references = (e.chapters || []).map(id => {
        const i = chapters.findIndex(c => c.id === id);
        return link('lernzettel.html#' + id, 'Lernzettel · G ' + nn(i + 1), 'hideprint');
    }).join('');
    const materials = e.materials.map(([id, title, html]) =>
        `<section class="exam-material" id="material-${id}" tabindex="-1">
            <span class="kicker">Material ${id}</span><h3>${title}</h3>${html}</section>`
    ).join('');
    const timeButton = r.done ? '' : `<button class="soft" id="timer">
        ${r.timer ? 'Zeitmessung pausieren' : 'Zeitmessung starten'}</button>`;
    const actions = r.done ? `<section class="panel"><h2>Deine Bewertung</h2>
        <p>Öffne den Lösungsweg der jeweiligen Teilaufgabe, um die BE zu vergeben. Fachlich gleichwertige Lösungswege und richtige Folgerechnungen zählen ebenfalls.</p>
        <p id="exam-total" role="status">${scoreLabel(e, s)}</p>
        <button class="soft" id="exam-restart">Komplex erneut bearbeiten</button></section>`
        : '<div class="button-row"><button class="primary" id="submit-exam">Abgeben und auswerten</button></div>';
    return `<div class="crumb"><a href="#training">← Alle Aufgabenkomplexe</a><a href="lernzettel.html#themen">Lernzettel</a>${references}</div>
        <div class="chapter-head"><span class="kicker">Abiturmodus · ${e.time} min empfohlen · ${examMax(e)} BE</span>
        <h1>${e.title}</h1><p>${e.intro}</p></div>${trainingTabs(e)}
        <div class="exam-workspace"><div class="statusline sheet exam-status">
        <b>${r.done ? 'Auswertung · Selbstbewertung' : 'In Bearbeitung'}</b><span id="clock"></span>${timeButton}</div>
        ${contents}<h2 class="section-h">Materialien</h2>${materials}
        <h2 class="section-h">Arbeitsaufträge</h2>${e.parts.map(p => examPart(p, r)).join('')}
        ${actions}<p class="tiny">Die optionale Uhr zählt die Zeit im geöffneten, sichtbaren Komplex. Es gibt kein Zeitlimit.</p></div>`;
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
    return chapterPicker() + `<div class="chapter-head">
        <span class="kicker">Chemisches Gleichgewicht · Kapitel 07</span><h1>Abituraufgaben</h1>
    </div><div class="original-archive">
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
    root.querySelectorAll('.table-wrap, .lab-plot, .exam-plot, #flow-diagram, .plot-scroll').forEach(el => {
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
function wireExam(e) {
    const r = currentExam(e), $ = x => document.getElementById(x);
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
        clearInterval(interval);
        document.removeEventListener('visibilitychange', visibility);
        window.removeEventListener('pagehide', checkpoint);
    };
    clock();
    main.querySelectorAll('textarea[data-part]').forEach(ta => ta.oninput = () => {
        r.answers[ta.dataset.part] = ta.value;
        persist();
    });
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
    let c = chapters.find(x => x.id === cid), e = cases.find(x => x.id === cid);
    let active = 'start', tab = ['wiederholen', 'ueben', 'vertiefen', 'abiturtraining', 'originale'].includes(area) ? area : 'wiederholen';
    if (route === 'kapitel' && c && (tab === 'ueben' || tab === 'vertiefen') && Object.hasOwn(replacedTasks, id)) {
        const replacement = c.tasks.find(t => t.id === replacedTasks[id]);
        if (replacement && taskUrl(replacement) !== chapterUrl(c, tab, replacement.id)) {
            location.replace(taskUrl(replacement));
            return;
        }
    }
    if (route === 'kapitel' && c)
        main.innerHTML = chapter(c, tab, id);
    else if (route === 'originale') {
        active = 'originale';
        main.innerHTML = renderOriginals();
        target = [...main.querySelectorAll('.original-archive [tabindex="-1"]')]
            .find(element => element.id === cid);
    }
    else if (route === 'training') {
        active = 'training';
        main.innerHTML = training();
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
    main.querySelectorAll('#jump, #task-jump').forEach(select => {
        select.onchange = () => {
            if (select.value)
                location.hash = select.value;
        };
    });
    if (route === 'kapitel' && c) {
        if (tab === 'wiederholen') {
            const flow = document.getElementById('flow-diagram');
            if (flow)
                flow.innerHTML = flowDiagram();
            initLab(c.lab);
            if (id === 'modell')
                target = document.getElementById('modell');
        }
        else if (tab === 'ueben' || tab === 'vertiefen') {
            const t = taskList.find(x => x.id === document.getElementById('active-task').dataset.id);
            wireTask(t);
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
    wireScrollRegions();
    if (target) {
        target.focus();
        target.scrollIntoView();
    }
    else if (move) {
        window.scrollTo(0, 0);
        main.focus({ preventScroll: true });
    }
}
window.addEventListener('hashchange', () => render(true));
render();
