#!/usr/bin/env python3
"""Writes _data/updated.json: the date of the last real content change of every guide (from git).
Run after committing guide changes, then commit the json. Used by sitemap.xml and the Article markup."""
import json, subprocess, glob, datetime
dates = {}
for f in sorted(glob.glob('_roles/*.md') + glob.glob('_ru_guides/*.md')):
    f = f.replace('\\', '/')
    d = subprocess.check_output(['git', 'log', '-1', '--format=%cs', '--', f]).decode().strip()
    dirty = subprocess.check_output(['git', 'status', '--porcelain', '--', f]).strip()
    dates[f] = datetime.date.today().isoformat() if dirty or not d else d
with open('_data/updated.json', 'w', encoding='utf-8', newline='\n') as out:
    json.dump(dates, out, indent=0, sort_keys=True)
print(len(dates), 'guides')
