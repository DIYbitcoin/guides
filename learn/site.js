/* Shared controls and the per-build reader. Only a deliberate opt-in survives a session. */
window.Learn = (() => {
  let lang,
    page,
    L,
    w,
    catalog,
    builds,
    media,
    route,
    activeVideo,
    current,
    generation = 0;
  const api = {
    get epoch() {
      return generation;
    },
    start,
    home,
    nav,
    labels,
    prepare,
    topic,
    tools,
    route: resolve,
  };
  const memory = new Map();
  const esc = (x) =>
    String(x).replace(
      /[&<>"']/g,
      (s) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[s],
    );
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const icons = {
    signers: 'M5 3h14v18H5z M8 6h8v7H8z M9 17h1m4 0h1',
    nodes: 'M3 4h18v6H3z M3 14h18v6H3z M6 7h1m-1 10h1m4-10h6m-6 10h6',
    javacards: 'M2 5h20v14H2z M6 10h5v5H6z M15 11h3m-3 3h3',
    tools: 'M14 5a6 6 0 0 0-6 7l-5 5 4 4 5-5a6 6 0 0 0 7-7l-4 3-4-4z',
    contribute: 'M8 8l-5 4 5 4m8-8 5 4-5 4M14 4l-4 16',
    'off-grid': 'M8 8q-4 4 0 8m8-8q4 4 0 8M5 5q-7 7 0 14M19 5q7 7 0 14M12 10v4m0 2v4',
    search: 'M16 10a6 6 0 1 1-12 0 6 6 0 0 1 12 0z M15 15l6 6',
    book: 'M12 6q-5-4-10-1v14q5-3 10 1 5-4 10-1V5q-5-3-10 1v14',
  };
  const icon = (k) =>
    `<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[k] || icons.book}"/></svg>`;
  function stopVideo() {
    if (activeVideo) {
      activeVideo.pause();
      activeVideo.removeAttribute('src');
      activeVideo.load();
      activeVideo = null;
    }
  }
  function start(code, section, labels) {
    stopVideo();
    window.Lessons?.stop();
    lang = code;
    page = section;
    L = labels;
    w = GuideWords[lang];
    current = null;
    document.body.dataset.page = page;
    document.title = (page === 'home' ? '' : w[page] + ' · ') + L.title;
    return ++generation;
  }
  function nav(root) {
    const menu = document.createElement('button');
    menu.className = 'mobile-toggle';
    menu.innerHTML =
      '<svg width="21" height="21" viewBox="0 0 20 20" stroke="currentColor" stroke-width="1.6"><path d="M1 4H19M1 10H19M1 16H19"/></svg>';
    root.prepend(menu);
    const links = document.createElement('div');
    links.className = 'mobile-links';
    links.id = 'mobile-links';
    links.hidden = true;
    root.append(links);
    menu.setAttribute('aria-controls', links.id);
    const toggle = (open) => {
      menu.setAttribute('aria-expanded', open);
      links.hidden = !open;
    };
    toggle(false);
    menu.onclick = () => toggle(links.hidden);
    document.addEventListener('click', (e) => {
      if (!menu.contains(e.target)) toggle(false);
    });
    root.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !links.hidden) {
        toggle(false);
        menu.focus();
      }
    });
    root.addEventListener('focusout', (e) => {
      if (!root.contains(e.relatedTarget)) toggle(false);
    });
    const brand = $('.prompt', root);
    brand.outerHTML = '<a href="./" class="brand"><b>&gt;_</b> DIYbitcoin</a>';
    $$(':scope > a:not(.brand)', root).forEach((link) => {
      link.dataset.key = link.textContent;
      if (link.classList.contains('on')) link.setAttribute('aria-current', 'page');
      links.append(link.cloneNode(true));
    });
  }
  function labels(root, section, code) {
    const dict = GuideWords[code];
    $('[aria-controls="mobile-links"]', root).setAttribute('aria-label', dict.menu);
    $$('.mobile-links a,:scope > a[data-key]', root).forEach(
      (a) => (a.textContent = dict[a.dataset.key]),
    );
    $('.brand', root).innerHTML =
      `<b>&gt;_</b> ${section === 'home' ? 'DIYbitcoin' : '<span class="desktop-brand">DIYbitcoin</span><span class="mobile-brand">' + dict[section] + '</span>'}`;
    $('.brand', root).setAttribute('aria-label', 'DIYbitcoin · ' + dict.home);
  }
  function home(root) {
    root.className = 'landing';
    $('h1 + p', root).textContent = w.sub;
    for (const card of $$('.card', root)) {
      const k = card.dataset.g;
      $('p', card).textContent = w['go-' + k];
      card.insertAdjacentHTML(
        'afterbegin',
        `<div class="card-mark">${icon(k)}<span aria-hidden="true">↗</span></div>`,
      );
      if (lang === 'en')
        $('h3', card).textContent = {
          signers: 'Build a signer',
          nodes: 'Run a node',
          javacards: 'Program a JavaCard',
          tools: 'Explore tools',
          contribute: 'Contribute',
          'off-grid': 'Go off-grid',
        }[k];
    }
    const footer = document.createElement('div');
    root.append(footer);
    tools(footer);
  }
  function modal(title, html, wide = false) {
    const dialog = document.createElement('dialog');
    dialog.setAttribute('aria-label', title);
    dialog.className = 'learn-dialog' + (wide ? ' wide' : '');
    dialog.innerHTML = `<header><strong>${esc(title)}</strong><button aria-label="${w.close}">×</button></header>${html}`;
    document.body.append(dialog);
    $('button', dialog).onclick = () => dialog.close();
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) dialog.close();
    });
    dialog.onclose = () => dialog.remove();
    dialog.showModal();
    return dialog;
  }
  function zoom(img) {
    const view = modal(
      w.zoom,
      `<div class="magnify"><img src="${esc(img.dataset.large || img.currentSrc || img.src)}" alt="${esc(img.alt)}"></div>`,
      true,
    );
    $('img', view).onclick = (e) => e.target.classList.toggle('actual');
  }
  function report() {
    const hash = location.hash.slice(1);
    const safe = /^t\d+(-\d+)?$/.test(hash) && document.getElementById(hash);
    const fragment = current ? current : safe ? hash : $('.topic:not([hidden])')?.id || '';
    const url = new URL('https://diybitcoin.github.io/guides/');
    url.searchParams.set('page', page);
    url.searchParams.set('lang', lang);
    url.hash = fragment;
    const title = 'Guide · ' + page + (fragment ? ' / ' + fragment : '');
    const time = activeVideo ? ' · ' + Math.floor(activeVideo.currentTime) + ' s' : '';
    const body = url.href + '\n' + lang + ' · ' + (media?.revision || 'guide-v2') + time + '\n\n';
    const draft = new URL('https://github.com/DIYbitcoin/guides/issues/new');
    draft.searchParams.set('title', title);
    draft.searchParams.set('body', body);
    modal(
      w.report,
      `<p class="caution">${w.privacy}</p><pre>${esc(body)}</pre><a class="cta" target="_blank" rel="noopener noreferrer" href="${esc(draft.href)}">${w.draft} ↗</a>`,
    );
  }
  function tools(root) {
    if ($('.reader-tools', root)) return;
    const strip = document.createElement('div');
    strip.className = 'reader-tools';
    strip.innerHTML = `<button>${icon('book')}${w.terms}</button><button>${w.report} ↗</button>`;
    root.append(strip);
    $('button', strip).hidden = !window.Lessons;
    $('button', strip).onclick = () => Lessons.glossary(lang, modal);
    $('button:last-child', strip).onclick = report;
  }
  const path = (id, n = 1) => 'build-' + id + '-' + n;
  const full = (id, n) => '#' + path(id, n);
  function state(id) {
    if (memory.has(id)) return memory.get(id);
    const key = 'diy:v1:' + id,
      fresh = { last: 0, ticks: [], save: false };
    for (const store of ['localStorage', 'sessionStorage'])
      try {
        const raw = JSON.parse(window[store].getItem(key));
        if (
          Number.isInteger(raw?.last) &&
          raw.last >= 1 &&
          raw.last <= (id === 'odroid-m1' ? 18 : 12) &&
          Array.isArray(raw.ticks)
        ) {
          fresh.last = raw.last;
          fresh.save = store === 'localStorage';
          fresh.ticks = raw.ticks.filter((t) => /^(s([1-9]|1[0-8])|p[0-9]+)$/.test(t));
          break;
        }
      } catch {}
    memory.set(id, fresh);
    return fresh;
  }
  function persist(id) {
    const data = state(id),
      key = 'diy:v1:' + id;
    const value = JSON.stringify({ last: data.last, ticks: data.ticks });
    try {
      if (data.save) {
        localStorage.setItem(key, value);
        sessionStorage.removeItem(key);
      } else {
        localStorage.removeItem(key);
        sessionStorage.setItem(key, value);
      }
      return true;
    } catch {
      return false;
    }
  }
  function modelName(s) {
    if (s.id === 'jade') return s.name + ' · S3 2″';
    if (s.id === 'jade-35') return s.name + ' · S3 3.5″';
    if (s.portOf) return s.name + ' · P4';
    return s.name;
  }
  function badge(s) {
    const isTest = s.state === 'test' || s.state === 'early';
    return `<small class="status ${isTest ? 'caution-tag' : ''}">${s.unofficial ? w.unofficial + ' · ' : ''}${isTest ? w.test : s.id === 'specter' ? w.old : s.state === 'release' ? w.release : 'JavaCard'}</small>`;
  }
  function library(root) {
    const box = $('#t1', root),
      list = $('#t2', root);
    if (!builds || !catalog || !box || !list) return;
    const oldSummary = $(':scope > h2 + p', list);
    if (oldSummary && !oldSummary.querySelector('a')) oldSummary.remove();
    // Keep the old named link to the signer index working.
    const homeAnchor = document.createElement('a');
    homeAnchor.id = 'builds';
    const title = $('h1', box),
      intro = $('p', box);
    intro.textContent = w.buildIntro;
    box.replaceChildren(homeAnchor, title, intro);
    box.insertAdjacentHTML(
      'beforeend',
      `<div class="start-options"><a href="#boards">${icon('search')}<strong>${w.own}</strong> →</a><a href="#walkthroughs">${icon('signers')}<strong>${w.choose}</strong> →</a></div>
    <div class="shortcut"><a href="#t6">${L.g.flash35 || w.steps} →</a></div>
    <div id="walkthroughs" class="library"><header><h3>${w.models}</h3><span>${Object.keys(builds).length}</span></header><div class="build-list"></div></div>`,
    );
    const rail = $('.docs-rail', root);
    $('summary', rail).insertAdjacentHTML(
      'afterend',
      `<a class="library-home" href="#t1">${icon('book')}${w.models}</a>`,
    );
    const slot = document.createElement('section');
    slot.hidden = true;
    slot.id = 'reader';
    slot.className = 'topic';
    $('.docs-body', root).append(slot);
    // A project may support many boards. Link only the exact model shown in each guide.
    const boardFor = {
      'seedsigner-pi': 'pi-zero-13',
      shieldsigner: 'pi-zero-13',
      krux: 'yahboom',
      'seedsigner-p4': 'ws-p4-35',
      'kiss-fw': 'ws-p4-35',
      'kern-fw': 'ws-p4-35',
      'krux-p4': 'ws-p4-35',
      jade: 'ws-s3-2',
      'jade-35': 'ws-s3-35',
      specter: 'disco',
      'specter-p4': 'ws-p4-43',
      satochip: 'j3h145',
      picosigner: 'ws-rp-2c',
    };
    for (const s of catalog.signers) {
      const item = builds[s.id];
      if (!item) continue;
      const itemLink = `<a class="walk-link" href="${full(s.id)}">${w.models} · ${esc(item.board)} →</a>`;
      const row = $(`[data-signer="${s.id === 'jade-35' ? 'jade' : s.id}"] .bl-in`, list);
      if (row) row.insertAdjacentHTML('afterbegin', itemLink);
      const board = $(`[data-board="${boardFor[s.id]}"]`, list);
      if (board) {
        let links = $('.board-guides', board);
        if (!links) {
          links = document.createElement('div');
          links.className = 'board-guides';
          links.append(w.models + ' ');
          board.append(links);
        }
        const a = document.createElement('a');
        a.href = full(s.id);
        a.textContent = modelName(s) + ' →';
        links.append(a);
      }
    }
    refreshLibrary();
    for (const [n, id] of [
      [7, 'kern-fw'],
      [8, 'kiss-fw'],
      [9, 'seedsigner-p4'],
    ]) {
      const head = $(`#t${n} h2`, root);
      if (head)
        head.insertAdjacentHTML(
          'afterend',
          `<a class="walk-link" href="${full(id)}">${w.models} · ${esc(builds[id].board)} →</a>`,
        );
    }
  }
  function refreshLibrary() {
    const grid = $('.build-list');
    if (!grid) return;
    const items = catalog.signers.filter((s) => builds[s.id]);
    const order = [
      'seedsigner-pi',
      'krux',
      'jade',
      'jade-35',
      'shieldsigner',
      'satochip',
      'specter',
      'kiss-fw',
      'kern-fw',
      'seedsigner-p4',
      'krux-p4',
      'specter-p4',
      'picosigner',
    ];
    items.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
    grid.innerHTML = items
      .map((s) => {
        const prog = state(s.id),
          a = builds[s.id];
        return `<div class="build-row"><a class="build-name" href="${full(s.id)}"><img loading="lazy" width="56" height="48" alt="" src="media/previews/${s.id}.webp"><div><strong>${esc(modelName(s))}</strong>${badge(s)}</div><span>${esc(a.board)}</span></a>${prog.last ? `<a class="resume" href="${full(s.id, prog.last)}">${w.resume} · ${prog.last}/12 →</a>` : ''}</div>`;
      })
      .join('');
  }
  function prepare(root, data, content, meta) {
    catalog = data && {
      ...data,
      signers: data.signers.flatMap((s) =>
        s.id === 'jade' && content?.['jade-35'] ? [s, { ...s, id: 'jade-35' }] : [s],
      ),
    };
    builds = content;
    media = meta;
    const body = $('.docs-body', root);
    if (!body) return;
    if (page === 'signers') library(root);
    if (['contribute', 'tools', 'javacards'].includes(page)) {
      const first = $('#t1', root),
        entries =
          page === 'javacards'
            ? [2, 3, 7, 8, 9]
            : $$('.topic', body)
                .slice(1)
                .map((el) => Number(el.id.slice(1)));
      const links = entries.map((n) => $(`[data-topic="t${n}"]`, root)).filter(Boolean);
      const tasks = document.createElement('div');
      tasks.className = 'task-list';
      tasks.innerHTML = links
        .map((a) => `<a href="${a.hash}">${esc(a.textContent)}<span>→</span></a>`)
        .join('');
      if (page === 'javacards')
        tasks.insertAdjacentHTML(
          'afterbegin',
          `<a href="?page=signers#build-satochip-1">Satochip-DIY · ${w.models}<span>→</span></a>`,
        );
      const ref = $('.docs-pager', first);
      if (ref) ref.remove();
      if (page === 'javacards') {
        const title = $('h1', first);
        title.textContent = w.javacards;
        const options = $('ul', first);
        if (options) {
          options.classList.add('card-options');
          for (const item of options.children) {
            const label = $('strong', item);
            if (!label) continue;
            const name = label.textContent.replace(/[:：]$/, '').trim();
            const a = document.createElement('a');
            a.href = '#t' + ({ Satochip: 7, Satodime: 8, SeedKeeper: 8, Keycard: 9 }[name] || 2);
            a.textContent = name + ' →';
            label.replaceWith(a);
          }
          const direct = $('a[href="#t2"]', tasks);
          if (direct) tasks.prepend(direct);
          options.after(tasks);
          for (const a of $$('a[href="#t7"],a[href="#t8"],a[href="#t9"]', tasks)) a.remove();
        } else first.append(tasks);
      } else first.append(tasks);
    }
    tools(body);
    body.addEventListener('click', (e) => {
      const img = e.target.closest('img');
      if (img && !img.closest('a,button')) zoom(img);
    });
  }
  function resolve(hash) {
    route = null;
    if (page !== 'signers') return null;
    if (hash === 'boards') {
      const b = $('#t2 [data-view=board]');
      if (b) b.click();
      return $('#t2');
    }
    const m = /^build-([a-z0-9-]+)-([1-9]|1[012])$/.exec(hash);
    if (m && builds && Object.hasOwn(builds, m[1]) && $('#reader')) {
      route = { id: m[1], step: +m[2] };
      return $('#reader');
    }
    return null;
  }

  function nodeProgress(target) {
    const number = Number(target.id.slice(1)),
      id = 'odroid-m1',
      info = state(id);
    $('.node-resume', target)?.remove();
    if (number === 1 && info.last) {
      const links = $('.node-paths', target);
      if (!links) return;
      const a = document.createElement('a');
      a.href = '#t' + (info.last + 5);
      a.className = 'node-resume walk-link';
      a.textContent =
        w.resume + ' · ODROID-M1 · ' + (info.last === 1 ? w.parts : info.last - 1 + ' / 17') + ' →';
      links.before(a);
      return;
    }
    if (number < 6 || number > 23) return;
    info.last = number - 5;
    let controls = $('.node-progress', target);
    if (!controls) {
      controls = document.createElement('div');
      controls.className = 'node-progress';
      if (number === 6) {
        $$(':scope > ul > li', target).forEach((li, i) => {
          const l = document.createElement('label');
          l.className = 'check';
          l.append(...li.childNodes);
          li.append(l);
          l.insertAdjacentHTML('afterbegin', `<input type="checkbox" data-node="p${i}">`);
          li.parentNode.classList.add('node-kit');
        });
      }
      controls.innerHTML = `<label class="check"><input type="checkbox" data-node="s${info.last}">${w.done}</label>
      <div class="save"><label class="check"><input class="opt" type="checkbox">${w.save}</label>
      <button class="clear">${w.reset}</button><span role="status"></span></div>`;
      const pager = $('.docs-pager', target);
      if (pager) pager.before(controls);
      else target.append(controls);
    }
    const opt = $('.opt', controls),
      notice = $('[role=status]', controls);
    const sync = () => {
      opt.checked = info.save;
      for (const box of $$('[data-node]', target)) box.checked = info.ticks.includes(box.dataset.node);
    };
    const write = () => {
      info.last = number - 5;
      if (!persist(id)) {
        info.save = false;
        notice.textContent = w.failure;
      } else notice.textContent = '';
      sync();
    };
    for (const box of $$('[data-node]', target))
      box.onchange = () => {
        info.ticks = info.ticks.filter((t) => t !== box.dataset.node);
        if (box.checked) info.ticks.push(box.dataset.node);
        write();
      };
    opt.onchange = () => {
      info.save = opt.checked;
      write();
    };
    $('.clear', controls).onclick = () => {
      info.last = 0;
      info.ticks = [];
      info.save = false;
      try {
        localStorage.removeItem('diy:v1:' + id);
        sessionStorage.removeItem('diy:v1:' + id);
      } catch {
        notice.textContent = w.failure;
      }
      sync();
    };
    write();
  }

  function topic(target, hash) {
    const previous = current;
    stopVideo();
    current = null;
    window.Lessons?.stop();
    if (target.id === 'reader' && route) {
      reader(
        target,
        route.id,
        route.step,
        previous?.startsWith('build-' + route.id + '-') &&
          previous.split('-').slice(1, -1).join('-') === route.id,
      );
      return true;
    }
    if (target.id === 't1' && page === 'signers') refreshLibrary();
    if (page === 'nodes') nodeProgress(target);
    for (const img of $$('img:not(a img,button img)', target)) {
      img.tabIndex = 0;
      img.setAttribute('role', 'button');
      img.setAttribute('aria-label', w.zoom + ' · ' + img.alt);
      img.onkeydown = (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          zoom(img);
        }
      };
    }
    window.Lessons?.attach(target, page, lang)?.catch(() => $('.lesson-set', target)?.remove());
    return (target.id === 't1' && page !== 'off-grid') || !!$('.lesson-set', target);
  }

  function reader(target, id, step, navigation) {
    const guide = builds[id],
      signer = catalog.signers.find((s) => s.id === id);
    const chapter = Math.floor((step - 1) / 4),
      part = guide.chapters[chapter];
    const name = id + '-' + (chapter + 1),
      timing = media?.clips?.[name],
      local = (step - 1) % 4;
    const info = state(id),
      url = full(id, step);
    current = url.slice(1);
    const last = info.last;
    // A bookmarked step opens where requested without erasing an earlier resume point.
    const direct = last && !navigation && last !== step;
    if (!direct) info.last = step;
    const ok = direct || persist(id);
    const title = signer.name + ' · ' + guide.board;
    const check = (key, label) =>
      `<label class="check"><input type="checkbox" data-tick="${key}" ${info.ticks.includes(key) ? 'checked' : ''}>${esc(label)}</label>`;
    const related = { 'kiss-fw': 'kiss', 'kern-fw': 'kern', 'seedsigner-p4': 'seedsigner' }[id];
    const localLink = (u) =>
      u
        .replace('https://diybitcoin.github.io/guides/?page=signers#', '#')
        .replace('https://diybitcoin.github.io/guides/', './');
    const chips = guide.chapters
      .map(
        (x, i) =>
          `<a href="${full(id, i * 4 + 1)}" ${chapter === i ? 'aria-current="step"' : ''}><b>0${i + 1}</b> ${esc(x.title)}</a>`,
      )
      .join('');
    const clipNote = timing ? ` · 0:${timing.times[4]} · ${(timing.bytes / 1e6).toFixed(2)} MB` : '';
    const thumb = `media/stills/${id}-${step}.webp`;
    target.innerHTML = `<div class="build-heading">
      <a href="#walkthroughs">← ${w.models}</a>${badge(signer)}
      </div><h2>${esc(modelName(signer))}</h2><p class="model">${esc(guide.board)}</p>
      <div class="caution">${esc(guide.warning)}</div>
      <div class="preflight">
      <details class="kit"><summary>${w.parts} · <span></span></summary>
        ${guide.parts.map((p, i) => check('p' + i, p)).join('')}
        <a href="${esc(localLink(guide.source))}">${esc(signer.name)} ↗</a>
      </details>
      <a class="instructions" href="${esc(id === 'seedsigner-p4' && step <= 4 ? '#ss-chip' : localLink(guide.install))}">${w.written} ↗</a></div>
      <div class="chapters">${chips}</div>
      <div class="step-work">
        <header><span>${w.steps} · ${step} / 12</span>
        <button class="watch" type="button">▶ ${w.watch}${clipNote}</button></header>
        <p class="instruction" aria-live="polite">${esc(part.steps[local])}</p>
        <div class="stage"><button class="open-photo" type="button" aria-label="${w.zoom}">
          <img width="854" height="480" alt="${esc(part.steps[local])}" src="${thumb}"><span aria-hidden="true">⤢</span></button></div>
        <div class="marks">${Array.from({ length: 12 }, (_, i) => `<a href="${full(id, i + 1)}" aria-label="${w.steps} ${i + 1}" ${step === i + 1 ? 'aria-current="step"' : ''} data-number="${i + 1}">${i + 1}</a>`).join('')}</div>
        <div class="step-controls">
        ${step > 1 ? `<a href="${full(id, step - 1)}">← ${L.prev}</a>` : `<a href="#walkthroughs">← ${w.models}</a>`}
        ${check('s' + step, w.done)}
        ${step < 12 ? `<a class="cta" href="${full(id, step + 1)}">${L.next} →</a>` : `<a class="cta" href="#walkthroughs">${w.models} →</a>`}
        </div>
      </div>
      <div class="save"><label class="check"><input class="opt" type="checkbox" ${info.save ? 'checked' : ''}>${w.save}</label>
       <button class="clear">${w.reset}</button><span role="status">${ok ? '' : w.failure}</span></div>
      <details class="help"><summary>${w.help}</summary><p>${esc(guide.trouble)}</p></details>
      <div class="resources"><a href="${esc(localLink(guide.source))}">${esc(signer.name)} ↗</a>
      ${related ? `<a href="#${related}">${L.g.flash35} →</a><a href="#battery">${esc($('#t13 h2')?.textContent || '3.7 V')} →</a>` : ''}
      <a href="media/hardware/SOURCES.md">© ${w.example}</a></div>`;
    if (direct) {
      const r = document.createElement('a');
      r.className = 'resume';
      r.href = full(id, last);
      r.textContent = w.resume + ' · ' + last + '/12';
      $('.build-heading', target).append(r);
    }
    const line = $('.instruction', target),
      stage = $('.stage', target),
      show = $('.watch', target);
    const save = () => {
      $('.resume', target)?.remove();
      info.last = step;
      const saved = persist(id);
      $('.save [role=status]', target).textContent = saved ? '' : w.failure;
      if (!saved) {
        info.save = false;
        $('.opt', target).checked = false;
      }
    };
    function marks() {
      $('.kit summary span', target).textContent =
        info.ticks.filter((t) => t[0] === 'p').length + ' / ' + guide.parts.length;
      for (const a of $$('.marks a', target))
        a.classList.toggle('complete', info.ticks.includes('s' + a.dataset.number));
    }
    marks();
    for (const input of $$('[data-tick]', target))
      input.onchange = () => {
        const key = input.dataset.tick;
        info.ticks = info.ticks.filter((s) => s !== key);
        if (input.checked) info.ticks.push(key);
        save();
        marks();
      };
    $('.opt', target).onchange = (e) => {
      info.save = e.target.checked;
      save();
    };
    $('.clear', target).onclick = () => {
      info.last = 0;
      info.ticks = [];
      info.save = false;
      for (const input of $$('input', target)) input.checked = false;
      try {
        for (const key of ['localStorage', 'sessionStorage']) window[key].removeItem('diy:v1:' + id);
      } catch {
        $('.save [role=status]', target).textContent = w.failure;
      }
      $('.resume', target)?.remove();
      marks();
      refreshLibrary();
    };
    if ((id === 'jade' || id === 'jade-35') && step === 5) {
      const pre = document.createElement('pre'),
        code = document.createElement('code'),
        copy = document.createElement('button');
      code.textContent = part.steps[local];
      copy.type = 'button';
      copy.className = 'copy';
      copy.textContent = L.copy;
      copy.onclick = async () => {
        try {
          await navigator.clipboard.writeText(code.textContent);
          copy.textContent = L.copied;
        } catch {
          const select = window.getSelection();
          select.selectAllChildren(code);
        }
      };
      pre.className = 'one jade-command';
      pre.append(code, copy);
      line.hidden = true;
      line.after(pre);
    }
    if (timing?.images?.[local]) $('img', stage).dataset.large = timing.images[local];
    const photo = stage.innerHTML;
    stage.onclick = (e) => {
      if (e.target.closest('.open-photo')) zoom($('img', stage));
    };
    show.onclick = () => {
      if (activeVideo) {
        const n = activeVideo.readyState ? activeVideo.currentTime : timing?.times[local] || 0;
        stopVideo();
        stage.innerHTML = photo;
        show.textContent = '▶ ' + w.watch + clipNote;
        const next = timing
          ? Math.min(
              3,
              timing.times.findLastIndex((t) => t <= n),
            )
          : local;
        if (next !== local) {
          reader(target, id, chapter * 4 + next + 1, true);
          return;
        }
        line.textContent = part.steps[local];
        if ($('.jade-command', target)) {
          $('.jade-command', target).hidden = false;
          line.hidden = true;
        }
        return;
      }
      if ($('.jade-command', target)) {
        $('.jade-command', target).hidden = true;
        line.hidden = false;
      }
      show.textContent = '← ' + w.still;
      const v = document.createElement('video');
      activeVideo = v;
      v.playsInline = true;
      v.controls = true;
      v.setAttribute('aria-label', part.title);
      const select = document.createElement('select');
      select.setAttribute('aria-label', 'CC');
      for (const [code, , label] of LANGS) {
        const t = document.createElement('track');
        t.kind = 'captions';
        t.label = label;
        t.srclang = code;
        t.default = false;
        t.src = `media/captions/${name}.${code}.vtt`;
        v.append(t);
        select.add(new Option(label, code));
      }
      select.add(new Option('—', ''));
      select.value = lang;
      // Keep captions out of the hardware close-up. Use native captions in full screen.
      let caption = null;
      const captionText = () => {
        if (activeVideo !== v) return;
        const cue = caption?.activeCues?.[0];
        if (cue) line.replaceChildren(cue.getCueAsHTML());
        else line.textContent = part.steps[shown];
      };
      const choose = () => {
        caption = null;
        for (const tr of v.textTracks) {
          const on = !caption && tr.language === select.value;
          const fullscreen = document.fullscreenElement === v || v.webkitDisplayingFullscreen;
          tr.mode = on ? (fullscreen ? 'showing' : 'hidden') : 'disabled';
          tr.oncuechange = on ? captionText : null;
          if (on) caption = tr;
        }
        captionText();
      };
      v.onfullscreenchange = choose;
      v.addEventListener('webkitbeginfullscreen', choose);
      v.addEventListener('webkitendfullscreen', choose);
      select.onchange = choose;
      v.onloadedmetadata = () => {
        if (activeVideo !== v) return;
        choose();
        if (timing && local) v.currentTime = timing.times[local] + 0.01;
      };
      let shown = local;
      v.ontimeupdate = () => {
        if (!timing || activeVideo !== v || v.readyState < 1) return;
        const playing = Math.min(
          3,
          timing.times.findLastIndex((t) => t <= v.currentTime),
        );
        if (shown === playing) return;
        shown = playing;
        step = chapter * 4 + playing + 1;
        current = path(id, step);
        document.title = title + ' · ' + step + ' / 12';
        history.replaceState(null, '', '#' + current);
        captionText();
        $('.step-work header span', target).textContent = w.steps + ' · ' + step + ' / 12';
        for (const a of $$('.marks a', target)) {
          if (Number(a.dataset.number) === step) a.setAttribute('aria-current', 'step');
          else a.removeAttribute('aria-current');
        }
        const cb = $('.step-controls input', target);
        cb.dataset.tick = 's' + step;
        cb.checked = info.ticks.includes(cb.dataset.tick);
        const [prev, next] = $$('.step-controls a', target);
        prev.href = step > 1 ? full(id, step - 1) : '#walkthroughs';
        next.href = step < 12 ? full(id, step + 1) : '#walkthroughs';
        prev.textContent = '← ' + (step > 1 ? L.prev : w.models);
        next.textContent = (step < 12 ? L.next : w.models) + ' →';
        save();
      };
      const bar = document.createElement('div');
      bar.className = 'cc';
      bar.append('CC ', select);
      const pending = document.createElement('div');
      pending.className = 'clip-status';
      pending.setAttribute('role', 'status');
      stage.replaceChildren(v, pending, bar);
      const waiting = () => {
        pending.hidden = false;
        pending.textContent = w.loadingClip;
      };
      const ready = () => {
        pending.hidden = true;
      };
      waiting();
      v.onwaiting = waiting;
      v.onplaying = v.oncanplay = ready;
      v.onerror = () => {
        if (activeVideo !== v) return;
        show.click();
        pending.hidden = false;
        pending.textContent = w.videoError;
        if (stage.isConnected) stage.append(pending);
      };
      v.poster = thumb;
      v.src = 'media/clips/' + name + '.mp4';
      // Native playback keeps seeking and captions available while the file is still loading.
      v.play().catch(() => {});
    };
    document.title = title + ' · ' + step + ' / 12';
    if (navigation && last !== step)
      requestAnimationFrame(() => {
        if (target.isConnected && !target.hidden)
          $('.step-work', target)?.scrollIntoView({ block: 'start' });
      });
  }
  return api;
})();
