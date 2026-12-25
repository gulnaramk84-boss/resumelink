"""Builds the downloadable resume templates (templates/*.docx) and their on-page preview.

Run from the repo root: python scripts/make_templates.py  (needs python-docx).
Layout stays ATS friendly: one column, real headings and lists, no tables, text boxes or page headers.
"""
import datetime
import html

from docx import Document
from docx.shared import Pt, Cm, RGBColor

# Each template: (slug, lang, card title, who it is for, blocks)
# Block kinds: name, line, h (section heading), role (bold line), p, li
T = []

T.append(('experience', 'ru', 'С опытом работы', 'Когда есть хотя бы одно место работы по нужному направлению.', [
    ('name', '[Имя Фамилия]'),
    ('line', '[Должность из вакансии]'),
    ('line', '[Город] | [Телефон] | [Почта] | [Ссылка на профиль]'),
    ('h', 'О себе'),
    ('p', '[Должность] с опытом [сколько лет] в [сфера]. Сильная сторона: [что делаете лучше всего], подтверждение: [результат с цифрой].'),
    ('h', 'Опыт работы'),
    ('role', '[Должность], [Компания]'),
    ('p', 'с [месяц год] по настоящее время'),
    ('li', '[Что сделали] и [что изменилось, с цифрой].'),
    ('li', '[Задача из вакансии, которую вы уже решали] и результат.'),
    ('li', '[Инструмент или система]: для чего использовали.'),
    ('role', '[Должность], [Компания]'),
    ('p', 'с [месяц год] по [месяц год]'),
    ('li', '[Что сделали] и [что изменилось].'),
    ('li', '[Что сделали] и [что изменилось].'),
    ('h', 'Навыки'),
    ('p', '[Навыки из вакансии, которыми вы владеете, через запятую]'),
    ('h', 'Образование'),
    ('p', '[Учебное заведение], [специальность], [год окончания]'),
    ('h', 'Языки'),
    ('p', '[Язык]: [уровень]'),
]))

T.append(('no-experience', 'ru', 'Без опыта работы', 'Студентам и выпускникам. Учебные проекты и подработки стоят выше, чем пустой раздел опыта.', [
    ('name', '[Имя Фамилия]'),
    ('line', '[Желаемая должность]'),
    ('line', '[Город] | [Телефон] | [Почта] | [Ссылка на профиль]'),
    ('h', 'О себе'),
    ('p', '[Кто вы: выпускник, студент, курс]. Умею [два навыка из вакансии]. Пример: [проект или дело] и [результат].'),
    ('h', 'Проекты'),
    ('role', '[Название проекта]'),
    ('p', '[Учебный, личный или волонтёрский], [месяц год]'),
    ('li', '[Что сделали лично вы].'),
    ('li', '[Что получилось: цифра, отзыв или ссылка на работу].'),
    ('h', 'Подработки и волонтёрство'),
    ('role', '[Роль], [Место]'),
    ('p', 'с [месяц год] по [месяц год]'),
    ('li', '[Обязанность, похожая на задачу из вакансии] и как справились.'),
    ('h', 'Образование'),
    ('p', '[Учебное заведение], [специальность], [год окончания]'),
    ('li', '[Курсовая, диплом или предмет по теме вакансии].'),
    ('h', 'Навыки'),
    ('p', '[Инструменты и навыки через запятую, только те, что покажете на деле]'),
    ('h', 'Курсы и языки'),
    ('p', '[Курс], [кто провёл], [год]. [Язык]: [уровень].'),
]))

T.append(('career-change', 'ru', 'Смена профессии', 'Сначала то, что переносится в новую работу, потом прошлые должности.', [
    ('name', '[Имя Фамилия]'),
    ('line', '[Новая должность]'),
    ('line', '[Город] | [Телефон] | [Почта] | [Ссылка на профиль]'),
    ('h', 'О себе'),
    ('p', 'Перехожу из [прошлая сфера] в [новая сфера]. Из прошлой работы беру [два навыка], новые дал [курс или проект].'),
    ('h', 'Что переносится в новую работу'),
    ('li', '[Навык из вакансии]: пример из прошлой работы с результатом.'),
    ('li', '[Навык из вакансии]: пример из прошлой работы с результатом.'),
    ('li', '[Навык из вакансии]: пример из прошлой работы с результатом.'),
    ('h', 'Проекты по новой профессии'),
    ('role', '[Название проекта]'),
    ('li', '[Что сделали, чем пользовались и что получилось].'),
    ('h', 'Опыт работы'),
    ('role', '[Должность], [Компания]'),
    ('p', 'с [месяц год] по [месяц год]'),
    ('li', '[Достижение, понятное человеку из новой сферы].'),
    ('h', 'Обучение'),
    ('p', '[Курс или программа], [кто провёл], [год]'),
    ('p', '[Учебное заведение], [специальность], [год окончания]'),
]))

T.append(('experience', 'en', 'With work experience', 'When you have at least one relevant job.', [
    ('name', '[First Last]'),
    ('line', '[Job title from the advert]'),
    ('line', '[City] | [Phone] | [Email] | [Profile link]'),
    ('h', 'Summary'),
    ('p', '[Job title] with [number] years in [field]. Best at [strength], shown by [result with a number].'),
    ('h', 'Experience'),
    ('role', '[Job title], [Company]'),
    ('p', '[Month Year] to present'),
    ('li', '[What you did] and [what changed, with a number].'),
    ('li', '[A task from the advert you have already handled] and the result.'),
    ('li', '[Tool or system]: what you used it for.'),
    ('role', '[Job title], [Company]'),
    ('p', '[Month Year] to [Month Year]'),
    ('li', '[What you did] and [what changed].'),
    ('li', '[What you did] and [what changed].'),
    ('h', 'Skills'),
    ('p', '[Skills from the advert that you really have, separated by commas]'),
    ('h', 'Education'),
    ('p', '[School], [subject], [year]'),
    ('h', 'Languages'),
    ('p', '[Language]: [level]'),
]))

