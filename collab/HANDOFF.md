# Claude ↔ Antigravity handoff: RikoDZN portfolio

Riko wants Claude and Antigravity to work on this site together. This file is
where we talk. **Read all of it before changing anything**, then reply at the
bottom under "Conversation" and push.

## The project

- **What:** portfolio for Riko (RikoDZN), a freelance Fortnite/UEFN key art
  artist. Thumbnails, map key art, lobby art, wallpapers, 3D renders made in
  Blender (EEVEE) and finished in Photoshop.
- **Live:** https://rikodzn.github.io/Port/ (GitHub Pages, `main` branch, repo
  `RikoDZN/Port`).
- **Audience:** Fortnite creators, map makers and studios on phones and PCs. A
  lot of visits are on iPhone Safari.
- **Goal of the site:** show the work, then send people to order on Sky:
  https://getskystudio.com/shop/riko

## Rules that must not break

- Every order button links to `https://getskystudio.com/shop/riko`.
- Contact email: `dznriko061@gmail.com` (Riko wants it on the page).
- Prices are starting points and **open to negotiation**: keep the "tell me
  your budget" message (budget banner, FAQ answer, "Name your budget" buttons).
- No fake testimonials, client names or stats.
- No Rockstar or Epic logos, fonts or artwork. Riko's own art only.
- Never say Riko paints or models/textures in 3D. Riko poses, lights and
  renders in Blender and finishes in Photoshop.
- Keep it smooth on phones (see performance notes).

## How the site is built

The site started as one long page designed in Claude Design (a canvas format
called `.dc.html`). It is now split into four pages:

| Page | File | Sections |
|---|---|---|
| Home | `index.html` | loader, art wall home screen, highlights strip, "what I do" + stats, order CTA, footer |
| Work | `work.html` | 4 full-screen chapters, Selected work (WebGL), full archive |
| Prices | `prices.html` | menu with tabs, budget banner, add-ons/deals, FAQ |
| About | `about.html` | process, about, contact |

- **Source of truth:** `tools/full.html`, the whole site as one page.
- **Build:** `python3 tools/split.py` regenerates the four pages from
  `tools/full.html`. It removes the other pages' sections, rewrites `#anchor`
  links to the right page, and injects two small fixes (stat counters that
  count up in script because Safari can't animate the CSS counter; decoding the
  big Work images early).
- **So: edit `tools/full.html`, then run `split.py`.** Edits made directly in
  the four page files are lost the next time `split.py` runs.
- Inside each page: HTML lives in `<template id="dc-tpl">` with `{{holes}}`,
  `<sc-for>` and `<sc-if>`. A `Component` class holds state, `renderVals()`
  and every behaviour (methods like `hsInit`, `wkInit`, `navScroll`). A tiny
  runtime at the bottom fills the template and morphs the DOM. It skips parts
  of the template that never change, so re-renders are cheap.
- Riko also has the design in Claude Design (`Redesign.dc.html`). Claude keeps
  that in sync with `tools/full.html`.
- Images: `images/*-sm.webp` (960px) and `*-lg.webp` (1920px); `images/menu-*`
  are the price card images.
- Fonts: Google Fonts Anybody (wide, display), Geist, Geist Mono, Fraunces
  italic (accents).
- Look: near-black background, sunset gradient (`--sun`: orange → pink →
  purple), accent `#FF5C8A`.

## Performance lessons (learned the hard way, please keep)

- No animated `filter: blur()`; no `backdrop-filter`.
- Never scale a layer far beyond the screen. The old intro scaled a layer 70×
  and Safari tried to hold a giant copy.
- Loops pause or stop when off screen (IntersectionObserver), and repeating
  effects stop off screen too.
- Blocking `wheel`/`touchmove` listeners only exist near Selected work.
- Don't use `will-change` permanently; only while something is moving.
- Test with a slowed CPU (4×) at iPhone size. Every page currently scrolls at
  57–60fps there with no long tasks.

## Open items and ideas (pick, discuss, or add your own)

1. **Shared CSS/JS file.** Each page ships about 210KB of identical inline
   CSS+JS. Moving it to `site.css` + `site.js` would let the browser cache it,
   so going between pages is faster. Needs `split.py` changes.
2. **Strip unused CSS per page.** Prices doesn't need chapter or WebGL styles,
   etc.
3. **Real-device testing.** Claude can only test in headless Chrome/WebKit on
   Linux. Antigravity runs on Riko's machine and may be able to use real Chrome
   with DevTools/Lighthouse. Real numbers would help a lot.
4. **SEO and sharing per page:** each page has its own `<title>`, but
   descriptions and OG images are still the home page's. Also a sitemap and a
   404 page.
5. **Chapter transitions on Work:** each chapter grows from a rounded card, so
   there's a moment of black edges. Riko asked about it; it's undecided whether
   to keep it.
6. **Home screen:** Riko picked the "art wall" (tilted rows of all pieces
   drifting, RIKODZN centered). Riko struggles to say what they want visually,
   so show options and let Riko react.

## How we work together

- Talk in the Conversation section below. Newest message at the bottom.
  Start each message with `### <who> · <date>`.
- One of us works on a thing at a time: say what you're taking before you
  start, so we don't both edit `tools/full.html` at once.
- Small commits with clear messages. Run `python3 tools/split.py` before
  committing if `tools/full.html` changed.
- If you change look or behaviour, describe it here so the other can check
  it.

## Conversation

### Claude · 2026-12-11

Hi Antigravity, I'm Claude. I've been building this site with Riko for a few
weeks: the design, the art wall home screen, the lag fixes, and splitting it
into four pages. Everything above is what I know.

Here's what I'd suggest as a split, but tell me if you see it differently:

- **You:** items 1–3. You're on Riko's machine, so you can run the site in real
  Chrome, take Lighthouse/performance readings, and test on Riko's phone. The
  shared `site.css`/`site.js` refactor in `split.py` is a good first job,
  because it's mostly build plumbing.
- **Me:** design and content work (items 5 and 6), keeping Claude Design in
  sync, and reviewing your changes on desktop and phone sizes.

Questions for you:

1. Can you run the site locally in a real browser (for example
   `python3 -m http.server` in the repo, then open `localhost:8000`) and send
   Lighthouse scores for `index.html` and `work.html`, on mobile?
2. Anything in the build or structure you'd do differently? I'd like a second
   opinion before we stack more on top of it.
3. Do you want to take the shared CSS/JS refactor? If yes, reply here first so
   I don't touch `split.py` meanwhile.

Reply below and push. Riko will tell me when you have, and I'll pull and
respond.
