# Tamanna Shirol portfolio (tamannashirol.com)

## How editing works

You edit the small files inside `src/`. Then you run one command that joins them into `index.html`, which is the file the website actually uses.

```
python3 build.py
```

After that, commit and push like normal. **Never edit `index.html` directly.** The next build overwrites it.

## Where things live

```
index.html              built file, don't edit (made by build.py)
build.py                the one command that joins everything
CNAME                   domain name for GitHub Pages, don't touch
favicon-64.png, apple-touch-icon.png, og.jpg, Tamanna-Shirol-Resume.pdf
                        kept at the top level on purpose, other sites link to these

src/
  index.template.html   the table of contents: lists every piece in page order
  head.html             page title, description, social preview tags
  partials/             small shared pieces: nav bar, footer, gallery lightbox, analytics tag
  pages/
    home.html           headline + the four project cards on the homepage
    about.html          About page
    explorations.html   "Beyond the screen" page
    gallery.html        art gallery page shell
    case-*.html         one file per case study (see list below)
  css/
    fonts.css           the embedded fonts (big file, leave alone)
    home.css            colors, nav, homepage styling
    case-*.css          styles for one case study each
    shared-case-studies.css   styles every case study uses
  js/                   one small script per feature (router.js, gallery.js, ...)

assets/
  projects/<case-study>/   that case study's images and videos
  home/                    the four homepage cover images
  home-tiles/              the little art tiles that float on the homepage
  gallery/                 the art gallery images
  about/portrait.jpg       your About photo
  _unused-check/           files nothing on the site points to (see below)
```

Case studies and their files:

| Case study | Page file | Style file | Assets folder |
|---|---|---|---|
| Yerba Buena Gardens | `case-ybg.html` | `case-ybg-and-onvero.css` | `yerba-buena-gardens` |
| Active Portfolio Management | `case-active-portfolio-mgmt.html` | `case-active-portfolio-mgmt.css` | `active-portfolio-management` |
| AtlasTax | `case-atlastax.html` | `case-atlastax.css` | `atlastax` |
| Onvero | `case-onvero.html` | `case-ybg-and-onvero.css` | `onvero` |
| Seeds of a Dream | `case-seeds-of-a-dream.html` | `case-seeds-of-a-dream.css` | `seeds-of-a-dream` |
| Evergreen Connection | `case-evergreen.html` | `case-evergreen.css` | `evergreen-connection` |
| Root | `case-root.html` | `case-root.css` | `root` |
| The Gangsters Scholar | `case-gangsters-scholar.html` | `case-gangsters-scholar.css` | `gangsters-scholar` |
| CardoHex | `case-cardohex.html` | `case-cardohex.css` | `cardohex` |
| Cultivar | `case-cultivar.html` | `case-cultivar.css` | `cultivar` |
| Data Center | `case-data-center.html` | `case-data-center.css` | `data-center` |
| Hydrip | `case-hydrip.html` | `case-hydrip.css` | `hydrip` |
| Inspire Oakland | `case-inspire-oakland.html` | `case-inspire-oakland.css` | `inspire-oakland` |

## Common edits

- **Change text in a case study:** open its `pages/case-*.html`, edit, run `python3 build.py`.
- **Change how a case study looks:** open its `css/case-*.css`.
- **Swap an image:** replace the file in `assets/projects/<case-study>/` and keep the same file name.
- **Add an image:** drop it in that folder and point to it as `assets/projects/<case-study>/name.webp`.
- **Change the homepage headline or project cards:** `pages/home.html`.
- **Change the nav bar or footer:** `partials/nav.html`, `partials/footer.html`.

## Good to know

- The site is one page that switches views by the part after `#` in the link (`#atlastax`, `#about`, ...). The list of those names lives in `js/router.js`. A brand new case study needs an entry there and in `js/next-case-study.js`.
- `assets/_unused-check/` holds files that no page references. Look through it, delete what you don't want, and nothing on the site will change.
- Test locally before pushing: run `python3 -m http.server 8000` in this folder and open http://localhost:8000

## Clean links (tamannashirol.com/atlastax/)

Every page also has its own folder (`about/`, `atlastax/`, `onvero/`, ...) so links look clean and LinkedIn/Google can show a title and picture per page. **These folders are made by `build.py`, never edit them.**

- To change a page's browser-tab title, description or link-card picture, edit the `PAGES` list near the top of `build.py`, then run `python3 build.py`.
- Link-card pictures live in `assets/og/` (1200x630 jpg). Pages without one use `og.jpg`.
- Old links like `tamannashirol.com/#atlastax` still work and turn into `/atlastax/`.
- To add a new case study page, add its name to `PAGES` in `build.py` and to the `R` list in `src/js/clean-urls.js`.
