/* Sample profiles (all people and data are invented) and the card colour of a profile. */
(function () {
  var LABELS = {
    ru: { summary: 'О себе', experience: 'Опыт', education: 'Образование', contacts: 'Контакты', languages: 'Языки', hobbies: 'Интересы', links: 'Ссылки' },
    en: { summary: 'Summary', experience: 'Experience', education: 'Education', contacts: 'Contacts', languages: 'Languages', hobbies: 'Hobbies', links: 'Links' }
  };
  var TXT = {
    ru: { all: 'Все', tech: 'Технологии и дизайн', people: 'Люди и сервис', biz: 'Бизнес и финансы', start: 'Начало карьеры', open: 'Открыть пример →', note: 'Это примеры: все имена, места работы и цифры вымышлены.', skills: 'Ключевые навыки', courses: 'Курсы', results: 'Проекты и достижения', want: 'Что ищу', invite: 'Хотите, чтобы ваше красивое резюме увидели и пригласили вас на работу? Загрузите его и под готовой карточкой дайте согласие на показ на главной. Укажите рабочие телефон и почту, а не личные.', cta: 'Загрузить резюме', real: 'Профили наших пользователей', fake: 'Это вымышленный пример.', ex: '(пример)' },
    en: { all: 'All', tech: 'Tech and design', people: 'People and service', biz: 'Business and finance', start: 'First job', open: 'Open example →', note: 'These are samples: every name, employer and number is invented.', skills: 'Key skills', courses: 'Courses', results: 'Projects and results', want: 'Looking for', invite: 'Want your beautiful resume to be seen and to be invited to work? Upload it and, under your finished card, agree to have it shown on the home page. Use a work phone and email, not personal ones.', cta: 'Upload resume', real: 'Profiles from our users', fake: 'This is an invented example.', ex: '(sample)' }
  };
  var PEOPLE = [
    {"theme":"green","group":"tech","mail":"dana","phone":"+7 700 000 00 00","ru":{"n":"Дана Серикова","r":"Графический дизайнер","tags":["Figma","Айдентика","Вёрстка"],"city":"Алматы","exp":"5 лет опыта","sum":"Графический дизайнер с опытом 5 лет. Делаю айдентику, упаковку и макеты для небольших брендов: от первой беседы о задаче до файлов, готовых к печати. Люблю, когда красиво и при этом удобно читать.","jobs":[["Дизайн-студия","Графический дизайнер","2022 — сейчас","Разработала 14 фирменных стилей с правилами использования. Веду проект от брифа до передачи файлов. Собрала библиотеку шаблонов, и макеты для соцсетей стали готовиться вдвое быстрее."],["Типография","Верстальщик","2020 — 2022","Готовила к печати каталоги до 120 страниц и упаковку. Проверяла цвета и вылеты, переделок стало заметно меньше."],["Фриланс","Дизайнер","2019 — 2020","Делала логотипы и меню для кафе и мастерских."]],"edu":[["Колледж искусств","Графический дизайн","2020"],["Онлайн-школа","Курс по типографике","2022"]],"skills":"Figma, Illustrator, InDesign, Photoshop, фирменный стиль, предпечатная подготовка, работа с заказчиком","courses":"Типографика и сетки; дизайн упаковки","results":"Фирменный стиль пекарни: логотип, коробки, вывеска. Каталог мебели на 96 страниц.","want":"Позицию дизайнера в команде бренда или студии, можно удалённо.","langs":["Русский (родной)","Казахский (свободно)","Английский (B1)"],"hobbies":["Леттеринг","Керамика","Плакаты"]},"en":{"n":"Dana Reed","r":"Graphic Designer","tags":["Figma","Branding","Layout"],"city":"Leeds","exp":"5 years of experience","sum":"Graphic designer with five years of experience. I create identities, packaging and layouts for small brands, from the first brief to print-ready files. I like work that is beautiful and easy to read.","jobs":[["Design studio","Graphic designer","2022 — now","Created 14 brand identities with usage guides. Lead projects from brief to handover. Built a template library that halved the time needed for social media layouts."],["Print house","Layout artist","2020 — 2022","Prepared catalogues of up to 120 pages and packaging for print. Checked colour and bleed, which noticeably reduced reprints."],["Freelance","Designer","2019 — 2020","Designed logos and menus for cafés and workshops."]],"edu":[["College of Art","Graphic design","2020"],["Online school","Typography course","2022"]],"skills":"Figma, Illustrator, InDesign, Photoshop, brand identity, prepress, client work","courses":"Typography and grids; packaging design","results":"A bakery identity: logo, boxes and signage. A 96-page furniture catalogue.","want":"A designer role in a brand team or studio, remote is fine.","langs":["English (native)","Spanish (B1)"],"hobbies":["Lettering","Pottery","Posters"]}},
    {"theme":"charcoal","group":"tech","mail":"timur","phone":"+998 00 000 00 00","ru":{"n":"Тимур Алиев","r":"Веб-разработчик","tags":["JavaScript","React","Git"],"city":"Ташкент","exp":"4 года опыта","sum":"Фронтенд-разработчик с опытом 4 года. Пишу быстрые и понятные веб-приложения, внимательно отношусь к доступности и скорости загрузки. Объясняю технические вещи простыми словами.","jobs":[["ИТ-компания","Фронтенд-разработчик","2023 — сейчас","Ускорил загрузку главной страницы с 6 до 2 секунд. Перевёл личный кабинет на React. Ввёл проверку кода перед выпуском, и ошибок после обновлений стало меньше."],["Веб-студия","Младший разработчик","2022 — 2023","Верстал адаптивные страницы и формы заказа, подключал оплату и аналитику."],["Фриланс","Разработчик","2021 — 2022","Сделал 11 сайтов для местного бизнеса."]],"edu":[["Технический университет","Информатика","2022"],["Онлайн-курс","Продвинутый JavaScript","2023"]],"skills":"JavaScript, TypeScript, React, HTML, CSS, Git, REST API, тестирование, оптимизация скорости","courses":"Алгоритмы; веб-доступность","results":"Приложение для записи в барбершоп. Открытая библиотека компонентов форм.","want":"Роль фронтенд-разработчика в продуктовой команде.","langs":["Узбекский (родной)","Русский (свободно)","Английский (B2)"],"hobbies":["Шахматы","Велосипед","Открытые проекты"]},"en":{"n":"Tom Hale","r":"Web Developer","tags":["JavaScript","React","Git"],"city":"Bristol","exp":"4 years of experience","sum":"Front-end developer with four years of experience. I build fast, clear web applications and care about accessibility and load time. I explain technical things in plain words.","jobs":[["Software company","Front-end developer","2023 — now","Cut home page load time from 6 to 2 seconds. Moved the account area to React. Introduced code review before release, so fewer bugs reached users."],["Web studio","Junior developer","2022 — 2023","Built responsive pages and order forms, connected payments and analytics."],["Freelance","Developer","2021 — 2022","Delivered 11 websites for local businesses."]],"edu":[["University of Technology","Computer science","2022"],["Online course","Advanced JavaScript","2023"]],"skills":"JavaScript, TypeScript, React, HTML, CSS, Git, REST APIs, testing, performance","courses":"Algorithms; web accessibility","results":"A booking app for a barbershop. An open-source form component library.","want":"A front-end role in a product team.","langs":["English (native)","German (A2)"],"hobbies":["Chess","Cycling","Open source"]}},
    {"theme":"navy","group":"biz","mail":"gulmira","phone":"+996 000 000 000","ru":{"n":"Гульмира Токтосунова","r":"Главный бухгалтер","tags":["1С","Налоги","Отчётность"],"city":"Бишкек","exp":"12 лет опыта","sum":"Главный бухгалтер с опытом 12 лет в торговле и производстве. Выстраиваю учёт так, чтобы отчётность сдавалась вовремя, а руководитель в любой день понимал, где деньги.","jobs":[["Торговая компания","Главный бухгалтер","2019 — сейчас","Сократила закрытие месяца с 10 до 4 дней. Руковожу командой из 3 человек. Перевела склад и бухгалтерию в единую базу, расхождения почти исчезли."],["Производственное предприятие","Бухгалтер","2014 — 2019","Вела расчёт зарплаты для 120 сотрудников, учёт материалов и расчёты с поставщиками."],["Сервисная фирма","Помощник бухгалтера","2013 — 2014","Обрабатывала первичные документы и акты сверки."]],"edu":[["Экономический университет","Бухгалтерский учёт и аудит","2014"],["Учебный центр","Курс по налогам","2024"]],"skills":"1С:Бухгалтерия, налоговый учёт, управленческая отчётность, расчёт зарплаты, Excel, подготовка к проверкам","courses":"Налоговое законодательство; управленческий учёт","results":"Внедрила платёжный календарь. Провела компанию через плановую проверку без доначислений.","want":"Должность главного бухгалтера или финансового менеджера.","langs":["Кыргызский (родной)","Русский (свободно)"],"hobbies":["Сад","Чтение","Прогулки в горах"]},"en":{"n":"Grace Turner","r":"Chief Accountant","tags":["Tax","Reporting","Excel"],"city":"Manchester","exp":"12 years of experience","sum":"Chief accountant with twelve years in trade and manufacturing. I set up the books so that filings go in on time and managers always know where the money is.","jobs":[["Trading company","Chief accountant","2019 — now","Cut month-end close from 10 days to 4. Lead a team of three. Moved stock and accounts into one system, and mismatches nearly disappeared."],["Manufacturer","Accountant","2014 — 2019","Ran payroll for 120 employees, materials accounting and supplier payments."],["Service firm","Accounts assistant","2013 — 2014","Processed source documents and reconciliations."]],"edu":[["School of Economics","Accounting and audit","2014"],["Training centre","Tax course","2024"]],"skills":"Accounting software, tax, management reporting, payroll, Excel, audit preparation","courses":"Tax rules; management accounting","results":"Introduced a payment calendar. Took the company through a scheduled audit with no extra charges.","want":"A chief accountant or finance manager role.","langs":["English (native)"],"hobbies":["Gardening","Reading","Hill walking"]}},
    {"theme":"amber","group":"people","mail":"marina","phone":"+7 900 000 00 00","ru":{"n":"Марина Ковалёва","r":"Учитель начальных классов","tags":["Методики","Родители","Проекты"],"city":"Казань","exp":"10 лет опыта","sum":"Учитель начальных классов с опытом 10 лет. Учу так, чтобы детям было интересно приходить в класс: через игры, проекты и спокойный разговор. Родители знают, что у ребёнка получается и где нужна помощь.","jobs":[["Школа","Учитель начальных классов","2017 — сейчас","Веду класс из 28 детей. Запустила читательский клуб, в нём 40 участников. Ввела короткие еженедельные письма родителям."],["Детский центр","Педагог","2015 — 2017","Вела занятия по подготовке к школе в группах до 12 детей."],["Летний лагерь","Вожатая","2014 — 2015","Организовывала игры, походы и театральные вечера."]],"edu":[["Педагогический университет","Начальное образование","2015"],["Институт повышения квалификации","Проектное обучение","2024"]],"skills":"Планирование уроков, проектное обучение, работа с разным темпом детей, интерактивная доска, общение с родителями","courses":"Проектное обучение; инклюзивный класс","results":"Школьный театр: 3 спектакля за год. Памятка по чтению для коллег.","want":"Школу, где ценят проектный подход и поддерживают учителя.","langs":["Русский (родной)","Татарский (свободно)","Английский (A2)"],"hobbies":["Театр","Походы","Настольные игры"]},"en":{"n":"Mary Collins","r":"Primary School Teacher","tags":["Lessons","Parents","Projects"],"city":"York","exp":"10 years of experience","sum":"Primary teacher with ten years of experience. I teach so that children want to come to class, through games, projects and calm conversation. Parents know what is going well and where help is needed.","jobs":[["Primary school","Class teacher","2017 — now","Teach a class of 28. Started a reading club with 40 pupils. Introduced short weekly notes to parents."],["Children’s centre","Educator","2015 — 2017","Ran school readiness classes for groups of up to 12."],["Summer camp","Group leader","2014 — 2015","Organised games, hikes and theatre evenings."]],"edu":[["College of Education","Primary education","2015"],["Teacher institute","Project-based learning","2024"]],"skills":"Lesson planning, project learning, mixed-ability teaching, interactive board, parent communication","courses":"Project-based learning; inclusive classroom","results":"School theatre with three shows a year. A reading guide for colleagues.","want":"A school that values projects and supports its teachers.","langs":["English (native)","French (A2)"],"hobbies":["Theatre","Hiking","Board games"]}},
    {"theme":"green","group":"people","mail":"aigerim","phone":"+7 700 000 00 00","ru":{"n":"Айгерим Нурланова","r":"Медицинская сестра","tags":["Процедуры","Уход","Триаж"],"city":"Астана","exp":"7 лет опыта","sum":"Медицинская сестра с опытом 7 лет в клинике и поликлинике. Спокойно и внимательно работаю с пациентами, точно веду записи и не теряюсь в напряжённую смену.","jobs":[["Городская клиника","Процедурная медсестра","2020 — сейчас","Веду процедурный кабинет, принимаю до 40 пациентов за смену. Обучила 5 новых сотрудников. Предложила чек-лист подготовки кабинета."],["Поликлиника","Медсестра на приёме","2018 — 2020","Помогала врачу, оформляла карты, объясняла пациентам подготовку к анализам."],["Больница","Практика","2017 — 2018","Ухаживала за пациентами в отделении терапии."]],"edu":[["Медицинский колледж","Сестринское дело","2018"],["Учебный центр","Неотложная помощь","2025"]],"skills":"Инъекции и капельницы, забор крови, первичная сортировка, электронные карты, санитарные правила, поддержка пациентов","courses":"Неотложная помощь; инфекционный контроль","results":"Благодарности пациентов за внимательность. Школа здоровья для пожилых.","want":"Работу в клинике с обучением и понятным графиком.","langs":["Казахский (родной)","Русский (свободно)","Английский (A2)"],"hobbies":["Йога","Выпечка","Волонтёрство"]},"en":{"n":"Aisha Khan","r":"Registered Nurse","tags":["Procedures","Patient care","Triage"],"city":"Birmingham","exp":"7 years of experience","sum":"Nurse with seven years in clinics and outpatient care. I am calm and attentive with patients, keep accurate records and stay steady on a busy shift.","jobs":[["City clinic","Treatment room nurse","2020 — now","Run the treatment room, seeing up to 40 patients a shift. Trained five new colleagues. Proposed a room preparation checklist."],["Health centre","Clinic nurse","2018 — 2020","Supported doctors, kept records and explained test preparation to patients."],["Hospital","Placement","2017 — 2018","Cared for patients on a general medicine ward."]],"edu":[["School of Nursing","Nursing","2018"],["Training centre","Emergency care","2025"]],"skills":"Injections and drips, blood sampling, triage, electronic records, hygiene rules, patient support","courses":"Emergency care; infection control","results":"Thank-you notes from patients for attentiveness. A health class for older people.","want":"A clinic role with training and a clear rota.","langs":["English (native)","Urdu (fluent)"],"hobbies":["Yoga","Baking","Volunteering"]}},
    {"theme":"amber","group":"people","mail":"artem","phone":"+7 900 000 00 00","ru":{"n":"Артём Волков","r":"Шеф-повар","tags":["Меню","Себестоимость","Команда"],"city":"Новосибирск","exp":"9 лет опыта","sum":"Шеф-повар с опытом 9 лет на кухне. Составляю сезонное меню, считаю себестоимость и держу кухню в порядке даже при полной посадке. Команду учу спокойно и на деле.","jobs":[["Ресторан","Шеф-повар","2021 — сейчас","Обновил меню и снизил списания продуктов на 18%. Руковожу командой из 8 поваров. Ввёл сезонные обеды, они стали популярны по будням."],["Кафе","Повар горячего цеха","2017 — 2021","Отвечал за горячие блюда в смены до 200 гостей, вёл заготовки."],["Столовая","Помощник повара","2016 — 2017","Делал заготовки и холодные блюда."]],"edu":[["Кулинарный колледж","Технология питания","2017"],["Мастер-классы","Соусы и сезонные продукты","2023"]],"skills":"Разработка меню, калькуляция, закупки, санитарные нормы, управление сменой, обучение поваров","courses":"Пищевая безопасность; управление себестоимостью","results":"Сезонное меню из местных продуктов. Банкеты до 150 человек.","want":"Позицию шефа или су-шефа в ресторане с открытой кухней.","langs":["Русский (родной)","Английский (A2)"],"hobbies":["Рынки специй","Рыбалка","Домашний хлеб"]},"en":{"n":"Arthur Wolfe","r":"Head Chef","tags":["Menus","Food cost","Team"],"city":"Glasgow","exp":"9 years of experience","sum":"Head chef with nine years in kitchens. I write seasonal menus, watch food cost and keep the kitchen tidy on a full house. I train my team calmly and by doing.","jobs":[["Restaurant","Head chef","2021 — now","Rebuilt the menu and cut food waste by 18%. Lead a team of eight. Introduced seasonal lunches that became a weekday favourite."],["Café","Line cook","2017 — 2021","Ran the hot section for up to 200 guests a shift and managed prep."],["Canteen","Kitchen assistant","2016 — 2017","Handled prep and cold dishes."]],"edu":[["Culinary college","Professional cookery","2017"],["Masterclasses","Sauces and seasonal produce","2023"]],"skills":"Menu design, costing, purchasing, food hygiene, shift management, training cooks","courses":"Food safety; cost control","results":"A seasonal menu from local produce. Banquets for up to 150.","want":"A head or sous chef role in an open-kitchen restaurant.","langs":["English (native)","Italian (A2)"],"hobbies":["Spice markets","Fishing","Home bread"]}},
    {"theme":"navy","group":"biz","mail":"ruslan","phone":"+996 000 000 000","ru":{"n":"Руслан Ибраев","r":"Менеджер по продажам","tags":["Переговоры","CRM","B2B"],"city":"Ош","exp":"7 лет опыта","sum":"Менеджер по продажам с опытом 7 лет. Строю долгие отношения с клиентами: сначала разбираюсь в задаче, потом предлагаю решение. Веду воронку аккуратно и не обещаю лишнего.","jobs":[["Поставщик оборудования","Менеджер по продажам B2B","2021 — сейчас","Выполнял план на 112% два года подряд. Привёл 30 новых клиентов и веду 45 действующих. Описал воронку в CRM, прогноз продаж стал точнее."],["Салон связи","Старший консультант","2019 — 2021","Обучал новичков и следил за выкладкой."],["Салон связи","Консультант","2018 — 2019","Стал лучшим продавцом точки по итогам года."]],"edu":[["Университет управления","Менеджмент","2018"],["Бизнес-школа","Курс переговоров","2024"]],"skills":"Холодные и тёплые продажи, переговоры, CRM, коммерческие предложения, работа с возражениями, Excel","courses":"Переговоры; управление клиентской базой","results":"Крупный контракт на поставку для сети складов. Сценарии звонков, которыми пользуется весь отдел.","want":"Роль старшего менеджера или руководителя отдела продаж.","langs":["Кыргызский (родной)","Русский (свободно)","Английский (B1)"],"hobbies":["Футбол","Подкасты","Автопутешествия"]},"en":{"n":"Ryan Brooks","r":"Sales Manager","tags":["Negotiation","CRM","B2B"],"city":"Cardiff","exp":"7 years of experience","sum":"Sales manager with seven years of experience. I build long client relationships: first understand the problem, then offer a solution. I keep a tidy pipeline and do not overpromise.","jobs":[["Equipment supplier","B2B sales manager","2021 — now","Hit 112% of target two years running. Won 30 new clients and look after 45. Documented the pipeline in the CRM, making forecasts more accurate."],["Phone store","Senior consultant","2019 — 2021","Trained new staff and managed displays."],["Phone store","Consultant","2018 — 2019","Top seller of the store for the year."]],"edu":[["Business school","Management","2018"],["Short course","Negotiation","2024"]],"skills":"Outbound and inbound sales, negotiation, CRM, proposals, handling objections, Excel","courses":"Negotiation; account management","results":"A large supply contract for a warehouse chain. Call scripts the whole team uses.","want":"A senior sales or team lead role.","langs":["English (native)","Welsh (basic)"],"hobbies":["Football","Podcasts","Road trips"]}},
    {"theme":"charcoal","group":"start","mail":"sofia","phone":"+7 900 000 00 00","ru":{"n":"София Ли","r":"Выпускница, маркетинг","tags":["Соцсети","Тексты","События"],"city":"Владивосток","exp":"ищет первую работу","sum":"Выпускница по маркетингу, ищу первую работу. За время учёбы вела соцсети фонда, помогала проводить мероприятия и делала учебные исследования. Быстро учусь и не боюсь спрашивать.","jobs":[["Благотворительный фонд","Волонтёр по соцсетям","2025 — 2026","Вела страницу фонда: план публикаций, тексты, простые макеты. Подписчиков стало вдвое больше."],["Университет","Организатор мероприятий","2024 — 2025","Помогла провести ярмарку вакансий на 600 гостей: приглашения, расписание, обратная связь."],["Кафе","Бариста, подработка","2023 — 2024","Научилась общаться с гостями и работать в команде."]],"edu":[["Университет","Маркетинг","2026"],["Онлайн-курс","Основы веб-аналитики","2025"]],"skills":"Контент-план, тексты, Canva, основы веб-аналитики, опросы, таблицы, организация мероприятий","courses":"Веб-аналитика; копирайтинг","results":"Дипломная работа: опрос 200 студентов о выборе работодателя. Своя страница о городских маршрутах.","want":"Стажировку или должность младшего маркетолога.","langs":["Русский (родной)","Английский (B2)","Корейский (A2)"],"hobbies":["Фотография","Танцы","Городские прогулки"]},"en":{"n":"Sophie Lee","r":"Marketing Graduate","tags":["Social media","Writing","Events"],"city":"Nottingham","exp":"looking for a first job","sum":"Marketing graduate looking for a first job. While studying I ran a charity’s social pages, helped organise events and did research projects. I learn fast and am not afraid to ask.","jobs":[["Charity","Social media volunteer","2025 — 2026","Ran the charity page: content plan, copy and simple layouts. Followers doubled."],["University","Event organiser","2024 — 2025","Helped run a careers fair for 600 visitors: invitations, timetable and feedback."],["Café","Part-time barista","2023 — 2024","Learned to talk with guests and work in a team."]],"edu":[["University","Marketing","2026"],["Online course","Web analytics basics","2025"]],"skills":"Content planning, copywriting, Canva, web analytics basics, surveys, spreadsheets, events","courses":"Web analytics; copywriting","results":"Final project: a survey of 200 students on choosing an employer. My own page about city walks.","want":"An internship or junior marketing role.","langs":["English (native)","Korean (A2)"],"hobbies":["Photography","Dancing","City walks"]}}
  ];

  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function initials(name) { return name.split(' ').map(function (w) { return w.charAt(0); }).join('').slice(0, 2); }

  function profile(p, lang) {
    var d = p[lang], t = TXT[lang];
    return {
      labels: LABELS[lang], name: d.n, title: d.r,
      contacts: { p: p.phone, e: p.mail + '.work@example.com', l: d.city }, socials: { li: '', gh: '', tg: '' },
      summary: d.sum + ' ' + t.fake, atsScore: 88, atsTips: [], atsWeaknesses: [],
      experience: d.jobs.map(function (j) { return { c: j[0] + ' ' + t.ex, p: j[1], t: j[2], d: j[3] }; }),
      education: d.edu.map(function (e) { return { s: e[0] + ' ' + t.ex, d: e[1], y: e[2] }; }),
      languages: d.langs, hobbies: d.hobbies,
      additional: [{ title: t.skills, content: d.skills }, { title: t.courses, content: d.courses }, { title: t.results, content: d.results }, { title: t.want, content: d.want }],
      _theme: p.theme, _example: true
    };
  }

  function card(theme, name, role, meta, line, tagList, open) {
    var c = el('button', 'rl-ex rl-t-' + theme), tags = el('span', 'rl-ex-tags');
    c.type = 'button';
    tagList.forEach(function (x) { tags.appendChild(el('span', '', x)); });
    c.append(el('span', 'rl-ex-av', initials(name)), el('strong', '', name), el('span', 'rl-ex-role', role), el('span', 'rl-ex-meta', meta), el('span', 'rl-ex-line', line), tags, el('em', '', open));
    return c;
  }

  // Users who agreed to be shown. An id is added here after the profile has been checked;
  // the card disappears by itself as soon as the owner withdraws consent.
  var SHOWCASE = [];
  function showUsers(box, t) {
    SHOWCASE.forEach(function (id) {
      fetch(WORKER_URL + '/' + id).then(function (r) { return r.json(); }).then(function (d) {
        if (!d || !d._showcase) return;
        if (!box.firstChild) box.append(el('h3', '', t.real), el('div', 'rl-ex-grid'));
        var skills = String(d.additional && d.additional[0] && d.additional[0].content || '').split(',').slice(0, 3).map(function (s) { return s.trim().slice(0, 24); }).filter(Boolean);
        var c = card(d._theme || 'green', d.name || '', d.title || '', d.contacts && d.contacts.l || '', String(d.summary || '').split('. ')[0].slice(0, 140), skills, t.open.replace(/пример|example/, t === TXT.ru ? 'профиль' : 'profile'));
        c.onclick = function () { location.href = '/?id=' + encodeURIComponent(id); };
        box.lastChild.appendChild(c);
      }).catch(function () {});
    });
  }

  // History: the browser's Back button on a sample returns to the same place on the home page.
  var backTo = 0, lastUrl = location.pathname + location.search;
  function openExample(p, lang, push) {
    if (!window.__RL_OPEN_EXAMPLE__) return;
    if (push) { backTo = window.scrollY; history.pushState({ rlExample: true }, '', '/?example=' + p.mail); }
    window.__RL_OPEN_EXAMPLE__(profile(p, lang));
  }
  // the page changes its address itself (upload, back button): remember the current one
  ['pushState', 'replaceState'].forEach(function (k) {
    var f = history[k];
    history[k] = function () { var r = f.apply(history, arguments); lastUrl = location.pathname + location.search; return r; };
  });
  window.rlBack = function () {
    if (history.state && history.state.rlExample) { history.back(); return true; }
    return false;
  };
  window.addEventListener('popstate', function () {
    var url = location.pathname + location.search;
    if (url === lastUrl) return; // only the #anchor changed
    lastUrl = url;
    var key = new URLSearchParams(location.search).get('example');
    var p = PEOPLE.filter(function (x) { return x.mail === key; })[0];
    if (p) openExample(p, localStorage.getItem('rl_lang') === 'en' ? 'en' : 'ru', false);
    else if (location.pathname === '/' && !new URLSearchParams(location.search).get('id') && window.__RL_GO_HOME__) {
      window.__RL_GO_HOME__();
      var y = backTo;
      setTimeout(function () { window.scrollTo({ top: y, behavior: 'instant' }); }, 250);
    } else location.reload();
  });
  // opening a link to a sample directly
  var first = new URLSearchParams(location.search).get('example');
  if (first) {
    var tries = 0, wait = setInterval(function () {
      var p = PEOPLE.filter(function (x) { return x.mail === first; })[0];
      if (p && window.__RL_OPEN_EXAMPLE__) { clearInterval(wait); openExample(p, localStorage.getItem('rl_lang') === 'en' ? 'en' : 'ru', false); }
      else if (++tries > 100 || !p) clearInterval(wait);
    }, 100);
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
      var d = p[lang], c = card(p.theme, d.n, d.r, d.exp + ' · ' + d.city, d.jobs[0][3].split('. ')[0].replace(/\.$/, '') + '.', d.tags, t.open);
      c.dataset.g = p.group;
      c.onclick = function () { openExample(p, lang, true); };
      grid.appendChild(c);
    });
    var invite = el('div', 'rl-ex-invite'), up = el('button', '', t.cta), real = el('div', 'rl-real');
    up.type = 'button';
    up.onclick = function () { window.scrollTo({ top: 0, behavior: 'instant' }); var f = document.querySelector('input[type=file]'); if (f) f.click(); };
    invite.append(el('p', '', t.invite), up);
    box.append(bar, grid, el('p', 'rl-ex-note', t.note), real, invite);
    showUsers(real, t);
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
    setTimeout(function () { paint(theme); var box = document.getElementById('rl-consent'); if (box) consent(box); }, 120);
  };
  // called when the owner picks a colour: the choice travels with the profile, so visitors see it too
  var timer;
  window.rlPickTheme = function (theme) {
    paint(theme);
    var data = window.__RL_RESUME_DATA__, id = window.__RL_ID;
    if (!data || data._example || !window.__RL_IS_OWNER__) return;
    data._theme = theme;
    if (!id) return;
    clearTimeout(timer);
    timer = setTimeout(function () { save(data, id).catch(function () {}); }, 700);
  };
  function save(data, id) {
    if (data._slug) data._id = id;
    return fetch(WORKER_URL + '/save', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: id, data: data }) })
      .then(function (r) { if (!r.ok) throw new Error('save'); });
  }

  // Consent to be shown on the home page (under the owner's card).
  var CONSENT = {
    ru: { h: 'Пусть ваше красивое резюме увидят', p: 'Хотите, чтобы работодатели заметили вас и пригласили на работу? Дайте согласие, и после проверки ваш профиль появится на главной странице ResumeLink.', warn: 'Пожалуйста, укажите в профиле рабочие телефон и почту, а не личные: на главной их увидит любой посетитель. Домашний адрес и номера документов не пишите.', now: 'Сейчас в профиле: ', none: 'контактов нет', agree: 'Даю согласие показывать мой профиль вместе с контактами на главной странице. Согласие можно отозвать в любой момент.', send: 'Отправить на проверку', sent: 'Согласие сохранено. Отправьте письмо, которое сейчас откроется. Если почта не открылась, пришлите ссылку на профиль на info@resumelink.cc.', off: 'Согласие отозвано: профиль не будет показываться на главной.', err: 'Не получилось сохранить. Попробуйте ещё раз.', wait: 'Сохраняем…', subject: 'Показать мой профиль на главной', body: 'Я даю согласие на показ моего профиля на главной странице ResumeLink: ' },
    en: { h: 'Let your beautiful resume be seen', p: 'Want employers to notice you and invite you to work? Give your consent, and after a check your profile will appear on the ResumeLink home page.', warn: 'Please put a work phone and work email in your profile, not personal ones: every visitor of the home page will see them. Do not add your home address or document numbers.', now: 'In your profile now: ', none: 'no contacts', agree: 'I agree to have my profile, including its contacts, shown on the home page. I can withdraw this at any time.', send: 'Send for review', sent: 'Your consent is saved. Please send the email that is about to open. If nothing opens, email your profile link to info@resumelink.cc.', off: 'Consent withdrawn: your profile will not be shown on the home page.', err: 'Could not save. Please try again.', wait: 'Saving…', subject: 'Show my profile on the home page', body: 'I agree to have my profile shown on the ResumeLink home page: ' }
  };
  function consent(box) {
    var data = window.__RL_RESUME_DATA__;
    if (!data) return;
    var t = CONSENT[box.getAttribute('data-lang') === 'en' ? 'en' : 'ru'], c = data.contacts || {};
    box.textContent = '';
    var label = el('label'), tick = el('input'), btn = el('button', '', t.send), msg = el('p', 'rl-consent-msg');
    tick.type = 'checkbox'; tick.checked = !!data._showcase;
    btn.type = 'button'; btn.disabled = !tick.checked;
    msg.setAttribute('role', 'status');
    label.append(tick, el('span', '', t.agree));
    tick.onchange = function () {
      btn.disabled = !tick.checked; msg.textContent = '';
      if (!tick.checked && data._showcase) {
        var old = data._showcase; delete data._showcase; msg.textContent = t.wait;
        save(data, window.__RL_ID).then(function () { msg.textContent = t.off; }).catch(function () { data._showcase = old; tick.checked = true; btn.disabled = false; msg.textContent = t.err; });
      }
    };
    btn.onclick = function () {
      var had = data._showcase; data._showcase = new Date().toISOString().slice(0, 10); msg.textContent = t.wait;
      save(data, window.__RL_ID).then(function () {
        msg.textContent = t.sent;
        var url = location.origin + (data._slug ? '/' + data._slug : '/?id=' + window.__RL_ID);
        location.href = 'mailto:info@resumelink.cc?subject=' + encodeURIComponent(t.subject) + '&body=' + encodeURIComponent(t.body + url);
      }).catch(function () { if (had) data._showcase = had; else delete data._showcase; msg.textContent = t.err; });
    };
    box.append(el('h3', '', t.h), el('p', '', t.p), el('p', 'rl-consent-warn', t.warn), el('p', 'rl-consent-now', t.now + ([c.p, c.e].filter(Boolean).join(', ') || t.none)), label, btn, msg);
  }
  // "Make one like this" under a sample keeps its colour for the new profile
  document.addEventListener('click', function (e) {
    var d = window.__RL_RESUME_DATA__;
    if (d && d._example && e.target.closest && e.target.closest('.rl-guest-cta a')) localStorage.setItem('rl_theme', d._theme);
  }, true);

  new MutationObserver(function () {
    var box = document.getElementById('rl-examples');
    if (box && (!box.firstChild || box.dataset.done !== box.getAttribute('data-lang'))) { box.dataset.done = box.getAttribute('data-lang'); render(box); }
    var own = document.getElementById('rl-consent');
    if (own && window.__RL_RESUME_DATA__ && (!own.firstChild || own.dataset.done !== own.getAttribute('data-lang'))) { own.dataset.done = own.getAttribute('data-lang'); consent(own); }
  }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-lang'] });
})();
