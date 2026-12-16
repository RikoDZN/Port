// Offline studio promotional art generator for Prices menu cards.
// Renders 960x540 cohesive Obsidian + Sunset 3D product shots using ONLY Riko's real images/w*.webp.
const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 9237;
const BASE = 'http://127.0.0.1:8000';
const ROOT = path.resolve(__dirname, '..');

const CARDS = [
  // MAP ART (rotated pieces so neighbors never repeat). Heist City is kept off the Prices cards on purpose:
  // it carries another game's logo, so it stays in the gallery only.
  { out: 'images/menu-key-art.webp', type: 'hero16x9', img: 'images/w18-entity-hunters-sm.webp', badge: '1920 × 1080 · DISCOVER', glow: '#FF4D5A' },
  { out: 'images/menu-portrait.webp', type: 'portrait', img: 'images/w07-duck-sm.webp', bg: 'images/w09-party-royale-sm.webp', badge: '1440 × 1920 · PORTRAIT', glow: '#00D4FF' },
  { out: 'images/77e983-menu-lobby.webp', type: 'hero16x9', img: 'images/w26-bfast-lobby-sm.webp', badge: 'LOBBY BACKGROUND', glow: '#FFB547' },
  { out: 'images/menu-update-art.webp', type: 'hero16x9', img: 'images/w11-winter-zipline-sm.webp', badge: 'UPDATE · NEW SEASON', glow: '#5CA9FF' },
  { out: 'images/menu-banner.webp', type: 'banner', img: 'images/w09-party-royale-sm.webp', pos: '50% 14%', badge: 'WIDE DISCOVER BANNER', glow: '#C06CFF' },
  { out: 'images/menu-refresh.webp', type: 'hero16x9', img: 'images/w15-ruined-sm.webp', badge: 'YOUR SCENE · REFRESH', glow: '#B35CFF' },

  // THUMBNAILS
  { out: 'images/menu-thumbnail.webp', type: 'hero16x9', img: 'images/w01-pirate-day-sm.webp', badge: '16:9 · CLICK-READY', glow: '#00E0FF' },
  { out: 'images/menu-bundle3.webp', type: 'fan3', imgs: ['images/w05-loadouts-sm.webp', 'images/w16-clutch-iq-sm.webp', 'images/w08-hide-seek-sm.webp'], badge: '3× THUMBNAIL PACK', glow: '#FF5C8A' },
  { out: 'images/menu-ab3.webp', type: 'ab', imgs: ['images/w02-treasure-secret-sm.webp', 'images/w12-new-items-sm.webp'], badge: '3× THUMBS + A/B TEST', glow: '#FFB547' },
  { out: 'images/menu-revival.webp', type: 'fan3', imgs: ['images/w04-best30-sm.webp', 'images/w06-pirate-gold-sm.webp', 'images/w17-showtime-sm.webp'], badge: '3× OLD VIDEO REVIVAL', glow: '#FF7849' },

  // BUNDLES
  { out: 'images/379c20-menu-keyart-lobby.webp', type: 'kit', imgs: ['images/w09-party-royale-sm.webp', 'images/w14-eclipse-sm.webp', 'images/w11-winter-zipline-sm.webp'], badge: 'KEY ART + LOBBY', glow: '#FFB547' },
  { out: 'images/menu-asset-pack.webp', type: 'kit', imgs: ['images/w11-winter-zipline-sm.webp', 'images/w07-duck-sm.webp', 'images/w18-entity-hunters-sm.webp'], badge: '4-FILE ISLAND PACK', glow: '#FF5C8A' },
  { out: 'images/menu-discover-pack.webp', type: 'ab', imgs: ['images/w13-sea-queen-sm.webp', 'images/w03-crowd-sm.webp'], badge: 'KEY ART + BANNER', glow: '#5CA9FF' },
  { out: 'images/8c51fe-menu-launch-kit.webp', type: 'kit', imgs: ['images/w18-entity-hunters-sm.webp', 'images/w14-eclipse-sm.webp', 'images/w13-sea-queen-sm.webp'], badge: 'LAUNCH KIT · FREE 2-DAY RUSH', glow: '#FF5C8A' },
  { out: 'images/9846cc-menu-ab-pack.webp', type: 'ab', imgs: ['images/w11-winter-zipline-sm.webp', 'images/w14-eclipse-sm.webp'], badge: '2× KEY ART A/B + FREE PORTRAITS', glow: '#9B5CFF' },
  { out: 'images/cef550-menu-full-kit.webp', type: 'fan3', imgs: ['images/w09-party-royale-sm.webp', 'images/w18-entity-hunters-sm.webp', 'images/w07-duck-sm.webp'], badge: '8 MATCHING PIECES', glow: '#FFB547' },

  // WALLPAPERS
  { out: 'images/menu-wall-custom.webp', type: 'hero16x9', img: 'images/w13-sea-queen-sm.webp', badge: '4K CUSTOM SCENE', glow: '#38BDF8' },
  { out: 'images/menu-wall-character.webp', type: 'hero16x9', img: 'images/w14-eclipse-sm.webp', badge: 'CUSTOM CHARACTER', glow: '#C06CFF' },
  { out: 'images/menu-wall-duo.webp', type: 'devices', imgs: ['images/w13-sea-queen-sm.webp', 'images/w14-eclipse-sm.webp'], badge: 'DESKTOP + 9:16 MOBILE', glow: '#FF5C8A' },
  { out: 'images/menu-wall-set.webp', type: 'devices', imgs: ['images/w11-winter-zipline-sm.webp', 'images/w07-duck-sm.webp'], badge: 'PC · PHONE · LOCK SCREEN', glow: '#5CA9FF' },
  { out: 'images/menu-wall-pack.webp', type: 'fan3', imgs: ['images/w13-sea-queen-sm.webp', 'images/w14-eclipse-sm.webp', 'images/w15-ruined-sm.webp'], badge: '3-COLOR COMMUNITY PACK', glow: '#9B5CFF' },

  // PLANS
  { out: 'images/menu-creator-pack.webp', type: 'fan3', imgs: ['images/w01-pirate-day-sm.webp', 'images/w05-loadouts-sm.webp', 'images/w16-clutch-iq-sm.webp'], badge: '4 THUMBS + 1 A/B', glow: '#FFB547' },
  { out: 'images/menu-monthly.webp', type: 'monthly', imgs: ['images/w04-best30-sm.webp', 'images/w12-new-items-sm.webp', 'images/w08-hide-seek-sm.webp', 'images/w02-treasure-secret-sm.webp'], badge: 'EVERY MONTH · PRIORITY', glow: '#FF5C8A' },
  { out: 'images/menu-update-pass.webp', type: 'fan3', imgs: ['images/w15-ruined-sm.webp', 'images/w11-winter-zipline-sm.webp', 'images/w17-showtime-sm.webp'], badge: '3× PREPAID UPDATES', glow: '#9B5CFF' },
  { out: 'images/a7cbd6-menu-season.webp', type: 'monthly', imgs: ['images/w18-entity-hunters-sm.webp', 'images/w09-party-royale-sm.webp', 'images/w14-eclipse-sm.webp', 'images/w07-duck-sm.webp'], badge: '16-PIECE FULL SEASON', glow: '#FFB547' },

  // CLEAN LOBBY SAMPLE (saved outside repo so Riko can compare before replacing 77e983-menu-lobby.webp)
  { out: '../Port-design/menu-samples/lobby-clean.webp', type: 'lobby', img: 'images/w11-winter-zipline-sm.webp', badge: 'CLEAN LOBBY FRAME SAMPLE', glow: '#5CA9FF' }
];

