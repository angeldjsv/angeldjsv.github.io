(() => {
  const page = location.pathname.split('/').pop() || 'index.html';
  const spanish = page.endsWith('-es.html');
  const explicit = new URLSearchParams(location.search).get('lang');
  const key = 'angel-portfolio-language';
  const read = () => { try { return localStorage.getItem(key); } catch { return null; } };
  const save = value => { try { localStorage.setItem(key, value); } catch {} };
  if (explicit === 'en' || explicit === 'es') save(explicit);
  const preferred = explicit || read();
  if (!spanish && preferred === 'es') {
    location.replace(page.replace('.html', '-es.html') + location.hash);
    return;
  }
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-language]').forEach(link => {
      const lang = link.dataset.language;
      link.href = link.getAttribute('href') + '?lang=' + lang + location.hash;
      link.addEventListener('click', () => save(lang));
    });
  });
})();

