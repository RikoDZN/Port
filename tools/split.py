# Builds Home / Work / Prices / About pages + shared site.css / site.js from the full single-page build.
import gzip
import hashlib
import os
import re
import sys

SRC = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'full.html')
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
full = open(SRC, encoding='utf-8').read()
# full.html is the working file, not a public page: it carries a noindex tag that the built pages must not get.
full = full.replace('<meta name="robots" content="noindex" data-dev>\n', '')
# Stamp the footer's "Updated <month year>" with the month of this build.
import datetime, re as _re
_now = datetime.date.today()
full = _re.sub(r'<time class="upd"[^>]*>[^<]*</time>', '<time class="upd" datetime="%s">%s</time>' % (_now.strftime('%Y-%m'), _now.strftime('%B %Y')), full)

ta = full.index('<template id="dc-tpl">')
tb = full.index('</template>', ta)
head_part = full[:ta]
tpl = full[ta:tb]
tail_part = full[tb:]


def span(t, start):
    """Return the end index of the element that starts at `start` (balanced tags)."""
    tag = re.match(r'<([a-z0-9-]+)', t[start:]).group(1)
    depth = 0
    for m in re.finditer(r'<(/?)' + tag + r'\b[^>]*?(/?)>', t[start:]):
        if m.group(2):
            continue
        depth += -1 if m.group(1) else 1
        if depth == 0:
            return start + m.end()
    raise ValueError(tag)


def block(t, marker):
    i = t.index(marker)
    return (i, span(t, i))


def short_hash(text):
    return hashlib.sha256(text.encode('utf-8')).hexdigest()[:8]


MARK = {
    'ld': '<div class="ld"', 'top': '<section id="top"', 'shd': '<section class="shd"', 'stmt': '<section class="sec stmt"',
    'make': '<section id="make"', 'tapes': '<div class="tapes"', 'work': '<section id="work"', 'archive': '<section id="archive"',
    'services': '<section id="services"', 'process': '<section id="process"', 'about': '<section id="about"', 'faq': '<section id="faq"',
    'contact': '<section id="contact"',
}

FIX_CSS = "\n.cnt.cnt-js::after{content:none}\n"
FIX_JS = """
(() => {
  // Stat counters count up in script: Safari can't animate the CSS counter, so it showed $0.
  const rm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const counters = () => {
    const els = [].slice.call(document.querySelectorAll('.cnt'));
    if (!els.length) return;
    const val = (el) => parseFloat(getComputedStyle(el).getPropertyValue('--to')) || 0;
    const pre = (el) => el.getAttribute('data-pre') || '';
    els.forEach((el) => { el.classList.add('cnt-js'); el.textContent = pre(el) + (rm ? val(el) : 0); });
    if (rm) return;
    const go = (el) => {
      const to = val(el), t0 = performance.now(), D = 1600;
      const f = (t) => { const k = Math.min(1, (t - t0) / D); el.textContent = pre(el) + Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f); };
      requestAnimationFrame(f);
    };
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { io.unobserve(e.target); go(e.target); } }), { threshold: 0.4 });
    els.forEach((el) => io.observe(el));
  };
  // Decode the big chapter and Selected work images ahead of time so scrolling never waits on them.
  const warm = () => {
    [].slice.call(document.querySelectorAll('.ch-img, .wk img')).forEach((im, k) => {
      setTimeout(() => { try { im.loading = 'eager'; if (im.decode) im.decode().catch(() => {}); } catch (e) {} }, 300 + k * 220);
    });
  };
  const start = () => { counters(); warm(); };
  if (document.readyState === 'complete') start(); else window.addEventListener('load', start);
})();
"""

# Sanity check: every marker must exist exactly once in the template.
for k, marker in MARK.items():
    count = tpl.count(marker)
    if count != 1:
        raise ValueError(f'Marker {k!r} ({marker}) expected once in template, found {count}')

# Extract the main shared <style> block into site.css (keep tiny inline body-bg <style> in <head>).
style_m = re.search(r'<style>([\s\S]*?)</style>', head_part)
if not style_m:
    raise ValueError('Main <style> block not found in <head>')
