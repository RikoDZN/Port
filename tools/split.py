# Builds Home / Work / Prices / About pages + shared site.css / site.js from the full single-page build.
import gzip
import hashlib
import os
import re
import sys

SRC = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'full.html')
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
full = open(SRC, encoding='utf-8').read()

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
head_part = (
    head_part[:style_m.start()]
    + f'<link rel="stylesheet" href="site.css?v={css_v}">'
    + head_part[style_m.end():]
)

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
print(f'site.js?v={js_v}   raw {len(site_js) / 1024:.1f} KB, gzip {js_gz / 1024:.1f} KB')

PAGES = {
    'index.html':  {'keep': ['ld', 'top', 'shd', 'stmt', 'contact'], 'title': None},
    'work.html':   {'keep': ['make', 'tapes', 'work', 'archive', 'contact'], 'title': 'Work'},
    'prices.html': {'keep': ['services', 'faq', 'contact'], 'title': 'Prices'},
    'about.html':  {'keep': ['process', 'about', 'contact'], 'title': 'About'},
}
HOME_OF = {
    'top': 'index.html', 'work': 'work.html', 'archive': 'work.html', 'make': 'work.html',
    'services': 'prices.html', 'faq': 'prices.html', 'process': 'about.html', 'about': 'about.html',
    'contact': None,
}

page_ids = {}
page_html = {}

for page, cfg in PAGES.items():
    unknown = [k for k in cfg['keep'] if k not in MARK]
    if unknown:
        raise ValueError(f'{page}: unknown keep keys {unknown}')
    t = tpl
    drop = [k for k in MARK if k not in cfg['keep']]
    spans = sorted((block(t, MARK[k]) for k in drop), reverse=True)
    for a, b in spans:
        t = t[:a] + t[b:]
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
        if tid in ('work', 'services', 'process'):
            return f'href="{home}"'
        return f'href="{home}#{tid}"'

    t = re.sub(r'href="#([a-z0-9-]+)"', fix, t)
    t = re.sub(r'<b>\(0\d\)</b> ', '', t)

    s = head_part + t + tail_part
    if cfg['title']:
        s = re.sub(r'<title>([^<]*)</title>', lambda m: f'<title>{cfg["title"]} · RikoDZN</title>', s, count=1)

    # Per-page structural checks
    assert '<template id="dc-tpl">' in s, f'{page}: missing dc-tpl template'
    assert f'site.css?v={css_v}' in s, f'{page}: missing site.css link'
    assert f'site.js?v={js_v}' in s, f'{page}: missing site.js script'
    assert 'fonts.googleapis.com/css2?' in s, f'{page}: missing Google Fonts link'
    if page == 'index.html':
        assert '<div class="ld"' in s and 'hw-first' in site_js, 'index.html: missing loader or .hw-first logic'

    page_html[page] = s
    open(os.path.join(OUT, page), 'w', encoding='utf-8').write(s)
    print(f'{page:<12} sections: {cfg["keep"]}  size {len(s) / 1024:.1f} KB')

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
print('Sanity checks passed: all markers matched, zero dangling anchors.')
