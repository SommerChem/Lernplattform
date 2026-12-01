(() => {
  const values = new Map();
  const base = new URL('../', location.href).pathname + 'abi-original:';
  function restore() {
    document.querySelectorAll('textarea[data-original]').forEach(field => {
      const key = base + field.dataset.original;
      try { field.value = values.get(key) ?? localStorage.getItem(key) ?? ''; }
      catch { field.value = values.get(key) ?? ''; }
    });
  }
  document.addEventListener('input', event => {
    const field = event.target;
    if (!field.matches('textarea[data-original]')) return;
    const key = base + field.dataset.original;
    values.set(key, field.value);
    try { localStorage.setItem(key, field.value); } catch {}
  });
  restore();
  window.addEventListener('hashchange', restore);
  window.addEventListener('pageshow', restore);
})();