site_css = style_m.group(1).strip() + FIX_CSS
css_v = short_hash(site_css)
open(os.path.join(OUT, 'site.css'), 'w', encoding='utf-8').write(site_css)
# Light theme: generated from the dark CSS by tools/light.py (see the notes at the top of that file).
import sys
sys.dont_write_bytecode = True  # no tools/__pycache__ next to the published site
import light
light_css = light.build(site_css)
light_v = short_hash(light_css)
open(os.path.join(OUT, 'light.css'), 'w', encoding='utf-8').write(light_css)
gold_css = light.build_gold(site_css)
gold_v = short_hash(gold_css)
open(os.path.join(OUT, 'gold.css'), 'w', encoding='utf-8').write(gold_css)
THEME_BOOT = ('<script>window.__themeCss={light:"light.css?v=%s",gold:"gold.css?v=%s"};try{var t=localStorage.getItem("rk-theme");'
              'if(t==="light"||t==="gold"){document.documentElement.setAttribute("data-theme",t);'
              'document.write(\'<link rel="stylesheet" id="themeCss-\'+t+\'" href="\'+window.__themeCss[t]+\'">\')}}catch(e){}</script>' % (light_v, gold_v))
head_part = (
    head_part[:style_m.start()]
    + f'<link rel="stylesheet" href="site.css?v={css_v}">'
    + THEME_BOOT
    + head_part[style_m.end():]
)

# Content Security Policy. GitHub Pages cannot send security headers, so the policy goes in a <meta> at the top of
# every page: only this site's own files may run or load, plus Google Fonts. Every inline <script> left in a page is
# allowed by its hash, computed here at build time. To load anything from another host (a CDN script, an analytics
# tool, an embed), add that host to the right line below, or the browser will block it.
import base64
CSP = [
    "default-src 'self'",
    "script-src 'self' {hashes}",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com",
    "img-src 'self' data: blob:",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'none'",
    "frame-src 'none'",
]


def add_csp(html):
    hashes = ' '.join(
        "'sha256-%s'" % base64.b64encode(hashlib.sha256(m.group(1).encode('utf-8')).digest()).decode()
        for m in re.finditer(r'<script>([\s\S]*?)</script>', html))
    meta = '<meta http-equiv="Content-Security-Policy" content="%s">' % '; '.join(CSP).format(hashes=hashes)
    assert html.count('<meta charset="utf-8">') == 1
    return html.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n' + meta, 1)


# Extract the inline <script> blocks after </template> + FIX_JS into site.js.
script_matches = list(re.finditer(r'<script>([\s\S]*?)</script>', tail_part))
if len(script_matches) < 2:
    raise ValueError(f'Expected at least 2 inline <script> blocks after </template>, found {len(script_matches)}')
site_js = '\n'.join(m.group(1).strip() for m in script_matches) + '\n' + FIX_JS.lstrip()
js_v = short_hash(site_js)
open(os.path.join(OUT, 'site.js'), 'w', encoding='utf-8').write(site_js)
tail_part = (
    tail_part[:script_matches[0].start()]
    + f'<script defer src="site.js?v={js_v}"></script>'
    + tail_part[script_matches[-1].end():]
)

css_gz = len(gzip.compress(site_css.encode('utf-8')))
js_gz = len(gzip.compress(site_js.encode('utf-8')))
print(f'site.css?v={css_v}  raw {len(site_css) / 1024:.1f} KB, gzip {css_gz / 1024:.1f} KB')
print(f'gold.css?v={gold_v}  raw {len(gold_css) / 1024:.1f} KB (loads only for the black & gold look)')
print(f'light.css?v={light_v} raw {len(light_css) / 1024:.1f} KB, gzip {len(gzip.compress(light_css.encode("utf-8"))) / 1024:.1f} KB (loads only in light mode)')
print(f'site.js?v={js_v}   raw {len(site_js) / 1024:.1f} KB, gzip {js_gz / 1024:.1f} KB')

BASE_URL = 'https://rikodzn.github.io/Port/'

