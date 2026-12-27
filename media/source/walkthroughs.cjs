/*
 * Render the illustrated guides locally. Run with Node, @napi-rs/canvas, sharp and FFmpeg.
 * node media/source/walkthroughs.cjs <output> [firmware-id ...]
 * Add --captions after rendering to package all 8 languages without encoding again.
 */
const { createCanvas, loadImage } = require('@napi-rs/canvas');
const sharp = require('sharp'),
  fs = require('node:fs'),
  path = require('node:path');
const { once } = require('node:events'),
  { spawn, execFileSync } = require('node:child_process');
const ff = process.env.FFMPEG || 'ffmpeg';
const out = path.resolve(process.argv[2]),
  mux = process.argv.includes('--captions');
const keys = process.argv.slice(3).filter((s) => !s.startsWith('--'));
const plans = require('./storyboards.json'),
  guides = require('../../signers/walkthroughs.json');
const catalogue = require('../../signers/boards.json').signers;
const photos = require('../hardware/index.json');
const langs = { en: 'eng', es: 'spa', it: 'ita', ko: 'kor', ms: 'msa', tr: 'tur', ja: 'jpn', zh: 'zho' };
const canvas = createCanvas(854, 480),
  c = canvas.getContext('2d'),
  fps = 15;
const ink = '#ebfff5',
  green = '#74fbaa',
  amber = '#ffcc75',
  bg = '#081713',
  edge = '#346553';
const clamp = (t) => Math.max(0, Math.min(1, t)),
  ease = (t) => (1 - Math.cos(clamp(t) * Math.PI)) / 2;
