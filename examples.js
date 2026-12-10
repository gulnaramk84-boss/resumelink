/* Sample profiles (invented people), the founder's real profile, and the card colour of a profile. */
(function () {
  var LABELS = {
    ru: { summary: 'О себе', experience: 'Опыт', education: 'Образование', contacts: 'Контакты', languages: 'Языки', hobbies: 'Интересы', links: 'Ссылки' },
    en: { summary: 'Summary', experience: 'Experience', education: 'Education', contacts: 'Contacts', languages: 'Languages', hobbies: 'Hobbies', links: 'Links' }
  };
  var TXT = {
    ru: { all: 'Все', tech: 'Технологии и дизайн', people: 'Люди и сервис', biz: 'Бизнес и финансы', start: 'Начало карьеры', open: 'Открыть пример →', note: 'Профили Азата и Гульнары настоящие. Остальные карточки — примеры: имена, места работы и цифры в них вымышлены.', skills: 'Ключевые навыки', courses: 'Курсы', results: 'Проекты и достижения', want: 'Что ищу', invite: 'Хочешь, чтобы твоё красивое резюме увидели и пригласили тебя на работу? Загрузи его и под готовой карточкой дай согласие на показ на главной. Укажи рабочие телефон и почту, а не личные.', cta: 'Загрузить резюме', real: 'Профили наших пользователей', fake: 'Это вымышленный пример.', ex: '(пример)' },
    en: { all: 'All', tech: 'Tech and design', people: 'People and service', biz: 'Business and finance', start: 'First job', open: 'Open example →', note: 'Azat’s and Gulnara’s profiles are real. The other cards are samples: their names, employers and numbers are invented.', skills: 'Key skills', courses: 'Courses', results: 'Projects and results', want: 'Looking for', invite: 'Want your beautiful resume to be seen and to be invited to work? Upload it and, under your finished card, agree to have it shown on the home page. Use a work phone and email, not personal ones.', cta: 'Upload resume', real: 'Profiles from our users', fake: 'This is an invented example.', ex: '(sample)' }
  };
  var PEOPLE = [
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
      _theme: p.theme, _skin: SKIN_OF[p.mail], _example: true
    };
  }

  // Real people (the founders), first in the grid. Their contacts are only the ones listed here.
  var FOUNDERS = [{"mail":"gulnara","theme":"amber","email":"xpat4kg@gmail.com","li":"","ru":{"open":"Открыть резюме →","n":"Гульнара Мамбеталиева","r":"Визовый консультант, основательница языковой академии Magnit","tags":["Визы","Языки","Проекты"],"summary":"Открыта для партнёрства и помощи с визами. Основательница языковой академии Magnit (learn.xpat4.org). Консультант по визам и миграции с опытом более 10 лет в правовой и процедурной поддержке иностранных граждан. Менеджер проектов с многолетним опытом в американском благотворительном фонде в Кыргызстане: координация проектов, документация, соблюдение требований, бюджет и отчётность. Сертифицированная доула. Дополнительно обучалась базовой психологии, фандрайзингу, финансовой грамотности и электронной торговле.","experience":[["Magnit Academy · learn.xpat4.org","Основательница","сейчас","Языковая академия: курсы русского и кыргызского языков для иностранцев в Кыргызстане. Живые групповые занятия, онлайн-уроки, ИИ-репетитор и помощь с документами на учебную визу."],["Бишкек, индивидуальный предприниматель","Визовый консультант","2020 — сейчас","Консультирую иностранных граждан по получению виз, законному проживанию и соблюдению миграционных правил в Кыргызстане: документы, сроки и порядок процедур. Помогаю предпринимателям и клиентам проходить административные и правовые процессы."],["Американский благотворительный фонд Crosslink Development International в Кыргызстане","Менеджер проектов","ноябрь 2010 — сейчас","Планирую, координирую и контролирую проекты развития сообществ и социальные программы. Веду документацию, отчётность и контроль бюджета по требованиям доноров. Работаю с местными партнёрами и тренерами, поддерживаю обучающие программы для местных сообществ."],["Бишкек","Доула (по запросу)","2023 — сейчас","Немедицинская эмоциональная, информационная и практическая поддержка женщин во время беременности и родов."],["Sweet Ventures, Лондон","Продавец-консультант","октябрь 2006 — июнь 2007","Ежедневная работа магазина и обслуживание клиентов в международной среде."],["Hyatt Regency, Бишкек","Сотрудник хозяйственной службы отеля","июнь 2005 — июль 2006","Гостиничный сервис по международным стандартам."]],"education":[["Кыргызско-Турецкий университет «Манас»","Магистр педагогики","2010 — 2012"],["Кыргызско-Турецкий университет «Манас»","Бакалавр лингвистики","2001 — 2006"],["Лондон, Великобритания","Изучение английского языка","2006 — 2007"]],"additional":[["Открыта для партнёрства","Партнёрские проекты, помощь с визами и миграционными вопросами, сотрудничество с языковой академией Magnit. Напишите на xpat4kg@gmail.com."],["Ключевые компетенции","Визовые и миграционные консультации, соблюдение требований и документы, координация проектов и отчётность, основы фандрайзинга, финансовая грамотность, развитие сообществ и обучение, базовая психологическая поддержка, общение на нескольких языках"],["Сертификаты и обучение","Базовая психология, метод Мюррея, США: уровни 1–3 (2023 — 2025); сертификат доулы ICEA (2023); фандрайзинг (2022); финансовый менеджмент (2024); акселерационная программа по электронной торговле, Peak Business Accelerator и DAI Global, UKAID (2022); банковская программа MBN (2025); тренинг тренеров по развитию местных сообществ (2018); традиционное ремесло из шерсти и войлока (2019)"],["Волонтёрство","Помощь в организации международных конференций по вопросам детской инвалидности для Ассоциации родителей детей с инвалидностью (2009, 2011, 2013)."]],"languages":["Кыргызский (свободно)","Русский (свободно)","Английский (свободно)","Турецкий (свободно)"],"role":"Визовый консультант, основательница Magnit Academy","meta":"10+ лет опыта · Бишкек","line":"Открыта для партнёрства и помощи с визами."},"en":{"open":"Open resume →","n":"Gulnara Mambetalieva","r":"Visa consultant, founder of Magnit language academy","tags":["Visas","Languages","Projects"],"summary":"Open to partnerships and to helping with visas. Founder of Magnit language academy (learn.xpat4.org). Visa and migration consultant with over 10 years of experience providing legal and procedural support to foreign nationals. Project manager with long-term experience at a U.S. charitable foundation in Kyrgyzstan: project coordination, documentation, compliance, budgeting and reporting. Certified birth doula, with additional training in basic psychology, fundraising, financial literacy and e-commerce.","experience":[["Magnit Academy · learn.xpat4.org","Founder","now","A language academy: Russian and Kyrgyz courses for foreigners in Kyrgyzstan. Live group classes, online lessons, an AI tutor and help with student visa documents."],["Bishkek, individual entrepreneur","Visa consultant","2020 — present","Advise foreign nationals on visas, legal residency and migration compliance in Kyrgyzstan: documents, timelines and procedures. Help entrepreneurs and clients through administrative and legal processes."],["Crosslink Development International, US charitable foundation in Kyrgyzstan","Project manager","November 2010 — present","Plan, coordinate and monitor community development and social programs. Manage documentation, reporting and budget tracking to donor requirements. Work with local partners and trainers and support training programs for local communities."],["Bishkek","Birth doula (occasional)","2023 — present","Non-medical emotional, informational and practical support to women during pregnancy and childbirth."],["Sweet Ventures, London","Sales assistant","October 2006 — June 2007","Daily retail operations and customer service in an international environment."],["Hyatt Regency, Bishkek","Housekeeping attendant","June 2005 — July 2006","Hospitality services to international hotel standards."]],"education":[["Kyrgyz-Turkish Manas University","Master’s degree in Pedagogy","2010 — 2012"],["Kyrgyz-Turkish Manas University","Bachelor’s degree in Linguistics","2001 — 2006"],["London, United Kingdom","English language studies","2006 — 2007"]],"additional":[["Open to partnerships","Partner projects, help with visa and migration questions, cooperation with Magnit language academy. Write to xpat4kg@gmail.com."],["Core competencies","Visa and migration consulting, compliance and documentation, project coordination and reporting, fundraising basics, financial literacy, community development and training, basic psychological support, multilingual communication"],["Certificates and training","Basic psychology, Murray Method, USA: levels 1–3 (2023 — 2025); ICEA birth doula certification (2023); fundraising (2022); financial management (2024); E-commerce Acceleration Program, Peak Business Accelerator and DAI Global, UKAID (2022); MBN banking software (2025); training of trainers in local community development (2018); traditional wool and felt handicraft (2019)"],["Volunteering","Helped organise international conferences on childhood disability for the Association of Parents of Children with Disabilities (2009, 2011, 2013)."]],"languages":["Kyrgyz (fluent)","Russian (fluent)","English (fluent)","Turkish (fluent)"],"role":"Visa consultant, founder of Magnit Academy","meta":"10+ years of experience · Bishkek","line":"Open to partnerships and visa help."},"group":"people"},{"mail":"azat","theme":"green","email":"info@resumelink.cc","li":"https://www.linkedin.com/in/azat-israilov-6b515228/","ru":{"open":"Открыть резюме →","n":"Азат Исраилов","r":"Основатель resumelink.cc, connect4.pro и fundan.cc","tags":["Фандрайзинг","ИИ","SaaS"],"summary":"Открыт предложениям и партнёрству. Помогаю с фандрайзингом, знаю, как использовать ИИ в фандрайзинге и в запуске SaaS-проектов. Старший консультант, бизнес-тренер и руководитель проектов с опытом более 15 лет в международном развитии, фандрайзинге, организационном развитии и поддержке предпринимательства. Руководил крупными донорскими программами, поддерживаю НКО, бизнес и государственные учреждения, провожу обучающие программы, в том числе для сельских женщин.","experience":[["resumelink.cc · connect4.pro · fundan.cc","Основатель","сейчас","Основатель трёх проектов. resumelink.cc превращает резюме в профиль со ссылкой и QR-кодом. connect4.pro — платформа ресурсов о финансировании и инвестициях. fundan.cc — ИИ-поиск грантов, кредитов и инвесторов для НКО и бизнеса Кыргызстана и Центральной Азии."],["Кыргызстан и международные проекты","Независимый консультант и бизнес-тренер","октябрь 2016 — сейчас","Консультирую и обучаю по фандрайзингу, разработке проектов, бизнес-планированию, организационному и стратегическому развитию (в том числе Фонд Евразия, PeaceNexus, Фонд Ханнса Зайделя). Сооснователь сервиса Xpat4KG, председатель микрокредитного союза «Акжоларым». Бизнес-трекер и ментор программ Accelerate Prosperity и DevCIT с 2022 года, тренер Бизнес-тренинг центра Торгово-промышленной палаты КР с 2020 года, тренер акселерационной программы John Galt с 2023 года. Обучал предпринимательству сельских женщин в общественном объединении «Мутакаллим» (2025)."],["Фонд «Инициатива Розы Отунбаевой»","Бизнес-тренер и бизнес-консультант","2024 — 2026","Программы обучения предпринимательству для сельских женщин: бизнес-планирование, финансовая грамотность, развитие малого дела, групповые тренинги и индивидуальное наставничество."],["HealthProm (Великобритания), программы в Кыргызстане","Менеджер проектов","май 2008 — сентябрь 2016","Руководил тремя крупными проектами международного развития с общим бюджетом около 1,5 млн долларов США. Участвовал в успешном привлечении более 1,3 млн долларов вместе с партнёрскими организациями и для них, включая краудфандинг. Руководил командами до 35 человек, работал с 10 партнёрскими организациями. Координировал три международные конференции по вопросам детской инвалидности: около 550 участников из 36 стран."],["HealthProm (Великобритания), Лондон","Сотрудник проектов","май 2003 — май 2007","Исследования и анализ по социальным вопросам и здравоохранению в Кыргызстане, участие в разработке проектов. Результаты исследования помогли одобрить первый социальный проект для Кыргызстана, получивший финансирование британского Big Lottery Fund."]],"education":[["Университет Вестминстера, Лондон","Магистр (MA), менеджмент развития","2006 — 2007"],["Гуманитарный институт, Бишкек","Диплом по менеджменту (заочно)","1998 — 2000"],["Ошский технологический университет","Диплом по коммерции","1992 — 1996"]],"additional":[["Открыт предложениям и партнёрству","Фандрайзинг и привлечение ресурсов; применение ИИ в фандрайзинге; запуск SaaS-проектов. Напишите на info@resumelink.cc или в LinkedIn."],["Ключевые компетенции","Фандрайзинг, обучение бизнесу и поддержка предпринимателей, управление проектами и программами, организационное развитие и стратегическое планирование, разработка бизнес- и проектных предложений, фасилитация, мониторинг и оценка, работа с государством, НКО и бизнесом, управление командой"],["Курсы","Consultants for Change, INTRAC, Великобритания (2016 — 2017); курс для консультантов по улучшению работы организаций, программа USAID (2015 — 2016); подготовка бизнес-трекеров и менторов, Accelerate Prosperity / DevCIT (с 2022)"],["Работа с донорами","ООН, USAID, Big Lottery Fund (Великобритания), Фонд Сороса, ICCO и другие. Опыт работы во всех регионах Кыргызстана и с международными партнёрами."]],"languages":["Русский (родной)","Кыргызский (родной)","Английский (свободно)","Узбекский (понимаю)"],"role":"Основатель resumelink.cc, connect4.pro и fundan.cc","meta":"15+ лет опыта · Бишкек","line":"Открыт предложениям и партнёрству."},"en":{"open":"Open resume →","n":"Azat Israilov","r":"Founder of resumelink.cc, connect4.pro and fundan.cc","tags":["Fundraising","AI","SaaS"],"summary":"Open to offers and partnerships. I help with fundraising and know how to use AI in fundraising and in launching SaaS projects. Senior consultant, business trainer and project manager with more than 15 years in international development, fundraising, organizational development and entrepreneurship support. I have managed large donor-funded programs, support NGOs, businesses and public institutions, and deliver training programs, including for rural women.","experience":[["resumelink.cc · connect4.pro · fundan.cc","Founder","now","Founder of three projects. resumelink.cc turns a resume into a profile with a link and QR code. connect4.pro is a funding and investment resource platform. fundan.cc is an AI search for grants, loans and investors for NGOs and businesses in Kyrgyzstan and Central Asia."],["Kyrgyzstan and international","Freelance consultant and business trainer","October 2016 — present","Consulting and training on fundraising, project development, business planning, organizational development and strategy (including for Eurasia Foundation, PeaceNexus and Hanns Seidel Foundation). Co-founder of Xpat4KG, chair of Akjolarym Microcredit Union. Business tracker and mentor with Accelerate Prosperity and DevCIT since 2022, trainer at the Business Training Center of the Chamber of Commerce and Industry of the Kyrgyz Republic since 2020, John Galt acceleration trainer since 2023. Delivered entrepreneurship training for rural women with the public organization Mutakallim (2025)."],["Rosa Otunbayeva Initiative Foundation","Business trainer and consultant","2024 — 2026","Entrepreneurship programs for rural women: business planning, financial literacy and small business development through group training and individual mentoring."],["HealthProm (UK), Kyrgyzstan country programs","Project manager","May 2008 — September 2016","Managed three major international development projects with a total budget of about USD 1.5 million. Contributed to raising over USD 1.3 million together with and for partner organizations, including crowdfunding. Led teams of up to 35 people and worked with 10 partner organizations. Coordinated three international conferences on child disability with about 550 participants from 36 countries."],["HealthProm (UK), London","Project officer","May 2003 — May 2007","Research and analysis on social and health issues in Kyrgyzstan and participation in project design. The research contributed to approval of the first social project for Kyrgyzstan, which secured funding from the UK Big Lottery Fund."]],"education":[["University of Westminster, London","MA in Development Management","2006 — 2007"],["Humanities Institute, Bishkek","Diploma in Management (part-time)","1998 — 2000"],["Osh Technological University","Diploma in Commerce","1992 — 1996"]],"additional":[["Open to offers and partnerships","Fundraising and resource mobilization; using AI in fundraising; launching SaaS projects. Write to info@resumelink.cc or on LinkedIn."],["Core competencies","Fundraising, business training and entrepreneurship support, project and program management, organizational development and strategic planning, business and project proposals, facilitation, monitoring and evaluation, work with government, NGOs and business, team leadership"],["Courses","Consultants for Change, INTRAC, UK (2016 — 2017); Institutional Performance Improvement Course for Consultants, USAID program (2015 — 2016); Business Tracker and Mentor Training, Accelerate Prosperity / DevCIT (since 2022)"],["Work with donors","UN, USAID, Big Lottery Fund (UK), Soros Foundation, ICCO and others. Experience in all regions of Kyrgyzstan and with international partners."]],"languages":["English (proficient)","Russian (native)","Kyrgyz (native)","Uzbek (understanding)"],"role":"Founder of resumelink.cc, connect4.pro and fundan.cc","meta":"15+ years of experience · Bishkek","line":"Open to offers and partnerships."},"group":"tech"}];
  function founderProfile(f, lang) {
    var d = f[lang];
    return {
      labels: LABELS[lang], name: d.n, title: d.r,
      contacts: { p: '', e: f.email, l: '' }, socials: { li: f.li, gh: '', tg: '' },
      summary: d.summary, atsScore: 0, atsTips: [], atsWeaknesses: [],
      experience: d.experience.map(function (j) { return { c: j[0], p: j[1], t: j[2], d: j[3] }; }),
      education: d.education.map(function (e) { return { s: e[0], d: e[1], y: e[2] }; }),
      languages: d.languages, hobbies: [],
      additional: d.additional.map(function (a) { return { title: a[0], content: a[1] }; }),
      _theme: f.theme, _skin: SKIN_OF[f.mail], _example: true
    };
  }
  // each sample opens (and is shown on the home page) in its own page style
  var SKIN_OF = { gulnara: 'classic', azat: 'tech', gulmira: 'mono', marina: 'scrapbook', aigerim: 'kawaii', artem: 'punk', ruslan: 'bento', sofia: 'y2k' };
  function find(key) { return PEOPLE.concat(FOUNDERS).filter(function (x) { return x.mail === key; })[0]; }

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
    // counted when someone opens it, not when they come back to it with Forward
    if (push !== false && window.rlTrack) window.rlTrack('example_open', { example: p.mail });
    if (push) { backTo = window.scrollY; history.pushState({ rlExample: true }, '', '/?example=' + p.mail); }
    window.__RL_OPEN_EXAMPLE__(FOUNDERS.indexOf(p) >= 0 ? founderProfile(p, lang) : profile(p, lang));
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
    var p = find(key);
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
      var p = find(first);
      if (p && window.__RL_OPEN_EXAMPLE__) { clearInterval(wait); if (window.rlTrack) window.rlTrack('example_open', { example: p.mail }); openExample(p, localStorage.getItem('rl_lang') === 'en' ? 'en' : 'ru', false); }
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
    FOUNDERS.concat(PEOPLE).forEach(function (p) {
      var d = p[lang], c = FOUNDERS.indexOf(p) >= 0
        ? card(p.theme, d.n, d.role, d.meta, d.line, d.tags, d.open)
        : card(p.theme, d.n, d.r, d.exp + ' · ' + d.city, d.jobs[0][3].split('. ')[0].replace(/\.$/, '') + '.', d.tags, t.open);
      c.dataset.g = p.group;
      if (SKIN_OF[p.mail] && SKIN_OF[p.mail] !== 'classic') c.classList.add('rl-ex-sk-' + SKIN_OF[p.mail]);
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
  // page style (tech, punk, kawaii): web page only, never the PDF
  function paintSkin(skin) {
    if (skin && skin !== 'classic') document.body.setAttribute('data-rl-skin', skin); else document.body.removeAttribute('data-rl-skin');
    [].forEach.call(document.querySelectorAll('.rl-skins button'), function (b) { b.setAttribute('aria-pressed', b.dataset.s === (skin || 'classic')); });
  }
  // on sample profiles visitors can try the page styles (nothing is saved)
  var SKINS = [['classic', 'Classic', 'Классика'], ['bento', 'Bento', 'Bento'], ['mono', 'Mono', 'Mono'], ['tech', 'Tech', 'Tech'], ['y2k', 'Y2K', 'Y2K'], ['scrapbook', 'Scrapbook', 'Скрапбук'], ['punk', 'Punk', 'Панк'], ['kawaii', 'Kawaii', 'Кавай']];
  function skinBar(show) {
    var old = document.getElementById('rl-skinbar');
    if (!show) { if (old) old.remove(); return; }
    if (old) return;
    var en = localStorage.getItem('rl_lang') === 'en', bar = el('div', 'rl-skins rl-skinbar');
    bar.id = 'rl-skinbar';
    bar.append(el('span', '', en ? 'Try a page style:' : 'Попробуй стиль страницы:'));
    SKINS.forEach(function (s) {
      var b = el('button', '', en ? s[1] : s[2]);
      b.type = 'button'; b.dataset.s = s[0]; b.setAttribute('aria-pressed', s[0] === 'classic');
      b.onclick = function () { window.rlPickSkin(s[0]); };
      bar.appendChild(b);
    });
    document.body.appendChild(bar);
  }
  window.addEventListener('popstate', function () {
    setTimeout(function () { if (!document.querySelector('.card-hero')) { skinBar(false); paintSkin('classic'); } }, 400);
  });
  // called whenever a profile is shown
  window.rlOnData = function (data) {
    var own = window.__RL_IS_OWNER__;
    var theme = data._theme || (own && localStorage.getItem('rl_theme')) || 'green';
    var skin = data._skin || 'classic';
    if (own) localStorage.setItem('rl_theme', theme);
    paint(theme);
    paintSkin(skin);
    setTimeout(function () { paintSkin(skin); }, 120);
    skinBar(!!data._example && !own);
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
  var skinTimer;
  window.rlPickSkin = function (skin) {
    paintSkin(skin);
    var data = window.__RL_RESUME_DATA__, id = window.__RL_ID;
    if (!data || data._example || !window.__RL_IS_OWNER__) return;
    data._skin = skin;
    if (!id) return;
    clearTimeout(skinTimer);
    skinTimer = setTimeout(function () { save(data, id).catch(function () {}); }, 700);
  };
  function save(data, id) {
    if (data._slug) data._id = id;
    return fetch(WORKER_URL + '/save', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: id, data: data }) })
      .then(function (r) { if (!r.ok) throw new Error('save'); });
  }

  // Consent to be shown on the home page (under the owner's card).
  var CONSENT = {
    ru: { h: 'Пусть твоё красивое резюме увидят', p: 'Хочешь, чтобы работодатели заметили тебя и пригласили на работу? Дай согласие, и после проверки твой профиль появится на главной странице ResumeLink.', warn: 'Пожалуйста, укажи в профиле рабочие телефон и почту, а не личные: на главной их увидит любой посетитель. Домашний адрес и номера документов не пиши.', now: 'Сейчас в профиле: ', none: 'контактов нет', agree: 'Даю согласие показывать мой профиль вместе с контактами на главной странице. Согласие можно отозвать в любой момент.', send: 'Отправить на проверку', sent: 'Согласие сохранено. Отправь письмо, которое сейчас откроется. Если почта не открылась, пришли ссылку на профиль на info@resumelink.cc.', off: 'Согласие отозвано: профиль не будет показываться на главной.', err: 'Не получилось сохранить. Попробуй ещё раз.', wait: 'Сохраняем…', subject: 'Показать мой профиль на главной', body: 'Я даю согласие на показ моего профиля на главной странице ResumeLink: ' },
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

  // Story picture (1080x1920): the owner's card in the chosen colours, with a QR code. Made in the browser, nothing is uploaded.
  var PAL = {
    green: ['#E8F7EE', '#CFEFD9', '#0F3D2A', '#1F8F5F'], charcoal: ['#2A2A2E', '#111114', '#FFFFFF', '#FFD66B'],
    navy: ['#16286B', '#0A1128', '#FFFFFF', '#6AA8FF'], amber: ['#FFE9B8', '#FFD08A', '#4A2A00', '#B25E00'],
    bento: ['#F3F3F0', '#E4E4DE', '#17151F', '#7A4FD0'], mono: ['#FFFFFF', '#EDEDED', '#000000', '#000000'],
    tech: ['#0B1220', '#06090F', '#E6FFF8', '#00E5B0'], y2k: ['#C9B6FF', '#FFB6E1', '#1B1040', '#FF2D95'],
    scrapbook: ['#F6EBD3', '#EBD9B4', '#3A2A1A', '#C2410C'], punk: ['#FFE600', '#FFD000', '#000000', '#FF1F5A'],
    kawaii: ['#FFE0F0', '#E0F0FF', '#5B2A6B', '#FF6FAE']
  };
  function storyLink(data) { return location.origin + (data._slug ? '/' + data._slug : '/?id=' + window.__RL_ID); }
  function storySkills(data) {
    var out = [];
    (data.additional || []).forEach(function (a) {
      if (out.length || !a || !/навык|skill/i.test(a.title || '')) return;
      out = String(a.content || '').split(/[,;•\n]/).map(function (x) { return x.trim(); }).filter(function (x) { return x && x.length <= 28; }).slice(0, 4);
    });
    return out;
  }
  function loadQr(url) {
    return fetch('https://api.qrserver.com/v1/create-qr-code/?size=520x520&margin=0&data=' + encodeURIComponent(url))
      .then(function (r) { if (!r.ok) throw 0; return r.blob(); })
      .then(function (b) { return createImageBitmap(b); })
      .catch(function () { return null; });
  }
  function wrap(ctx, text, maxW, maxLines) {
    var words = String(text).split(/\s+/), lines = [], line = '';
    words.forEach(function (w) {
      var t = line ? line + ' ' + w : w;
      if (ctx.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t;
    });
    if (line) lines.push(line);
    return lines.slice(0, maxLines);
  }
  function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y, w, h, r) : ctx.rect(x, y, w, h); }
  function makeStory(data) {
    var url = storyLink(data), skin = data._skin && data._skin !== 'classic' ? data._skin : (data._theme || 'green'), p = PAL[skin] || PAL.green;
    var en = localStorage.getItem('rl_lang') === 'en';
    var fonts = document.fonts ? Promise.all(["500 60px 'DM Sans'", "400 40px 'DM Sans'"].map(function (f) { return document.fonts.load(f).catch(function () {}); })) : Promise.resolve();
    return Promise.all([loadQr(url), fonts]).then(function (r) {
      var qr = r[0], cv = document.createElement('canvas'), ctx = cv.getContext('2d'), F = "'DM Sans', Arial, sans-serif";
      cv.width = 1080; cv.height = 1920;
      var g = ctx.createLinearGradient(0, 0, 1080, 1920); g.addColorStop(0, p[0]); g.addColorStop(1, p[1]);
      ctx.fillStyle = g; ctx.fillRect(0, 0, 1080, 1920);
      // soft shapes
      ctx.globalAlpha = .12; ctx.fillStyle = p[3];
      ctx.beginPath(); ctx.arc(980, 160, 260, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(60, 1700, 320, 0, 7); ctx.fill();
      ctx.globalAlpha = 1;
      // card
      var dark = /^#(0|1|2)/.test(p[0]) && p[2] === '#FFFFFF' || p[2] === '#E6FFF8';
      ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.18)'; ctx.shadowBlur = 60; ctx.shadowOffsetY = 24;
      ctx.fillStyle = dark ? 'rgba(255,255,255,.08)' : 'rgba(255,255,255,.82)';
      rr(ctx, 80, 300, 920, 830, 56); ctx.fill(); ctx.restore();
      ctx.lineWidth = 3; ctx.strokeStyle = p[3]; ctx.globalAlpha = .5; rr(ctx, 80, 300, 920, 830, 56); ctx.stroke(); ctx.globalAlpha = 1;
      // avatar
      ctx.fillStyle = p[3]; ctx.beginPath(); ctx.arc(200, 440, 70, 0, 7); ctx.fill();
      ctx.fillStyle = (p[3] === '#000000' || p[3] === '#7A4FD0' || p[3] === '#1F8F5F' || p[3] === '#C2410C') ? '#fff' : '#111'; ctx.font = '500 56px ' + F; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(initials(data.name || '?'), 200, 444);
      // name + title
      ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.fillStyle = p[2];
      var size = 84; ctx.font = '500 ' + size + 'px ' + F;
      var lines = wrap(ctx, data.name || '', 840, 2);
      while (lines.length > 1 && size > 60) { size -= 6; ctx.font = '500 ' + size + 'px ' + F; lines = wrap(ctx, data.name || '', 840, 2); }
      var y = 620; lines.forEach(function (l) { ctx.fillText(l, 130, y); y += size + 8; });
      ctx.globalAlpha = .8; ctx.font = '400 46px ' + F;
      wrap(ctx, data.title || '', 840, 2).forEach(function (l) { y += 18; ctx.fillText(l, 130, y); y += 46; });
      ctx.globalAlpha = 1;
      // skills
      var sx = 130, sy = Math.max(y + 70, 860); ctx.font = '500 36px ' + F;
      storySkills(data).forEach(function (s) {
        var w = ctx.measureText(s).width + 56;
        if (sx + w > 950) { sx = 130; sy += 84; }
        ctx.fillStyle = p[3]; ctx.globalAlpha = .18; rr(ctx, sx, sy - 48, w, 68, 34); ctx.fill(); ctx.globalAlpha = 1;
        ctx.fillStyle = p[2]; ctx.fillText(s, sx + 28, sy); sx += w + 16;
      });
      // qr + link
      var qy = 1220;
      if (qr) {
        ctx.fillStyle = '#fff'; rr(ctx, 380, qy, 320, 320, 36); ctx.fill();
        ctx.drawImage(qr, 410, qy + 30, 260, 260);
      }
      ctx.fillStyle = p[2]; ctx.textAlign = 'center'; ctx.font = '500 42px ' + F;
      ctx.fillText(en ? 'Scan or tap the link' : 'Наведи камеру или открой ссылку', 540, qy + (qr ? 400 : 60));
      ctx.fillStyle = p[3] === '#FFD66B' || p[3] === '#6AA8FF' || p[3] === '#00E5B0' ? p[3] : p[2]; ctx.font = '500 38px ' + F;
      ctx.fillText(url.replace(/^https?:\/\//, ''), 540, qy + (qr ? 466 : 130));
      ctx.globalAlpha = .6; ctx.fillStyle = p[2]; ctx.font = '400 32px ' + F;
      ctx.fillText(en ? 'Made with ResumeLink' : 'Сделано в ResumeLink', 540, 1820);
      return new Promise(function (res) { cv.toBlob(res, 'image/png'); });
    });
  }
  function storyBtn() {
    var main = document.querySelector('.rl-share-main');
    if (!main || document.getElementById('rl-story-btn') || !window.__RL_RESUME_DATA__) return;
    var en = localStorage.getItem('rl_lang') === 'en', b = el('button', 'rl-story-btn', en ? 'Picture for stories' : 'Картинка для сторис');
    b.id = 'rl-story-btn'; b.type = 'button';
    b.onclick = function () {
      var old = b.textContent; b.disabled = true; b.textContent = en ? 'Making it…' : 'Делаю…';
      makeStory(window.__RL_RESUME_DATA__).then(function (blob) {
        if (window.rlTrack) window.rlTrack('story_image', {});
        var file = new File([blob], 'resumelink-story.png', { type: 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) return navigator.share({ files: [file] }).catch(function () {});
        var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'resumelink-story.png';
        document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
      }).catch(function () { b.textContent = en ? 'Could not make it' : 'Не получилось'; setTimeout(function () { b.textContent = old; }, 2500); })
        .then(function () { if (b.textContent !== (en ? 'Could not make it' : 'Не получилось')) b.textContent = old; b.disabled = false; });
    };
    main.insertAdjacentElement('afterend', b);
  }

  new MutationObserver(function () {
    var box = document.getElementById('rl-examples');
    if (box && (!box.firstChild || box.dataset.done !== box.getAttribute('data-lang'))) { box.dataset.done = box.getAttribute('data-lang'); render(box); }
    storyBtn();
    var own = document.getElementById('rl-consent');
    if (own && window.__RL_RESUME_DATA__ && (!own.firstChild || own.dataset.done !== own.getAttribute('data-lang'))) { own.dataset.done = own.getAttribute('data-lang'); consent(own); }
  }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-lang'] });

  // "What you get" card on the home page: it tries on the page styles by itself (stops when touched or chosen)
  function initMockCycle() {
    var sec = document.getElementById('result-preview');
    if (!sec) return false;
    if (sec.dataset.cycle) return true;
    var mock = sec.querySelector('.rl-mock'), box = sec.querySelector('.rl-mskins');
    if (!mock || !box) return false;
    sec.dataset.cycle = '1';
    var idx = 0, rounds = 0, timer = null, chosen = false, hovering = false, visible = false;
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var btns = SKINS.map(function (s) {
      var b = el('button', '');
      b.type = 'button'; b.dataset.s = s[0];
      b.onclick = function () { chosen = true; stop(); idx = SKINS.indexOf(s); apply(); };
      box.appendChild(b);
      return b;
    });
    function apply() {
      var en = localStorage.getItem('rl_lang') === 'en', s = SKINS[idx];
      if (s[0] === 'classic') sec.removeAttribute('data-mskin'); else sec.setAttribute('data-mskin', s[0]);
      mock.classList.remove('rl-mfx'); void mock.offsetWidth; mock.classList.add('rl-mfx');
      btns.forEach(function (b, i) { b.textContent = en ? SKINS[i][1] : SKINS[i][2]; b.setAttribute('aria-pressed', i === idx); });
    }
    function stop() { clearInterval(timer); timer = null; }
    function start() {
      if (timer || chosen || reduce || hovering || !visible || rounds >= 2) return;
      timer = setInterval(function () {
        idx = (idx + 1) % SKINS.length;
        if (idx === 0) rounds++;
        apply();
        if (rounds >= 2) stop();
      }, 3200);
    }
    ['mouseenter', 'touchstart', 'focusin'].forEach(function (ev) { sec.addEventListener(ev, function () { hovering = true; stop(); }, { passive: true }); });
    ['mouseleave', 'focusout'].forEach(function (ev) { sec.addEventListener(ev, function () { hovering = false; start(); }); });
    sec.addEventListener('touchend', function () { setTimeout(function () { hovering = false; start(); }, 4000); }, { passive: true });
    apply();
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (e) { visible = e[0].isIntersecting; if (visible) start(); else stop(); }, { threshold: 0.4 }).observe(sec);
    } else { visible = true; start(); }
    return true;
  }
  var mockTries = 0, mockWait = setInterval(function () { if (initMockCycle() || ++mockTries > 100) clearInterval(mockWait); }, 300);
})();