PAGES = {
    'index.html': {
        'keep': ['ld', 'top', 'shd', 'stmt', 'contact'],
        'title': None,
        'url': BASE_URL,
        'description': 'RikoDZN: Fortnite and UEFN key art, thumbnails and 3D renders for creators, map makers and studios. Thumbnails from $40, map key art from $125.',
    },
    'work.html': {
        'keep': ['make', 'tapes', 'work', 'archive', 'contact'],
        'short_end': 'Want art like this?',
        'title': 'Work',
        'url': BASE_URL + 'work.html',
        'description': 'Portfolio of Fortnite and UEFN key art, thumbnails, lobby art and 3D renders by RikoDZN, posed, lit and rendered in Blender (EEVEE) and finished in Photoshop.',
    },
    'prices.html': {
        'keep': ['services', 'faq', 'contact'],
        # "See prices" would point at this same page, so the second button here is the budget email.
        'swap': [(
            '<a class="b b-g b-xl mag" href="#services" onMouseMove="{{ mag }}" onMouseLeave="{{ unmag }}">See prices</a>',
            '<a class="b b-g b-xl mag" href="mailto:dznriko061@gmail.com?subject=My%20budget" onMouseMove="{{ mag }}" onMouseLeave="{{ unmag }}">Name your budget</a>',
        )],
        'title': 'Prices',
        'url': BASE_URL + 'prices.html',
        'description': 'Pricing for Fortnite and UEFN thumbnails (from $40), map key art (from $125), packs and add-ons by RikoDZN. Starting prices are negotiable, so share your budget.',
    },
    'about.html': {
        'keep': ['process', 'about', 'contact'],
        'short_end': 'Ready to start a piece?',
        'title': 'About',
        'url': BASE_URL + 'about.html',
        'description': 'How RikoDZN creates Fortnite and UEFN key art in Blender (EEVEE) and Photoshop, plus project process and contact details.',
    },
}
HOME_OF = {
    'top': 'index.html', 'work': 'work.html', 'archive': 'work.html', 'make': 'work.html',
    'services': 'prices.html', 'faq': 'prices.html', 'process': 'about.html', 'about': 'about.html',
    'contact': None,
}


def short_end(t, heading):
    """Home and Prices keep the full closing block. Other pages get a short one:
    a one-line heading and the two buttons, without the Solo/Squad cards."""
    a, b = block(t, MARK['contact'])
    sec = t[a:b]
    qa, qb = block(sec, '<div class="q2">')
    sec = sec[:qa] + sec[qb:]
    ha, hb = block(sec, '<h2 class="cta-h')
    words = ' '.join(
        f'<span class="w"><span class="wi" style="--wi: {k}">{w}</span></span>' for k, w in enumerate(heading.split())
    )
    sec = sec[:ha] + f'<h2 class="cta-h rv-h">{words}</h2>' + sec[hb:]
    if sec.count('class="sec cta"') != 1:
        raise ValueError('short_end: closing section class not found')
    sec = sec.replace('class="sec cta"', 'class="sec cta cta-s"')
    return t[:a] + sec + t[b:]


page_ids = {}
page_html = {}
seen_canonicals = set()
seen_descriptions = set()