function cardHTML(c) {
  let body = '';
  if (c.type === 'hero16x9') {
    body = `
      <div class="slab hero-slab">
        <img src="${BASE}/${c.img}">
        <i class="ret tl"></i><i class="ret br"></i>
      </div>
      <div class="refl hero-refl"><img src="${BASE}/${c.img}"></div>`;
  } else if (c.type === 'banner') {
    body = `
      <div class="slab banner-slab"><img src="${BASE}/${c.img}" style="object-position:${c.pos || '50% 50%'}"></div>
      <div class="refl banner-refl"><img src="${BASE}/${c.img}" style="object-position:${c.pos || '50% 50%'}"></div>`;
  } else if (c.type === 'portrait') {
    body = `
      <div class="slab bg-wide"><img src="${BASE}/${c.bg}"></div>
      <div class="slab port-card"><img src="${BASE}/${c.img}"></div>
      <div class="refl port-refl"><img src="${BASE}/${c.img}"></div>`;
  } else if (c.type === 'fan3') {
    body = `
      <div class="slab fan f1"><img src="${BASE}/${c.imgs[0]}"></div>
      <div class="slab fan f3"><img src="${BASE}/${c.imgs[2]}"></div>
      <div class="slab fan f2"><img src="${BASE}/${c.imgs[1]}"></div>
      <div class="refl fan-refl"><img src="${BASE}/${c.imgs[1]}"></div>`;
  } else if (c.type === 'ab') {
    body = `
      <div class="slab ab-a"><img src="${BASE}/${c.imgs[0]}"><span class="ab-tag">A</span></div>
      <div class="slab ab-b"><img src="${BASE}/${c.imgs[1]}"><span class="ab-tag b">B</span></div>
      <div class="ab-beam"></div>`;
  } else if (c.type === 'kit') {
    body = `
      <div class="slab kit-back"><img src="${BASE}/${c.imgs[2]}"></div>
      <div class="slab kit-main"><img src="${BASE}/${c.imgs[0]}"></div>
      <div class="slab kit-port"><img src="${BASE}/${c.imgs[1]}"></div>`;
  } else if (c.type === 'devices') {
    body = `
      <div class="slab dev-pc"><img src="${BASE}/${c.imgs[0]}"></div>
      <div class="slab dev-ph"><img src="${BASE}/${c.imgs[1]}"></div>`;
  } else if (c.type === 'monthly') {
    body = `
      <div class="slab m-c m1"><img src="${BASE}/${c.imgs[0]}"></div>
      <div class="slab m-c m2"><img src="${BASE}/${c.imgs[1]}"></div>
      <div class="slab m-c m3"><img src="${BASE}/${c.imgs[2]}"></div>
      <div class="slab m-c m4"><img src="${BASE}/${c.imgs[3]}"></div>`;
  } else if (c.type === 'lobby') {
    body = `
      <div class="slab hero-slab lobby-slab">
        <img src="${BASE}/${c.img}">
        <div class="lob-ui"><span class="lob-pill">YOUR ISLAND</span><span class="lob-btn">READY</span></div>
      </div>
      <div class="refl hero-refl"><img src="${BASE}/${c.img}"></div>`;
  }

  return `<!doctype html><html><head><meta charset="utf-8"><style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{
    width:960px;height:540px;overflow:hidden;position:relative;
    background:
      radial-gradient(ellipse 68% 58% at 50% 48%, ${c.glow}38 0%, rgba(155,92,255,0.14) 48%, transparent 74%),
      radial-gradient(ellipse 50% 30% at 50% 92%, rgba(255,92,138,0.18), transparent 72%),
      #06050B;
    font-family:system-ui,-apple-system,Segoe UI,sans-serif;
  }
  .floor{
    position:absolute;left:4%;right:4%;bottom:74px;height:1px;
    background:linear-gradient(90deg,transparent,rgba(255,255,255,0.28) 28%,rgba(255,255,255,0.6) 50%,rgba(255,255,255,0.28) 72%,transparent);
  }
  .floor::after{
    content:'';position:absolute;left:50%;top:-1px;width:280px;height:3px;transform:translateX(-50%);
    background:linear-gradient(90deg,#FFB547,#FF5C8A,#9B5CFF);opacity:0.85;border-radius:99px;
  }
  .stage{position:absolute;inset:0;perspective:1200px;transform-style:preserve-3d}
  .slab{
    position:absolute;overflow:hidden;border-radius:10px;background:#100D18;
    border:1.5px solid rgba(255,255,255,0.22);
    box-shadow:0 30px 70px -12px rgba(0,0,0,0.95), 0 0 42px -12px ${c.glow}80;
  }
  .slab img{width:100%;height:100%;object-fit:cover;display:block}
  .slab::after{content:'';position:absolute;inset:0;background:linear-gradient(135deg,rgba(255,255,255,0.16) 0%,transparent 34%,transparent 75%,rgba(0,0,0,0.35) 100%);pointer-events:none}
  .refl{
    position:absolute;overflow:hidden;border-radius:10px;opacity:0.34;
    -webkit-mask-image:linear-gradient(0deg,#000 0%,rgba(0,0,0,0.35) 28%,transparent 65%);
    filter:blur(1.5px);pointer-events:none;
  }
  .refl img{width:100%;height:100%;object-fit:cover;display:block}

  /* Hero 16:9 */
  .hero-slab{width:640px;height:360px;left:160px;top:62px;transform:rotateY(-9deg) rotateX(3deg)}
  .hero-refl{width:640px;height:140px;left:160px;top:430px;transform:rotateY(-9deg) scaleY(-1)}
  .ret{position:absolute;width:18px;height:18px;border:2px solid rgba(255,255,255,0.75);z-index:3}
  .ret.tl{left:14px;top:14px;border-right:0;border-bottom:0}
  .ret.br{right:14px;bottom:14px;border-left:0;border-top:0}

  /* Banner */
  .banner-slab{width:760px;height:260px;left:100px;top:125px;transform:rotateY(-8deg) rotateX(4deg)}
  .banner-refl{width:760px;height:120px;left:100px;top:395px;transform:rotateY(-8deg) scaleY(-1)}

  /* Portrait */
  .bg-wide{width:540px;height:304px;left:120px;top:110px;opacity:0.42;transform:rotateY(10deg) translateZ(-60px)}
  .port-card{width:270px;height:360px;left:345px;top:62px;transform:rotateY(-8deg);border-color:rgba(255,92,138,0.6)}
  .port-refl{width:270px;height:110px;left:345px;top:430px;transform:rotateY(-8deg) scaleY(-1)}

  /* Fan 3 */
  .fan{width:430px;height:242px;top:124px}
  .f1{left:56px;transform:rotateY(16deg) rotateZ(-5deg) translateZ(-40px);opacity:0.86}
  .f3{right:56px;transform:rotateY(-16deg) rotateZ(5deg) translateZ(-40px);opacity:0.86}
  .f2{left:265px;top:102px;width:450px;height:254px;border-color:rgba(255,181,71,0.65);z-index:3}
  .fan-refl{width:450px;height:110px;left:265px;top:372px;transform:scaleY(-1)}

  /* A/B Split */
  .ab-a{width:420px;height:256px;left:54px;top:114px;transform:rotateY(12deg) rotateZ(-2deg)}
  .ab-b{width:420px;height:256px;right:54px;top:114px;transform:rotateY(-12deg) rotateZ(2deg);border-color:rgba(255,92,138,0.7)}
  .ab-tag{position:absolute;left:14px;top:14px;z-index:4;padding:5px 12px;border-radius:4px;background:#07060A;border:1px solid rgba(255,255,255,0.45);color:#fff;font-weight:900;font-size:16px;letter-spacing:0.08em}
  .ab-tag.b{left:auto;right:14px;background:linear-gradient(100deg,#FFB547,#FF5C8A,#9B5CFF);color:#08060C;border:0}
  .ab-beam{position:absolute;left:50%;top:72px;bottom:92px;width:2px;transform:translateX(-50%);background:linear-gradient(180deg,transparent,#FF5C8A,#FFB547,transparent);box-shadow:0 0 24px 4px rgba(255,92,138,0.75);z-index:5}

  /* Exploded Kit */
  .kit-back{width:420px;height:236px;right:70px;top:82px;transform:rotateY(-14deg) translateZ(-50px);opacity:0.75}
  .kit-main{width:500px;height:282px;left:90px;top:118px;transform:rotateY(8deg);z-index:2;border-color:rgba(255,255,255,0.34)}
  .kit-port{width:210px;height:280px;right:126px;top:148px;transform:rotateY(-10deg) translateZ(30px);z-index:3;border-color:rgba(255,92,138,0.7)}

  /* Devices (Desktop + Phone) */
  .dev-pc{width:590px;height:332px;left:95px;top:86px;border-width:3px;border-color:rgba(255,255,255,0.28);transform:rotateY(8deg)}
  .dev-ph{width:176px;height:312px;right:118px;top:116px;border-radius:22px;border-width:4px;border-color:rgba(255,181,71,0.75);transform:rotateY(-10deg);z-index:3}

  /* Monthly 4-stack */
  .m-c{width:380px;height:214px;top:130px}
  .m1{left:56px;transform:rotateY(16deg) translateZ(-60px);opacity:0.6}
  .m2{left:170px;top:120px;transform:rotateY(8deg) translateZ(-20px);opacity:0.82}
  .m3{left:290px;top:110px;transform:rotateY(-4deg) translateZ(10px);opacity:0.94}
  .m4{right:60px;top:102px;transform:rotateY(-12deg) translateZ(30px);border-color:rgba(255,92,138,0.75);z-index:4}

  /* Clean Lobby Silhouette */
  .lob-ui{position:absolute;left:18px;right:18px;bottom:18px;z-index:4;display:flex;justify-content:space-between;align-items:center}
  .lob-pill{padding:7px 14px;border-radius:4px;background:rgba(7,6,10,0.82);border:1px solid rgba(255,255,255,0.3);color:#fff;font-weight:800;font-size:12px;letter-spacing:0.14em}
  .lob-btn{padding:8px 20px;border-radius:4px;background:linear-gradient(100deg,#FFB547,#FF5C8A,#9B5CFF);color:#08060C;font-weight:900;font-size:13px;letter-spacing:0.14em}

  /* Sunset Studio Badge (replaces lime green) */
  .badge{
    position:absolute;left:50%;bottom:24px;transform:translateX(-50%);z-index:10;
    padding:7px 18px;border-radius:4px;
    background:linear-gradient(100deg,#FFB547 0%,#FF5C8A 50%,#9B5CFF 100%);
    color:#08060C;font-weight:900;font-size:13px;letter-spacing:0.16em;text-transform:uppercase;
    box-shadow:0 10px 30px -6px rgba(255,92,138,0.75);white-space:nowrap;
  }
  </style></head><body>
    <div class="floor"></div>
    <div class="stage">${body}</div>
    <div class="badge">${c.badge}</div>
  </body></html>`;
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
function getJSON(url) {
  return new Promise((res, rej) => {
    http.get(url, (r) => { let d = ''; r.on('data', c => d += c); r.on('end', () => res(JSON.parse(d))); }).on('error', rej);
  });
}
class CDP {
  constructor(wsUrl) {
    this.id = 0; this.pending = new Map();
    this.ws = new WebSocket(wsUrl);
    this.ready = new Promise((res, rej) => { this.ws.onopen = res; this.ws.onerror = rej; });
    this.ws.onmessage = (ev) => {
      const m = JSON.parse(ev.data);
      if (m.id && this.pending.has(m.id)) {
        const { resolve, reject } = this.pending.get(m.id); this.pending.delete(m.id);
        if (m.error) reject(new Error(m.error.message)); else resolve(m.result);
      }
    };
  }
  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((resolve, reject) => { this.pending.set(id, { resolve, reject }); this.ws.send(JSON.stringify({ id, method, params })); });
  }
  close() { this.ws.close(); }
}

