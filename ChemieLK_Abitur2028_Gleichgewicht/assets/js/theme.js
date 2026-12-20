(() => {
    const modeKey = 'chemielk28-farbschema';
    const paletteKey = 'chemielk28-designpalette';
    const styleKey = 'chemielk28-farbmodus';
    const visitKey = 'chemielk28-besuchsfarbe';
    const previousKey = 'chemielk28-letzte-zufallsfarbe';
    const palettes = {
        original: 'Original', petrol: 'Petrol', salbei: 'Salbei', sand: 'Sand', violett: 'Violett', ocean: 'Ocean',
        barbie: 'Barbie-Labor', regenbogen: 'Regenbogen', toxic: 'Toxic Lab', breaking: 'Breaking Bad',
        cyberpunk: 'Cyberpunk', gta: 'GTA 6', flamme: 'Flammenprobe', indikator: 'pH-Indikator',
        pastell: 'Pastell-Labor', nacht: 'Mitternacht im Labor', minecraft: 'Minecraft-Labor', retro: 'Retro 80s',
        tafel: 'Kreidetafel', einhorn: 'Einhorn-Modus', elemente: 'Periodensystem-Modus', abitur: 'Abitur-Endgegner', weihnachten: 'Weihnachten'
    };
    const ids = Object.keys(palettes);
    const groups = [
        ['Klassiker', ids.slice(0, 6)],
        ['Im Labor', ['toxic', 'flamme', 'indikator', 'elemente', 'nacht', 'pastell']],
        ['Popkultur', ['barbie', 'breaking', 'cyberpunk', 'gta', 'minecraft', 'retro']],
        ['Weitere Designs', ['regenbogen', 'einhorn', 'tafel', 'abitur', 'weihnachten']]
    ];
    const modes = {standard: 'Standard', zufall: 'Zufall', chamaeleon: 'Chamäleon'};
    const root = document.documentElement;
    const system = window.matchMedia('(prefers-color-scheme: dark)');
    let storageBlocked = false;
    let mode, fixed, style, visit, modeButton, toggle, options;

    function read(key, session = false) {
        try { return (session ? sessionStorage : localStorage).getItem(key); }
        catch { if (!session) storageBlocked = true; return null; }
    }
    function write(key, value, session = false) {
        try {
            const storage = session ? sessionStorage : localStorage;
            if (value === null) storage.removeItem(key);
            else storage.setItem(key, value);
            return true;
        } catch { if (!session) storageBlocked = true; return false; }
    }
    function pick(...skip) {
        const choices = ids.filter(id => !skip.includes(id));
        return choices[Math.floor(Math.random() * choices.length)];
    }
    function readPreferences() {
        mode = read(modeKey);
        const saved = read(paletteKey);
        fixed = ids.includes(saved) ? saved : 'original';
        const stored = read(styleKey);
        style = Object.hasOwn(modes, stored) ? stored : 'standard';
        visit = read(visitKey, true);
    }
    function randomPalette() {
        if (storageBlocked) {
            style = 'standard';
            return fixed;
        }
        if (ids.includes(visit)) return visit;
        const chosen = pick(read(previousKey), root.dataset.palette || fixed);
        if (!write(visitKey, chosen, true)) {
            style = 'standard';
            return fixed;
        }
        visit = chosen;
        write(previousKey, chosen);
        return visit;
    }

    // Stabile Zuordnung je Fachkapitel, unabhängig von Reiter, Aufgabe und Anker.
    // Saisonmotive ändern die bisherige Chamäleon-Zuordnung nicht.
    const acid = ['protonen','paare','wasser','skala','konstanten','staerke','ph','schwach',
        'salzloesungen','mehrprotonig','puffer','pufferrechnung','indikatoren','chromatografie',
        'neutralisation','massanalyse','titration','leitfaehigkeit','training','originale','lernzettel'];
    const equilibrium = {grundlagen:'tafel', mwg:'nacht', 'le-chatelier':'flamme',
        'haber-bosch':'breaking', loeslichkeit:'pastell', training:'abitur', pruefung:'abitur', originale:'sand'};
    function chapterPalette() {
        const path = location.pathname;
        const file = path.split('/').pop().replace(/\.html$/, '');
        const [section, chapter] = location.hash.slice(1).split('/');
        if (/\/Grundlagen\/[^/]*$/.test(path)) {
            return /^b(0[1-9]|1\d|2[01])$/.test(file) ? ids[Number(file.slice(1))] : 'tafel';
        }
        if (path.includes('/SaeureBase/')) {
            const i = acid.indexOf(file);
            return i < 0 ? 'petrol' : ids[(i * 7 + 11) % 22];
        }
        if (path.includes('/Naturstoffe/Aminosaeuren/')) {
            if (/^A(0[1-9]|1[0-5])$/.test(section)) return ids[Number(section.slice(1)) + 5];
            return section === 'lernzettel' ? 'tafel' : 'violett';
        }
        if (path.includes('/ChemieLK_Abitur2028_Gleichgewicht/')) {
            if (file === 'ester') return 'tafel';
            if (file === 'lernzettel') return 'salbei';
            const key = section === 'kapitel' ? chapter : section;
            return Object.hasOwn(equilibrium, key) ? equilibrium[key] : 'ocean';
        }
        return 'original';
    }
    function apply() {
        const dark = mode === 'dark' || (mode !== 'light' && system.matches);
        const palette = style === 'zufall' ? randomPalette() : style === 'chamaeleon' ? chapterPalette() : fixed;
        root.dataset.theme = dark ? 'dark' : 'light';
        root.dataset.palette = palette;
        root.toggleAttribute('data-farbverlauf', ids.indexOf(palette) >= 6);
        if (!modeButton) return;
        modeButton.textContent = dark ? '☀ Hellmodus' : '☾ Dunkelmodus';
        modeButton.setAttribute('aria-label', dark ? 'Hellmodus einschalten' : 'Dunkelmodus einschalten');
        toggle.title = 'Farbschema wählen · ' + modes[style] + ' · ' + palettes[palette];
        toggle.setAttribute('aria-label', toggle.title);
        const hints = {
            standard: 'Deine Palette bleibt für alle Kapitel gespeichert.',
            zufall: 'Eine Farbe pro Tab. Sie bleibt auch beim Neuladen gleich.',
            chamaeleon: 'Jedes Kapitel hat eine feste Farbe.'
        };
        options.querySelector('.palette-info').textContent = storageBlocked ?
            'Speicher gesperrt. Änderungen gelten nur auf dieser Seite.' : hints[style] +
            (style === 'standard' ? '' : ' Zurück mit Standard (' + palettes[fixed] + ').');
        options.querySelector('.palette-current').textContent = 'Aktiv · ' + palettes[palette];
        for (const b of options.querySelectorAll('[data-palette-option], [data-farbmodus], [data-licht]')) {
            const d = b.dataset;
            b.setAttribute('aria-pressed', String(d.paletteOption === palette || d.farbmodus === style || d.licht === root.dataset.theme));
        }
    }
    function light(value) {
        mode = value;
        write(modeKey, mode);
        apply();
    }
    function closeOptions() {
        options.close();
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus({preventScroll: true});
    }

    document.addEventListener('DOMContentLoaded', () => {
        // Einige lokale WebViews erkennen den SVG-Dateityp nicht.
        const mark = document.querySelector('.kurskopf .brand img');
        if (mark) {
            const fallback = () => {
                mark.outerHTML = '<svg width="37" height="37" aria-hidden="true" style="flex:none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="#173d47"/><g fill="none" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.7"><path stroke="#a8e2cb" d="M10 19h27l-8-7"/><path stroke="#f2bc73" d="M38 29H11l8 7"/></g></svg>';
            };
            if (mark.complete && !mark.naturalWidth) fallback();
            else mark.addEventListener('error', fallback, {once: true});
        }
        const button = document.querySelector('[data-theme-button]');
        if (!button) return;
        const control = document.createElement('div');
        control.className = 'palette-control';
        control.innerHTML = `
            <button type="button" class="palette-toggle" aria-expanded="false" aria-haspopup="dialog" aria-controls="designpaletten">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                     stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M12 3a9 9 0 0 0 0 18h1.1a1.8 1.8 0 0 0 1.3-3.1 1.8 1.8 0 0 1 1.3-3.1H18a3 3 0 0 0 3-3C21 7 17 3 12 3Z"/>
                    <path d="M7.5 12h.1m2-4h.1m4.2-.6h.1m3.3 2.4h.1" stroke-width="2.6"/>
                </svg>
            </button>
            <dialog id="designpaletten" aria-labelledby="farben-titel">
              <div class="palette-head">
                <div><h2 id="farben-titel">Farben</h2><span class="palette-current" aria-live="polite"></span></div>
                <div class="palette-segment" role="group" aria-label="Helligkeit">
                  <button type="button" data-licht="light">☀ Hell</button>
                  <button type="button" data-licht="dark">☾ Dunkel</button>
                </div>
                <button type="button" data-close aria-label="Schließen">×</button>
              </div>
              <div class="palette-segment" role="group" aria-label="Farbmodus" aria-describedby="farben-hilfe">
                ${Object.entries(modes).map(([id,name]) => `<button type="button" data-farbmodus="${id}">${name}</button>`).join('')}
              </div>
              <p class="palette-info" id="farben-hilfe"></p>
              <div class="palette-list">
                ${groups.map(([group, entries]) => `<section><h3>${group}</h3><div>
                  ${entries.map(id => `<button type="button" data-palette-option="${id}">
                    <span class="palette-swatch" aria-hidden="true"></span><span>${palettes[id]}</span>
                    <span class="palette-check" aria-hidden="true">✓</span></button>`).join('')}
                </div></section>`).join('')}
              </div>
              <div class="palette-footer">
                <button type="button" data-dice>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" stroke-width="1.8" fill="none"/>
                    <circle cx="7" cy="7" r="1.6"/><circle cx="17" cy="7" r="1.6"/><circle cx="12" cy="12" r="1.6"/>
                    <circle cx="7" cy="17" r="1.6"/><circle cx="17" cy="17" r="1.6"/>
                  </svg>Überrasch mich</button>
                <span>Einmal würfeln und als Standard speichern</span>
              </div>
            </dialog>`;
        button.after(control);
        modeButton = button;
        toggle = control.querySelector('.palette-toggle');
        options = control.querySelector('dialog');
        modeButton.addEventListener('click', () => light(root.dataset.theme === 'dark' ? 'light' : 'dark'));
        toggle.addEventListener('click', () => {
            options.showModal();
            toggle.setAttribute('aria-expanded', 'true');
            options.querySelector('[data-farbmodus][aria-pressed=true]').focus({preventScroll:true});
            options.querySelector('.palette-list').scrollTop = 0;
        });
        // Kein Schließen per focusout: Safari kann den Fokus vor dem Klick verlieren.
        options.addEventListener('cancel', event => { event.preventDefault(); closeOptions(); });
        options.addEventListener('click', event => {
            if (event.target === options) {
                const r = options.getBoundingClientRect();
                if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) closeOptions();
                return;
            }
            const b = event.target.closest('button');
            if (!b) return;
            const d = b.dataset;
            if ('close' in d) return closeOptions();
            if (d.licht) return light(d.licht);
            if (d.farbmodus) {
                style = d.farbmodus;
                write(styleKey, style);
                apply();
                return;
            }
            fixed = d.paletteOption || pick(root.dataset.palette);
            style = 'standard';
            write(paletteKey, fixed === 'original' ? null : fixed);
            write(styleKey, style);
            apply();
            closeOptions();
        });
        options.addEventListener('keydown', event => {
            if (event.key === 'Escape') {
                event.preventDefault();
                closeOptions();
                return;
            }
            if (!['ArrowDown','ArrowUp','ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
            const buttons = [...options.querySelectorAll('button')];
            const index = buttons.indexOf(document.activeElement);
            const back = ['ArrowUp','ArrowLeft'].includes(event.key);
            const next = event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length-1 :
                (index + (back ? -1 : 1) + buttons.length) % buttons.length;
            event.preventDefault();
            buttons[next].focus();
        });
        apply();
    });
    readPreferences();
    apply();
    system.addEventListener('change', apply);
    window.addEventListener('hashchange', apply);
    window.addEventListener('pageshow', event => {
        if (event.persisted) readPreferences();
        apply();
    });
    window.addEventListener('storage', event => {
        if ([modeKey, paletteKey, styleKey, null].includes(event.key)) {
            readPreferences();
            apply();
        }
    });
})();
