/* Draws the signers lookup lists from signers/boards.json: every signer and
   its boards, the help chats, the simulators and where to buy.

   Boards.draw(kind, data, labels, lang, page) returns one element.
   A signer's id is only ever a data-signer value, never an element id:
   kern, kiss and seedsigner are anchors of the guide itself. The lists are
   built from div, details and table only, with no ul, so nothing else on
   the page mistakes them for its own.
   Signers show in the order of the file, which is the order they came out:
   a new one goes at the end of its "signers". */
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
    const uniq = x => [...new Set(x)];
    const byId = Object.fromEntries(data.signers.map(s => [s.id, s]));
    const signers = data.signers.map(s => {
      const rows = s.boards.map(r => ({...r, s: r.s || 'works', id: r.b, board: data.boards[r.b]}));
      rows.forEach(r => { if (!r.board) throw new Error(`boards.json: ${s.id} lists unknown board ${r.b}`); });
      const works = rows.filter(r => r.s === 'works');
      return {...s, rows, works, parent: byId[s.portOf] || null,
        chips: uniq(works.map(r => r.board.chip)), groups: uniq(works.map(r => group(r.board.chip))),
        /* What a port is named after, also when none of its boards work yet. */
        on: group((works[0] || rows[0]).board.chip)};
    });
    const boards = Object.entries(data.boards).map(([id, b]) => {
      /* Releases first, test builds last, each in the file's order. */
      const rank = s => s.state === 'test' ? 1 : 0;
      const on = k => signers.flatMap(s => s.rows.filter(r => r.id === id && r.s === k).map(r => ({s, r}))).sort((x, y) => rank(x.s) - rank(y.s));
      return {...b, id, group: group(b.chip), works: on('works'), wip: on('wip'), dropped: on('dropped')};
    });
    return {signers, boards, shops: data.shops || {}, chips: data.chips, checked: data.checked};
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
    const title = s => s.parent ? `<span class="bl-of">${esc(s.parent.name)}</span> ${esc(fill(L.port, {chip: L.chip[s.on]}))}` : esc(s.name) + (s.by ? ` <span class="bl-of">${esc(fill(L.by, {name: s.by}))}</span>` : '');
    const short = s => s.parent ? fill(L.portShort, {name: s.parent.name}) : s.name;
    const plain = s => s.parent ? `${s.parent.name} ${fill(L.port, {chip: L.chip[s.on]})}` : s.name;
    const stateText = s => [s.state ? L.state[s.state] : '', s.unofficial ? fill(L.notFrom, {team: s.team || s.name}) : ''].filter(Boolean).join(sep).replace(/\.\. /, '. ');
    /* The state worth a warning, empty for a release. */
    const mark = s => s.state && s.state !== 'release' ? L.state[s.state] : '';
    const brief = s => ({test: L.test, early: L.early}[s.state] || '');
    const count = (n, card) => card ? (n === 1 ? L.c1 : fill(L.c, {n})) : (n === 1 ? L.n1 : fill(L.n, {n}));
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

    const chipName = c => L.chipName[c] || L.chip[c];
    /* Boards no longer sold go last. */
    const soldFirst = (x, y) => (x.board.sale ? 1 : 0) - (y.board.sale ? 1 : 0);
    /* What a signer runs on, in a few words: "K210, 9 boards". */
    const where = s => {
      const n = s.works.length && s.works.every(r => r.board.sale === 'gone') ? `<span class="bl-gone">${esc(L.goneLine)}</span>` : esc(count(s.works.length, s.groups[0] === 'card'));
      return s.parent ? n : esc(s.chips.map(chipName).join(L.and) + com) + n;
    };
    /* One board of one signer, as a line. */
    const line = (r, t, q) => {
      const act = r.s === 'works' ? store(r.board) : r.src ? a(r.src, L.source, 'bl-act') : store(r.board);
      return `<div class="bl-b${r.board.sale ? ' bl-off' : ''}" data-q="${esc(q)}"><span class="bl-name">${names(r.board)}</span><span class="bl-tags">${t.map(x => `<span>${x}</span>`).join('')}</span><span class="bl-go-to">${act}</span></div>`;
    };
    const boardRow = r => { const t = tags(r); return line(r, t, text(`${names(r.board)} ${t.join(' ')} ${chipName(r.board.chip)}`)); };

    /* ---- one signer, as a row that opens ---- */
    function signerRow(s) {
      const k = s.links;
      const links = [
        k.install && [k.install, L.link[s.install] || L.link.steps, 'bl-main'],
        k.releases && [k.releases, L.link.releases], k.code && [k.code, L.link.code], k.chat && [k.chat, L.link.chat],
        k.sim && [k.sim, L.link.sim], k.parts && [k.parts, L.link.parts], k.warning && [k.warning, L.link.warning],
        k.guide && [k.guide, L.link.guide]
      ].filter(Boolean).map(x => a(x[0], x[1], x[2])).join('');
      const group = key => {
        const rows = s.rows.filter(r => r.s === key).sort(soldFirst);
        return rows.length ? `<div class="bl-grp"><p class="bl-g">${esc(L.group[key])}</p>${rows.map(boardRow).join('')}</div>` : '';
      };
      const st = stateText(s);
      const q = text(`${plain(s)} ${s.by || ''} ${L.install[s.install] || ''} ${st}`);
      return `<details class="bl-s${s.parent ? ' bl-port' : ''}" data-signer="${esc(s.id)}" data-groups="${esc(s.groups.join(' '))}" data-q="${esc(q)}">` +
        `<summary><span class="bl-n">${title(s)}</span><span class="bl-w">${where(s)}</span><span class="bl-i">${esc(L.install[s.install] || '')}</span><span class="bl-st bl-st-${esc(s.state || 'none')}">${esc(st)}</span></summary>` +
        `<div class="bl-in"><div class="bl-links">${links}</div>${group('works')}${group('wip')}${group('dropped')}` +
        `<p class="bl-foot">${fill(esc(L.checked), {d: esc(day(s.checked, lang)), src: a(s.source.url, nm(s.source.name))})}</p></div></details>`;
    }

    /* Shops that sell every board of a kind, said once under its heading. */
    const shops = c => {
      if (!m.shops[c]) return '';
      const to = Object.fromEntries(Object.entries(m.shops[c]).map(([k, x]) => [k, a((x.in || {})[lang] || x.url, x.name)]));
      return L.shops[c].map(t => `<p class="bl-tip bl-shop">${fill(esc(t), {...to, chat: a('https://t.me/DIYbitcoin', 'DIYbitcoin')})}</p>`).join('');
    };

    /* ---- one signer on the buying page: its boards, then its ports' ----
       A board with its own store link is a line. The others are names, each
       a link when the project has a place for just that board. Names with
       nowhere to go say so. */
    const warn = x => `<span class="bl-st-test">${esc(x)}</span>`;
    const alone = u => !!u && m.boards.filter(b => b.list === u).length === 1;
    function buyRow(s) {
      const ports = m.signers.filter(p => p.parent && p.parent.id === s.id && p.works.length);
      if (!s.works.length && !ports.length) return '';
      const told = new Set();
      const part = x => {
        const board = r => {
          const b = r.board, q = text(`${names(b)} ${chipName(b.chip)}`);
          /* Firmware for both chips needs no word about chips. For one, say
             what to look for, so it does not read as what the shop sends. */
          const late = 'unreleased', t = tags({...r, rev: null, n: (r.n || []).filter(k => k !== late)});
          if ((r.n || []).includes(late)) t.unshift(warn(cap(L.note[late], lang)));
          if (r.rev && r.rev.join('') === 'v1') t.unshift(warn(L.needV1));
          if (b.buy) return line(r, x.links.guide && b.guide ? [...t, a(b.guide, L.link.guide)] : t, q);
          const notes = t.map(n => n.replace(/^(<[^>]*>)?(.)/, (z, tag, c) => (tag || '') + c.toLocaleLowerCase(loc(lang))));
          const name = nm(b.name, true);
          return `<span class="bl-nm${b.sale ? ' bl-off' : ''}" data-q="${esc(q)}">${alone(b.list) ? a(b.list, name) : `<span class="bl-bn">${esc(name)}</span>`}${notes.length ? `<span class="bl-x">${par(notes.join(com))}</span>` : ''}</span>`;
        };
        const chip = c => {
          const rows = x.works.filter(r => r.board.chip === c).sort(soldFirst);
          const own = rows.filter(r => r.board.buy), rest = rows.filter(r => !r.board.buy);
          const bare = m.shops[c] ? [] : rest.filter(r => !r.board.list && !r.board.sale), known = rest.filter(r => !bare.includes(r));
          const list = (rows, head) => rows.length ? `<div class="bl-rest">${head ? `<p class="bl-g">${esc(head)}</p>` : ''}<div class="bl-names">${rows.map(board).join('')}</div></div>` : '';
          const tips = L.buyTip[c] ?? L.tip[c], tip = tips && !told.has(c) ? `<p class="bl-tip">${esc(tips)}</p>` : '';
          const from = told.has(c) ? '' : shops(c);
          told.add(c);
          const old = rows.some(r => r.rev && r.rev.join('') === 'v1') ? `<p class="bl-tip bl-st-test">${esc(L.oldChip)}</p>` : '';
          return `<div class="bl-kind">${x.chips.length > 1 ? `<p class="bl-g">${esc(chipName(c))}</p>` : ''}${tip}${from}${old}${own.map(board).join('')}${list(known)}${list(bare, L.noStore)}</div>`;
        };
        const q = text([plain(x), x.by || '', x.parent ? x.links.repo : '', x.parent ? stateText(x) : mark(x)].join(' '));
        return `<div class="bl-sub" data-q="${esc(q)}">` +
          (x.parent ? `<p class="bl-pt"><b>${esc(fill(L.port, {chip: L.chip[x.on]}))}</b> ${a(x.links.code, x.links.repo)} <span class="bl-st bl-st-${esc(x.state || 'none')}">${esc(stateText(x))}</span></p>` : '') +
          (x.links.parts ? `<div class="bl-links">${a(x.links.parts, L.link.parts)}</div>` : '') +
          x.chips.map(chip).join('') + `</div>`;
      };
      /* Ports to the same chip are one mention, each board counted once. */
      const said = [...new Set(ports.map(p => p.on))].map(c => {
        const on = ports.filter(p => p.on === c);
        const n = new Set(on.flatMap(p => p.works.map(r => r.id))).size;
        return esc(fill(L.port, {chip: L.chip[c]}) + com + count(n, c === 'card')) + (on.every(p => p.state === 'test') ? esc(com) + `<span class="bl-st-test">${esc(L.test)}</span>` : '');
      });
      return `<details class="bl-s bl-sbuy" data-signer="${esc(s.id)}"><summary><span class="bl-n">${title(s)}</span><span class="bl-w">${s.works.length ? where(s) : ''}</span>` +
        `<span class="bl-more">${[mark(s) && `<span class="bl-st bl-st-${esc(s.state)}">${esc(mark(s))}</span>`, ...said].filter(Boolean).join(' · ')}</span></summary>` +
        `<div class="bl-in">${s.works.length ? part(s) : ''}${ports.map(part).join('')}</div></details>`;
    }

    /* ---- one chip family and its boards ---- */
    function chipBlock(c) {
      const rank = b => b.sale ? 3 : b.works.length ? 0 : b.wip.length ? 1 : 2;
      const list = m.boards.filter(b => b.group === c).sort((x, y) => rank(x) - rank(y));
      if (!list.length) return '';
      const who = (x, withNotes) => {
        const extra = [];
        if (brief(x.s)) extra.push(brief(x.s));
        if (withNotes) {
          if (x.r.rev && x.r.rev.length === 1) extra.push(L.rev[x.r.rev[0]]);
          (x.r.n || []).forEach(k => extra.push(L.note[k]));
        }
        return `<button type="button" class="bl-jump" data-to="${esc(x.s.id)}">${esc(short(x.s))}</button>` + (extra.length ? `<span class="bl-x">${esc(par(extra.join(com)))}</span>` : '');
      };
      return `<details class="bl-chip" data-group="${esc(c)}"><summary><span class="bl-n">${esc(L.chip[c])}</span><span class="bl-w">${esc(count(list.length, c === 'card'))}</span></summary><div class="bl-in">` + (L.tip[c] ? `<p class="bl-tip">${esc(L.tip[c])}</p>` : '') + shops(c) +
        list.map(b => {
          const lines = [
            b.works.length ? `<p class="bl-on">${b.works.map(x => who(x, true)).join(' · ')}</p>` : '',
            b.wip.length ? `<p class="bl-on bl-less">${fill(esc(L.wipBy), {list: b.wip.map(x => who(x, false)).join(' · ')})}</p>` : '',
            b.dropped.length ? `<p class="bl-on bl-less">${fill(esc(L.droppedBy), {list: b.dropped.map(x => who(x, false)).join(' · ')})}</p>` : '',
            b.guide ? `<p class="bl-on">${a(b.guide, L.link.guide)}</p>` : ''
          ].join('');
          const q = text(`${names(b)} ${L.chip[c]} ${lines} ${b.sale ? L.sale[b.sale] : ''}`);
          return `<div class="bl-bd${b.sale ? ' bl-off' : ''}" data-board="${esc(b.id)}" data-q="${esc(q)}"><p class="bl-bh"><span class="bl-name">${names(b)}${sale(b)}</span><span class="bl-go-to">${store(b)}</span></p>${lines}</div>`;
        }).join('') + `</div></details>`;
    }

    const el = document.createElement('div');
    el.className = 'bl bl-' + kind;

    /* ---- the two tables ---- */
    if (kind === 'chats' || kind === 'sims') {
      const own = m.signers.filter(s => !s.parent);
      const ports = s => m.signers.filter(p => p.parent && p.parent.id === s.id);
      const rows = own.map(s => {
        const k = s.links;
        const who = esc(s.name) + (mark(s) ? ` <span class="bl-x">${esc(mark(s))}</span>` : '');
        if (kind === 'chats') {
          const code = a(k.code, k.repo) + ports(s).map(p => ` · ${a(p.links.code, fill(L.port, {chip: L.chip[p.on]}))} <span class="bl-x">${esc(stateText(p))}</span>`).join('');
          const chat = !k.chat ? '' : k.chatNote ? fill(esc(L[k.chatNote]), {chat: a(k.chat, nm(k.chatName))}) : a(k.chat, nm(k.chatName, true));
          return `<tr><td>${who}</td><td>${code}</td><td>${chat}</td></tr>`;
        }
        if (k.simOn === 'none') return `<tr><td>${who}</td><td>${esc(L.noSim)}</td><td></td></tr>`;
        if (!k.sim) return '';
        return `<tr><td>${who}</td><td>${a(k.sim, nm(k.simName, true))}${k.simNote ? com + esc(L[k.simNote]) : ''}</td><td>${esc(L.on[k.simOn])}</td></tr>`;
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
    /* The buying page has one view and no chip buttons, and leaves what the
       other page remembers alone. */
    if (!both) state = {view: 'signer', chip: ''};
    const nOwn = m.signers.filter(s => !s.parent).length, nPort = m.signers.length - nOwn;
    el.innerHTML =
      (both ? `<p class="bl-count">${esc(fill(L.count, {s: nOwn, p: nPort, d: day(m.checked, lang)}))}</p><p class="bl-legend">${esc(L.legend)}</p>` : '') +
      `<input class="bl-find" type="search" autocomplete="off" spellcheck="false" placeholder="${esc(L.find)}" aria-label="${esc(L.find)}">` +
      (both ? `<div class="pick-row bl-views"><span class="pick-set"><button type="button" data-view="signer">${esc(L.bySigner)}</button><button type="button" data-view="board">${esc(L.byBoard)}</button></span></div>` : '') +
      (both ? `<div class="pick-row bl-chips"><span class="pick-set"><button type="button" data-c="">${esc(L.all)}</button>` + m.chips.map(c => `<button type="button" data-c="${esc(c)}">${esc(L.chip[c])}</button>`).join('') + `</span></div>` : '') +
      `<div class="bl-rows" data-rows="signer">${both ? m.signers.map(signerRow).join('') : m.signers.filter(s => !s.parent).map(buyRow).join('')}</div>` +
      (both ? `<div class="bl-rows" data-rows="board">${m.chips.map(chipBlock).join('')}</div>` : '') +
      `<p class="bl-none" hidden>${esc(L.none)}</p>`;

    const find = el.querySelector('.bl-find');
    const results = document.createElement('output');
    results.className = 'matches';
    find.after(results);
    const save = () => { try { sessionStorage.setItem(key, JSON.stringify(state)); } catch (e) {} };
    /* A row the filter opened shuts again when the filter goes. One the
       reader opened stays as they left it. */
    const swing = (d, open) => {
      if (open) { if (!d.open) { d.open = true; d.dataset.auto = 1; } }
      else if (d.dataset.auto) { d.open = false; delete d.dataset.auto; }
    };
    /* Shows the boards in a box that match, and says how many did. */
    const sift = (box, sel, all, q) => {
      let n = 0;
      box.querySelectorAll(sel).forEach(b => { const hit = all || !q || b.dataset.q.includes(q); b.hidden = !hit; if (hit) n++; });
      return n;
    };
    function apply() {
      const q = find.value.trim().toLowerCase();
      let any = false;
      el.querySelectorAll('[data-view]').forEach(b => b.setAttribute('aria-pressed', b.dataset.view === state.view));
      el.querySelectorAll('[data-c]').forEach(b => b.setAttribute('aria-pressed', b.dataset.c === state.chip));
      el.querySelectorAll('[data-rows]').forEach(r => { r.hidden = r.dataset.rows !== state.view; });
      el.querySelectorAll('.bl-chips').forEach(r => { r.hidden = state.view === 'board'; });
      el.querySelectorAll('.bl-sbuy').forEach(d => {
        let hits = 0;
        d.querySelectorAll('.bl-sub').forEach(p => {
          const all = !!q && p.dataset.q.includes(q);
          let shown = 0;
          p.querySelectorAll('.bl-kind').forEach(k => {
            const n = sift(k, '.bl-b, .bl-nm', all, q);
            k.hidden = !n;
            k.querySelectorAll('.bl-rest').forEach(x => { x.hidden = !x.querySelector('.bl-nm:not([hidden])'); });
            k.querySelectorAll('.bl-tip:not(.bl-shop)').forEach(x => { x.hidden = !!q; });
            shown += n;
          });
          p.hidden = !shown;
          hits += shown;
        });
        d.hidden = !hits;
        if (hits) any = true;
        swing(d, !!q && hits > 0);
      });
      el.querySelectorAll('.bl-s:not(.bl-sbuy)').forEach(d => {
        const chipOk = !state.chip || d.dataset.groups.split(' ').includes(state.chip);
        const self = !!q && d.dataset.q.includes(q);
        let hits = 0;
        d.querySelectorAll('.bl-grp').forEach(g => {
          const shown = sift(g, '.bl-b', self, q);
          g.hidden = !shown;
          hits += shown;
        });
        const show = chipOk && (!q || self || hits > 0);
        d.hidden = !show;
        if (show && state.view === 'signer') any = true;
        swing(d, show && !!(q || state.chip));
      });
      el.querySelectorAll('.bl-chip').forEach(c => {
        const shown = sift(c, '.bl-bd', false, q);
        c.hidden = !shown;
        swing(c, !!q && shown > 0);
        if (shown && state.view === 'board') any = true;
      });
      el.querySelector('.bl-none').hidden = any;
      const matches = el.querySelectorAll(state.view === 'board' ? '.bl-bd:not([hidden])' : '.bl-s:not([hidden])').length;
      results.textContent = matches + ' / ' + (state.view === 'board' ? m.boards.length : (both ? m.signers.length : el.querySelectorAll('.bl-s').length));
      results.hidden = !q && !state.chip;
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
    el.querySelectorAll('.bl-s > summary, .bl-chip > summary').forEach(s => s.addEventListener('click', () => { delete s.parentElement.dataset.auto; }));
    apply();
    return el;
  }

  return {draw};
})();
