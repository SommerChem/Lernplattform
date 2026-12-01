(() => {
    const key = 'chemielk28-farbschema';
    const system = window.matchMedia('(prefers-color-scheme: dark)');
    let choice;
    try { choice = localStorage.getItem(key); } catch { /* use system preference */ }
    function apply() {
        const dark = choice === 'dark' || (choice !== 'light' && system.matches);
        document.documentElement.dataset.theme = dark ? 'dark' : 'light';
        document.querySelectorAll('[data-theme-button]').forEach(button => {
            button.textContent = dark ? '☀ Hellmodus' : '☾ Dunkelmodus';
            button.setAttribute('aria-label', dark ? 'Hellmodus einschalten' : 'Dunkelmodus einschalten');
            button.onclick = () => {
                choice = dark ? 'light' : 'dark';
                try { localStorage.setItem(key,choice); } catch { /* applies for this visit */ }
                apply();
            };
        });
    }
    apply();
    document.addEventListener('DOMContentLoaded', apply);
    system.addEventListener('change', apply);
    window.addEventListener('pageshow', apply);
    window.addEventListener('storage', event => {
        if (event.key === key || event.key === null) { choice = event.newValue; apply(); }
    });
})();
