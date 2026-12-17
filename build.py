#!/usr/bin/env python3
"""Builds index.html from the files in src/.

Run it from the project folder after you edit anything in src/:

    python3 build.py

Then push as usual. Never edit index.html directly, it gets overwritten.
"""
import os, re, sys

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ROOT, 'src')


def read(rel):
    with open(os.path.join(SRC, rel), encoding='utf8', newline='') as f:
        return f.read()


def expand(match):
    kind, files = match.group(1), match.group(2).split(',')
    try:
        parts = [read(f.strip()) for f in files]
    except FileNotFoundError as e:
        sys.exit('build stopped: missing file %s (listed in src/index.template.html)' % e.filename)
    text = ''.join(parts)
    if kind == 'html':
        return text
    tag = 'style' if kind.startswith('css') else 'script'
    nl = '\n' if kind.endswith('-nl') else ''
    return '<%s>%s%s</%s>' % (tag, nl, text, tag)


def build():
    template = read('index.template.html')
    out = re.sub(r'\{\{(html|css|css-nl|js|js-nl):([^}]+)\}\}', expand, template)
    dest = os.path.join(ROOT, 'index.html')
    with open(dest, 'w', encoding='utf8', newline='') as f:
        f.write(out)
    print('built index.html (%d KB)' % (len(out.encode('utf8')) // 1024))


if __name__ == '__main__':
    build()
