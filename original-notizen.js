(() => {
  const values = new Map();
  const base = new URL('../', location.href).pathname + 'abi-original:';
  function warn(field) {
    const status = document.querySelector('[data-original-status]');
    if (!status) return;
    status.textContent = 'Speichern ist eingeschränkt. Sichere deine Notizen vor dem Verlassen der Seite.';
    if (field.nextElementSibling?.hasAttribute('data-original-warnung')) return;
    const hint = document.createElement('p');
    hint.setAttribute('role', 'status');
    hint.setAttribute('data-original-warnung', '');
    hint.textContent = status.textContent;
    field.after(hint);
  }
  function restore() {
    document.querySelectorAll('textarea[data-original]').forEach(field => {
      const key = base + field.dataset.original;
      try { field.value = values.get(key) ?? localStorage.getItem(key) ?? ''; }
      catch { field.value = values.get(key) ?? ''; warn(field); }
    });
  }
  document.addEventListener('input', event => {
    const field = event.target;
    if (!field.matches('textarea[data-original]')) return;
    const key = base + field.dataset.original;
    values.set(key, field.value);
    try { window.lkSchreibspeicher().setItem(key, field.value); } catch { warn(field); }
  });
  restore();
  window.addEventListener('hashchange', restore);
  window.addEventListener('pageshow', restore);
})();
