// Five STAR interview stories with prompts and checks. Saved only in this browser.
(function () {
  var KEY = 'rl_star';
  var PARTS = ['s', 't', 'a', 'r'];
  var UI = {
    ru: { h1: 'Мои истории по методу STAR', sub: 'Пять историй отвечают на большинство вопросов о поведении. Заполните их заранее. Записи хранятся только в этом браузере.', answer: 'Ваш ответ целиком', copyOne: 'Скопировать историю', copyAll: 'Скопировать все', clear: 'Очистить всё', sure: 'Точно стереть? Нажмите ещё раз', copied: 'Скопировано', guide: 'Как отвечать по STAR: примеры →', letters: 'Конструктор писем →', check: 'Сравнить резюме с вакансией →',
      labels: { s: 'Ситуация: где и когда', t: 'Задача: чего нужно было добиться', a: 'Действия: что сделали вы, по шагам', r: 'Результат: что изменилось и чему научились' },
      time: function (w, sec) { return w + ' слов, вслух примерно ' + sec + ' сек.'; },
      long: 'Дольше двух минут. Сократите ситуацию.', short: 'Действий мало: это главная часть, около 60% ответа.', we: 'В действиях «мы» звучит чаще, чем «я». Скажите, что сделали лично вы.', num: 'В результате нет цифры. Если её не было, назовите, что изменилось.' },
    en: { h1: 'My STAR stories', sub: 'Five stories cover most behavioral questions. Write them in advance. They are saved only in this browser.', answer: 'Your full answer', copyOne: 'Copy this story', copyAll: 'Copy all', clear: 'Clear all', sure: 'Erase everything? Press again', copied: 'Copied', guide: 'How to answer with STAR: examples →', letters: 'Email builder →', check: 'Compare your resume with a job →',
      labels: { s: 'Situation: where and when', t: 'Task: what you had to achieve', a: 'Action: what you did, step by step', r: 'Result: what changed and what you learned' },
      time: function (w, sec) { return w + ' words, about ' + sec + ' sec aloud'; },
      long: 'Longer than two minutes. Cut the situation.', short: 'Too little action. It is the main part, about 60% of the answer.', we: 'The action says "we" more than "I". Say what you did yourself.', num: 'The result has no number. If there was none, name what changed.' }
  };
  // [id, tab ru, tab en, questions ru, questions en, examples ru {s,t,a,r}, examples en]
  var STORIES = [
    ['win', 'Результат', 'Result', 'Отвечает на: «Чем вы гордитесь?», «Расскажите о достижении», «Почему мы должны взять вас?»', 'Answers: "What are you proud of?", "Tell me about an achievement", "Why should we hire you?"',
      { s: 'В нашем отделе перестали покупать многие старые клиенты.', t: 'Нужно было вернуть часть из них за квартал.', a: 'Я разобрала базу по причинам ухода, составила три сценария звонка и обзвонила 120 клиентов.', r: 'Вернули 34 клиента. Сценарии стали использовать другие менеджеры.' },
      { s: 'Many of our older customers had stopped buying.', t: 'I had to win some of them back within a quarter.', a: 'I grouped the accounts by reason for leaving, wrote three call scripts and called 120 customers.', r: '34 customers came back. Other managers started using the scripts.' }],
    ['mistake', 'Ошибка', 'Mistake', 'Отвечает на: «Расскажите об ошибке», «Когда что-то пошло не так?», «Какая критика вам запомнилась?»', 'Answers: "Tell me about a mistake", "When did something go wrong?", "What feedback stayed with you?"',
      { s: 'Я отправил клиенту отчёт с цифрами прошлого месяца.', t: 'Нужно было исправить это до того, как по отчёту примут решение.', a: 'Я сообщил руководителю, прислал исправленный файл с пометкой и добавил проверку даты в шаблон.', r: 'Клиент получил верные цифры в тот же день. Больше такого не было.' },
      { s: 'I sent a client a report with last month\'s figures.', t: 'I had to fix it before anyone made a decision on it.', a: 'I told my manager, sent a corrected file with a note and added a date check to the template.', r: 'The client had the right figures the same day. It has not happened since.' }],
    ['conflict', 'Конфликт', 'Conflict', 'Отвечает на: «Расскажите о споре с коллегой», «Как вы работаете с трудными людьми?»', 'Answers: "Tell me about a disagreement", "How do you work with difficult people?"',
      { s: 'Перед запуском мы с коллегой спорили о порядке работ.', t: 'Нужно было договориться и не сорвать срок.', a: 'Я предложил 20 минут, выписал оба плана с рисками и сравнил их со сроком клиента.', r: 'Взяли части обоих планов и запустились в назначенный день.' },
      { s: 'A colleague and I disagreed about the order of work before a release.', t: 'We had to agree without missing the date.', a: 'I asked for 20 minutes, wrote down both plans with the risks and compared them against the deadline.', r: 'We used parts of both plans and shipped on the planned date.' }],
    ['pressure', 'Сроки', 'Deadline', 'Отвечает на: «Как вы работаете под давлением?», «Что делаете, когда задач слишком много?»', 'Answers: "How do you work under pressure?", "What do you do with too many tasks?"',
      { s: 'За три дня до мероприятия поставщик перенёс доставку.', t: 'Нужно было провести всё по плану.', a: 'Я составил список, чего не хватает, позвонил двум местным поставщикам и в тот же день предупредил клиента.', r: 'Начали вовремя, клиент продлил договор.' },
      { s: 'A supplier delayed a delivery three days before a client event.', t: 'I had to keep the event on schedule.', a: 'I listed what was missing, called two local vendors and told the client the same day.', r: 'The event started on time and the client renewed.' }],
    ['learn', 'Новое', 'Learning', 'Отвечает на: «Как вы осваиваете новое?», «Расскажите о незнакомой задаче»', 'Answers: "How do you learn new things?", "Tell me about an unfamiliar task"',
      { s: 'Команда перешла на новую CRM, а обучения не было.', t: 'Нужно было за неделю начать работать без потери заявок.', a: 'Я прошла справку, перенесла свои сделки первой и записала для коллег инструкцию на одну страницу.', r: 'Заявки не потерялись, инструкцию получают новички.' },
      { s: 'The team moved to a new CRM with no training.', t: 'I had a week to start working in it without losing leads.', a: 'I read the help pages, moved my own deals first and wrote a one page guide for the others.', r: 'No leads were lost and new hires still get the guide.' }]
  ];

  var $ = function (id) { return document.getElementById(id); };
  function uiLang() { try { var s = localStorage.getItem('rl_lang'); if (s === 'en' || s === 'ru') return s; } catch (e) {} return (navigator.language || '').indexOf('ru') === 0 ? 'ru' : 'en'; }
  var ui = uiLang(), current = 0, data = {}, armed = null;
  try { data = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) {} }
  function story(i) { return data[STORIES[i][0]] || {}; }
  function words(text) { return text.match(/[\p{L}\p{N}]+/gu) || []; }
  function full(i) { var v = story(i); return PARTS.map(function (p) { return (v[p] || '').trim(); }).filter(Boolean).join(' '); }

  function review() {
    var t = UI[ui], v = story(current), text = full(current), n = words(text).length;
    $('answer').value = text;
    // Unhurried speech is about 130 words a minute.
    var sec = Math.round(n / 130 * 60);
    $('time').textContent = n ? t.time(n, sec) : '';
    var hints = [], a = words(v.a || '').map(function (w) { return w.toLowerCase(); });
    var count = function (list) { return a.filter(function (w) { return list.indexOf(w) >= 0; }).length; };
    if (sec > 120) hints.push(t.long);
    if (v.s && v.a && a.length < n * 0.4) hints.push(t.short);
    if (count(['мы', 'we']) > count(['я', 'i'])) hints.push(t.we);
    if (v.r && !/\d/.test(v.r)) hints.push(t.num);
    var box = $('hints'); box.textContent = '';
    hints.forEach(function (h) { var li = document.createElement('li'); li.textContent = h; box.appendChild(li); });
  }

  function fields() {
    var form = $('form'), st = STORIES[current], ex = st[ui === 'ru' ? 5 : 6]; form.textContent = '';
    PARTS.forEach(function (p) {
      var wrap = document.createElement('div'), label = document.createElement('label'), el = document.createElement('textarea');
      wrap.className = 'field'; label.htmlFor = 'f-' + p; label.textContent = UI[ui].labels[p];
      el.id = 'f-' + p; el.placeholder = ex[p]; el.value = story(current)[p] || '';
      el.addEventListener('input', function () {
        data[st[0]] = data[st[0]] || {}; data[st[0]][p] = el.value;
        save(); tabs(); review();
      });
      wrap.appendChild(label); wrap.appendChild(el); form.appendChild(wrap);
    });
  }

  function tabs() {
    var box = $('types'); box.textContent = '';
    STORIES.forEach(function (st, i) {
      var b = document.createElement('button'), done = PARTS.every(function (p) { return (story(i)[p] || '').trim(); });
      b.type = 'button'; b.textContent = (done ? '✓ ' : '') + st[ui === 'ru' ? 1 : 2];
      b.setAttribute('aria-pressed', i === current ? 'true' : 'false');
      b.addEventListener('click', function () { current = i; paint(); });
      box.appendChild(b);
    });
  }

  function paint() {
    var t = UI[ui];
    document.documentElement.lang = ui;
    document.querySelectorAll('main [data-t]').forEach(function (el) { el.textContent = t[el.getAttribute('data-t')]; });
    siteNavPaint(ui);
    $('guide').href = ui === 'ru' ? '/guides-ru/metod-star/' : '/roles/star-method-interview/';
    $('ask').textContent = STORIES[current][ui === 'ru' ? 3 : 4];
    tabs(); fields(); review();
  }

  function copy(text, button) {
    if (!text) return;
    navigator.clipboard.writeText(text).then(function () {
      var key = button.getAttribute('data-t');
      button.textContent = UI[ui].copied;
      setTimeout(function () { button.textContent = UI[ui][key]; }, 1600);
      if (window.gtag) gtag('event', 'star_copy');
    });
  }
  function all() {
    return STORIES.map(function (st, i) { var text = full(i); return text ? st[ui === 'ru' ? 1 : 2] + '\n' + text : ''; }).filter(Boolean).join('\n\n');
  }

  $('copy-one').addEventListener('click', function () { copy(full(current), this); });
  $('copy-all').addEventListener('click', function () { copy(all(), this); });
  // Erasing needs a second press within a few seconds.
  $('clear').addEventListener('click', function () {
    var button = this;
    if (!armed) {
      button.textContent = UI[ui].sure;
      armed = setTimeout(function () { armed = null; button.textContent = UI[ui].clear; }, 4000);
      return;
    }
    clearTimeout(armed); armed = null; data = {}; save(); paint();
  });
  $('lang-toggle').addEventListener('click', function () {
    ui = ui === 'ru' ? 'en' : 'ru';
    try { localStorage.setItem('rl_lang', ui); } catch (e) {}
    paint();
  });
  paint();
})();