async function run() {
  fs.mkdirSync(path.resolve(ROOT, '../Port-design/menu-samples'), { recursive: true });
  const chrome = spawn(CHROME, [
    '--headless=new', '--no-sandbox', '--disable-gpu-sandbox',
    `--remote-debugging-port=${PORT}`,
    '--user-data-dir=C:\\Users\\dznri\\.gemini\\antigravity\\brain\\e3d04165-daf0-4da7-9c6c-0e661d291104\\scratch\\chrome-menuart',
    'about:blank'
  ], { stdio: 'ignore' });
  try {
    let target;
    for (let i = 0; i < 40; i++) {
      try { target = (await getJSON(`http://127.0.0.1:${PORT}/json/list`)).find(t => t.type === 'page'); if (target) break; } catch {}
      await sleep(200);
    }
    const cdp = new CDP(target.webSocketDebuggerUrl);
    await cdp.ready;
    await cdp.send('Page.enable');
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 960, height: 540, deviceScaleFactor: 1, mobile: false });
    const frameTree = await cdp.send('Page.getFrameTree');
    const frameId = frameTree.frameTree.frame.id;

    for (const c of CARDS) {
      await cdp.send('Page.setDocumentContent', { frameId, html: cardHTML(c) });
      // Wait for all images inside the frame to finish decoding
      await cdp.send('Runtime.evaluate', {
        expression: `Promise.all([...document.images].map(i => i.complete ? i.decode().catch(()=>{}) : new Promise(r => { i.onload = i.onerror = r; })))`,
        awaitPromise: true
      });
      await sleep(60);
      const { data } = await cdp.send('Page.captureScreenshot', { format: 'webp', quality: 88 });
      const outPath = path.resolve(ROOT, c.out);
      fs.writeFileSync(outPath, Buffer.from(data, 'base64'));
      console.log('Rendered:', c.out, (Buffer.from(data, 'base64').length / 1024).toFixed(1) + ' KB');
    }
    cdp.close();
  } finally {
    chrome.kill();
  }
}
run().catch(e => { console.error(e); process.exit(1); });
