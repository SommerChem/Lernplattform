(() => {
    const modeKey = 'chemielk28-farbschema';
    const paletteKey = 'chemielk28-designpalette';
    const palettes = {
        original: 'Original',
        petrol: 'Petrol',
        salbei: 'Salbei',
        sand: 'Sand',
        violett: 'Violett',
        ocean: 'Ocean'
    };
    const root = document.documentElement;
    const system = window.matchMedia('(prefers-color-scheme: dark)');
    let mode;
    let palette = 'original';
    let modeButton, toggle, options;

    function readPreferences() {
        try {
            mode = localStorage.getItem(modeKey);
            const saved = localStorage.getItem(paletteKey);
            palette = Object.hasOwn(palettes, saved) ? saved : 'original';
        } catch { /* use the current setting or the defaults */ }
    }

    function apply() {
        const dark = mode === 'dark' || (mode !== 'light' && system.matches);
        root.dataset.theme = dark ? 'dark' : 'light';
        root.dataset.palette = palette;
        if (!modeButton) return;

        modeButton.textContent = dark ? '☀ Hellmodus' : '☾ Dunkelmodus';
        modeButton.setAttribute('aria-label', dark ? 'Hellmodus einschalten' : 'Dunkelmodus einschalten');
        toggle.setAttribute('aria-label', 'Farbschema wählen · Aktiv: ' + palettes[palette]);
        toggle.title = 'Farbschema · ' + palettes[palette];
        for (const option of options.querySelectorAll('button')) {
            option.setAttribute('aria-pressed', String(option.dataset.paletteOption === palette));
        }
    }

    function closeOptions(restoreFocus = false) {
        options.hidden = true;
        toggle.setAttribute('aria-expanded', 'false');
        if (restoreFocus) toggle.focus();
    }

    document.addEventListener('DOMContentLoaded', () => {
        const button = document.querySelector('.kurskopf [data-theme-button]');
        if (!button) return;
        const control = document.createElement('div');
        control.className = 'palette-control';
        control.innerHTML = `
            <button type="button" class="palette-toggle" aria-expanded="false" aria-controls="designpaletten">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                     stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M12 3a9 9 0 0 0 0 18h1.1a1.8 1.8 0 0 0 1.3-3.1 1.8 1.8 0 0 1 1.3-3.1H18a3 3 0 0 0 3-3C21 7 17 3 12 3Z"/>
                    <path d="M7.5 12h.1m2-4h.1m4.2-.6h.1m3.3 2.4h.1" stroke-width="2.6"/>
                </svg>
            </button>
            <div class="palette-options" id="designpaletten" role="group" aria-label="Farbschemata" hidden>
                ${Object.entries(palettes).map(([id, name]) => `
                    <button type="button" data-palette-option="${id}" aria-pressed="false">
                        <span class="palette-swatch" aria-hidden="true"></span>
                        <span>${name}</span>
                        <span class="palette-check" aria-hidden="true">✓</span>
                    </button>`).join('')}
            </div>`;
        button.after(control);
        modeButton = button;
        toggle = control.querySelector('.palette-toggle');
        options = control.querySelector('.palette-options');

        modeButton.addEventListener('click', () => {
            mode = root.dataset.theme === 'dark' ? 'light' : 'dark';
            try { localStorage.setItem(modeKey, mode); } catch { /* apply for this visit */ }
            apply();
        });
        toggle.addEventListener('click', () => {
            if (!options.hidden) {
                closeOptions();
                return;
            }
            options.hidden = false;
            toggle.setAttribute('aria-expanded', 'true');
            options.querySelector('[aria-pressed="true"]').focus();
        });
        options.addEventListener('click', event => {
            const option = event.target.closest('[data-palette-option]');
            if (!option) return;
            palette = option.dataset.paletteOption;
            try {
                if (palette === 'original') localStorage.removeItem(paletteKey);
                else localStorage.setItem(paletteKey, palette);
            } catch { /* apply for this visit */ }
            apply();
            closeOptions(true);
        });
        control.addEventListener('keydown', event => {
            if (event.key === 'Escape' && !options.hidden) {
                event.preventDefault();
                closeOptions(true);
                return;
            }
            if (options.hidden || !['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
            const buttons = [...options.querySelectorAll('button')];
            const index = buttons.indexOf(document.activeElement);
            let next = 0;
            if (event.key === 'End') next = buttons.length - 1;
            if (event.key === 'ArrowDown') next = (index + 1) % buttons.length;
            if (event.key === 'ArrowUp') next = (index <= 0 ? buttons.length : index) - 1;
            event.preventDefault();
            buttons[next].focus();
        });
        control.addEventListener('focusout', event => {
            // Safari can blur a button before a click without moving focus to another element.
            if (event.relatedTarget && !control.contains(event.relatedTarget)) closeOptions();
        });
        document.addEventListener('pointerdown', event => {
            if (!control.contains(event.target)) closeOptions();
        });
        apply();
    });

    readPreferences();
    apply();
    system.addEventListener('change', apply);
    window.addEventListener('pageshow', event => {
        if (event.persisted) readPreferences();
        apply();
    });
    window.addEventListener('storage', event => {
        if (event.key === modeKey || event.key === paletteKey || event.key === null) {
            readPreferences();
            apply();
        }
    });
})();
