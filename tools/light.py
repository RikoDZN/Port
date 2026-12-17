# Builds light.css (the light theme) from the dark site.css. Called by split.py; do not run by hand.
#
# How it works
# - Every colour-carrying declaration in site.css is emitted again, in the same order and inside the same @media /
#   @supports blocks, with its neutral colours mirrored (dark surfaces become light, light ink becomes dark) and the
#   brand colours left alone. Order and specificity are preserved, so the light theme cascades exactly like the dark one.
# - Each selector is wrapped so it only applies under html[data-theme="light"] and never inside a DARK zone.
# - DARK zones are the stages for the art (hero wall, strip, chapters, viewer, closing eclipse...). They keep the dark
#   theme in both modes. To make another block stay dark, add its class to DARK below and rebuild.
import re
import colorsys

# Riko wants light mode light EVERYWHERE (Dec 17), so no section stays dark.
DARK_SECTIONS = []
# The only things that keep their dark styling are small labels laid directly on a picture (white text on a dark fade
# is what stays readable on any art) and the sunset banner, which is a colour block with its own dark text.
DARK_ISLANDS = ['.g', '.card-img', '.bud', '.ab-art']
DARK = DARK_SECTIONS + DARK_ISLANDS

MODE = 'light'  # set by build() / build_gold()
KEEP_VARS = {'--a', '--sun', '--sun-t', '--on-sun', '--sh', '--sh-sun'}
PAGE_BG = '#F4F2F9'

# Colour properties, plus every longhand their shorthands reset (background-clip, border-width...). Re-emitting the
# whole family in order is what keeps the light cascade identical to the dark one.
PROP_RE = re.compile(
    r'^(color|background(-[a-z-]+)?|-webkit-background-clip|'
    r'border(?!-radius|-collapse|-spacing|-(top|bottom|start|end)-(left|right|start|end)-radius)(-[a-z-]+)?|'
    r'outline(?!-offset)(-[a-z-]+)?|box-shadow|text-shadow|fill|stroke|caret-color|text-decoration(-[a-z-]+)?|'
    r'column-rule(-[a-z-]+)?|-webkit-text-fill-color|-webkit-text-stroke(-[a-z-]+)?|filter|scrollbar-color|accent-color)$')
TEXT_PROPS = {'color', 'fill', 'stroke', 'caret-color', '-webkit-text-fill-color', '-webkit-text-stroke',
              '-webkit-text-stroke-color', 'text-decoration', 'text-decoration-color'}
SHADOW_PROPS = {'box-shadow', 'text-shadow', 'filter'}

COLOR_RE = re.compile(r'#[0-9a-fA-F]{3,8}\b|rgba?\([^()]*\)|\b(?:white|black)\b')
SH_RE = re.compile(r'rgb\(var\(--sh\)\s*/\s*([0-9.]+)\)')
URL_RE = re.compile(r'url\((?:"[^"]*"|\'[^\']*\'|[^)]*)\)')


def _parse(tok):
    t = tok.strip().lower()
    if t == 'white':
        return 1.0, 1.0, 1.0, 1.0
    if t == 'black':
        return 0.0, 0.0, 0.0, 1.0
    if t.startswith('#'):
        h = t[1:]
        if len(h) in (3, 4):
            h = ''.join(c * 2 for c in h)
        if len(h) not in (6, 8):
            return None
        v = [int(h[i:i + 2], 16) / 255 for i in range(0, len(h), 2)]
        return v[0], v[1], v[2], (v[3] if len(v) == 4 else 1.0)
    inner = t[t.index('(') + 1:-1]
    if 'var(' in inner or 'calc(' in inner:
        return None
    parts = [p for p in re.split(r'[\s,/]+', inner.strip()) if p]
    if len(parts) < 3:
        return None
    try:
        rgb = [float(p[:-1]) / 100 if p.endswith('%') else float(p) / 255 for p in parts[:3]]
        a = 1.0
        if len(parts) > 3:
            a = float(parts[3][:-1]) / 100 if parts[3].endswith('%') else float(parts[3])
    except ValueError:
        return None
    return min(1, rgb[0]), min(1, rgb[1]), min(1, rgb[2]), a


def _fmt(r, g, b, a):
    R, G, B = (max(0, min(255, round(x * 255))) for x in (r, g, b))
    if a >= 0.999:
        return '#%02X%02X%02X' % (R, G, B)
    return 'rgba(%d,%d,%d,%s)' % (R, G, B, ('%.3f' % a).rstrip('0').rstrip('.'))


