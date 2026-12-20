/* Draws the signers lookup lists from signers/boards.json: every signer and
   its boards, the help chats, the simulators and where to buy.

   Boards.draw(kind, data, labels, lang, page) returns one element.
   A signer's id is only ever a data-signer value, never an element id:
   kern, kiss and seedsigner are anchors of the guide itself. The lists are
   built from div, details and table only, with no ul, so nothing else on
   the page mistakes them for its own. */
window.Boards = (() => {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
  const fill = (s, o) => s.replace(/\{(\w+)\}/g, (m, k) => k in o ? o[k] : m);
  const a = (url, text, cls) => `<a${cls ? ` class="${cls}"` : ''} href="${esc(url)}">${esc(text)}</a>`;
  const loc = lang => lang === 'en' ? 'en-GB' : lang;
  const day = (d, lang) => new Date(d + 'T12:00:00').toLocaleDateString(loc(lang), {day: 'numeric', month: 'short', year: 'numeric'});
  const month = (m, lang) => new Date(m + '-15T12:00:00').toLocaleDateString(loc(lang), {month: 'short', year: 'numeric'});
  const cap = (s, lang) => s.charAt(0).toLocaleUpperCase(loc(lang)) + s.slice(1);

  /* The file, turned into signers that know their boards and boards that
     know their signers. */
  function model(data) {
    const group = c => (data.groupOf || {})[c] || c;
    const byId = Object.fromEntries(data.signers.map(s => [s.id, s]));
    const signers = data.signers.map(s => {
      const rows = s.boards.map(r => ({...r, s: r.s || 'works', id: r.b, board: data.boards[r.b]}));
      rows.forEach(r => { if (!r.board) throw new Error(`boards.json: ${s.id} lists unknown board ${r.b}`); });
      const works = rows.filter(r => r.s === 'works');
      return {...s, rows, works, parent: byId[s.portOf] || null,
        chips: [...new Set(works.map(r => r.board.chip))], groups: [...new Set(works.map(r => group(r.board.chip)))]};
    });
    const boards = Object.entries(data.boards).map(([id, b]) => {
      /* Releases first, test builds last, each in the file's order. */
      const rank = s => s.state === 'test' ? 1 : 0;
      const on = k => signers.flatMap(s => s.rows.filter(r => r.id === id && r.s === k).map(r => ({s, r}))).sort((x, y) => rank(x.s) - rank(y.s));
      return {...b, id, group: group(b.chip), works: on('works'), wip: on('wip'), dropped: on('dropped')};
    });
    return {signers, boards, chips: data.chips, checked: data.checked};
  }

  function draw(kind, data, L, lang, page) {
    const m = model(data);
    /* Names kept in the file are English. A language's "tr" patterns put
       the common words in them (inch, chat, simulator) into that language. */
    const nm = (s, up) => {
      let t = String(s);
      (L.tr || []).forEach(([re, to]) => { t = t.replace(new RegExp(re, 'g'), to); });
      return up && t !== s ? cap(t, lang) : t;
    };
    const sep = L.sep || '. ', com = L.comma || ', ';
    const par = x => fill(L.paren || ' ({x})', {x});
    const title = s => s.parent ? `<span class="bl-of">${esc(s.parent.name)}</span> ${esc(fill(L.port, {chip: L.chip[s.groups[0]]}))}` : esc(s.name) + (s.by ? ` <span class="bl-of">${esc(fill(L.by, {name: s.by}))}</span>` : '');
    const short = s => s.parent ? fill(L.portShort, {name: s.parent.name}) : s.name;
    const plain = s => s.parent ? `${s.parent.name} ${fill(L.port, {chip: L.chip[s.groups[0]]})}` : s.name;
    const stateText = s => [s.state ? L.state[s.state] : '', s.unofficial ? fill(L.notFrom, {team: s.team || s.name}) : ''].filter(Boolean).join(sep).replace(/\.\. /, '. ');
    const sale = b => b.sale ? (b.saleSrc ? a(b.saleSrc, L.sale[b.sale], 'bl-sale') : `<span class="bl-sale">${esc(L.sale[b.sale])}</span>`) : '';
    const store = b => b.buy ? a(b.buy, L.buy, 'bl-act') : b.list ? a(b.list, L.where, 'bl-act') : '';
    const names = b => `<span class="bl-bn">${esc(nm(b.name, true))}</span>` + (b.model ? `<span class="bl-bm">${esc(b.model)}</span>` : '');

    /* Notes on one board of one signer, as short tags. */
    const tags = r => {
      const t = [];
      if (r.rev) t.push(esc(L.rev[r.rev.join('')]));
      (r.n || []).forEach(k => t.push(esc(cap(L.note[k], lang))));
      if (r.s === 'wip' && r.moved) t.push(esc(fill(L.moved, {d: month(r.moved, lang)})));
      if (r.board.sale) t.push(sale(r.board));
      return t;
    };
    const text = html => html.replace(/<[^>]+>/g, ' ').replace(/&\w+;/g, ' ').toLowerCase();

    /* ---- one signer, as a row that opens ---- */
    function signerRow(s) {
      const count = s.groups[0] === 'card' ? (s.works.length === 1 ? L.c1 : fill(L.c, {n: s.works.length})) : (s.works.length === 1 ? L.n1 : fill(L.n, {n: s.works.length}));
      const allGone = s.works.length && s.works.every(r => r.board.sale === 'gone');
      const chips = s.chips.map(c => L.chipName[c] || L.chip[c]).join(L.and);
      const where = s.parent ? (allGone ? L.goneLine : count) : chips + com + (allGone ? L.goneLine : count);
      const k = s.links;
      const links = [
        k.install && [k.install, L.link[s.install] || L.link.steps, 'bl-main'],
        k.releases && [k.releases, L.link.releases], k.code && [k.code, L.link.code], k.chat && [k.chat, L.link.chat],
        k.sim && [k.sim, L.link.sim], k.parts && [k.parts, L.link.parts], k.warning && [k.warning, L.link.warning],
        k.guide && [k.guide, L.link.guide]
      ].filter(Boolean).map(x => a(x[0], x[1], x[2])).join('');
      const order = r => r.board.sale ? 1 : 0;
      const group = key => {
        const rows = s.rows.filter(r => r.s === key).sort((x, y) => order(x) - order(y));
        if (!rows.length) return '';
        return `<div class="bl-grp"><p class="bl-g">${esc(L.group[key])}</p>` + rows.map(r => {
          const t = tags(r);
          const act = r.s === 'works' ? store(r.board) : r.src ? a(r.src, L.source, 'bl-act') : store(r.board);
          const q = text(names(r.board) + ' ' + t.join(' '));
          return `<div class="bl-b${r.board.sale ? ' bl-off' : ''}" data-q="${esc(q)}"><span class="bl-name">${names(r.board)}</span><span class="bl-tags">${t.map(x => `<span>${x}</span>`).join('')}</span><span class="bl-go-to">${act}</span></div>`;
        }).join('') + `</div>`;
      };
      const st = stateText(s);
      const q = text(`${plain(s)} ${s.by || ''} ${L.install[s.install] || ''} ${st}`);
      return `<details class="bl-s${s.parent ? ' bl-port' : ''}" data-signer="${esc(s.id)}" data-groups="${esc(s.groups.join(' '))}" data-q="${esc(q)}">` +
        `<summary><span class="bl-n">${title(s)}</span><span class="bl-w">${esc(where)}</span><span class="bl-i">${esc(L.install[s.install] || '')}</span><span class="bl-st bl-st-${esc(s.state || 'none')}">${esc(st)}</span></summary>` +
        `<div class="bl-in"><div class="bl-links">${links}</div>${group('works')}${group('wip')}${group('dropped')}` +
        `<p class="bl-foot">${fill(esc(L.checked), {d: esc(day(s.checked, lang)), src: a(s.source.url, nm(s.source.name))})}</p></div></details>`;
    }

    /* ---- one chip family and its boards ---- */
    function chipBlock(c, go) {
      const rank = b => b.sale ? 3 : b.works.length ? 0 : b.wip.length ? 1 : 2;
      const list = m.boards.filter(b => b.group === c).sort((x, y) => rank(x) - rank(y));
      if (!list.length) return '';
      const who = (x, withNotes) => {
        const extra = [];
        if (x.s.state === 'test') extra.push(L.test);
        if (withNotes) {
          if (x.r.rev && x.r.rev.length === 1) extra.push(L.rev[x.r.rev[0]]);
          (x.r.n || []).forEach(k => extra.push(L.note[k]));
        }
        const name = go ? `<button type="button" class="bl-jump" data-to="${esc(x.s.id)}">${esc(short(x.s))}</button>` : `<span class="bl-who">${esc(short(x.s))}</span>`;
        return name + (extra.length ? `<span class="bl-x">${esc(par(extra.join(com)))}</span>` : '');
      };
      return `<div class="bl-chip" data-group="${esc(c)}"><p class="bl-ct">${esc(L.chip[c])}</p>` + (L.tip[c] ? `<p class="bl-tip">${esc(L.tip[c])}</p>` : '') +
        list.map(b => {
          const lines = [
            b.works.length ? `<p class="bl-on">${b.works.map(x => who(x, true)).join(' · ')}</p>` : '',
            b.wip.length ? `<p class="bl-on bl-less">${fill(esc(L.wipBy), {list: b.wip.map(x => who(x, false)).join(' · ')})}</p>` : '',
            b.dropped.length ? `<p class="bl-on bl-less">${fill(esc(L.droppedBy), {list: b.dropped.map(x => who(x, false)).join(' · ')})}</p>` : '',
            b.guide ? `<p class="bl-on">${a(b.guide, L.link.guide)}</p>` : ''
          ].join('');
          const q = text(`${names(b)} ${L.chip[c]} ${lines} ${b.sale ? L.sale[b.sale] : ''}`);
          return `<div class="bl-bd${b.sale ? ' bl-off' : ''}" data-q="${esc(q)}"><p class="bl-bh"><span class="bl-name">${names(b)}${sale(b)}</span><span class="bl-go-to">${store(b)}</span></p>${lines}</div>`;
        }).join('') + `</div>`;
    }

    const el = document.createElement('div');
    el.className = 'bl bl-' + kind;

    /* ---- the two tables ---- */
    if (kind === 'chats' || kind === 'sims') {
      const own = m.signers.filter(s => !s.parent);
      const ports = s => m.signers.filter(p => p.parent && p.parent.id === s.id);
      const rows = own.map(s => {
        const k = s.links;
        if (kind === 'chats') {
          const code = a(k.code, k.repo) + ports(s).map(p => ` · ${a(p.links.code, fill(L.port, {chip: L.chip[p.groups[0]]}))} <span class="bl-x">${esc(stateText(p))}</span>`).join('');
          const chat = !k.chat ? '' : k.chatNote ? fill(esc(L[k.chatNote]), {chat: a(k.chat, nm(k.chatName))}) : a(k.chat, nm(k.chatName, true));
          return `<tr><td>${esc(s.name)}</td><td>${code}</td><td>${chat}</td></tr>`;
        }
        if (k.simOn === 'none') return `<tr><td>${esc(s.name)}</td><td>${esc(L.noSim)}</td><td></td></tr>`;
        if (!k.sim) return '';
        return `<tr><td>${esc(s.name)}</td><td>${a(k.sim, nm(k.simName, true))}${k.simNote ? com + esc(L[k.simNote]) : ''}</td><td>${esc(L.on[k.simOn])}</td></tr>`;
      }).join('');
      const head = kind === 'chats' ? [L.th.signer, L.th.code, L.th.chat] : [L.th.signer, L.th.sim, L.th.on];
      el.innerHTML = `<table><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table>`;
      return el;
    }

    /* ---- the list with its find box and buttons ---- */
    const both = kind === 'boards';
    const key = 'boards:' + page;
    let state = {view: 'signer', chip: ''};
    try {
      const p = JSON.parse(sessionStorage.getItem(key) || '{}');
      if (p.view === 'board') state.view = 'board';
      if (m.chips.includes(p.chip)) state.chip = p.chip;
    } catch (e) {}
    if (!both) state.view = 'board';
    const nOwn = m.signers.filter(s => !s.parent).length, nPort = m.signers.length - nOwn;
    el.innerHTML =
      (both ? `<p class="bl-count">${esc(fill(L.count, {s: nOwn, p: nPort, d: day(m.checked, lang)}))}</p><p class="bl-legend">${esc(L.legend)}</p>` : '') +
      `<input class="bl-find" type="search" autocomplete="off" spellcheck="false" placeholder="${esc(both ? L.find : L.findBoard)}" aria-label="${esc(both ? L.find : L.findBoard)}">` +
      (both ? `<div class="pick-row bl-views"><span class="pick-set"><button type="button" data-view="signer">${esc(L.bySigner)}</button><button type="button" data-view="board">${esc(L.byBoard)}</button></span></div>` : '') +
      `<div class="pick-row bl-chips"><span class="pick-set"><button type="button" data-c="">${esc(L.all)}</button>` + m.chips.map(c => `<button type="button" data-c="${esc(c)}">${esc(L.chip[c])}</button>`).join('') + `</span></div>` +
      (both ? `<div class="bl-rows" data-rows="signer">${m.signers.map(signerRow).join('')}</div>` : '') +
      `<div class="bl-rows" data-rows="board">${m.chips.map(c => chipBlock(c, both)).join('')}</div>` +
      `<p class="bl-none" hidden>${esc(L.none)}</p>`;

    const find = el.querySelector('.bl-find');
    const save = () => { try { sessionStorage.setItem(key, JSON.stringify(state)); } catch (e) {} };
    function apply() {
      const q = find.value.trim().toLowerCase();
      let any = false;
      el.querySelectorAll('[data-view]').forEach(b => b.setAttribute('aria-pressed', b.dataset.view === state.view));
      el.querySelectorAll('[data-c]').forEach(b => b.setAttribute('aria-pressed', b.dataset.c === state.chip));
      el.querySelectorAll('[data-rows]').forEach(r => { r.hidden = r.dataset.rows !== state.view; });
      el.querySelectorAll('.bl-s').forEach(d => {
        const chipOk = !state.chip || d.dataset.groups.split(' ').includes(state.chip);
        const self = !!q && d.dataset.q.includes(q);
        let hits = 0;
        d.querySelectorAll('.bl-grp').forEach(g => {
          let shown = 0;
          g.querySelectorAll('.bl-b').forEach(b => { const hit = !q || self || b.dataset.q.includes(q); b.hidden = !hit; if (hit) shown++; });
          g.hidden = !shown;
          hits += shown;
        });
        const show = chipOk && (!q || self || hits > 0);
        d.hidden = !show;
        if (show && state.view === 'signer') any = true;
        /* A row the filter opened shuts again when the filter goes. One
           the reader opened stays as they left it. */
        if (show && (q || state.chip)) { if (!d.open) { d.open = true; d.dataset.auto = 1; } }
        else if (d.dataset.auto) { d.open = false; delete d.dataset.auto; }
      });
      el.querySelectorAll('.bl-chip').forEach(c => {
        const chipOk = !state.chip || c.dataset.group === state.chip;
        let shown = 0;
        c.querySelectorAll('.bl-bd').forEach(b => { const hit = chipOk && (!q || b.dataset.q.includes(q)); b.hidden = !hit; if (hit) shown++; });
        c.hidden = !shown;
        if (shown && state.view === 'board') any = true;
      });
      el.querySelector('.bl-none').hidden = any;
    }
    find.addEventListener('input', apply);
    el.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b || !el.contains(b)) return;
      if (b.dataset.view) state.view = b.dataset.view;
      else if ('c' in b.dataset) state.chip = b.dataset.c;
      else if (b.dataset.to) {
        /* A signer's name on a board leads to that signer's row. */
        state = {view: 'signer', chip: ''};
        find.value = '';
        save();
        apply();
        const d = [...el.querySelectorAll('.bl-s')].find(x => x.dataset.signer === b.dataset.to);
        if (d) { d.open = true; d.scrollIntoView({block: 'center'}); d.querySelector('summary').focus({preventScroll: true}); }
        return;
      } else return;
      save();
      apply();
    });
    el.querySelectorAll('.bl-s > summary').forEach(s => s.addEventListener('click', () => { delete s.parentElement.dataset.auto; }));
    apply();
    return el;
  }

  return {draw};
})();
