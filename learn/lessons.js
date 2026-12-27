/* Three stages per explanation. One clock, no autoplay, full text without motion. */
window.Lessons = (() => {
  const places = {
    'nodes-t2': ['validation'],
    'nodes-t15': ['sync'],
    'signers-t1': ['transaction', 'qr'],
    'signers-t6': ['flash'],
    'javacards-t6': ['applet'],
  };
  const icons = {
    peer: 'M-21-14h42v10h-42zM-21 3h42v11h-42zM-13-9h4m-4 17h4',
    block: 'M0-24l22 12v24L0 24l-22-12v-24zM0 24V0l-22-12M0 0l22-12M-11-18l22 12',
    check: 'M0-21l19 6V0q-1 16-19 23Q-19 16-19 0v-15zM-10 0l7 7L11-8',
    blocks: 'M-26-9h14V9h-14zM-7-9H7V9H-7zM12-9h14V9H12z',
    file: 'M-17-22H6L17-11v33h-34zM5-22v12h12M-9 0H9m-18 8H3',
    sign: 'M-13-23h26v46h-26zM-8-17H8V6H-8zM-7 14h2m9 0h2M-5-6l3 3 7-8',
    wallet: 'M-23-11l32-9v9M-23-11h45v30h-45zM22-3H7V9h15M12 3h2',
    qr: 'M-20-20h15v15h-15zM5-20h15v15H5zM-20 5h15v15h-15zM6 4v8h14v9M13 4h7M6 17v4',
    camera: 'M-23-11h12l4-7H7l5 7h11v30h-46zM9 4a9 9 0 1 0-18 0 9 9 0 1 0 18 0',
    chip: 'M-15-15h30v30h-30zM-8-8H8V8H-8zM-9-22v7m9-7v7m9-7v7M-9 15v7m9-7v7m9-7v7M-22-9h7m-7 9h7m-7 9h7M15-9h7m-7 9h7m-7 9h7',
    card: 'M-24-16h48v32h-48zM-16-5h13V6h-13zM-10-5V6M6 7h11',
    on: 'M0-24v23M-9-16a20 20 0 1 0 18 0',
  };
  const flow = {
    validation: ['peer', 'block', 'check'],
    sync: ['file', 'blocks', 'check'],
    transaction: ['wallet', 'sign', 'peer'],
    qr: ['qr', 'camera', 'wallet'],
    flash: ['file', 'chip', 'on'],
    applet: ['card', 'chip', 'check'],
  };
  let timer = null,
    halt = null,
    data,
    definitions;
  function stop() {
    clearTimeout(timer);
    halt?.();
    halt = null;
  }
  async function glossary(lang, modal) {
    const w = GuideWords[lang],
      dialog = modal(
        w.terms,
        `<input type="search" class="bl-find" placeholder="${w.terms}" aria-label="${w.terms}"><dl></dl>`,
      );
    const list = dialog.querySelector('dl'),
      field = dialog.querySelector('input');
    field.focus();
    definitions ||= fetch('learn/definitions.json').then((r) => r.json());
    let terms;
    try {
      terms = (await definitions)[lang];
    } catch {
      definitions = null;
      list.innerHTML = '<a href="learn/definitions.json">' + w.terms + ' ↗</a>';
      return;
    }
    function filter() {
      const q = field.value.trim().toLocaleLowerCase();
      list.replaceChildren();
      for (const [word, meaning] of terms) {
        if (!(word + ' ' + meaning).toLocaleLowerCase().includes(q)) continue;
        const dt = document.createElement('dt'),
          dd = document.createElement('dd');
        dt.textContent = word;
        dd.textContent = meaning;
        list.append(dt, dd);
      }
      if (!list.children.length) list.textContent = T[lang].b?.none || '0';
    }
    field.oninput = filter;
    filter();
  }
  function lesson(key, copy, w) {
    const [title, ...captions] = copy;
    const box = document.createElement('div');
    box.className = 'lesson';
    const marks = flow[key].map(
      (k, i) => `<g transform="translate(${62 + i * 178} 54)">
      <rect x="-47" y="-43" width="94" height="86" rx="13"/>
      <path d="${icons[k]}"/></g>`,
    );
    box.innerHTML = `<button class="lesson-title" aria-expanded="false"><span>▷</span> ${title}</button>
      <div class="lesson-body" hidden>
        <svg viewBox="0 0 480 108" aria-hidden="true">
          <path class="circuit" d="M109 48H193M109 60H193M287 48H371M287 60H371"/>
          <circle cx="62" cy="54" r="5"/>${marks}</svg>
        <div class="lesson-steps">${captions.map((s, i) => `<button><b>0${i + 1}</b>${s}</button>`).join('')}</div>
        <button class="play">${w.play}</button>
      </div>`;
    const head = box.firstElementChild,
      body = box.lastElementChild,
      play = body.lastElementChild;
    const steps = [...box.querySelectorAll('.lesson-steps button')],
      iconsInUse = [...box.querySelectorAll('g')];
    let i = 0,
      playing = false;
    function render() {
      steps.forEach((button, j) => {
        button.setAttribute('aria-pressed', i === j);
        iconsInUse[j].classList.toggle('active', j === i);
      });
      box.querySelector('circle').style.transform = 'translateX(' + i * 178 + 'px)';
      play.textContent = playing ? 'Ⅱ ' + w.pause : i === 2 ? '↻ ' + w.again : '▶ ' + w.play;
    }
    function pause() {
      playing = false;
      render();
    }
    function advance() {
      if (!playing || !box.isConnected || box.closest('[hidden]') || document.hidden) {
        pause();
        return;
      }
      if (i === 2) {
        pause();
        return;
      }
      i++;
      render();
      timer = setTimeout(advance, 4200);
    }
    head.onclick = () => {
      body.hidden = !body.hidden;
      head.setAttribute('aria-expanded', !body.hidden);
      if (body.hidden) stop();
      render();
    };
    steps.forEach(
      (button, n) =>
        (button.onclick = () => {
          stop();
          i = n;
          render();
        }),
    );
    play.onclick = () => {
      if (playing) {
        stop();
        return;
      }
      stop();
      halt = pause;
      if (i === 2) i = 0;
      playing = true;
      render();
      timer = setTimeout(advance, 4200);
    };
    render();
    return box;
  }
  async function attach(target, page, lang) {
    const ids = places[page + '-' + target.id];
    if (!ids || target.querySelector('.lesson-set')) return;
    const box = document.createElement('div');
    box.className = 'lesson-set';
    const spot = target.querySelector('#walkthroughs,.docs-pager');
    if (spot) spot.before(box);
    else target.append(box);
    data ||= fetch('learn/flows.json').then((r) => r.json());
    const words = (await data)[lang];
    for (const id of ids) box.append(lesson(id, words[id], GuideWords[lang]));
  }
  return { stop, attach, glossary };
})();