for page, cfg in PAGES.items():
    unknown = [k for k in cfg['keep'] if k not in MARK]
    if unknown:
        raise ValueError(f'{page}: unknown keep keys {unknown}')
    t = tpl
    drop = [k for k in MARK if k not in cfg['keep']]
    spans = sorted((block(t, MARK[k]) for k in drop), reverse=True)
    for a, b in spans:
        t = t[:a] + t[b:]
    for old, new in cfg.get('swap', []):
        if t.count(old) != 1:
            raise ValueError(f'{page}: swap target expected once, found {t.count(old)}: {old[:60]}')
        t = t.replace(old, new)
    if cfg.get('short_end'):
        t = short_end(t, cfg['short_end'])
    present = set(re.findall(r'id="([a-z0-9-]+)"', t))
    page_ids[page] = present

    def fix(m):
        tid = m.group(1)
        if tid in present:
            return m.group(0)
        home = HOME_OF.get(tid)
        if not home:
            return m.group(0)
        if tid == 'top':
            return 'href="index.html"'
        if tid in ('make', 'work', 'services', 'process'):
            return f'href="{home}"'
        return f'href="{home}#{tid}"'

    t = re.sub(r'href="#([a-z0-9-]+)"', fix, t)
    t = re.sub(r'<b>\(0\d\)</b> ', '', t)

    s = head_part + t + tail_part
    full_title = f'{cfg["title"]} · RikoDZN' if cfg['title'] else None
    if full_title:
        s = re.sub(r'<title>([^<]*)</title>', lambda m: f'<title>{full_title}</title>', s, count=1)
        s = re.sub(r'<meta property="og:title" content="[^"]*">', lambda m: f'<meta property="og:title" content="{full_title}">', s, count=1)
        s = re.sub(r'<meta name="twitter:title" content="[^"]*">', lambda m: f'<meta name="twitter:title" content="{full_title}">', s, count=1)

    url = cfg['url']
    desc = cfg['description']
    s = re.sub(r'<link rel="canonical" href="[^"]*">', lambda m: f'<link rel="canonical" href="{url}">', s, count=1)
    s = re.sub(r'<meta property="og:url" content="[^"]*">', lambda m: f'<meta property="og:url" content="{url}">', s, count=1)
    s = re.sub(r'<meta name="description" content="[^"]*">', lambda m: f'<meta name="description" content="{desc}">', s, count=1)
    s = re.sub(r'<meta property="og:description" content="[^"]*">', lambda m: f'<meta property="og:description" content="{desc}">', s, count=1)
    s = re.sub(r'<meta name="twitter:description" content="[^"]*">', lambda m: f'<meta name="twitter:description" content="{desc}">', s, count=1)

    # Per-page structural and SEO checks
    assert '<template id="dc-tpl">' in s, f'{page}: missing dc-tpl template'
    assert f'site.css?v={css_v}' in s, f'{page}: missing site.css link'
    assert f'site.js?v={js_v}' in s, f'{page}: missing site.js script'
    assert 'fonts.googleapis.com/css2?' in s, f'{page}: missing Google Fonts link'
    assert f'<link rel="canonical" href="{url}">' in s, f'{page}: canonical mismatch'
    assert f'<meta property="og:url" content="{url}">' in s, f'{page}: og:url mismatch'
    assert f'<meta name="description" content="{desc}">' in s, f'{page}: description mismatch'
    assert url not in seen_canonicals, f'{page}: duplicate canonical {url}'
    assert desc not in seen_descriptions, f'{page}: duplicate description'
    seen_canonicals.add(url)
    seen_descriptions.add(desc)
    if page == 'index.html':
        assert '<div class="ld"' in s and 'hw-first' in site_js, 'index.html: missing loader or .hw-first logic'

    page_html[page] = s
    s = re.sub(r'\son([A-Za-z]+)="\{\{', r' data-on\1="{{', s)  # see the note on event holes in the runtime
    s = add_csp(s)
    open(os.path.join(OUT, page), 'w', encoding='utf-8').write(s)
    print(f'{page:<12} sections: {cfg["keep"]}  size {len(s) / 1024:.1f} KB')

# Generate sitemap.xml
sitemap_urls = '\n'.join(
    f'  <url><loc>{cfg["url"]}</loc></url>' for cfg in PAGES.values()
)
sitemap_xml = (
    '<?xml version="1.0" encoding="UTF-8"?>\n'
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    f'{sitemap_urls}\n'
    '</urlset>\n'
)
open(os.path.join(OUT, 'sitemap.xml'), 'w', encoding='utf-8').write(sitemap_xml)
print('sitemap.xml  written (4 URLs)')

