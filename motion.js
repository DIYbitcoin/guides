/* Motion for the guides, in the style of the slides: things rise and pop
   in one after another, traces draw along edges, a scan line passes over
   photos. Nothing here adds text, and all of it is skipped when the
   reader's system asks for less motion. */
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const NS = 'http://www.w3.org/2000/svg';
  const M = window.Motion = {};
  const later = f => requestAnimationFrame(() => requestAnimationFrame(f));

  /* Show a list of elements one after another, the way the slides do. */
  function reveal(els, step = 0.07, start = 0, pop = false) {
    els.forEach((el, i) => {
      el.classList.add('rv');
      if (pop) el.classList.add('pop');
      el.style.transitionDelay = (start + Math.min(i, 8) * step) + 's';
    });
    later(() => els.forEach(el => el.classList.add('on')));
    setTimeout(() => els.forEach(el => { el.style.transitionDelay = ''; }), (start + 9 * step) * 1000 + 700);
  }

  /* Home: the title types itself out, then the cards pop in one by one.
     Each card gets a trace that runs around its border on hover. */
  let typing = 0;
  M.home = out => {
    out.querySelectorAll('.card').forEach(c => {
      const s = document.createElementNS(NS, 'svg');
      s.setAttribute('class', 'trace');
      s.setAttribute('aria-hidden', 'true');
      s.innerHTML = '<rect x="1" y="1" rx="13" pathLength="100"/>';
      c.appendChild(s);
    });
    if (still.matches) return;
    const h1 = out.querySelector('h1'), sub = out.querySelector('h1 + p');
    const text = h1.textContent, run = ++typing;
    h1.style.minHeight = h1.offsetHeight + 'px';
    h1.setAttribute('aria-label', text);
    h1.textContent = '';
    let n = 0;
    const each = Math.min(55, 700 / text.length);
    const type = () => {
      if (run !== typing) return;
      h1.textContent = text.slice(0, ++n);
      if (n < text.length) setTimeout(type, each);
    };
    setTimeout(type, 150);
    if (sub) reveal([sub], 0, 0.25);
    const cards = [...out.querySelectorAll('.card')];
    reveal(cards, 0.12, 0.35, true);
    /* Once in, the cards drop the reveal so hover moves stay quick. */
    setTimeout(() => cards.forEach(c => c.classList.remove('rv', 'pop', 'on')), 2200);
  };

  /* A topic fades in when it opens. The first time it opens, its parts
     rise in one after another: what is on screen right away, the rest as
     it scrolls into view. Numbered steps get an LED that lights as the
     reader reaches them, and photos get one pass of a scan line. */
  const opened = new Set();
  let watch = null, leds = null;
  M.topic = (target, page) => {
    if (watch) watch.disconnect();
    if (leds) leds.disconnect();
    /* Anything left waiting in the topic the reader just left shows now,
       so it is never hidden on a later visit. */
    document.querySelectorAll('.rv:not(.on)').forEach(el => el.classList.add('on'));
    const steps = [...target.querySelectorAll(':scope > ol > li')];
    steps.forEach(li => li.classList.add('led'));
    leds = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('lit'); leds.unobserve(e.target); }
    }), {rootMargin: '0px 0px -35% 0px'});
    steps.forEach(li => leds.observe(li));
    if (still.matches) return;
    target.animate([{opacity: 0}, {opacity: 1}], {duration: 260, easing: 'ease-out'});
    const key = page + '#' + target.id;
    if (opened.has(key)) return;
    opened.add(key);
    target.querySelectorAll('img').forEach(img => {
      if (img.closest('.shot')) return;
      const s = document.createElement('span');
      s.className = 'shot';
      img.replaceWith(s);
      s.appendChild(img);
    });
    const parts = [];
    [...target.children].forEach(el => {
      if (el.matches('ol, ul')) parts.push(...el.children);
      else parts.push(el);
    });
    const shown = [], below = [];
    parts.forEach(el => (el.getBoundingClientRect().top < innerHeight ? shown : below).push(el));
    reveal(shown);
    below.forEach(el => el.classList.add('rv'));
    let batch = [];
    watch = new IntersectionObserver(es => {
      es.forEach(e => { if (e.isIntersecting) { batch.push(e.target); watch.unobserve(e.target); } });
      if (batch.length) { const b = batch; batch = []; reveal(b.filter(el => !el.classList.contains('on'))); }
    }, {rootMargin: '0px 0px -8% 0px'});
    below.forEach(el => watch.observe(el));
    const shots = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('scan'); shots.unobserve(e.target); }
    }), {threshold: 0.4});
    target.querySelectorAll('.shot').forEach(s => shots.observe(s));
  };
})();
