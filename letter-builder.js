// Builds short job search emails in the browser. Nothing the visitor types is sent anywhere.
(function () {
  var UI = {
    ru: { h1: 'Конструктор писем работодателю', sub: 'Выберите письмо, заполните поля и скопируйте текст. Всё, что вы вводите, остаётся в браузере.', outLang: 'Язык письма', subject: 'Тема', body: 'Текст письма', copyBody: 'Скопировать письмо', copySubject: 'Скопировать тему', copied: 'Скопировано', left: 'Замените то, что осталось в квадратных скобках.', edit: 'Текст можно править здесь. Если изменить поле слева, письмо соберётся заново.', check: 'Сравнить резюме с вакансией →', guides: 'Все гайды →', guide: 'Подробный гайд', optional: 'необязательно',
      types: { apply: 'Отклик на вакансию', referral: 'Просьба о рекомендации', followup: 'После собеседования', offer: 'Ответ на оффер' },
      tips: { apply: 'Один результат с цифрой работает лучше списка качеств.', referral: 'Дайте человеку право отказаться. Так помогают охотнее.', followup: 'Отправьте в течение суток и добавьте то, чего не успели сказать.', offer: 'Повторите в письме согласованные цифры: расхождение с договором будет видно сразу.' } },
    en: { h1: 'Job email builder', sub: 'Pick an email, fill in the fields and copy the text. What you type stays in your browser.', outLang: 'Email language', subject: 'Subject', body: 'Email text', copyBody: 'Copy email', copySubject: 'Copy subject', copied: 'Copied', left: 'Replace what is still in square brackets.', edit: 'You can edit the text here. Changing a field on the left rebuilds the email.', check: 'Compare your resume with a job →', guides: 'All guides →', guide: 'Full guide', optional: 'optional',
      types: { apply: 'Job application', referral: 'Referral request', followup: 'After an interview', offer: 'Reply to an offer' },
      tips: { apply: 'One result with a number beats a list of qualities.', referral: 'Let the person say no. People help more readily when they can.', followup: 'Send it within a day and add what you did not manage to say.', offer: 'Repeat the agreed numbers: a different contract will show at once.' } }
  };
  var GUIDES = {
    ru: { apply: '/guides-ru/soprovoditelnoe-pismo/', followup: '/guides-ru/pismo-posle-sobesedovaniya/', offer: '/guides-ru/otvet-na-offer/', referral: '/roles/referral-request-guide/' },
    en: { apply: '/roles/cover-letter-structure/', followup: '/roles/thank-you-email-after-interview/', offer: '/roles/job-offer-email/', referral: '/roles/referral-request-guide/' }
  };
  // [id, label ru, label en, example ru, example en, optional]
  var COMMON = {
    to: ['to', 'Имя получателя', 'Recipient name', 'Анна', 'Anna'],
    role: ['role', 'Должность', 'Job title', 'менеджер по продажам', 'Sales Manager'],
    company: ['company', 'Компания', 'Company', 'Northwind', 'Northwind'],
    me: ['me', 'Ваше имя', 'Your name', 'Мария Иванова', 'Maria Ivanova']
  };
  var FIELDS = {
    apply: ['to', 'role', 'company', ['source', 'Где увидели вакансию', 'Where you saw the job', 'на hh.ru', 'on LinkedIn', true], ['result', 'Что вы сделали и какой результат', 'What you did and the result', 'За квартал вернула 34 из 120 спящих клиентов.', 'I won back 34 of 120 inactive clients in one quarter.'], ['task', 'Какая задача из объявления вам близка', 'Matching task from the advert', 'работа с текущей клиентской базой', 'growing existing accounts'], ['fact', 'Почему эта компания', 'Why this company', 'Вы недавно вышли на рынок Казахстана.', 'You have just opened a second market.', true], 'me', ['contact', 'Телефон или почта', 'Phone or email', '+996 000 000 000', '+996 000 000 000', true]],
    referral: ['to', 'role', 'company', ['link', 'Ссылка на вакансию', 'Job link', 'https://...', 'https://...', true], ['result', 'Почему вы подходите, с результатом', 'Why you fit, with a result', 'За квартал вернула 34 из 120 спящих клиентов.', 'I won back 34 of 120 inactive clients in one quarter.'], ['know', 'Откуда вы знакомы', 'How you know each other', 'Мы вместе работали над запуском филиала.', 'We worked together on the branch launch.', true], ['resume', 'Ссылка на ваше резюме', 'Link to your resume', 'https://resumelink.cc/...', 'https://resumelink.cc/...', true], 'me'],
    followup: ['to', 'role', ['detail', 'Что запомнилось из разговора', 'Detail from the conversation', 'главная задача на первые три месяца: вернуть спящих клиентов', 'the first three months are about winning back inactive clients'], ['fix', 'Дополнение к слабому ответу', 'Better answer to a weak moment', 'Перед отчётом я сверяю итог с исходной выгрузкой.', 'Before a report I check totals against the source export.', true], ['send', 'Что готовы прислать', 'What you can send', 'описание схемы возврата клиентов', 'a short outline of the win back plan', true], 'me'],
    offer: [['act', 'Что ответить', 'Your reply'], 'to', 'role']
  };
  var OFFER = {
    accept: { ru: 'Принять', en: 'Accept', fields: [['pay', 'Зарплата', 'Salary', '80 000 сомов на руки', '2,000 USD gross per month'], ['start', 'Дата выхода', 'Start date', '2 февраля', '2 February']] },
    time: { ru: 'Попросить время', en: 'Ask for time', fields: [['until', 'До какого дня ответите', 'You will answer by', 'пятницы, 9 января', 'Friday, 9 January']] },
    ask: { ru: 'Обсудить сумму', en: 'Negotiate', fields: [['pay', 'Ваша цифра', 'Your figure', '90 000 сомов', '2,300 USD'], ['basis', 'На чём основана', 'What it is based on', 'объёма роли и вакансий на рынке', 'the scope of the role and current postings']] },
    decline: { ru: 'Отказаться', en: 'Decline', fields: [] }
  };

  var state = { type: 'apply', values: {} };
  function uiLang() { try { var s = localStorage.getItem('rl_lang'); if (s === 'en' || s === 'ru') return s; } catch (e) {} return (navigator.language || '').indexOf('ru') === 0 ? 'ru' : 'en'; }
  var ui = uiLang(), out = ui;
  var $ = function (id) { return document.getElementById(id); };

  function lines(list) { return list.filter(function (x) { return x !== null; }).join('\n\n'); }
  function dot(s) { return /[.!?…]$/.test(s) ? s : s + '.'; }

  function compose(type, lang, v) {
    var ru = lang === 'ru';
    var list = fieldList(type, v);
    // A required field left empty shows its label in brackets so it cannot be missed.
    function r(id) { if (v[id]) return v[id]; var f = list.filter(function (x) { return x[0] === id; })[0]; return '[' + (ru ? f[1] : f[2]).toLowerCase() + ']'; }
    function o(id, make) { return v[id] ? make(v[id]) : null; }
    var hi = ru ? 'Здравствуйте, ' + r('to') + '!' : 'Hello ' + r('to') + ',';
    if (type === 'apply') {
      return {
        subject: ru ? 'Отклик на вакансию «' + r('role') + '»' : 'Application: ' + r('role'),
        body: lines([hi,
          ru ? 'Откликаюсь на вакансию «' + r('role') + '» в компании ' + r('company') + (v.source ? ' (объявление ' + v.source + ')' : '') + '.'
             : 'I am applying for the ' + r('role') + ' position at ' + r('company') + (v.source ? ', which I saw ' + v.source : '') + '.',
          dot(r('result')) + (ru ? ' Это близко к задаче из вашего объявления: ' : ' This is close to what your advert asks for: ') + dot(r('task')),
          o('fact', function (x) { return (ru ? 'Меня привлекло вот что. ' : 'Why your company: ') + dot(x); }),
          ru ? 'С удовольствием отвечу на вопросы в коротком разговоре.' + (v.contact ? ' Связаться со мной: ' + v.contact + '.' : '') : 'I would welcome a short conversation.' + (v.contact ? ' You can reach me at ' + v.contact + '.' : ''),
          (ru ? 'С уважением,\n' : 'Kind regards,\n') + r('me')])
      };
    }
    if (type === 'referral') {
      return {
        subject: ru ? 'Рекомендация на вакансию «' + r('role') + '» в ' + r('company') + '?' : 'Referral for the ' + r('role') + ' role at ' + r('company') + '?',
        body: lines([hi,
          o('know', dot),
          (ru ? 'В компании ' + r('company') + ' открыта позиция «' + r('role') + '»' : 'I saw that ' + r('company') + ' is hiring for the ' + r('role') + ' role') + (v.link ? ': ' + v.link : '.'),
          (ru ? 'Думаю, что подхожу. ' : 'I think I fit. ') + dot(r('result')),
          v.resume ? (ru ? 'Моё резюме: ' : 'My resume: ') + v.resume : (ru ? 'Резюме прикладываю.' : 'I have attached my resume.'),
          ru ? 'Вам было бы удобно меня порекомендовать? Если нет, это совершенно нормально, и совет, как лучше откликнуться, тоже очень поможет.' : 'Would you be comfortable referring me? If not, that is completely fine, and any advice about applying would still help.',
          (ru ? 'Спасибо,\n' : 'Thank you,\n') + r('me')])
      };
    }
    if (type === 'followup') {
      return {
        subject: ru ? 'Спасибо за разговор о вакансии «' + r('role') + '»' : 'Thank you: ' + r('role') + ' interview',
        body: lines([hi,
          ru ? 'Спасибо за разговор о роли «' + r('role') + '».' : 'Thank you for talking with me about the ' + r('role') + ' role.',
          (ru ? 'Мне запомнилось, что ' : 'One thing that stayed with me: ') + dot(r('detail')),
          o('fix', function (x) { return (ru ? 'Хочу дополнить свой ответ. ' : 'I would like to add to one of my answers. ') + dot(x); }),
          o('send', function (x) { return (ru ? 'Если будет полезно, пришлю ' : 'If useful, I can send ') + dot(x); }),
          (ru ? 'С уважением,\n' : 'Kind regards,\n') + r('me')])
      };
    }
    var act = v.act || 'accept', text, subject;
    if (act === 'accept') {
      subject = ru ? 'Принимаю предложение: ' + r('role') : 'Acceptance: ' + r('role');
      text = ru ? 'Принимаю предложение на позицию «' + r('role') + '». Подтверждаю условия: зарплата ' + r('pay') + ', дата выхода ' + r('start') + '. Напишите, пожалуйста, что нужно от меня до этого дня.'
                : 'I am happy to accept the offer for ' + r('role') + ', with a salary of ' + r('pay') + ' and a start date of ' + r('start') + '. Please tell me what you need from me before then.';
    } else if (act === 'time') {
      subject = (ru ? 'Предложение: ' : 'Offer for ') + r('role');
      text = ru ? 'Спасибо за предложение на позицию «' + r('role') + '». Хочу внимательно изучить детали. Можно дать ответ до ' + r('until') + '?'
                : 'Thank you, I am glad to receive the offer for ' + r('role') + '. I would like to go through the details carefully. Could I give you my answer by ' + r('until') + '?';
    } else if (act === 'ask') {
      subject = (ru ? 'Предложение: ' : 'Offer for ') + r('role');
      text = ru ? 'Спасибо за предложение на позицию «' + r('role') + '». Один вопрос до подтверждения: исходя из ' + r('basis') + ', я ожидаю ' + r('pay') + '. Можно ли приблизиться к этой сумме?'
                : 'Thank you for the offer for ' + r('role') + '. One point before I confirm: based on ' + r('basis') + ', I was expecting ' + r('pay') + '. Is there room to get closer to it?';
    } else {
      subject = ru ? 'Моё решение по позиции «' + r('role') + '»' : r('role') + ': my decision';
      text = ru ? 'Спасибо за предложение и за ваше время. После размышлений я не принимаю предложение на позицию «' + r('role') + '». Было приятно познакомиться с командой, надеюсь, наши пути ещё пересекутся.'
                : 'Thank you for the offer and for your time. I have decided not to accept the ' + r('role') + ' position. I enjoyed meeting the team and hope our paths cross again.';
    }
    return { subject: subject, body: lines([hi, text, (ru ? 'С уважением,\n' : 'Kind regards,\n') + r('me')]) };
  }

  function fieldList(type, v) {
    var list = FIELDS[type].map(function (f) { return typeof f === 'string' ? COMMON[f] : f; });
    if (type === 'offer') list = list.concat(OFFER[v.act || 'accept'].fields, [COMMON.me]);
    return list;
  }

  function render() {
    var m = compose(state.type, out, state.values);
    $('subject').value = m.subject;
    $('body').value = m.body;
    check();
  }
  function check() { $('left').hidden = !/\[[^\]]+\]/.test($('subject').value + $('body').value); }

  function fields() {
    var box = $('fields'); box.textContent = '';
    fieldList(state.type, state.values).forEach(function (f) {
      var id = f[0], wrap = document.createElement('div'), label = document.createElement('label'), el;
      wrap.className = 'field'; label.htmlFor = 'f-' + id;
      label.textContent = (ui === 'ru' ? f[1] : f[2]) + (f[5] ? ' (' + UI[ui].optional + ')' : '');
      if (id === 'act') {
        el = document.createElement('select');
        Object.keys(OFFER).forEach(function (k) { var o = document.createElement('option'); o.value = k; o.textContent = OFFER[k][ui]; el.appendChild(o); });
        el.value = state.values.act || 'accept';
      } else {
        el = document.createElement('input');
        // Examples follow the email language, since that is what goes into the letter.
        el.placeholder = out === 'ru' ? f[3] : f[4];
        el.value = state.values[id] || '';
      }
      el.id = 'f-' + id;
      el.addEventListener('input', function () {
        state.values[id] = el.value.trim();
        if (id === 'act') { delete state.values.pay; fields(); }
        render();
      });
      wrap.appendChild(label); wrap.appendChild(el); box.appendChild(wrap);
    });
  }

  function paint() {
    var t = UI[ui];
    document.documentElement.lang = ui;
    document.querySelectorAll('main [data-t]').forEach(function (el) { el.textContent = t[el.getAttribute('data-t')]; });
    siteNavPaint(ui);
    var box = $('types'); box.textContent = '';
    Object.keys(t.types).forEach(function (k) {
      var b = document.createElement('button');
      b.type = 'button'; b.textContent = t.types[k];
      b.setAttribute('aria-pressed', k === state.type ? 'true' : 'false');
      b.addEventListener('click', function () { state.type = k; history.replaceState(null, '', '#' + k); paint(); });
      box.appendChild(b);
    });
    var tip = $('tip'); tip.textContent = t.tips[state.type] + ' ';
    var a = document.createElement('a'); a.href = GUIDES[ui][state.type]; a.textContent = t.guide + ' →'; tip.appendChild(a);
    $('out-lang').value = out;
    fields(); render();
  }

  function copy(source, button) {
    navigator.clipboard.writeText($(source).value).then(function () {
      var key = button.getAttribute('data-t');
      button.textContent = UI[ui].copied;
      setTimeout(function () { button.textContent = UI[ui][key]; }, 1600);
      if (window.gtag) gtag('event', 'letter_copy', { letter_type: state.type });
    });
  }

  function fromHash() { var h = location.hash.slice(1); if (FIELDS[h]) state.type = h; }
  $('out-lang').addEventListener('change', function () { out = this.value; fields(); render(); });
  $('copy-body').addEventListener('click', function () { copy('body', this); });
  $('copy-subject').addEventListener('click', function () { copy('subject', this); });
  $('subject').addEventListener('input', check);
  $('body').addEventListener('input', check);
  $('lang-toggle').addEventListener('click', function () {
    ui = ui === 'ru' ? 'en' : 'ru';
    try { localStorage.setItem('rl_lang', ui); } catch (e) {}
    paint();
  });
  window.addEventListener('hashchange', function () { fromHash(); paint(); });
  fromHash();
  paint();
})();
