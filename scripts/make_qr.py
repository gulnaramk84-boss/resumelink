"""QR codes for the printable student handout (_includes/qr-*.svg). Needs segno."""
import segno

PAGES = {'templates': 'resume-templates.html', 'check': 'match-check.html',
         'letters': 'letter-builder.html', 'star': 'star-stories.html'}
for name, page in PAGES.items():
    # A tag in the address shows visits that came from the printed sheet.
    qr = segno.make('https://resumelink.cc/%s?utm_source=handout' % page, error='m', micro=False)
    qr.save('_includes/qr-%s.svg' % name, scale=3, border=1, xmldecl=False, svgns=True, dark='#17151F')
print(len(PAGES), 'codes')