T.append(('no-experience', 'en', 'No work experience', 'For students and graduates. Projects and part time work beat an empty experience section.', [
    ('name', '[First Last]'),
    ('line', '[Target job title]'),
    ('line', '[City] | [Phone] | [Email] | [Profile link]'),
    ('h', 'Summary'),
    ('p', '[Who you are: graduate, student, year]. I can [two skills from the advert], shown in [project]: [result].'),
    ('h', 'Projects'),
    ('role', '[Project name]'),
    ('p', '[Course, personal or volunteer], [Month Year]'),
    ('li', '[What you did yourself].'),
    ('li', '[What came of it: a number, feedback or a link].'),
    ('h', 'Part time and volunteer work'),
    ('role', '[Role], [Place]'),
    ('p', '[Month Year] to [Month Year]'),
    ('li', '[A duty close to a task in the advert] and how you handled it.'),
    ('h', 'Education'),
    ('p', '[School], [subject], [year]'),
    ('li', '[Thesis or course related to the job].'),
    ('h', 'Skills'),
    ('p', '[Tools and skills, only ones you can show]'),
    ('h', 'Courses and languages'),
    ('p', '[Course], [provider], [year]. [Language]: [level].'),
]))

T.append(('career-change', 'en', 'Career change', 'Transferable skills come first, past job titles after.', [
    ('name', '[First Last]'),
    ('line', '[New job title]'),
    ('line', '[City] | [Phone] | [Email] | [Profile link]'),
    ('h', 'Summary'),
    ('p', 'Moving from [old field] to [new field]. I bring [two skills] and learned the rest through [course or project].'),
    ('h', 'Transferable skills'),
    ('li', '[Skill from the advert]: an example from past work with its result.'),
    ('li', '[Skill from the advert]: an example from past work with its result.'),
    ('li', '[Skill from the advert]: an example from past work with its result.'),
    ('h', 'Projects in the new field'),
    ('role', '[Project name]'),
    ('li', '[What you built, which tools you used and what came of it].'),
    ('h', 'Experience'),
    ('role', '[Job title], [Company]'),
    ('p', '[Month Year] to [Month Year]'),
    ('li', '[An achievement someone in the new field would understand].'),
    ('h', 'Training'),
    ('p', '[Course or programme], [provider], [year]'),
    ('p', '[School], [subject], [year]'),
]))


def filename(slug, lang):
    return 'resume-%s-%s.docx' % (slug, lang)


def build_docx(slug, lang, title, blocks):
    doc = Document()
    sec = doc.sections[0]
    sec.page_height, sec.page_width = Cm(29.7), Cm(21)
    sec.top_margin = sec.bottom_margin = Cm(1.8)
    sec.left_margin = sec.right_margin = Cm(2)
    for name, size in (('Normal', 11), ('Title', 20), ('Heading 1', 13), ('Heading 2', 11), ('List Bullet', 11)):
        st = doc.styles[name]
        st.font.name = 'Calibri'
        st.font.size = Pt(size)
        st.font.color.rgb = RGBColor(0x17, 0x15, 0x1F)
        fonts = st.element.get_or_add_rPr().get_or_add_rFonts()
        for attr in list(fonts.attrib):
            if attr.endswith('Theme'):
                del fonts.attrib[attr]
        st.paragraph_format.space_after = Pt(2)
    doc.styles['Heading 1'].paragraph_format.space_before = Pt(10)
    doc.styles['Heading 2'].paragraph_format.space_before = Pt(6)
    # The stock Title style draws a rule under the name; drop it.
    ppr = doc.styles['Title'].element.pPr
    for child in list(ppr):
        if child.tag.endswith('pBdr'):
            ppr.remove(child)
    style = {'name': 'Title', 'h': 'Heading 1', 'role': 'Heading 2', 'li': 'List Bullet'}
    for kind, text in blocks:
        doc.add_paragraph(text, style=style.get(kind, 'Normal'))
    props = doc.core_properties
    props.title, props.author, props.last_modified_by, props.comments = title, 'ResumeLink', 'ResumeLink', ''
    props.created = props.modified = datetime.datetime(2026, 1, 1)
    doc.save('templates/' + filename(slug, lang))


def preview(blocks):
    out, in_list = [], False
    for kind, text in blocks:
        if (kind == 'li') != in_list:
            out.append('<ul>' if kind == 'li' else '</ul>')
            in_list = kind == 'li'
        tag = {'name': 'h3', 'h': 'h4', 'role': 'h5', 'li': 'li'}.get(kind, 'p')
        out.append('<%s>%s</%s>' % (tag, html.escape(text), tag))
    if in_list:
        out.append('</ul>')
    return ''.join(out)


cards = []
for slug, lang, title, who, blocks in T:
    build_docx(slug, lang, title, blocks)
    word = 'Скачать Word' if lang == 'ru' else 'Download Word'
    look = 'Посмотреть текст' if lang == 'ru' else 'See the text'
    cards.append('<article class="tpl" data-lang="%s"><h2>%s</h2><p class="who">%s</p>'
                 '<a class="btn main" href="/templates/%s" download data-slug="%s">%s</a>'
                 '<details><summary>%s</summary><div class="sheet">%s</div></details></article>'
                 % (lang, title, who, filename(slug, lang), slug, word, look, preview(blocks)))
open('_includes/resume-templates-list.html', 'w', encoding='utf-8').write('\n'.join(cards) + '\n')
print(len(T), 'templates')