# Generate 404.html (uses /Port/ root-relative paths so nested 404 routes resolve cleanly on GitHub Pages)
not_found_html = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Page Not Found · RikoDZN</title>
<meta name="robots" content="noindex">
<meta name="theme-color" content="#07060A">
<link rel="icon" type="image/png" sizes="32x32" href="/Port/images/icon-32.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anybody:wdth,wght@50..150,700..900&amp;family=Archivo:wdth,wght@75..100,400..700&amp;display=swap">
<style>
*{box-sizing:border-box}
html,body{margin:0;min-height:100%;background:#07060A;color:#F3F0FA;font-family:Archivo,system-ui,sans-serif;-webkit-font-smoothing:antialiased}
body{display:grid;place-items:center;min-height:100vh;min-height:100dvh;box-sizing:border-box;padding:32px 20px;text-align:center;background:#07060A}
main{max-width:560px;width:100%}
.brand{font-family:Anybody,sans-serif;font-weight:900;font-stretch:125%;letter-spacing:.08em;font-size:clamp(18px,3vw,24px);margin:0 0 28px;color:#F3F0FA;text-decoration:none;display:inline-block}
.code{font-family:Anybody,sans-serif;font-weight:900;font-stretch:130%;font-size:clamp(76px,18vw,136px);line-height:.92;margin:0;background:linear-gradient(100deg,#FFB547 0%,#FF5C8A 48%,#9B5CFF 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.lab{font-family:Archivo,system-ui,sans-serif;font-stretch:85%;font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:#918D9E;margin:18px 0 8px}
p.msg{margin:0 auto 28px;max-width:38ch;color:#ABA7B5;font-size:16px;line-height:1.6}
.actions{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;margin-bottom:28px}
.b{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0 24px;border-radius:999px;font-weight:600;font-size:15px;text-decoration:none;transition:transform .2s,border-color .2s}
.b:hover{transform:translateY(-1px)}
.b-a{background:linear-gradient(100deg,#FFB547 0%,#FF5C8A 48%,#9B5CFF 100%);color:#0B0710}
.b-g{background:rgba(26,24,33,.82);color:#F3F0FA;border:1px solid rgba(255,255,255,.18)}
.b-g:hover{border-color:#F3F0FA}
nav{display:flex;flex-wrap:wrap;gap:18px;justify-content:center;margin-bottom:24px}
nav a{color:#ABA7B5;text-decoration:none;font-size:14px}
nav a:hover{color:#F3F0FA}
.mail{font-family:Archivo,system-ui,sans-serif;font-stretch:85%;font-size:12px;color:#918D9E;text-decoration:none}
.mail:hover{color:#F3F0FA}
</style>
</head>
<body>
<main>
<a class="brand" href="/Port/">RIKODZN</a>
<h1 class="code">404</h1>
<p class="lab">Page not found</p>
<p class="msg">That link doesn't point to a page on this portfolio. Head back home or browse the work.</p>
<div class="actions">
<a class="b b-a" href="/Port/">Back to Home</a>
<a class="b b-g" href="https://getskystudio.com/shop/riko">Order on Sky</a>
</div>
<nav aria-label="Pages">
<a href="/Port/work.html">Work</a>
<a href="/Port/prices.html">Prices</a>
<a href="/Port/about.html">About</a>
</nav>
<a class="mail" href="mailto:dznriko061@gmail.com">dznriko061@gmail.com</a>
</main>
</body>
</html>
"""
not_found_html = add_csp(not_found_html)
open(os.path.join(OUT, '404.html'), 'w', encoding='utf-8').write(not_found_html)
print(f'404.html     written ({len(not_found_html) / 1024:.1f} KB)')

# privacy.html: what the site collects (nothing) and which outside services see a visit. Facts only; keep it true.
privacy_html = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Privacy · RikoDZN</title>
<meta name="description" content="What the RikoDZN portfolio site collects (nothing) and which outside services see a visit.">
<meta name="theme-color" content="#07060A">
<link rel="icon" type="image/png" sizes="32x32" href="images/icon-32.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anybody:wdth,wght@50..150,700..900&amp;family=Archivo:wdth,wght@75..100,400..700&amp;display=swap">
<script>try{var t=localStorage.getItem("rk-theme");if(t==="light")document.documentElement.setAttribute("data-theme","light")}catch(e){}</script>
<style>
:root{--bg:#07060A;--ink:#F3F0FA;--ink2:#DCD7E8;--mut:#ABA7B5;--line:rgba(255,255,255,.12);--a:#FF5C8A}
:root[data-theme="light"]{--bg:#F4F2F9;--ink:#16121F;--ink2:#2E2840;--mut:#5C566B;--line:rgba(22,18,31,.14);--a:#C2185B}
*{box-sizing:border-box}
html,body{margin:0;background:var(--bg);color:var(--ink2);font-family:Archivo,system-ui,sans-serif;font-size:17px;line-height:1.65;-webkit-font-smoothing:antialiased}
main{max-width:680px;margin:0 auto;padding:clamp(28px,6vw,72px) clamp(18px,4vw,32px) 80px}
.top{display:flex;justify-content:space-between;align-items:center;gap:16px;margin-bottom:clamp(40px,8vw,88px)}
.brand{font-family:Anybody,sans-serif;font-weight:900;font-stretch:125%;letter-spacing:.06em;font-size:20px;color:var(--ink);text-decoration:none}
.top a.back{color:var(--mut);font-size:15px}
h1{margin:0 0 10px;font-family:Anybody,sans-serif;font-weight:900;font-stretch:120%;font-size:clamp(44px,9vw,76px);line-height:.95;letter-spacing:-.03em;color:var(--ink)}
.upd{margin:0 0 44px;color:var(--mut);font-size:15px}
h2{margin:38px 0 8px;font-size:19px;font-weight:700;color:var(--ink)}
p{margin:0 0 14px;max-width:62ch}
a{color:var(--ink);text-decoration-color:var(--a);text-underline-offset:3px}
a:hover{color:var(--a)}
footer{margin-top:56px;padding-top:22px;border-top:1px solid var(--line);color:var(--mut);font-size:15px}
</style>
</head>
<body>
<main>
<div class="top"><a class="brand" href="index.html">RIKODZN</a><a class="back" href="index.html">Back to the site</a></div>
<h1>Privacy</h1>
<p class="upd">Updated <time datetime="__YM__">__MONTH__</time></p>
<p>The short version: this site doesn't collect anything about you. There are no accounts, forms, cookies, analytics or ads.</p>
<h2>Your look setting</h2>
<p>If you switch between dark, light and black and gold, your choice is saved in your own browser so the site remembers it next time. It stays on your device. Clearing this site's data in your browser removes it.</p>
<h2>Hosting</h2>
<p>The site is hosted on GitHub Pages. GitHub logs the IP address of every visitor to a GitHub Pages site for security. See the <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub privacy statement</a>.</p>
<h2>Fonts</h2>
<p>The fonts load from Google Fonts, so Google receives your IP address and browser details when a page opens. See <a href="https://policies.google.com/privacy">Google's privacy policy</a>.</p>
<h2>Ordering and messages</h2>
<p>Orders and payments happen on <a href="https://getskystudio.com/shop/riko">Sky</a>, under Sky's own terms and privacy policy. If you message me on X or Discord, or email me, that service carries the message under its own policy, and I see what you send. I only use it to talk with you about your art.</p>
<h2>Questions</h2>
<p>Email me at <a href="mailto:dznriko061@gmail.com">dznriko061@gmail.com</a>.</p>
<footer>RikoDZN · Key art artist</footer>
</main>
</body>
</html>
"""
privacy_html = privacy_html.replace('__YM__', _now.strftime('%Y-%m')).replace('__MONTH__', _now.strftime('%B %Y'))
privacy_html = add_csp(privacy_html)
open(os.path.join(OUT, 'privacy.html'), 'w', encoding='utf-8').write(privacy_html)
print(f'privacy.html written ({len(privacy_html) / 1024:.1f} KB)')

# Cross-page anchor sanity checks: no dangling #anchors or broken page#anchors.
errors = []
for page, s in page_html.items():
    for tid in re.findall(r'href="#([a-z0-9-]+)"', s):
        if tid not in page_ids[page]:
            errors.append(f'{page}: dangling local anchor #{tid}')
    for target_page, tid in re.findall(r'href="([a-z]+\.html)#([a-z0-9-]+)"', s):
        if target_page not in page_ids:
            errors.append(f'{page}: link to unknown page {target_page}#{tid}')
        elif tid not in page_ids[target_page]:
            errors.append(f'{page}: dangling cross-page anchor {target_page}#{tid}')
if errors:
    raise ValueError('Anchor sanity checks failed:\n  ' + '\n  '.join(errors))
print('Sanity checks passed: all markers matched, unique SEO tags, zero dangling anchors.')