def _gold(tok):
    """Black & gold: neutrals lose the purple and go warm, every brand colour moves onto a gold-to-bronze ramp."""
    c = _parse(tok)
    if c is None:
        return tok
    r, g, b, a = c
    if a == 0:
        return tok
    h, l, s = colorsys.rgb_to_hls(r, g, b)
    deg = h * 360
    if s < 0.30 or l < 0.13 or l > 0.93:
        if l < 0.13:
            return _fmt(*colorsys.hls_to_rgb(0.11, l * 0.82, min(s, 0.5) * 0.35), a)
        return _fmt(*colorsys.hls_to_rgb(0.11, l, min(s, 0.35) * 0.55), a)
    if 75 <= deg <= 200:  # greens and cyans are status colours, leave them
        return tok
    if 20 <= deg < 75:
        nh, nl, ns = 44 / 360, l * 0.94, min(s, 0.84)
    elif 200 < deg < 300:
        nh, nl, ns = 32 / 360, l * 0.62, min(s, 0.80)
    else:
        nh, nl, ns = 41 / 360, min(0.9, l * 1.04), min(s, 0.74)
    return _fmt(*colorsys.hls_to_rgb(nh, nl, ns), a)


def _map(tok, kind):
    if MODE == 'gold':
        return _gold(tok)
    c = _parse(tok)
    if c is None:
        return tok
    r, g, b, a = c
    if a == 0:
        return tok
    h, l, s = colorsys.rgb_to_hls(r, g, b)
    neutral = s < 0.30 or l < 0.13 or l > 0.93
    if neutral:
        if s < 0.06:
            h = 0.72  # give pure greys the site's purple hue
        if l < 0.30:
            if kind == 'shadow':  # dark shadows stay dark, only much softer
                return _fmt(0.20, 0.15, 0.36, min(1, a * 0.22))
            nl, ns = 0.972 - 0.62 * l, min(s, 0.30) * 0.9
        elif l > 0.70:
            if kind == 'shadow':
                return tok
            nl, ns = 0.985 - 0.90 * l, min(max(s, 0.25), 0.40)
            a = min(1, a * 1.15) if a < 1 else a
        else:
            nl, ns = 1 - l, s
        return _fmt(*colorsys.hls_to_rgb(h, nl, ns), a)
    if kind == 'text' and l > 0.48:  # brand colours used as text need more weight on a light page
        return _fmt(*colorsys.hls_to_rgb(h, 0.44, s), a)
    return tok


def _value(val, kind):
    urls = []

    def stash(m):
        urls.append(m.group(0))
        return '\x00%d\x00' % (len(urls) - 1)

    v = URL_RE.sub(stash, val)
    if MODE == 'light':
        v = SH_RE.sub(lambda m: 'rgb(var(--sh) / %s)' % ('%.3f' % max(0.03, float(m.group(1)) * 0.24)).rstrip('0'), v)
    v = COLOR_RE.sub(lambda m: _map(m.group(0), kind), v)
    return re.sub('\x00(\\d+)\x00', lambda m: urls[int(m.group(1))], v)


def _split(text, sep):
    out, depth, cur, q = [], 0, [], None
    for ch in text:
        if q:
            cur.append(ch)
            if ch == q:
                q = None
            continue
        if ch in '"\'':
            q = ch
        elif ch in '([':
            depth += 1
        elif ch in ')]':
            depth -= 1
        if ch == sep and depth == 0:
            out.append(''.join(cur))
            cur = []
        else:
            cur.append(ch)
    out.append(''.join(cur))
    return out


_NOT = ':where(:not(:is(%s),:is(%s) *))' % (','.join(DARK), ','.join(DARK))
_PRE = ':where(html[data-theme="light"]) '
_PSEUDO = re.compile(r'::|:(?=(before|after|first-letter|first-line)\b)')


def _selector(sel):
    out = []
    for s in _split(sel, ','):
        s = s.strip()
        if not s:
            continue
        m = _PSEUDO.search(s)
        main, pe = (s[:m.start()], s[m.start():]) if m else (s, '')
        main = main.rstrip()
        if main.startswith(':root') or main.startswith('html'):
            rest = main[5:] if main.startswith(':root') else main[4:]
            out.append(':root:where([data-theme="%s"])' % MODE + rest + pe)
        elif MODE == 'gold':
            out.append(':where(html[data-theme="gold"]) ' + (main or '*') + pe)
        else:
            out.append(_PRE + (main or '*') + _NOT + pe)
    return ','.join(out)


