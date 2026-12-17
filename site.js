window.__DC_PROPS = {"accent": "#FF5C8A", "accentFont": "Chunky serif"};
// Small runtime that renders the portfolio's template and drives its logic class.
(function () {
  var props = window.__DC_PROPS || {};
  var queued = false;
  class DCLogic {
    constructor() { this.state = {}; this.props = props; }
    setState(o) {
      this.state = Object.assign({}, this.state, typeof o === 'function' ? o(this.state) : o);
      if (!queued) { queued = true; queueMicrotask(function () { queued = false; render(); }); }
    }
    forceUpdate() { render(); }
  }

class Component extends DCLogic {
  pieces() {
    return [
      { id: '#001', name: 'Eclipse', cat: 'Wallpaper', c: 'render', sm: 'images/w14-eclipse-sm.webp', lg: 'images/w14-eclipse-lg.webp', alt: 'Wallpaper: two white-haired characters holding hands on a rocky summit in front of a solar eclipse, surrounded by spears and embers' },
      { id: '#002', name: 'You Found Pirate Shop Access', cat: 'Thumbnail', c: 'thumb', sm: 'images/w01-pirate-day-sm.webp', lg: 'images/w01-pirate-day-lg.webp', alt: 'YouTube thumbnail: an anime-style character with teal hair and bear ears beside a glowing golden token, with the text You found pirate shop access' },
      { id: '#003', name: 'Loadouts', cat: 'Thumbnail', c: 'thumb', sm: 'images/w05-loadouts-sm.webp', lg: 'images/w05-loadouts-lg.webp', alt: 'YouTube thumbnail: a purple-haired anime-style character holding a golden minigun beside three new item cards, with the text Loadouts' },
      { id: '#004', name: 'Best 30 Year Old', cat: 'Thumbnail', c: 'thumb', sm: 'images/w04-best30-sm.webp', lg: 'images/w04-best30-lg.webp', alt: 'YouTube thumbnail: three characters on first, second and third place podiums under falling confetti, with the text Best 30 year old' },
      { id: '#005', name: 'Heist City', cat: 'Map key art', c: 'key', sm: 'images/w10-heist-city-sm.webp', lg: 'images/w10-heist-city-lg.webp', alt: 'Map key art: a masked character in a purple jacket sitting on a green car at sunset among palm trees, with the title Heist City' },
      { id: '#006', name: 'Treasure Traders Secret', cat: 'Thumbnail', c: 'thumb', sm: 'images/w02-treasure-secret-sm.webp', lg: 'images/w02-treasure-secret-lg.webp', alt: 'YouTube thumbnail: a creator saluting beside a pirate ship shop on the water, with a map inset of Windmill Village and a Secret banner' },
      { id: '#007', name: 'Hide & Seek', cat: 'Thumbnail', c: 'thumb', sm: 'images/w08-hide-seek-sm.webp', lg: 'images/w08-hide-seek-lg.webp', alt: 'YouTube thumbnail: a red ghost-like character hiding behind a rock while a banana character walks away, labelled Me' },
      { id: '#008', name: 'Winter Zipline', cat: 'Key art', c: 'key', sm: 'images/w11-winter-zipline-sm.webp', lg: 'images/w11-winter-zipline-lg.webp', alt: 'Key art: a character in a Christmas tree costume ziplining over a snowy village with a ferris wheel and an ice rink' },
      { id: '#009', name: 'New Items', cat: 'Thumbnail', c: 'thumb', sm: 'images/w12-new-items-sm.webp', lg: 'images/w12-new-items-lg.webp', alt: 'YouTube thumbnail: a new submachine gun with a New tag between a pink crystal item and a blue shield' },
      { id: '#010', name: 'Clutch IQ', cat: 'Thumbnail', c: 'thumb', sm: 'images/w16-clutch-iq-sm.webp', lg: 'images/w16-clutch-iq-lg.webp', alt: 'YouTube thumbnail: a character tapping her temple under a glowing brain, with the text Clutch IQ' },
      { id: '#011', name: 'Crowd Render', cat: '3D render', c: 'render', sm: 'images/w03-crowd-sm.webp', lg: 'images/w03-crowd-lg.webp', alt: '3D render: a character in a red shirt stands on top of a wooden tower, surrounded by a huge crowd of characters in purple tracksuits' },
      { id: '#012', name: 'Ruined', cat: 'Thumbnail', c: 'thumb', sm: 'images/w15-ruined-sm.webp', lg: 'images/w15-ruined-lg.webp', alt: 'YouTube thumbnail: a character with goggles grimacing beside a crystal rank badge, with the text minus 100 percent Ruined' },
      { id: '#013', name: 'TQ4 Party Royale', cat: 'Key art', c: 'key', sm: 'images/w09-party-royale-sm.webp', lg: 'images/w09-party-royale-lg.webp', alt: 'Key art: two characters with a pizza and a drink in a city park full of players and pets, with the title TQ4 Party Royale' },
      { id: '#014', name: 'Showtime', cat: 'Thumbnail', c: 'thumb', sm: 'images/w17-showtime-sm.webp', lg: 'images/w17-showtime-lg.webp', alt: 'YouTube thumbnail: animatronic characters on a stage watched by a hooded figure holding a knife, labelled Me' },
      { id: '#015', name: 'Entity Hunters', cat: 'Map key art', c: 'key', sm: 'images/w18-entity-hunters-sm.webp', lg: 'images/w18-entity-hunters-lg.webp', alt: 'Map key art: survivors with a flashlight in a red-lit alley surrounded by shadowy creatures, with the title Entity Hunters Early Access' },
      { id: '#016', name: 'Sea Queen', cat: 'Wallpaper', c: 'render', sm: 'images/w13-sea-queen-sm.webp', lg: 'images/w13-sea-queen-lg.webp', alt: 'Wallpaper: a sea queen with glowing yellow eyes holding a trident, rising from the ocean under a full moon' },
      { id: '#017', name: 'Pirate Shop Access · Gold', cat: 'Thumbnail', c: 'thumb', sm: 'images/w06-pirate-gold-sm.webp', lg: 'images/w06-pirate-gold-lg.webp', alt: 'YouTube thumbnail: a silhouetted character standing in dark water in front of a glowing golden compass, with the text You found pirate shop access' },
      { id: '#018', name: 'Duck Squad', cat: 'Key art', c: 'key', sm: 'images/w07-duck-sm.webp', lg: 'images/w07-duck-lg.webp', alt: 'Key art: a duck-headed character in sunglasses running across a meadow with a crowd of small floating companions' },
      { id: '#019', name: '2 Hours of Fortnite to Sleep To', cat: 'Thumbnail', c: 'thumb', sm: 'images/w19-sleep-beach-sm.webp', lg: 'images/w19-sleep-beach-lg.webp', alt: 'YouTube thumbnail: a character asleep on a beach towel at sunset with a small purple dinosaur pet, beside a glowing gold treasure chest' },
      { id: '#020', name: 'Frozen Jonesy', cat: '3D render', c: 'render', sm: 'images/w20-frozen-jonesy-sm.webp', lg: 'images/w20-frozen-jonesy-lg.webp', alt: '3D render: a close-up of a blond character lying on cracked ice, his face bruised and dusted with frost' },
      { id: '#021', name: 'Hide & Seek · Night', cat: 'Thumbnail', c: 'thumb', sm: 'images/w21-hide-seek-night-sm.webp', lg: 'images/w21-hide-seek-night-lg.webp', alt: 'YouTube thumbnail: a character hiding in tall grass at night while four seekers search with a flashlight under the northern lights' },
      { id: '#022', name: 'Hide & Seek · Bedroom', cat: 'Thumbnail', c: 'thumb', sm: 'images/w22-hide-seek-bedroom-sm.webp', lg: 'images/w22-hide-seek-bedroom-lg.webp', alt: 'YouTube thumbnail: a character hiding under a bed with a finger to his lips while a seeker walks past' },
      { id: '#023', name: 'Relic Cat', cat: 'Thumbnail', c: 'thumb', sm: 'images/w23-relic-cat-sm.webp', lg: 'images/w23-relic-cat-lg.webp', alt: 'YouTube thumbnail: a creator holding a finger to his lips beside a golden statue in a library, with an arrow labelled Me' },
      { id: '#024', name: 'Aria Droppin’ In', cat: 'Wallpaper', c: 'render', sm: 'images/w24-aria-drop-sm.webp', lg: 'images/w24-aria-drop-lg.webp', alt: 'Wallpaper: a red-haired character skydiving through streaks of blue, pink and orange light' },
      { id: '#025', name: 'We Are in the Endgame', cat: 'Wallpaper', c: 'render', sm: 'images/w25-endgame-sm.webp', lg: 'images/w25-endgame-lg.webp', alt: 'Wallpaper: a blue-haired character standing in shallow water, looking up at a glowing golden compass emblem' },
      { id: '#026', name: 'Bfast Lobby', cat: 'Lobby background', c: 'lobby', sm: 'images/w26-bfast-lobby-sm.webp', lg: 'images/w26-bfast-lobby-lg.webp', alt: 'Lobby background: two characters running up launch ramps on green hills at sunset, framed by trees' },
      { id: '#027', name: 'Pillars Lobby', cat: 'Lobby background', c: 'lobby', sm: 'images/w27-pillars-lobby-sm.webp', lg: 'images/w27-pillars-lobby-lg.webp', alt: 'Lobby background: four cartoon characters standing on colourful pillars above the clouds' },
      { id: '#028', name: 'Shad Lobby', cat: 'Lobby background', c: 'lobby', sm: 'images/w28-shad-lobby-sm.webp', lg: 'images/w28-shad-lobby-lg.webp', alt: 'Lobby background: a practice map at night with a character on a ramp, reset buttons and a weapon wall on a green grid floor' },
      { id: '#029', name: 'Uait Lobby', cat: 'Lobby background', c: 'lobby', sm: 'images/w29-uait-lobby-sm.webp', lg: 'images/w29-uait-lobby-lg.webp', alt: 'Lobby background: colourful star boxes floating over a grassy field under a bright blue sky' },
      { id: '#030', name: 'Frenzy 1v1 Lobby', cat: 'Lobby background', c: 'lobby', sm: 'images/w30-frenzy-lobby-sm.webp', lg: 'images/w30-frenzy-lobby-lg.webp', alt: 'Lobby background: a neon 1v1 map with stairs in front of glowing music, crosshair and game-speed panels' }
    ].map((p) => Object.assign({ xs: p.sm.replace('-sm.webp', '-xs.webp') }, p));
  }
  services() {
    const list = [
      { t: 'map', name: 'Key Art', price: '$125+', work: 'New scene', desc: "Your map's main image (1920 × 1080), what players see in Discover.", img: 'images/menu-key-art.webp' },
      { t: 'map', name: 'Portrait Key Art', price: '$125+', note: '+$75 with key art', work: 'New or your scene', desc: 'The tall version (1440 × 1920) Fortnite also asks for.', img: 'images/menu-portrait.webp' },
      { t: 'map', name: 'Lobby Background', price: '$75+', work: 'New scene', desc: 'The image players see while waiting in your lobby.', img: 'images/77e983-menu-lobby.webp' },
      { t: 'map', name: 'Update / Patch Art', price: '$80+', work: 'New scene', desc: 'An image announcing an update, new mode or season.', img: 'images/menu-update-art.webp' },
      { t: 'map', name: 'Discover Banner', price: '$110+', work: 'New scene', desc: 'A wide banner for Discover placements.', img: 'images/menu-banner.webp' },
      { t: 'map', name: 'Update Refresh', price: '$70', work: 'Your scene', desc: 'New key art for your latest update. Returning clients only.', img: 'images/menu-refresh.webp' },
      { t: 'thumbs', name: 'Thumbnail', price: '$40+', work: 'New scene', desc: 'One custom thumbnail.', img: 'images/menu-thumbnail.webp' },
      { t: 'thumbs', name: '3 Thumbnail Bundle', price: '$110+', work: 'New scenes', desc: 'Three thumbnails for less per piece.', img: 'images/menu-bundle3.webp' },
      { t: 'thumbs', name: '3 Thumbnails + A/B', price: '$165+', work: 'New scenes', desc: 'Three thumbnails, each with a second design to test clicks.', img: 'images/menu-ab3.webp' },
      { t: 'thumbs', name: 'Old Video Revival', price: '$99', work: 'New scenes', desc: 'New thumbnails for 3 older videos to bring new views.', img: 'images/menu-revival.webp' },
      { t: 'bundles', name: 'Key Art + Lobby', price: '$175', save: '$25', work: 'Bundle', desc: 'Matching key art and lobby, good for small maps.', img: 'images/379c20-menu-keyart-lobby.webp' },
      { t: 'bundles', name: 'Island Asset Pack', price: '$185', save: '$45', work: 'Bundle', desc: 'Landscape and portrait key art, each with and without your logo, ready to upload.', img: 'images/menu-asset-pack.webp' },
      { t: 'bundles', name: 'Discover Pack', price: '$215', save: '$20', work: 'Bundle', desc: 'Key art plus a Discover banner.', img: 'images/menu-discover-pack.webp' },
      { t: 'bundles', name: 'Launch Day Kit', price: '$239', save: '$106', work: 'Bundle', desc: 'Island Asset Pack, plus a lobby and a free 2-day rush.', img: 'images/8c51fe-menu-launch-kit.webp' },
      { t: 'bundles', name: 'Key Art A/B Test Pack', price: '$299', save: '$111', work: 'Bundle', desc: '2 key art designs to test, plus a free lobby and 2 free portrait versions.', img: 'images/9846cc-menu-ab-pack.webp' },
      { t: 'bundles', name: 'Full Island Kit', price: '$449', save: '$176', work: 'Bundle', desc: '8 matching pieces: 3 key arts, lobby, update art, 2 portraits and a wallpaper. Priority queue.', img: 'images/cef550-menu-full-kit.webp' },
      { t: 'walls', name: 'Custom Wallpaper', price: '$75+', work: 'New scene', desc: 'One high-res wallpaper of your idea.', img: 'images/menu-wall-custom.webp' },
      { t: 'walls', name: 'Character Wallpaper', price: '$85+', work: 'New scene', desc: 'A wallpaper starring your own Fortnite skin or character.', img: 'images/menu-wall-character.webp' },
      { t: 'walls', name: 'Desktop + Mobile', price: '$90+', work: 'New + your scene', desc: 'PC and phone versions, redesigned for 9:16, not cropped.', img: 'images/menu-wall-duo.webp' },
      { t: 'walls', name: 'Full Screen Set', price: '$110+', work: 'New + your scene', desc: 'Desktop, phone and lock screen versions.', img: 'images/menu-wall-set.webp' },
      { t: 'walls', name: 'Creator Community Pack', price: '$160+', work: 'New + your scene', desc: "A branded desktop and phone set in 3 colors for a creator's fans.", img: 'images/menu-wall-pack.webp' },
      { t: 'plans', name: 'Creator Pack', price: '$159', save: '$26', work: 'Plan', desc: '4 thumbnails + 1 A/B, paid once.', img: 'images/menu-creator-pack.webp' },
      { t: 'plans', name: 'Monthly Plan', price: '$149/mo', save: '$36/mo', work: 'Plan', desc: 'The Creator Pack every month, with priority turnaround.', img: 'images/menu-monthly.webp' },
      { t: 'plans', name: 'Update Pass', price: '$180', save: '$30', work: 'Plan', desc: '3 prepaid Update Refreshes for your next map updates.', img: 'images/menu-update-pass.webp' },
      { t: 'plans', name: 'Season Pack', price: '$999', note: 'or 4 × $250', save: '$421', work: 'Plan', desc: '16 map arts for a season: 4 key arts, 4 portraits, 4 lobbies and 4 update arts. Priority queue.', img: 'images/a7cbd6-menu-season.webp' }
    ];
    const seen = {};
    return list.map((x) => {
      seen[x.t] = (seen[x.t] || 0) + 1;
      return { t: x.t, ti: seen[x.t] - 1, name: x.name, subj: encodeURIComponent(x.name + ' — my budget'), price: x.price, work: x.work, desc: x.desc, img: x.img, alt: 'Example of ' + x.name + ', made with RikoDZN art', note: x.note || '', save: x.save || '', hasSave: !!x.save };
    });
  }
  renderVals() {
    const s = this.state || {};
    if (!this._p) this._p = this.pieces();
    const P = this._p;
    if (!this._fx) {
      const open = (i) => (e) => this.openArt(i, e ? e.currentTarget : null);
      this._fx = {
        cv: this.cvOrder().map((idx, k) => ({ src: P[idx].sm, open: open(idx), load: (e) => this.cvImg(k, e) })),
        wk: this.wkList().map((idx, k) => ({ k: k, idx: idx, name: P[idx].name, src: (typeof window !== 'undefined' && window.innerWidth <= 760 ? P[idx].sm : P[idx].lg), sm: P[idx].sm, label: 'Show ' + P[idx].name, load: (e) => this.wkImg(k, e, 'lg'), smLoad: (e) => this.wkImg(k, e, 'sm'), go: () => this.wkGo(k) })),
        arch: [23, 0, 1, 28, 21, 14, 7, 2, 19, 26, 18, 12, 10, 15, 22, 25, 3, 17, 20, 27, 4, 5, 6, 29, 8, 24, 9, 11, 13, 16].map((idx) => ({ id: P[idx].id, name: P[idx].name, cat: P[idx].cat, c: P[idx].c, src: P[idx].sm, alt: P[idx].alt, size: ({ 23: 'big', 14: 'big rt', 18: 'big', 25: 'big rt', 4: 'big', 24: 'big rt' })[idx] || '', label: 'View ' + P[idx].name + ' full size', open: open(idx) })),
        svc: this.services()
      };
    }
    const F = this._fx;
    const filt = s.filt || 'all';
    const filters = [['all', 'All'], ['key', 'Key art'], ['lobby', 'Lobbies'], ['thumb', 'Thumbnails'], ['render', 'Renders & wallpapers']].map((f) => ({
      label: f[1],
      n: String(f[0] === 'all' ? P.length : P.filter((p) => p.c === f[0]).length).padStart(2, '0'),
      cls: filt === f[0] ? 'on' : '',
      pressed: filt === f[0] ? 'true' : 'false',
      pick: () => this.setState({ filt: f[0] })
    }));
    const tab = s.tab || 'map';
    const tabs = [['map', 'Map art'], ['thumbs', 'Thumbnails'], ['bundles', 'Bundles'], ['walls', 'Wallpapers'], ['plans', 'Plans']].map((t) => ({
      label: t[1],
      n: String(F.svc.filter((x) => x.t === t[0]).length).padStart(2, '0'),
      cls: tab === t[0] ? 'on' : '',
      pressed: tab === t[0] ? 'true' : 'false',
      pick: () => this.setState({ tab: t[0] })
    }));
    const li = typeof s.lb === 'number' ? s.lb : 0;
    const L = P[li] || P[0];
    const accent = this.props.accent ?? '#FF5C8A';
    this._accent = accent;
    const nowP = P[typeof s.cvNow === 'number' ? s.cvNow : this.cvOrder()[0]] || P[0];
    const wi = typeof s.wk === 'number' ? s.wk : 0;
    const WP = P[F.wk[wi].idx] || P[0];
    const wkItems = F.wk.map((w) => ({ name: w.name, src: w.src, sm: w.sm, label: w.label, load: w.load, smLoad: w.smLoad, go: w.go, cls: w.k === wi ? 'on' : '', cur: w.k === wi ? 'true' : 'false', hid: w.k === wi ? 'false' : 'true' }));
    const af = this.props.accentFont ?? 'Chunky serif';
    if (!this._zx) {
      const op = (i) => (e) => this.openArt(i, e ? e.currentTarget : null);
      const tb = (t) => () => this.setState({ tab: t });
      this._zx = {
        hw: [0, 1, 2, 3, 4, 5, 6].map((r) => {
          const order = [15, 23, 14, 25, 2, 18, 9, 28, 7, 0, 24, 12, 26, 3, 21, 10, 29, 17, 19, 11, 27, 1, 22, 13, 6, 20, 8, 16, 4, 5];
          const ids = order.map((_, k) => order[(k * 7 + r) % order.length]).slice(0, 10);
          const items = ids.concat(ids).map((id, k) => ({ src: P[id].xs, open: op(id), label: 'View ' + P[id].name + ' full size', tab: (r === 3 && k < ids.length) ? '0' : '-1', cls: r === 3 && k === 0 ? 'hw-first' : '' }));
          return { cls: r % 2 ? 'rev' : '', sp: [78, 60, 88, 66, 82, 62, 74][r] + 's', items: items };
        }),
        shards: [
          [14, '#FF4D5A'], [2, '#7C5CFF'], [7, '#38BDF8'], [18, '#FFB347'], [15, '#22D3EE'],
          [9, '#FF3D68'], [10, '#A855F7'], [1, '#F59E0B'], [23, '#FF3D8B'], [0, '#FB923C'], [25, '#FACC15']
        ].map(([i, col]) => ({ name: P[i].name, cat: P[i].cat, src: P[i].sm, col: col, open: op(i) })),
        ch: {
          a: { open: op(14), s0: op(25), s1: op(12), go: tb('map') },
          b: { open: op(2), s0: op(9), s1: op(6), go: tb('thumbs') },
          c: { open: op(0), s0: op(15), s1: op(10), go: tb('walls') },
          d: { open: op(12), s0: op(7), s1: op(17), go: tb('bundles') }
        }
      };
    }
    return {
      v2Cls: (s.mo ? 'mo' : '') + (s.zo ? ' zo' : '') + (s.pv ? ' pv' : '') + (af === 'Classic serif' ? ' af-classic' : (af === 'Brush script' ? ' af-brush' : '')),
      shards: this._zx.shards,
      hw: this._zx.hw,
      shdDown: (e) => this.shdDown(e),
      shdMove: (e) => this.shdMove(e),
      shdUp: (e) => this.shdUp(e),
      shdClick: (e) => { if (this._shdMoved) { e.preventDefault(); e.stopPropagation(); this._shdMoved = false; } },
      shdPrev: () => this.shdStep(-1),
      shdNext: () => this.shdStep(1),
      ch: this._zx.ch,
      wkHintT: s.wkPin ? 'Hold to zoom' : 'Swipe · Hold to zoom',
      wkSkip: (e) => this.wkSkip(e),
      wkItems: wkItems,
      wkN: String(wi + 1).padStart(2, '0'),
      wkId: WP.id,
      wkCat: WP.cat,
      wkAlt: 'Now showing ' + WP.name + '. ' + WP.alt,
      wkDesc: (WP.alt.indexOf(': ') > -1 ? WP.alt.slice(WP.alt.indexOf(': ') + 2) : WP.alt).replace(/^./, (m) => m.toUpperCase()) + '.',
      svcCls: s.svcArm ? (s.svcIn ? 'arm in' : 'arm') : '',
      wkCls: (s.wkGl === true ? 'gl' : '') + (s.wkPin ? ' pin' : ''),
      wkHint: (s.wkPin ? 'Scroll' : 'Drag') + ' to browse · Hold to zoom · Click for full size',
      wkDown: (e) => this.wkDown(e),
      wkMove: (e) => this.wkMove(e),
      wkUp: (e) => this.wkUp(e),
      wkLeave: (e) => this.wkLeave(e),
      wkKey: (e) => this.wkKey(e),
      wkCtx: (e) => this.wkCtx(e),
      wkView: (e) => this.wkView(e),
      wkPrev: () => this.wkGo(this.wkCur() - 1),
      wkNext: () => this.wkGo(this.wkCur() + 1),
      cvNowId: nowP.id,
      cvNowName: nowP.name,
      cvNowCat: nowP.cat,
      lbSwDown: (e) => this.lbSwDown(e),
      lbSwUp: (e) => this.lbSwUp(e),
      accent: accent,
      spot: (e) => this.spot(e),
      unspot: () => this.tiltOff(),
      mag: (e) => this.mag(e),
      unmag: (e) => this.unmag(e),
      cvItems: F.cv,
      cvCls: s.cvGl === true ? 'gl' : (s.cvGl === false ? 'nogl' : ''),
      cvDown: (e) => this.cvDown(e),
      cvMove: (e) => this.cvMove(e),
      cvUp: (e) => this.cvUp(e),
      cvLeave: (e) => this.cvLeave(e),
      archive: F.arch,
      svc: F.svc,
      filters: filters,
      filt: filt,
      tabs: tabs,
      tab: tab,
      showBF: Date.now() < new Date(2026, 11, 1).getTime(),
      navCls: (s.mini ? 'mini' : '') + (s.islOpen ? ' open' : ''),
      secLabel: s.sec || 'Intro',
      pcount: String(P.length),
      islAria: s.islOpen ? 'true' : 'false',
      toggleIsl: () => this.setState({ islOpen: !(this.state && this.state.islOpen) }),
      closeIsl: () => { if (this.state && this.state.islOpen) this.setState({ islOpen: false }); },
      lb: {
        src: L.lg, alt: L.alt, id: L.id, name: L.name, cat: L.cat,
        price: /thumb/i.test(L.cat) ? 'From $40 · Negotiable' : (/wall|render|lobby/i.test(L.cat) ? 'From $75 · Negotiable' : 'From $125 · Negotiable'),
        subj: encodeURIComponent('Budget inquiry like: ' + L.name),
        pos: String(li + 1).padStart(2, '0'), total: String(P.length), k: s.lbK ? 'ka' : 'kb'
      },
      lbPrev: () => this.lbGo(-1),
      lbNext: () => this.lbGo(1),
      lbClose: (e) => this.lbClose(e),
      lbBackdrop: (e) => this.lbBackdrop(e),
      lbKey: (e) => this.lbKey(e),
      lbZoom: (e) => this.lbZoomToggle(e),
      lbPan: (e) => this.lbPan(e),
      lbPanReset: (e) => this.lbPanReset(e)
    };
  }
  cvOrder() {
    return [4, 14, 7, 2, 12, 3, 17, 0, 9, 10, 1, 15, 11, 5, 13, 16, 6, 8];
  }
  cvImg(i, e) {
    const im = e ? e.currentTarget : null;
    if (!im) return;
    if (!this._cvTried) this.cvInit(im);
    else this.cvTex(i, im);
  }
  cvInit(node) {
    if (this._cvTried || this._dead) return this._cv;
    const doc = (node && node.ownerDocument) || document;
    const stage = doc.querySelector('.cv-stage');
    const cv = stage ? stage.querySelector('canvas.cv-gl') : null;
    if (!cv || !cv.clientWidth) { this.cvRetry(); return null; }
    this._cvTried = true;
    let c = null;
    try { c = this.cvMake(doc, stage, cv); } catch (err) { c = null; }
    this._cv = c;
    if (c) {
      this.setState({ cvGl: true });
      this.cvKick();
    } else {
      this.setState({ cvGl: false });
    }
    return c;
  }
  cvRetry() {
    if (this._cvRt || this._cvTried || this._dead) return;
    this._cvTries = (this._cvTries || 0) + 1;
    if (this._cvTries > 24) { this._cvTried = true; this.setState({ cvGl: false }); return; }
    this._cvRt = setTimeout(() => { this._cvRt = 0; this.cvInit(null); }, 250);
  }
  cvMake(doc, stage, cv) {
    const win = doc.defaultView || window;
    const opts = { alpha: true, antialias: true, premultipliedAlpha: true, depth: false, stencil: false };
    let gl = cv.getContext('webgl2', opts);
    if (!gl) gl = cv.getContext('webgl', opts) || cv.getContext('experimental-webgl', opts);
    if (!gl) return null;
    const N = 18, COLS = 4, SEG = 40, TW = 512, TH = 288, AT = 2048;
    if ((gl.getParameter(gl.MAX_TEXTURE_SIZE) || 0) < AT) return null;
    const VS = [
      'attribute vec2 a_uv;',
      'attribute float a_i;',
      'uniform vec2 u_view;',
      'uniform vec2 u_cen;',
      'uniform float u_off;',
      'uniform vec2 u_tile;',
      'uniform float u_gap;',
      'uniform float u_L;',
      'uniform float u_x0;',
      'uniform float u_k;',
      'uniform float u_gam;',
      'uniform float u_refl;',
      'uniform float u_cols;',
      'uniform vec2 u_slot;',
      'uniform float u_hv[18];',
      'uniform float u_ld[18];',
      'varying vec3 v_uvq;',
      'varying vec2 v_so;',
      'varying float v_s;',
      'varying float v_hv;',
      'varying float v_ld;',
      'varying float v_sh;',
      'void main(){',
      '  int ii = int(a_i + 0.5);',
      '  float hv = u_hv[ii];',
      '  float sc = 1.0 + hv * 0.045;',
      '  float ctr = a_i * (u_tile.x + u_gap) + u_tile.x * 0.5;',
      '  float c = mod(ctr - u_off + u_L * 0.5, u_L) - u_L * 0.5;',
      '  float u = c + (a_uv.x - 0.5) * u_tile.x * sc;',
      '  float au = abs(u);',
      '  float e = max(au - u_x0, 0.0);',
      '  float X = sign(u) * (au + u_k * e * e * e / 3.0);',
      '  float S = pow(1.0 + u_k * e * e, u_gam);',
      '  float hh = u_tile.y * 0.5 * sc * S;',
      '  float y = (a_uv.y * 2.0 - 1.0) * hh;',
      '  if (u_refl > 0.5) { y = 2.0 * hh + 14.0 * S - y; }',
      '  vec2 p = u_cen + vec2(X, y);',
      '  gl_Position = vec4(p.x / u_view.x * 2.0 - 1.0, 1.0 - p.y / u_view.y * 2.0, 0.0, 1.0);',
      '  float q = S * sc;',
      '  v_uvq = vec3(a_uv * q, q);',
      '  v_so = vec2(mod(a_i, u_cols), floor(a_i / u_cols + 0.0001)) * u_slot;',
      '  v_s = S * sc;',
      '  v_hv = hv;',
      '  v_ld = u_ld[ii];',
      '  v_sh = 0.9 + 0.1 * clamp((S - 1.0) / 0.7, 0.0, 1.0);',
      '}'
    ].join('\n');
    const FS = [
      '#ifdef GL_FRAGMENT_PRECISION_HIGH',
      'precision highp float;',
      '#else',
      'precision mediump float;',
      '#endif',
      'uniform sampler2D u_tex;',
      'uniform vec2 u_fslot;',
      'uniform vec2 u_ftile;',
      'uniform float u_rad;',
      'uniform vec3 u_ph;',
      'uniform vec3 u_acc;',
      'uniform float u_alpha;',
      'uniform float u_frefl;',
      'uniform float u_dpr;',
      'varying vec3 v_uvq;',
      'varying vec2 v_so;',
      'varying float v_s;',
      'varying float v_hv;',
      'varying float v_ld;',
      'varying float v_sh;',
      'void main(){',
      '  vec2 v_uv = v_uvq.xy / v_uvq.z;',
      '  vec2 uv = clamp(v_uv, vec2(0.006), vec2(0.994));',
      '  vec4 t = texture2D(u_tex, v_so + uv * u_fslot, u_frefl * 2.0);',
      '  vec3 col = mix(u_ph, t.rgb, v_ld * t.a) * v_sh * (1.0 + v_hv * 0.08);',
      '  vec2 p = (v_uv - 0.5) * u_ftile;',
      '  vec2 q = abs(p) - (u_ftile * 0.5 - vec2(u_rad));',
      '  float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - u_rad;',
      '  float aa = max(0.85 / (v_s * u_dpr), 0.12);',
      '  float a = 1.0 - smoothstep(-aa, aa, d);',
      '  float ring = smoothstep(-7.0 * aa, -5.5 * aa, d) * (1.0 - smoothstep(-1.5 * aa, 0.0, d)) * v_hv * (1.0 - u_frefl);',
      '  col = mix(col, u_acc, ring);',
      '  a *= u_alpha * mix(1.0, smoothstep(0.45, 1.0, v_uv.y), u_frefl);',
      '  gl_FragColor = vec4(col * a, a);',
      '}'
    ].join('\n');
    const sh = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error('shader');
      return s;
    };
    const prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
    gl.bindAttribLocation(prog, 0, 'a_uv');
    gl.bindAttribLocation(prog, 1, 'a_i');
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error('link');
    gl.useProgram(prog);
    const u = {};
    ['u_view', 'u_cen', 'u_off', 'u_tile', 'u_gap', 'u_L', 'u_x0', 'u_k', 'u_gam', 'u_refl', 'u_cols', 'u_slot', 'u_hv', 'u_ld', 'u_tex', 'u_fslot', 'u_ftile', 'u_rad', 'u_ph', 'u_acc', 'u_alpha', 'u_frefl', 'u_dpr'].forEach((nm) => { u[nm] = gl.getUniformLocation(prog, nm); });
    const data = new Float32Array(N * SEG * 18);
    let o = 0;
    const put = (x, y, i) => { data[o++] = x; data[o++] = y; data[o++] = i; };
    for (let i = 0; i < N; i++) {
      for (let s = 0; s < SEG; s++) {
        const a = s / SEG, b = (s + 1) / SEG;
        put(a, 0, i); put(b, 0, i); put(a, 1, i);
        put(a, 1, i); put(b, 0, i); put(b, 1, i);
      }
    }
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 12, 0);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 1, gl.FLOAT, false, 12, 8);
    const tex = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, AT, AT, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.uniform1i(u.u_tex, 0);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    const rm = !!(win.matchMedia && win.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const c = {
      gl: gl, cv: cv, stage: stage, win: win, doc: doc, u: u, tex: tex,
      N: N, COLS: COLS, TW: TW, TH: TH, AT: AT, count: N * SEG * 6,
      slot: stage.querySelector('.cv-band'), order: this.cvOrder(),
      ok: [], ld: new Float32Array(N), hv: new Float32Array(N),
      rm: rm, cruise: rm ? 0 : 30, spd: rm ? 0 : 30, boost: rm ? 0 : 1500, off: 0, k: 0, al: rm ? 1 : 0,
      hi: -1, hb: false, nowI: 0, nowT: 0, drag: null, vis: true, hidden: !!doc.hidden, raf: 0, last: 0, mip: false,
      g: null, lastTop: null, io: null, ro: null, wheel: null, acc: [0.85, 1, 0.25], accHex: '', sc: null
    };
    for (let i = 0; i < N; i++) c.ok.push(false);
    this._cv = c;
    this.cvSize();
    c.off = (c.g ? c.g.w * 0.5 : 0) - c.boost / 2.6;
    if (win.IntersectionObserver) {
      c.io = new win.IntersectionObserver((ents) => {
        const cc = this._cv;
        if (!cc) return;
        cc.vis = ents[ents.length - 1].isIntersecting;
        if (cc.vis) { cc.last = 0; this.cvKick(); }
      }, { threshold: 0 });
      c.io.observe(stage);
    }
    if (win.ResizeObserver) {
      c.ro = new win.ResizeObserver(() => { this.cvSize(); this.cvKick(); });
      c.ro.observe(stage);
      if (c.slot) c.ro.observe(c.slot);
    }
    c.wheel = (ev) => this.cvWheel(ev);
    cv.addEventListener('wheel', c.wheel, { passive: false });
    cv.addEventListener('webglcontextlost', (ev) => { ev.preventDefault(); this.cvKill(false); }, false);
    Array.prototype.forEach.call(stage.querySelectorAll('.cv-fb img'), (im, i) => { if (im.complete && im.naturalWidth) this.cvTex(i, im); });
    return c;
  }
  cvTex(i, im) {
    const c = this._cv;
    if (!c || i < 0 || i >= c.N || c.ok[i] || !im || !im.naturalWidth) return;
    try {
      const sc = c.sc || (c.sc = c.doc.createElement('canvas'));
      sc.width = c.TW;
      sc.height = c.TH;
      const x = sc.getContext('2d');
      x.imageSmoothingQuality = 'high';
      x.fillStyle = '#15131C';
      x.fillRect(0, 0, c.TW, c.TH);
      const iw = im.naturalWidth, ih = im.naturalHeight;
      const s = Math.max(c.TW / iw, c.TH / ih);
      const dw = iw * s, dh = ih * s;
      x.drawImage(im, (c.TW - dw) / 2, (c.TH - dh) / 2, dw, dh);
      const gl = c.gl;
      gl.bindTexture(gl.TEXTURE_2D, c.tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      gl.texSubImage2D(gl.TEXTURE_2D, 0, (i % c.COLS) * c.TW, Math.floor(i / c.COLS) * c.TH, gl.RGBA, gl.UNSIGNED_BYTE, sc);
      c.ok[i] = true;
      c.mip = true;
      this.cvKick();
    } catch (err) {}
  }
  cvSize() {
    const c = this._cv;
    if (!c) return;
    const cv = c.cv;
    const W = cv.clientWidth, H = cv.clientHeight;
    if (!W || !H) return;
    const dpr = Math.min(c.win.devicePixelRatio || 1, W * H > 1500000 ? 1.5 : 2);
    const bw = Math.max(1, Math.round(W * dpr)), bh = Math.max(1, Math.round(H * dpr));
    if (cv.width !== bw || cv.height !== bh) { cv.width = bw; cv.height = bh; }
    let cy = H * 0.56, sh = H * 0.42;
    if (c.slot && c.slot.offsetHeight) { cy = c.slot.offsetTop + c.slot.offsetHeight / 2; sh = c.slot.offsetHeight; }
    const wide = W >= 700;
    let w = wide ? Math.min(Math.max(W * 0.27, 250), 540) : W * 0.72;
    let h = w * 9 / 16;
    const hMax = Math.max(sh * 0.82, 90);
    if (h > hMax) { h = hMax; w = h * 16 / 9; }
    const half = W / 2;
    const x0 = half * (wide ? 0.42 : 0.28);
    const sMax = wide ? 2.1 : 1.9, gam = 1.3;
    const Me = Math.pow(sMax, 1 / gam);
    const E = Math.max(half - x0, 1) / (1 + (Me - 1) / 3);
    c.g = { W: W, H: H, dpr: dpr, cx: half, cy: cy, w: w, h: h, gap: Math.max(10, w * 0.035), rad: Math.max(6, h * 0.05), x0: x0, k0: (Me - 1) / (E * E), gam: gam };
    c.k = c.g.k0 * (1 + Math.min(Math.abs(c.boost) / 2200, 0.4));
    if (c.slot && c.slot.style) c.slot.style.setProperty('--bh', (h / 2).toFixed(1) + 'px');
    c.gl.viewport(0, 0, bw, bh);
  }
  cvKick() {
    const c = this._cv;
    if (!c || c.raf || !c.vis || c.hidden) return;
    c.raf = c.win.requestAnimationFrame((t) => this.cvFrame(t));
  }
  cvFrame(t) {
    const c = this._cv;
    if (!c) return;
    c.raf = 0;
    if (!c.g) { this.cvSize(); if (!c.g) return; }
    const g = c.g, gl = c.gl, u = c.u;
    const dt = c.last ? Math.min((t - c.last) / 1000, 0.05) : 1 / 60;
    c.last = t;
    let busy = !!c.drag;
    if (!c.drag) {
      if (c.boost) {
        c.boost *= Math.exp(-dt * 2.6);
        if (Math.abs(c.boost) < 1) c.boost = 0;
        busy = true;
      }
      c.spd += ((c.hi >= 0 ? 0 : c.cruise) - c.spd) * Math.min(1, dt * 4);
      if (c.cruise) busy = true;
      c.off += (c.spd + c.boost) * dt;
    }
    const L = c.N * (g.w + g.gap);
    if (!c.drag) c.off = ((c.off % L) + L) % L;
    let ci = c.hi;
    if (ci < 0) {
      const pitch = g.w + g.gap;
      const uu = ((c.off % L) + L) % L;
      const kk = Math.floor(uu / pitch);
      ci = uu - kk * pitch <= g.w ? kk : -1;
    }
    if (ci >= 0 && ci !== c.nowI && (c.hi >= 0 || t - c.nowT > 220)) {
      c.nowI = ci;
      c.nowT = t;
      this.setState({ cvNow: c.order[ci] });
    }
    c.k = g.k0 * (1 + Math.min(Math.abs(c.boost) / 2200, 0.4));
    for (let i = 0; i < c.N; i++) {
      const tg = i === c.hi ? 1 : 0;
      const d = tg - c.hv[i];
      if (Math.abs(d) > 0.002) { c.hv[i] += d * Math.min(1, dt * 12); busy = true; } else c.hv[i] = tg;
      if (c.ok[i] && c.ld[i] < 1) { c.ld[i] = c.rm ? 1 : Math.min(1, c.ld[i] + dt * 2.2); busy = true; }
    }
    if (c.al < 1) { c.al = Math.min(1, c.al + dt * 1.5); busy = true; }
    if (c.mip) { gl.bindTexture(gl.TEXTURE_2D, c.tex); gl.generateMipmap(gl.TEXTURE_2D); c.mip = false; }
    const hex = this._accent || '#FF5C8A';
    if (hex !== c.accHex) { c.accHex = hex; c.acc = this.cvHex(hex); }
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(u.u_view, g.W, g.H);
    gl.uniform2f(u.u_cen, g.cx, g.cy);
    gl.uniform1f(u.u_off, c.off);
    gl.uniform2f(u.u_tile, g.w, g.h);
    gl.uniform1f(u.u_gap, g.gap);
    gl.uniform1f(u.u_L, L);
    gl.uniform1f(u.u_x0, g.x0);
    gl.uniform1f(u.u_k, c.k);
    gl.uniform1f(u.u_gam, g.gam);
    gl.uniform1f(u.u_cols, c.COLS);
    gl.uniform2f(u.u_slot, c.TW / c.AT, c.TH / c.AT);
    gl.uniform1fv(u.u_hv, c.hv);
    gl.uniform1fv(u.u_ld, c.ld);
    gl.uniform2f(u.u_fslot, c.TW / c.AT, c.TH / c.AT);
    gl.uniform2f(u.u_ftile, g.w, g.h);
    gl.uniform1f(u.u_rad, g.rad);
    gl.uniform3f(u.u_ph, 0.082, 0.075, 0.11);
    gl.uniform3f(u.u_acc, c.acc[0], c.acc[1], c.acc[2]);
    gl.uniform1f(u.u_dpr, g.dpr);
    gl.uniform1f(u.u_refl, 1);
    gl.uniform1f(u.u_frefl, 1);
    gl.uniform1f(u.u_alpha, 0.13 * c.al);
    gl.drawArrays(gl.TRIANGLES, 0, c.count);
    gl.uniform1f(u.u_refl, 0);
    gl.uniform1f(u.u_frefl, 0);
    gl.uniform1f(u.u_alpha, c.al);
    gl.drawArrays(gl.TRIANGLES, 0, c.count);
    if (busy) this.cvKick();
    else c.last = 0;
  }
  cvHex(hex) {
    const m = /^#?([0-9a-f]{6})$/i.exec(String(hex).trim());
    if (!m) return [0.85, 1, 0.25];
    const n = parseInt(m[1], 16);
    return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
  }
  cvLocal(e) {
    const c = this._cv, g = c.g;
    const r = c.cv.getBoundingClientRect();
    return { x: (e.clientX - r.left) * (g.W / (r.width || 1)) - g.cx, y: (e.clientY - r.top) * (g.H / (r.height || 1)) - g.cy };
  }
  cvU(X) {
    const c = this._cv, g = c.g;
    const ax = Math.abs(X);
    if (ax <= g.x0) return X;
    const r = ax - g.x0;
    let e = r;
    for (let n = 0; n < 8; n++) {
      const f = e + c.k * e * e * e / 3 - r;
      e -= f / (1 + c.k * e * e);
    }
    return (X < 0 ? -1 : 1) * (g.x0 + e);
  }
  cvPick(X, Y) {
    const c = this._cv, g = c.g;
    const u = this.cvU(X);
    const e = Math.max(Math.abs(u) - g.x0, 0);
    const S = Math.pow(1 + c.k * e * e, g.gam);
    if (Math.abs(Y) > g.h * 0.5 * S) return { band: false, i: -1 };
    const P = g.w + g.gap, L = c.N * P;
    let uu = (u + c.off) % L;
    if (uu < 0) uu += L;
    const i = Math.floor(uu / P);
    return { band: true, i: uu - i * P <= g.w ? i : -1 };
  }
  cvDown(e) {
    const c = this._cv;
    if (!c || !c.g) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    c.boost = 0;
    c.k = c.g.k0;
    const p = this.cvLocal(e);
    const now = Date.now();
    c.drag = { id: e.pointerId, x: p.x, y: p.y, u0: this.cvU(p.x), off0: c.off, t: now, moved: 0, hist: [{ t: now, off: c.off }] };
    try { c.cv.setPointerCapture(e.pointerId); } catch (err) {}
    if (e.pointerType === 'mouse') c.cv.style.cursor = 'grabbing';
    this.cvKick();
  }
  cvMove(e) {
    const c = this._cv;
    if (!c || !c.g) return;
    const p = this.cvLocal(e);
    const d = c.drag;
    if (d && d.id === e.pointerId) {
      d.moved = Math.max(d.moved, Math.abs(p.x - d.x) + Math.abs(p.y - d.y));
      c.off = d.off0 + (d.u0 - this.cvU(p.x));
      d.hist.push({ t: Date.now(), off: c.off });
      if (d.hist.length > 8) d.hist.shift();
      this.cvKick();
      return;
    }
    if (e.pointerType && e.pointerType !== 'mouse') return;
    const hit = this.cvPick(p.x, p.y);
    c.hb = hit.band;
    if (hit.i !== c.hi) { c.hi = hit.i; this.cvKick(); }
    c.cv.style.cursor = hit.i >= 0 ? 'pointer' : (hit.band ? 'grab' : '');
  }
  cvUp(e) {
    const c = this._cv;
    if (!c || !c.drag || c.drag.id !== e.pointerId) return;
    const d = c.drag;
    c.drag = null;
    try { c.cv.releasePointerCapture(e.pointerId); } catch (err) {}
    const now = Date.now();
    if (e.type !== 'pointercancel' && d.moved < 8 && now - d.t < 600) {
      const p = this.cvLocal(e);
      const hit = this.cvPick(p.x, p.y);
      if (hit.i >= 0) this.openArt(c.order[hit.i], c.cv);
    } else {
      const h = d.hist.filter((q) => now - q.t < 120);
      if (h.length >= 2) {
        const a = h[0], b = h[h.length - 1];
        const span = (b.t - a.t) / 1000;
        if (span > 0.008) c.boost = Math.max(-3200, Math.min(3200, (b.off - a.off) / span - c.cruise));
      }
    }
    c.cv.style.cursor = '';
    this.cvKick();
  }
  cvLeave(e) {
    const c = this._cv;
    if (!c) return;
    c.hb = false;
    if (c.hi !== -1) { c.hi = -1; this.cvKick(); }
    if (!c.drag) c.cv.style.cursor = '';
  }
  cvWheel(ev) {
    const c = this._cv;
    if (!c || c.rm) return;
    if (Math.abs(ev.deltaX) > Math.abs(ev.deltaY) && Math.abs(ev.deltaX) > 0.5) {
      ev.preventDefault();
      c.boost = Math.max(-3200, Math.min(3200, c.boost + ev.deltaX * 9));
      this.cvKick();
    }
  }
  cvScroll() {
    const c = this._cv;
    if (!c || !c.g) return;
    const top = c.stage.getBoundingClientRect().top;
    if (c.lastTop !== null && !c.rm && !c.drag) {
      const dy = c.lastTop - top;
      if (dy) {
        c.boost = Math.max(-2600, Math.min(2600, c.boost + dy * 6));
        this.cvKick();
      }
    }
    c.lastTop = top;
  }
  cvKill(silent) {
    const c = this._cv;
    this._cv = null;
    if (c) {
      if (c.raf) c.win.cancelAnimationFrame(c.raf);
      if (c.io) c.io.disconnect();
      if (c.ro) c.ro.disconnect();
      if (c.wheel) c.cv.removeEventListener('wheel', c.wheel);
    }
    if (!silent && !(this.state && this.state.cvGl === false)) this.setState({ cvGl: false });
  }
  wkList() {
    return [4, 14, 7, 12, 17, 0, 15, 10];
  }
  wkCur() {
    const s = this.state || {};
    return typeof s.wk === 'number' ? s.wk : 0;
  }
  wkEase(x) {
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  }
  wkImg(k, e, lvl) {
    const im = e ? e.currentTarget : null;
    if (!im) return;
    this._wkEl = this._wkEl || {};
    this._wkEl[lvl + k] = im;
    if (!this._wkTried) this.wkInit(im);
    else this.wkKick();
  }
  wkInit(node) {
    if (this._wkTried || this._dead) return this._wk;
    const doc = (node && node.ownerDocument) || document;
    const stage = doc.querySelector('.wk-stage');
    const cv = stage ? stage.querySelector('canvas.wk-gl') : null;
    if (!cv || !cv.clientWidth) { this.wkRetry(); return null; }
    this._wkTried = true;
    let c = null;
    try { c = this.wkMake(doc, stage, cv); } catch (err) { c = null; }
    this._wk = c;
    if (c) this.wkKick();
    return c;
  }
  wkRetry() {
    if (this._wkRt || this._wkTried || this._dead) return;
    this._wkTries = (this._wkTries || 0) + 1;
    if (this._wkTries > 24) { this._wkTried = true; return; }
    this._wkRt = setTimeout(() => { this._wkRt = 0; this.wkInit(null); }, 300);
  }
  wkMake(doc, stage, cv) {
    const win = doc.defaultView || window;
    const opts = { alpha: false, antialias: false, depth: false, stencil: false, premultipliedAlpha: false };
    let gl = cv.getContext('webgl2', opts);
    if (!gl) gl = cv.getContext('webgl', opts) || cv.getContext('experimental-webgl', opts);
    if (!gl) return null;
    const VS = 'attribute vec2 a_p;\nvoid main(){ gl_Position = vec4(a_p, 0.0, 1.0); }';
    const FS = [
      '#ifdef GL_FRAGMENT_PRECISION_HIGH',
      'precision highp float;',
      '#else',
      'precision mediump float;',
      '#endif',
      'uniform sampler2D u_a;',
      'uniform sampler2D u_b;',
      'uniform vec2 u_res;',
      'uniform vec2 u_sa;',
      'uniform vec2 u_sb;',
      'uniform float u_p;',
      'uniform float u_t;',
      'uniform vec2 u_m;',
      'uniform float u_rgb;',
      'uniform vec4 u_lens;',
      'uniform float u_zoom;',
      'uniform float u_fit;',
      'uniform float u_cy;',
      'uniform vec3 u_acc;',
      'float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }',
      'float vnoise(vec2 p){',
      '  vec2 i = floor(p);',
      '  vec2 f = fract(p);',
      '  vec2 w = f * f * (3.0 - 2.0 * f);',
      '  float a = hash(i);',
      '  float b = hash(i + vec2(1.0, 0.0));',
      '  float c = hash(i + vec2(0.0, 1.0));',
      '  float d = hash(i + vec2(1.0, 1.0));',
      '  return mix(mix(a, b, w.x), mix(c, d, w.x), w.y);',
      '}',
      'vec2 fitUV(vec2 uv, vec2 img, float zoom, float fit){',
      '  float sa = u_res.x / u_res.y;',
      '  float ia = img.x / max(img.y, 1.0);',
      '  vec2 s = vec2(1.0);',
      '  if (fit < 0.5) { if (sa > ia) s.y = ia / sa; else s.x = sa / ia; }',
      '  else { if (sa > ia) s.x = sa / ia; else s.y = ia / sa; }',
      '  return (uv - vec2(0.5, fit < 0.5 ? 0.5 : u_cy)) * s / zoom + 0.5;',
      '}',
      'vec3 shot(sampler2D t, vec2 img, vec2 uv, float zoom, float split){',
      '  vec2 iu = fitUV(uv, img, zoom, u_fit);',
      '  vec3 col;',
      '  if (split > 0.0004) {',
      '    vec2 o = vec2(split, 0.0);',
      '    col = vec3(texture2D(t, iu + o).r, texture2D(t, iu).g, texture2D(t, iu - o).b);',
      '  } else {',
      '    col = texture2D(t, iu).rgb;',
      '  }',
      '  if (u_fit > 0.5) {',
      '    vec3 bg = texture2D(t, fitUV(uv, img, zoom * 1.08, 0.0), 5.0).rgb * 0.4;',
      '    vec2 e = abs(iu - 0.5);',
      '    float inside = 1.0 - smoothstep(0.494, 0.5, max(e.x, e.y));',
      '    col = mix(bg, col, inside);',
      '  }',
      '  return col;',
      '}',
      'void main(){',
      '  vec2 uv = gl_FragCoord.xy / u_res;',
      '  uv.y = 1.0 - uv.y;',
      '  vec2 par = u_m * vec2(0.022, 0.016);',
      '  float za = u_zoom * (1.0 + u_p * 0.07);',
      '  float zb = u_zoom * (1.07 - u_p * 0.07);',
      '  vec3 col;',
      '  float m = u_p < 0.5 ? 1.0 : 0.0;',
      '  if (u_p > 0.0005 && u_p < 0.9995) {',
      '    float n = vnoise(uv * vec2(3.2, 2.4) + vec2(u_t * 0.06, u_t * 0.02)) * 0.65 + vnoise(uv * 9.0 - vec2(u_t * 0.08, 0.0)) * 0.35;',
      '    float edge = uv.x * 0.72 + (1.0 - uv.y) * 0.28 + (n - 0.5) * 0.4;',
      '    float pp = u_p * 1.5 - 0.25;',
      '    m = smoothstep(pp - 0.06, pp + 0.06, edge);',
      '    float band = 1.0 - smoothstep(0.0, 0.24, abs(edge - pp));',
      '    vec2 dsp = vec2(0.92, -0.38) * band * (n - 0.3) * 0.08;',
      '    float split = u_rgb + band * 0.007;',
      '    if (m > 0.999) col = shot(u_a, u_sa, uv + par + dsp, za, split);',
      '    else if (m < 0.001) col = shot(u_b, u_sb, uv + par - dsp, zb, split);',
      '    else col = mix(shot(u_b, u_sb, uv + par - dsp, zb, split), shot(u_a, u_sa, uv + par + dsp, za, split), m);',
      '    col += u_acc * (1.0 - smoothstep(0.0, 0.035, abs(edge - pp))) * 0.45;',
      '  } else {',
      '    col = m > 0.5 ? shot(u_a, u_sa, uv + par, za, u_rgb) : shot(u_b, u_sb, uv + par, zb, u_rgb);',
      '  }',
      '  if (u_lens.w > 0.002) {',
      '    float R = u_lens.z * u_lens.w;',
      '    float d = distance(gl_FragCoord.xy, u_lens.xy);',
      '    if (d < R + 3.0) {',
      '      vec2 lc = u_lens.xy / u_res;',
      '      lc.y = 1.0 - lc.y;',
      '      float k = d / max(R, 1.0);',
      '      vec2 luv = lc + (uv - lc) * (0.34 + 0.12 * k * k);',
      '      vec3 lcol = m > 0.5 ? shot(u_a, u_sa, luv + par, za, 0.0) : shot(u_b, u_sb, luv + par, zb, 0.0);',
      '      lcol *= 1.0 - 0.32 * smoothstep(0.72, 1.0, k);',
      '      col = mix(col, lcol, 1.0 - smoothstep(R - 1.5, R, d));',
      '      col = mix(col, u_acc, 1.0 - smoothstep(0.0, 1.8, abs(d - R + 1.0)));',
      '    }',
      '  }',
      '  gl_FragColor = vec4(col, 1.0);',
      '}'
    ].join('\n');
    const sh = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error('shader');
      return s;
    };
    const prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
    gl.bindAttribLocation(prog, 0, 'a_p');
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error('link');
    gl.useProgram(prog);
    const u = {};
    ['u_a', 'u_b', 'u_res', 'u_sa', 'u_sb', 'u_p', 'u_t', 'u_m', 'u_rgb', 'u_lens', 'u_zoom', 'u_fit', 'u_cy', 'u_acc'].forEach((nm) => { u[nm] = gl.getUniformLocation(prog, nm); });
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.uniform1i(u.u_a, 0);
    gl.uniform1i(u.u_b, 1);
    const rm = !!(win.matchMedia && win.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const c = {
      gl: gl, cv: cv, stage: stage, win: win, doc: doc, u: u, pin: stage.parentNode, N: 8,
      tex: {}, used: 0, sc: null, upl: false, rm: rm, vis: true, hidden: !!doc.hidden, raf: 0, last: 0,
      pos: 0, vel: 0, goal: -1, tw: null, cur: this.wkCur(), anim: null, autoT: 0, hover: false, down: false,
      mx: 0, my: 0, tmx: 0, tmy: 0, lens: false, la: 0, lx: 0, ly: 0, holdT: 0,
      W: 0, H: 0, bw: 1, bh: 1, dpr: 1, pinned: false, fit: 0, cy: 0.5,
      ui: this.wkCur(), wkp: -1, ready: false, a: 0, b: 0, acc: [0.85, 1, 0.25], accHex: ''
    };
    this._wk = c;
    this.wkSize();
    if (win.IntersectionObserver) {
      c.io = new win.IntersectionObserver((ents) => {
        const cc = this._wk;
        if (!cc) return;
        cc.vis = ents[ents.length - 1].isIntersecting;
        if (cc.vis) { cc.last = 0; this.wkKick(); }
      }, { threshold: 0 });
      c.io.observe(stage);
    }
    if (win.ResizeObserver) {
      c.ro = new win.ResizeObserver(() => { this.wkSize(); this.wkKick(); });
      c.ro.observe(stage);
      if (c.pin) c.ro.observe(c.pin);
    }
    cv.addEventListener('webglcontextlost', (ev) => { ev.preventDefault(); this.wkKill(false); }, false);
    return c;
  }
  wkSize() {
    const c = this._wk;
    if (!c) return;
    const W = c.cv.clientWidth, H = c.cv.clientHeight;
    if (!W || !H) return;
    const dpr = Math.min(c.win.devicePixelRatio || 1, 1.5, Math.sqrt(3200000 / (W * H)));
    const bw = Math.max(1, Math.round(W * dpr)), bh = Math.max(1, Math.round(H * dpr));
    if (c.cv.width !== bw || c.cv.height !== bh) { c.cv.width = bw; c.cv.height = bh; }
    c.W = W;
    c.H = H;
    c.dpr = dpr;
    c.bw = bw;
    c.bh = bh;
    c.sh = c.stage.offsetHeight || H;
    c.st = parseFloat(c.win.getComputedStyle(c.stage).top) || 0;
    c.vh0 = c.win.innerHeight || 0;
    c.pinned = !!(c.pin && c.pin.offsetHeight > c.sh + 40);
    if (!!(this.state && this.state.wkPin) !== c.pinned) this.setState({ wkPin: c.pinned });
    const asp = W / H;
    c.fit = asp > 2.1 || asp < 1.38 ? 1 : 0;
    c.cy = asp < 1 ? 0.42 : 0.5;
    c.gl.viewport(0, 0, bw, bh);
  }
  wkTex(k) {
    const c = this._wk;
    if (!c || k < 0 || k >= c.N) return null;
    const els = this._wkEl || {};
    const lg = els['lg' + k], sm = els['sm' + k];
    const okLg = !!(lg && lg.complete && lg.naturalWidth);
    const best = okLg ? lg : (sm && sm.complete && sm.naturalWidth ? sm : null);
    let e = c.tex[k];
    if (e && (e.lvl === 'lg' || !okLg)) { e.used = ++c.used; return e; }
    if (!best || c.upl) return e || null;
    c.upl = true;
    const gl = c.gl;
    try {
      if (!e) {
        const keys = Object.keys(c.tex);
        if (keys.length >= 4) {
          let lru = null;
          keys.forEach((kk) => { const x = c.tex[kk]; if (x.k !== c.a && x.k !== c.b && (!lru || x.used < lru.used)) lru = x; });
          if (lru) { gl.deleteTexture(lru.t); delete c.tex[lru.k]; }
        }
      }
      const sc = c.sc || (c.sc = c.doc.createElement('canvas'));
      sc.width = 2048;
      sc.height = 1024;
      const x = sc.getContext('2d');
      x.imageSmoothingQuality = 'high';
      x.drawImage(best, 0, 0, 2048, 1024);
      const t = e ? e.t : gl.createTexture();
      gl.activeTexture(gl.TEXTURE2);
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, sc);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.generateMipmap(gl.TEXTURE_2D);
      e = { k: k, t: t, w: best.naturalWidth, h: best.naturalHeight, lvl: okLg ? 'lg' : 'sm', used: ++c.used };
      c.tex[k] = e;
    } catch (err) {}
    return e || null;
  }
  wkKick() {
    const c = this._wk;
    if (!c || c.raf || !c.vis || c.hidden) return;
    c.raf = c.win.requestAnimationFrame((t) => this.wkFrame(t));
  }
  wkFrame(t) {
    const c = this._wk;
    if (!c) return;
    c.raf = 0;
    c.upl = false;
    if (!c.W) { this.wkSize(); if (!c.W) return; }
    const gl = c.gl, u = c.u, N = c.N;
    const dt = c.last ? Math.min((t - c.last) / 1000, 0.05) : 1 / 60;
    c.last = t;
    let busy = false;
    c.autoOn = false;
    let a, b, p, idx, bar;
    if ((c.win.innerHeight || 0) !== c.vh0) this.wkSize();
    if (c.pinned) {
      const r = c.pin.getBoundingClientRect();
      const total = Math.max(1, r.height - c.sh);
      const prog = Math.min(1, Math.max(0, (c.st - r.top) / total));
      const goal = Math.min(N - 1, Math.max(0, Math.round(prog * (N - 1))));
      if (goal !== c.goal) {
        let from = Math.round(c.pos);
        if (c.tw) from = c.twq < 0.5 ? c.tw.from : c.tw.to;
        c.goal = goal;
        c.tw = from === goal ? null : { from: from, to: goal, t0: t, dur: c.rm ? 1 : 900 };
        c.twq = 0;
        if (!c.tw) c.pos = goal;
      }
      const prevPos = c.pos;
      if (c.tw) {
        const q = Math.min(1, Math.max(0, (t - c.tw.t0) / c.tw.dur));
        c.twq = this.wkEase(q);
        c.pos = c.tw.from + (c.tw.to - c.tw.from) * c.twq;
        busy = true;
      }
      c.vel = c.tw ? (c.twq < 1 ? 1.2 * Math.sign(c.tw.to - c.tw.from) : 0) : 0;
      if (c.tw) { a = c.tw.from; b = c.tw.to; p = c.twq; if (c.twq >= 1) { c.pos = c.tw.to; c.tw = null; } }
      else { a = b = Math.min(N - 1, Math.max(0, Math.round(c.pos))); p = 0; }
      idx = c.goal;
      bar = prog;
      c.cur = Math.min(N - 1, Math.round(c.pos));
      c.anim = null;
    } else {
      if (c.anim) {
        const q = Math.min(1, (t - c.anim.t0) / c.anim.dur);
        a = c.anim.from;
        b = c.anim.to;
        p = this.wkEase(q);
        idx = q >= 0.5 ? b : a;
        c.vel = q < 1 ? 1.4 : 0;
        busy = true;
        if (q >= 1) { c.cur = c.anim.to; c.anim = null; c.autoT = t; a = b = c.cur; p = 0; }
      } else {
        a = b = c.cur;
        p = 0;
        idx = c.cur;
        c.vel = 0;
      }
      const paused = c.rm || c.hover || c.lens || c.down || !!c.anim || !c.ready;
      if (!c.autoT) c.autoT = t;
      if (paused) c.autoT += dt * 1000;
      c.autoOn = !paused;
      const q = Math.min(1, Math.max(0, (t - c.autoT) / 5200));
      bar = Math.min(1, (c.cur + q) / N);
      if (!paused && q >= 1) this.wkGo(c.cur + 1, t);
    }
    if (idx !== c.ui) {
      if (idx !== c.uiPend) { c.uiPend = idx; c.uiT = t; }
      if (!c.pinned || t - c.uiT >= 90) { c.ui = idx; c.uiPend = -1; this.setState({ wk: idx }); }
      else busy = true;
    }
    if (Math.abs(bar - c.wkp) > 0.0015) { c.wkp = bar; c.stage.style.setProperty('--wkp', bar.toFixed(4)); }
    c.mx += (c.tmx - c.mx) * Math.min(1, dt * 5);
    c.my += (c.tmy - c.my) * Math.min(1, dt * 5);
    if (Math.abs(c.tmx - c.mx) + Math.abs(c.tmy - c.my) > 0.0004) busy = true;
    const lt = c.lens ? 1 : 0;
    if (Math.abs(lt - c.la) > 0.002) { c.la += (lt - c.la) * Math.min(1, dt * 12); busy = true; } else c.la = lt;
    if (Math.abs(c.vel) > 0.01) busy = true;
    c.a = a;
    c.b = b;
    const ta = this.wkTex(a);
    const tb = b === a ? ta : this.wkTex(b);
    if (!c.upl) this.wkTex((idx + 1) % N);
    if (!c.upl) this.wkTex((idx + N - 1) % N);
    if (!ta) { this.wkKick(); return; }
    if (!c.ready) { c.ready = true; this.setState({ wkGl: true }); }
    const tB = tb || ta;
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, ta.t);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, tB.t);
    const hex = this._accent || '#FF5C8A';
    if (hex !== c.accHex) { c.accHex = hex; c.acc = this.cvHex(hex); }
    const ts = t / 1000;
    gl.uniform2f(u.u_res, c.bw, c.bh);
    gl.uniform2f(u.u_sa, ta.w, ta.h);
    gl.uniform2f(u.u_sb, tB.w, tB.h);
    gl.uniform1f(u.u_p, tb ? p : 0);
    gl.uniform1f(u.u_t, ts);
    gl.uniform2f(u.u_m, c.mx, c.my);
    gl.uniform1f(u.u_rgb, Math.min(Math.abs(c.vel) * 0.0035, 0.012));
    gl.uniform4f(u.u_lens, c.lx * c.dpr, (c.H - c.ly) * c.dpr, Math.max(84, Math.min(c.W, c.H) * 0.17) * c.dpr, c.la);
    gl.uniform1f(u.u_zoom, 1.042);
    gl.uniform1f(u.u_fit, c.fit);
    gl.uniform1f(u.u_cy, c.cy);
    gl.uniform3f(u.u_acc, c.acc[0], c.acc[1], c.acc[2]);
    // Only redraw when something on screen actually changed.
    const key = [a, b, (tb ? p : 0).toFixed(4), c.mx.toFixed(4), c.my.toFixed(4), c.la.toFixed(3), c.lx | 0, c.ly | 0, c.bw, c.bh, hex, !!ta, !!tb].join('|');
    if (key !== c.drawKey || busy) { c.drawKey = key; gl.drawArrays(gl.TRIANGLES, 0, 3); }
    if (busy) this.wkKick();
    else {
      c.last = 0;
      // Autoplay on phones only needs a slow tick for its progress bar.
      if (c.autoOn && !c.pinned && !c.tick) c.tick = setTimeout(() => { c.tick = 0; this.wkKick(); }, 150);
    }
  }
  wkGeom() {
    const c = this._wk;
    const doc = c ? c.doc : document;
    const pin = c ? c.pin : doc.querySelector('.wk-pin');
    const stage = c ? c.stage : doc.querySelector('.wk-stage');
    if (!pin || !stage) return null;
    const win = doc.defaultView || window;
    const sh = c && c.sh ? c.sh : stage.offsetHeight;
    const st = c && typeof c.st === 'number' ? c.st : (parseFloat(win.getComputedStyle(stage).top) || 0);
    const r = pin.getBoundingClientRect();
    const total = Math.max(1, r.height - sh);
    return { total: total, per: total / 7, o: st - r.top, pinned: r.height > sh + 40 };
  }
  wkStop(k, smooth) {
    const g = this.wkGeom();
    if (!g || !g.pinned) return false;
    const kk = Math.max(0, Math.min(7, k));
    const delta = kk * g.per - g.o;
    this._wkRestO = kk * g.per;
    const se = this.wkScroller();
    const rm = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    if (Math.abs(delta) < 1) return true;
    try { se.scrollBy({ top: delta, behavior: smooth === true && !rm ? 'smooth' : 'instant' }); } catch (err) { se.scrollTop += delta; }
    return true;
  }
  wkRest() {
    return;
    const g = this.wkGeom();
    if (!g || !g.pinned) return;
    const eps = 4, per = g.per, o = g.o, total = g.total;
    const prev = this._wkRestO;
    if (o < -eps || o > total + eps) { this._wkRestO = o; return; }
    const near = Math.round(o / per);
    if (Math.abs(o - near * per) <= eps) { this._wkRestO = near * per; return; }
    let k;
    if (typeof prev !== 'number' || prev < -eps) k = Math.floor(o / per + 0.3);
    else if (prev > total + eps) k = Math.ceil(o / per - 0.3);
    else {
      const from = Math.round(prev / per);
      const d = (o - prev) / per;
      k = Math.abs(d) < 0.06 ? from : from + Math.sign(d) * Math.max(1, Math.round(Math.abs(d)));
    }
    this.wkStop(k);
  }
  wkRestSoon() {
    if (this._wkRestT) clearTimeout(this._wkRestT);
    this._wkRestT = setTimeout(() => { this._wkRestT = 0; this.wkRest(); }, 170);
  }
  wkWheel(e) {
    const c = this._wk;
    if (!c || !c.pinned || e.ctrlKey || Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;
    const g = this.wkGeom();
    if (!g || !g.pinned) return;
    const dir = e.deltaY > 0 ? 1 : e.deltaY < 0 ? -1 : 0;
    if (!dir) return;
    const vh = window.innerHeight || 800;
    const per = g.per, o = g.o, total = g.total;
    const now = e.timeStamp || performance.now();
    const lk = this._wl || (this._wl = { start: -1e9, last: -1e9, mag: 0, dir: 0 });
    const gap = now - lk.last;
    const mag = Math.abs(e.deltaY);
    const rising = mag > lk.mag * 1.3 + 2;
    lk.last = now;
    lk.mag = mag;
    const since = now - lk.start;
    const fresh = gap > 200 || dir !== lk.dir || (since > 650 && rising) || (since > 1100 && mag > 8);
    let target = null;
    if (o > -2 && o < total + 2) {
      const cur = Math.max(0, Math.min(7, Math.round(o / per)));
      if ((dir > 0 && cur < 7) || (dir < 0 && cur > 0)) target = cur + dir;
      else if (Math.abs(o - cur * per) > 2) target = cur;
    } else if (dir > 0 && o < 0 && o > -vh * 0.55) target = 0;
    else if (dir < 0 && o > total && o < total + vh * 0.55) target = 7;
    if (!fresh && lk.pass && dir === lk.dir) return;
    if (!fresh && o > -vh * 0.55 && o < total + vh * 0.55) { e.preventDefault(); return; }
    if (target === null) { lk.pass = true; lk.dir = dir; return; }
    e.preventDefault();
    lk.pass = false;
    lk.start = now;
    lk.dir = dir;
    this.wkStop(target, false);
  }
  wkTouchStep(e) {
    const c = this._wk;
    if (!c || !c.pinned) return;
    const g = this.wkGeom();
    if (!g || !g.pinned) return;
    if (e.type === 'touchstart') { const t0 = e.touches[0]; this._wt0 = t0 ? { y: t0.clientY, o: g.o, in: g.o > -2 && g.o < g.total + 2 } : null; return; }
    const st = this._wt0;
    if (!st || !st.in) return;
    if (e.type === 'touchmove') {
      const t1 = e.touches[0];
      if (!t1) return;
      const dy = st.y - t1.clientY, dir = dy > 0 ? 1 : -1;
      const cur = Math.max(0, Math.min(7, Math.round(st.o / g.per)));
      if ((dir > 0 && cur < 7) || (dir < 0 && cur > 0)) { e.preventDefault(); st.lock = true; }
      return;
    }
    if (e.type === 'touchend' && st.lock) {
      const t2 = e.changedTouches[0];
      const dy = t2 ? st.y - t2.clientY : 0;
      const cur = Math.max(0, Math.min(7, Math.round(st.o / g.per)));
      if (Math.abs(dy) > 30) this.wkStop(cur + (dy > 0 ? 1 : -1), false);
      this._wt0 = null;
    }
  }
  wkSkip(e) {
    const el = document.getElementById('archive');
    if (el) this.scrollToEl(el, 'archive');
  }
  wkNoGl() {
    const g = this.wkGeom();
    if (!g) return;
    if (!!(this.state && this.state.wkPin) !== g.pinned) this.setState({ wkPin: g.pinned });
    if (!g.pinned) return;
    const prog = Math.min(1, Math.max(0, g.o / g.total));
    const k = Math.min(7, Math.max(0, Math.round(prog * 7)));
    const stage = document.querySelector('.wk-stage');
    if (stage) stage.style.setProperty('--wkp', prog.toFixed(4));
    if (k !== this.wkCur()) this.setState({ wk: k });
  }
  wkGo(raw, tNow) {
    const N = 8;
    const c = this._wk;
    if ((!c || c.pinned) && this.wkStop(raw)) return;
    const k = ((raw % N) + N) % N;
    if (c && c.ready) {
      const from = c.anim ? c.anim.to : c.cur;
      if (c.anim) c.cur = c.anim.to;
      if (k === from) return;
      c.anim = { from: from, to: k, t0: typeof tNow === 'number' ? tNow : c.win.performance.now(), dur: c.rm ? 1 : 1150 };
      this.wkKick();
      return;
    }
    if (c) c.cur = k;
    this.setState({ wk: k });
  }
  wkScroller() {
    const c = this._wk;
    if (!c) return document.scrollingElement || document.documentElement;
    if (c.scroller && c.scroller.isConnected) return c.scroller;
    let el = c.pin ? c.pin.parentElement : null;
    while (el && el !== c.doc.body && el !== c.doc.documentElement) {
      const oy = c.win.getComputedStyle(el).overflowY;
      if ((oy === 'auto' || oy === 'scroll') && el.scrollHeight > el.clientHeight + 2) { c.scroller = el; return el; }
      el = el.parentElement;
    }
    c.scroller = c.doc.scrollingElement || c.doc.documentElement;
    return c.scroller;
  }
  wkLocal(e) {
    const st = (this._wk && this._wk.cv) || e.currentTarget;
    const r = st.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top, w: r.width, h: r.height };
  }
  wkDown(e) {
    if (e.target && e.target.closest && e.target.closest('button, a')) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const p = this.wkLocal(e);
    this._wkD = { id: e.pointerId, x: p.x, y: p.y, lx: p.x, ly: p.y, t: Date.now(), moved: 0 };
    const c = this._wk;
    if (c && c.ready) {
      c.down = true;
      clearTimeout(c.holdT);
      c.holdT = setTimeout(() => {
        const d = this._wkD;
        const cc = this._wk;
        if (!d || !cc || d.moved > 10) return;
        cc.lens = true;
        cc.lx = d.lx;
        cc.ly = d.ly;
        cc.stage.style.cursor = 'none';
        if (this._cur && this._cur.mode) this._cur.mode('off');
        this.wkKick();
      }, 220);
    }
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch (err) {}
  }
  wkMove(e) {
    const c = this._wk;
    const p = this.wkLocal(e);
    const d = this._wkD;
    if (d && d.id === e.pointerId) {
      d.moved = Math.max(d.moved, Math.abs(p.x - d.x) + Math.abs(p.y - d.y));
      d.lx = p.x;
      d.ly = p.y;
    }
    if (!c) return;
    if (e.pointerType === 'mouse') {
      c.tmx = p.x / (p.w || 1) - 0.5;
      c.tmy = p.y / (p.h || 1) - 0.5;
      c.hover = true;
    }
    if (c.lens) { c.lx = p.x; c.ly = p.y; }
    this.wkKick();
  }
  wkUp(e) {
    const c = this._wk;
    const d = this._wkD;
    this._wkD = null;
    if (c) {
      clearTimeout(c.holdT);
      c.down = false;
    }
    if (!d || d.id !== e.pointerId) return;
    if (c && c.lens) {
      c.lens = false;
      c.stage.style.cursor = '';
      this.wkKick();
      return;
    }
    if (e.type === 'pointercancel') return;
    const p = this.wkLocal(e);
    const dx = p.x - d.x, dy = p.y - d.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) { this.wkGo(this.wkCur() + (dx < 0 ? 1 : -1)); return; }
    if (d.moved < 10 && Date.now() - d.t < 450) this.wkView(e);
  }
  wkLeave(e) {
    const c = this._wk;
    if (!c) return;
    c.hover = false;
    c.tmx = 0;
    c.tmy = 0;
    this.wkKick();
  }
  wkView(e) {
    const node = (e && e.currentTarget) || (this._wk && this._wk.stage) || null;
    this.openArt(this.wkList()[this.wkCur()], node);
  }
  wkKey(e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); this.wkGo(this.wkCur() + 1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); this.wkGo(this.wkCur() - 1); }
    else if (e.key === 'Enter' && e.target === e.currentTarget) { e.preventDefault(); this.wkView(e); }
  }
  wkCtx(e) {
    const c = this._wk;
    if (c && (c.lens || c.down)) e.preventDefault();
  }
  wkKill(silent) {
    const c = this._wk;
    this._wk = null;
    if (c) {
      if (c.raf) c.win.cancelAnimationFrame(c.raf);
      clearTimeout(c.holdT);
      if (c.io) c.io.disconnect();
      if (c.ro) c.ro.disconnect();
      try { Object.keys(c.tex).forEach((kk) => c.gl.deleteTexture(c.tex[kk].t)); } catch (err) {}
    }
    if (!silent && this.state && this.state.wkGl) this.setState({ wkGl: false });
  }
  spot(e) {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--sx', Math.round(e.clientX - r.left) + 'px');
    el.style.setProperty('--sy', Math.round(e.clientY - r.top) + 'px');
    const b = e.target && e.target.closest ? e.target.closest('.g-btn') : null;
    if (b !== this._tiltEl) this.tiltOff();
    if (!b || (this.state && this.state.mo !== true)) return;
    this._tiltEl = b;
    const br = b.getBoundingClientRect();
    const x = (e.clientX - br.left) / br.width, y = (e.clientY - br.top) / br.height;
    b.style.setProperty('--ry', ((x - 0.5) * 14).toFixed(2) + 'deg');
    b.style.setProperty('--rx', ((0.5 - y) * 11).toFixed(2) + 'deg');
    b.style.setProperty('--gx', (x * 100).toFixed(1) + '%');
    b.style.setProperty('--gy', (y * 100).toFixed(1) + '%');
    if (!b.hasAttribute('data-tilt')) b.setAttribute('data-tilt', '');
  }
  tiltOff() {
    const b = this._tiltEl;
    this._tiltEl = null;
    if (b) b.removeAttribute('data-tilt');
  }
  scramble(el) {
    if (el.__scr) return;
    el.__scr = true;
    const nodes = [];
    const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = tw.nextNode())) if (n.data.trim()) nodes.push([n, n.data]);
    if (!nodes.length) return;
    const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*/+';
    const total = nodes.reduce((t, x) => t + x[1].length, 0);
    const dur = Math.min(1100, 420 + total * 22);
    const t0 = performance.now();
    const tick = (now) => {
      if (this._dead) return;
      const p = Math.min(1, (now - t0) / dur);
      let k = 0;
      for (let i = 0; i < nodes.length; i++) {
        const orig = nodes[i][1];
        let out = '';
        for (let j = 0; j < orig.length; j++, k++) {
          const ch = orig[j];
          const at = (k / total) * 0.75;
          out += (ch === ' ' || p >= at + 0.25) ? ch : (p < at ? (Math.random() < 0.5 ? ' ' : glyphs[(Math.random() * glyphs.length) | 0]) : glyphs[(Math.random() * glyphs.length) | 0]);
        }
        if (nodes[i][0].data !== out) nodes[i][0].data = out;
      }
      if (p < 1) requestAnimationFrame(tick);
      else nodes.forEach((x) => { if (x[0].data !== x[1]) x[0].data = x[1]; });
    };
    requestAnimationFrame(tick);
  }
  mag(e) {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--tx', ((e.clientX - r.left - r.width / 2) * 0.22).toFixed(1) + 'px');
    el.style.setProperty('--ty', ((e.clientY - r.top - r.height / 2) * 0.3).toFixed(1) + 'px');
  }
  unmag(e) {
    const el = e.currentTarget;
    el.style.setProperty('--tx', '0px');
    el.style.setProperty('--ty', '0px');
  }
  openArt(i, node) {
    const doc = (node && node.ownerDocument) || document;
    const win = doc.defaultView || window;
    const d = doc.querySelector('dialog.lbx');
    this.lbResetZoom(doc);
    this.setState({ lb: i, lbK: !(this.state && this.state.lbK) });
    if (!d) return;
    let mt = '';
    if ((win.innerHeight || 0) > 1600 && node && node.getBoundingClientRect) {
      const r = node.getBoundingClientRect();
      mt = Math.round(Math.max(16, Math.min(win.innerHeight - 900, r.top + r.height / 2 - 400))) + 'px';
    }
    d.style.marginTop = mt;
    d.style.marginBottom = mt ? 'auto' : '';
    if (!d.open) {
      try { d.showModal(); } catch (err) { d.setAttribute('open', ''); }
      try { d.focus({ preventScroll: true }); } catch (err) {}
    }
  }
  lbSwDown(e) {
    if (e.pointerType === 'mouse') return;
    this._lbSw = { x: e.clientX, y: e.clientY, t: Date.now() };
  }
  lbSwUp(e) {
    const s = this._lbSw;
    this._lbSw = null;
    if (!s || e.pointerType === 'mouse') return;
    const dx = e.clientX - s.x, dy = e.clientY - s.y;
    // A drag (pan or swipe) must not also count as a tap that toggles zoom.
    if (Math.abs(dx) > 10 || Math.abs(dy) > 10) this._lbDragT = Date.now();
    // While zoomed in, a drag pans the image instead of changing pieces.
    const vp = e.currentTarget && e.currentTarget.closest ? e.currentTarget.closest('.lbx-vp') : null;
    if (vp && vp.hasAttribute('data-zoom')) return;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.4 && Date.now() - s.t < 800) this.lbGo(dx < 0 ? 1 : -1);
  }
  curInit() {
    const doc = document;
    const win = doc.defaultView || window;
    if (!(win.matchMedia && win.matchMedia('(hover: hover) and (pointer: fine)').matches)) return;
    const el = doc.querySelector('.cur');
    if (!el) return;
    const k = { el: el, x: 0, y: 0, tx: 0, ty: 0, m: 'off', raf: 0, win: win, doc: doc, rm: !!win.matchMedia('(prefers-reduced-motion: reduce)').matches };
    this._cur = k;
    const step = () => {
      k.raf = 0;
      const f = k.rm ? 1 : 0.24;
      k.x += (k.tx - k.x) * f;
      k.y += (k.ty - k.y) * f;
      el.style.transform = 'translate3d(' + k.x.toFixed(1) + 'px,' + k.y.toFixed(1) + 'px,0)';
      if (Math.abs(k.tx - k.x) + Math.abs(k.ty - k.y) > 0.3) k.raf = win.requestAnimationFrame(step);
    };
    const mode = (m) => {
      if (m === k.m) return;
      k.m = m;
      el.setAttribute('data-m', m);
    };
    k.mode = mode;
    k.move = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      k.tx = e.clientX;
      k.ty = e.clientY;
      if (k.m === 'off') { k.x = k.tx; k.y = k.ty; }
      const t = e.target && e.target.closest ? e.target : null;
      let m = '';
      if (t) {
        if (t.closest('.cv-gl')) {
          const c = this._cv;
          m = c && (c.drag || (c.hi < 0 && c.hb)) ? 'drag' : (c && c.hi >= 0 ? 'view' : '');
        } else if (t.closest('.shd-s')) m = 'view';
        else if (t.closest('.shd-row')) m = 'drag';
        else if (t.closest('.g-btn, .cv-t, .hw-tile, .ch-th, .ch-big')) m = 'view';
        else if (t.closest('.b-a')) m = 'cta';
        else if (t.closest('a, button, summary')) m = 'link';
        else if (t.closest('.wk-scr')) m = this._wk && this._wk.lens ? 'off' : 'zoom';
      }
      mode(m);
      if (!k.raf) k.raf = win.requestAnimationFrame(step);
    };
    k.out = (e) => { if (!e.relatedTarget) mode('off'); };
    doc.addEventListener('pointermove', k.move, { passive: true });
    doc.addEventListener('pointerout', k.out, { passive: true });
  }
  lbResetZoom(doc) {
    const vp = (doc || document).querySelector('.lbx-vp');
    if (vp) {
      vp.removeAttribute('data-zoom');
      vp.style.setProperty('--zx', '50%');
      vp.style.setProperty('--zy', '50%');
    }
    const btn = (doc || document).querySelector('.lbx-zm');
    if (btn) btn.textContent = 'Zoom 2×';
  }
  lbZoomToggle(e) {
    if (e) e.stopPropagation();
    if (this._lbDragT && Date.now() - this._lbDragT < 350) return;
    const vp = document.querySelector('.lbx-vp');
    if (!vp) return;
    const on = vp.hasAttribute('data-zoom');
    if (on) this.lbResetZoom(document);
    else {
      // Zoom in where the image was clicked/tapped (the Zoom button keeps the centre).
      if (e && e.currentTarget === vp && typeof e.clientX === 'number') {
        const r = vp.getBoundingClientRect();
        vp.style.setProperty('--zx', Math.max(0, Math.min(100, ((e.clientX - r.left) / (r.width || 1)) * 100)).toFixed(1) + '%');
        vp.style.setProperty('--zy', Math.max(0, Math.min(100, ((e.clientY - r.top) / (r.height || 1)) * 100)).toFixed(1) + '%');
      }
      vp.setAttribute('data-zoom', '');
      const btn = document.querySelector('.lbx-zm');
      if (btn) btn.textContent = 'Reset 1×';
    }
  }
  lbPan(e) {
    const vp = e && e.currentTarget;
    if (!vp || !vp.hasAttribute('data-zoom')) return;
    const r = vp.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - r.left) / (r.width || 1)) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - r.top) / (r.height || 1)) * 100));
    vp.style.setProperty('--zx', x.toFixed(1) + '%');
    vp.style.setProperty('--zy', y.toFixed(1) + '%');
  }
  lbPanReset(e) {
    const vp = e && e.currentTarget;
    // On touch, pointerleave fires every time the finger lifts; keep the pan where it was.
    if (!vp || !vp.hasAttribute('data-zoom') || (e.pointerType && e.pointerType !== 'mouse')) return;
    vp.style.setProperty('--zx', '50%');
    vp.style.setProperty('--zy', '50%');
  }
  lbGo(dir) {
    this.lbResetZoom(document);
    const n = this._p ? this._p.length : 18;
    const i = this.state && typeof this.state.lb === 'number' ? this.state.lb : 0;
    this.setState({ lb: (i + dir + n) % n, lbK: !(this.state && this.state.lbK) });
  }
  lbClose(e) {
    this.lbResetZoom(document);
    const d = e && e.currentTarget && e.currentTarget.closest ? e.currentTarget.closest('dialog') : null;
    if (d && d.open) d.close();
  }
  lbBackdrop(e) {
    if (e.target === e.currentTarget && e.currentTarget.open) e.currentTarget.close();
  }
  lbKey(e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); this.lbGo(1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); this.lbGo(-1); }
  }
  componentDidMount() {
    if (super.componentDidMount) super.componentDidMount();
    this._secs = [['make', 'Chapters'], ['work', 'Work'], ['archive', 'Archive'], ['services', 'Services'], ['process', 'Process'], ['about', 'About'], ['faq', 'FAQ'], ['contact', 'Contact']];
    this._onScroll = () => this.navScroll();
    try {
      document.addEventListener('scroll', this._onScroll, { capture: true, passive: true });
      window.addEventListener('resize', this._onScroll, { passive: true });
      this._onShdR = () => { const sh = this._shd; if (sh) { const L = this.shdLimits(); this.shdSet(Math.max(L.min, Math.min(L.max, sh.tx))); } };
      window.addEventListener('resize', this._onShdR, { passive: true });
    } catch (err) {}
    this.navScroll();
    try {
      const mq = window.matchMedia && window.matchMedia('(max-height:100000px) and (prefers-reduced-motion: no-preference)');
      if (mq && mq.matches) this.setState({ zo: true });
    } catch (err) {}
    // Lazy-init Selected work WebGL inside _wkIO below (avoids blocking initial page load TBT)
    this._onVis = () => {
      const hid = !!document.hidden;
      const c = this._cv;
      if (c) {
        c.hidden = hid;
        if (!hid) { c.last = 0; this.cvKick(); }
      }
      const w = this._wk;
      if (w) {
        w.hidden = hid;
        if (!hid) { w.last = 0; this.wkKick(); }
      }
    };
    try { document.addEventListener('visibilitychange', this._onVis); } catch (err) {}
    try { this.curInit(); } catch (err) {}
    try { this.svcInit(); } catch (err) {}
    try { if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (!this._dead) this.navScroll(); }); } catch (err) {}
    this._ziT = setTimeout(() => { this._ziT = 0; this.navScroll(); this.ziRefresh(); }, 400);
    this._onAnchor = (e) => this.anchorGo(e);
    try { document.addEventListener('click', this._onAnchor); } catch (err) {}
    this._onRest = () => this.wkRest();
    this._hasEnd = typeof window !== 'undefined' && 'onscrollend' in window;
    this._onTouch = (e) => {
      this._touching = !!(e.touches && e.touches.length);
      if (!this._touching && !this._hasEnd) this.wkRestSoon();
    };
    try {
      if (this._hasEnd) document.addEventListener('scrollend', this._onRest, { capture: true, passive: true });
      ['touchstart', 'touchend', 'touchcancel'].forEach((n) => document.addEventListener(n, this._onTouch, { capture: true, passive: true }));
    } catch (err) {}
    // A finished reveal animation keeps its GPU layer forever; once it has
    // landed on the element's normal look, drop it so the layer is freed.
    this._onAnEnd = (e) => {
      const el = e.target;
      if (e.pseudoElement || !el || el.nodeType !== 1 || el.hasAttribute('data-ad')) return;
      const cs = window.getComputedStyle(el);
      if (/infinite/.test(cs.animationIterationCount)) return;
      const look = () => [cs.opacity, cs.transform, cs.filter, cs.translate, cs.scale, cs.rotate, cs.clipPath, cs.color, cs.letterSpacing].join('|');
      const before = look();
      el.setAttribute('data-ad', '');
      if (look() !== before) el.removeAttribute('data-ad');
    };
    try { document.addEventListener('animationend', this._onAnEnd, true); } catch (err) {}
    try { this.hsInit(); } catch (err) {}
    try { this.motionInit(); } catch (err) {}
    try { this.ldInit(); } catch (err) {}
    try { this.visInit(); } catch (err) {}
    // Blocking scroll listeners make every scroll wait on script, so they only
    // exist while the Selected work section is near the screen.
    this._onWheel = (e) => this.wkWheel(e);
    this._onTStep = (e) => this.wkTouchStep(e);
    this._onShdW = (e) => this.shdWheel(e);
    this._wkOn = false;
    const wkHook = (on) => {
      if (on === this._wkOn) return;
      this._wkOn = on;
      const f = on ? 'addEventListener' : 'removeEventListener';
      try {
        window[f]('wheel', this._onWheel, { passive: false });
        ['touchstart', 'touchmove', 'touchend'].forEach((n) => window[f](n, this._onTStep, { passive: false }));
      } catch (err) {}
    };
    this._wkHook = wkHook;
    try {
      const shd = document.querySelector('.shd');
      if (shd) shd.addEventListener('wheel', this._onShdW, { passive: false });
      const wk = document.getElementById('work');
      if (wk && window.IntersectionObserver) {
        this._wkIO = new window.IntersectionObserver((ents) => ents.forEach((en) => {
          wkHook(en.isIntersecting);
          if (en.isIntersecting && !this._wkTried) this.wkInit(null);
        }), { rootMargin: '100% 0px 100% 0px' });
        this._wkIO.observe(wk);
      } else { wkHook(true); if (wk && !this._wkTried) this.wkInit(null); }
      this.v2Init();
    } catch (err) { wkHook(true); }
  }
  v2Init() {
    this.navActiveInit();
    this.hwParallaxInit();
    this.statTiltInit();
    this.svcTiltInit();
    this.budBuilderInit();
    this.procStudioInit();
    this.aboutTiltInit();
    this.feedPopInit();
    this.copyInit();
    this.glInit();
    this.themeInit();
    this.mdSpotInit();
    this.mdScroll();
    this.wkRailScroll();
  }
  showToast(msg, ok) {
    const t = document.getElementById('rikoToast');
    if (!t) return;
    t.textContent = '';
    if (ok) { const ck = document.createElement('i'); ck.className = 'toast-ck'; ck.setAttribute('aria-hidden', 'true'); t.appendChild(ck); }
    t.appendChild(document.createTextNode(msg));
    t.setAttribute('data-show', '');
    if (this._toastT) clearTimeout(this._toastT);
    this._toastT = setTimeout(() => t.removeAttribute('data-show'), 2400);
  }
  copyText(text, label) {
    const done = () => this.showToast(label || 'Copied to clipboard!', true);
    const fail = () => this.showToast(text.length < 60 ? "Couldn't copy. It's: " + text : "Couldn't copy. Select the text and copy it by hand.");
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => {
        try {
          const ta = document.createElement('textarea');
          ta.value = text; ta.style.cssText = 'position:fixed;opacity:0';
          document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta);
          done();
        } catch (e) { fail(); }
      });
    } else {
      try {
        const ta = document.createElement('textarea');
        ta.value = text; ta.style.cssText = 'position:fixed;opacity:0';
        document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta);
        done();
      } catch (e) {}
    }
  }
  glInit() {
    /* Living light: hand-written WebGL. Each canvas.glow-cv draws only while on screen, 30fps max, ~0.32MP max. */
    const cvs = [].slice.call(document.querySelectorAll('canvas.glow-cv'));
    if (!cvs.length) return;
    const rm = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
    const FS = [
      '#ifdef GL_FRAGMENT_PRECISION_HIGH',
      'precision highp float;',
      '#else',
      'precision mediump float;',
      '#endif',
      'uniform vec2 uR;uniform float uS,uT,uP,uM,uY;uniform vec3 uA,uB,uC;',
      'float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}',
      'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}',
      'float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<3;i++){s+=a*n(p);p=p*2.03+vec2(17.1,9.2);a*=.5;}return s/.875;}',
      'void main(){',
      '  vec2 P=vec2(gl_FragCoord.x,uR.y*uS-gl_FragCoord.y)/uS;',
      '  vec3 amber=uB,vio=uC,col=vec3(0.);',
      '  if(uM<.5){',
      '    float R=clamp(uR.x*.85,340.,1150.);',
      '    vec2 q=P-vec2(uR.x*.5,uY+(1.-uP)*64.+R);',
      '    float d=length(q)-R,ang=atan(q.x,-q.y),a0=.2*sin(uT*.11);',
      '    float u=(ang-a0)*1.9,wc=exp(-u*u),dd=max(d,0.);',
      '    vec2 wp=vec2(ang*11.+7.,dd*.006-uT*.05);',
      '    float wq=fbm(wp*.6+vec2(0.,uT*.03));',  // domain warp: the noise bends its own coordinates, so the corona curls like smoke
      '    float rays=fbm(wp+vec2(wq*1.7,wq*.9));',
      '    float halo=exp(-dd/22.)*.9+exp(-dd/120.)*(.2+.8*rays)*.75+exp(-dd/420.)*.14;',
      '    vec3 c=mix(amber,uA,smoothstep(0.,48.,dd));c=mix(c,vio,smoothstep(40.,260.,dd));',
      '    float sky=smoothstep(-1.5,.5,d);',
      '    col=c*halo*(.2+.8*wc)*sky;',
      '    col+=mix(uA,vio,.5)*exp(d/34.)*.2*(.3+.7*wc)*(1.-sky);',
      '    col+=mix(vec3(1.,.9,.78),uA,smoothstep(0.,.8,abs(ang-a0)))*exp(-abs(d)/max(1.5,1.1/uS))*(.3+.7*wc)*.85;',
      '    col*=(.3+.7*uP)*(.94+.06*sin(uT*.6))*smoothstep(0.,min(uY*.85,96.),P.y);',
      '  }else{',
      '    vec2 v=P-vec2(uR.x*uY,-110.);',
      '    float dist=length(v),an=atan(v.x,v.y);',
      '    float beam=smoothstep(.25,.85,fbm(vec2(an*4.5+3.,uT*.04)))*.8+fbm(vec2(an*13.-uT*.03,dist*.003))*.25;',
      '    vec3 c=mix(uA,vio,smoothstep(160.,900.,dist));',
      '    col=c*exp(-dist/(uR.x*.4+200.))*(.3+.7*beam)*.42+mix(amber,uA,.45)*exp(-dist/150.)*.3;',
      '  }',
      '  col*=1.-smoothstep(uR.y*.66,uR.y,P.y);',
      '  float l=max(col.r,max(col.g,col.b));',
      '  col+=(h(gl_FragCoord.xy+fract(uT*7.)*91.7)-.5)*(.07*l+.004);',
      '  col=clamp(col,0.,1.);',
      '  gl_FragColor=vec4(col,max(col.r,max(col.g,col.b)));',
      '}'
    ].join('\n');
    const hex = (v, d) => {
      const m = /^#?([0-9a-f]{6})$/i.exec((v || '').trim()) || /^#?([0-9a-f]{6})$/i.exec(d);
      if (!m) return [1, 0.36, 0.54];
      const x = parseInt(m[1], 16);
      return [(x >> 16 & 255) / 255, (x >> 8 & 255) / 255, (x & 255) / 255];
    };
    cvs.forEach((cv) => {
      if (cv.__gl) return;
      cv.__gl = 1;
      try {
        const host = cv.parentElement;
        const opts = { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'low-power', failIfMajorPerformanceCaveat: true };
        const gl = cv.getContext('webgl', opts) || cv.getContext('experimental-webgl', opts);
        if (!gl) return;
        const mk = (type, src) => { const o = gl.createShader(type); gl.shaderSource(o, src); gl.compileShader(o); return gl.getShaderParameter(o, gl.COMPILE_STATUS) ? o : null; };
        const vs = mk(gl.VERTEX_SHADER, VS), fs = mk(gl.FRAGMENT_SHADER, FS);
        if (!vs || !fs) return;
        const pr = gl.createProgram();
        gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr);
        if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
        gl.useProgram(pr);
        gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
        const loc = gl.getAttribLocation(pr, 'p');
        gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
        const U = {};
        ['uR', 'uS', 'uT', 'uP', 'uM', 'uY', 'uA', 'uB', 'uC'].forEach((k) => { U[k] = gl.getUniformLocation(pr, k); });
        const rays = cv.getAttribute('data-gl') === 'rays';
        const cols = () => {
          const cs = getComputedStyle(host);
          const a = hex(cs.getPropertyValue('--a'), '#FF5C8A'), b = hex(cs.getPropertyValue('--gl-a'), '#FFB547'), c = hex(cs.getPropertyValue('--gl-c'), '#9B5CFF');
          gl.uniform3f(U.uA, a[0], a[1], a[2]); gl.uniform3f(U.uB, b[0], b[1], b[2]); gl.uniform3f(U.uC, c[0], c[1], c[2]);
        };
        gl.uniform1f(U.uM, rays ? 1 : 0); cols();
        let cw = 0, ch = 0, hh = 0, y0 = 100, vis = false, raf = 0, last = 0, dead = false, shown = false;
        let budget = 320000, prev = 0, since = 0, seen = 0, slow = 0, sy = -1, rc = rays || rm ? 1 : 0;
        const fit = () => {
          cw = cv.clientWidth; ch = cv.clientHeight; hh = host.offsetHeight;
          if (!cw || !ch) return;
          const sc = Math.min(1, window.devicePixelRatio || 1, 900 / cw, Math.sqrt(budget / (cw * ch)));
          const W = Math.max(2, Math.round(cw * sc)), H = Math.max(2, Math.round(ch * sc));
          if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
          gl.viewport(0, 0, W, H);
          if (rays) { y0 = parseFloat(cv.getAttribute('data-gx')) || 0.5; return; }
          const hd = host.querySelector('.cta-h');
          let top = 0, e = hd;
          while (e && e !== host) { top += e.offsetTop; e = e.offsetParent; }
          y0 = Math.max(34, (hd ? top : ch * 0.2) - (cw < 700 ? 30 : 46));
        };
        const paint = (now) => {
          if (!cw || !ch) return;
          let rise = 1;
          if (!rays && host.__sp !== undefined) { const vh = window.innerHeight || 800; rise = Math.min(1, Math.max(0, parseFloat(host.__sp) * (vh + hh) / (vh * 0.82) - 0.06)); rise = rise * rise * (3 - 2 * rise); }
          rc += (rise - rc) * (shown ? 0.12 : 0.02); rise = rc;
          gl.uniform2f(U.uR, cw, ch); gl.uniform1f(U.uS, cv.width / cw);
          gl.uniform1f(U.uT, rm ? 12 : (now / 1000) % 900);
          gl.uniform1f(U.uP, rise); gl.uniform1f(U.uY, y0);
          gl.drawArrays(gl.TRIANGLES, 0, 3);
          if (!shown) { shown = true; cv.setAttribute('data-on', ''); host.setAttribute('data-glon', ''); }
        };
        const off = () => { dead = true; cv.removeAttribute('data-on'); host.removeAttribute('data-glon'); };
        /* Rules of this loop: (1) never draw while the page is scrolling, so scrolling costs nothing extra;
           (2) governor: if the page runs under 30fps for about a second while the light is animating, draw it smaller
           once, and if that is not enough switch it off (the CSS glow takes over). Smooth beats pretty. */
        const tick = (now) => {
          raf = 0;
          if (dead || !vis || document.hidden) { prev = 0; return; }
          if (!cv.isConnected) { dead = true; return; }
          const y = window.pageYOffset, moving = sy >= 0 && Math.abs(y - sy) > 1;
          sy = y;
          if (moving && shown) { prev = 0; seen = 0; slow = 0; since = now; raf = requestAnimationFrame(tick); return; }
          if (prev && now - since > 700) {
            seen++; if (now - prev > 34) slow++;
            if (seen >= 36) {
              if (slow >= 25) { if (budget > 200000) { budget = 140000; fit(); since = now; } else { off(); return; } }
              seen = 0; slow = 0;
            }
          }
          prev = now;
          if (now - last >= 31) { last = now; paint(now); }
          raf = requestAnimationFrame(tick);
        };
        const kick = () => {
          if (dead || !vis || document.hidden) return;
          if (rm) { paint(0); return; }
          if (!raf) { prev = 0; seen = 0; slow = 0; since = performance.now(); raf = requestAnimationFrame(tick); }
        };
        const refit = () => { if (dead) return; fit(); if (vis && (shown || rm)) paint(performance.now()); };
        cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); off(); });
        fit();
        if ('ResizeObserver' in window) new ResizeObserver(refit).observe(cv); else window.addEventListener('resize', refit);
        window.addEventListener('load', refit);
        window.addEventListener('rk-theme', () => { if (dead) return; setTimeout(() => { if (dead) return; cols(); if (vis && shown) paint(performance.now()); }, 80); });
        document.addEventListener('visibilitychange', kick);
        if ('IntersectionObserver' in window) {
          new IntersectionObserver((es) => { vis = es[es.length - 1].isIntersecting; kick(); }).observe(cv);
          const pre = new IntersectionObserver((es) => { if (!es[es.length - 1].isIntersecting) return; pre.disconnect(); if (!shown && !dead) paint(performance.now()); }, { rootMargin: '300px 0px' });
          pre.observe(cv);
        } else { vis = true; kick(); }
      } catch (err) {}
    });
  }
  themeInit() {
    if (window.__rkTheme) return;
    window.__rkTheme = 1;
    const root = document.documentElement;
    document.addEventListener('click', (e) => {
      const sk = e.target && e.target.closest ? e.target.closest('.skip') : null;
      if (sk) { const c = document.getElementById('content'); if (c) { e.preventDefault(); c.focus({ preventScroll: true }); } return; }
      const b = e.target && e.target.closest ? e.target.closest('[data-theme-toggle]') : null;
      if (!b) return;
      const cur = root.getAttribute('data-theme') || 'dark';
      const next = cur === 'dark' ? 'light' : cur === 'light' ? 'gold' : 'dark';
      const say = () => { try { window.dispatchEvent(new Event('rk-theme')); } catch (err) {} };
      // Applies the look; resolves once its stylesheet is in and the page has had a moment to repaint.
      const apply = () => new Promise((res) => {
        let wait = false;
        const ok = () => { say(); setTimeout(res, 110); };
        ['light', 'gold'].forEach((k) => {
          let l = document.getElementById('themeCss-' + k);
          if (k === next && !l) {
            l = document.createElement('link');
            l.id = 'themeCss-' + k; l.rel = 'stylesheet'; l.href = (window.__themeCss || {})[k] || (k + '.css');
            wait = true;
            l.onload = ok; l.onerror = ok; setTimeout(ok, 1500);
            document.head.appendChild(l);
          }
          if (l) l.disabled = k !== next;
        });
        if (next === 'dark') root.removeAttribute('data-theme'); else root.setAttribute('data-theme', next);
        try { localStorage.setItem('rk-theme', next); } catch (err) {}
        if (!wait) ok();
      });
      const calm = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      if (!document.startViewTransition || calm || root.classList.contains('th-wipe')) { apply(); return; }
      // The new look opens as a circle from the button that was pressed.
      const r = b.getBoundingClientRect();
      const x = e.clientX || r.left + r.width / 2, y = e.clientY || r.top + r.height / 2;
      const R = Math.ceil(Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y)));
      root.classList.add('th-wipe');
      let vt = null;
      try { vt = document.startViewTransition(() => apply()); } catch (err) { root.classList.remove('th-wipe'); apply(); return; }
      vt.ready.then(() => {
        root.animate({ clipPath: ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + R + 'px at ' + x + 'px ' + y + 'px)'] },
          { duration: 640, easing: 'cubic-bezier(0.3,0.6,0.2,1)', pseudoElement: '::view-transition-new(root)' });
        // Never leave the page held by a transition: cut it off shortly after the wipe should be over.
        setTimeout(() => { try { vt.skipTransition(); } catch (err) {} end(); }, 1000);
      }).catch(() => {});
      const end = () => root.classList.remove('th-wipe');
      vt.finished.then(end, end);
      setTimeout(end, 3600);
    });
  }
  copyInit() {
    document.querySelectorAll('.copy-em').forEach((btn) => {
      if (btn.dataset.ready) return;
      btn.dataset.ready = '1';
      btn.addEventListener('click', () => {
        const v = btn.getAttribute('data-copy') || 'dznriko061@gmail.com';
        this.copyText(v, btn.getAttribute('data-msg') || 'Copied ' + v);
      });
    });
  }
  feedPopInit() {
    const root = document.getElementById('feedPop');
    if (!root || root.dataset.ready) return;
    root.dataset.ready = '1';
    const stage = root.querySelector('.fp-stage');
    const img = document.getElementById('fpImg');
    const title = document.getElementById('fpTitle');
    const sub = document.getElementById('fpSub');
    const modes = [].slice.call(root.querySelectorAll('.fp-m'));
    const picks = [].slice.call(root.querySelectorAll('.fp-pk'));
    modes.forEach((b) => b.addEventListener('click', () => {
      const m = b.getAttribute('data-mode') || 'feed';
      modes.forEach((x) => x.setAttribute('aria-selected', x === b ? 'true' : 'false'));
      if (stage) stage.setAttribute('data-mode', m);
    }));
    picks.forEach((b) => b.addEventListener('click', () => {
      picks.forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
      if (img) img.src = b.getAttribute('data-src') || img.src;
      if (title) title.textContent = b.getAttribute('data-t') || '';
      if (sub) sub.textContent = b.getAttribute('data-sub') || '';
    }));
  }
  wkRailScroll() {
    const rail = document.querySelector('.wk-rail');
    if (!rail) return;
    const links = [].slice.call(rail.querySelectorAll('a[data-spy]'));
    const line = (window.innerHeight || 800) * 0.45;
    let active = links[0];
    for (let i = 0; i < links.length; i++) {
      const target = document.getElementById(links[i].getAttribute('data-spy'));
      if (target && target.getBoundingClientRect().top <= line) active = links[i];
    }
    links.forEach((a) => {
      if (a === active) a.setAttribute('data-on', '');
      else a.removeAttribute('data-on');
    });
  }
  svcTiltInit() {
    if (!window.matchMedia || !window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const grid = document.querySelector('.cards');
    if (!grid || grid.__tiltInit) return;
    grid.__tiltInit = true;
    let active = null, raf = 0, rect = null, px = 0, py = 0;
    const apply = () => {
      raf = 0;
      if (!active || this._dead) return;
      if (!rect) rect = active.getBoundingClientRect();
      const x = (px - rect.left) / (rect.width || 1) - 0.5;
      const y = (py - rect.top) / (rect.height || 1) - 0.5;
      active.style.setProperty('--crx', (y * -7).toFixed(2) + 'deg');
      active.style.setProperty('--cry', (x * 8).toFixed(2) + 'deg');
    };
    this._onSvcTilt = (e) => {
      const c = e.target && e.target.closest ? e.target.closest('.cards .card') : null;
      if (c !== active) {
        if (active) { active.style.setProperty('--crx', '0deg'); active.style.setProperty('--cry', '0deg'); }
        active = c; rect = null;
      }
      if (!active) return;
      px = e.clientX; py = e.clientY;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    this._onSvcLeave = () => {
      if (active) { active.style.setProperty('--crx', '0deg'); active.style.setProperty('--cry', '0deg'); active = null; rect = null; }
    };
    grid.addEventListener('pointermove', this._onSvcTilt, { passive: true });
    grid.addEventListener('pointerleave', this._onSvcLeave, { passive: true });
  }
  shdStep(dir) {
    const el = this.shdEl();
    if (!el) return;
    const cards = [].slice.call(el.row.querySelectorAll('.shd-s'));
    if (!cards.length) return;
    const sh = this._shd || (this._shd = { x: 0, tx: 0, vx: 0, tilt: 0 });
    // Work from the target position (sh.tx), not sh.center, so fast repeated clicks keep stepping
    // even before the strip has slid far enough for the centre card to change.
    const mid = el.sec.clientWidth / 2 - el.row.offsetLeft;
    const xs = cards.map((c) => mid - (c.offsetLeft + c.offsetWidth / 2));
    let idx = 0;
    for (let i = 1; i < xs.length; i++) if (Math.abs(xs[i] - sh.tx) < Math.abs(xs[idx] - sh.tx)) idx = i;
    const next = Math.max(0, Math.min(cards.length - 1, idx + dir));
    const L = this.shdLimits();
    this.shdSet(Math.max(L.min, Math.min(L.max, xs[next])));
  }
  mdScroll() {
    if (this._mdRm === undefined) {
      this._mdRm = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    }
    if (this._mdRm) return;
    if (!this._mdEls) this._mdEls = [].slice.call(document.querySelectorAll('[data-md]'));
    const els = this._mdEls;
    if (!els.length) return;
    const vh = window.innerHeight || 800;
    for (let i = 0; i < els.length; i++) {
      const el = els[i];
      const r = el.getBoundingClientRect();
      if (r.bottom < -120 || r.top > vh + 120) continue;
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + Math.max(1, r.height))));
      const pv = p.toFixed(3);
      if (el.__sp !== pv) { el.__sp = pv; el.style.setProperty('--sp', pv); }
    }
  }
  mdSpotInit() {
    if (!window.matchMedia || !window.matchMedia('(pointer: fine)').matches) return;
    const root = document.querySelector('.v2');
    if (!root || root.__spotInit) return;
    root.__spotInit = true;
    const sel = '.stat, .addon-card, .qc, .shd-read, .card, .proc-tab, .kit li';
    let active = null, raf = 0, lastX = 0, lastY = 0;
    const paint = () => {
      raf = 0;
      if (!active || this._dead) return;
      const r = active.getBoundingClientRect();
      active.style.setProperty('--gx', (lastX - r.left).toFixed(1) + 'px');
      active.style.setProperty('--gy', (lastY - r.top).toFixed(1) + 'px');
    };
    this._onSpotMove = (e) => {
      const hit = e.target && e.target.closest ? e.target.closest(sel) : null;
      if (hit !== active) {
        if (active) active.removeAttribute('data-spot');
        active = hit;
        if (active) active.setAttribute('data-spot', '');
      }
      if (!active) return;
      lastX = e.clientX; lastY = e.clientY;
      if (!raf) raf = requestAnimationFrame(paint);
    };
    this._onSpotLeave = () => {
      if (active) { active.removeAttribute('data-spot'); active = null; }
    };
    root.addEventListener('pointermove', this._onSpotMove, { passive: true });
    root.addEventListener('pointerleave', this._onSpotLeave, { passive: true });
  }
  statTiltInit() {
    if (!window.matchMedia || !window.matchMedia('(pointer: fine)').matches) return;
    document.querySelectorAll('.stmt .stat').forEach((card) => {
      let raf = 0, rect = null, px = 0, py = 0;
      const apply = () => {
        raf = 0;
        if (!rect) rect = card.getBoundingClientRect();
        const x = (px - rect.left) / (rect.width || 1) - 0.5;
        const y = (py - rect.top) / (rect.height || 1) - 0.5;
        card.style.setProperty('--srx', (y * -10).toFixed(2) + 'deg');
        card.style.setProperty('--sry', (x * 10).toFixed(2) + 'deg');
      };
      card.addEventListener('pointerenter', () => { rect = null; }, { passive: true });
      card.addEventListener('pointermove', (e) => { px = e.clientX; py = e.clientY; if (!raf) raf = requestAnimationFrame(apply); }, { passive: true });
      card.addEventListener('pointerleave', () => { rect = null; card.style.setProperty('--srx', '0deg'); card.style.setProperty('--sry', '0deg'); }, { passive: true });
    });
  }
  navActiveInit() {
    const file = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
    document.querySelectorAll('.links a').forEach((a) => {
      const h = (a.getAttribute('href') || '').toLowerCase();
      if ((file === 'work.html' && (h === '#make' || h === '#work' || h === 'work.html')) ||
          (file === 'prices.html' && (h === '#services' || h === 'prices.html')) ||
          (file === 'about.html' && (h === '#process' || h === 'about.html'))) {
        a.setAttribute('aria-current', 'page');
      }
    });
  }
  aboutTiltInit() {
    const art = document.querySelector('.ab-art');
    if (!art || !window.matchMedia || !window.matchMedia('(pointer: fine)').matches) return;
    art.addEventListener('pointermove', (e) => {
      const r = art.getBoundingClientRect();
      const px = (e.clientX - r.left) / (r.width || 1) - 0.5;
      const py = (e.clientY - r.top) / (r.height || 1) - 0.5;
      art.style.setProperty('--arx', (py * -8).toFixed(2) + 'deg');
      art.style.setProperty('--ary', (px * 8).toFixed(2) + 'deg');
    }, { passive: true });
    art.addEventListener('pointerleave', () => {
      art.style.setProperty('--arx', '0deg');
      art.style.setProperty('--ary', '0deg');
    }, { passive: true });
  }
  hwParallaxInit() {
    const hw = document.querySelector('.hw');
    const wall = hw && hw.querySelector('.hw-wall');
    if (!hw || !wall || !window.matchMedia || !window.matchMedia('(pointer: fine)').matches) return;
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0, vis = true;
    const step = () => {
      raf = 0;
      if (!vis || this._dead) return;
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      hw.style.setProperty('--hx', cx.toFixed(2) + 'deg');
      hw.style.setProperty('--hy', cy.toFixed(2) + 'deg');
      if (Math.abs(tx - cx) > 0.03 || Math.abs(ty - cy) > 0.03) raf = requestAnimationFrame(step);
    };
    hw.addEventListener('pointermove', (e) => {
      if (!vis) return;
      const w = window.innerWidth || 1, h = window.innerHeight || 1;
      tx = ((e.clientX / w) - 0.5) * 6.5;
      ty = ((e.clientY / h) - 0.5) * -5;
      if (!raf) raf = requestAnimationFrame(step);
    }, { passive: true });
    if (window.IntersectionObserver) {
      new window.IntersectionObserver((es) => { vis = es[0].isIntersecting; }, { threshold: 0.05 }).observe(hw);
    }
  }
  budBuilderInit() {
    const wrap = document.querySelector('.bud-build');
    if (!wrap || wrap.dataset.ready) return;
    wrap.dataset.ready = '1';
    const chips = [].slice.call(wrap.querySelectorAll('.bud-chip'));
    const rngs = [].slice.call(wrap.querySelectorAll('.bud-rng'));
    const est = wrap.querySelector('.bud-est');
    const mail = document.querySelector('.bud-mail');
    const copyBtn = wrap.querySelector('.bud-copy');
    const getRange = () => {
      const r = rngs.find((x) => x.getAttribute('aria-pressed') === 'true');
      return r ? r.getAttribute('data-rng') : 'Flexible / Custom';
    };
    const buildSummary = () => {
      const picked = chips.filter((c) => c.getAttribute('aria-pressed') === 'true');
      const has = (l) => picked.some((c) => c.dataset.lbl === l);
      const mapArt = has('Map Key Art') || has('Portrait Key Art') || has('Lobby Background');
      const cost = (c) => {
        const l = c.dataset.lbl;
        if (l === 'Portrait Key Art' && has('Map Key Art')) return 75;
        if (l === 'A/B Version') return (has('Map Key Art') ? 60 : 0) + (has('Thumbnail') || !has('Map Key Art') ? 25 : 0);
        if (l === 'Rush') return Math.max(mapArt ? 40 : 0, has('Thumbnail') || !mapArt ? 20 : 0);
        return parseInt(c.dataset.add, 10) || 0;
      };
      const sum = picked.reduce((a, c) => a + cost(c), 0);
      const names = picked.map((c) => c.dataset.lbl).join(', ');
      return { picked, sum, names, range: getRange() };
    };
    const update = () => {
      const { picked, sum, names, range } = buildSummary();
      if (!picked.length) {
        est.textContent = 'Pick items above to build a ballpark — every price stays negotiable.';
        if (mail) mail.href = 'mailto:dznriko061@gmail.com?subject=My%20budget';
        return;
      }
      est.textContent = 'Ballpark, from $' + sum + ' (' + names + ') · Target: ' + range + ' — always open to negotiation.';
      if (mail) {
        mail.href = 'mailto:dznriko061@gmail.com?subject=' + encodeURIComponent('Budget inquiry: ' + names)
          + '&body=' + encodeURIComponent('Hi Riko,\n\nI am interested in: ' + names + ' (ballpark from $' + sum + ').\nTarget budget: ' + range + '\nDeadline / details: ');
      }
    };
    chips.forEach((c) => c.addEventListener('click', () => {
      c.setAttribute('aria-pressed', c.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
      update();
    }));
    rngs.forEach((r) => r.addEventListener('click', () => {
      rngs.forEach((x) => x.setAttribute('aria-pressed', x === r ? 'true' : 'false'));
      update();
    }));
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        const { picked, sum, names, range } = buildSummary();
        const body = picked.length
          ? 'Hi Riko! Looking to commission: ' + names + ' (ballpark from $' + sum + '). Target budget: ' + range + '. Deadline / details: '
          : 'Hi Riko! I would like to discuss a Fortnite/UEFN key art or thumbnail commission. Target budget: ' + range + '.';
        this.copyText(body, 'Brief copied. Paste it into Sky chat or an email.');
      });
    }
  }
  procStudioInit() {
    const deck = document.getElementById('procDeck');
    if (!deck || deck.dataset.ready) return;
    deck.dataset.ready = '1';
    const tabs = [].slice.call(deck.querySelectorAll('.proc-tab'));
    const box = document.getElementById('procStageBox');
    const img = document.getElementById('procStageImg');
    const title = document.getElementById('procVpTitle');
    const ctrl = document.getElementById('procVpCtrl');
    const note = document.getElementById('procVpNote');
    const coarse = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
    const STAGES = [
      {
        head: '01 · Rig & pose',
        title: 'Pass 01 · Loadouts (Composition & safe frame)',
        src: 'images/w05-loadouts-lg.webp',
        alt: 'Loadouts thumbnail by RikoDZN',
        note: 'Characters are rigged with my own Auto-Rig Pro presets and posed in Blender so the silhouette reads cleanly. Toggle the safe-frame grid above.',
        modes: [['grid', 'Safe Grid On'], ['clean', 'Clean Render']],
        def: 'grid'
      },
      {
        head: '02 · Light & render',
        title: 'Pass 02 · Entity Hunters (Interactive Key Light)',
        src: 'images/w18-entity-hunters-lg.webp',
        alt: 'Entity Hunters map key art by RikoDZN',
        note: coarse ? 'Drag sideways or tap the 3D viewport to aim the Blender key light, or tap Render Full.' : 'Move your pointer across the dark 3D viewport to aim the Blender key light, or hit Render Full.',
        modes: [['keylight', 'Key Light'], ['full', 'Render Full']],
        def: 'keylight'
      },
      {
        head: '03 · Crowds & FX',
        title: 'Pass 03 · Crowd Render (Crowd Scatter add-on)',
        src: 'images/w03-crowd-lg.webp',
        alt: 'Crowd render by RikoDZN using Crowd Scatter',
        note: 'Pull back from Hero Focus to Full Crowd Scatter — my own Blender add-on wraps crowds cleanly around the hero without clipping.',
        modes: [['hero', 'Hero Focus'], ['crowd', 'Full Crowd Scatter']],
        def: 'hero'
      },
      {
        head: '04 · Finish & text',
        title: 'Pass 04 · Best 30 Year Old (Mobile feed readability)',
        src: 'images/w04-best30-lg.webp',
        alt: 'Best 30 Year Old thumbnail by RikoDZN',
        note: 'Glow, colour and headline text go on last in Photoshop — shrink down to phone-feed size above to see how it pops on mobile.',
        modes: [['feed', 'Phone Feed Size'], ['clean', 'Full 16:9 View']],
        def: 'feed'
      }
    ];

    // Compositor-only Key Light layer (Claude's zero-repaint transform approach)
    const shade = document.createElement('span');
    shade.className = 'ps-kl-shade';
    shade.setAttribute('aria-hidden', 'true');
    shade.style.display = 'none';
    box.appendChild(shade);
    let rect = null, raf = 0, px = 0, py = 0, klOn = false;
    const applyKL = () => {
      raf = 0;
      if (!klOn) return;
      if (!rect) rect = box.getBoundingClientRect();
      const x = Math.max(0, Math.min(rect.width, px - rect.left)) - rect.width / 2;
      const y = Math.max(0, Math.min(rect.height, py - rect.top)) - rect.height / 2;
      shade.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0)';
    };
    const aimKL = (e) => { if (!klOn) return; px = e.clientX; py = e.clientY; if (!raf) raf = requestAnimationFrame(applyKL); };
    box.addEventListener('pointerenter', () => { rect = null; if (klOn) shade.style.willChange = 'transform'; }, { passive: true });
    box.addEventListener('pointerleave', () => { rect = null; shade.style.willChange = ''; }, { passive: true });
    box.addEventListener('pointerdown', aimKL, { passive: true });
    box.addEventListener('pointermove', aimKL, { passive: true });
    window.addEventListener('scroll', () => { rect = null; }, { passive: true });

    const setMode = (stageIdx, mode) => {
      box.setAttribute('data-mode', mode);
      klOn = (stageIdx === 1 && mode === 'keylight');
      shade.style.display = klOn ? 'block' : 'none';
      box.classList.toggle('ps-kl', klOn);
      if (klOn) { const pvEl = document.getElementById('procView'); if (pvEl) { pvEl.style.setProperty('--prx', '0deg'); pvEl.style.setProperty('--pry', '0deg'); } rect = null; }
      ctrl.querySelectorAll('.proc-vp-btn').forEach((b) => b.setAttribute('aria-pressed', b.dataset.m === mode ? 'true' : 'false'));
    };

    let curStage = 0;
    const selectStage = (idx) => {
      curStage = (idx + STAGES.length) % STAGES.length;
      const st = STAGES[curStage];
      tabs.forEach((t, i) => t.setAttribute('aria-selected', i === curStage ? 'true' : 'false'));
      const pv = document.getElementById('procView');
      const cam = document.getElementById('procCamTag');
      const rail = document.getElementById('procRailBar');
      const imaxH = document.getElementById('procImaxH');
      const refl = document.getElementById('procReflImg');
      if (pv) { pv.classList.remove('is-swap'); void pv.offsetWidth; pv.classList.add('is-swap'); }
      if (cam) cam.textContent = 'CAM · PASS 0' + (curStage + 1) + ' / 04';
      if (rail) rail.style.setProperty('--pp', ((curStage + 1) / STAGES.length).toFixed(2));
      if (imaxH) imaxH.textContent = st.head;
      if (refl) refl.src = st.src;
      title.textContent = st.title;
      img.src = st.src;
      img.alt = st.alt;
      note.textContent = st.note;
      ctrl.innerHTML = st.modes.map(([m, lbl]) => '<button type="button" class="proc-vp-btn" data-m="' + m + '" aria-pressed="false">' + lbl + '</button>').join('');
      ctrl.querySelectorAll('.proc-vp-btn').forEach((b) => b.addEventListener('click', () => setMode(curStage, b.dataset.m)));
      setMode(curStage, st.def);
    };
    const pPrev = document.getElementById('procPrev');
    const pNext = document.getElementById('procNext');
    if (pPrev) pPrev.addEventListener('click', () => selectStage(curStage - 1));
    if (pNext) pNext.addEventListener('click', () => selectStage(curStage + 1));

    // 3D viewport perspective tilt on desktop mouse + preload stage images when in view
    const pv = document.getElementById('procView');
    if (pv) {
      pv.addEventListener('animationend', (e) => { if (e.animationName === 'procFlip') pv.classList.remove('is-swap'); });
      pv.addEventListener('transitionend', (e) => { if (e.target === pv) rect = null; });
    }
    if (pv && window.matchMedia && window.matchMedia('(pointer: fine)').matches) {
      let tRaf = 0, tx = 0, ty = 0, pvRect = null;
      const applyTilt = () => {
        tRaf = 0;
        if (klOn) return;
        if (!pvRect) pvRect = pv.getBoundingClientRect();
        const x = (tx - pvRect.left) / (pvRect.width || 1) - 0.5;
        const y = (ty - pvRect.top) / (pvRect.height || 1) - 0.5;
        pv.style.setProperty('--prx', (y * -6).toFixed(2) + 'deg');
        pv.style.setProperty('--pry', (x * 6).toFixed(2) + 'deg');
      };
      pv.addEventListener('pointerenter', () => { pvRect = null; }, { passive: true });
      pv.addEventListener('pointermove', (e) => {
        if (klOn) return;
        tx = e.clientX; ty = e.clientY;
        if (!tRaf) tRaf = requestAnimationFrame(applyTilt);
      }, { passive: true });
      pv.addEventListener('pointerleave', () => { pvRect = null; pv.style.setProperty('--prx', '0deg'); pv.style.setProperty('--pry', '0deg'); }, { passive: true });
      window.addEventListener('scroll', () => { pvRect = null; }, { passive: true });
    }
    if (window.IntersectionObserver) {
      let pre = false;
      new window.IntersectionObserver((es) => {
        if (!pre && es[0].isIntersecting) { pre = true; STAGES.forEach((s) => { const im = new Image(); im.src = s.src; }); }
      }, { rootMargin: '200px 0px' }).observe(deck);
    }

    tabs.forEach((t, i) => t.addEventListener('click', () => selectStage(i)));
    selectStage(0);
  }
  ldInit() {
    const el = document.querySelector('.ld');
    if (!el || window.getComputedStyle(el).display === 'none') return;
    // Skip only when returning to Home from another internal page (work/prices/about) so direct loads & reloads show the 3D tunnel.
    try {
      const ref = document.referrer || '';
      let nav = '';
      try { const ne = performance.getEntriesByType && performance.getEntriesByType('navigation')[0]; nav = ne ? ne.type : ''; } catch (e2) {}
      if (nav !== 'reload' && ref &&ref.indexOf(location.origin) === 0 && /\/(work|prices|about)\.html/i.test(ref)) {
        el.setAttribute('data-ld', 'done');
        const hw = document.querySelector('.hw');
        if (hw) hw.removeAttribute('data-wait');
        return;
      }
    } catch (err) {}
    const v2 = document.querySelector('.v2');
    if (v2) v2.setAttribute('data-ld-on', '');
    const t0 = performance.now();
    const MIN = 1150, MAX = 2200;
    const imgs = [].slice.call(document.querySelectorAll('.hw-first img'));
    // aligned = the hero wordmark was on screen at least once, so the loader word is locked onto it.
    // `follow` (used once the loader is flying out) keeps tracking it even after a wheel/touch skip scrolled the page,
    // so the fading loader word never sits as a ghost where the hero used to be.
    let aligned = false;
    const align = (follow) => {
      try {
        const mk = document.querySelector('.hw-mk');
        const lw = el.querySelector('.ld-word.o');
        const vh = window.innerHeight || 800;
        if (mk && ((window.scrollY || 0) < 40 || (follow && aligned))) {
          const r = mk.getBoundingClientRect();
          if (r.height > 10 && ((follow && aligned) || (r.top > -40 && r.bottom < vh + 40))) {
            const cy = r.top + r.height / 2;
            el.style.setProperty('--ld-y', cy.toFixed(1) + 'px');
            aligned = true;
          }
          if (lw && lw.offsetWidth > 10 && r.width > 10) {
            const sx = Math.max(0.92, Math.min(1.08, r.width / lw.offsetWidth));
            el.style.setProperty('--ld-sx', sx.toFixed(4));
          }
        }
      } catch (e) {}
    };
    align();
    this._ldAlign = () => align();
    window.addEventListener('resize', this._ldAlign, { passive: true });
    this._ldFollow = () => align(true);
    let fontsOk = !document.fonts;
    try { if (document.fonts) document.fonts.ready.then(() => { fontsOk = true; align(); }); } catch (err) { fontsOk = true; }
    const n = el.querySelector('.ld-n');
    const ps = el.querySelector('.ld-pass');
    const PASS = ['Rig & pose', 'Light & render', 'Crowds & FX', 'Finish & text'];
    let shown = 0, done = false;
    const finish = () => {
      if (done) return;
      done = true;
      align();
      el.style.setProperty('--lp', '1');
      if (n) n.textContent = '100';
      if (ps) ps.textContent = PASS[3];
      window.removeEventListener('resize', this._ldAlign);
      this._ldOut = setTimeout(() => {
        align(true);
        el.setAttribute('data-ld', 'out');
        if (v2) v2.removeAttribute('data-ld-on');
        window.addEventListener('scroll', this._ldFollow, { passive: true });
        this._ldDone = setTimeout(() => {
          window.removeEventListener('scroll', this._ldFollow);
          el.setAttribute('data-ld', 'done');
        }, 1050);
      }, 120);
      ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((ev) => window.removeEventListener(ev, this._ldSkip));
      try { window.removeEventListener('pointermove', this._ldPar); } catch (err) {}
    };
    this._ldSkip = () => finish();
    this._ldPar = (e) => {
      const w = window.innerWidth || 1, h = window.innerHeight || 1;
      el.style.setProperty('--px', ((e.clientX / w) - 0.5).toFixed(3));
      el.style.setProperty('--py', ((e.clientY / h) - 0.5).toFixed(3));
    };
    try { window.addEventListener('pointermove', this._ldPar, { passive: true }); } catch (err) {}
    if (!window.matchMedia || !window.matchMedia('(pointer:fine)').matches) {
      const t1 = performance.now();
      const drift = (now) => { if (done || this._dead) return; const k = (now - t1) / 1000; el.style.setProperty('--px', (Math.sin(k * 0.9) * 0.16).toFixed(3)); el.style.setProperty('--py', (Math.cos(k * 0.7) * 0.12).toFixed(3)); requestAnimationFrame(drift); };
      requestAnimationFrame(drift);
    }
    ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((ev) => window.addEventListener(ev, this._ldSkip, { passive: true }));
    let psT = PASS[0], psAt = -1e6;
    const GLY = 'ABCDEFGHKLMNPRSTVXYZ0123456789#/+';
    const tick = (now) => {
      if (done || this._dead) return;
      const el2 = now - t0;
      const loaded = imgs.length ? imgs.filter((i) => i.complete && i.naturalWidth > 0).length / imgs.length : 1;
      const ready = (fontsOk ? 0.35 : 0) + loaded * 0.65;
      const timeP = Math.min(1, el2 / MIN);
      const target = Math.min(timeP, 0.14 + ready * 0.86, el2 >= MAX ? 1 : 0.999);
      shown += (target - shown) * 0.16;
      if (el2 >= MAX || (timeP >= 1 && ready >= 1 && shown > 0.985)) { finish(); return; }
      el.style.setProperty('--lp', shown.toFixed(4));
      if (n) n.textContent = String(Math.round(shown * 100)).padStart(3, '0');
      if (ps) {
        const pt = PASS[Math.max(0, Math.min(3, Math.floor(shown * 4) || 0))];
        if (pt !== psT) { psT = pt; psAt = now; }
        const k = Math.floor((now - psAt) / 20);  // one more letter settles every 20ms
        let out = pt;
        if (k < pt.length) { out = pt.slice(0, k); for (let i = k; i < pt.length; i++) out += pt[i] === ' ' ? ' ' : GLY[(Math.random() * GLY.length) | 0]; }
        if (ps.textContent !== out) ps.textContent = out;
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  visInit() {
    if (!window.IntersectionObserver) return;
    this._visIO = new window.IntersectionObserver((ents) => {
      ents.forEach((en) => {
        const el = en.target;
        if (en.isIntersecting) { el.setAttribute('data-vis', ''); this.visResume(el); }
        else { el.removeAttribute('data-vis'); this.visPark(el); }
      });
    }, { rootMargin: '120px 0px 120px 0px' });
    document.querySelectorAll('.v2 > section, .v2 > footer, .v2 > .tapes, .v2 .chs > .ch').forEach((el) => this._visIO.observe(el));
    this.setState({ pv: true });
  }
  // Looping effects off screen still cost GPU memory and compositing, so they
  // are stopped (not paused) and restarted when their section comes back.
  // One-shot reveals are left alone so they always finish.
  visPark(el) {
    if (!el.getAnimations) return;
    const parked = this._parked || (this._parked = new Map());
    const list = parked.get(el) || [];
    el.getAnimations({ subtree: true }).forEach((a) => {
      try {
        if (a.effect && a.effect.getTiming().iterations > 1 && a.playState !== 'idle' && a.playState !== 'finished') { a.cancel(); list.push(a); }
      } catch (err) {}
    });
    parked.set(el, list);
  }
  visResume(el) {
    const parked = this._parked;
    const list = parked && parked.get(el);
    if (!list || !list.length) return;
    const keep = [];
    list.forEach((a) => {
      const t = a.effect && a.effect.target;
      const ch = t && t.closest ? t.closest('.ch') : null;
      if (ch && ch !== el && !ch.hasAttribute('data-vis')) { const l2 = parked.get(ch) || []; l2.push(a); parked.set(ch, l2); return; }
      try { a.play(); } catch (err) {}
    });
    parked.set(el, keep);
  }
  motionInit() {
    const win = window;
    if (!win.IntersectionObserver) return;
    if (win.matchMedia && win.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    this._moIO = new win.IntersectionObserver((ents) => {
      ents.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.setAttribute('data-in', '');
        if (en.target.classList.contains('scr')) { try { this.scramble(en.target); } catch (err) {} }
        if (this._moIO) this._moIO.unobserve(en.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    this.motionScan();
    this.setState({ mo: true });
  }
  motionScan() {
    const io = this._moIO;
    if (!io) return;
    const els = document.querySelectorAll('.v2 .rv:not([data-in]), .v2 .rv-h:not([data-in]), .v2 .rv-t:not([data-in]), .v2 .rv-i:not([data-in]), .v2 .rv-s:not([data-in]), .v2 .rv-g:not([data-in]), .v2 .fw:not([data-in]), .v2 .scr:not([data-in])');
    for (let i = 0; i < els.length; i++) {
      const el = els[i];
      if (el.__mo) continue;
      el.__mo = true;
      io.observe(el);
    }
  }
  componentDidUpdate() {
    if (super.componentDidUpdate) super.componentDidUpdate.apply(this, arguments);
    if (!this._moIO || this._moScanT) return;
    this._moScanT = setTimeout(() => { this._moScanT = 0; this.motionScan(); }, 60);
  }
  svcInit() {
    const win = window;
    const el = document.querySelector('.cards');
    if (!el || !win.IntersectionObserver) return;
    if (win.matchMedia && win.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (el.getBoundingClientRect().top < (win.innerHeight || 800) * 1.15) {
      this.setState({ svcArm: true, svcIn: true });
      return;
    }
    this.setState({ svcArm: true });
    this._svcIO = new win.IntersectionObserver((ents) => {
      if (!ents.some((en) => en.isIntersecting)) return;
      if (this._svcIO) { this._svcIO.disconnect(); this._svcIO = null; }
      this.setState({ svcIn: true });
    }, { threshold: 0.01 });
    this._svcIO.observe(el);
  }
  pageScroller(from) {
    let el = from ? from.parentElement : null;
    while (el && el !== document.body && el !== document.documentElement) {
      const oy = window.getComputedStyle(el).overflowY;
      if ((oy === 'auto' || oy === 'scroll') && el.scrollHeight > el.clientHeight + 2) return el;
      el = el.parentElement;
    }
    return document.scrollingElement || document.documentElement;
  }
  anchorGo(e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const a = e.target && e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!a) return;
    const id = (a.getAttribute('href') || '').slice(1);
    const el = id ? document.getElementById(id) : null;
    if (!el) return;
    e.preventDefault();
    this.scrollToEl(el, id);
  }
  scrollToEl(el, id) {
    const sc = this.pageScroller(el);
    const root = sc === document.scrollingElement || sc === document.documentElement;
    const y = Math.max(0, el.getBoundingClientRect().top - (root ? 0 : sc.getBoundingClientRect().top) + sc.scrollTop);
    const rm = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    try { sc.scrollTo({ top: id === 'top' ? 0 : y, behavior: rm ? 'auto' : 'smooth' }); } catch (err) { sc.scrollTop = id === 'top' ? 0 : y; }
  }
  // Home screen: full-screen rotation of the best pieces with a "Now showing" index.
  // Active state lives in data attributes (not template classes) so re-renders keep it.
  hsInit() {
    const hs = document.querySelector('.hw');
    if (!hs || hs.__init) return;
    hs.__init = true;
    this._hsEl = hs;
    const pause = (v) => { if (v) hs.setAttribute('data-paused', ''); else hs.removeAttribute('data-paused'); };
    // A few tiles light up at a time so the eye keeps catching different pieces.
    const tiles = [].slice.call(hs.querySelectorAll('.hw-tile'));
    const rmq = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    if (tiles.length && !rmq) {
      const vw = window.innerWidth, vh = window.innerHeight;
      this._hwLit = setInterval(() => {
        if (hs.hasAttribute('data-paused') || hs.hasAttribute('data-wait') || document.hidden) return;
        let litNow = 0;
        for (let tries = 0; tries < 10 && litNow < 2; tries++) {
          const t = tiles[Math.floor(Math.random() * tiles.length)];
          const r = t.getBoundingClientRect();
          if (r.right < 0 || r.left > vw || r.bottom < 0 || r.top > vh || t.hasAttribute('data-lit')) continue;
          t.setAttribute('data-lit', '');
          setTimeout(() => t.removeAttribute('data-lit'), 2800);
          litNow++;
        }
      }, 520);
    }
    try {
      new window.IntersectionObserver((es) => es.forEach((e) => pause(!e.isIntersecting))).observe(hs);
      document.addEventListener('visibilitychange', () => pause(document.hidden));
    } catch (err) {}
    // Hold the entrance until the loading animation flies out (only if it is playing).
    const rm = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const ld = document.querySelector('.ld');
    const ldOn = ld && window.getComputedStyle(ld).display !== 'none' && !ld.getAttribute('data-ld');
    if (ldOn && !rm) {
      hs.setAttribute('data-wait', '');
      const start = () => hs.removeAttribute('data-wait');
      const mo = new MutationObserver(() => { if (ld.getAttribute('data-ld')) { mo.disconnect(); start(); } });
      mo.observe(ld, { attributes: true, attributeFilter: ['data-ld'] });
      setTimeout(() => { mo.disconnect(); start(); }, 6600);
    }
  }
  ziOrigin(mask, word, ii) {
    const fst = document.fonts ? document.fonts.status : 'loaded';
    const key = word.offsetLeft + ':' + ii.offsetLeft + ':' + ii.offsetWidth + ':' + ii.offsetHeight + ':' + fst;
    if (this._zKey === key) return;
    this._zKey = key;
    let cx = ii.offsetWidth * 0.5;
    let cy = ii.offsetHeight * 0.52;
    try {
      const cs = window.getComputedStyle(ii);
      const g = document.createElement('canvas').getContext('2d');
      g.font = cs.fontStyle + ' ' + cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily;
      if ('fontStretch' in g) g.fontStretch = 'extra-expanded';
      const m = g.measureText('I');
      if (m.actualBoundingBoxRight > 0 && m.fontBoundingBoxAscent > 0) {
        cx = (m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2;
        const base = (ii.offsetHeight - (m.fontBoundingBoxAscent + m.fontBoundingBoxDescent)) / 2 + m.fontBoundingBoxAscent;
        cy = base - (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2;
        this._zBase = ii.offsetTop + base;
      }
    } catch (err) {}
    this._zo = [word.offsetLeft + ii.offsetLeft + cx, word.offsetTop + ii.offsetTop + cy, mask.offsetWidth, mask.offsetHeight];
    this._zFont = parseFloat(window.getComputedStyle(word).fontSize) || 60;
    mask.style.setProperty('--zox', this._zo[0].toFixed(1) + 'px');
    mask.style.setProperty('--zoy', this._zo[1].toFixed(1) + 'px');
  }

  ziMirror() {
    const stage = document.querySelector('.zi-stage');
    if (!stage || !(this.state && this.state.zo)) return;
    const rf = stage.querySelector('.zi-rf2'), word = stage.querySelector('.zi-word'), ii = stage.querySelector('.zi-i'), img = stage.querySelector('.zi-img');
    if (!rf || !word || !ii || !img || !img.naturalWidth) return;
    const W = stage.clientWidth, H = stage.clientHeight;
    const sr = stage.getBoundingClientRect(), R = img.getBoundingClientRect();
    const k = R.width / W;
    const c = Math.max(W / img.naturalWidth, H / img.naturalHeight);
    const iw = img.naturalWidth * c, ih = img.naturalHeight * c;
    const op = (window.getComputedStyle(img).objectPosition || '50% 40%').split(' ');
    const ox = parseFloat(op[0]) / 100 || 0.5, oy = parseFloat(op[1]) / 100 || 0.4;
    const L = R.left - sr.left + (W - iw) * ox * k, T = R.top - sr.top + (H - ih) * oy * k;
    const x0 = word.offsetLeft, y0 = word.offsetTop, h = word.offsetHeight;
    const base = this._zBase != null ? this._zBase : h * 0.8;
    const axis = y0 + base + h * 0.012;
    const top = 2 * axis - y0 - h;
    const st = rf.style;
    if (!this._rfImg || this._rfImg !== img.currentSrc) { this._rfImg = img.currentSrc || img.src; st.setProperty('--rimg', 'url("' + this._rfImg + '")'); }
    st.setProperty('--rx', x0.toFixed(1) + 'px');
    st.setProperty('--ry', top.toFixed(1) + 'px');
    st.setProperty('--rbs', (iw * k).toFixed(1) + 'px ' + (ih * k).toFixed(1) + 'px');
    st.setProperty('--rbp', (L - x0).toFixed(1) + 'px ' + (T - y0).toFixed(1) + 'px');
    stage.style.setProperty('--rfl', axis.toFixed(1) + 'px');
    stage.setAttribute('data-rf', '');
  }
  ziRefresh() {
    try { this.ziMirror(); } catch (err) {}
    if (!this._tcT) {
      this._tcT = setInterval(() => {
        if (this._dead) return;
        if ((this._zp || 0) > 0.12 || document.hidden) return;
        const el = this._tcEl || (this._tcEl = document.querySelector('.zi-tc'));
        if (!el) return;
        if (!this._tc0) this._tc0 = performance.now();
        const f = Math.floor((performance.now() - this._tc0) / 1000 * 24);
        const pad = (v) => String(v).padStart(2, '0');
        el.textContent = pad(Math.floor(f / 86400)) + ':' + pad(Math.floor(f / 1440) % 60) + ':' + pad(Math.floor(f / 24) % 60) + ':' + pad(f % 24);
      }, 84);
    }
    const img = document.querySelector('.zi-img');
    if (img && !img.__rf) { img.__rf = true; img.addEventListener('load', () => { try { this.ziMirror(); } catch (err) {} }); }
  }
  ziMirrorLoop() {
    if (this._dead || this._rfRaf) return;
    const tick = () => {
      this._rfRaf = 0;
      if (this._dead) return;
      const p = this._zp || 0;
      if (p < 0.12 && !document.hidden) {
        try { this.ziMirror(); } catch (err) {}
        try {
          if (!this._tcEl) { this._tcEl = document.querySelector('.zi-tc'); this._tc0 = performance.now(); }
          if (this._tcEl) {
            const ms = performance.now() - this._tc0, f = Math.floor(ms / 1000 * 24);
            const pad = (v) => String(v).padStart(2, '0');
            this._tcEl.textContent = pad(Math.floor(f / 86400)) + ':' + pad(Math.floor(f / 1440) % 60) + ':' + pad(Math.floor(f / 24) % 60) + ':' + pad(f % 24);
          }
        } catch (err) {}
      }
      this._rfRaf = requestAnimationFrame(tick);
    };
    this._rfRaf = requestAnimationFrame(tick);
  }
  shdEl() {
    const sec = document.querySelector('.shd');
    const row = sec && sec.querySelector('.shd-row');
    return sec && row ? { sec: sec, row: row } : null;
  }
  shdLimits() {
    const el = this.shdEl();
    if (!el) return { min: 0, max: 0 };
    const vw = el.sec.clientWidth, rw = el.row.scrollWidth;
    const base = el.row.offsetLeft;
    // Let every card reach the centre (first card centred = max, last card centred = min), so the
    // readout, Inspect button and N / 11 counter can show all pieces, not just the middle few.
    const all = el.row.querySelectorAll('.shd-s');
    const first = all[0], last = all[all.length - 1];
    if (first && last && first !== last && first.offsetWidth) {
      const mid = vw / 2 - base;
      return { min: mid - (last.offsetLeft + last.offsetWidth / 2), max: mid - (first.offsetLeft + first.offsetWidth / 2) };
    }
    const pad = Math.min(80, vw * 0.06);
    if (rw <= vw) return { min: (vw - rw) / 2 - base, max: (vw - rw) / 2 - base };
    return { min: vw - rw - base - pad, max: -base + pad };
  }
  shdSet(x, now) {
    const el = this.shdEl();
    if (!el) return;
    const sh = this._shd || (this._shd = { x: 0, tx: 0, tilt: 0, raf: 0, init: false });
    sh.tx = x;
    if (now) sh.x = x;
    if (!isFinite(sh.tilt)) sh.tilt = 0;
    if (sh.raf) return;
    // Measure card centres ONCE per motion burst (relative to the applied --sx), then pick the centre card with
    // plain arithmetic each frame. Measuring every frame after writing --sx forced a sync layout per frame.
    const applied = parseFloat(el.row.style.getPropertyValue('--sx')) || 0;
    const base = [].slice.call(el.row.querySelectorAll('.shd-s')).map((c) => {
      const r = c.getBoundingClientRect();
      return { c: c, cx: r.left + r.width / 2 - applied };
    });
    const markCenter = () => {
      const mid = (window.innerWidth || 1000) / 2;
      let best = null, bestD = 1e9;
      for (let i = 0; i < base.length; i++) {
        const d = Math.abs(base[i].cx + sh.x - mid);
        if (d < bestD) { bestD = d; best = base[i].c; }
      }
      if (best === sh.center) return;
      if (sh.center) sh.center.removeAttribute('data-center');
      if (best) best.setAttribute('data-center', '');
      sh.center = best;
      if (best) {
        const col = best.getAttribute('data-col');
        if (col) el.sec.style.setProperty('--shd-c', col);
        const rd = el.sec.querySelector('.shd-read');
        if (rd) {
          const nm = best.querySelector('.shd-cap b');
          const ct = best.querySelector('.shd-cap i');
          const rt = rd.querySelector('.shd-rt');
          const rp = rd.querySelector('.shd-rp');
          const ix = rd.querySelector('.shd-idx');
          const catTxt = ct ? ct.textContent.trim() : 'Key art';
          const priceTxt = /thumb/i.test(catTxt) ? 'From $40' : (/wall|render|lobby/i.test(catTxt) ? 'From $75' : 'From $125');
          if (rt && nm) rt.textContent = nm.textContent.trim();
          if (rp) rp.textContent = catTxt + ' · ' + priceTxt + ' · Negotiable';
          const pos = base.findIndex((b) => b.c === best);
          if (ix && pos >= 0) ix.textContent = String(pos + 1).padStart(2, '0') + ' / ' + String(base.length).padStart(2, '0');
          const insp = rd.querySelector('.shd-inspect');
          if (insp) insp.onclick = () => best.click();
        }
      }
    };
    const tick = () => {
      sh.raf = 0;
      if (this._dead) return;
      const L = this.shdLimits();
      if (!sh.drag) {
        if (sh.tx < L.min) sh.tx += (L.min - sh.tx) * 0.2;
        if (sh.tx > L.max) sh.tx += (L.max - sh.tx) * 0.2;
      }
      const prev = sh.x;
      sh.x += (sh.tx - sh.x) * (sh.drag ? 0.5 : 0.12);
      const targetTilt = Math.max(-10, Math.min(10, (sh.x - prev) * 0.45));
      sh.tilt += (targetTilt - sh.tilt) * 0.18;
      el.row.style.setProperty('--sx', sh.x.toFixed(1) + 'px');
      el.sec.style.setProperty('--sx', sh.x.toFixed(1) + 'px');
      el.row.style.setProperty('--tilt', (Math.abs(sh.tilt) < 0.05 ? 0 : sh.tilt).toFixed(2) + 'deg');
      markCenter();
      if (Math.abs(sh.tx - sh.x) > 0.3 || Math.abs(sh.tilt) > 0.08 || sh.drag) sh.raf = requestAnimationFrame(tick);
    };
    sh.raf = requestAnimationFrame(tick);
  }
  shdCenter() {
    const sh = this._shd || (this._shd = { x: 0, tx: 0, raf: 0 });
    const L = this.shdLimits();
    if (!sh.init && L.max > L.min - 1) { sh.init = true; this.shdSet((L.min + L.max) / 2, true); }
  }
  shdDown(e) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const sh = this._shd || (this._shd = { x: 0, tx: 0, raf: 0 });
    sh.d = { id: e.pointerId, x0: e.clientX, y0: e.clientY, sx: sh.tx, last: e.clientX, t: performance.now(), v: 0, on: false };
    this._shdMoved = false;
  }
  shdMove(e) {
    const sh = this._shd;
    const d = sh && sh.d;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x0, dy = e.clientY - d.y0;
    if (!d.on) {
      if (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(dy)) { if (Math.abs(dy) > 10) sh.d = null; return; }
      d.on = true; sh.drag = true; this._shdMoved = true;
      try { e.currentTarget.setPointerCapture(e.pointerId); } catch (err) {}
      e.currentTarget.setAttribute('data-drag', '');
    }
    const now = performance.now();
    const dt = Math.max(1, now - d.t);
    d.v = d.v * 0.6 + ((e.clientX - d.last) / dt) * 0.4;
    d.last = e.clientX; d.t = now;
    const L = this.shdLimits();
    let x = d.sx + dx;
    if (x > L.max) x = L.max + (x - L.max) * 0.35;
    if (x < L.min) x = L.min + (x - L.min) * 0.35;
    this.shdSet(x);
  }
  shdUp(e) {
    const sh = this._shd;
    const d = sh && sh.d;
    if (!d || d.id !== e.pointerId) return;
    sh.d = null;
    if (!d.on) return;
    sh.drag = false;
    e.currentTarget.removeAttribute('data-drag');
    const L = this.shdLimits();
    const x = Math.max(L.min, Math.min(L.max, sh.tx + d.v * 320));
    this.shdSet(x);
  }
  shdWheel(e) {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || !e.target || !e.target.closest || !e.target.closest('.shd')) return;
    e.preventDefault();
    const sh = this._shd || (this._shd = { x: 0, tx: 0, raf: 0 });
    const L = this.shdLimits();
    this.shdSet(Math.max(L.min, Math.min(L.max, sh.tx - e.deltaX)));
  }
  ziScroll() {
    const doc = document;
    const vh = window.innerHeight || 800;
    const zo = !!(this.state && this.state.zo);
    const stage = this._ziStage || (this._ziStage = doc.querySelector('.zi-stage'));
    const chs = this._chEls || (this._chEls = [].slice.call(doc.querySelectorAll('.ch')));
    const rects = chs.map((el) => el.getBoundingClientRect());
    if (stage && zo) {
      const pin = stage.parentNode;
      const r = pin.getBoundingClientRect();
      const total = Math.max(1, r.height - stage.offsetHeight);
      const p = Math.min(1, Math.max(0, -r.top / total));
      if (p !== this._zpW) {
        this._zpW = p;
        this._zp = p;
        // GPU hint only while the zoom is moving; dropping it at rest lets the
        // browser redraw the word at its current size instead of holding a giant copy.
        if (!stage.hasAttribute('data-zooming')) stage.setAttribute('data-zooming', '');
        clearTimeout(this._zoomT);
        this._zoomT = setTimeout(() => stage.removeAttribute('data-zooming'), 220);
        const mask = stage.querySelector('.zi-mask');
        const word = stage.querySelector('.zi-word');
        const ii = stage.querySelector('.zi-i');
        if (mask && word && ii && (!this._zo || !this._zf || this._zf < 1.002)) this.ziOrigin(mask, word, ii);
        const z = Math.min(1, p / 0.7);
        const ez = z * z * (3 - 2 * z);
        const st = stage.style;
        const zs = Math.exp(ez * Math.log(70));
        const zo0 = this._zo;
        if (zo0 && mask) {
          const pull = Math.min(1, ez * 1.6);
          const tx = (zo0[2] / 2 - zo0[0]) * pull, ty = (zo0[3] / 2 - zo0[1]) * pull;
          // Text grows zs times around the overlay centre; shift it so the "I" stays
          // where a zs-times magnification around the "I" would put it.
          const cx = zo0[2] / 2, cy = zo0[3] / 2;
          // Browsers cap text at about 10,000px, so the text grows up to just
          // under that and the rest of the zoom is a scale around the "I".
          const zf = Math.min(zs, 8000 / (this._zFont || 60));
          const dx = (1 - zf) * (zo0[0] - cx) + tx, dy = (1 - zf) * (zo0[1] - cy) + ty;
          st.setProperty('--zmx', dx.toFixed(2) + 'px');
          st.setProperty('--zmy', dy.toFixed(2) + 'px');
          st.setProperty('--zmk', (zs / zf).toFixed(4));
          st.setProperty('--zqx', (zo0[0] + tx - dx).toFixed(2) + 'px');
          st.setProperty('--zqy', (zo0[1] + ty - dy).toFixed(2) + 'px');
          this._zf = zf;
        } else this._zf = zs;
        const deep = zs > 1.01;
        if (deep !== !!this._zDeep) { this._zDeep = deep; if (deep) stage.setAttribute('data-deep', ''); else stage.removeAttribute('data-deep'); }
        st.setProperty('--zf', this._zf.toFixed(4));
        st.setProperty('--zmo', Math.min(1, Math.max(0, (1 - z) / 0.12)).toFixed(3));
        st.setProperty('--zi', (1.32 - ez * 0.28 - Math.max(0, p - 0.7) * 0.06).toFixed(4));
        st.setProperty('--zco', Math.max(0, 1 - p / 0.08).toFixed(3));
        const u = Math.min(1, Math.max(0, (p - 0.66) / 0.2));
        st.setProperty('--zu', (u * u * (3 - 2 * u)).toFixed(3));
        if (u > 0.2) stage.setAttribute('data-ui', ''); else stage.removeAttribute('data-ui');
      }
    }
    const cache = this._chV || (this._chV = []);
    for (let i = 0; i < chs.length; i++) {
      const el = chs[i], r = rects[i];
      if (r.bottom < -50 || r.top > vh + 50) continue;
      const cp = Math.min(1, Math.max(0, (vh - r.top) / vh));
      const cpe = 1 - Math.pow(1 - cp, 3);
      const span = Math.max(1, r.height - vh);
      const cq = zo ? Math.min(1, Math.max(0, -r.top / span)) : 0;
      const cu = Math.min(1, Math.max(0, (cp - 0.55) / 0.35));
      const lbIn = Math.min(1, Math.max(0, (cp - 0.92) / 0.08));
      const lb = zo ? lbIn : 0;
      const bk = zo && i < chs.length - 1 ? Math.min(1, Math.max(0, (cq - 0.8) / 0.2)) : 0;
      const v = [cpe.toFixed(3), cq.toFixed(3), (cu * cu * (3 - 2 * cu)).toFixed(3), (lb * lb * (3 - 2 * lb)).toFixed(3), bk.toFixed(3)];
      const old = cache[i] || [];
      const names = ['--cp', '--cq', '--cu', '--lb', '--blk'];
      for (let k = 0; k < 5; k++) if (old[k] !== v[k]) el.style.setProperty(names[k], v[k]);
      cache[i] = v;
      const full = cpe >= 0.999;
      if (full !== !!el.__full) { el.__full = full; if (full) el.setAttribute('data-full', ''); else el.removeAttribute('data-full'); }
    }
  }
  navScroll() {
    const hsEl = this._hsEl;
    if (hsEl) {
      const hp = Math.min(1, Math.max(0, window.scrollY / Math.max(1, window.innerHeight)));
      if (hp !== this._hsP && (hp < 1 || this._hsP !== 1)) { this._hsP = hp; hsEl.style.setProperty('--hp', hp.toFixed(3)); }
    }
    if (!this._hasEnd && this._onRest) this.wkRestSoon();
    if (this._navRaf) return;
    this._navRaf = requestAnimationFrame(() => {
      this._navRaf = 0;
      try { this.mdScroll(); } catch (err) {}
      try { this.wkRailScroll(); } catch (err) {}
      this.cvScroll();
      try { this.ziScroll(); } catch (err) {}
      if ((this._zp || 0) < 0.12) { try { this.ziMirror(); } catch (err) {} }
      try { this.shdCenter(); } catch (err) {}
      this.wkKick();
      if (this._wkTried && !this._wk) this.wkNoGl();
      const top = document.getElementById('top');
      if (!top) return;
      const mini = top.getBoundingClientRect().top < -120;
      const line = (window.innerHeight || 800) * 0.4;
      let sec = 'Intro';
      const secs = this._secs || [];
      for (let i = 0; i < secs.length; i++) {
        const el = document.getElementById(secs[i][0]);
        if (el && el.getBoundingClientRect().top < line) sec = secs[i][1];
      }
      const s = this.state || {};
      if (!!s.mini !== mini || (s.sec || 'Intro') !== sec) this.setState({ mini: mini, sec: sec });
    });
  }
  componentWillUnmount() {
    if (super.componentWillUnmount) super.componentWillUnmount();
    if (this._onScroll) {
      try {
        document.removeEventListener('scroll', this._onScroll, { capture: true });
        window.removeEventListener('resize', this._onScroll);
      } catch (err) {}
    }
    if (this._navRaf) cancelAnimationFrame(this._navRaf);
    this._dead = true;
    if (this._cvT) clearTimeout(this._cvT);
    if (this._cvRt) clearTimeout(this._cvRt);
    if (this._toastT) clearTimeout(this._toastT);
    if (this._svcIO) { this._svcIO.disconnect(); this._svcIO = null; }
    if (this._moIO) { this._moIO.disconnect(); this._moIO = null; }
    if (this._visIO) { this._visIO.disconnect(); this._visIO = null; }
    if (this._ziT) clearTimeout(this._ziT);
    try {
      if (this._onWheel) window.removeEventListener('wheel', this._onWheel);
      if (this._onTStep) ['touchstart', 'touchmove', 'touchend'].forEach((n) => window.removeEventListener(n, this._onTStep));
      if (this._wkIO) this._wkIO.disconnect();
      if (this._onAnEnd) document.removeEventListener('animationend', this._onAnEnd, true);
    } catch (err) {}
    if (this._rfRaf) cancelAnimationFrame(this._rfRaf);
    if (this._tcT) clearInterval(this._tcT);
    if (this._ldOut) clearTimeout(this._ldOut);
    if (this._ldDone) clearTimeout(this._ldDone);
    if (this._ldSkip) ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((ev) => window.removeEventListener(ev, this._ldSkip));
    if (this._ldAlign) window.removeEventListener('resize', this._ldAlign);
    if (this._ldFollow) window.removeEventListener('scroll', this._ldFollow);
    try {
      const root = document.querySelector('.v2');
      if (root) {
        root.removeAttribute('data-ld-on');
        if (this._onSpotMove) root.removeEventListener('pointermove', this._onSpotMove);
        if (this._onSpotLeave) root.removeEventListener('pointerleave', this._onSpotLeave);
      }
      const grid = document.querySelector('.cards');
      if (grid) {
        if (this._onSvcTilt) grid.removeEventListener('pointermove', this._onSvcTilt);
        if (this._onSvcLeave) grid.removeEventListener('pointerleave', this._onSvcLeave);
      }
    } catch (e) {}
    if (this._moScanT) clearTimeout(this._moScanT);
    if (this._wkRestT) clearTimeout(this._wkRestT);
    try {
      if (this._onRest) document.removeEventListener('scrollend', this._onRest, { capture: true });
      if (this._onTouch) ['touchstart', 'touchend', 'touchcancel'].forEach((n) => document.removeEventListener(n, this._onTouch, { capture: true }));
    } catch (err) {}
    if (this._onAnchor) {
      try { document.removeEventListener('click', this._onAnchor); } catch (err) {}
    }
    if (this._wkT) clearTimeout(this._wkT);
    if (this._wkRt) clearTimeout(this._wkRt);
    if (this._onVis) {
      try { document.removeEventListener('visibilitychange', this._onVis); } catch (err) {}
    }
    this.cvKill(true);
    this.wkKill(true);
    const k = this._cur;
    if (k) {
      try {
        k.doc.removeEventListener('pointermove', k.move);
        k.doc.removeEventListener('pointerout', k.out);
      } catch (err) {}
      if (k.raf) k.win.cancelAnimationFrame(k.raf);
      this._cur = null;
    }
  }
}

  var comp = new Component();
  var tpl = document.getElementById('dc-tpl');
  var get = function (path, scope) {
    path = path.trim();
    if (path === 'true') return true;
    if (path === 'false') return false;
    return path.split('.').reduce(function (o, k) { return o == null ? undefined : o[k]; }, scope);
  };
  var hole = function (s, scope) { var m = /^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/.exec(s || ''); return m ? get(m[1], scope) : s; };
  var fill = function (s, scope) { return s.replace(/\{\{\s*([^}]+?)\s*\}\}/g, function (_, p) { var v = get(p, scope); return v == null ? '' : String(v); }); };
  // Parts of the template with no {{holes}}, loops or conditions never change,
  // so after the first render they are skipped instead of rebuilt. Changed parts
  // are built in an inert document so their images don't start loading twice.
  var idoc = document.implementation.createHTMLDocument('');
  var rendered = false;
  function isStatic(node) {
    if (node.__st !== undefined) return node.__st;
    var st = true;
    if (node.nodeType === 3) st = node.data.indexOf('{{') < 0;
    else if (node.nodeType === 1) {
      if (node.localName === 'sc-for' || node.localName === 'sc-if') st = false;
      else {
        for (var i = 0; i < node.attributes.length && st; i++) if (node.attributes[i].value.indexOf('{{') >= 0) st = false;
        for (var j = 0; j < node.childNodes.length && st; j++) if (!isStatic(node.childNodes[j])) st = false;
      }
    }
    node.__st = st;
    return st;
  }
  function build(node, scope, full) {
    if (node.nodeType !== 1 && node.nodeType !== 3) return [];
    if (rendered && !full && isStatic(node)) {
      var mk = idoc.createComment('');
      mk.__skip = true; mk.__tplN = node; mk.__scope = scope;
      return [mk];
    }
    var D = rendered ? idoc : document;
    if (node.nodeType === 3) { var tx = D.createTextNode(fill(node.data, scope)); tx.__tpl = node; return [tx]; }
    var tag = node.localName;
    if (tag === 'sc-for') {
      var list = hole(node.getAttribute('list'), scope) || [];
      var as = node.getAttribute('as');
      var out = [];
      list.forEach(function (item) {
        var s2 = Object.create(scope);
        s2[as] = item;
        node.childNodes.forEach(function (ch) { out.push.apply(out, build(ch, s2, full)); });
      });
      return out;
    }
    if (tag === 'sc-if') {
      if (!hole(node.getAttribute('value'), scope)) return [];
      var o2 = [];
      node.childNodes.forEach(function (ch) { o2.push.apply(o2, build(ch, scope, full)); });
      return o2;
    }
    var el = D.createElementNS(node.namespaceURI, node.localName);
    var h = {}, ta = [];
    Array.from(node.attributes).forEach(function (a) {
      if (a.name.indexOf('hint-') === 0) return;
      // Event holes: onClick="{{ fn }}" in this file; split.py renames them to data-onclick in the built pages so the
      // pages carry no inline event-handler attributes at all (the Content Security Policy blocks those).
      var en = a.name.indexOf('data-on') === 0 ? a.name.slice(5) : a.name;
      if (/^on[a-z]+$/.test(en) && /\{\{/.test(a.value)) { h[en.slice(2)] = hole(a.value, scope); return; }
      el.setAttribute(a.name, fill(a.value, scope));
      ta.push(a.name);
    });
    el.__h = h; el.__ta = ta; el.__tpl = node;
    wire(el);
    node.childNodes.forEach(function (ch) { build(ch, scope, full).forEach(function (n) { el.appendChild(n); }); });
    return [el];
  }
  // Turn any skip markers inside a brand-new node into real content.
  function realize(n) {
    if (n.__skip) return build(n.__tplN, n.__scope, true)[0];
    if (n.nodeType === 1) Array.from(n.childNodes).forEach(function (c) { var r = realize(c); if (r !== c) c.replaceWith(r); });
    return n;
  }
  function wire(el) {
    el.__w = el.__w || {};
    Object.keys(el.__h).forEach(function (t) {
      if (el.__w[t]) return;
      el.__w[t] = true;
      el.addEventListener(t, function (e) { var f = el.__h && el.__h[t]; if (typeof f === 'function') f(e); });
    });
  }
  function morph(a, b) {
    if (b.__skip) { if (a.__tpl !== b.__tplN) a.replaceWith(realize(b)); return; }
    if (a.nodeType !== b.nodeType || a.nodeName !== b.nodeName) { a.replaceWith(realize(b)); return; }
    if (a.nodeType === 3) { if (a.data !== b.data) a.data = b.data; a.__tpl = b.__tpl; return; }
    (a.__ta || []).forEach(function (n) { if (!b.hasAttribute(n)) a.removeAttribute(n); });
    Array.from(b.attributes).forEach(function (at) { if (a.getAttribute(at.name) !== at.value) a.setAttribute(at.name, at.value); });
    a.__ta = b.__ta; a.__h = b.__h; a.__tpl = b.__tpl;
    wire(a);
    var ac = Array.from(a.childNodes), bc = Array.from(b.childNodes);
    bc.forEach(function (n, i) { if (i < ac.length) morph(ac[i], n); else a.appendChild(realize(n)); });
    for (var i = bc.length; i < ac.length; i++) ac[i].remove();
  }
  var root = document.createElement('div');
  root.id = 'app';
  document.body.insertBefore(root, tpl);
  function render() {
    var scope = comp.renderVals();
    var frag = [];
    tpl.content.childNodes.forEach(function (ch) { frag.push.apply(frag, build(ch, scope)); });
    if (!root.firstChild) { frag.forEach(function (n) { root.appendChild(n); }); rendered = true; return; }
    var wrap = idoc.createElement('div');
    frag.forEach(function (n) { wrap.appendChild(n); });
    wrap.__ta = []; wrap.__h = {};
    morph(root, wrap);
    if (comp.componentDidUpdate) comp.componentDidUpdate();
  }
  render();
  if (comp.componentDidMount) comp.componentDidMount();
})();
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
