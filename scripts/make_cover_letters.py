"""Builds the downloadable cover letter templates (templates/cover-letter-*.docx).

Run from the repo root: python scripts/make_cover_letters.py  (needs python-docx).
One column, plain paragraphs, no tables or text boxes. Placeholders only, no personal data.
"""
import datetime

from docx import Document
from docx.shared import Pt, Cm, RGBColor

LETTERS = {
    'en': ('Cover letter template', [
        '[Your name]',
        '[Phone] | [Email] | [City] | [Profile link]',
        '[Date]',
        '[Hiring manager name, or "Hiring Team"]\n[Company]',
        'Dear [name],',
        'I am applying for the [role] position I saw on [source].',
        'In my current work I [action] and [result]. This is close to your need for [task from the advert].',
        'I am interested in [company] because [specific fact about their product, project or customers].',
        'I would welcome a short conversation. You can reach me at [phone] or [email].',
        'Kind regards,\n[Full name]',
    ]),
    'ru': ('Шаблон сопроводительного письма', [
        '[Имя Фамилия]',
        '[Телефон] | [Почта] | [Город] | [Ссылка на профиль]',
        '[Дата]',
        '[Имя руководителя или «Отдел подбора персонала»]\n[Компания]',
        'Здравствуйте, [имя]!',
        'Откликаюсь на вакансию «[должность]», которую увидел(а) на [источник].',
        'На прошлом месте я [что сделали] и получил(а) [результат]. Это близко к вашей задаче «[задача из вакансии]».',
        'Мне интересна ваша компания, потому что [конкретный факт о продукте или проекте].',
        'Буду рад(а) коротко обсудить, чем могу помочь. Телефон: [номер], почта: [адрес].',
        'С уважением,\n[имя и фамилия]',
    ]),
}

for lang, (title, paragraphs) in LETTERS.items():
    doc = Document()
    sec = doc.sections[0]
    sec.page_height, sec.page_width = Cm(29.7), Cm(21)
    sec.top_margin = sec.bottom_margin = sec.left_margin = sec.right_margin = Cm(2)
    st = doc.styles['Normal']
    st.font.name = 'Calibri'
    st.font.size = Pt(11)
    st.font.color.rgb = RGBColor(0x17, 0x15, 0x1F)
    st.paragraph_format.space_after = Pt(10)
    for i, text in enumerate(paragraphs):
        run = doc.add_paragraph().add_run(text)
        if i == 0:
            run.bold, run.font.size = True, Pt(16)
    props = doc.core_properties
    props.title, props.author, props.last_modified_by, props.comments = title, 'ResumeLink', 'ResumeLink', ''
    props.created = props.modified = datetime.datetime(2026, 1, 1)
    doc.save('templates/cover-letter-%s.docx' % lang)

print(len(LETTERS), 'cover letter templates')
