/* The site sits on one circuit board, like the slides: a calm board drawn
   from a fixed seed lies behind every page, each guide has its own seat
   on it, and the seats are joined by traces. Opening another page flies
   the view along the board to that page's seat while a glow runs down the
   trace between them. The board is drawn at screen size by moving its
   viewBox, so it stays smooth on slow machines. */
(() => {
  const NS = 'http://www.w3.org/2000/svg';
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const B = window.Board = {};
  const el = (tag, attrs, parent) => {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  };
  const store = {
    get: k => { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set: (k, v) => { try { sessionStorage.setItem(k, v); } catch (e) {} },
  };

  const css = document.createElement('style');
  css.textContent = `
#board{position:fixed;left:0;top:0;width:100vw;height:100vh;z-index:0;pointer-events:none;display:block}
body.t{background:#080c08}
body.t>nav,body.t>main{position:relative;z-index:1}
#board .tr{fill:none;stroke:#10221a;stroke-width:5;stroke-linecap:round;stroke-linejoin:round}
#board .via{fill:#0b160e;stroke:#1a3624;stroke-width:3}
#board .soc{fill:#060907;stroke:#16251a;stroke-width:2}
#board .pins{fill:none;stroke:#172a1c;stroke-width:14;stroke-dasharray:8 14}
#board .cap{fill:#0d1a12;stroke:#183020;stroke-width:2}
#board .bled{fill:#11241a}
#board .bled{transition:fill .5s}
#board .bled.on{fill:#5fdf83;filter:url(#bd-glow)}
#board .link{fill:none;stroke:#1b4428;stroke-width:5;stroke-linecap:round;stroke-linejoin:round}
#board .seat{fill:#091109;stroke:#1b4428;stroke-width:4}
#board .lit{fill:none;stroke:#7dff9b;stroke-width:5;stroke-linecap:round;filter:url(#bd-glow)}
#board .glow{fill:none;stroke:#c8ffd8;stroke-width:8;stroke-linecap:round;filter:url(#bd-glow)}
.cardnet{position:absolute;left:0;top:0;overflow:visible;pointer-events:none}
.cardnet .tr{fill:none;stroke:#1f4a2b;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}
.cardnet .via{fill:#0b120c;stroke:#3a8550;stroke-width:1.5}
.cards{position:relative}
.tabrail{position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible;pointer-events:none}
.tabrail .tr{fill:none;stroke:#1f4a2b;stroke-width:2}
.tabrail .via{fill:#0d140d;stroke:#3a8550;stroke-width:1.5}
.tabrail .via.on{fill:#7dff9b;stroke:#7dff9b;filter:drop-shadow(0 0 4px #7dff9b)}
.joint{position:sticky;top:70px;display:block;height:0;z-index:1}
.joint::before,.joint::after{content:'';position:absolute;top:0;width:var(--gap);height:12px;
  background:repeating-linear-gradient(180deg,#1f4a2b 0 2.5px,transparent 2.5px 4.75px)}
.joint::before{right:calc(100% + var(--pad))}
.joint::after{left:calc(100% + var(--pad))}
.joint.no-r::after{display:none}
@media (max-width:1080px){.joint::after{display:none}}
@media (max-width:900px){.joint{display:none}}`;
  document.head.appendChild(css);

  /* ---------- the board ---------- */
  const BW = 7200, BH = 4800, MW = 1600, MH = 1000;
  const SEAT = {
    home: [3600, 2400], signers: [1250, 1000], nodes: [3600, 760], javacards: [5950, 1000],
    tools: [5950, 3800], contribute: [1250, 3800],
  };
  const ORDER = ['signers', 'nodes', 'javacards', 'tools', 'contribute'];
  let seed = 21;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  /* Seat to seat: along, with the slides' notch, or along then a 45° step. */
  const route = (a, b) => {
    const [ax, ay] = SEAT[a], [bx, by] = SEAT[b];
    if (Math.abs(ay - by) < 300) {
      const d = Math.sign(bx - ax), mid = (ax + bx) / 2;
      return `M${ax} ${ay}H${mid - 60 * d}l${60 * d} -60l${60 * d} 60H${bx}V${by}`;
    }
    if (Math.abs(ax - bx) < 300) {
      const d = Math.sign(by - ay), mid = (ay + by) / 2;
      return `M${ax} ${ay}V${mid - 60 * d}l80 ${60 * d}l-80 ${60 * d}V${by}H${bx}`;
    }
    const dx = Math.sign(bx - ax), dy = Math.sign(by - ay), c = 260;
    return `M${ax} ${ay}H${bx - dx * c}l${dx * c} ${dy * c}V${by}`;
  };
  const LINKS = ORDER.map(g => ['home', g]).concat(ORDER.slice(1).map((g, i) => [ORDER[i], g]), [['contribute', 'signers']]);

  let svg, fx, leds = [];
  const linkPath = {};
  function build() {
    svg = el('svg', {id: 'board', 'aria-hidden': 'true', focusable: 'false', preserveAspectRatio: 'xMidYMid slice'});
    const defs = el('defs', {}, svg);
    const f = el('filter', {id: 'bd-glow', filterUnits: 'userSpaceOnUse', x: -BW, y: -BH, width: BW * 3, height: BH * 3}, defs);
    el('feGaussianBlur', {stdDeviation: 5, result: 'b'}, f);
    const m = el('feMerge', {}, f); el('feMergeNode', {in: 'b'}, m); el('feMergeNode', {in: 'SourceGraphic'}, m);
    const pat = el('pattern', {id: 'bd-dots', width: 32, height: 32, patternUnits: 'userSpaceOnUse'}, defs);
    el('circle', {cx: 16, cy: 16, r: 1.6, fill: '#122016'}, pat);
    el('rect', {x: -BW, y: -BH, width: BW * 3, height: BH * 3, fill: '#080c08'}, svg);
    el('rect', {x: -BW, y: -BH, width: BW * 3, height: BH * 3, fill: 'url(#bd-dots)'}, svg);
    el('rect', {x: 40, y: 40, width: BW - 80, height: BH - 80, rx: 60, fill: 'none', stroke: '#12201a', 'stroke-width': 6}, svg);
    const deco = el('g', {}, svg);
    let d = '';
    for (let b = 0; b < 90; b++) {
      const x = rnd() * BW, y = rnd() * BH, lanes = 2 + Math.floor(rnd() * 4), horiz = rnd() < .5, len = 300 + rnd() * 900, turn = (120 + rnd() * 300) * (rnd() < .5 ? 1 : -1);
      for (let l = 0; l < lanes; l++) {
        const o = l * 22;
        d += horiz ? `M${x} ${y + o}h${len}l${Math.abs(turn)} ${turn}h${len * .4}` : `M${x + o} ${y}v${len}l${turn} ${Math.abs(turn)}v${len * .4}`;
      }
      el('circle', {cx: x, cy: y, r: 9, class: 'via'}, deco);
    }
    el('path', {d, class: 'tr'}, deco);
    for (let k = 0; k < 50; k++) {
      const cx = rnd() * (BW - 400) + 200, cy = rnd() * (BH - 400) + 200, sz = 90 + rnd() * 160;
      el('path', {d: `M${cx + 12} ${cy - 7}H${cx + sz - 8}M${cx + 12} ${cy + sz + 7}H${cx + sz - 8}M${cx - 7} ${cy + 12}V${cy + sz - 8}M${cx + sz + 7} ${cy + 12}V${cy + sz - 8}`, class: 'pins'}, deco);
      el('rect', {x: cx, y: cy, width: sz, height: sz, rx: 6, class: 'soc'}, deco);
    }
    for (let k = 0; k < 160; k++) {
      const v = rnd() < .5;
      el('rect', {x: rnd() * BW, y: rnd() * BH, width: v ? 18 : 40, height: v ? 40 : 18, rx: 3, class: 'cap'}, deco);
    }
    for (let k = 0; k < 60; k++) leds.push(el('rect', {x: rnd() * BW, y: rnd() * BH, width: 16, height: 10, rx: 2, class: 'bled' + (rnd() < .25 ? ' on' : '')}, deco));
    /* The traces that join the seats: three lanes each, like the slides. */
    LINKS.forEach(([a, b]) => {
      const p = route(a, b), horiz = Math.abs(SEAT[a][1] - SEAT[b][1]) < 300;
      [-28, 0, 28].forEach(o => {
        const t = el('path', {d: p, class: 'link', transform: horiz ? `translate(0 ${o})` : `translate(${o} 0)`}, svg);
        if (!o) linkPath[a + '>' + b] = t;
      });
    });
    Object.values(SEAT).forEach(([x, y]) => el('rect', {x: x - MW / 2 - 22, y: y - MH / 2 - 22, width: MW + 44, height: MH + 44, rx: 40, class: 'seat'}, svg));
    fx = el('g', {}, svg);
    document.body.prepend(svg);
  }

  /* ---------- the view ---------- */
  let cam = null, flying = 0;
  const zoomFor = p => p === 'home' ? (innerWidth < 700 ? .4 : .55) : (innerWidth < 700 ? .7 : 1);
  const camAt = p => ({cx: SEAT[p][0], cy: SEAT[p][1], k: zoomFor(p)});
  function set(c) {
    cam = c;
    const vw = innerWidth / c.k, vh = innerHeight / c.k;
    /* The board drifts a little slower than the page when scrolling. */
    const dy = Math.min(MH * .6, scrollY * .2 / c.k);
    svg.setAttribute('viewBox', `${c.cx - vw / 2} ${c.cy - vh / 2 + dy} ${vw} ${vh}`);
  }
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  function fly(from, to, ms, dip) {
    const id = ++flying, t0 = performance.now(), l0 = Math.log(from.k), l1 = Math.log(to.k);
    const frame = now => {
      if (id !== flying) return;
      const t = Math.min(1, (now - t0) / ms), e = ease(t);
      const k = Math.exp(l0 + (l1 - l0) * e + Math.log(dip) * Math.sin(Math.PI * e));
      set({cx: from.cx + (to.cx - from.cx) * e, cy: from.cy + (to.cy - from.cy) * e, k});
      if (t < 1) requestAnimationFrame(frame); else set(to);
    };
    requestAnimationFrame(frame);
  }
  /* A glow runs along a trace, like the slides' pulse. */
  function glow(path, back, delay) {
    const p = el('path', {d: path.getAttribute('d'), class: 'glow'}, fx);
    const len = p.getTotalLength(), tail = 220;
    p.setAttribute('stroke-dasharray', `${tail} ${len + tail + 40}`);
    const a = back ? -len : tail, b = back ? tail : -len;
    p.style.strokeDashoffset = a;
    p.animate([{strokeDashoffset: a}, {strokeDashoffset: b}], {duration: 1400, delay, easing: 'ease-in-out', fill: 'forwards'}).onfinish = () => p.remove();
  }
  /* The way along the board from one seat to another, through home if
     they are not joined directly. */
  function way(a, b) {
    const hop = (x, y) => linkPath[x + '>' + y] ? [[linkPath[x + '>' + y], false]] : linkPath[y + '>' + x] ? [[linkPath[y + '>' + x], true]] : null;
    return hop(a, b) || (hop(a, 'home') || []).concat(hop('home', b) || []);
  }
  /* The first page of a visit: the traces light from home out to every seat. */
  function powerOn() {
    LINKS.forEach(([a, b], i) => {
      const p = linkPath[a + '>' + b];
      const l = el('path', {d: p.getAttribute('d'), class: 'lit', pathLength: 1, 'stroke-dasharray': '1 1'}, fx);
      l.animate([{strokeDashoffset: 1, opacity: 1}, {strokeDashoffset: 0, opacity: 1, offset: .55}, {strokeDashoffset: 0, opacity: 0}],
        {duration: 1800, delay: (a === 'home' ? 0 : 500) + i * 40, easing: 'ease-out', fill: 'backwards'}).onfinish = () => l.remove();
    });
  }

  /* The tabs sit on a trace, with a via under each and the current one lit. */
  B.tabs = nav => {
    const old = nav.querySelector('.tabrail');
    if (old) old.remove();
    const tabs = [...nav.querySelectorAll(':scope > a, :scope > .navdrop > summary')];
    if (!tabs.length) return;
    const r0 = nav.getBoundingClientRect();
    nav.style.position = 'relative';
    const s = el('svg', {class: 'tabrail', 'aria-hidden': 'true'});
    const pts = tabs.map(a => { const r = a.getBoundingClientRect(); return [r.left - r0.left + r.width / 2, r.bottom - r0.top + 5, a.classList.contains('on')]; });
    let d = '';
    pts.forEach(([x, y], i) => { d += (i && Math.abs(y - pts[i - 1][1]) < 2 ? 'H' + x : `M${x} ${y}`); });
    el('path', {d, class: 'tr'}, s);
    pts.forEach(([x, y, on]) => el('circle', {cx: x, cy: y, r: 3, class: 'via' + (on ? ' on' : '')}, s));
    nav.appendChild(s);
  };
  B.start = p => {
    const page = SEAT[p] ? p : 'home';
    build();
    const from = store.get('board:at');
    store.set('board:at', page);
    const to = camAt(page), moved = from && SEAT[from] && from !== page && !still;
    set(moved ? camAt(from) : to);
    if (moved) {
      fly(camAt(from), to, 1500, Math.abs(SEAT[from][1] - SEAT[page][1]) > 300 ? .35 : .5);
      way(from, page).forEach(([path, back], i) => glow(path, back, i * 550));
    }
    if (!store.get('board:on') && !still) powerOn();
    /* A few LEDs blink, now and then, like a board at work. */
    if (!still) (function blink() {
      if (!document.hidden) leds[Math.floor(Math.random() * leds.length)].classList.toggle('on');
      setTimeout(blink, 500 + Math.random() * 700);
    })();
    store.set('board:on', 1);
    let tick = 0;
    addEventListener('scroll', () => { if (!tick) tick = requestAnimationFrame(() => { tick = 0; if (cam) set(cam); }); }, {passive: true});
    addEventListener('resize', () => { if (!flying || cam) set(camAt(page)); });
  };

  /* Home: the cards are blocks joined in reading order by short traces,
     like the slides' modules, with a via where each trace meets a card. */
  B.cards = box => {
    const old = box.parentNode.querySelector('.cardnet');
    if (old) old.remove();
    const cards = [...box.querySelectorAll('.card')];
    if (cards.length < 2) return;
    const host = box.parentNode;
    host.style.position = 'relative';
    const s = el('svg', {class: 'cardnet', 'aria-hidden': 'true', width: host.offsetWidth, height: host.offsetHeight});
    /* Layout positions, not screen ones, so cards still popping in or
       lifted by hover do not bend the traces. */
    const R = c => {
      let l = 0, t = 0;
      for (let e = c; e && e !== host; e = e.offsetParent) { l += e.offsetLeft; t += e.offsetTop; }
      return {l, t, r: l + c.offsetWidth, b: t + c.offsetHeight};
    };
    const hero = host.querySelector('.scene.hero');
    let d = '', vias = [];
    const lane = o => {
      if (hero) {
        const h = R(hero), a = R(cards[0]);
        const x = a.l + 34 + o;
        d += `M${x} ${h.b}V${a.t}`;
        vias.push([x, h.b], [x, a.t]);
      }
      cards.slice(1).forEach((c, i) => {
        const a = R(cards[i]), b = R(c);
        if (Math.abs(a.t - b.t) < 4) {
          const y = a.t + 40 + o;
          d += `M${a.r} ${y}H${b.l}`;
          vias.push([a.r, y], [b.l, y]);
        } else {
          const x1 = a.l + 34 + o, x2 = b.l + 34 + o, gy = (a.b + b.t) / 2;
          if (b.t > a.b - 2 && Math.abs(x1 - x2) < 4) { d += `M${x1} ${a.b}V${b.t}`; vias.push([x1, a.b], [x1, b.t]); }
          else {
            /* A new row: down out of the last card, back along the gap,
               down into the first card of the row. */
            const xa = (a.l + a.r) / 2 + o, dx = x2 < xa ? -8 : 8;
            d += `M${xa} ${a.b}V${gy - 8}l${dx} 8H${x2 - dx}l${dx} 8V${b.t}`;
            vias.push([xa, a.b], [x2, b.t]);
          }
        }
      });
    };
    lane(-6); lane(0); lane(6);
    el('path', {d, class: 'tr'}, s);
    vias.forEach(([x, y]) => el('circle', {cx: x, cy: y, r: 3, class: 'via'}, s));
    host.prepend(s);
  };
})();
