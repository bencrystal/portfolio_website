'use strict';
// Engine: painted side-scrolling scenes, walking, hotspots, the text panel, word slots, and sound.
const $ = q => document.querySelector(q);
const FAST = /[?&]fast/.test(location.search);
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const rnd = (a, b) => a + Math.random() * (b - a);
const pickOne = a => a[Math.random() * a.length | 0];
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
let shotN = 0;
const shot = async k => { if (window.__shot) await window.__shot(String(++shotN).padStart(2, '0') + '_' + k); };
const wait = ms => new Promise(r => setTimeout(r, FAST || window.__auto ? Math.min(ms, 20) : ms));

const G = {
  scene: 'street', cam: 0, camFix: null, t: 0, img: {}, world: null, figs: null,
  actors: {}, ctl: null, hot: [], pending: null, onPick: null, lock: true, keys: {}, target: null,
  props: {}, sky: { a: 'sky_dusk', b: 'sky_night', k: 0 }, tint: 0, tiles: [], clock: [6, 50], bakery: 0,
  parts: [], advance: null, stepT: 0, glowIds: null
};
const SCN = { house: { bg: 'house', fg: 'house_fg' }, street: { bg: 'street', fg: 'street_fg' } };
const cv = $('#cv'), ctx = cv.getContext('2d');
let vw = 800, sc = 1, dpr = 1;

const P = (x, z, h = 0) => [x - z * 34, G.world.FLOOR + z * 150 - h];
const IMAGES = ['house', 'house_fg', 'street', 'street_fg', 'figures', 'scarf', 'sky_dusk', 'sky_night', 'sky_bloom', 'room_door', 'door_open', 'bowls', 'bowl', 'cake'];
async function loadAll() {
  const im = n => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(G.img[n] = i); i.onerror = rej; i.src = `assets/${n}.webp`; });
  const j = n => fetch(`assets/${n}.json`).then(r => r.json());
  const [w, f, c] = await Promise.all([j('world'), j('figures'), j('credits'), ...IMAGES.map(im)]);
  G.world = w; G.figs = f; G.credits = c;
  SCN.house.feet = w.HOUSE.feet; SCN.house.walk = w.HOUSE.walk; SCN.street.feet = w.STREET.feet; SCN.street.walk = w.STREET.walk;
}

// ---------------- sound ----------------
const A = { ctx: null, buf: {}, wait: {}, on: true, loops: {}, master: null };
const SOUNDS = ['bgm_home', 'bgm_street', 'bgm_door', 'sea', 'simmer', 'crackle', 'step1', 'step2', 'knock', 'door', 'match', 'card', 'slide', 'note', 'phone', 'tick', 'bloom'];
function audioInit() {
  if (A.ctx) return;
  try {
    A.ctx = new (window.AudioContext || window.webkitAudioContext)();
    A.master = A.ctx.createGain(); A.master.gain.value = A.on ? 1 : 0; A.master.connect(A.ctx.destination);
    for (const n of SOUNDS) A.wait[n] = fetch(`assets/audio/${n}.mp3`).then(r => r.arrayBuffer()).then(b => A.ctx.decodeAudioData(b)).then(b => A.buf[n] = b).catch(() => null);
  } catch { A.ctx = null; }
}
function buzz(vol = .5) {   // a phone on a soft surface: two short, muffled pulses
  try { navigator.vibrate?.([170, 110, 170]); } catch { }
  const c = A.ctx, t = c.currentTime + .02, out = c.createGain(), am = c.createGain(), lp = c.createBiquadFilter();
  lp.type = 'lowpass'; lp.frequency.value = 380; am.gain.value = .72; out.gain.value = 0; am.connect(lp).connect(out).connect(A.master);
  const mk = (type, f, g) => { const o = c.createOscillator(), n = c.createGain(); o.type = type; o.frequency.value = f; n.gain.value = g; o.connect(n).connect(am); o.start(t); o.stop(t + 1); return o; };
  mk('sine', 172, 1); mk('triangle', 344, .18);
  const l = c.createOscillator(), lg = c.createGain(); l.frequency.value = 27; lg.gain.value = .28; l.connect(lg).connect(am.gain); l.start(t); l.stop(t + 1);
  for (const s of [0, .4]) { out.gain.setValueAtTime(0, t + s); out.gain.linearRampToValueAtTime(vol * .3, t + s + .05); out.gain.setValueAtTime(vol * .3, t + s + .24); out.gain.linearRampToValueAtTime(0, t + s + .33); }
  setTimeout(() => out.disconnect(), 1400);
}
function sfx(name, vol = .6, rate = 1) {
  if (A.ctx && name === 'phone') return buzz(vol);
  if (!A.ctx || !A.buf[name]) return;
  const s = A.ctx.createBufferSource(), g = A.ctx.createGain();
  s.buffer = A.buf[name]; s.playbackRate.value = rate; g.gain.value = vol; s.connect(g).connect(A.master); s.start();
}
const BARS = { bgm_home: 52.602744, bgm_street: 27.428571, bgm_door: 25.263175 };   // seconds; from the source loops (16, 8, and 8 bars)
function loop(name, vol = .5, fade = 2.5, lp = 0) {   // a seamless loop: each pass cross-fades into the next. lp: low-pass cutoff in Hz, to soften a bright recording
  if (!A.ctx || A.loops[name]) { if (A.loops[name]) A.loops[name].set(vol, fade); return; }
  const g = A.ctx.createGain(); g.gain.value = 0;
  if (lp) { const f = A.ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = lp; f.Q.value = .3; g.connect(f).connect(A.master); } else g.connect(A.master);
  const L = A.loops[name] = { g, alive: true, set(v, f = 1.5) { g.gain.cancelScheduledValues(A.ctx.currentTime); g.gain.setTargetAtTime(v, A.ctx.currentTime, f / 3); } };
  (A.wait[name] || Promise.resolve()).then(() => {
    const b = A.buf[name]; if (!b || !L.alive) return;
    // Music cut to exact bars repeats on its musical length so the tempo never slips; everything else cross-fades.
    const bars = BARS[name], xf = bars ? .02 : Math.min(2, b.duration / 4), step = bars || b.duration - xf;
    const pass = at => {
      if (!L.alive) return;
      const s = A.ctx.createBufferSource(), e = A.ctx.createGain(); s.buffer = b; s.connect(e).connect(g);
      e.gain.setValueAtTime(0, at); e.gain.linearRampToValueAtTime(1, at + xf);
      e.gain.setValueAtTime(1, at + step); e.gain.linearRampToValueAtTime(0, at + step + xf);
      s.start(at); L.timer = setTimeout(() => pass(at + step), (at + step - A.ctx.currentTime - .3) * 1000);
    };
    pass(A.ctx.currentTime + .05); L.set(vol, fade);
  });
}
function stopLoop(name, fade = 2) {
  const L = A.loops[name]; if (!L) return;
  L.alive = false; clearTimeout(L.timer); L.set(0, fade); delete A.loops[name]; setTimeout(() => L.g.disconnect(), fade * 1500 + 500);
}
const SCALE = [0, 2, 4, 7, 9, 12, 14];
function blip(who) {   // the little voice under the text
  const base = { sam: -7, you: 2, house: 5, n: 0 }[who] ?? 0;
  if (!A.ctx || !A.buf.note) return;
  // Only the pluck of the note: a quick decay keeps fast text from smearing.
  const s = A.ctx.createBufferSource(), g = A.ctx.createGain(), t = A.ctx.currentTime;
  s.buffer = A.buf.note; s.playbackRate.value = Math.pow(2, (base + pickOne(SCALE)) / 12);
  g.gain.setValueAtTime(who === 'n' ? .07 : .11, t); g.gain.exponentialRampToValueAtTime(.0008, t + .17);
  s.connect(g).connect(A.master); s.start(t); s.stop(t + .2);
}
$('#snd').addEventListener('click', e => {
  A.on = !A.on; if (A.master) A.master.gain.value = A.on ? 1 : 0;
  e.target.textContent = A.on ? 'Sound on' : 'Sound off'; e.target.setAttribute('aria-pressed', A.on);
});

