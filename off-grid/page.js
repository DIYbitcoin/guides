/* The off-grid page: btc-offgrid explained with moving pictures instead
   of a README. One big scene runs the whole trip (scenes.js,
   "off-grid-hero"); the four steps under it light up with the scene, and
   pointing at a step lights its part of the scene. The words are in
   text.js, one table per language. */
(() => {
  const REPO = 'https://github.com/kkdao/btc-offgrid';
  const REL = REPO + '/releases';
  const still = matchMedia('(prefers-reduced-motion: reduce)');

  const css = document.createElement('style');
  css.textContent = `
main.og{max-width:1120px}
.og section,.og .og-panel{background:#0b120c;border:1px solid #1f3a26;border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,.45)}
.og section{margin:28px 0;padding:30px 34px 34px}
.t .og section>h2{border:0;margin:0 0 6px;padding:0;font-size:26px}
.og .lead{margin:0 0 22px;color:#8fcf9f;max-width:68ch}
.og-top{padding:8px 0 4px}
.og-pill{display:inline-flex;align-items:center;gap:9px;margin:0 0 16px;padding:3px 12px;border:1px solid #2e5a38;border-radius:99px;font-size:13px;text-decoration:none;background:#0b120c}
.og-pill i{width:8px;height:8px;border-radius:50%;background:#d8b35c;box-shadow:0 0 8px #d8b35c;animation:og-pulse 2s ease-in-out infinite}
@keyframes og-pulse{50%{opacity:.35}}
.og .eyebrow{margin:0 0 8px;color:#6f9a7a;font-size:13px;letter-spacing:.16em;text-transform:uppercase}
.t .og h1{margin:0 0 14px;font-size:clamp(30px,5vw,52px);line-height:1.12}
.og h1 .acc{color:#e6fff0;text-shadow:0 0 18px rgba(125,255,155,.35)}
.og-lead{max-width:62ch;margin:0 0 22px;font-size:16px}
.og-btns{display:flex;flex-wrap:wrap;gap:12px;margin:0 0 14px}
.og-btn{display:inline-flex;align-items:center;gap:10px;padding:11px 18px;border:1px solid #7dff9b;border-radius:10px;text-decoration:none;font-weight:600;transition:transform .2s,box-shadow .2s,background .2s}
.og-btn svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.t .og-btn.main{background:#7dff9b;color:#0a0f0a}
.og-btn:hover,.og-btn:focus-visible{transform:translateY(-2px);box-shadow:0 0 22px rgba(125,255,155,.3)}
.t .og-btn.ghost{background:#0b120c}
.og-note{margin:0;color:#6f9a7a;font-size:13px}
.og-warn{display:flex;gap:12px;margin:22px 0 0;padding:12px 16px;border:1px solid #6b5520;border-left:3px solid #d8b35c;border-radius:10px;background:#15120a;color:#e8d9b0;font-size:14px}
.og-warn b{color:#ffe4a3}
.og .scene.hero{margin:22px 0 0}
.og-steps{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin:14px 0 0;padding:0;list-style:none;counter-reset:s}
.og-steps li{position:relative;padding:16px 16px 18px;border:1px solid #1f3a26;border-radius:12px;background:#0b120c;transition:border-color .3s,box-shadow .3s,transform .3s;cursor:default}
.og-steps li.now{border-color:#7dff9b;box-shadow:0 0 22px rgba(125,255,155,.16);transform:translateY(-2px)}
.og-steps .n{display:flex;align-items:center;gap:10px;margin:0 0 8px;color:#6f9a7a;font-size:12px;letter-spacing:.16em;text-transform:uppercase}
.og-steps .n svg{width:22px;height:22px;fill:none;stroke:#7dff9b;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.og-steps .n::after{content:'';margin-left:auto;width:9px;height:5px;border-radius:1.5px;background:#12261a}
.og-steps li.now .n::after{background:#7dff9b;box-shadow:0 0 8px rgba(125,255,155,.85)}
.og-steps h3{margin:0 0 6px;font-size:17px}
.t .og-steps h3::before,.t .og-grid h3::before{content:none}
.og-steps p{margin:0;font-size:14px;color:#a9d8b6}
.og-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin:28px 0}
.og-stats .og-panel{padding:20px 18px}
.og-stats b{display:block;color:#7dff9b;font-size:34px;line-height:1.1;font-weight:600;text-shadow:0 0 16px rgba(125,255,155,.35);font-variant-numeric:tabular-nums}
.og-stats span{display:block;margin-top:6px;font-size:13px;color:#a9d8b6}
.og-shots{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;margin:0}
.og-shots figure{margin:0;text-align:center}
.og-phone{position:relative;display:block;padding:9px;border:2px solid #2e5a38;border-radius:26px;background:#050805;box-shadow:0 14px 30px rgba(0,0,0,.5);transition:transform .45s cubic-bezier(.2,.8,.2,1),box-shadow .45s}
.og-phone::before{content:'';position:absolute;top:5px;left:50%;width:34px;height:3px;margin-left:-17px;border-radius:2px;background:#2e5a38}
.og-phone .shot{display:block;border-radius:17px;overflow:hidden}
.t .og-phone img{display:block;width:100%;border:0}
.og-shots figure:hover .og-phone{transform:translateY(-6px) rotate(-1deg);box-shadow:0 20px 40px rgba(0,0,0,.55),0 0 26px rgba(125,255,155,.12)}
.og-shots figcaption{margin-top:12px;font-size:13px;color:#a9d8b6}
.og-small{margin:16px 0 0;font-size:12px;color:#6f9a7a}
.og-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.og-grid>div,.og-grid>a{display:block;padding:18px;border:1px solid #1f3a26;border-radius:12px;background:#0d150e;text-decoration:none;color:#b9e5c3}
.og-grid h3{display:flex;align-items:center;gap:10px;margin:0 0 6px;font-size:16px}
.og-grid h3 svg{flex:none;width:22px;height:22px;fill:none;stroke:#7dff9b;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.og-grid p{margin:0;font-size:14px;color:#a9d8b6}
.og-radios{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:22px 0 0}
.og-radios a{position:relative;display:flex;flex-direction:column;padding:14px 14px 16px;border:1px solid #1f3a26;border-radius:12px;background:#0d150e;text-decoration:none;color:#b9e5c3;transition:border-color .25s,transform .25s}
.og-radios a:hover,.og-radios a:focus-visible{border-color:#7dff9b;transform:translateY(-3px)}
.og-radios strong{font-size:14px;line-height:1.3}
.og-radios .p{margin:6px 0 8px;color:#7dff9b;font-weight:600}
.og-radios small{font-size:12.5px;line-height:1.45;color:#a9d8b6}
.og-tag{align-self:flex-start;margin:0 0 8px;padding:1px 8px;border:1px solid #2e5a38;border-radius:99px;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:#6f9a7a}
.og-tag.yes{border-color:#7dff9b;color:#0a0f0a;background:#7dff9b}
.og-box{margin:18px 0 0;padding:12px 16px;border:1px solid #2e5a38;border-radius:10px;background:#0d150e;font-size:14px}
.og-ol{margin:0;padding:0;list-style:none;counter-reset:s}
.og-ol li{position:relative;margin:0 0 14px;padding:14px 16px 14px 62px;border:1px solid #1f3a26;border-radius:12px;background:#0d150e;counter-increment:s}
.og-ol li::before{content:counter(s,decimal-leading-zero);position:absolute;left:16px;top:13px;color:#7dff9b;font-weight:600}
.og-ol li::after{content:'';position:absolute;left:19px;top:40px;width:9px;height:5px;border-radius:1.5px;background:#12261a}
.og-ol li.lit::after{background:#7dff9b;box-shadow:0 0 8px rgba(125,255,155,.85);transition:background .3s .2s,box-shadow .3s .2s}
.og-ol p{margin:0}
.og-trust{border-color:#2e5a38}
.og-cols{display:grid;grid-template-columns:1fr 1fr;gap:26px}
.og-cols h3{margin:0 0 10px;font-size:15px}
.og-check{margin:0;padding:0;list-style:none}
.og-check li{display:flex;gap:10px;align-items:flex-start;margin:0 0 9px;font-size:14px}
.og-check svg{flex:none;width:18px;height:18px;margin-top:2px;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.og-check .done svg{stroke:#7dff9b}
.og-check .todo svg{stroke:#3a8550}
.og-check .todo{color:#a9d8b6}
.og-check path.ck{stroke-dasharray:1;stroke-dashoffset:0}
.og-check.draw path.ck{animation:og-ck .5s cubic-bezier(.4,0,.2,1) both}
@keyframes og-ck{from{stroke-dashoffset:1}}
.og-req{margin:18px 0 0;padding-left:20px;font-size:14px;color:#a9d8b6}
.og-credit p{margin:0 0 10px}
@media (max-width:700px) and (prefers-reduced-motion:no-preference){.og .scene.hero svg{width:190%;transition:transform 1.4s cubic-bezier(.45,0,.2,1)}}
@media (max-width:900px){.og-steps,.og-stats,.og-radios{grid-template-columns:repeat(2,1fr)}.og-shots{grid-template-columns:repeat(2,1fr)}.og-grid{grid-template-columns:1fr}.og section{padding:22px 18px 24px}}
@media (max-width:520px){.og-steps,.og-radios,.og-cols{grid-template-columns:1fr}.og-stats b{font-size:28px}}
@media (prefers-reduced-motion:reduce){.og-pill i{animation:none}.og-btn,.og-steps li,.og-phone,.og-radios a{transition:none}.og-check.draw path.ck{animation:none}}`;
  document.head.appendChild(css);

  const ICON = {
    qr: '<rect x="3.5" y="3.5" width="7" height="7" rx="1"/><rect x="13.5" y="3.5" width="7" height="7" rx="1"/><rect x="3.5" y="13.5" width="7" height="7" rx="1"/><path d="M14 14h2v2h-2zM18 18h2.5v2.5H18zM14 19h1.5M19 14v2"/>',
    bt: '<path d="m7 7 10 10-5 5V2l5 5L7 17"/>',
    radio: '<path d="M12 13v8"/><circle cx="12" cy="11" r="2"/><path d="M8 7a5.5 5.5 0 0 0 0 8M16 7a5.5 5.5 0 0 1 0 8M5 4.5a9.5 9.5 0 0 0 0 13M19 4.5a9.5 9.5 0 0 1 0 13"/>',
    globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.6 3.6 5.4 3.6 8.5s-1 5.9-3.6 8.5c-2.6-2.6-3.6-5.4-3.6-8.5s1-5.9 3.6-8.5z"/>',
    phone: '<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M10.5 5h3M11 18.5h2"/>',
    sign: '<rect x="3.5" y="5" width="17" height="14" rx="2"/><path d="M7 15l2.5-2.5 2 2L17 9"/>',
    download: '<path d="M12 3v11"/><path d="M8 10.5 12 14.5l4-4"/><path d="M4 17v2.5A1.5 1.5 0 0 0 5.5 21h13a1.5 1.5 0 0 0 1.5-1.5V17"/>',
    chip: '<rect x="6" y="6" width="12" height="12" rx="1.5"/><path d="M9 2.5V6M15 2.5V6M9 18v3.5M15 18v3.5M2.5 9H6M2.5 15H6M18 9h3.5M18 15h3.5"/>',
    code: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
    gh: '<path d="M9 19c-4 1.3-4-2-5.5-2.5M14.5 21v-3.4a3 3 0 0 0-.8-2.3c2.7-.3 5.5-1.3 5.5-6a4.7 4.7 0 0 0-1.3-3.2 4.3 4.3 0 0 0-.1-3.2s-1-.3-3.3 1.3a11.4 11.4 0 0 0-6 0C6.2 2.6 5.2 2.9 5.2 2.9a4.3 4.3 0 0 0-.1 3.2A4.7 4.7 0 0 0 3.8 9.3c0 4.6 2.8 5.7 5.5 6a3 3 0 0 0-.8 2.3V21"/>',
  };
  const ico = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg>`;
  const BOX = '<rect x="3.5" y="3.5" width="17" height="17" rx="3"/>';
  const TICK = '<path class="ck" pathLength="1" d="M7.5 12.5l3 3 6-6.5"/>';

  /* What is the same in every language: icons, links, numbers. The words
     are in text.js, in the same order. */
  const STEP_ICONS = ['qr', 'bt', 'radio', 'globe'];
  const STATS = [[0, '', 0], [2, '', 0], [8, '', 0], [10.9, 'US$', 2]];
  const SHOTS = ['sender-radio', 'send-by-radio', 'exit-says-sent', 'exit-radio'];
  const NEED_ICONS = ['phone', 'radio', 'sign'];
  const RADIOS = [
    ['LILYGO T-Echo', 'https://lilygo.cc/products/t-echo-meshtastic', true],
    ['Seeed XIAO ESP32S3 & Wio-SX1262 kit', 'https://www.seeedstudio.com/Wio-SX1262-with-XIAO-ESP32S3-p-5982.html'],
    ['Heltec Mesh Node T114', 'https://heltec.org/project/mesh-node-t114/'],
    ['Heltec WiFi LoRa 32 V3', 'https://heltec.org/project/wifi-lora-32-v3/'],
    ['Heltec WiFi LoRa 32 V4', 'https://heltec.org/project/wifi-lora-32-v4/'],
    ['LILYGO T-Beam', 'https://lilygo.cc/products/t-beam-meshtastic'],
    ['Seeed SenseCAP T1000-E', 'https://www.seeedstudio.com/SenseCAP-Card-Tracker-T1000-E-for-Meshtastic-p-5913.html'],
    ['LILYGO T-Deck Plus', 'https://lilygo.cc/products/t-deck-plus'],
  ];
  const GET = [['download', REL], ['chip', 'https://flasher.meshtastic.org'], ['code', REPO]];

  const page = X => `
<div class="og-top">
  <a class="og-pill" href="${REL}"><i aria-hidden="true"></i><span data-ver>${X.pill}</span></a>
  <p class="eyebrow">Android · Meshtastic · LoRa</p>
  <h1>${X.h1a}<br><span class="acc">${X.h1b}</span></h1>
  <p class="og-lead">${X.lead}</p>
  <div class="og-btns">
    <a class="og-btn main" href="${REL}">${ico('download')}<span>${X.dl}</span></a>
    <a class="og-btn ghost" href="${REPO}">${ico('gh')}<span>${X.src}</span></a>
  </div>
  <p class="og-note">${X.note}</p>
  <div class="og-warn" role="note"><span aria-hidden="true">⚠</span><span><b>${X.warnB}</b> ${X.warn}</span></div>
</div>
<div class="scene hero" role="img" aria-label="${X.scene}"></div>
<ol class="og-steps" id="how">${X.steps.map(([h, p], k) => `<li data-step="${k + 1}" tabindex="0"><p class="n">${ico(STEP_ICONS[k])}0${k + 1}</p><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol>
<div class="og-stats">${STATS.map(([v, pre, d], k) => `<div class="og-panel"><b data-n="${v}" data-d="${d}" data-pre="${pre}">${pre}${v.toFixed(d)}</b><span>${X.stats[k]}</span></div>`).join('')}</div>
<section>
  <h2>${X.appH}</h2>
  <p class="lead">${X.appLead}</p>
  <div class="og-shots">${SHOTS.map((f, k) => `<figure><span class="og-phone"><span class="shot"><img src="off-grid/images/${f}.webp" alt="${X.shots[k][1]}" width="524" height="1267" loading="lazy"></span></span><figcaption>${X.shots[k][0]}</figcaption></figure>`).join('')}</div>
  <p class="og-small">${X.shotsNote}</p>
</section>
<section>
  <h2>${X.needH}</h2>
  <div class="og-grid">${X.need.map(([h, p], k) => `<div><h3>${ico(NEED_ICONS[k])}${h}</h3><p>${p}</p></div>`).join('')}</div>
  <div class="og-radios">${RADIOS.map(([n, u, ok], k) => `<a href="${u}"><span class="og-tag${ok ? ' yes' : ''}">${ok ? X.tested : X.untested}</span><strong>${n}</strong><span class="p">${X.radios[k][0]}</span><small>${X.radios[k][1]}</small></a>`).join('')}</div>
  <p class="og-small">${X.radiosNote}</p>
  <div class="og-box">${X.band}</div>
</section>
<section>
  <h2>${X.startH}</h2>
  <ol class="og-ol">${X.start.map(s => `<li><p>${s}</p></li>`).join('')}</ol>
  <p class="og-small">${X.startNote}</p>
</section>
<section class="og-trust">
  <h2>${X.trustH}</h2>
  <p class="lead" style="margin:0">${X.trust}</p>
</section>
<section>
  <h2>${X.testH}</h2>
  <ul class="og-check">
    <li class="done">${ico('radio').replace('<svg', '<svg style="stroke:#7dff9b"')}<span>${X.testYes}</span></li>
    <li class="todo"><svg viewBox="0 0 24 24" aria-hidden="true">${BOX}</svg><span>${X.testNo}</span></li>
  </ul>
</section>
<section>
  <h2>${X.roadH}</h2>
  <div class="og-cols">
    <div><h3>${X.builtH}</h3><ul class="og-check" data-draw>${X.built.map(t => `<li class="done"><svg viewBox="0 0 24 24" aria-hidden="true">${BOX}${TICK}</svg><span>${t}</span></li>`).join('')}</ul></div>
    <div><h3>${X.todoH}</h3><ul class="og-check">${X.todo.map(t => `<li class="todo"><svg viewBox="0 0 24 24" aria-hidden="true">${BOX}</svg><span>${t}</span></li>`).join('')}</ul></div>
  </div>
</section>
<section id="get">
  <h2>${X.getH}</h2>
  <div class="og-grid">${GET.map(([i, u], k) => `<a href="${u}"><h3>${ico(i)}${X.get[k][0]}</h3><p>${X.get[k][1]}</p><p style="margin-top:12px;color:#7dff9b">${X.get[k][2]} →</p></a>`).join('')}</div>
  <ul class="og-req">${X.req.map(t => `<li>${t}</li>`).join('')}</ul>
</section>
<section class="og-credit">
  <h2>${X.creditH}</h2>
  <p>${X.credit}</p>
  <p class="og-small" style="margin:0">${X.license}</p>
</section>`;

  /* Numbers count up once they come into view. */
  function counters(out) {
    const els = [...out.querySelectorAll('.og-stats b')];
    const show = (b, f) => { const n = +b.dataset.n, d = +b.dataset.d; b.textContent = b.dataset.pre + (n * f).toFixed(d); };
    if (still.matches) return;
    els.forEach(b => show(b, 0));
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      const t0 = performance.now(), b = e.target;
      const tick = now => { const p = Math.min(1, (now - t0) / 1100); show(b, 1 - Math.pow(1 - p, 3)); if (p < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    }), {threshold: .6});
    els.forEach(b => io.observe(b));
  }

  /* The steps follow the scene, and pointing at a step lights its part. */
  function steps(out, hero) {
    const lis = [...out.querySelectorAll('.og-steps li')];
    let held = 0;
    const light = n => lis.forEach(li => li.classList.toggle('now', +li.dataset.step === n));
    const focus = n => {
      const svg = hero.scene;
      if (!svg) return;
      svg.classList.toggle('focusing', !!n);
      svg.querySelectorAll('[data-dev]').forEach(g => g.classList.toggle('focus', !!n && g.dataset.dev.split(' ').includes(String(n))));
    };
    /* On a narrow screen the scene is shown larger than the screen and
       pans to follow the transaction: how far left, in percent of the
       scene's width, for each moment of the trip. */
    const PAN = {1: 0, 2: 7, 3: 24, 4: 47.4, 5: 24, 6: 0};
    const narrow = matchMedia('(max-width:700px)');
    hero.addEventListener('og-step', e => {
      if (!held) light(e.detail === 5 ? 4 : e.detail === 6 ? 0 : e.detail);
      const svg = hero.scene;
      if (svg && !still.matches) svg.style.transform = narrow.matches ? `translateX(-${PAN[e.detail]}%)` : '';
    });
    lis.forEach(li => {
      const on = () => { held = +li.dataset.step; light(held); focus(held); };
      const off = () => { held = 0; light(0); focus(0); };
      li.addEventListener('pointerenter', on); li.addEventListener('pointerleave', off);
      li.addEventListener('focus', on); li.addEventListener('blur', off);
    });
  }

  /* Blocks rise in as they come into view, the setup steps light their
     LED, the roadmap ticks draw in, and the screens get a scan line. */
  function reveal(out) {
    const parts = [...out.querySelectorAll('.og-top>*,.og-steps li,.og-stats .og-panel,.og section')];
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      e.target.classList.add('on');
      e.target.querySelectorAll('.og-ol li').forEach((li, i) => setTimeout(() => li.classList.add('lit'), 250 + i * 180));
      e.target.querySelectorAll('[data-draw]').forEach(ul => { ul.classList.add('draw'); [...ul.querySelectorAll('path.ck')].forEach((p, i) => { p.style.animationDelay = (.2 + i * .12) + 's'; }); });
      e.target.querySelectorAll('.shot').forEach((s, i) => setTimeout(() => s.classList.add('scan'), i * 180));
    }), {rootMargin: '0px 0px -10% 0px'});
    parts.forEach((el, i) => {
      el.classList.add('rv');
      if (el.closest('.og-top') || el.closest('.og-steps') || el.closest('.og-stats')) el.style.transitionDelay = (Math.min(i, 8) * .06) + 's';
      io.observe(el);
    });
    if (still.matches) parts.forEach(el => { el.classList.add('on'); el.querySelectorAll('.og-ol li').forEach(li => li.classList.add('lit')); });
  }

  /* The latest release, pre-releases included, named on the pill. */
  function version(out, X) {
    fetch('https://api.github.com/repos/kkdao/btc-offgrid/releases?per_page=1', {headers: {Accept: 'application/vnd.github+json'}})
      .then(r => r.ok ? r.json() : [])
      .then(rs => {
        const r = rs[0], el = out.querySelector('[data-ver]');
        if (!r || !el) return;
        el.innerHTML = `${r.prerelease ? X.pill : X.latest}: <strong>${String(r.tag_name).replace(/[<&"]/g, '')}</strong>`;
        if (/^https:\/\/github\.com\/kkdao\/btc-offgrid\//.test(r.html_url)) el.parentNode.href = r.html_url;
      }).catch(() => {});
  }

  window.Offgrid = {
    render(out, lang) {
      const TX = window.OffgridText, X = TX[lang] || TX.en;
      out.className = 'og';
      document.documentElement.lang = TX[lang] ? lang : 'en';
      out.innerHTML = page(X);
      const hero = out.querySelector('.scene.hero');
      if (window.Scenes) Scenes.mount(hero, 'off-grid-hero');
      steps(out, hero);
      counters(out);
      reveal(out);
      version(out, X);
    },
  };
})();
