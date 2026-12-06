/* Animated line drawings of the hardware and software each part of the
   guides is about, in the style of the slides: parts draw themselves in
   with glowing traces, boards stack in layers, packets run along traces,
   screens flicker on. Generic devices only and no words, so every
   language shows the same pictures. A scene only moves while it is on
   screen; with reduced motion it shows as a finished still picture. */
(() => {
  const NS = 'http://www.w3.org/2000/svg';
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const S = window.Scenes = {};

  /* ---------- shared filters, pattern and styles ---------- */
  const defs = document.createElement('div');
  defs.innerHTML = `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
<!-- Straight lines have no height or width, so the glow regions are set in page units, not by the line's own box. -->
<filter id="sg-glow" filterUnits="userSpaceOnUse" x="-500" y="-500" width="2400" height="1400"><feGaussianBlur stdDeviation="2.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="sg-bloom" filterUnits="userSpaceOnUse" x="-500" y="-500" width="2400" height="1400"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="sg-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9"/></filter>
<pattern id="sg-grid" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M26 0H0V26" fill="none" stroke="#11221a" stroke-width="1"/><circle cx="0" cy="0" r="1.3" fill="#1c3a25"/></pattern>
<radialGradient id="sg-fade-g" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<mask id="sg-fade" maskContentUnits="objectBoundingBox"><rect width="1" height="1" fill="url(#sg-fade-g)"/></mask>
<linearGradient id="sg-scr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14402a"/><stop offset="1" stop-color="#081a0e"/></linearGradient>
<linearGradient id="sg-shine" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7dff9b" stop-opacity="0"/><stop offset=".5" stop-color="#e6fff0" stop-opacity=".55"/><stop offset="1" stop-color="#7dff9b" stop-opacity="0"/></linearGradient>
</defs></svg>`;
  document.addEventListener('DOMContentLoaded', () => document.body.appendChild(defs.firstChild));
  const css = document.createElement('style');
  css.textContent = `
.scene{position:relative;margin:4px 0 28px;border:1px solid #1f3a26;border-radius:12px;overflow:hidden;
  background:radial-gradient(ellipse at 50% 35%,#102014 0%,#0b120c 60%,#0a0f0a 100%);box-shadow:inset 0 0 40px rgba(0,0,0,.5)}
.scene::after{content:'';position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(0deg,rgba(0,0,0,.16) 0 1px,transparent 1px 3px);opacity:.5}
.scene.hero{margin:26px 0 6px}
.scene svg{display:block;width:100%;height:auto;transition:transform .5s ease-out;transform-origin:50% 50%}
.sg .grid{fill:url(#sg-grid)}
.sg .ln{fill:none;stroke:#3a8550;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.sg .fl{fill:#0e1a10;stroke:#3a8550;stroke-width:2;stroke-linejoin:round;transition:stroke .4s}
.sg .hi{fill:none;stroke:#7dff9b;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;filter:url(#sg-glow)}
.sg .tr{fill:none;stroke:#173322;stroke-width:6;stroke-linecap:round;stroke-linejoin:round}
.sg .tl{fill:none;stroke:#7dff9b;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;opacity:.45;filter:url(#sg-glow)}
.sg .pcb{fill:#0b1c11;stroke:#3a8550;stroke-width:2;stroke-linejoin:round}
.sg .soc{fill:#090b0a;stroke:#56625c;stroke-width:1.6}
.sg .pin{fill:none;stroke:#c9a24f;stroke-width:1.6}
.sg .cu{fill:none;stroke:#9a6a36;stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round;opacity:.6}
.sg .metal{fill:#1a2120;stroke:#a7b2ad;stroke-width:1.5}
.sg .pad{fill:#c9a24f}
.sg .rib{fill:#5a4518;stroke:#c9a24f;stroke-width:1}
.sg .gl{fill:none;stroke:#3a8550;stroke-width:1.4;stroke-dasharray:3 5}
.sg [data-k="guides"]{transition:opacity .6s}
.sg .gold{fill:none;stroke:#d8b35c;stroke-width:1.6;stroke-linecap:round}
.sg .gfill{fill:#2b2310;stroke:#d8b35c;stroke-width:1.8;transition:fill .4s}
.sg .gfill.on{fill:#6b5520;filter:url(#sg-glow)}
.sg .wr{fill:none;stroke:#e0605a;stroke-width:2.4;stroke-linecap:round}
.sg .wb{fill:none;stroke:#7a8a80;stroke-width:2.4;stroke-linecap:round}
.sg .dash{stroke-dasharray:4 6}
.sg .scr{fill:#050d07;stroke:#3a8550;stroke-width:1.6;transition:fill .5s}
.sg .scr.on{fill:url(#sg-scr)}
.sg .ui{fill:#4fb36a;opacity:0;transition:opacity .35s}
.sg .uih{fill:#7dff9b;filter:url(#sg-glow)}
.sg .ring{fill:none;stroke:#7dff9b;stroke-width:3}
.sg .chk{fill:none;stroke:#7dff9b;stroke-width:4;stroke-linecap:round;stroke-linejoin:round}
.sg .sui.on .ui,.sg .ui.on{opacity:1}
.sg .led{fill:#16301f;transition:fill .25s}
.sg .led.on{fill:#7dff9b;filter:url(#sg-bloom)}
.sg .pk{fill:#eafff0;filter:url(#sg-bloom)}
.sg .px{fill:#7dff9b;opacity:0;transition:opacity .25s}
.sg .qrg.on .px,.sg .px.on{opacity:1}
.sg .qf{fill:none;stroke:#7dff9b;stroke-width:2.4;opacity:0;transition:opacity .3s}
.sg .qrg.on .qf,.sg .qrg.fix .qf{opacity:1}
.sg .bar{fill:#7dff9b;transform-box:fill-box;transform-origin:0 50%;transform:scaleX(0);filter:url(#sg-glow)}
.sg .shd{fill:#000;opacity:.5;filter:url(#sg-blur)}
.sg .beam{fill:#7dff9b;opacity:0;transition:opacity .4s}
.sg .beam.on{opacity:.09}
.sg .blk{transition:transform .8s cubic-bezier(.2,.8,.2,1),opacity .5s}
.sg .blk.new .fl{stroke:#7dff9b}
.sg .lay{transition:transform .9s cubic-bezier(.3,1.25,.5,1),opacity .5s}
.sg .dim{opacity:.28;transition:opacity .8s}
.sg [data-dev]{transition:opacity .35s}
.sg.focusing [data-dev]:not(.focus){opacity:.25}
.sg .focus .fl,.sg .focus .ln{stroke:#7dff9b}
.sg .fl.focus{stroke:#7dff9b;fill:#1d4a2a;filter:url(#sg-glow)}
.sg .cur{animation:sg-blink 1s steps(1) infinite}
@keyframes sg-blink{50%{opacity:0}}
.sg .case{fill:#0a110c;stroke:#3a8550;stroke-width:2;stroke-linejoin:round}
.sg .sl{opacity:0;transition:opacity .45s}
.sg .sl.on{opacity:1}
.sg .sk{fill:none;stroke:#a9dcb9;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.sg .sf{fill:#a9dcb9}
.sg .st{fill:#d4efdd;font-family:'IBM Plex Mono',monospace}
.sg .sd{fill:#6f9c7d;font-family:'IBM Plex Mono',monospace}
.sg .sa{fill:#d8b35c}
.sg .ska{fill:none;stroke:#d8b35c;stroke-width:3;stroke-linejoin:round}
.sg .tile{fill:rgba(125,255,155,.04);stroke:#a9dcb9;stroke-width:3}
.sg .sun{fill:none;stroke:#7dff9b;stroke-width:4;filter:url(#sg-glow)}
.sg .ttl{fill:#7dff9b;font-family:'IBM Plex Mono',monospace;font-weight:700;filter:url(#sg-glow)}
.sg .play{fill:rgba(125,255,155,.12);stroke:#7dff9b;stroke-width:4}
.sg .drw{fill:none;stroke:#eafff0;stroke-width:10;stroke-linecap:round;stroke-linejoin:round;filter:url(#sg-glow)}
@media (max-width:560px){.sg .sm{display:none}}
@media (prefers-reduced-motion:reduce){.scene svg,.sg .blk,.sg .lay{transition:none}.sg .cur{animation:none}}`;
  document.head.appendChild(css);

  /* ---------- drawing helpers ---------- */
  const R = (x, y, w, h, c, rx = 0, more = '') => `<rect x="${+x.toFixed(1)}" y="${+y.toFixed(1)}" width="${+w.toFixed(1)}" height="${+h.toFixed(1)}" rx="${rx}" class="${c}" ${more}/>`;
  const C = (cx, cy, r, c, more = '') => `<circle cx="${+cx.toFixed(1)}" cy="${+cy.toFixed(1)}" r="${r}" class="${c}" ${more}/>`;
  const P = (d, c, more = '') => `<path d="${d}" class="${c}" ${more}/>`;
  const L = (x1, y1, x2, y2, c, more = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${c}" ${more}/>`;
  const trace = (d, k) => P(d, 'tr') + P(d, 'tl', `data-k="${k}"`);
  const rnd = seed => () => (seed = (seed * 9301 + 49297) % 233280) / 233280;

  const chip = (x, y, w, h) => {
    let s = '';
    const n = Math.max(2, Math.round(h / 8));
    for (let i = 0; i < n; i++) { const py = y + 4 + i * (h - 8) / (n - 1); s += L(x - 4, py, x, py, 'pin') + L(x + w, py, x + w + 4, py, 'pin'); }
    return s + R(x, y, w, h, 'soc', 2);
  };
  const chip4 = (x, y, w) => {
    let s = '';
    const n = Math.max(3, Math.round(w / 6));
    for (let i = 0; i < n; i++) {
      const o = 4 + i * (w - 8) / (n - 1);
      s += L(x - 4, y + o, x, y + o, 'pin') + L(x + w, y + o, x + w + 4, y + o, 'pin') + L(x + o, y - 4, x + o, y, 'pin') + L(x + o, y + w, x + o, y + w + 4, 'pin');
    }
    return s + R(x, y, w, w, 'soc', 2) + C(x + 5, y + 5, 1.6, 'ln');
  };
  const screenUI = (sx, sy, sw, sh, kind) => {
    let u = '';
    if (kind === 'menu' || kind === 'menu2') for (let i = 0; i < 4; i++) {
      const rh = Math.max(4, (sh - 16) / 4 - 6);
      u += R(sx + 9, sy + 9 + i * (sh - 12) / 4, (sw - 18) * [.78, .56, .66, .46][i], rh, 'ui' + (i === (kind === 'menu2' ? 1 : 0) ? ' uih' : ''), 2);
    }
    if (kind === 'grid') { const cw = (sw - 30) / 3, ch = (sh - 24) / 2; for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) u += R(sx + 8 + c * (cw + 7), sy + 8 + r * (ch + 8), cw, ch, 'ui' + (r + c === 0 ? ' uih' : ''), 3); }
    if (kind === 'ring') { const cx = sx + sw / 2, cy = sy + sh / 2, r = Math.min(sw, sh) * .3; u += `<circle cx="${cx}" cy="${cy}" r="${r}" class="ui ring"/>` + C(cx, cy, r * .32, 'ui uih'); }
    if (kind === 'qrs') { const q = Math.min(sw, sh) - 14, p = q / 9, r2 = rnd(11); for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) if (r2() < .5 || (i < 2 && j < 2) || (i > 6 && j < 2) || (i < 2 && j > 6)) u += R(sx + (sw - q) / 2 + i * p, sy + 7 + j * p, p - .8, p - .8, 'ui uih'); }
    if (kind === 'tick') { const cx = sx + sw / 2, cy = sy + sh / 2; u += P(`M${cx - 22} ${cy} l14 14 l30 -30`, 'ui chk'); }
    return u;
  };
  /* The KISS Signer as its simulator shows it: a landscape touch screen
     in a case, with a USB-C port on the left edge. Its screen has the
     locked main screen, the unlocked home, and a check for a finished
     step, each traced from the simulator at 800x480 and scaled in. */
  const T = (x, y, size, c, txt, len, more = '') => `<text x="${x}" y="${y}" font-size="${size}" class="${c}"${len ? ` textLength="${len}" lengthAdjust="spacingAndGlyphs"` : ''} ${more}>${txt}</text>`;
  const kissLock = () =>
    [...Array(26)].map((_, i) => { const r2 = rnd(i + 3); return C(r2() * 800, r2() * 300, 1.6, 'sf'); }).join('') +
    `<clipPath id="kc-sun"><rect x="0" y="0" width="800" height="322"/></clipPath>` +
    `<g clip-path="url(#kc-sun)">` + C(398, 212, 172, 'sun') + [250, 272, 292, 310].map(y => L(226, y, 570, y, 'sk')).join('') + '</g>' +
    L(0, 322, 800, 322, 'sk') + [360, 400, 446].map(y => L(0, y, 800, y, 'sk', 'opacity=".35"')).join('') +
    [-300, -150, 0, 150, 300].map(d => L(400 + d * .35, 322, 400 + d * 1.6, 480, 'sk', 'opacity=".35"')).join('') +
    P('M214 333Q400 262 578 333Z', 'sk') +
    [[300, 330, 266, 214], [404, 326, 412, 222], [502, 330, 532, 216]].map(([x0, y0, x1, y1]) =>
      P(`M${x0} ${y0}Q${(x0 + x1) / 2 + 10} ${(y0 + y1) / 2} ${x1} ${y1}`, 'sk') +
      P(`M${x1} ${y1}q-30 -6 -56 18M${x1} ${y1}q30 -8 56 14M${x1} ${y1}q-12 -24 -40 -30M${x1} ${y1}q14 -24 42 -26`, 'sk')).join('') +
    T(400, 70, 72, 'ttl', 'FRUIT', 273, 'text-anchor="middle"') + T(400, 148, 72, 'ttl', 'ISLAND', 295, 'text-anchor="middle"') +
    R(246, 355, 297, 66, 'play', 33) + T(394, 403, 40, 'ttl', 'PLAY', 118, 'text-anchor="middle"') +
    T(400, 452, 22, 'st sm', 'slice the fruit \u2022 dodge the bombs', 385, 'text-anchor="middle"');
  const kissHome = () =>
    P('M24 56V24H56M744 24H776V56M24 424V456H56M776 424V456H744', 'sk') +
    T(46, 91, 46, 'st', 'KISS', 88) + L(46, 98, 186, 98, 'sk') + T(47, 113, 15, 'sd sm', 'offline bitcoin signing device', 267) +
    C(332, 58, 4.5, 'sa') + T(347, 72, 20, 'sd', 'TESTNET', 114) +
    R(559, 43, 191, 42, 'tile', 8) + T(654, 74, 24, 'st', '73C5DA0A', 144, 'text-anchor="middle"') + T(654, 101, 12, 'sd sm', 'fingerprint', 76, 'text-anchor="middle"') +
    [['Sign', 51], ['Receive', 228], ['Keys', 405], ['Settings', 583]].map(([t, x], i) => {
      const cx = x + 78, cy = 213;
      const icon = [
        P(`M${cx - 26} ${cy + 30}H${cx + 26}M${cx - 22} ${cy + 22}l4 -14 30 -30 10 10 -30 30z`, 'sk'),
        [[-30, -30], [4, -30], [-30, 4]].map(([a, b]) => R(cx + a, cy + b, 26, 26, 'sk', 2) + R(cx + a + 9, cy + b + 9, 8, 8, 'sf')).join('') + R(cx + 8, cy + 12, 6, 6, 'sf') + R(cx + 20, cy + 12, 6, 6, 'sf'),
        C(cx, cy - 18, 15, 'sk') + C(cx, cy - 18, 4, 'sk') + P(`M${cx} ${cy - 3}V${cy + 34}M${cx} ${cy + 22}h10M${cx} ${cy + 32}h10`, 'sk'),
        [-18, 0, 18].map((d, k) => L(cx - 30, cy + d, cx + 30, cy + d, 'sk') + C(cx + [-12, 8, -4][k], cy + d, 6, 'sk', 'style="fill:#0b1a11"')).join(''),
      ][i];
      return R(x, 151, 157, 178, 'tile', 10, `data-t="${i}"`) + icon + T(cx, 302, 22, 'st', t, t.length * 13.2, 'text-anchor="middle"');
    }).join('') +
    P('M48 444l12 -22 12 22z', 'ska') + T(86, 444, 22, 'st', 'encryption:', 145) + T(240, 444, 22, 'sa', 'OFF', 40) +
    T(640, 410, 12, 'sd sm', 'theme picker', 82) + C(646, 437, 6, 'sf') + T(658, 441, 12, 'st sm', 'MONO', 30);
  const kissTick = () => P('M330 240l50 50 100 -100', 'chk', 'style="stroke-width:14"');
  const kissDev = (x, y, w, id = 's', layers = ['lock', 'home']) => {
    const b = Math.round(w * .035), sw = w - 2 * b, sh = sw * .6, h = sh + 2 * b, k = sw / 800;
    const make = {lock: kissLock, home: kissHome, tick: kissTick};
    return `<g data-k="${id}">` + R(x, y, w, h, 'case', 10) + R(x - 3, y + h / 2 - 12, 7, 24, 'metal', 2) +
      R(x + b, y + b, sw, sh, 'scr', 4, `data-k="${id}scr"`) +
      `<g transform="translate(${x + b} ${y + b}) scale(${+k.toFixed(4)})" clip-path="url(#kc-${id})"><clipPath id="kc-${id}"><rect width="800" height="480" rx="10"/></clipPath>` +
      layers.map(l => `<g class="sl" data-k="${id}${l}">${make[l]()}</g>`).join('') +
      `<g data-k="${id}draw"></g></g></g>`;
  };
  /* Unlock on the main screen: draw K, I, S, S, then the home opens. */
  const kissUnlock = (s, id, at = 0) => {
    const g = s.k(id + 'draw');
    const strokes = ['M250 186V296M300 186L254 244L300 296', 'M362 186V296', 'M462 196Q426 178 414 206Q406 234 442 240Q478 248 472 276Q462 304 418 290', 'M572 196Q536 178 524 206Q516 234 552 240Q588 248 582 276Q572 304 528 290'];
    s.at(at, () => { g.innerHTML = strokes.map(d => P(d, 'drw', 'style="opacity:0"')).join(''); });
    strokes.forEach((_, i) => s.at(at + 60 + i * 650, () => { const p = g.children[i]; if (!p) return; p.style.opacity = 1; s.pen(p, 500); }));
    s.at(at + 3000, () => { g.innerHTML = ''; s.off(s.k(id + 'lock')); s.flick(s.k(id + 'scr')); s.on(s.k(id + 'home')); });
  };
  /* A signer in its three real parts, each drawn where it sits once put
     together: the main board, the screen module on top of it and the
     camera module at the corner. */
  const sigParts = (x, y, w, h) => {
    const sh = Math.round(h * .58), cx = x + w - 34, cy = y + h - 34;
    const board = `<g class="lay" data-k="pb">` + R(x, y, w, h, 'pcb', 10) +
      [[x + 7, y + 7], [x + w - 7, y + 7], [x + 7, y + h - 7], [x + w - 7, y + h - 7]].map(([a, b]) => C(a, b, 2.6, 'ln')).join('') +
      P(`M${x + 44} ${y + h - 26}H${x + 70}l8 -8V${y + 40}H${x + w - 40}M${x + 44} ${y + h - 18}H${x + 78}l10 -10H${x + w - 44}M${x + 30} ${y + 30}H${x + w - 30}M${x + 30} ${y + 52}l14 14H${x + 100}`, 'cu') +
      chip4(x + 14, y + h - 42, 26) + chip(x + 60, y + 18, 26, 14) + chip(x + 96, y + 18, 26, 14) +
      [...Array(8)].map((_, i) => R(x + 22 + i * 9, y + 6, 5, 5, 'pad')).join('') +
      R(x - 3, y + 44, 9, 26, 'metal', 2) + R(x + w / 2 - 12, y + h - 3, 24, 8, 'metal', 3) +
      R(x + w / 2 - 34, y + sh + 16, 22, 7, 'ln', 3) + R(x + w / 2 + 12, y + sh + 16, 22, 7, 'ln', 3) +
      C(x + w / 2, y + 6, 3, 'led', 'data-k="sled"') + '</g>';
    const sx = x + 10, sy = y + 12, sw = w - 20;
    const screen = `<g class="lay" data-k="ps">` + R(sx - 2, sy - 2, sw + 4, sh + 4, 'soc', 5) + R(sx + w / 2 - 30, sy + sh + 2, 30, 9, 'rib', 1) +
      R(sx + 4, sy + 4, sw - 8, sh - 8, 'scr', 3, 'data-k="sscr"') + `<g class="sui" data-k="sui">${screenUI(sx + 4, sy + 4, sw - 50, sh - 8, 'menu')}</g>` +
      qr(sx + sw - 42, sy + sh - 42, 34, 'sq', 11, 'qrg on', 5) + '</g>';
    const cam = `<g class="lay" data-k="pc">` + R(cx - 15, cy - 15, 30, 30, 'pcb', 4) + R(cx - 4, cy - 26, 8, 12, 'rib', 1) +
      C(cx, cy, 11, 'soc') + C(cx, cy, 7.5, 'ln') + C(cx, cy, 3.4, 'hi') + '</g>';
    return board + screen + cam;
  };
  const laptop = (x, y, w, id = 'l', extra = '') => {
    const h = Math.round(w * .62), sx = x + 8, sy = y + 8, sw = w - 16, sh = h - 16;
    return `<g data-k="${id}">` + R(x, y, w, h, 'fl', 8) + R(sx, sy, sw, sh, 'scr', 3, `data-k="${id}scr"`) +
      `<g class="sui" data-k="${id}ui">` + R(sx + 8, sy + 8, sw - 16, 5, 'ui', 2) + R(sx + 8, sy + 20, (sw - 16) * .45, 11, 'ui uih', 2) +
      [0, 1, 2].map(i => R(sx + 8, sy + 40 + i * 11, (sw - 16) * [.55, .42, .5][i], 5, 'ui', 2)).join('') + '</g>' + extra +
      P(`M${x - 14} ${y + h + 2}H${x + w + 14}l-10 12H${x - 4}z`, 'fl') + L(x + w / 2 - 22, y + h + 8, x + w / 2 + 22, y + h + 8, 'ln') + '</g>';
  };
  const phone = (x, y, w, h, id = 'p') => `<g data-k="${id}">` + R(x, y, w, h, 'fl', 13) + R(x + 6, y + 16, w - 12, h - 30, 'scr', 4, `data-k="${id}scr"`) +
    L(x + w / 2 - 10, y + 8, x + w / 2 + 10, y + 8, 'ln') + `<g class="sui" data-k="${id}ui">` + R(x + 12, y + 24, w - 24, 10, 'ui uih', 2) +
    [0, 1, 2, 3].map(i => R(x + 12, y + 44 + i * 12, (w - 24) * [.8, .6, .7, .5][i], 5, 'ui', 2)).join('') + '</g>' + '</g>';
  /* A mini PC: vents, power and activity LEDs, a drive bay. */
  const minipc = (x, y, w, h, id = 'n') => {
    let v = '';
    for (let i = 0; i < 8; i++) v += L(x + w - 66 + i * 7, y + 18, x + w - 66 + i * 7, y + h - 18, 'ln');
    return `<g data-k="${id}">` + R(x + 8, y + h, 16, 5, 'fl', 2) + R(x + w - 24, y + h, 16, 5, 'fl', 2) + R(x, y, w, h, 'fl', 9) + L(x + 6, y + 8, x + w - 6, y + 8, 'ln') + v +
      C(x + 22, y + 26, 7, 'ln') + L(x + 22, y + 21, x + 22, y + 26, 'ln') +
      C(x + 40, y + 26, 3.4, 'led', `data-k="${id}led"`) + C(x + 52, y + 26, 3.4, 'led', `data-k="${id}act"`) +
      R(x + 14, y + h - 30, w * .42, 14, 'ln', 3) + L(x + 22, y + h - 23, x + 14 + w * .42 - 10, y + h - 23, 'ln') + '</g>';
  };
  const card = (x, y, w, h, id = 'c') => {
    const cx = x + w * .14, cy = y + h * .36, cw = w * .22, ch = h * .34;
    return `<g data-k="${id}">` + R(x, y, w, h, 'fl', 9) + R(cx, cy, cw, ch, 'gfill', 4, `data-k="${id}chip"`) +
      L(cx + cw / 2, cy, cx + cw / 2, cy + ch, 'gold') + L(cx, cy + ch / 3, cx + cw, cy + ch / 3, 'gold') + L(cx, cy + ch * 2 / 3, cx + cw, cy + ch * 2 / 3, 'gold') +
      L(x + w * .5, y + h * .72, x + w - 14, y + h * .72, 'ln') + L(x + w * .5, y + h * .84, x + w - 30, y + h * .84, 'ln') +
      C(x + w - 20, y + 18, 7, 'ln') + C(x + w - 30, y + 18, 7, 'ln') + '</g>';
  };
  const reader = (x, y, w, h, id = 'r') => `<g data-k="${id}">` + R(x, y, w, h, 'fl', 9) + R(x + 12, y - 4, w - 24, 8, 'fl', 3) +
    L(x + 16, y + h - 14, x + 50, y + h - 14, 'ln') + C(x + w - 16, y + h - 15, 4, 'led', `data-k="${id}led"`) + '</g>';
  const server = (x, y, w, h, id = 'sv') => `<g data-k="${id}">` + [0, 1, 2].map(i => R(x, y + i * h / 3, w, h / 3 - 3, 'fl', 3) + C(x + w - 10, y + i * h / 3 + h / 6 - 1, 2.6, 'led on') + L(x + 8, y + i * h / 3 + h / 6 - 1, x + w / 2, y + i * h / 3 + h / 6 - 1, 'ln')).join('') + '</g>';
  const terminal = (x, y, w, h, id = 't', n = 6) => {
    const r2 = rnd(5);
    let s = `<g data-k="${id}">` + R(x, y, w, h, 'fl', 9) + L(x, y + 20, x + w, y + 20, 'ln') + [0, 1, 2].map(i => C(x + 13 + i * 11, y + 10, 3, 'ln')).join('');
    for (let i = 0; i < n; i++) { const ly = y + 32 + i * ((h - 44) / (n - 1 || 1)); s += `<g class="sui" data-k="${id}l${i}">` + R(x + 14, ly, 7, 6, 'ui uih', 1) + R(x + 27, ly, (w - 50) * (.35 + r2() * .55), 6, 'ui', 2) + '</g>'; }
    return s + R(x + 14, y + h - 16, 8, 10, 'uih cur', 1, `data-k="${id}cur"`) + '</g>';
  };
  const qr = (x, y, s, id = 'q', mod = 17, cls = 'qrg', seed = 7) => {
    const p = s / mod, r2 = rnd(seed); let o = '';
    const inF = (i, j) => (i < 6 && j < 6) || (i > mod - 7 && j < 6) || (i < 6 && j > mod - 7);
    for (let i = 0; i < mod; i++) for (let j = 0; j < mod; j++) if (!inF(i, j) && r2() < .48) o += R(x + i * p + .6, y + j * p + .6, p - 1.2, p - 1.2, 'px');
    [[0, 0], [mod - 5, 0], [0, mod - 5]].forEach(([i, j]) => { o += R(x + i * p + 1, y + j * p + 1, 5 * p - 2, 5 * p - 2, 'qf', 1.5) + R(x + (i + 1.6) * p, y + (j + 1.6) * p, 1.8 * p, 1.8 * p, 'px fp'); });
    return `<g class="${cls}" data-k="${id}">${o}</g>`;
  };
  const gauge = (cx, cy, r, id = 'g') => {
    const pt = a => [cx + r * Math.cos(a), cy + r * Math.sin(a)].map(v => +v.toFixed(1));
    const a0 = Math.PI * .8, a1 = Math.PI * 2.2, [x0, y0] = pt(a0), [x1, y1] = pt(a1);
    const arc = `M${x0} ${y0}A${r} ${r} 0 1 1 ${x1} ${y1}`;
    let ticks = '';
    for (let i = 0; i <= 8; i++) { const a = a0 + (a1 - a0) * i / 8, [ax, ay] = pt(a), [bx, by] = [cx + (r - 9) * Math.cos(a), cy + (r - 9) * Math.sin(a)]; ticks += L(ax.toFixed(1), ay.toFixed(1), bx.toFixed(1), by.toFixed(1), 'ln'); }
    return `<g data-k="${id}">` + P(arc, 'tr') + ticks + P(arc, 'hi', `data-k="${id}v" data-late="1" pathLength="1" style="stroke-dasharray:0 1"`) +
      `<g data-k="${id}n" style="transform-origin:${cx}px ${cy}px;transform:rotate(-120deg);transition:transform 1s cubic-bezier(.3,1.4,.5,1)">` + L(cx, cy, cx, cy - r + 14, 'hi') + '</g>' + C(cx, cy, 6, 'fl') + '</g>';
  };
  const lock = (x, y, id = 'lk') => `<g data-k="${id}">` + `<g data-k="${id}s" style="transition:transform .4s cubic-bezier(.3,1.6,.5,1);transform:translateY(-8px)">` + P(`M${x + 6} ${y + 14}V${y + 7}a8 8 0 0 1 16 0V${y + 14}`, 'ln') + '</g>' + R(x, y + 14, 28, 22, 'fl', 4) + C(x + 14, y + 25, 3, 'led', `data-k="${id}led"`) + '</g>';

  /* ---------- stage: timing and moves for one scene ---------- */
  function stage(box, svg) {
    const s = {svg, box, still: still.matches, vis: false};
    s.k = n => svg.querySelector(`[data-k="${n}"]`);
    s.ks = pre => [...svg.querySelectorAll(`[data-k^="${pre}"]`)];
    s.at = (ms, f) => { if (s.still) return f(); setTimeout(() => { if (box.isConnected) f(); }, ms); };
    s.loop = (period, f, first = 0) => {
      if (s.still) return f();
      const tick = () => { if (!box.isConnected) return; if (s.vis && !document.hidden) f(); setTimeout(tick, period); };
      setTimeout(tick, first);
    };
    s.on = (el, c = 'on', ms) => { [].concat(el).forEach(e => e && e.classList.add(c)); if (ms && !s.still) s.at(ms, () => s.off(el, c)); };
    s.off = (el, c = 'on') => [].concat(el).forEach(e => e && e.classList.remove(c));
    s.anim = (el, kf, o = {}) => el && el.animate(kf, Object.assign({duration: 600, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'forwards'}, o, s.still ? {duration: 0, delay: 0} : {}));
    s.flick = el => { s.on(el); if (!s.still) s.anim(el, [{opacity: 0}, {opacity: 1}, {opacity: .25}, {opacity: 1}, {opacity: .6}, {opacity: 1}], {duration: 520, fill: 'none'}); };
    /* A glowing packet runs along a path. */
    s.run = (path, dur = 1000, back = false) => new Promise(done => {
      if (s.still || !path) return done();
      const len = path.getTotalLength(), dot = document.createElementNS(NS, 'circle');
      dot.setAttribute('r', 4.6); dot.setAttribute('class', 'pk');
      path.parentNode.appendChild(dot);
      const t0 = performance.now();
      const step = now => {
        let p = Math.min(1, (now - t0) / dur); const e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
        const pt = path.getPointAtLength((back ? 1 - e : e) * len);
        dot.setAttribute('cx', pt.x); dot.setAttribute('cy', pt.y);
        if (p < 1 && box.isConnected) requestAnimationFrame(step); else { dot.remove(); done(); }
      };
      requestAnimationFrame(step);
    });
    s.path = d => { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); p.setAttribute('fill', 'none'); svg.appendChild(p); return p; };
    /* Draw a single late element in, like a pen stroke. */
    s.pen = (el, dur = 500) => {
      if (!el) return;
      el.setAttribute('pathLength', 1); el.style.strokeDasharray = '1 1';
      if (s.still) { el.style.strokeDashoffset = 0; return; }
      s.anim(el, [{strokeDashoffset: 1}, {strokeDashoffset: 0}], {duration: dur});
    };
    /* A chain of blocks; new ones come out on the left and push the rest. */
    s.chain = (g, {x0, y, size = 34, gap = 16, max = 4, n = 3}) => {
      const blocks = [];
      const make = () => { const b = document.createElementNS(NS, 'g'); b.setAttribute('class', 'blk');
        b.innerHTML = R(0, 0, size, size, 'fl', 5) + L(7, 9, size - 7, 9, 'ln') + L(7, size / 2, size - 13, size / 2, 'ln') + L(7, size - 9, size - 10, size - 9, 'ln') + L(-gap + 2, size / 2, -2, size / 2, 'hi');
        g.appendChild(b); return b; };
      const place = () => blocks.forEach((b, i) => { b.style.transform = `translate(${x0 + i * (size + gap)}px,${y}px)`; b.style.opacity = i >= max ? 0 : 1; });
      for (let i = 0; i < n; i++) blocks.push(make());
      place();
      return {push() {
        const b = make(); b.style.transition = 'none'; b.style.transform = `translate(${x0 - size * .6}px,${y}px) scale(.4)`; b.style.opacity = 0;
        blocks.unshift(b); b.getBoundingClientRect(); b.style.transition = ''; b.classList.add('new'); place();
        s.at(900, () => b.classList.remove('new'));
        if (blocks.length > max + 1) { const old = blocks.pop(); s.at(700, () => old.remove()); }
      }};
    };
    return s;
  }

  /* Draw every line of a scene in, in order, like the slides' traces. */
  function drawIn(s) {
    const els = [...s.svg.querySelectorAll('.ln,.hi,.fl,.tr,.tl,.gold,.gfill,.wr,.wb,.pcb,.case,.soc,.pin,.cu,.metal')].filter(e => !e.closest('[data-late]') && !e.classList.contains('dash'));
    if (s.still) return;
    const step = Math.min(16, 1000 / els.length);
    els.forEach((e, i) => {
      e.setAttribute('pathLength', 1);
      e.style.strokeDasharray = '1 1';
      const a = e.animate([{strokeDashoffset: 1}, {strokeDashoffset: 0}], {duration: 700, delay: i * step, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'backwards'});
      a.onfinish = () => { e.style.strokeDasharray = ''; e.removeAttribute('pathLength'); };
      if (e.classList.contains('fl') || e.classList.contains('gfill')) e.animate([{fillOpacity: 0}, {fillOpacity: 1}], {duration: 500, delay: i * step + 300, fill: 'backwards'});
    });
  }

  /* ---------- the scenes ---------- */
  const W = 760, H = 220;
  const flash = (kind) => ({
    svg: laptop(70, 42, 190, 'l', R(96, 136, 138, 8, 'ln', 4) + R(98, 138, 134, 4, 'bar', 2, 'data-k="prog"')) +
      trace('M282 166C360 166 372 118 468 118', 'cab') + kissDev(470, 40, 220, 's', [kind]),
    play(s) {
      s.on(s.k('lui'));
      s.loop(7800, () => {
        s.off([s.k('sscr'), s.k('s' + kind)]);
        s.anim(s.k('prog'), [{transform: 'scaleX(0)'}, {transform: 'scaleX(1)'}], {duration: 2600, easing: 'linear'});
        for (let i = 0; i < 11; i++) s.at(i * 230, () => s.run(s.k('cab'), 800));
        s.at(2900, () => { s.flick(s.k('sscr')); s.at(250, () => s.on(s.k('s' + kind))); });
      }, 300);
    },
  });
  const SC = {};

  SC.home = {
    w: 1200, h: 330,
    svg:
      trace('M296 182H340Q350 182 350 192V194Q350 204 360 204H454', 'ta') +
      trace('M175 270V294Q175 306 187 306H1098Q1110 306 1110 294V170Q1110 158 1098 158H1080', 'tb') +
      trace('M240 270V280Q240 290 250 290H668Q680 290 680 278V263H690', 'tc') +
      `<g data-dev="tools">` + laptop(60, 110, 232, 'l', qr(198, 126, 78, 'lqr', 15)) + '</g>' +
      `<g data-dev="signers">` +
        `<g data-k="guides">` + P('M455 34V112M625 34V112M455 34H625', 'gl') + P('M640 112H690V160M670 222H640', 'gl') + '</g>' +
        sigParts(455, 112, 170, 150) + '</g>' +
      `<g data-dev="javacards">` + card(712, 176, 98, 62, 'c') + reader(690, 236, 142, 52, 'r') + '</g>' +
      `<g data-dev="nodes">` + minipc(900, 112, 180, 92, 'n') + `<g data-k="chain"></g>` + '</g>',
    init(s) {
      this.ch = s.chain(s.k('chain'), {x0: 905, y: 238, size: 32, gap: 14, max: 5, n: 3});
      /* The signer starts in parts: the screen module lifted off the
         board and the camera module set aside, with guide lines. */
      if (s.still) { s.k('guides').style.opacity = 0; return; }
      s.k('ps').style.transform = 'translate(0px,-96px)';
      s.k('pc').style.transform = 'translate(62px,-62px)';
    },
    play(s) {
      s.at(1200, () => { s.k('ps').style.transform = 'none'; });
      s.at(1700, () => { s.k('pc').style.transform = 'none'; });
      s.at(2400, () => { s.k('guides').style.opacity = 0; s.flick(s.k('sscr')); s.at(200, () => s.on(s.k('sui'))); s.on(s.k('sled')); s.on(s.k('lscr')); s.on(s.k('lui')); s.on(s.k('nled')); });
      s.loop(10500, () => {
        s.on(s.k('lqr'));
        s.at(300, () => s.run(s.k('ta'), 1200));
        s.at(1500, () => { s.flick(s.k('sscr')); s.on(s.k('sled'), 'on', 1600); });
        s.at(2300, () => s.run(s.k('ta'), 1200, true));
        s.at(3500, () => { s.off(s.k('lqr')); s.run(s.k('tb'), 1900); });
        s.at(5400, () => { s.on(s.k('nact'), 'on', 600); this.ch.push(); });
        s.at(6000, () => s.run(s.k('tc'), 1300));
        s.at(7300, () => { s.on(s.k('cchip'), 'on', 1400); s.on(s.k('rled'), 'on', 1400); });
      }, 3200);
    },
  };

  SC['signers-start'] = {
    w: 560, h: 344,
    svg: kissDev(14, 10, 532, 'a'),
    play(s) {
      s.at(500, () => { s.flick(s.k('ascr')); s.on(s.k('alock')); });
      s.loop(12000, () => {
        s.off(s.k('ahome')); s.on(s.k('alock'));
        kissUnlock(s, 'a', 1400);
      }, 600);
    },
  };
  SC['signers-flash'] = flash('tick');
  SC['signers-kern'] = flash('tick');
  SC['signers-kiss'] = flash('lock');
  SC['signers-seedsigner'] = flash('tick');
  SC['signers-more'] = {
    svg: kissDev(440, 33, 240, 's', ['lock']) + R(426, 100, 16, 22, 'fl', 3) +
      `<g data-k="bat">` + R(110, 128, 116, 50, 'fl', 8) + R(226, 143, 8, 20, 'fl', 2) + [0, 1, 2, 3].map(i => R(119 + i * 26, 137, 20, 32, 'ui uih', 3, `data-k="lv${i}"`)).join('') + '</g>' +
      P('M234 149C330 149 340 107 428 107', 'wr') + P('M234 157C334 157 344 115 428 115', 'wb'),
    init(s) { if (!s.still) { s.k('bat').style.transform = 'translateX(-60px)'; s.k('bat').style.opacity = 0; } },
    play(s) {
      s.anim(s.k('bat'), [{transform: 'translateX(-60px)', opacity: 0}, {transform: 'none', opacity: 1}], {duration: 900, delay: 300});
      s.at(1300, () => { s.flick(s.k('sscr')); s.at(200, () => s.on(s.k('slock'))); });
      let lv = 0;
      s.loop(650, () => { const segs = s.ks('lv'); segs.forEach((e, i) => e.classList.toggle('on', i <= lv % 5 - 1 || lv % 5 === 4 && i < 4)); lv++; }, 1400);
    },
  };

  SC['nodes-understand'] = {
    svg: [[48, 44], [36, 118], [82, 186], [150, 30]].map(([x, y], i) => trace(`M${x + 11} ${y}C${x + 90} ${y} 200 112 288 112`, 'in' + i) + C(x, y, 11, 'fl') + C(x, y, 3.4, 'led on')).join('') +
      minipc(290, 70, 170, 84, 'n') + `<g data-k="chain"></g>` + P('M352 54l9 9l18 -20', 'chk', 'data-late="1" data-k="tick" style="stroke-dasharray:1 1;stroke-dashoffset:1"') +
      `<g data-k="far">` + server(648, 16, 78, 54, 'sv') + P('M646 50C560 44 470 52 420 70', 'ln dash') + '</g>' +
      `<g data-late="1" data-k="x">` + L(522, 40, 546, 64, 'hi', 'data-k="x1"') + L(546, 40, 522, 64, 'hi', 'data-k="x2"') + '</g>',
    init(s) { this.ch = s.chain(s.k('chain'), {x0: 506, y: 95, size: 34, gap: 16, max: 4, n: 3}); },
    play(s) {
      s.at(1500, () => { s.on(s.k('far'), 'dim'); s.pen(s.k('x1')); s.at(200, () => s.pen(s.k('x2'))); s.on(s.k('nled')); });
      let i = 0;
      s.loop(2300, () => {
        const p = s.k('in' + (i++ % 4));
        s.run(p, 900).then(() => { s.on(s.k('nact'), 'on', 500); const t = s.k('tick'); s.pen(t, 350); s.at(900, () => t.style.strokeDashoffset = 1); this.ch.push(); });
      }, 1800);
    },
  };
  /* A node on a small board computer, seen from above: the board, an SSD
     stick that docks onto it, the case and the lid. Generic, no real
     board, since many boards and mini PCs run a node. */
  SC['nodes-hardware'] = {
    svg: trace('M40 150H252', 'pw') +
      `<g data-k="case">` + R(270, 34, 220, 156, 'fl', 12) + [[284, 48], [476, 48], [284, 176], [476, 176]].map(([a, b]) => C(a, b, 5, 'ln')).join('') +
        R(262, 120, 10, 20, 'fl', 2) + R(262, 70, 10, 30, 'fl', 2) + '</g>' +
      `<g class="lay" data-k="mb">` + R(286, 50, 188, 124, 'pcb', 6) +
        P('M300 140H330l10 -10H380M300 148H336l10 -10H380M420 80V120l10 10H460', 'cu') +
        R(338, 68, 46, 46, 'soc', 4) + [...Array(8)].map((_, i) => L(343 + i * 5.2, 72, 343 + i * 5.2, 110, 'ln')).join('') +
        chip(396, 70, 20, 14) + chip(396, 96, 20, 14) +
        [...Array(10)].map((_, i) => R(300 + i * 9, 55, 5, 5, 'pad') + R(300 + i * 9, 62, 5, 5, 'pad')).join('') +
        R(276, 74, 24, 22, 'metal', 2) + R(276, 116, 24, 28, 'metal', 2) + L(281, 128, 295, 128, 'ln') +
        R(300, 154, 16, 12, 'metal', 2) + C(462, 62, 3.2, 'led', 'data-k="pled"') + '</g>' +
      `<g class="lay" data-k="ssd">` + R(318, 152, 112, 18, 'pcb', 3) + [...Array(6)].map((_, i) => R(320 + i * 3, 155, 1.6, 12, 'pad')).join('') +
        chip(342, 155, 26, 12) + chip(378, 155, 26, 12) + C(424, 161, 2.6, 'ln') + '</g>' +
      `<g class="lay" data-k="lid">` + R(270, 34, 220, 156, 'fl', 12) + [...Array(10)].map((_, i) => L(318 + i * 12, 70, 318 + i * 12, 154, 'ln')).join('') +
        C(458, 168, 3.6, 'led', 'data-k="lled"') + C(470, 168, 3.6, 'led', 'data-k="aled"') + '</g>',
    init(s) {
      if (s.still) return;
      s.k('mb').style.transform = 'translate(-226px,0px)';
      s.k('ssd').style.transform = 'translate(-226px,46px)';
      s.k('lid').style.transform = 'translate(250px,0px)';
      s.k('lid').style.opacity = .9;
    },
    play(s) {
      s.at(1000, () => { s.k('ssd').style.transform = 'translate(-226px,0px)'; });
      s.at(1800, () => { s.k('mb').style.transform = 'none'; s.k('ssd').style.transform = 'none'; });
      s.at(2800, () => { s.k('lid').style.transform = 'none'; s.k('lid').style.opacity = 1; });
      s.at(3700, () => s.run(s.k('pw'), 700).then(() => { s.on(s.k('lled')); s.on(s.k('pled')); }));
      s.loop(1600, () => { s.run(s.k('pw'), 1100); s.on(s.k('aled'), 'on', 250); s.at(450, () => s.on(s.k('aled'), 'on', 200)); }, 4600);
    },
  };
  SC['nodes-core'] = {
    svg: [[52, 36], [34, 104], [62, 176], [140, 26], [150, 196]].map(([x, y], i) => trace(`M${x + 11} ${y}C${x + 80} ${y} 170 112 248 112`, 'in' + i) + C(x, y, 11, 'fl') + C(x, y, 3.4, 'led on')).join('') +
      minipc(250, 70, 160, 84, 'n') + `<g data-k="chain"></g>` + R(450, 152, 280, 10, 'ln', 5) + R(453, 155, 274, 4, 'bar', 2, 'data-k="sync"'),
    init(s) { this.ch = s.chain(s.k('chain'), {x0: 452, y: 95, size: 34, gap: 16, max: 5, n: 3}); this.v = .15; },
    play(s) {
      s.at(1000, () => { s.on(s.k('nled')); s.anim(s.k('sync'), [{transform: 'scaleX(0)'}, {transform: `scaleX(${this.v})`}]); });
      let i = 0;
      s.loop(1600, () => {
        s.run(s.k('in' + (i++ % 5)), 800).then(() => {
          s.on(s.k('nact'), 'on', 400); this.ch.push();
          const from = this.v; this.v = this.v >= .98 ? .12 : Math.min(1, this.v + .11);
          s.anim(s.k('sync'), [{transform: `scaleX(${from})`}, {transform: `scaleX(${this.v})`}], {duration: from > this.v ? 0 : 600});
        });
      }, 1400);
    },
  };
  SC['nodes-electrs'] = {
    svg: (() => {
      let t = '';
      const leaf = i => 87 + i * 70, mid = [122, 262, 402];
      for (let i = 0; i < 6; i++) t += P(`M${leaf(i)} 160V122`, 'ln') + P(`M${leaf(i)} 112L${mid[i >> 1]} 80`, 'ln') + C(leaf(i), 116, 5.5, 'fl') + C(leaf(i), 116, 2.6, 'led', `data-k="lf${i}"`);
      mid.forEach((m, j) => { t += P(`M${m} 70L262 38`, 'ln') + C(m, 75, 6.5, 'fl') + C(m, 75, 3, 'led', `data-k="md${j}"`); });
      t += C(262, 32, 8, 'fl') + C(262, 32, 3.6, 'led', 'data-k="root"');
      for (let i = 0; i < 6; i++) t += R(leaf(i) - 17, 162, 34, 34, 'fl', 5) + L(leaf(i) - 10, 172, leaf(i) + 10, 172, 'ln') + L(leaf(i) - 10, 180, leaf(i) + 4, 180, 'ln') + (i ? L(leaf(i) - 51, 179, leaf(i) - 19, 179, 'hi') : '');
      return t + trace('M272 32H540Q552 32 552 44V84Q552 96 564 96H572', 'q') + laptop(572, 40, 160, 'l');
    })(),
    play(s) {
      s.on(s.k('lscr')); s.on(s.k('lui'));
      for (let i = 0; i < 6; i++) s.at(900 + i * 140, () => s.on(s.k('lf' + i)));
      [0, 1, 2].forEach(j => s.at(1800 + j * 150, () => s.on(s.k('md' + j))));
      s.at(2300, () => s.on(s.k('root')));
      s.loop(3800, () => {
        const i = Math.floor(Math.random() * 6), m = [122, 262, 402][i >> 1];
        s.run(s.k('q'), 900, true).then(() => {
          const p = s.path(`M262 32L${m} 75L${87 + i * 70} 116`);
          s.run(p, 700).then(() => { s.on(s.k('lf' + i), 'focus'); s.run(p, 700, true).then(() => { p.remove(); s.run(s.k('q'), 900); }); });
        });
      }, 2700);
    },
  };
  SC['nodes-understand'].w = W;
  SC['nodes-more'] = {
    svg: terminal(46, 28, 300, 164, 't', 7) + trace('M346 112C410 112 430 122 498 122', 'q') + minipc(500, 78, 190, 90, 'n'),
    play(s) {
      s.on(s.k('nled'));
      s.loop(5600, () => {
        for (let i = 0; i < 7; i++) s.off(s.k('tl' + i));
        s.on(s.k('tl0'));
        s.at(400, () => s.run(s.k('q'), 800).then(() => { s.on(s.k('nact'), 'on', 400); s.run(s.k('q'), 800, true).then(() => { for (let i = 1; i < 7; i++) s.at(i * 120, () => s.on(s.k('tl' + i))); }); }));
      }, 900);
    },
  };

  SC['javacards-start'] = {
    svg: laptop(70, 48, 190, 'l') + trace('M282 168C330 168 330 150 370 150', 'cab') + reader(370, 122, 150, 58, 'r') +
      `<g data-k="cw"><clipPath id="sg-cc"><rect x="560" y="44" width="170" height="108" rx="9"/></clipPath>` + card(560, 44, 170, 108, 'c') +
      `<rect x="520" y="40" width="40" height="120" fill="url(#sg-shine)" clip-path="url(#sg-cc)" data-k="shine" data-late="1"/></g>`,
    play(s) {
      s.on(s.k('lscr')); s.on(s.k('lui'));
      s.loop(3200, () => { s.anim(s.k('shine'), [{transform: 'translateX(0)'}, {transform: 'translateX(220px)'}], {duration: 1100, easing: 'ease-in-out', fill: 'none'}); s.on(s.k('rled'), 'on', 600); s.on(s.k('cchip'), 'on', 900); }, 1500);
    },
  };
  SC['javacards-install'] = {
    svg: laptop(46, 46, 190, 'l') + trace('M258 166C310 166 330 160 372 160', 'cab') +
      `<g data-k="cw">` + card(398, 14, 116, 74, 'c') + R(420, -4, 22, 16, 'ui uih', 3, 'data-k="app"') + '</g>' + reader(372, 130, 170, 60, 'r') + lock(620, 96, 'lk'),
    init(s) { s.k('cw').style.transform = 'translateY(-10px)'; s.k('app').style.opacity = 0; },
    play(s) {
      s.on(s.k('lscr')); s.on(s.k('lui'));
      s.loop(7000, () => {
        const cw = s.k('cw'), app = s.k('app');
        s.k('lks').style.transform = 'translateY(-8px)'; s.off(s.k('lkled')); s.off(s.k('rled'));
        s.anim(cw, [{transform: 'translateY(-14px)'}, {transform: 'translateY(64px)'}], {duration: 900, delay: 200});
        s.at(1100, () => { s.on(s.k('rled')); s.on(s.k('cchip'), 'on', 2400); for (let i = 0; i < 6; i++) s.at(i * 260, () => s.run(s.k('cab'), 700)); });
        s.at(2700, () => s.anim(app, [{opacity: 0, transform: 'translate(-3px,-20px)'}, {opacity: 1, transform: 'translate(-3px,45px)'}], {duration: 700}));
        s.at(3500, () => { s.k('lks').style.transform = 'translateY(0)'; s.on(s.k('lkled')); });
        if (!s.still) s.at(6300, () => { s.anim(app, [{opacity: 1}, {opacity: 0}], {duration: 300}); s.anim(cw, [{transform: 'translateY(64px)'}, {transform: 'translateY(-14px)'}], {duration: 600}); });
      }, 500);
    },
  };
  SC['javacards-setup'] = {
    svg: `<g data-k="cw">` + card(214, 70, 120, 76, 'c') + '</g>' + reader(196, 130, 158, 58, 'r') + trace('M354 158C420 158 430 120 506 120', 'cab') +
      laptop(508, 40, 200, 'l', P('M608 72l22 8v18c0 16-10 26-22 32c-12-6-22-16-22-32v-18z', 'hi', 'data-k="shield" data-late="1"') + P('M598 98l7 7l13 -14', 'chk', 'data-k="ok" data-late="1"')),
    play(s) {
      s.on(s.k('lscr')); s.on(s.k('rled'));
      s.loop(5200, () => {
        s.k('shield').style.opacity = 0; s.k('ok').style.opacity = 0;
        s.on(s.k('cchip'), 'on', 2000);
        for (let i = 0; i < 4; i++) s.at(i * 300, () => s.run(s.k('cab'), 800, i % 2 === 1));
        s.at(1700, () => { s.k('shield').style.opacity = 1; s.pen(s.k('shield'), 700); s.at(600, () => { s.k('ok').style.opacity = 1; s.pen(s.k('ok'), 350); }); });
      }, 900);
    },
  };
  SC['javacards-more'] = {
    svg: card(240, 36, 280, 160, 'c') + R(290, 14, 40, 26, 'ui uih', 4, 'data-k="old"') + R(290, 14, 40, 26, 'ui', 4, 'data-k="nw" style="fill:#e6fff0"') +
      P('M560 80h80m-20 -16l20 16l-20 16', 'ln') + P('M640 140h-80m20 -16l-20 16l20 16', 'ln'),
    play(s) {
      let a = s.k('old'), b = s.k('nw');
      a.style.opacity = 1; a.style.transform = 'translateY(94px)'; b.style.opacity = 0;
      s.loop(3600, () => {
        s.anim(a, [{transform: 'translateY(94px)', opacity: 1}, {transform: 'translateY(-10px)', opacity: 0}], {duration: 800});
        s.at(700, () => { s.anim(b, [{transform: 'translateY(-20px)', opacity: 0}, {transform: 'translateY(94px)', opacity: 1}], {duration: 800}); s.on(s.k('cchip'), 'on', 1200); });
        s.at(1600, () => { [a, b] = [b, a]; });
      }, 1200);
    },
  };

  SC['tools-t1'] = {
    svg: terminal(36, 26, 250, 168, 't', 7) + gauge(420, 124, 64, 'g') + qr(560, 36, 150, 'q', 17, 'qrg fix', 9),
    play(s) {
      s.loop(4200, () => {
        for (let i = 0; i < 7; i++) { s.off(s.k('tl' + i)); s.at(i * 140, () => s.on(s.k('tl' + i))); }
        const v = .35 + Math.random() * .55;
        s.k('gn').style.transform = `rotate(${-126 + 252 * v}deg)`; s.k('gv').style.strokeDasharray = `${v} 1`;
        const px = [...s.k('q').querySelectorAll('.px')]; px.forEach(p => p.classList.remove('on')); px.forEach((p, i) => s.at(Math.random() * 1000, () => p.classList.add('on')));
      }, 1200);
    },
  };
  SC['tools-t2'] = {
    svg: R(30, 26, 340, 168, 'fl', 12) + L(30, 52, 370, 52, 'ln') + [0, 1, 2].map(i => C(46 + i * 12, 39, 3, 'ln')).join('') + gauge(118, 134, 54, 'g') + gauge(282, 134, 54, 'h') +
      [0, 1, 2].map(i => R(410, 46 + i * 46, 40, 34, 'fl', 5) + R(416, 52 + i * 46, 28 * [.9, .6, .4][i], 22, 'ui uih', 3, `style="opacity:.55"`)).join('') + P('M458 112H500', 'ln dash') + `<g data-k="chain"></g>`,
    init(s) { this.ch = s.chain(s.k('chain'), {x0: 524, y: 95, size: 34, gap: 14, max: 4, n: 3}); },
    play(s) {
      s.loop(2600, () => {
        ['g', 'h'].forEach(k => { const v = .25 + Math.random() * .65; s.k(k + 'n').style.transform = `rotate(${-126 + 252 * v}deg)`; s.k(k + 'v').style.strokeDasharray = `${v} 1`; });
        s.at(900, () => this.ch.push());
      }, 1000);
    },
  };
  SC['tools-t3'] = {
    svg: R(40, 20, 196, 180, 'fl', 10) + qr(58, 34, 160, 'q', 17, 'qrg fix', 3) + `<polygon points="460,112 236,24 236,196" class="beam" data-k="beam"/>` +
      L(56, 34, 220, 34, 'hi', 'data-k="scan" data-late="1" style="opacity:0"') + kissDev(460, 40, 230, 's', ['tick']),
    play(s) {
      const px = [...s.k('q').querySelectorAll('.px')];
      s.loop(6400, () => {
        s.off([s.k('sscr'), s.k('stick'), s.k('beam')]); px.forEach(p => p.classList.remove('on'));
        px.forEach(p => s.at(200 + Math.random() * 1100, () => p.classList.add('on')));
        s.at(1500, () => { s.on(s.k('beam')); s.anim(s.k('scan'), [{transform: 'translateY(0)', opacity: 1}, {transform: 'translateY(160px)', opacity: 1}], {duration: 1200, easing: 'ease-in-out', fill: 'none'}); });
        s.at(2800, () => { s.off(s.k('beam')); s.flick(s.k('sscr')); s.on(s.k('stick')); s.pen(s.k('stick').querySelector('.chk'), 400); });
      }, 900);
    },
  };

  const commit = (x, y, k) => C(x, y, 6, 'fl', k ? `data-k="${k}"` : '');
  SC['contribute-t1'] = {
    svg: P('M40 150H720', 'hi') + P('M150 150Q170 80 220 80H500Q550 80 570 150', 'ln') + P('M300 150Q320 200 360 200H470', 'ln dash') +
      [70, 120, 600, 660, 700].map(x => commit(x, 150)).join('') + [250, 330, 410, 470].map((x, i) => commit(x, 80, 'b' + i)).join('') + C(570, 150, 8, 'fl', 'data-k="m"') +
      commit(360, 200, 'p0') + commit(430, 200, 'p1'),
    play(s) {
      s.loop(4400, () => {
        [0, 1, 2, 3].forEach(i => s.at(i * 320, () => s.on(s.k('b' + i), 'focus', 3000)));
        s.at(1500, () => s.run(s.path('M470 80H500Q550 80 570 150'), 700).then(() => s.on(s.k('m'), 'focus', 1800)));
        s.at(500, () => { s.on(s.k('p0'), 'focus', 2600); s.at(400, () => s.on(s.k('p1'), 'focus', 2200)); });
      }, 900);
    },
  };
  SC['contribute-t2'] = {
    svg: C(80, 110, 9, 'fl') + C(80, 110, 3.5, 'led on') +
      trace('M89 110C160 110 170 46 250 46H372', 'a') + trace('M89 110H372', 'b') + trace('M89 110C160 110 170 176 250 176H372', 'c') +
      C(392, 46, 18, 'hi') + C(392, 46, 4, 'uih ui on') +
      C(382, 98, 5, 'hi') + C(382, 124, 5, 'hi') + C(404, 98, 5, 'hi') + P('M382 103V119M404 103V112Q404 120 396 122', 'hi') +
      R(372, 160, 42, 30, 'fl', 3) + P('M372 162l21 15l21 -15', 'ln') + lock(420, 150, 'lk') +
      trace('M412 46C470 46 480 70 548 70', 'a2') + trace('M412 110H548', 'b2') + trace('M452 180C500 180 510 150 548 150', 'c2') +
      `<g data-k="repo">` + R(548, 30, 172, 160, 'fl', 10) + L(548, 54, 720, 54, 'ln') + [0, 1, 2, 3, 4, 5].map(i => R(564, 68 + i * 19, 138 * [.8, .5, .7, .6, .4, .65][i], 7, 'ui on', 2)).join('') + '</g>',
    play(s) {
      s.loop(5600, () => {
        s.k('lks').style.transform = 'translateY(-8px)'; s.off(s.k('lkled'));
        s.run(s.k('a'), 900).then(() => s.run(s.k('a2'), 700));
        s.at(1300, () => s.run(s.k('b'), 900).then(() => s.run(s.k('b2'), 700)));
        s.at(2600, () => s.run(s.k('c'), 900).then(() => { s.k('lks').style.transform = 'translateY(0)'; s.on(s.k('lkled')); s.run(s.k('c2'), 700); }));
      }, 900);
    },
  };
  SC['contribute-t3'] = {
    svg: kissDev(40, 52, 200, 's', ['home']) + P('M262 150H730', 'hi') + P('M300 150Q320 80 360 80H600Q640 80 660 150', 'ln') +
      [280, 700].map(x => commit(x, 150)).join('') + [400, 480, 560].map((x, i) => commit(x, 80, 'b' + i)).join('') + C(660, 150, 8, 'fl', 'data-k="m"'),
    play(s) {
      s.on(s.k('sscr')); s.on(s.k('shome'));
      s.loop(4600, () => {
        [0, 1, 2].forEach(i => s.at(i * 350, () => s.on(s.k('b' + i), 'focus', 3200)));
        s.at(1200, () => s.run(s.path('M560 80H600Q640 80 660 150'), 700).then(() => { s.on(s.k('m'), 'focus', 1800); s.flick(s.k('sscr')); }));
      }, 900);
    },
  };
  SC['contribute-t4'] = {
    svg: R(40, 52, 170, 116, 'fl', 10) + P('M66 76c-10 0-10 10-10 18s-4 14-10 14c6 0 10 6 10 14s0 18 10 18M184 76c10 0 10 10 10 18s4 14 10 14c-6 0-10 6-10 14s0 18-10 18', 'hi') +
      [0, 1, 2, 3].map(i => R(80, 82 + i * 16, 90 * [.9, .6, .75, .5][i], 6, 'ui on', 2)).join('') +
      [0, 1, 2].map(i => trace(`M210 ${84 + i * 26}H290`, 'i' + i)).join('') +
      R(300, 40, 160, 140, 'fl', 10) + R(322, 62, 116, 96, 'ln', 5) + R(352, 92, 56, 36, 'gfill', 4, 'data-k="core"') +
      [0, 1, 2, 3, 4].map(i => L(290, 60 + i * 25, 300, 60 + i * 25, 'gold') + L(460, 60 + i * 25, 470, 60 + i * 25, 'gold')).join('') +
      [0, 1, 2].map(i => trace(`M470 ${72 + i * 38}C520 ${72 + i * 38} 520 ${44 + i * 66} 560 ${44 + i * 66}`, 'o' + i) +
        R(560, 22 + i * 66, 150, 48, 'fl', 7) + R(570, 30 + i * 66, 74, 32, 'scr', 3, `data-k="b${i}scr"`) + C(690, 46 + i * 66, 3.4, 'led', `data-k="b${i}led"`)).join(''),
    play(s) {
      s.loop(3800, () => {
        [0, 1, 2].forEach(i => s.at(i * 150, () => s.run(s.k('i' + i), 700)));
        s.at(800, () => s.on(s.k('core'), 'on', 1200));
        [0, 1, 2].forEach(i => s.at(1300 + i * 200, () => s.run(s.k('o' + i), 800).then(() => { s.flick(s.k('b' + i + 'scr')); s.on(s.k('b' + i + 'led'), 'on', 1400); })));
      }, 900);
    },
  };
  SC['contribute-t5'] = {
    svg: phone(44, 36, 80, 150, 'p') + laptop(150, 66, 170, 'l') + trace('M124 76C220 40 340 40 410 96', 'a') + trace('M300 180C350 180 370 130 410 124', 'b') +
      minipc(410, 70, 160, 84, 'n') + `<g data-k="chain"></g>`,
    init(s) { this.ch = s.chain(s.k('chain'), {x0: 604, y: 95, size: 30, gap: 12, max: 3, n: 3}); },
    play(s) {
      s.on(s.k('pscr')); s.on(s.k('pui')); s.on(s.k('lscr')); s.on(s.k('lui')); s.on(s.k('nled'));
      let i = 0;
      s.loop(2400, () => s.run(s.k(i++ % 2 ? 'b' : 'a'), 900).then(() => { s.on(s.k('nact'), 'on', 400); this.ch.push(); }), 1200);
    },
  };

  /* Off-grid: a signing device shows the signed transaction as a QR, a
     phone with no internet scans it and hands it to its radio by
     Bluetooth, the radio sends it over LoRa (in two messages, as in the
     real test) to a second radio, whose phone has internet and passes it
     to the bitcoin network. The transaction id comes back the same way
     and the first phone shows a check. Each part has data-dev set to the
     steps of the page it belongs to; the scene tells the page which step
     it is on with an "og-step" event. */
  const radio = (x, y, id, left) => {
    const ax = left ? x + 4 : x + 52;
    return R(ax, y - 58, 7, 60, 'fl', 3) + C(ax + 3.5, y - 60, 4.5, 'hi') +
      R(x, y, 70, 110, 'fl', 10) + R(x + 10, y + 12, 50, 34, 'scr', 3, `data-k="${id}scr"`) +
      `<g class="sui" data-k="${id}ui">` + R(x + 16, y + 19, 30, 4, 'ui uih', 1) + R(x + 16, y + 28, 22, 4, 'ui', 1) + R(x + 16, y + 36, 34, 4, 'ui', 1) + '</g>' +
      C(x + 35, y + 70, 4, 'led', `data-k="${id}led"`) + R(x + 22, y + 86, 26, 7, 'ln', 3) + R(x + 25, y + 107, 20, 7, 'metal', 2);
  };
  const wifi = (cx, cy, cls) => P(`M${cx - 18} ${cy - 2}a26 26 0 0 1 36 0M${cx - 11} ${cy + 6}a15 15 0 0 1 22 0`, cls) + C(cx, cy + 14, 2.6, cls === 'hi' ? 'uih ui on' : 'ln');
  const bt = (cx, cy) => P(`M${cx - 5} ${cy - 5}l10 10-5 5V${cy - 10}l5 5-10 10`, 'ln');
  const NET = [[1036, 178], [1096, 116], [1106, 232], [1166, 172], [1160, 74], [1164, 280]];
  SC['off-grid-hero'] = {
    w: 1200, h: 340,
    svg: P('M500 304L548 258 574 276 618 214 652 254 680 238 708 304', 'ln', 'style="opacity:.45"') + L(24, 304, 1176, 304, 'gl') +
      `<g data-dev="1">` + R(60, 112, 124, 172, 'case', 14) + R(70, 124, 104, 104, 'scr', 4, 'data-k="sgscr"') + qr(80, 134, 84, 'sq', 15, 'qrg on', 4) +
        C(102, 256, 9, 'ln') + C(142, 256, 9, 'ln') + R(56, 150, 6, 26, 'metal', 2) + `<polygon points="174,176 266,104 266,252" class="beam" data-k="beam"/>` + '</g>' +
      `<g data-dev="1 2">` + phone(266, 84, 100, 200, 'pa') +
        `<g class="sui" data-k="patick">` + screenUI(272, 100, 88, 170, 'tick') + '</g>' +
        wifi(316, 48, 'ln') + L(296, 32, 336, 70, 'wr') + '</g>' +
      `<g data-dev="2">` + trace('M366 214H424', 'bta') + bt(395, 194) + '</g>' +
      `<g data-dev="2 3">` + radio(424, 164, 'ra') + '</g>' +
      `<g data-dev="3">` + P('M483 102Q600 2 717 102', 'gl', 'data-k="lora"') + '</g>' +
      `<g data-dev="3 4">` + radio(710, 164, 'rb', true) + '</g>' +
      `<g data-dev="4">` + trace('M780 214H838', 'btb') + bt(809, 194) + phone(838, 84, 100, 200, 'pb') + wifi(888, 48, 'hi') +
        trace('M938 178H1036', 'nt') +
        [[0, 1], [0, 2], [1, 3], [2, 3], [1, 4], [2, 5], [3, 4], [3, 5]].map(([a, b]) => L(NET[a][0], NET[a][1], NET[b][0], NET[b][1], 'ln')).join('') +
        NET.map(([x, y], i) => C(x, y, 13, 'fl') + C(x, y, 4.4, 'led', `data-k="n${i}"`)).join('') + '</g>',
    play(s) {
      const step = n => s.box.dispatchEvent(new CustomEvent('og-step', {detail: n}));
      const ring = (x, y) => {
        if (s.still) return;
        const c = document.createElementNS(NS, 'circle');
        c.setAttribute('cx', x); c.setAttribute('cy', y); c.setAttribute('r', 5); c.setAttribute('class', 'hi');
        c.setAttribute('vector-effect', 'non-scaling-stroke');
        c.style.transformOrigin = `${x}px ${y}px`;
        s.svg.appendChild(c);
        c.animate([{transform: 'scale(1)', opacity: .9}, {transform: 'scale(13)', opacity: 0}], {duration: 1500, easing: 'cubic-bezier(.2,.7,.3,1)'}).onfinish = () => c.remove();
      };
      const lora = s.k('lora'), A = [487, 104], B = [714, 104];
      ['pascr', 'paui', 'rascr', 'raui', 'rbscr', 'rbui', 'pbscr', 'pbui', 'sgscr'].forEach(k => s.on(s.k(k)));
      s.loop(11800, () => {
        step(1); s.off(s.k('patick')); s.on(s.k('paui')); s.off(s.ks('n'));
        s.flick(s.k('sgscr'));
        s.at(500, () => s.on(s.k('beam'), 'on', 900));
        s.at(1400, () => s.flick(s.k('pascr')));
        s.at(1900, () => { step(2); s.run(s.k('bta'), 700).then(() => s.on(s.k('raled'), 'on', 2400)); });
        s.at(2900, () => {
          step(3); ring(...A); s.run(lora, 1700);
          s.at(500, () => { ring(...A); s.run(lora, 1700).then(() => { ring(...B); s.on(s.k('rbled'), 'on', 1400); }); });
        });
        s.at(5300, () => {
          step(4);
          s.run(s.k('btb'), 700).then(() => { s.flick(s.k('pbscr')); return s.run(s.k('nt'), 700); })
            .then(() => [[0], [1, 2], [3], [4, 5]].forEach((g, i) => s.at(i * 160, () => g.forEach(n => s.on(s.k('n' + n))))));
        });
        s.at(7700, () => {
          step(5);
          s.run(s.k('btb'), 600, true).then(() => { ring(...B); return s.run(lora, 1500, true); })
            .then(() => { s.on(s.k('raled'), 'on', 600); return s.run(s.k('bta'), 600, true); })
            .then(() => { s.off(s.k('paui')); s.flick(s.k('pascr')); s.on(s.k('patick')); s.pen(s.k('patick').querySelector('.chk'), 450); step(6); });
        });
      }, 900);
    },
  };

  /* ---------- mounting ---------- */
  S.has = key => !!SC[key];
  S.mount = (box, key) => {
    const sc = SC[key];
    if (!sc) return;
    const w = sc.w || W, h = sc.h || H;
    box.innerHTML = `<svg class="sg" viewBox="0 0 ${w} ${h}" aria-hidden="true" focusable="false"><rect class="grid" width="${w}" height="${h}" mask="url(#sg-fade)"/>${sc.svg}</svg>`;
    const svg = box.firstChild, s = stage(box, svg), self = Object.create(sc);
    if (self.init) self.init(s);
    let started = false;
    const io = new IntersectionObserver(es => es.forEach(e => {
      s.vis = e.isIntersecting;
      if (s.vis && !started) { started = true; drawIn(s); self.play(s); }
    }), {threshold: .15});
    io.observe(box);
    /* A slight tilt that follows the pointer, like a board in the hand. */
    if (!s.still && matchMedia('(pointer:fine)').matches) {
      box.addEventListener('pointermove', e => { const r = box.getBoundingClientRect(), dx = (e.clientX - r.left) / r.width - .5, dy = (e.clientY - r.top) / r.height - .5; svg.style.transform = `perspective(1000px) rotateX(${-dy * 4}deg) rotateY(${dx * 5}deg)`; });
      box.addEventListener('pointerleave', () => { svg.style.transform = ''; });
    }
    box.scene = svg;
  };
  /* Light one device in the home scene, dim the others. */
  S.focus = (box, dev) => {
    const svg = box && box.scene;
    if (!svg) return;
    if (dev && !svg.querySelector(`[data-dev="${dev}"]`)) dev = null;
    svg.classList.toggle('focusing', !!dev);
    svg.querySelectorAll('[data-dev]').forEach(g => g.classList.toggle('focus', g.dataset.dev === dev));
  };
  /* Home: the workbench above the cards, and hovering a card lights its
     device on the workbench. */
  S.home = out => {
    const cards = out.querySelector('.cards');
    if (!cards) return;
    const hero = document.createElement('div');
    hero.className = 'scene hero';
    cards.before(hero);
    S.mount(hero, 'home');
    cards.querySelectorAll('.card').forEach(c => {
      const g = c.dataset.g;
      const on = () => S.focus(hero, g), off = () => S.focus(hero, null);
      c.addEventListener('pointerenter', on); c.addEventListener('pointerleave', off);
      c.addEventListener('focus', on); c.addEventListener('blur', off);
    });
  };
})();