// ---------------- drawing ----------------
function resize() {
  const r = cv.parentElement.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1);
  cv.width = Math.max(2, r.width * dpr | 0); cv.height = Math.max(2, r.height * dpr | 0);
  sc = r.height / 720; vw = r.width / sc;
}
new ResizeObserver(resize).observe(cv.parentElement);

function drawActor(a) {
  if (!a.vis) return;
  const f = G.figs, feet = SCN[G.scene].feet, y = a.sitY ?? feet;
  const base = a.who + (a.cake && a.pose !== 'sit' ? '_cake' : '');
  const name = a.pose === 'walk' ? `${base}_walk${(a.dist / f.step | 0) % f.nwalk}` : a.pose === 'sit' ? `${a.who}_sit` : `${base}_idle`;
  const fr = f.frames[name]; if (!fr) return;
  ctx.save(); ctx.globalAlpha = .28 * (a.alpha ?? 1); ctx.fillStyle = PAL('shade');
  ctx.beginPath(); ctx.ellipse(a.x, (a.sitY ? Math.min(feet, y) : feet) + 3, 40, 8, 0, 0, 7); ctx.fill(); ctx.restore();
  ctx.save(); ctx.globalAlpha = a.alpha ?? 1;
  if (f.neck[name]) drawScarf(a, f.neck[name], y);
  const br = a.pose === 'walk' ? 1 : 1 + Math.sin(G.t * 1.5 + a.x * .01) * .006;   // standing people breathe
  ctx.translate(a.x, y); ctx.scale(a.dir < 0 ? -1 : 1, br);
  ctx.drawImage(G.img.figures, fr[0], fr[1], f.w, f.h, -f.cx, -f.base, f.w, f.h); ctx.restore();
}
// Sam's scarf tail is a short chain that hangs, trails when Sam walks, and streams in the sea wind.
// Where the cloth folds back you see its darker side, as if it were a real strip laid on the painting.
function drawScarf(a, nk, y) {
  const N = 9, L = 8.5, ax = a.x + nk[0] * (a.dir < 0 ? -1 : 1), ay = y + nk[1], dt = Math.min(G.dt || .016, .033), t = G.t;
  let s = a.sc;
  if (!s || Math.abs(s[0].x - ax) > 160) { s = a.sc = []; for (let i = 0; i <= N; i++) s.push({ x: ax - i * .5 * a.dir, y: ay + i * L, px: ax - i * .5 * a.dir, py: ay + i * L }); }
  const out = G.scene === 'street', gust = out ? -(520 + 380 * Math.sin(t * .55) + 260 * Math.sin(t * 1.7 + 1)) : 0;
  s[0].x = ax; s[0].y = ay;
  for (let i = 1; i <= N; i++) {
    const p = s[i], vx = (p.x - p.px) * .9, vy = (p.y - p.py) * .9; p.px = p.x; p.py = p.y;
    const fl = out ? Math.sin(t * 8.5 - i * .85) * 520 * (i / N) : 0;
    p.x += vx + (gust + fl * .3) * dt * dt; p.y += vy + (760 + fl) * dt * dt;
  }
  for (let k = 0; k < 4; k++) for (let i = 1; i <= N; i++) {
    const p = s[i], q = s[i - 1], dx = p.x - q.x, dy = p.y - q.y, d = Math.hypot(dx, dy) || 1, e = (d - L) / d;
    p.x -= dx * e; p.y -= dy * e;
    const bx = a.x - 13 * a.dir; if (!out && (p.x - bx) * a.dir > 0 && i > 1) p.x = bx;   // indoors it lies against the back
  }
  let prev = null;
  for (let i = 0; i < N; i++) {
    const p = s[i], q = s[i + 1], an = Math.atan2(q.y - p.y, q.x - p.x), w = 15 - i * .55;
    let fold = 0; if (prev != null) { let d = an - prev; d = Math.atan2(Math.sin(d), Math.cos(d)); fold = clamp(Math.abs(d) * 2.6 + (Math.cos(an) * a.dir > .2 ? .25 : 0), 0, .9); }
    prev = an;
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(an);
    ctx.drawImage(G.img.scarf, 4 + i * 12, 3, 12, 24, -1, -w / 2, L + 2, w);
    if (fold > .03) { const ga = ctx.globalAlpha; ctx.globalAlpha = ga * fold; ctx.drawImage(G.img.scarf, 4 + i * 12, 33, 12, 24, -1, -w / 2, L + 2, w); ctx.globalAlpha = ga; }
    ctx.restore();
  }
}
const GLOW = {}, TC = {};
function glow(x, y, r, col, a) {   // painted once per color, then stamped
  let s = GLOW[col];
  if (!s) { s = GLOW[col] = document.createElement('canvas'); s.width = s.height = 128; const c = s.getContext('2d'), g = c.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); }
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = a; ctx.drawImage(s, x - r, y - r, r * 2, r * 2); ctx.restore();
}
function tileSprite(word, kind, size) {   // drawn once so the letters can drift by fractions of a pixel
  const key = word + '|' + kind + '|' + size; if (TC[key]) return TC[key];
  const R = 3, c = document.createElement('canvas'), x = c.getContext('2d'), font = `800 ${size}px Figtree, sans-serif`;
  x.font = font; const w = Math.ceil(x.measureText(word).width + 16), [bg, fg] = TILE[kind];
  c.width = (w + 4) * R; c.height = 34 * R; x.scale(R, R); x.translate(w / 2 + 2, 16);
  x.fillStyle = `rgba(${PAL('veil')},.35)`; x.fillRect(-w / 2 + 1, -11, w, 27);
  x.fillStyle = bg; x.beginPath(); x.roundRect(-w / 2, -13, w, 26, kind === 'who' ? 13 : kind === 'verb' ? 3 : [3, 10, 3, 10]); x.fill();
  x.font = font; x.textBaseline = 'middle'; x.textAlign = 'center'; x.fillStyle = fg; x.fillText(word, 0, 1);
  return TC[key] = { c, w };
}
document.fonts?.ready.then(() => { for (const k in TC) delete TC[k]; });
const PAL = k => PAL[k] ??= getComputedStyle(document.documentElement).getPropertyValue('--' + k).trim();   // colors come from assets/palette.css
const TILE = { get who() { return [PAL('who'), '#fff']; }, get verb() { return [PAL('verb'), '#fff']; }, get what() { return [PAL('what'), PAL('night')]; } };
function drawTiles() {
  for (const t of G.tiles) {
    const k = clamp(.95 / sc, 1, 1.8); ctx.save(); ctx.translate(t.x, t.y); ctx.scale(k, k); ctx.translate(-t.x, -t.y);
    const sp = t.words.map(w => tileSprite(w[0], w[1], t.size || 15)), total = sp.reduce((a, b) => a + b.w + 6, -6);
    let x = t.x - total / 2;
    sp.forEach((p, i) => {
      ctx.save(); ctx.translate(x + p.w / 2, t.y + Math.sin(G.t * 1.1 + i * 2 + t.x) * 2.2); ctx.rotate(Math.sin(i * 7.3 + t.x) * .045 + Math.sin(G.t * .8 + i) * .012);
      ctx.drawImage(p.c, -p.w / 2 - 2, -16, p.w + 4, 34); ctx.restore(); x += p.w + 6;
    });
    ctx.restore();
  }
}
// Things you can do. Every one is labelled from the start; a pulse marks the spot, and
// anything off screen gets a label pinned to that edge.
const COARSE = matchMedia('(pointer:coarse)').matches;
function drawHot() {
  const c = G.ctl; G.labels = []; if (G.lock || !c) return;
  let near = null, best = 80;
  for (const h of G.hot) { const d = Math.abs(h.x - c.x); if (d < best) { best = d; near = h; } }
  G.near = near;
  const k = clamp(1 / sc, 1, 2.2), L = G.cam, R = G.cam + vw, fs = 15 * k;
  ctx.save(); ctx.font = `700 ${fs}px Figtree, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const pill = (text, x, y, hot, h) => {
    const w = ctx.measureText(text).width + 24 * k, hh = 30 * k;
    ctx.fillStyle = `rgba(${PAL('chip')},${hot ? .96 : .8})`; ctx.beginPath(); ctx.roundRect(x - w / 2, y - hh / 2, w, hh, hh / 2); ctx.fill();
    if (hot) { ctx.strokeStyle = '#f0c070'; ctx.lineWidth = 2 * k; ctx.stroke(); }
    ctx.fillStyle = hot ? '#fff' : '#f6eddc'; ctx.fillText(text, x, y + 1);
    if (h) G.labels.push({ h, x0: x - w / 2, y0: y - hh / 2, x1: x + w / 2, y1: y + hh / 2 });
  };
  const placed = [];
  for (const h of [...G.hot].sort((a, b) => a.x - b.x)) {
    const w = ctx.measureText(h.label).width + 24 * k;
    if (h.x < L + 24 || h.x > R - 24) {   // off screen: pin it to the edge, with an arrow
      const left = h.x < L + 24, t = left ? '‹  ' + h.label : h.label + '  ›', tw = ctx.measureText(t).width + 24 * k;
      const ex = left ? L + tw / 2 + 10 : R - tw / 2 - 10; let ey = 330;
      while (placed.some(p => Math.abs(p.x - ex) < (p.w + tw) / 2 + 6 && Math.abs(p.y - ey) < 34 * k)) ey += 36 * k;
      placed.push({ x: ex, y: ey, w: tw }); pill(t, ex, ey, false, h); continue;
    }
    const ph = (G.t * .75 + h.x * .013) % 1, on = h === near;
    glow(h.x, h.y, 46, 'rgba(255,214,130,1)', on ? .7 : .4);
    ctx.strokeStyle = `rgba(255,214,130,${(1 - ph) * .9})`; ctx.lineWidth = 2.5 * k; ctx.beginPath(); ctx.arc(h.x, h.y, (9 + ph * 24) * k, 0, 7); ctx.stroke();
    ctx.fillStyle = `rgba(${PAL('chip')},.88)`; ctx.beginPath(); ctx.arc(h.x, h.y, (on ? 11 : 9) * k, 0, 7); ctx.fill();
    ctx.fillStyle = '#ffd27a'; ctx.beginPath(); ctx.arc(h.x, h.y, (on ? 6.5 : 5) * k, 0, 7); ctx.fill();
    const x = clamp(h.x, L + w / 2 + 8, R - w / 2 - 8); let y = h.y - 22 * k - 20;
    while (placed.some(p => Math.abs(p.x - x) < (p.w + w) / 2 + 6 && Math.abs(p.y - y) < 32 * k)) y -= 34 * k;
    placed.push({ x, y, w }); pill(h.label, x, y, on, h);
    if (on && !COARSE) { ctx.font = `700 ${12 * k}px Figtree, sans-serif`; ctx.fillStyle = `rgba(${PAL('chip')},.8)`; const sw = ctx.measureText('press Space').width + 16 * k; ctx.beginPath(); ctx.roundRect(h.x - sw / 2, h.y + 16 * k, sw, 22 * k, 11 * k); ctx.fill(); ctx.fillStyle = '#f0c070'; ctx.fillText('press Space', h.x, h.y + 27 * k + 1); ctx.font = `700 ${fs}px Figtree, sans-serif`; }
  }
  ctx.restore();
}
function drawParts(kind) {
  for (const p of G.parts) {
    if (p.kind !== kind) continue;
    ctx.save(); ctx.globalAlpha = p.a; ctx.fillStyle = p.col; ctx.translate(p.x, p.y); ctx.rotate(p.r);
    ctx.beginPath(); ctx.ellipse(0, 0, p.s, p.s * (kind === 'leaf' ? .45 : 1), 0, 0, 7); ctx.fill(); ctx.restore();
  }
}
function drawHouse() {
  const H = G.world.HOUSE, [x0, y0, x1, y1] = H.window, par = (G.cam + vw / 2 - (x0 + x1) / 2) * .05;
  const pane = (n, al) => { if (al <= 0) return; ctx.globalAlpha = al; ctx.drawImage(G.img[n], 260, 120, 260, 200, H.door[0] - 10, H.door[2], H.door[1] - H.door[0] + 20, 140); ctx.globalAlpha = 1; };
  pane(G.sky.a, 1); pane(G.sky.b, G.sky.k);
  ctx.fillStyle = PAL('skyfill'); ctx.fillRect(x0 - 20, y0 - 20, x1 - x0 + 40, y1 - y0 + 40);
  const sky = (n, al) => { if (al <= 0) return; ctx.globalAlpha = al; ctx.drawImage(G.img[n], x0 - 70 + par, y0 - 46, x1 - x0 + 140, y1 - y0 + 92); ctx.globalAlpha = 1; };
  sky(G.sky.a, 1); sky(G.sky.b, G.sky.k);
  ctx.drawImage(G.img.house, 0, 0);
  const p = G.props;
  if (p.roomShut) ctx.drawImage(G.img.room_door, H.room[0] - 12, H.room[2] - 12);
  if (p.doorOpen) ctx.drawImage(G.img.door_open, H.door[0] - 12, H.door[2] - 12);
  const [tx, ty] = P(H.lamp[0], .42, H.table_h);
  if (p.bowls) ctx.drawImage(G.img.bowls, tx - 155, ty - 46);
  if (p.bowl) { const [bx, by] = P(H.counter[1] - 50, .12, 146); ctx.drawImage(G.img.bowl, bx - 40, by - 44); }
  if (p.cake) ctx.drawImage(G.img.cake, tx - 62, ty - 78);
  const [cx, cy] = P(H.lamp[0], .4, H.table_h);
  if (p.candle && !p.cake) {
    // a flame held on threes: it changes shape about eight times a second, like a hand-drawn one
    const k = G.t * 8 | 0, r = n => { const v = Math.sin(k * 12.9898 + n * 78.233) * 43758.5453; return v - Math.floor(v); };
    const h = 19 + r(1) * 7, lean = (r(2) - .5) * 7, wd = 4.6 + r(3) * 1.4;
    const flame = (hh, w, col) => { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(cx, cy - 29); ctx.quadraticCurveTo(cx + w, cy - 30 - hh * .35, cx + lean, cy - 30 - hh); ctx.quadraticCurveTo(cx - w * 1.2, cy - 30 - hh * .4, cx, cy - 29); ctx.fill(); };
    flame(h, wd, '#ffcf7a'); flame(h * .55, wd * .5, '#fff4d0');
  }
  const [kx, ky] = H.clock, m = G.clock[1] + (G.clock[2] || 0), hr = (G.clock[0] % 12 + m / 60) * Math.PI / 6, mn = m * Math.PI / 30;
  ctx.strokeStyle = PAL('plum2'); ctx.lineCap = 'round';
  ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(kx, ky); ctx.lineTo(kx + Math.sin(hr) * 13, ky - Math.cos(hr) * 13); ctx.stroke();
  ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(kx, ky); ctx.lineTo(kx + Math.sin(mn) * 20, ky - Math.cos(mn) * 20); ctx.stroke();
  drawTiles();
  for (const k of ['sam', 'you']) if (G.actors[k]) drawActor(G.actors[k]);
  glow(H.lamp[0], H.lamp[1] + 10, 250, 'rgba(255,196,110,1)', .16 + Math.sin(G.t * .7) * .01);
  if (p.candle && !p.cake) glow(cx, cy - 36, 120, 'rgba(255,190,110,1)', .3 + Math.sin(G.t * 9) * .03);
  if (p.bloom) glow((x0 + x1) / 2, (y0 + y1) / 2, 420, 'rgba(255,200,150,1)', .22 * p.bloom);
  drawParts('dust');
  const [sx, sy] = P((H.stove[0] + H.stove[1]) / 2, .12, 150);   // steam off the soup
  for (let i = 0; i < 4; i++) { const u = (G.t * .16 + i * .25) % 1; glow(sx + Math.sin(u * 5 + i * 2.1) * 14 - u * 10, sy - 52 - u * 150, 20 + u * 34, 'rgba(255,248,232,1)', .13 * Math.sin(Math.PI * u) ** 1.3); }
}
function drawStreet() {
  const S = G.world.STREET;
  ctx.drawImage(G.img.street, 0, 0);
  if (G.bakery > 0) {
    const a = S.bakery[0];
    ctx.save(); ctx.globalAlpha = G.bakery * .8; ctx.fillStyle = '#f2c070'; ctx.globalCompositeOperation = 'screen';
    ctx.fillRect(a + 42, 398, 246, 140); ctx.fillRect(a + 324, 394, 70, 204); ctx.restore();
    glow(a + 165, 470, 260, 'rgba(255,196,110,1)', .28 * G.bakery);
  }
  // the far lighthouse turns, and the moon's path on the water glints
  const lh = Math.max(0, Math.sin(G.t * .9)) ** 14;
  glow(704, 119, 16 + lh * 70, 'rgba(255,226,170,1)', .25 + lh * .6);
  ctx.save(); ctx.fillStyle = '#dfe4ee';
  for (let i = 0; i < 16; i++) { const a = Math.max(0, Math.sin(G.t * (1.1 + i % 5 * .23) + i * 2.4)) ** 4 * .3, yy = 176 + (i * 53 % 330); ctx.globalAlpha = a; ctx.fillRect(930 + Math.sin(i * 4.7) * (30 + yy * .22) - 9, yy, 12 + i % 4 * 6, 1.6); }
  ctx.restore();
  for (const k of ['you', 'sam']) if (G.actors[k]) drawActor(G.actors[k]);
  drawParts('leaf');
}
function frame(ts) {
  const dt = Math.min(.05, (ts - (G.last || ts)) / 1000) * (FAST || window.__auto ? 6 : 1); G.last = ts; G.t += dt; G.dt = dt;
  update(dt);
  const s = SCN[G.scene];
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = PAL('stage'); ctx.fillRect(0, 0, cv.width, cv.height);
  ctx.setTransform(sc * dpr, 0, 0, sc * dpr, -G.cam * sc * dpr, 0);
  ctx.imageSmoothingQuality = 'low';   // the paintings are soft already; 'high' costs frames
  if (G.scene === 'house') drawHouse(); else drawStreet();
  ctx.drawImage(G.img[s.fg], -G.cam * (G.world.FG - 1), 0);
  if (G.tint > 0) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = `rgba(${PAL('nightmul')},${G.tint})`; ctx.fillRect(G.cam - 10, 0, vw + 20, 720); ctx.restore(); }
  drawHot();
  requestAnimationFrame(frame);
}

// ---------------- world update ----------------
function update(dt) {
  const s = SCN[G.scene], c = G.ctl;
  for (const k in G.actors) {
    const a = G.actors[k]; let vx = 0;
    if (a.goal) {
      const d = a.goal.x - a.x, sp = (a.goal.speed || 150) * dt;
      if (Math.abs(d) <= sp || window.__auto) { a.x = a.goal.x; const g = a.goal; a.goal = null; a.pose = 'idle'; if (g.dir) a.dir = g.dir; g.res(); }
      else vx = Math.sign(d) * (a.goal.speed || 150);
    } else if (a === c && !G.lock) {
      if (G.keys.l || G.keys.r) { vx = (G.keys.r ? 1 : 0) - (G.keys.l ? 1 : 0); vx *= 190; G.target = null; G.pending = null; }
      else if (G.target != null) { const d = G.target - a.x; if (Math.abs(d) < 4) { G.target = null; if (G.pending) trigger(G.pending); } else vx = Math.sign(d) * 190; }
    }
    if (vx && a.pose !== 'sit') {
      const nx = clamp(a.x + vx * dt, s.walk[0], s.walk[1]);
      if (nx === a.x && a === c && !a.goal) { G.target = null; if (G.pending && Math.abs(G.pending.x - a.x) < 90) trigger(G.pending); }
      a.dist += Math.abs(nx - a.x); a.x = nx; a.dir = Math.sign(vx); a.pose = 'walk';
      G.stepT -= dt; if (G.stepT <= 0 && a === (c || a)) { G.stepT = .34; sfx(Math.random() < .5 ? 'step1' : 'step2', G.scene === 'house' ? .22 : .13, rnd(.85, 1.15)); }
    } else if (a.pose === 'walk') a.pose = 'idle';
  }
  const foc = G.camFix ?? (c ? c.x + c.dir * 40 : 1300), W = G.world.W;
  const goal = vw >= W ? (W - vw) / 2 : clamp(foc - vw / 2, 0, W - vw);
  G.cam += (goal - G.cam) * Math.min(1, dt * (G.camSnap ? 99 : 3.2)); G.camSnap = false;
  // dust indoors, leaves outdoors
  const kind = G.scene === 'house' ? 'dust' : 'leaf';
  if (G.parts.length < (kind === 'dust' ? 26 : 16)) G.parts.push(kind === 'dust'
    ? { kind, x: rnd(500, 1500), y: rnd(120, 560), vx: rnd(-4, 4), vy: rnd(-5, 2), s: rnd(.8, 2), a: rnd(.1, .3), r: 0, vr: 0, col: '#fff3d0', life: rnd(6, 14) }
    : { kind, x: G.cam + rnd(0, vw + 300), y: rnd(-40, 300), vx: rnd(-60, -20), vy: rnd(18, 46), s: rnd(4, 7), a: rnd(.5, .9), r: rnd(0, 6), vr: rnd(-2, 2), col: pickOne(PAL('leaves').split(',')), life: rnd(8, 16) });
  G.parts = G.parts.filter(p => p.kind === kind && (p.life -= dt) > 0 && p.y < 700);
  for (const p of G.parts) { p.x += (p.vx + Math.sin(G.t * 1.7 + p.s * 9) * 14) * dt; p.y += p.vy * dt; p.r += p.vr * dt; }
}
function trigger(h) { G.pending = null; G.target = null; if (G.onPick && G.hot.includes(h)) { sfx('card', .3); const f = G.onPick; G.onPick = null; G.hot = []; G.lock = true; f(h.id); } }
function act() {   // Space, Enter, or a tap on the panel
  if (G.advance) { const f = G.advance; f(); return; }
  if (!G.lock && G.near) trigger(G.near);
}
addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT') return;
  if (e.key === 'ArrowLeft' || e.key === 'a') G.keys.l = true;
  else if (e.key === 'ArrowRight' || e.key === 'd') G.keys.r = true;
  else if ((e.key === ' ' || e.key === 'Enter' || e.key === 'e') && e.target.tagName !== 'BUTTON') { e.preventDefault(); act(); }
});
addEventListener('keyup', e => { if (e.key === 'ArrowLeft' || e.key === 'a') G.keys.l = false; if (e.key === 'ArrowRight' || e.key === 'd') G.keys.r = false; });
cv.addEventListener('pointerdown', e => {
  audioInit();
  if (G.lock) return act();
  const r = cv.getBoundingClientRect(), wx = (e.clientX - r.left) / sc + G.cam, wy = (e.clientY - r.top) / sc;
  let hit = null, best = 80;
  for (const l of G.labels || []) if (wx >= l.x0 && wx <= l.x1 && wy >= l.y0 && wy <= l.y1) hit = l.h;
  if (!hit) for (const h of G.hot) {
    if (h.box && wx >= h.box[0] && wx <= h.box[2] && wy >= h.box[1] && wy <= h.box[3]) { hit = h; break; }
    const d = Math.hypot(h.x - wx, (h.y - wy) * .7); if (d < best) { best = d; hit = h; }
  }
  if (hit) { G.pending = hit; G.target = clamp(hit.x, SCN[G.scene].walk[0], SCN[G.scene].walk[1]); if (Math.abs(G.ctl.x - G.target) < 6) trigger(hit); }
  else { G.pending = null; G.target = wx; }
});

// ---------------- scene helpers the story uses ----------------
function setScene(name, opts = {}) {
  G.scene = name; G.parts = []; G.hot = []; G.tiles = []; G.actors = {}; G.ctl = null; G.camFix = opts.cam ?? null; G.camSnap = true; G.target = null; G.labels = [];
}
function actor(who, x, o = {}) { return G.actors[who] = Object.assign({ who, x, dir: 1, pose: 'idle', dist: 0, vis: true, cake: false, sitY: null }, o); }
function walkTo(a, x, speed = 150, dir) { a.pose = 'idle'; a.sitY = null; return new Promise(res => { a.goal = { x, speed, dir, res }; }); }
function pick(hot, hintText) {
  return new Promise(res => {
    if (hintText) hint(hintText);
    G.hot = hot; G.lock = false; G.onPick = res;
    if (window.__auto) shot('pick').then(() => { const h = pickOne(hot); G.ctl.x = h.x; trigger(h); });
  });
}
function tween(obj, key, to, secs) {
  return new Promise(res => {
    const from = obj[key], t0 = performance.now(), d = (FAST || window.__auto ? .02 : secs) * 1000;
    const st = () => { const k = Math.min(1, (performance.now() - t0) / d); obj[key] = from + (to - from) * k * k * (3 - 2 * k); k < 1 ? requestAnimationFrame(st) : res(); }; st();
  });
}

// ---------------- the text panel ----------------
const panel = $('#panel');
const houseEl = $('#house'), asEl = $('#as');
// Whose words are on screen. The panel leans a little toward that person's color.
function speaker(who) { panel.dataset.sp = who === 'n' || !who ? (G.as || '') : who; if (who !== 'house') houseEl.className = ''; }
function playAs(who) { G.as = who || ''; asEl.textContent = who === 'sam' ? 'You are Sam' : ''; asEl.className = who ? 'on' : ''; speaker('n'); }
function hint(t) { speaker('n'); panel.innerHTML = `<p class="hint in">${t}</p>`; }
function say(text, who = 'n', name) {
  return new Promise(res => {
    const house = who === 'house', label = name || { sam: 'Sam', you: 'You', house: 'The house' }[who];
    const line = `<p class="line ${who}"><span></span><span class="rest"></span></p>`, more = '<p class="more" style="visibility:hidden">Tap, or press Space</p>';
    speaker(who);
    // The house doesn't talk in the panel like a person. Its words appear in the room.
    if (house) { houseEl.innerHTML = `<p class="who house">${label}</p>${line}`; houseEl.className = 'on'; panel.innerHTML = more; }
    else panel.innerHTML = `${label ? `<p class="who ${who}">${label}</p>` : ''}${line}${more}`;
    const el = (house ? houseEl : panel).querySelector('.line'), a = el.firstChild, b = el.lastChild, m = panel.querySelector('.more');
    // The whole line is laid out at once and revealed in place, so words never jump to a new row.
    const show = i => { a.textContent = text.slice(0, i); b.textContent = text.slice(i); };
    if (window.__auto) { show(text.length); return res(); }
    let i = 0, done = false, due = performance.now(), raf;
    const finish = () => { done = true; cancelAnimationFrame(raf); show(text.length); m.style.visibility = ''; };
    const tick = now => {
      if (done) return;
      if (now - due > 400) due = now;
      let voiced = false;
      while (now >= due && i < text.length) { const ch = text[i++]; if (i % 2 === 0 && /\w/.test(ch)) voiced = true; due += /[.,?!…]/.test(ch) ? 190 : 26; }
      if (voiced) blip(who);
      show(i); if (i >= text.length) return finish();
      raf = requestAnimationFrame(tick);
    };
    if (FAST) finish(); else { show(0); raf = requestAnimationFrame(tick); }
    G.advance = () => { if (!done) return finish(); G.advance = null; sfx('slide', .12); res(); };
  });
}
panel.addEventListener('click', e => { if (G.advance && !e.target.closest('button,input,summary,a')) act(); });
function choose(opts, prompt, cls = '') {
  return new Promise(res => {
    speaker('n'); panel.innerHTML = `${prompt ? `<p class="line n in">${prompt}</p>` : ''}<div class="ch ${cls} in">${opts.map((o, i) => `<button class="b ${o.go ? 'go' : ''}" data-i="${i}">${esc(o.label ?? o)}</button>`).join('')}</div>`;
    const done = i => { sfx('card', .35); res(opts[i].key ?? i); };
    panel.querySelectorAll('.b').forEach(b => b.onclick = () => done(+b.dataset.i));
    if (window.__auto) shot('choose').then(() => done(Math.random() * opts.length | 0));
  });
}
/* Word slots. Each column is one slot with its own shape, color, and list of words.
   cols: [{key, kind:'who'|'verb'|'what', label, opts: [words] | (vals)=>[words], val}] */
function slots(cols, { prompt, go = 'Say it', note, extra, tpl } = {}) {
  return new Promise(res => {
    const v = {}; cols.forEach(c => v[c.key] = c.val || null);
    speaker('you'); document.body.classList.add('picking');   // the words float over the dimmed room
    const optsOf = c => typeof c.opts === 'function' ? c.opts(v) : c.opts;
    const draw = () => {
      cols.forEach(c => { const o = optsOf(c); if (v[c.key] && !o.includes(v[c.key])) v[c.key] = c.auto ? o[0] : null; if (c.auto && !v[c.key]) v[c.key] = o[0]; });
      const ready = cols.every(c => v[c.key]);
      const keep = panel.querySelector('.slots')?.scrollTop;
      panel.innerHTML = `${prompt ? `<p class="line n">${prompt}</p>` : ''}<div class="sent">${cols.map(c => `<div class="c-${c.kind}"><div class="slot ${v[c.key] ? 'full' : ''}" data-slot="${c.key}">${esc(v[c.key] || '?')}</div></div>`).join('')}</div>${note ? `<p class="hint">${note(v) || '&nbsp;'}</p>` : ''}<div class="ch"><button class="b go" id="go" ${ready ? '' : 'disabled'}>${typeof go === 'function' ? go(v) : go}</button></div><div class="slots" style="--n:${cols.length};${tpl ? `grid-template-columns:${tpl}` : ''}">${cols.map(c => `<div class="col c-${c.kind}"><h3>${c.label}</h3><div class="opts">${optsOf(c).map(o => `<button class="opt ${o === v[c.key] ? 'on' : ''}" data-key="${c.key}" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div></div>`).join('')}</div>${extra || ''}`;
      panel.querySelector('#go').onclick = () => { sfx('card', .4); document.body.classList.remove('picking'); res(v); };
      const f = panel.querySelector('#own'); if (f) f.onsubmit = e => { e.preventDefault(); const w = panel.querySelector('#ownw').value.trim().toUpperCase().slice(0, 24); if (w) { extraAdd(w); set(cols[cols.length - 1].key, w); } };
    };
    const extraAdd = w => { const c = cols[cols.length - 1]; if (Array.isArray(c.opts) && !c.opts.includes(w)) c.opts.push(w); };
    const set = (k, o) => { v[k] = o; sfx('card', .4); blip('you'); draw(); };
    slots.set = set; draw();
    if (window.__auto) { for (const c of cols) set(c.key, pickOne(optsOf(c))); cols.forEach(c => { if (!optsOf(c).includes(v[c.key])) v[c.key] = pickOne(optsOf(c)); }); draw(); shot('slots').then(() => { document.body.classList.remove('picking'); res(v); }); }
  });
}
// tap a word to place it, or drag it up into its slot
let drag = null, skip = false;
document.addEventListener('pointerdown', e => { const t = e.target.closest('.opt'); skip = false; if (t && !e.button) { drag = { t, x: e.clientX, y: e.clientY }; audioInit(); } });
document.addEventListener('pointermove', e => {
  if (!drag) return;
  if (!drag.g && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 8) { drag.g = document.createElement('div'); drag.g.className = 'ghost'; drag.g.textContent = drag.t.dataset.o; document.body.append(drag.g); sfx('slide', .25); }
  if (drag.g) { drag.g.style.left = e.clientX + 'px'; drag.g.style.top = e.clientY + 'px'; }
});
const drop = e => {
  if (!drag) return; const d = drag; drag = null; if (!d.g) return; d.g.remove(); skip = true;
  const s = document.querySelector(`[data-slot="${d.t.dataset.key}"]`)?.getBoundingClientRect();
  if (e.type === 'pointerup' && s && e.clientX > s.left - 30 && e.clientX < s.right + 30 && e.clientY > s.top - 50 && e.clientY < s.bottom + 40) slots.set(d.t.dataset.key, d.t.dataset.o);
};
document.addEventListener('pointerup', drop); document.addEventListener('pointercancel', drop);
document.addEventListener('click', e => { if (skip) { skip = false; return; } const t = e.target.closest('.opt'); if (t && slots.set) slots.set(t.dataset.key, t.dataset.o); });

const cardEl = $('#card');
async function card(title, sub, ms = 2400, thin = false) {
  speaker('n'); cardEl.className = thin ? 'on thin' : 'on'; cardEl.innerHTML = `<div><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ''}</div>`; panel.innerHTML = '';
  await wait(ms); cardEl.className = thin ? 'thin' : ''; await wait(900);
}
async function fade(on) { cardEl.innerHTML = ''; cardEl.className = on ? 'on' : ''; await wait(950); }
