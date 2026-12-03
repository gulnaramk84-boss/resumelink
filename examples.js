/* Sample profiles (all people and data are invented) and the card colour of a profile. */
(function () {
  var LABELS = {
    ru: { summary: 'О себе', experience: 'Опыт', education: 'Образование', contacts: 'Контакты', languages: 'Языки', hobbies: 'Интересы', links: 'Ссылки' },
    en: { summary: 'Summary', experience: 'Experience', education: 'Education', contacts: 'Contacts', languages: 'Languages', hobbies: 'Hobbies', links: 'Links' }
  };
  var TXT = {
    ru: { all: 'Все', tech: 'Технологии и дизайн', people: 'Люди и сервис', biz: 'Бизнес и финансы', start: 'Начало карьеры', open: 'Открыть пример →', note: 'Это примеры: все имена, места работы и цифры вымышлены.', skills: 'Ключевые навыки', fake: 'Это вымышленный пример.', ex: '(пример)' },
    en: { all: 'All', tech: 'Tech and design', people: 'People and service', biz: 'Business and finance', start: 'First job', open: 'Open example →', note: 'These are samples: every name, employer and number is invented.', skills: 'Key skills', fake: 'This is an invented example.', ex: '(sample)' }
  };
  // each language: name, title, tags, summary, jobs [place, role, period, text], school [place, degree, year], languages, hobbies, city
  var PEOPLE = [
    { theme: 'green', group: 'tech', mail: 'dana',
      ru: ['Дана Серикова', 'Графический дизайнер', ['Figma', 'Айдентика', 'Вёрстка'], 'Делаю айдентику и макеты для небольших брендов.', [['Дизайн-студия', 'Дизайнер', '2022 — сейчас', 'Разработала 14 фирменных стилей и гайдлайны к ним.'], ['Типография', 'Верстальщик', '2020 — 2022', 'Готовила макеты каталогов и упаковки к печати.']], ['Колледж искусств', 'Графический дизайн', '2020'], ['Русский', 'Казахский', 'Английский (B1)'], ['Леттеринг', 'Керамика'], 'Алматы'],
      en: ['Dana Reed', 'Graphic Designer', ['Figma', 'Branding', 'Layout'], 'I design identities and layouts for small brands.', [['Design studio', 'Designer', '2022 — now', 'Created 14 brand identities with usage guides.'], ['Print house', 'Layout artist', '2020 — 2022', 'Prepared catalogues and packaging for print.']], ['College of Art', 'Graphic design', '2020'], ['English', 'Spanish (B1)'], ['Lettering', 'Pottery'], 'Leeds'] },
    { theme: 'charcoal', group: 'tech', mail: 'timur',
      ru: ['Тимур Алиев', 'Веб-разработчик', ['JavaScript', 'React', 'Git'], 'Пишу быстрые и понятные веб-приложения.', [['ИТ-компания', 'Фронтенд-разработчик', '2023 — сейчас', 'Ускорил загрузку главной страницы с 6 до 2 секунд.'], ['Фриланс', 'Разработчик', '2021 — 2023', 'Сделал 11 сайтов для местного бизнеса.']], ['Технический университет', 'Информатика', '2022'], ['Русский', 'Узбекский', 'Английский (B2)'], ['Шахматы', 'Велосипед'], 'Ташкент'],
      en: ['Tom Hale', 'Web Developer', ['JavaScript', 'React', 'Git'], 'I build fast, clear web applications.', [['Software company', 'Front-end developer', '2023 — now', 'Cut home page load time from 6 to 2 seconds.'], ['Freelance', 'Developer', '2021 — 2023', 'Delivered 11 websites for local businesses.']], ['University of Technology', 'Computer science', '2022'], ['English', 'German (A2)'], ['Chess', 'Cycling'], 'Bristol'] },
    { theme: 'navy', group: 'biz', mail: 'gulmira',
      ru: ['Гульмира Токтосунова', 'Главный бухгалтер', ['1С', 'Налоги', 'Отчётность'], 'Навожу порядок в учёте и сдаю отчётность в срок.', [['Торговая компания', 'Главный бухгалтер', '2019 — сейчас', 'Сократила закрытие месяца с 10 до 4 дней.'], ['Производство', 'Бухгалтер', '2014 — 2019', 'Вела расчёт зарплаты для 120 сотрудников.']], ['Экономический университет', 'Бухгалтерский учёт', '2014'], ['Кыргызский', 'Русский'], ['Сад', 'Чтение'], 'Бишкек'],
      en: ['Grace Turner', 'Chief Accountant', ['Tax', 'Reporting', 'Excel'], 'I keep the books in order and file on time.', [['Trading company', 'Chief accountant', '2019 — now', 'Cut month-end close from 10 days to 4.'], ['Manufacturer', 'Accountant', '2014 — 2019', 'Ran payroll for 120 employees.']], ['School of Economics', 'Accounting', '2014'], ['English'], ['Gardening', 'Reading'], 'Manchester'] },
    { theme: 'amber', group: 'people', mail: 'marina',
      ru: ['Марина Ковалёва', 'Учитель начальных классов', ['Методики', 'Работа с родителями', 'Проекты'], 'Учу детей так, чтобы им было интересно приходить в класс.', [['Школа', 'Учитель', '2017 — сейчас', 'Запустила читательский клуб, в нём 40 детей.'], ['Детский центр', 'Педагог', '2015 — 2017', 'Вела занятия по подготовке к школе.']], ['Педагогический университет', 'Начальное образование', '2015'], ['Русский', 'Английский (A2)'], ['Театр', 'Походы'], 'Казань'],
      en: ['Mary Collins', 'Primary School Teacher', ['Lesson design', 'Parents', 'Projects'], 'I teach so that children want to come to class.', [['Primary school', 'Teacher', '2017 — now', 'Started a reading club with 40 pupils.'], ['Children’s centre', 'Educator', '2015 — 2017', 'Ran school readiness classes.']], ['College of Education', 'Primary education', '2015'], ['English', 'French (A2)'], ['Theatre', 'Hiking'], 'York'] },
    { theme: 'green', group: 'people', mail: 'aigerim',
      ru: ['Айгерим Нурланова', 'Медицинская сестра', ['Процедуры', 'Уход', 'Триаж'], 'Спокойно и внимательно работаю с пациентами.', [['Городская клиника', 'Медсестра', '2020 — сейчас', 'Веду процедурный кабинет, обучила 5 новых сотрудников.'], ['Поликлиника', 'Младшая медсестра', '2018 — 2020', 'Помогала на приёме и вела записи.']], ['Медицинский колледж', 'Сестринское дело', '2018'], ['Казахский', 'Русский'], ['Йога', 'Выпечка'], 'Астана'],
      en: ['Aisha Khan', 'Registered Nurse', ['Procedures', 'Patient care', 'Triage'], 'Calm and attentive with every patient.', [['City clinic', 'Nurse', '2020 — now', 'Run the treatment room and trained 5 new colleagues.'], ['Health centre', 'Assistant nurse', '2018 — 2020', 'Supported appointments and records.']], ['School of Nursing', 'Nursing', '2018'], ['English', 'Urdu'], ['Yoga', 'Baking'], 'Birmingham'] },
    { theme: 'amber', group: 'people', mail: 'artem',
      ru: ['Артём Волков', 'Шеф-повар', ['Меню', 'Себестоимость', 'Команда'], 'Составляю меню и держу кухню в порядке.', [['Ресторан', 'Шеф-повар', '2021 — сейчас', 'Обновил меню и снизил списания продуктов на 18%.'], ['Кафе', 'Повар горячего цеха', '2017 — 2021', 'Отвечал за горячие блюда в смену до 200 гостей.']], ['Кулинарный колледж', 'Технология питания', '2017'], ['Русский', 'Английский (A2)'], ['Рынки специй', 'Рыбалка'], 'Новосибирск'],
      en: ['Arthur Wolfe', 'Head Chef', ['Menus', 'Food cost', 'Team'], 'I write menus and run a tidy kitchen.', [['Restaurant', 'Head chef', '2021 — now', 'Rebuilt the menu and cut food waste by 18%.'], ['Café', 'Line cook', '2017 — 2021', 'Ran the hot section for up to 200 guests a shift.']], ['Culinary college', 'Professional cookery', '2017'], ['English', 'Italian (A2)'], ['Spice markets', 'Fishing'], 'Glasgow'] },
    { theme: 'navy', group: 'biz', mail: 'ruslan',
      ru: ['Руслан Ибраев', 'Менеджер по продажам', ['Переговоры', 'CRM', 'B2B'], 'Строю долгие отношения с клиентами.', [['Поставщик оборудования', 'Менеджер по продажам', '2020 — сейчас', 'Выполнял план на 112% два года подряд, привёл 30 клиентов.'], ['Салон связи', 'Консультант', '2018 — 2020', 'Стал лучшим продавцом точки по итогам года.']], ['Университет управления', 'Менеджмент', '2018'], ['Русский', 'Кыргызский', 'Английский (B1)'], ['Футбол', 'Подкасты'], 'Ош'],
      en: ['Ryan Brooks', 'Sales Manager', ['Negotiation', 'CRM', 'B2B'], 'I build long client relationships.', [['Equipment supplier', 'Sales manager', '2020 — now', 'Hit 112% of target two years running and won 30 clients.'], ['Phone store', 'Consultant', '2018 — 2020', 'Top seller of the store for the year.']], ['Business school', 'Management', '2018'], ['English'], ['Football', 'Podcasts'], 'Cardiff'] },
    { theme: 'charcoal', group: 'start', mail: 'sofia',
      ru: ['София Ли', 'Выпускница, маркетинг', ['Соцсети', 'Тексты', 'Волонтёрство'], 'Ищу первую работу в маркетинге. Уже есть учебные и волонтёрские проекты.', [['Благотворительный фонд', 'Волонтёр по соцсетям', '2025 — 2026', 'Вела страницу фонда, подписчиков стало вдвое больше.'], ['Университет', 'Организатор мероприятий', '2024 — 2025', 'Помогла провести ярмарку вакансий на 600 гостей.']], ['Университет', 'Маркетинг', '2026'], ['Русский', 'Корейский (A2)', 'Английский (B2)'], ['Фотография', 'Танцы'], 'Владивосток'],
      en: ['Sophie Lee', 'Marketing Graduate', ['Social media', 'Writing', 'Volunteering'], 'Looking for a first marketing job, with study and volunteer projects behind me.', [['Charity', 'Social media volunteer', '2025 — 2026', 'Ran the charity page and doubled its followers.'], ['University', 'Event organiser', '2024 — 2025', 'Helped run a careers fair for 600 visitors.']], ['University', 'Marketing', '2026'], ['English', 'Korean (A2)'], ['Photography', 'Dancing'], 'Nottingham'] }
  ];

  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function initials(name) { return name.split(' ').map(function (w) { return w.charAt(0); }).join('').slice(0, 2); }

  function profile(p, lang) {
    var d = p[lang], t = TXT[lang];
    return {
      labels: LABELS[lang], name: d[0], title: d[1],
      contacts: { p: '', e: p.mail + '@example.com', l: d[8] }, socials: { li: '', gh: '', tg: '' },
      summary: d[3] + ' ' + t.fake, atsScore: 88, atsTips: [], atsWeaknesses: [],
      experience: d[4].map(function (j) { return { c: j[0] + ' ' + t.ex, p: j[1], t: j[2], d: j[3] }; }),
      education: [{ s: d[5][0] + ' ' + t.ex, d: d[5][1], y: d[5][2] }],
      languages: d[6], hobbies: d[7], additional: [{ title: t.skills, content: d[2].join(', ') }],
      _theme: p.theme, _example: true
    };
  }

  var filter = 'all';
  function render(box) {
    var lang = box.getAttribute('data-lang') === 'en' ? 'en' : 'ru', t = TXT[lang];
    box.textContent = '';
    var bar = el('div', 'rl-ex-filters'), grid = el('div', 'rl-ex-grid');
    function show() {
      [].forEach.call(bar.children, function (b) { b.setAttribute('aria-pressed', b.dataset.g === filter); });
      [].forEach.call(grid.children, function (c) { c.hidden = filter !== 'all' && c.dataset.g !== filter; });
    }
    ['all', 'tech', 'people', 'biz', 'start'].forEach(function (g) {
      var b = el('button', '', t[g]); b.type = 'button'; b.dataset.g = g;
      b.onclick = function () { filter = g; show(); };
      bar.appendChild(b);
    });
    PEOPLE.forEach(function (p) {
      var d = p[lang], c = el('button', 'rl-ex rl-t-' + p.theme), tags = el('span', 'rl-ex-tags');
      c.type = 'button'; c.dataset.g = p.group;
      d[2].forEach(function (x) { tags.appendChild(el('span', '', x)); });
      c.append(el('span', 'rl-ex-av', initials(d[0])), el('strong', '', d[0]), el('span', 'rl-ex-role', d[1]), tags, el('em', '', t.open));
      c.onclick = function () { if (window.__RL_OPEN_EXAMPLE__) window.__RL_OPEN_EXAMPLE__(profile(p, lang)); };
      grid.appendChild(c);
    });
    box.append(bar, grid, el('p', 'rl-ex-note', t.note));
    show();
  }

  function paint(theme) {
    document.body.setAttribute('data-rl-theme', theme);
    [].forEach.call(document.querySelectorAll('.rl-colors button'), function (b) { b.setAttribute('aria-pressed', b.dataset.c === theme); });
  }
  // called whenever a profile is shown
  window.rlOnData = function (data) {
    var own = window.__RL_IS_OWNER__;
    var theme = data._theme || (own && localStorage.getItem('rl_theme')) || 'green';
    if (own) localStorage.setItem('rl_theme', theme);
    paint(theme);
    setTimeout(function () { paint(theme); }, 80);
  };
  // called when the owner picks a colour: the choice travels with the profile, so visitors see it too
  var timer;
  window.rlPickTheme = function (theme) {
    paint(theme);
    var data = window.__RL_RESUME_DATA__, id = window.__RL_ID;
    if (!data || data._example || !window.__RL_IS_OWNER__) return;
    data._theme = theme;
    if (!id) return;
    if (data._slug) data._id = id;
    clearTimeout(timer);
    timer = setTimeout(function () {
      fetch(WORKER_URL + '/save', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: id, data: data }) }).catch(function () {});
    }, 700);
  };
  // "Make one like this" under a sample keeps its colour for the new profile
  document.addEventListener('click', function (e) {
    var d = window.__RL_RESUME_DATA__;
    if (d && d._example && e.target.closest && e.target.closest('.rl-guest-cta a')) localStorage.setItem('rl_theme', d._theme);
  }, true);

  new MutationObserver(function () {
    var box = document.getElementById('rl-examples');
    if (box && (!box.firstChild || box.dataset.done !== box.getAttribute('data-lang'))) { box.dataset.done = box.getAttribute('data-lang'); render(box); }
  }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-lang'] });
})();
