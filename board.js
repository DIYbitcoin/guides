/* The site sits on a circuit board, like the slides, laid out the way a
   real board is: nothing is drawn behind the content column, and tidy
   buses of parallel traces run down the margins and end at the column
   edge, as if feeding the page. The trace under the tabs runs out and
   turns down into the outer buses, so tabs, margins and page are one
   circuit. The home cards plug into a bus of their own. */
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

  const css = document.createElement('style');
  css.textContent = `
#board{position:absolute;left:0;top:0;z-index:0;pointer-events:none;display:block}
body.t{background:#080c08;position:relative}
body.t>nav,body.t>main{position:relative;z-index:1}
body.t>nav{z-index:2}
.bd .tr{fill:none;stroke:#1b4428;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.bd .via{fill:#080c08;stroke:#2f6e42;stroke-width:1.5}
.bd .led{fill:#12261a}
.bd .led.blink{animation:bd-led 5s ease-in-out infinite}
@keyframes bd-led{0%,62%,100%{fill:#12261a}70%,88%{fill:#7dff9b}}
.bd .glow{fill:none;stroke:#c8ffd8;stroke-width:2.5;stroke-linecap:round;filter:drop-shadow(0 0 4px #7dff9b)}
.bd .via.on{fill:#7dff9b;stroke:#7dff9b;filter:drop-shadow(0 0 4px #7dff9b)}
.tabrail,.cardnet{position:absolute;left:0;top:0;overflow:visible;pointer-events:none}
.tabrail{width:100%;height:100%}
.cards{position:relative;z-index:1}
@media (prefers-reduced-motion:reduce){.bd .led.blink{animation:none}}`;
  document.head.appendChild(css);

  const LANE = 8, STEP = 48, IN = 40;
  let svg, nav, main, first = true;
  /* The content column: where the page's text and blocks sit. On a guide
     page that is the blocks actually shown, which can be narrower than
     the page when a topic has no On this page block. */
  function column() {
    const blocks = [...main.querySelectorAll('.docs-rail,.docs-body,.docs-toc')].filter(e => e.offsetWidth);
    if (blocks.length) {
      const rs = blocks.map(e => e.getBoundingClientRect());
      return {l: Math.min(...rs.map(r => r.left)) + scrollX, r: Math.max(...rs.map(r => r.right)) + scrollX};
    }
    const r = main.getBoundingClientRect(), cs = getComputedStyle(main);
    return {l: r.left + parseFloat(cs.paddingLeft) + scrollX, r: r.right - parseFloat(cs.paddingRight) + scrollX};
  }
  const busCount = gap => gap < 76 ? 0 : Math.min(3, Math.floor((gap - 76) / STEP) + 1);
  /* x of lane j of bus i on one side; side is -1 for left, 1 for right. */
  const laneX = (edge, side, i, j) => edge + side * (IN + i * STEP + j * LANE);

  /* Where the buses end: the middle of each block that sits on the
     column edge, or every so often down a long page. */
  function taps() {
    const ys = [], top = e => { let t = 0; for (; e; e = e.offsetParent) t += e.offsetTop; return t; };
    const hero = main.querySelector('.scene.hero');
    if (hero) {
      ys.push(top(hero) + hero.offsetHeight / 2);
      /* Only rows that reach both edges of the column, so every bus on
         the left has a twin on the right that ends on a card. */
      const rows = new Map();
      main.querySelectorAll('.card').forEach(c => { const t = Math.round(top(c)); const r = rows.get(t) || {n: 0, h: c.offsetHeight}; r.n++; rows.set(t, r); });
      const full = Math.max(...[...rows.values()].map(r => r.n));
      rows.forEach((r, t) => { if (r.n === full) ys.push(t + r.h / 2); });
    } else {
      const end = document.documentElement.scrollHeight - 160;
      for (let y = top(main) + 120; y < end; y += 640) ys.push(y);
    }
    return ys;
  }

  function draw() {
    if (!svg || !main) return;
    svg.setAttribute('width', 0); svg.setAttribute('height', 0);
    const W = document.documentElement.clientWidth, H = document.documentElement.scrollHeight;
    svg.setAttribute('width', W); svg.setAttribute('height', H);
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.innerHTML = '';
    const defs = el('defs', {}, svg), pat = el('pattern', {id: 'bd-dots', width: 26, height: 26, patternUnits: 'userSpaceOnUse'}, defs);
    el('circle', {cx: 13, cy: 13, r: 1.1, fill: '#13231a'}, pat);
    el('rect', {width: W, height: H, fill: 'url(#bd-dots)'}, svg);
    const col = column(), nb = busCount(Math.min(col.l, W - col.r));
    const navB = nav.getBoundingClientRect().bottom + scrollY;
    const ys = nb ? taps() : [];
    const paths = [];
    [[-1, col.l], [1, col.r]].forEach(([side, edge]) => {
      const lastEnd = Array(nb).fill(navB - 200);
      ys.forEach((t, k) => {
        const i = (nb - 1 - (k % nb) + nb) % nb, D = 24, fromRail = k === 0;
        const y0 = fromRail ? navB : Math.max(lastEnd[i] + 70, t - 300);
        lastEnd[i] = t + LANE;
        const g = el('g', {}, svg);
        let mid = null;
        for (let j = 0; j < 3; j++) {
          const x = laneX(edge, side, i, j), yh = t + (j - 1) * LANE, ystart = fromRail && j !== 1 ? navB + 14 : y0;
          const p = el('path', {d: `M${x} ${ystart}V${yh - D}l${-side * D} ${D}H${edge + side * 12}`, class: 'tr'}, g);
          if (j === 1) mid = p;
          if (!(fromRail && j === 1)) el('circle', {cx: x, cy: ystart, r: 2.4, class: 'via'}, g);
          el('circle', {cx: edge + side * 12, cy: yh, r: 2.4, class: 'via'}, g);
        }
        /* An LED beside the top of each bus, blinking now and then. */
        if (!fromRail) {
          const lx = laneX(edge, side, i, 2) + side * 10;
          el('rect', {x: lx - 4.5, y: y0 - 2.5, width: 9, height: 5, rx: 1.5, class: 'led blink', style: `animation-delay:${((k * 1.7) + (side > 0 ? 2.3 : 0)) % 5}s`}, g);
        }
        paths.push(mid);
      });
    });
    tabRail(col, nb);
    /* The first time the page is drawn, a glow runs down each bus into
       the page, like power reaching it. */
    if (first && ys.length && !still) {
      first = false;
      paths.forEach((p, n) => glow(p, (n % ys.length) * 160, svg));
    }
  }

  function glow(path, delay, layer, ms = 1300) {
    if (still || !path) return;
    const p = el('path', {d: path.getAttribute('d'), class: 'glow'}, layer);
    const len = p.getTotalLength(), tail = Math.min(70, len * .5);
    p.setAttribute('stroke-dasharray', `${tail} ${len + tail + 20}`);
    p.style.strokeDashoffset = tail;
    p.animate([{strokeDashoffset: tail}, {strokeDashoffset: -len}], {duration: ms, delay, easing: 'ease-in-out', fill: 'forwards'}).onfinish = () => p.remove();
  }

  /* The tabs sit on a trace with a via under each and the current one
     lit. With room in the margins the trace runs out and turns down into
     the outer bus on each side. */
  function tabRail(col, nb) {
    const old = nav.querySelector('.tabrail');
    if (old) old.remove();
    if (matchMedia("(max-width: 990px)").matches) return;
    const tabs = [...nav.querySelectorAll(':scope > a, :scope > .navdrop > summary')];
    if (!tabs.length) return;
    nav.style.position = 'relative';
    const r0 = nav.getBoundingClientRect(), h = nav.offsetHeight;
    const s = el('svg', {class: 'tabrail bd', 'aria-hidden': 'true'});
    const pts = tabs.map(a => { const r = a.getBoundingClientRect(); return [r.left - r0.left + r.width / 2, r.bottom - r0.top + 5, a.classList.contains('on')]; });
    let d = '';
    if (nb && pts.every(p => Math.abs(p[1] - pts[0][1]) < 2)) {
      const y = pts[0][1], xl = laneX(col.l, -1, nb - 1, 1) - scrollX - r0.left, xr = laneX(col.r, 1, nb - 1, 1) - scrollX - r0.left;
      d = `M${xl} ${h}V${y + 8}l8 -8H${xr - 8}l8 8V${h}`;
    } else pts.forEach(([x, y], i) => { d += (i && Math.abs(y - pts[i - 1][1]) < 2 ? 'H' + x : `M${x} ${y}`); });
    el('path', {d, class: 'tr'}, s);
    pts.forEach(([x, y, on]) => el('circle', {cx: x, cy: y, r: 3, class: 'via' + (on ? ' on' : '')}, s));
    nav.appendChild(s);
  }

  /* Home: the cards plug into a bus. One line runs along the gap above
     each row, each card plugs in at the middle of its top edge, and the
     workbench feeds the first bus. On one column the line runs down the
     left of the cards instead. Hovering a card lights its way in. */
  B.cards = box => {
    const host = box.parentNode;
    const old = host.querySelector('.cardnet');
    if (old) old.remove();
    const cards = [...box.querySelectorAll('.card')];
    if (!cards.length) return;
    host.style.position = 'relative';
    const s = el('svg', {class: 'cardnet bd', 'aria-hidden': 'true', width: host.offsetWidth, height: host.offsetHeight});
    /* Layout positions, not screen ones, so cards still popping in or
       lifted by hover do not bend the lines. */
    const R = c => {
      let l = 0, t = 0;
      for (let e = c; e && e !== host; e = e.offsetParent) { l += e.offsetLeft; t += e.offsetTop; }
      return {l, t, r: l + c.offsetWidth, b: t + c.offsetHeight, cx: Math.round(l + c.offsetWidth / 2)};
    };
    const hero = host.querySelector('.scene.hero'), hr = hero && R(hero);
    const rects = cards.map(R), rows = [];
    rects.forEach((r, i) => { const row = rows.find(w => Math.abs(w.t - r.t) < 4); if (row) row.items.push(i); else rows.push({t: r.t, items: [i]}); });
    const ways = [], vias = [];
    const g = el('g', {}, s);
    const line = d => el('path', {d, class: 'tr'}, g);
    const via = (x, y) => el('circle', {cx: x, cy: y, r: 2.6, class: 'via'}, g);
    if (rows.every(w => w.items.length === 1)) {
      /* One column: a spine down the left, a stub into each card. */
      const x = rects[0].l - 9, y0 = hr ? hr.b : rects[0].t - 12, ys = rects.map(r => r.t + 26);
      const head = hr ? `M${hr.cx} ${y0}V${y0 + 10}H${x}` : `M${x} ${y0}`;
      line(head + `V${ys.at(-1)}`);
      if (hr) via(hr.cx, y0);
      rects.forEach((r, i) => { line(`M${x} ${ys[i]}H${r.l}`); vias[i] = via(r.l, ys[i]); ways[i] = head + `V${ys[i]}H${r.l}`; });
    } else {
      let prev = null;
      rows.forEach((w, n) => {
        const rs = w.items.map(i => rects[i]);
        const above = n ? Math.max(...rows[n - 1].items.map(i => rects[i].b)) : hr ? hr.b : w.t - 24;
        const y = Math.round((above + w.t) / 2), xs = rs.map(r => r.cx);
        const up = n ? rows[n - 1].items.map(i => rects[i]) : [];
        const gaps = up.slice(1).map((r, k) => Math.round((up[k].r + r.l) / 2));
        let feed, start;
        if (!n) {
          start = hr ? hr.cx : xs[0];
          line(`M${start} ${above}V${y}`);
          if (hr) via(start, above);
          feed = `M${start} ${above}V${y}`;
        } else if (w.items.every(i => gaps.some(g => Math.abs(g - rects[i].cx) < 3))) {
          /* A centered row: each card sits under a gap of the row above,
             so one straight line drops through the gap into it. */
          w.items.forEach(i => {
            const r = rects[i];
            line(`M${r.cx} ${prev.y}V${r.t}`);
            vias[i] = via(r.cx, r.t);
            ways[i] = prev.way(r.cx) + `V${r.t}`;
          });
          return;
        } else {
          /* Down from the bus above through the gap after the first card. */
          start = gaps.length ? gaps[0] : up[0].cx;
          line(`M${start} ${prev.y}V${y}`);
          feed = prev.way(start) + `V${y}`;
        }
        line(`M${Math.min(start, ...xs)} ${y}H${Math.max(start, ...xs)}`);
        w.items.forEach(i => {
          const r = rects[i];
          line(`M${r.cx} ${y}V${r.t}`);
          vias[i] = via(r.cx, r.t);
          ways[i] = feed + `H${r.cx}V${r.t}`;
        });
        const f = feed;
        prev = {y, way: x => f + `H${x}`};
      });
    }
    host.prepend(s);
    cards.forEach((c, i) => {
      if (c._bus) { c.removeEventListener('pointerenter', c._bus); c.removeEventListener('focus', c._bus); c.removeEventListener('pointerleave', c._off); c.removeEventListener('blur', c._off); }
      c._bus = () => { vias[i].classList.add('on'); glow(el('path', {d: ways[i]}), 0, s, 800); };
      c._off = () => vias[i].classList.remove('on');
      c.addEventListener('pointerenter', c._bus); c.addEventListener('focus', c._bus);
      c.addEventListener('pointerleave', c._off); c.addEventListener('blur', c._off);
    });
  };

  B.start = n => {
    nav = n; main = document.querySelector('main');
    svg = el('svg', {id: 'board', class: 'bd', 'aria-hidden': 'true', focusable: 'false'});
    document.body.prepend(svg);
    let t = 0;
    const later = () => { clearTimeout(t); t = setTimeout(draw, 120); };
    new ResizeObserver(later).observe(main);
    addEventListener('resize', later);
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(later);
  };
})();