const file = (dir, name) => path.join(out, dir, name);
const assets = new Map();
function asset(name) {
  const alt = {
    uart: '../stills/usb-2.webp',
    wave: '../../signers/images/battery.jpg',
    v1: '../stills/port-3.webp',
    picked: 'picked.png',
    ready: 'ready.png',
    warning: 'warning.png',
    workflow: 'workflow.png',
    kernStart: 'kernStart.png',
    kernPicked: 'kernPicked.png',
    kernConnect: 'kernConnect.png',
  };
  if (alt[name]) return path.resolve(__dirname, alt[name]);
  if (name === 'sd') return null;
  const found = Object.values(photos)
    .flat()
    .find((item) => path.basename(item.file, '.webp') === name);
  if (!found) throw Error('Missing reference ' + name);
  return path.resolve(__dirname, '../hardware', found.file);
}
function rect(x, y, w, h, r, fill, border, lw = 2) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  if (fill) {
    c.fillStyle = fill;
    c.fill();
  }
  if (border) {
    c.strokeStyle = border;
    c.lineWidth = lw;
    c.stroke();
  }
}
function line(coords, color = green, w = 4) {
  c.beginPath();
  coords.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.strokeStyle = color;
  c.lineWidth = w;
  c.stroke();
}
function circle(x, y, r, color, stroke, w = 3) {
  c.beginPath();
  c.arc(x, y, r, 0, 2 * Math.PI);
  if (color) {
    c.fillStyle = color;
    c.fill();
  }
  if (stroke) {
    c.strokeStyle = stroke;
    c.lineWidth = w;
    c.stroke();
  }
}
function text(v, x, y, size, col = ink, width = 350, align = 'center') {
  c.font = 'bold ' + size + 'px Menlo, monospace';
  c.textAlign = align;
  c.textBaseline = 'middle';
  c.fillStyle = col;
  c.fillText(v, x, y, width);
}
function tick(x, y, t) {
  if (t < 0.02) return;
  circle(x, y, 22, green);
  line(
    [
      [x - 10, y],
      [x - 3, y + 7],
      [x + 11, y - 8],
    ],
    bg,
    5,
  );
}
function sdCard(x, y) {
  c.save();
  c.translate(x, y);
  rect(-93, -118, 186, 236, 17, '#21332d', '#72998e', 3);
  for (let i = 0; i < 8; i++) rect(-79 + i * 20, -107, 15, i % 3 ? 57 : 67, 3, amber);
  rect(-84, -19, 168, 128, 12, '#101d1c');
  text('microSD', 0, 19, 28);
  text('Pi Zero', 0, 76, 22, green);
  c.restore();
}
function action(kind, words, t) {
  const a = ease((t - 0.08) / 0.53),
    b = ease((t - 0.52) / 0.23);
  const done = b > 0.7,
    note = kind === 'warning',
    color = note ? amber : green;
  const back = '#172f29';
  c.save();
  c.translate(667, 198);
  if (kind === 'hinge') {
    // Side view. The ribbon slides in from the opposite side to the hinged flap.
    const slide = 68 * ease((t - 0.14) / 0.39);
    rect(-137, 46, 274, 20, 4, '#13523c', green);
    rect(9, 5, 116, 40, 5, '#b2c2bb');
    rect(-151 + slide, -6, 152, 10, 2, '#d27d32');
    rect(-40 + slide, 2, 41, 5, 1, amber);
    rect(-154 + slide, -26, 51, 22, 4, '#20302e', ink);
    rect(-145 + slide, -43, 33, 17, 5, '#192721', ink);
    c.save();
    c.translate(103, 2);
    c.rotate(-Math.PI * 0.5 * (1 + ease((t - 0.55) / 0.28)));
    rect(0, -7, 86, 14, 3, '#172627', ink);
    c.restore();
    circle(103, 2, 9, '#0a1712', green);
    if (t > 0.83) tick(89, -48, 1);
  } else if (kind === 'case') {
    rect(-135, 27, 270, 65, 9, '#172c32', ink);
    rect(-122, 24, 244, 47, 0, bg);
    for (const x of [-108, 108]) rect(x - 6, 48, 12, 26, 2, '#909da6');
    const y = -75 + 100 * a;
    rect(-119, y, 238, 22, 5, '#184c3a', green);
    rect(-116, y - 15, 232, 15, 4, '#193d54', '#8acffa');
    rect(-24, y + 22, 48, 21, 3, '#243134', ink);
    if (done) tick(0, -44, 1);
  } else if (kind === 'ribbon') {
    const open = words[1] === 'OPEN',
      shift = (open ? a : words[1] === 'LOCK' ? 1 - a : 1) * 19;
    rect(-135, 0, 270, 78, 8, '#155742', '#428f72');
    rect(-101, -14, 202, 55, 4, '#b6ceca');
    const top = -95 - (open ? 40 : words[1] === 'FPC' ? 68 * (1 - a) : 0);
    if (!open) {
      rect(-72, top, 144, 101, 2, '#b96928');
      for (let i = 0; i < 16; i++) rect(-67 + i * 8.6, top, 5, 95, 1, amber);
    }
    rect(-92, -14 - shift, 184, 22, 3, '#374245', '#94a29d');
    for (let x of [-95, 95]) {
      rect(x - 8, -17 - shift, 16, 29, 3, amber);
      if (words[1] !== 'FPC') {
        const y = -44 - shift,
          dir = open ? -1 : 1;
        line(
          [
            [x, y - dir * 12],
            [x, y + dir * 9],
          ],
          green,
        );
        line(
          [
            [x - 7, y + dir * 2],
            [x, y + dir * 10],
            [x + 7, y + dir * 2],
          ],
          green,
        );
      }
    }
  } else if (kind === 'stack') {
    rect(-134, 37, 268, 21, 4, '#207658', green);
    for (let j = 0; j < 20; j++) rect(-117 + 12 * j, -6, 5, 43, 1, amber);
    const top = -94 + a * 70;
    rect(-126, top, 252, 18, 5, '#174b75', '#6ebcf3');
    rect(-121, top + 18, 242, 30, 3, '#192322', '#94a29d');
    if (done) tick(108, -64, 1);
  } else if (kind === 'usb') {
    rect(-77, 25, 154, 64, 11, back, edge);
    rect(-52, 38, 104, 32, 12, '#09120f', ink);
    const y = -114 + a * 94;
    rect(-9, y - 83, 18, 87, 4, '#849b9e');
    rect(-55, y, 110, 48, 9, '#60787b', ink);
    rect(-42, y + 48, 84, 20, 6, '#cbd5d8');
    if (done) tick(99, 12, 1);
  } else if (kind === 'card') {
    rect(-119, 4, 238, 93, 18, back, edge);
    rect(-103, 22, 206, 14, 5, '#000');
    const y = -95 + 78 * a;
    rect(-87, y, 174, 108, 8, '#7bd7ae');
    rect(-32, y + 50, 64, 46, 4, '#cca049');
    rect(-100, 34, 200, 62, 0, back);
    line(
      [
        [-96, 34],
        [96, 34],
      ],
      ink,
      2,
    );
    if (done) tick(108, 7, 1);
  } else if (kind === 'wire') {
    words.forEach((pair, i) => {
      let [l, r] = pair.split(' · '),
        y = 52 * (i - (words.length - 1) / 2);
      const col = [amber, green, '#74c6fb', '#c3a8ff'][i];
      text(l, -105, y, 21, col, 77);
      text(r || l, 105, y, 21, col, 77);
      circle(-52, y, 6, col);
      circle(52, y, 6, col);
      line(
        [
          [-52, y],
          [-52 + 104 * ease(t * 3 - i * 0.35), y],
        ],
        col,
        4,
      );
    });
  } else if (kind === 'term') {
    rect(-155, -84, 310, 160, 14, '#030e0c', edge);
    [amber, green, ink].forEach((x, i) => circle(-132 + i * 18, -62, 4, x));
    line(
      [
        [-130, -16],
        [-115, -6],
        [-130, 4],
      ],
      green,
    );
    text(words[0].slice(0, Math.ceil(a * words[0].length)), -97, -6, 21, ink, 232, 'left');
    if (words[1]) text(words[1].slice(0, Math.ceil(b * words[1].length)), 0, 40, 20, green, 268);
  } else if (kind === 'menu' || kind === 'scroll') {
    const choices = kind === 'scroll' ? ['• • •', '— — —', '• • •', '— — —'] : words;
    const pick =
      words.includes('Scan') || words.includes('Latest CI Build')
        ? 0
        : words.includes('Waveshare 3.5in')
          ? 1
          : choices.length - 1;
    choices.forEach((v, i) => {
      const y = 51 * (i - (choices.length - 1) / 2) + (kind === 'scroll' ? 45 - 90 * a : 0);
      let selected = i === Math.round(a * pick);
      rect(-139, y - 20, 278, 40, 9, selected ? '#185238' : back, selected ? green : edge);
      text(v, 0, y, 20, selected ? green : ink, 252);
    });
    if (kind !== 'scroll')
      circle(128, 98 + (51 * (pick - (choices.length - 1) / 2) - 98) * a, 12, '#ffffffaa', '#fff');
  } else if (kind === 'draw') {
    const letters = [
      [
        [0, 0],
        [0, 70],
      ],
      [
        [42, 0],
        [0, 34],
        [42, 70],
      ],
      [
        [72, 0],
        [72, 70],
      ],
      [
        [143, 5],
        [110, 0],
        [98, 10],
        [100, 26],
        [142, 42],
        [142, 60],
        [134, 70],
        [100, 67],
      ],
      [
        [210, 5],
        [178, 0],
        [164, 10],
        [166, 26],
        [208, 42],
        [208, 60],
        [200, 70],
        [166, 67],
      ],
    ];
    letters.forEach((points, i) => {
      let progress = clamp(t * 6 - i) * (points.length - 1);
      for (let k = 0; k < progress; k++) {
        const [x, y] = points[k],
          [xx, yy] = points[k + 1];
        const f = clamp(progress - k);
        line(
          [
            [x - 105, y - 35],
            [x + (xx - x) * f - 105, y + (yy - y) * f - 35],
          ],
          green,
          7,
        );
      }
    });
  } else if (kind === 'camera') {
    rect(-107, -76, 214, 152, 16, back, edge);
    for (let d of [1, -1])
      for (let e of [1, -1])
        line(
          [
            [d * 82, e * 31],
            [d * 82, e * 54],
            [d * 60, e * 54],
          ],
          green,
        );
    circle(0, 0, 42 - 8 * a, bg, ink);
    circle(0, 0, 16, back, green);
    circle(-6, -6, 4, ink);
  } else if (kind === 'lock') {
    c.beginPath();
    c.arc(0, -21, 37, Math.PI, 2 * Math.PI);
    c.strokeStyle = amber;
    c.lineWidth = 9;
    c.stroke();
    rect(-61, -19, 122, 86, 11, back, amber);
    circle(0, 14, 8, amber);
    line(
      [
        [0, 14],
        [0, 38],
      ],
      amber,
      6,
    );
  } else if (kind === 'power') {
    const off = words.includes('OFF'),
      cc = done && !off ? green : '#81a598';
    c.beginPath();
    c.arc(0, 0, 60, -1, 4.15);
    c.lineWidth = 11;
    c.strokeStyle = cc;
    c.stroke();
    line(
      [
        [0, -77],
        [0, -4],
      ],
      cc,
      11,
    );
  } else if (note) {
    line(
      [
        [-75, 58],
        [0, -70],
        [75, 58],
        [-75, 58],
      ],
      amber,
      7,
    );
    text('!', 0, 12, 58, amber);
  } else {
    const write = kind === 'write';
    rect(-73, -94, 146, 160, 12, back, edge);
    for (let i = 0; i < 4; i++)
      line(
        [
          [-49, -62 + i * 25],
          [-49 + 96 * ease(t * 4 - i * 0.54), -62 + i * 25],
        ],
        i === 3 ? green : ink,
        5,
      );
    if (write || kind === 'file') {
      rect(-132, 83, 264, 9, 4, edge);
      rect(-132, 83, 1 + 263 * ease(t * 1.35), 9, 4, green);
    }
    if (done) tick(64, 48, 1);
  }
  c.restore();
  const txt =
    kind === 'wire'
      ? words.some((w) => w.startsWith('TX'))
        ? 'SCANNER'
        : 'GPIO'
      : kind === 'menu'
        ? words.includes('Scan') || words.includes('Latest CI Build')
          ? words[0]
          : words.includes('Waveshare 3.5in')
            ? words[1]
            : words.at(-1)
        : words.join('  /  ');
  text(txt, 667, 361, 23, color, 330);
}

