/* A topic gets one viewer. Load its first frame on entry and the clip only on request. */
(() => {
  const frames = {
    flashdrive: ['diagram', 'diagram', 'diagram', 'photo', 'diagram', 'diagram'],
    boot: ['photo', 'photo', 'photo', 'diagram', 'screen', 'screen'],
    kern: ['photo', 'photo', 'screen', 'screen', 'screen', 'screen'],
    port: ['photo', 'diagram', 'diagram', 'screen', 'diagram', 'diagram'],
    battery: ['diagram', 'photo', 'photo', 'diagram', 'photo', 'diagram'],
    usb: ['photo', 'photo', 'diagram', 'diagram', 'screen', 'screen', 'screen', 'screen'],
    nvme: ['photo', 'photo', 'diagram', 'diagram', 'diagram', 'photo'],
    cables: ['photo', 'photo', 'photo', 'photo', 'photo', 'diagram']
  };
  let active, copy;

  window.BuildGuides = (target, page, lang, languages, labels) => {
    if (active && active.topic !== target) {
      active.close();
      active = null;
    }
    const ids = page === 'nodes' && target.querySelector('#odroid-assembly') ? ['nvme', 'cables']
      : page === 'nodes' && target.querySelector('#minibolt') ? ['flashdrive', 'boot']
      : page === 'signers' && target.querySelector('#kern') ? ['kern']
      : page === 'signers' && target.querySelector('#seedsigner') ? ['port']
      : page === 'signers' && target.querySelector('#battery') ? ['battery']
      : page === 'signers' && target.querySelector('#kiss') ? ['usb'] : null;
    if (!ids) return false;
    // A hash link to a written step in this topic leaves the viewer in place.
    if (active) return true;
    copy ||= import('./copy.js?v=2');
    copy.then(() => {
      if (active || !target.isConnected || target.hidden) return;
      active = viewer(target, ids, window.BuildGuideCopy[lang], lang, languages, labels);
    }).catch(error => console.warn('Cannot display build guide', error));
    return true;
  };

  function viewer(topic, ids, text, lang, languages, labels) {
    const panel = document.createElement('div');
    panel.className = 'build-guide';
    panel.setAttribute('role', 'group');
    panel.setAttribute('aria-label', text.steps);
    panel.innerHTML = `
      <div class="build-topics"></div>
      <div class="build-tools">
        <span class="build-type"></span>
        <button class="build-toggle" type="button"></button>
      </div>
      <div class="build-stills">
        <figure>
          <img width="854" height="480" alt="">
          <figcaption aria-live="polite" aria-atomic="true"></figcaption>
        </figure>
        <div class="build-strip">
          <button type="button" class="build-back">←</button>
          <div class="build-numbers" role="group"></div>
          <button type="button" class="build-next">→</button>
        </div>
      </div>
      <div class="build-links"><a download></a><a download></a></div>`;
    const find = s => panel.querySelector(s);
    const topics = find('.build-topics'), type = find('.build-type');
    const toggle = find('.build-toggle'), stills = find('.build-stills');
    const img = find('img'), caption = find('figcaption'), numbers = find('.build-numbers');
    const prev = find('.build-back'), next = find('.build-next');
    const [mp4, vtt] = panel.querySelectorAll('a');
    prev.setAttribute('aria-label', labels.prev);
    next.setAttribute('aria-label', labels.next);
    numbers.setAttribute('aria-label', text.steps);
    let id, step, video, languagesMenu, transcript;
    const setDownload = (key, code) => {
      vtt.dataset.code = code;
      vtt.href = `media/captions/${key}.${code}.vtt`;
      vtt.textContent = `↓ ${text.captions} · ${code.toUpperCase()} (VTT)`;
    };

    function show(index) {
      const list = frames[id];
      if (index < 0 || index >= list.length) return;
      step = index;
      const count = `${step + 1} / ${list.length}`;
      type.textContent = text[list[step]];
      img.src = `media/stills/${id}-${step + 1}.webp`;
      img.alt = text[list[step]] + ' · ' + text[id].title + ' · ' + count;
      caption.textContent = `${count} · ${text[id].cues[step]}`;
      for (const [i, button] of [...numbers.children].entries()) {
        if (i === step) button.setAttribute('aria-current', 'step');
        else button.removeAttribute('aria-current');
        button.tabIndex = i === step ? 0 : -1;
      }
      prev.setAttribute('aria-disabled', step === 0);
      next.setAttribute('aria-disabled', step === list.length - 1);
    }
    prev.onclick = () => show(step - 1);
    next.onclick = () => show(step + 1);
    numbers.onkeydown = event => {
      const last = frames[id].length - 1;
      const dest = {ArrowLeft: step - 1, ArrowRight: step + 1, Home: 0, End: last}[event.key];
      if (dest === undefined) return;
      event.preventDefault();
      show(dest);
      numbers.children[step].focus();
    };

    function stop() {
      if (!video) return;
      languagesMenu.remove();
      transcript.remove();
      video.pause();
      video.removeAttribute('src');
      video.replaceChildren();
      video.load(); // Abandon the previous download, even when the topic was hidden.
      video.remove();
      video = null;
    }
    function openSteps(index) {
      stop();
      setDownload(id, lang);
      stills.hidden = false;
      toggle.textContent = `▶ ${text.watch} · ${id === 'usb' ? '1:00' : '0:45'}`;
      show(index);
    }
    toggle.onclick = () => {
      if (video) {
        const current = Math.min(frames[id].length - 1, Math.floor(video.currentTime / 7.5));
        openSteps(current);
        return;
      }
      stills.hidden = true;
      toggle.textContent = `← ${text.steps}`;
      type.textContent = id === 'usb' ? 'MP4 · 1:00' : 'MP4 · 0:45';
      video = document.createElement('video');
      video.controls = true;
      video.playsInline = true;
      video.preload = 'none';
      video.setAttribute('aria-label', text[id].title);
      for (const [code, , name] of languages) {
        const t = document.createElement('track');
        t.kind = 'captions';
        t.srclang = code;
        t.label = name;
        t.default = code === lang;
        t.src = `media/captions/${id}.${code}.vtt`;
        video.append(t);
      }
      stills.after(video);
      video.src = mp4.href;
      const player = video;
      const key = id;
      const selectLang = document.createElement('select');
      languagesMenu = document.createElement('label');
      languagesMenu.className = 'build-languages';
      languagesMenu.append(text.captions, selectLang);
      transcript = document.createElement('p');
      transcript.className = 'build-transcript';
      player.after(transcript, languagesMenu);
      const captions = transcript;
      languages.forEach(([code, , name]) => selectLang.add(new Option(name, code)));
      selectLang.add(new Option('—', ''));
      selectLang.value = lang;
      // Select after the browser has finished choosing its own preferred track.
      // Otherwise a browser can show that track and our default at once.
      const sync = () => {
        const selected = [...player.textTracks].find(track => track.mode === 'showing');
        const code = selected?.language?.slice(0, 2) || '';
        const cues = window.BuildGuideCopy[code]?.[key]?.cues;
        const index = Math.min(frames[key].length - 1, Math.floor(player.currentTime / 7.5));
        const line = cues?.[index] || '';
        if (captions.textContent !== line) captions.textContent = line;
        if (selectLang.value !== code) selectLang.value = code;
        if (player === video && vtt.dataset.code !== (code || lang)) setDownload(key, code || lang);
      };
      const activate = code => {
        const tracks = [...player.textTracks];
        const selected = tracks.find(track => track.language === code);
        for (const track of tracks) track.mode = track === selected ? 'showing' : 'disabled';
        sync();
      };
      player.addEventListener('loadedmetadata', () => {
        activate(lang);
        player.textTracks.addEventListener('change', sync);
        player.addEventListener('timeupdate', sync);
        player.addEventListener('seeked', sync);
      }, {once: true});
      selectLang.onchange = () => activate(selectLang.value);
      // Native controls remain available if playback requires another gesture.
      video.play().catch(() => {});
    };

    function select(key) {
      if (key === id) return;
      id = key;
      if (ids.length > 1) ids.forEach((k, i) => topics.children[i].setAttribute('aria-pressed', k === id));
      mp4.href = `media/clips/${id}.mp4`;
      mp4.textContent = `↓ ${text.download} MP4`;
      numbers.replaceChildren();
      text[id].cues.forEach((cue, i) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = i + 1;
        button.setAttribute('aria-label', `${i + 1} · ${cue}`);
        button.onclick = () => show(i);
        numbers.append(button);
      });
      openSteps(0);
    }
    if (ids.length === 1) {
      topics.textContent = text[ids[0]].title;
    } else {
      ids.forEach(key => {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = text[key].title;
        button.onclick = () => select(key);
        topics.append(button);
      });
      const credit = document.createElement('small');
      credit.className = 'build-credit';
      if (ids[0] === 'flashdrive') {
        const file = 'https://commons.wikimedia.org/wiki/File:';
        const cc = 'https://creativecommons.org/licenses/';
        const add = (name, href) => {
          const link = document.createElement('a');
          link.href = href;
          link.textContent = name;
          credit.append(link);
        };
        credit.append(text.photo + ' · ');
        add('Kent Madsen', file + 'IntelNUC-002.jpg');
        credit.append(' (');
        add('CC BY-SA 4.0', cc + 'by-sa/4.0/');
        credit.append('), ');
        add('scsibug', file + 'Intel_NUC_setup_-_18544295225.jpg');
        credit.append(' (');
        add('CC BY 2.0', cc + 'by/2.0/');
        credit.append('), ');
        add('ゴスロリ', file + 'Usb_flash_8gb.jpg');
        credit.append(' (CC0) · ' + text.screen + ' · ');
        add('MiniBolt', 'https://github.com/minibolt-guide/minibolt');
        credit.append(' (MIT) · ' + text.boot.title + ' · ');
        add('CC BY-SA 4.0', cc + 'by-sa/4.0/');
      } else {
        const source = 'https://commons.wikimedia.org/wiki/File:Odroid_M1_with_Samsung_970_EVO_Plus_NVME_drive.jpg';
        text.credit.split(/(Wikimedia Commons|维基共享资源|CC BY-SA 4\.0)/).forEach((part, i) => {
          if (i % 2 === 0) return credit.append(part);
          const link = document.createElement('a');
          link.href = part === 'CC BY-SA 4.0' ? 'https://creativecommons.org/licenses/by-sa/4.0/' : source;
          link.textContent = part;
          credit.append(link);
        });
      }
      panel.append(credit);
    }
    select(ids[0]);
    topic.querySelector(':scope > h1, :scope > h2').after(panel);
    return {topic, close() { stop(); panel.remove(); }};
  }
})();
