#!/usr/bin/env python3
"""Builds index.html from the files in src/.

Run it from the project folder after you edit anything in src/:

    python3 build.py

Then push as usual. Never edit index.html directly, it gets overwritten.
"""
import os, re, sys, html, json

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


# One entry per page that gets its own clean link (tamannashirol.com/<name>/).
# title / description show up in the browser tab, Google and LinkedIn/WhatsApp link cards.
# image = optional preview picture for the link card (1200x630 jpg in assets/og/).
PAGES = {
    'about': ('About', 'Tamanna Shirol, an artist-first product designer. Her story, background and what drives her work.', None),
    'explorations': ('Explorations', 'Product, industrial and visual design explorations by Tamanna Shirol.', None),
    'gallery': ('Gallery', 'A gallery of art and design work by Tamanna Shirol.', None),
    'ybg': ('Yerba Buena Gardens', 'UX case study: research through a gamified app concept for Yerba Buena Gardens in San Francisco.', 'ybg'),
    'portfolio': ('Active Portfolio Management', 'UX case study: designing dashboards for an Active Portfolio Management with ML research team at NYU.', 'portfolio'),
    'atlastax': ('AtlasTax', 'UX case study: a tax-filing app concept that makes filing simpler for international students.', 'atlastax'),
    'onvero': ('Onvero', 'UX case study: an AI chatbot that connects people to verified legal services.', 'onvero'),
    'seeds': ("Seed of a Dream Children's Book", 'Children\'s book illustration, "Seed of a Dream: The Magic Inside Me".', None),
    'evergreen': ('Evergreen Connection', 'Engagement ring design exploring form, material and emotional resonance.', None),
    'root': ('Root Olfactory Memory Diffuser', 'IoT device using personalised scent profiles to reduce anxiety and support memory retention.', None),
    'gangsters': ("The Gangster's Scholar Book Cover", 'Book cover designed for Dr. Shanice Robinson\'s memoir, "The Gangster\'s Scholar: Love Behind Bars."', None),
    'cardohex': ('CardoHex', 'A cardboard internal-structure inspired lounge chair. Fully manufactured.', None),
    'cultivar': ('Cultivar', 'A modular hydroponic system that makes specialty ingredients accessible at home.', None),
    'inspire': ('Inspire Oakland Billboard', 'Grand prize winner featured on a billboard, LED display and OAK airport screens by BRIDGEGOOD.', None),
    'hydrip': ('HyDrip Water Filter', 'Compact dorm-room water filtration system designed around the constraints of student housing.', None),
    'datacenter': ('Data Center Photocatalytic Wall', 'Modular panel system designed to mitigate NOx exposure from data center cooling infrastructure.', None),
}
SITE = 'https://tamannashirol.com'


def page_variant(out, slug):
    title, desc, img = PAGES[slug]
    full = '%s \u00b7 Tamanna Shirol' % title
    e = lambda s: html.escape(s, quote=True)
    url = '%s/%s/' % (SITE, slug)
    image = '%s/assets/og/%s.jpg' % (SITE, img) if img else '%s/og.jpg' % SITE
    reps = [
        (r'<title>.*?</title>', '<title>%s</title>' % e(full)),
        (r'(<meta name="description" content=")[^"]*"', r'\g<1>%s"' % e(desc)),
        (r'(<link rel="canonical" href=")[^"]*"', r'\g<1>%s"' % url),
        (r'(<meta property="og:url" content=")[^"]*"', r'\g<1>%s"' % url),
        (r'(<meta property="og:title" content=")[^"]*"', r'\g<1>%s"' % e(full)),
        (r'(<meta property="og:description" content=")[^"]*"', r'\g<1>%s"' % e(desc)),
        (r'(<meta property="og:image" content=")[^"]*"', r'\g<1>%s"' % image),
        (r'(<meta name="twitter:title" content=")[^"]*"', r'\g<1>%s"' % e(full)),
        (r'(<meta name="twitter:description" content=")[^"]*"', r'\g<1>%s"' % e(desc)),
        (r'(<meta name="twitter:image" content=")[^"]*"', r'\g<1>%s"' % image),
    ]
    for pat, rep in reps:
        out, n = re.subn(pat, lambda m, rep=rep, pat=pat: m.expand(rep), out, count=1, flags=re.S)
        if n != 1:
            sys.exit('build stopped: could not set %s for page %s' % (pat[:30], slug))
    return out


def build():
    template = read('index.template.html')
    out = re.sub(r'\{\{(html|css|css-nl|js|js-nl):([^}]+)\}\}', expand, template)
    out = out.replace('/*TITLES*/{}', json.dumps({k: '%s \u00b7 Tamanna Shirol' % v[0] for k, v in PAGES.items()}))
    dest = os.path.join(ROOT, 'index.html')
    with open(dest, 'w', encoding='utf8', newline='') as f:
        f.write(out)
    print('built index.html (%d KB)' % (len(out.encode('utf8')) // 1024))
    for slug in PAGES:
        folder = os.path.join(ROOT, slug)
        os.makedirs(folder, exist_ok=True)
        with open(os.path.join(folder, 'index.html'), 'w', encoding='utf8', newline='') as f:
            f.write(page_variant(out, slug))
    print('built %d page folders (about/, atlastax/, ...)' % len(PAGES))


if __name__ == '__main__':
    build()