function frame(scene, t, step, signer, chapter, still = false) {
  const [ref, kind, ...rest] = scene.split(' '),
    words = rest.join(' ').split('|');
  c.lineCap = 'round';
  c.lineJoin = 'round';
  rect(0, 0, 854, 480, 0, bg);
  rect(0, 55, 854, 351, 0, '#10241f');
  for (let i = 10; i < 854; i += 22) for (let j = 65; j < 406; j += 22) circle(i, j, 0.9, '#244137');
  const name =
    signer.name +
    (signer.portOf ? ' · P4' : ref === 'jade-2' ? ' · 2″' : ref === 'jade-35' ? ' · 3.5″' : '');
  text(name, 19, 28, 23, green, 233, 'left');
  text(chapter.title, 265, 28, 19, ink, 439, 'left');
  text(String(step + 1).padStart(2, '0') + ' / 12', 831, 28, 19, amber, 120, 'right');
  const im = assets.get(ref);
  if (im) {
    let w = im.width,
      h = im.height,
      x = 0,
      y = 0;
    // Show the J1 latch and ribbon on PicoSigner's own RP2350 board.
    if (ref === 'rp2350-board' && kind === 'hinge') {
      x = 116;
      y = 314;
      w = 285;
      h = 221;
    }
    if (ref === 'wave') {
      x = 84;
      y = 532;
      w = 795;
      h = 618;
    }
    if (ref === 'uart' || ref === 'v1') {
      y = 53;
      h -= 55;
    }
    const fit = Math.min(466 / w, 299 / h);
    c.drawImage(im, x, y, w, h, 252 - (w * fit) / 2, 222 - (h * fit) / 2, w * fit, h * fit);
  } else sdCard(252, 216);
  const sim = /kern-login|kiss-fruit|picosigner-welcome|krux-logo/.test(ref);
  const claim =
    ref === 'kiss-fruit-island'
      ? 'SIMULATOR   /   800 × 480'
      : sim
        ? 'SIMULATOR'
        : ref === 'sd'
          ? 'DIAGRAM'
          : /wiring|scanner|case|sec1210/.test(ref)
            ? 'DIAGRAM'
            : 'REFERENCE';
  text(claim, 252, 389, 14, '#b1d8ca');
  line(
    [
      [499, 76],
      [499, 382],
    ],
    edge,
    2,
  );
  action(kind, words, t);
  line(
    [
      [0, 406],
      [854, 406],
    ],
    edge,
    3,
  );
  line(
    [
      [0, 406],
      [854 * (((step % 4) + t) / 4), 406],
    ],
    green,
    3,
  );
  if (still)
    text(
      signer.portOf || signer.state === 'test' || signer.state === 'early'
        ? 'DIYbitcoin   /   TEST ONLY'
        : 'DIYbitcoin   /   ' + name,
      427,
      443,
      18,
      signer.portOf ? amber : green,
      780,
    );
}
function timings(chapter) {
  const seconds = chapter.steps.map((s) =>
    s.length > 88 ? 11 : s.length > 68 ? 10 : s.length > 54 ? 9 : 8,
  );
  return seconds.reduce((a, n) => [...a, a.at(-1) + n], [0]);
}
const stamp = (n) => new Date(n * 1000).toISOString().slice(11, 23);
function packageCaptions(key, i, name, times) {
  const dest = file('clips', name + '.mp4'),
    temp = dest + '.mux.mp4';
  const opts = ['-hide_banner', '-loglevel', 'error', '-y', '-i', dest],
    mapping = ['-map', '0:v:0'];
  Object.entries(langs).forEach(([code, iso], idx) => {
    const copy = require('../../signers/walkthroughs' + (code === 'en' ? '' : '.' + code) + '.json')[key]
      .chapters[i];
    if (copy.steps.length !== 4) throw Error(key + code);
    const cues = copy.steps
      .map(
        (s, n) =>
          stamp(times[n]) +
          ' --> ' +
          stamp(times[n + 1]) +
          '\n' +
          s.replaceAll('&', '&amp;').replaceAll('<', '&lt;') +
          '\n\n',
      )
      .join('');
    const f = file('captions', name + '.' + code + '.vtt');
    fs.writeFileSync(f, 'WEBVTT\n\n' + cues.trimEnd() + '\n');
    opts.push('-i', f);
    mapping.push(
      '-map',
      idx + 1 + ':s',
      '-metadata:s:s:' + idx,
      'language=' + iso,
      '-disposition:s:' + idx,
      idx ? '0' : 'default',
    );
  });
  execFileSync(ff, [
    ...opts,
    ...mapping,
    '-c:v',
    'copy',
    '-c:s',
    'mov_text',
    '-movflags',
    '+faststart',
    temp,
  ]);
  fs.renameSync(temp, dest);
}
async function build(key) {
  const story = plans[key],
    signer = catalogue.find((x) => x.id === (key === 'jade-35' ? 'jade' : key));
  if (!signer || story.length !== 12) throw Error(key);
  if (!mux)
    for (const step of story) {
      const ref = step.split(' ')[0],
        src = asset(ref);
      if (src && !assets.has(ref)) assets.set(ref, await loadImage(src));
    }
  for (const [i, chapter] of guides[key].chapters.entries()) {
    const name = key + '-' + (i + 1),
      times = timings(chapter);
    if (mux) {
      packageCaptions(key, i, name, times);
      continue;
    }
    const dest = file('clips', name + '.mp4');
    const proc = spawn(
      ff,
      [
        '-loglevel',
        'error',
        '-y',
        '-f',
        'rawvideo',
        '-pix_fmt',
        'rgba',
        '-s',
        '854x480',
        '-framerate',
        String(fps),
        '-i',
        'pipe:0',
        '-an',
        '-c:v',
        'libx264',
        '-crf',
        '20',
        '-threads',
        '3',
        '-preset',
        'veryfast',
        '-g',
        '45',
        '-maxrate',
        '280k',
        '-bufsize',
        '550k',
        '-pix_fmt',
        'yuv420p',
        '-movflags',
        '+faststart',
        '-metadata',
        'title=' + signer.name + ' · ' + chapter.title,
        '-metadata',
        'comment=Illustrated guide. Sources and licenses: media/hardware/SOURCES.md and media/CREDITS.txt. No physical test implied.',
        dest,
      ],
      { stdio: ['pipe', 'ignore', 'inherit'] },
    );
    const finished = once(proc, 'close');
    for (let j = 0; j < 4; j++) {
      const n = i * 4 + j,
        scene = story[n];
      frame(scene, 0.92, n, signer, chapter, true);
      const still = await sharp(canvas.toBuffer('image/png')).webp({ quality: 81 }).toBuffer();
      fs.writeFileSync(file('stills', key + '-' + (n + 1) + '.webp'), still);
      const count = fps * (times[j + 1] - times[j]);
      for (let k = 0; k < count; k++) {
        frame(scene, k / count, n, signer, chapter);
        if (!proc.stdin.write(Buffer.from(canvas.data()))) await once(proc.stdin, 'drain');
      }
    }
    proc.stdin.end();
    const [exit] = await finished;
    if (exit !== 0) throw Error(name);
    console.log(name, times.at(-1), fs.statSync(dest).size);
  }
}
(async () => {
  for (const folder of ['clips', 'captions', 'stills'])
    fs.mkdirSync(file(folder, ''), { recursive: true });
  for (const key of keys.length ? keys : Object.keys(plans)) await build(key);
  const manifest = { revision: 'build-guides-1', clips: {} };
  for (const [id, g] of Object.entries(guides))
    g.chapters.forEach((ch, i) => {
      const name = id + '-' + (i + 1),
        dest = file('clips', name + '.mp4');
      if (fs.existsSync(dest))
        manifest.clips[name] = {
          times: timings(ch),
          bytes: fs.statSync(dest).size,
          images: plans[id].slice(i * 4, i * 4 + 4).map((scene) => {
            const src = asset(scene.split(' ')[0]);
            return src
              ? path.relative(path.resolve(__dirname, '../..'), src).split(path.sep).join('/')
              : null;
          }),
        };
    });
  fs.writeFileSync(path.join(out, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