def _decls(body):
    out = []
    for d in _split(body, ';'):
        if ':' not in d:
            continue
        prop, val = d.split(':', 1)
        prop, val = prop.strip(), val.strip()
        low = prop.lower()
        if low.startswith('--'):
            if (MODE == 'light' and low in KEEP_VARS) or not (COLOR_RE.search(val) or SH_RE.search(val)):
                continue
            nv = _value(val, 'bg')
            if nv != val:
                out.append((prop, val, nv))
            continue
        if not PROP_RE.match(low):
            continue
        kind = 'text' if low in TEXT_PROPS else 'shadow' if low in SHADOW_PROPS else 'bg'
        out.append((prop, val, _value(val, kind)))
    return out


def _blocks(css):
    """Yield (prelude, body) for each top-level block in css."""
    i, n = 0, len(css)
    while i < n:
        j = css.find('{', i)
        if j < 0:
            return
        depth, k = 1, j + 1
        while k < n and depth:
            if css[k] == '{':
                depth += 1
            elif css[k] == '}':
                depth -= 1
            k += 1
        prelude = css[i:j].strip()
        if ';' in prelude:  # skip statements such as @import ...;
            prelude = prelude.rsplit(';', 1)[1].strip()
        yield prelude, css[j + 1:k - 1]
        i = k


def _walk(css, tokens):
    out = []
    for prelude, body in _blocks(css):
        if prelude.startswith('@'):
            name = prelude.split(None, 1)[0].lower()
            if name in ('@media', '@supports'):
                inner = _walk(body, tokens)
                if inner:
                    out.append('%s{%s}' % (prelude, inner))
            elif MODE == 'gold' and 'keyframes' in name:
                nb = _value(body, 'bg')  # keyframes cannot be scoped: gold.css is only enabled while gold is on
                if nb != body:
                    out.append('%s{%s}' % (prelude, nb))
            continue
        ds = _decls(body)
        if not ds:
            continue
        if re.search(r'(^|,)\s*(:root|\.v2)\s*(,|$)', prelude):
            tokens.extend((p, v) for p, v, nv in ds if p.startswith('--'))
        out.append('%s{%s}' % (_selector(prelude), ';'.join('%s:%s' % (p, nv) for p, v, nv in ds)))
    return '\n'.join(out)


def build(css):
    global MODE
    MODE = 'light'
    css = re.sub(r'/\*[\s\S]*?\*/', '', css)
    tokens = []
    rules = _walk(css, tokens)
    zone = ','.join(DARK)
    restore = ';'.join('%s:%s' % (p, v) for p, v in tokens)
    head = '\n'.join([
        '/* Light theme. GENERATED by tools/light.py from site.css. Do not edit by hand. */',
        ':root[data-theme="light"]{color-scheme:light}',
        'html[data-theme="light"] body{background:%s}' % PAGE_BG,
    ])
    tail = '\n'.join([
        '/* Dark zones: give them back the dark tokens and a dark floor. */',
        '%s:is(%s){%s;color:var(--ink)}' % (_PRE, zone, restore),
        ('%s:is(%s){background-color:#07060A}' % (_PRE, ','.join(DARK_SECTIONS))) if DARK_SECTIONS else '',
        'html[data-theme="light"] :is(.svc,.proc) > .glow-cv{display:none}',
    ])
    return head + '\n' + rules + '\n' + tail + '\n'


def build_gold(css):
    """gold.css: the black & gold look. Applies everywhere (no dark zones). Loaded and enabled only while it is chosen."""
    global MODE
    MODE = 'gold'
    css = re.sub(r'/\*[\s\S]*?\*/', '', css)
    rules = _walk(css, [])
    out = '\n'.join([
        '/* Black & gold look. GENERATED by tools/light.py from site.css. Do not edit by hand. */',
        rules,
        'html[data-theme="gold"] body{background:%s}' % _gold('#07060A'),
        'html[data-theme="gold"] .v2{--a:%s !important;--sh:8 6 2;--sh-sun:84 56 6}' % _gold('#FF5C8A'),
    ]) + '\n'
    MODE = 'light'
    return out
