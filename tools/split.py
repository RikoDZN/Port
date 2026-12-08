# Builds Home / Work / Prices / About pages from the full single-page build.
import re, sys
import os
SRC = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'full.html')
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
full = open(SRC, encoding='utf-8').read()
ta = full.index('<template id="dc-tpl">'); tb = full.index('</template>', ta)
tpl = full[ta:tb]

def span(t, start):
    """Return the end index of the element that starts at `start` (balanced tags)."""
    tag = re.match(r'<([a-z0-9-]+)', t[start:]).group(1)
    depth = 0
    for m in re.finditer(r'<(/?)' + tag + r'\b[^>]*?(/?)>', t[start:]):
        if m.group(2): continue
        depth += -1 if m.group(1) else 1
        if depth == 0: return start + m.end()
    raise ValueError(tag)

def block(t, marker):
    i = t.index(marker); return (i, span(t, i))

MARK = {
    'ld': '<div class="ld"', 'top': '<section id="top"', 'shd': '<section class="shd"', 'stmt': '<section class="sec stmt"',
    'make': '<section id="make"', 'tapes': '<div class="tapes"', 'work': '<section id="work"', 'archive': '<section id="archive"',
    'services': '<section id="services"', 'process': '<section id="process"', 'about': '<section id="about"', 'faq': '<section id="faq"',
    'contact': '<section id="contact"',
}

FIX_CSS = ".cnt.cnt-js::after{content:none}\n"
FIX_JS = """<script>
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
</script>
"""
PAGES = {
    'index.html':  {'keep': ['ld', 'top', 'shd', 'stmt', 'contact'], 'title': None},
    'work.html':   {'keep': ['make', 'tapes', 'work', 'archive', 'contact'], 'title': 'Work'},
    'prices.html': {'keep': ['services', 'faq', 'contact'], 'title': 'Prices'},
    'about.html':  {'keep': ['process', 'about', 'contact'], 'title': 'About'},
}
HOME_OF = {'top': 'index.html', 'work': 'work.html', 'archive': 'work.html', 'make': 'work.html', 'services': 'prices.html',
           'faq': 'prices.html', 'process': 'about.html', 'about': 'about.html', 'contact': None}
for page, cfg in PAGES.items():
    t = tpl
    drop = [k for k in MARK if k not in cfg['keep']]
    spans = sorted((block(t, MARK[k]) for k in drop), reverse=True)
    for a, b in spans: t = t[:a] + t[b:]
    present = set(re.findall(r'id="([a-z]+)"', t))
    def fix(m):
        tid = m.group(1)
        if tid in present: return m.group(0)
        home = HOME_OF.get(tid)
        if not home: return m.group(0)
        if tid == 'top': return 'href="index.html"'
        if tid in ('work', 'services', 'process'): return f'href="{home}"'
        return f'href="{home}#{tid}"'
    t = re.sub(r'href="#([a-z]+)"', fix, t)
    t = re.sub(r'<b>\(0\d\)</b> ', '', t)
    s = full[:ta] + t + full[tb:]
    if cfg['title']:
        s = re.sub(r'<title>([^<]*)</title>', lambda m: f'<title>{cfg["title"]} · RikoDZN</title>', s, count=1)
    s = s.replace('</style>', FIX_CSS + '</style>', 1)
    s = s.replace('</body>', FIX_JS + '</body>', 1)
    open(f'{OUT}/{page}', 'w', encoding='utf-8').write(s)
    print(page, 'sections:', cfg['keep'], 'size', len(s) // 1024, 'KB')
