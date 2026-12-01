/* Connect the learner's own exam booklet to the cited pages for this visit. */
(() => {
  const booklets = new Map();

  function update(section) {
    const year = section.dataset.booklet;
    const url = booklets.get(year)?.url;
    for (const link of section.querySelectorAll('[data-pdf-page]')) {
      link.hidden = !url;
      if (url) link.href = url + '#page=' + link.dataset.pdfPage;
      else link.removeAttribute('href');
    }
    const label = section.querySelector('[data-filename]');
    if (label) label.textContent = booklets.get(year)?.name || '';
  }

  document.addEventListener('change', event => {
    const input = event.target.closest('[data-select-booklet]');
    if (!input || !input.files.length) return;
    const section = input.closest('[data-booklet]');
    const file = input.files[0];
    const previous = booklets.get(section.dataset.booklet);
    if (previous) URL.revokeObjectURL(previous.url);
    booklets.set(section.dataset.booklet, {url: URL.createObjectURL(file), name: file.name});
    update(section);
  });
  function restore() {
    document.querySelectorAll('[data-booklet]').forEach(update);
  }
  window.addEventListener('DOMContentLoaded', restore);
  window.addEventListener('hashchange', () => requestAnimationFrame(restore));
})();

