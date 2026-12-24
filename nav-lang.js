// Translates the menu on the standalone pages (about, pricing, business, policy) for Russian readers.
(function () {
  function lang() { try { var s = localStorage.getItem('rl_lang'); if (s === 'en' || s === 'ru') return s; } catch (e) {} return (navigator.language || '').indexOf('ru') === 0 ? 'ru' : 'en'; }
  if (lang() !== 'ru') return;
  var T = { '/roles/': 'Гайды', '/match-check.html': 'Проверить резюме', '/about.html': 'О сервисе', '/blog/': 'Блог', '/business.html': 'Для бизнеса' };
  document.querySelectorAll('body > nav .nav-links a, .nav-mobile a').forEach(function (a) {
    var href = a.getAttribute('href');
    if (T[href]) a.textContent = T[href];
    else if (href.indexOf('mailto:') === 0) a.textContent = 'Контакт';
    else if (href === '/') a.textContent = 'Загрузить резюме →';
  });
})();
