/*
  DIYbitcoin guide media. Exports to a NEW directory, separate from the site.
  Run with Node, @napi-rs/canvas 0.1.100 and FFmpeg with libx264 and mov_text.
  The reference render uses Menlo and Avenir Next on macOS.
  node media/source/render.cjs /path/to/new-output [battery usb nvme cables flashdrive boot kern port]
  Change the optional FFMPEG environment variable to select another encoder binary.
  Each instruction in media/copy.js corresponds to one 7.5-second shot.
  The compact table selects the still-frame time within each shot.
  The originals and their adaptations are described in media/CREDITS.txt.
*/
const { createCanvas, loadImage } = require('@napi-rs/canvas'),
  { spawn } = require('child_process'),
  fs = require('fs'),
  { once } = require('events');
const path = require('node:path');
const ff = process.env.FFMPEG || 'ffmpeg';
const raw = fs.readFileSync(path.resolve(__dirname, '../copy.js'), 'utf8');
const copy = JSON.parse(
  raw
    .slice(raw.indexOf('window.BuildGuideCopy = ') + 'window.BuildGuideCopy = '.length)
    .trim()
    .replace(/;$/, ''),
);
const out = process.argv[2] && path.resolve(process.argv[2]);
const fmt = (x) =>
  '00:' +
  String(Math.floor(x / 60)).padStart(2, '0') +
  ':' +
  String(Math.floor(x % 60)).padStart(2, '0') +
  '.' +
  (x % 1 ? '500' : '000');
function captions(k) {
  for (let [code, dict] of Object.entries(copy)) {
    const list = dict[k].cues;
    if (list.length !== compact[k].length) throw Error(k + ' ' + code + ' has the wrong cue count');
    const body = list
      .map((line, i) => fmt(i * 7.5) + ' --> ' + fmt((i + 1) * 7.5) + '\n' + line + '\n\n')
      .join('');
    fs.writeFileSync(path.join(out, 'captions', k + '.' + code + '.vtt'), 'WEBVTT\n\n' + body);
  }
}
const W = 854,
  H = 480,
  cv = createCanvas(W, H),
  c = cv.getContext('2d'),
  A = '#8cf8af',
  B = '#ffca70',
  P = '#f0f6f1',
  K = '#0b1716',
  D = '#112524',
  G = '#8ea9a3',
  Y = '#ff8769',
  M = '#51736e',
  blue = '#2789d1';
const imgs = {},
  title = {
    flashdrive: 'MiniBolt   /   Ubuntu Server',
    boot: 'MiniBolt   /   USB',
    kern: 'Waveshare 3.5″   /   Kern',
    port: 'Waveshare 3.5″   /   SeedSigner',
    battery: 'Waveshare 3.5″   /   3.7 V',
    usb: 'Waveshare 3.5″   /   KISS Signer',
    nvme: 'ODROID-M1   /   NVMe',
    cables: 'ODROID-M1   /   I/O',
  };
let time, step, id, still;
const clamp = (x) => Math.max(0, Math.min(1, x)),
  ease = (x) => ((x = clamp(x)), x * x * (3 - 2 * x)),
  tween = (start, end) => ease((time - start) / (end - start)),
  lerp = (a, b, t) => a + (b - a) * t,
  tau = Math.PI * 2;
function save(fn) {
  c.save();
  fn();
  c.restore();
}
function local(x, y, fn, r = 0, s = 1) {
  save(() => {
    c.translate(x, y);
    c.rotate(r);
    c.scale(s, s);
    fn();
  });
}
function rect(x, y, w, h, r, fill, stroke, lw = 1) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  paint(fill, stroke, lw);
}
function paint(f, s, w = 1) {
  if (f) {
    c.fillStyle = f;
    c.fill();
  }
  if (s) {
    c.lineWidth = w;
    c.strokeStyle = s;
    c.stroke();
  }
}
function line(points, col = P, w = 2, dash = []) {
  c.beginPath();
  c.moveTo(...points[0]);
  for (let p of points.slice(1)) c.lineTo(...p);
  c.setLineDash(dash);
  paint(null, col, w);
  c.setLineDash([]);
}
function poly(points, f, s, w = 1) {
  c.beginPath();
  c.moveTo(...points[0]);
  for (let p of points.slice(1)) c.lineTo(...p);
  c.closePath();
  paint(f, s, w);
}
function curve(start, control, end, col, w) {
  c.beginPath();
  c.moveTo(...start);
  c.bezierCurveTo(...control, ...end);
  paint(null, col, w);
}
function circ(x, y, r, f, s, w = 1) {
  c.beginPath();
  c.arc(x, y, r, 0, tau);
  paint(f, s, w);
}
function text(v, x, y, size = 22, col = P, align = 'left', bold = true, family = 'Menlo') {
  c.font = (bold ? 'bold ' : '') + size + 'px "' + family + '"';
  c.textAlign = align;
  c.textBaseline = 'middle';
  c.fillStyle = col;
  c.fillText(v, x, y);
}
function grad(x, y, X, Y, cols) {
  let g = c.createLinearGradient(x, y, X, Y);
  cols.forEach((s, i) => g.addColorStop(i / (cols.length - 1), s));
  return g;
}
const metal = (x, y, w, h) =>
  grad(x, y, x + w, y + h, ['#758e95', '#f6fbfb', '#dce5e9', '#8e9ea8', '#dcebf0']);
function arrow(x, y, X, Y, col = A, w = 4) {
  let a = Math.atan2(Y - y, X - x);
  line(
    [
      [x, y],
      [X, Y],
    ],
    col,
    w,
  );
  local(
    X,
    Y,
    () =>
      poly(
        [
          [2, 0],
          [-14, -8],
          [-11, 0],
          [-14, 8],
        ],
        col,
      ),
    a,
    w / 4,
  );
}
function check(x, y, r = 23) {
  circ(x, y, r, A, K, 2);
  line(
    [
      [x - r * 0.5, y],
      [x - r * 0.15, y + r * 0.33],
      [x + r * 0.5, y - r * 0.36],
    ],
    K,
    Math.max(3, r * 0.17),
  );
}
function warn(x, y, r = 30) {
  poly(
    [
      [x, y - r],
      [x + r, y + r * 0.74],
      [x - r, y + r * 0.74],
    ],
    B,
    K,
    3,
  );
  text('!', x, y + 3, r * 1.15, K, 'center');
}
function tag(v, x, y, color = A, size = 22) {
  let w = v.length * size * 0.62 + 30;
  rect(x - w / 2, y - 21, w, 42, 7, K, color, 1.8);
  text(v, x, y + 1, size, color, 'center');
}
function focus(x, y, rx, ry = rx, col = A) {
  let a = still ? 0 : Math.sin(time * 3) * 2;
  for (let [clr, w] of [
    ['#051312e6', 8],
    [col, 4],
  ]) {
    c.beginPath();
    c.ellipse(x, y, rx + a, ry + a, 0, 0, tau);
    paint(null, clr, w);
  }
}
function leader(points, col = A) {
  line(points, K, 8);
  line(points, col, 3);
  circ(...points[0], 4.5, col);
}
function screw(x, y, r = 13, theta = 0) {
  local(
    x,
    y,
    () => {
      circ(0, 0, r + 2, '#0f171a');
      circ(0, 0, r, metal(-r, -r, r * 2, r * 2), '#f4f7f9', 1);
      for (let a of [0, Math.PI / 2])
        local(
          0,
          0,
          () =>
            line(
              [
                [-0.58 * r, 0],
                [r * 0.58, 0],
              ],
              '#303c42',
              r * 0.32,
            ),
          a,
        );
    },
    theta,
  );
}
function progress() {
  rect(0, 0, W, 51, 0, '#0a1716');
  rect(0, 50, W, 1, 0, '#34544a');
  text('DIYbitcoin', 20, 26, 21, A, 'left', true, 'Avenir Next');
  text(title[id], 155, 26, 18, P);
  let n = id === 'usb' ? 8 : 6;
  for (let i = 0; i < n; i++) {
    let w = 142 / n - 4,
      x = 599 + i * (w + 4);
    rect(x, 23, w, 6, 3, i < step ? A : i === step ? B : '#344c48');
  }
  text(
    String(step + 1).padStart(2, '0') + ' / ' + String(n).padStart(2, '0'),
    835,
    26,
    18,
    P,
    'right',
  );
}
function grid() {
  rect(0, 0, W, 480, 0, grad(0, 0, 854, 410, ['#102523', '#17302c', '#102220']));
  for (let y = 12; y < 435; y += 24) for (let x = 10; x < W; x += 24) circ(x, y, 1, '#315048');
}
function photo(key, x, y, w, h, src, fill = '#fff') {
  const im = imgs[key];
  let [sx, sy, sw, sh] = src || [0, 0, im.width, im.height];
  let sc = Math.min(w / sw, h / sh);
  let dx = x + (w - sw * sc) / 2,
    dy = y + (h - sh * sc) / 2;
  save(() => {
    rect(x, y, w, h, 12, fill);
    c.clip();
    c.drawImage(im, sx, sy, sw, sh, dx, dy, sw * sc, sh * sc);
  });
  return (u, v) => [dx + (u - sx) * sc, dy + (v - sy) * sc];
}
function fitPhoto(key, x, y, w, h, sx, sy, sw) {
  let sh = (sw * h) / w;
  return photo(key, x, y, w, h, [sx, sy, sw, sh], K);
}
function card(x, y, w, h) {
  rect(x, y, w, h, 13, '#0b1a19', '#44615b', 1.5);
}
function cross(x, y, r = 14) {
  line(
    [
      [x - r, y - r],
      [x + r, y + r],
    ],
    Y,
    5,
  );
  line(
    [
      [x - r, y + r],
      [x + r, y - r],
    ],
    Y,
    5,
  );
}
function power(x, y, s = 1, col = A) {
  local(
    x,
    y,
    () => {
      c.beginPath();
      c.arc(0, 0, 21, -1, Math.PI + 1);
      paint(null, col, 5);
      line(
        [
          [0, -26],
          [0, 0],
        ],
        col,
        5,
      );
    },
    0,
    s,
  );
}
// Waveshare enclosure, attached speaker lead, keyed battery connector and reassembly.
function backplate(finished) {
  let p = tween(1, 4.8),
    a = finished ? 1 - p : p;
  let x = 72,
    y = 72,
    w = 454,
    h = 278;
  rect(x + 2, y + 12, w, h, 30, '#030707');
  rect(x, y, w, h, 30, grad(x, y, x + w, y + h, ['#465458', '#202d30', '#11191f']), '#7a9592', 2);
  rect(x + 15, y + 15, w - 30, h - 30, 21, null, '#758685', 1.6);
  rect(x + 141, y + 22, 172, 27, 4, '#0a1417', '#7a8d91', 2);
  circ(x + 227, y + 139, 31, '#0f171a', '#55686d', 4);
  circ(x + 227, y + 139, 21, '#263841', '#0d1215', 4);
  circ(x + 227, y + 139, 14, '#080e15');
  circ(x + 222, y + 134, 4, '#7292a2');
  for (let i = 0; i < 4; i++) {
    let xx = x + (i % 2 ? w - 42 : 42),
      yy = y + (i > 1 ? h - 39 : 39),
      dx = (i % 2 ? 1 : -1) * a * 65,
      dy = (i > 1 ? 1 : -1) * a * 35;
    circ(xx, yy, 16, '#0d1517', '#617176', 2);
    screw(xx, yy, 12, finished ? -2 * Math.PI * a : 0);
    if (a > 0.2)
      line(
        [
          [xx, yy],
          [xx + dx, yy + dy],
        ],
        B,
        2,
        [5, 6],
      );
    circ(xx + dx, yy + dy, 14.5, '#263639', '#819697', 2);
    circ(xx + dx - 3, yy + dy - 4, 6, '#374545');
    focus(xx + dx, yy + dy, 20, 20, finished ? A : B);
  }
  if (!finished) {
    power(672, 100, 1.02, B);
    cross(720, 101, 14);
    text('4 ×', 690, 215, 52, P, 'center');
    circ(690, 291, 30, '#243538', '#8aa19c', 3);
    circ(683, 283, 12, '#354845');
    focus(690, 291, 39, 39, B);
  } else {
    rect(600, 69, 168, 287, 21, '#11191d', '#829592', 2);
    rect(
      611,
      87,
      146,
      251,
      11,
      grad(611, 87, 766, 338, ['#051114', p > 0.7 ? '#1a483e' : '#0c1b1e']),
      '#455855',
    );
    text('PWR', 684, 122, 20, A, 'center');
    power(684, 204, 1.45, p > 0.69 ? A : G);
    if (p > 0.72) check(766, 321, 23);
  }
}
function battSocket() {
  const q = tween(1.4, 5.5),
    dy = -(1 - q) * 111;
  rect(156, 213, 542, 153, 20, grad(155, 214, 675, 372, ['#214e7c', '#123054']), '#5485ae', 2);
  for (let i = 0; i < 12; i++) {
    let x = 187 + i * 42;
    line(
      [
        [x, 350],
        [x, 322],
        [x + 14, 308],
        [x + 14, 283],
      ],
      '#2b5981',
      2,
    );
  }
  for (let x of [194, 659]) {
    circ(x, 250, 19, '#c38b47', '#fbcf84', 2);
    circ(x, 250, 11, '#1b2931');
  }
  for (let i = 0; i < 4; i++)
    for (let x of [238, 566]) {
      rect(x + i * 20, 294, 12, 22, 2, '#ced7dc');
      rect(x + i * 20, 298, 12, 13, 1, '#344d60');
    }
  rect(322, 230, 210, 86, 8, '#7f8885', '#dae2df', 2);
  rect(340, 234, 174, 66, 6, '#373d3e');
  for (let x of [393, 461]) rect(x, 248, 9, 51, 3, '#c7a459');
  for (let [x, s, color] of [
    [391, '−', '#cde0ef'],
    [462, '+', '#ffd1c2'],
  ])
    text(s, x, 341, 30, color, 'center');
  for (let [x, col] of [
    [393, '#111820'],
    [461, '#ee5341'],
  ]) {
    curve([x - 120, -20], [x - 56, 36 + dy * 0.4, x, 48 + dy * 0.22], [x, 198 + dy], '#071715', 25);
    curve([x - 120, -20], [x - 56, 36 + dy * 0.4, x, 48 + dy * 0.22], [x, 198 + dy], col, 18);
  }
  local(0, dy, () => {
    poly(
      [
        [347, 181],
        [505, 181],
        [505, 254],
        [494, 254],
        [494, 286],
        [358, 286],
        [358, 254],
        [347, 254],
      ],
      '#dce3df',
      '#869392',
      2,
    );
    rect(356, 184, 140, 66, 3, '#faf9ed');
    rect(412, 188, 28, 48, 4, '#c3cbc7');
    for (let x of [385, 453]) rect(x, 198, 17, 35, 2, '#a4b0ab');
    for (let x of [368, 400, 433, 465]) rect(x, 262, 20, 18, 2, '#aebbb4');
  });
  rect(321, 253, 23, 60, 3, '#f2f1df');
  rect(510, 253, 23, 60, 3, '#f2f1df');
  rect(328, 293, 201, 22, 3, '#f8f6e9');
  if (q < 0.93) {
    for (let x of [300, 554]) arrow(x, 102 + q * 70, x, 192 + q * 28, B, 5);
  } else check(569, 185, 25);
  tag('3.7 V', 700, 106, A, 23);
}
function battery() {
  if (step === 0 || step === 5) {
    backplate(step === 5);
    return;
  }
  if (step === 3) {
    battSocket();
    return;
  }
  if (step === 1) {
    const f = fitPhoto('battery', 21, 10, 473, 373, 80, 70, 838);
    let [x, y] = f(500, 409);
    let [X, Yy] = f(472, 642);
    focus(X, Yy, 27, 23, A);
    leader(
      [
        [x, y],
        [510, y],
        [560, 120],
      ],
      B,
    );
    const d = fitPhoto('battery', 540, 26, 283, 244, 296, 365, 337);
    const [u, v] = d(429, 535);
    focus(u, v, 58, 97, B);
    tag('SPK', 680, 320, B, 24);
    return;
  }
  if (step === 2) {
    let f = fitPhoto('battery', 20, 13, 457, 364, 80, 537, 799);
    focus(...f(719, 997), 32, 27, A);
    focus(...f(474, 642), 28, 22, B);
    let [x, y] = f(718, 998);
    leader([
      [x + 29, y],
      [494, y],
      [545, 274],
    ]);
    let [u, v] = f(475, 642);
    leader(
      [
        [u + 27, v],
        [420, v],
        [538, 77],
      ],
      B,
    );
    fitPhoto('battery', 521, 12, 313, 157, 336, 562, 281);
    fitPhoto('battery', 521, 187, 313, 188, 581, 890, 263);
    tag('SPK', 765, 40, B, 19);
    tag('3.7 V', 605, 217, A, 19);
    return;
  }
  let f = fitPhoto('battery', 20, 12, 534, 363, 86, 554, 810);
  let [x, y] = f(715, 1001);
  focus(x, y, 36, 29, A);
  leader([
    [x + 36, y],
    [568, y],
    [610, 288],
  ]);
  fitPhoto('battery', 586, 35, 247, 264, 603, 836, 221);
  check(708, 336, 25);
}
// USB-C data cable and the verified KISS Signer installer screens.
function usbPlug(x, y, s = 1, rot = 0) {
  local(
    x,
    y,
    () => {
      rect(-109, -18, 36, 36, 6, '#6e8383');
      for (let i = 0; i < 3; i++) rect(-108 + i * 8, -17, 5, 34, 2, '#b5c9c7');
      rect(
        -85,
        -32,
        93,
        64,
        10,
        grad(0, -32, 0, 32, ['#849693', '#eef5f5', '#c8d5d1', '#849a97']),
        '#0c2425',
        2,
      );
      rect(8, -22, 48, 44, 5, metal(0, -21, 0, 42), '#566768', 1.5);
      rect(51, -19, 6, 38, 3, '#344245');
      line(
        [
          [-66, 0],
          [-15, 0],
        ],
        '#4b6968',
        3,
      );
      arrow(-41, 0, -13, 0, '#4b6968', 2.5);
      line(
        [
          [-55, 0],
          [-45, -12],
          [-31, -12],
        ],
        '#4b6968',
        2,
      );
      circ(-30, -12, 3, '#4b6968');
    },
    rot,
    s,
  );
}
function cursor(x, y) {
  poly(
    [
      [x, y],
      [x + 5, y + 38],
      [x + 14, y + 28],
      [x + 22, y + 44],
      [x + 30, y + 40],
      [x + 21, y + 24],
      [x + 36, y + 22],
    ],
    P,
    '#0a1617',
    2.6,
  );
}
function screen() {
  let selected = time > 3.1,
    im =
      step === 4
        ? 'opener'
        : step === 5
          ? selected
            ? 'picked'
            : 'start'
          : step === 6
            ? 'warning'
            : 'ready';
  if (step === 4) {
    card(31, 57, 792, 271);
    circ(60, 85, 6, Y);
    circ(80, 85, 6, B);
    circ(100, 85, 6, A);
    rect(129, 67, 668, 36, 8, '#1d3936');
    text('diybitcoin.github.io/kiss-signer/', 149, 85, 19, A);
    photo(im, 42, 116, 770, 197, null, '#080d12');
    cursor(690 - 190 * tween(0.4, 3.1), 159 + 71 * tween(0.4, 3.1));
    return;
  }
  if (step === 5) {
    let f = photo(im, 18, 14, 818, 360, [36, 17, 1066, 463], '#0a0f15');
    let [x, y] = f(80, 212);
    rect(x - 25, y - 25, 774, 77, 7, null, A, 3);
    if (!selected) focus(x, y, 18, 18, B);
    else check(743, y + 92, 17);
    let q = tween(0.3, 3.1),
      end = tween(3.9, 6.4);
    cursor(632 + (x - 624) * q + 337 * end, 302 + (y - 293) * q + 56 * end);
    return;
  }
  let f = photo(im, 16, 26, 822, 331, [35, 7, 1074, 340], '#0a0f15');
  let [x, y] = f(80, 175);
  if (step === 6) {
    rect(x - 23, y - 25, 766, 76, 6, null, B, 3);
    cursor(642 - 590 * tween(0.6, 4) + x - 45, y + 87 - 77 * tween(0.6, 4));
  } else {
    let [u, v] = f(66, 250);
    rect(u - 9, v - 8, 320, 80, 40, null, A, 3);
    cursor(u + 483 - 124 * tween(0.8, 4.2), v + 40);
    warn(u + 548, v + 36, 32);
  }
}
function usb() {
  if (step >= 4) {
    screen();
    return;
  }
  if (step === 0) {
    let f = fitPhoto('battery', 20, 11, 530, 367, 70, 538, 822);
    focus(...f(181, 870), 34, 37, B);
    warn(691, 118, 63);
    tag('KISS Signer', 691, 228, A, 21);
    text('v1.x', 691, 296, 29, P, 'center');
    return;
  }
  if (step === 1) {
    const f = fitPhoto('battery', 22, 11, 408, 369, 80, 603, 501);
    let [x, y] = f(179, 872),
      [u, v] = f(180, 755);
    focus(x, y, 48, 45, A);
    focus(u, v, 44, 40, B);
    leader([
      [x + 45, y],
      [424, y],
      [521, 270],
    ]);
    leader(
      [
        [u + 42, v],
        [406, v],
        [518, 109],
      ],
      B,
    );
    tag('USB OTG', 626, 105, B, 25);
    cross(777, 106, 15);
    tag('UART', 625, 270, A, 25);
    check(777, 271, 23);
    return;
  }
  if (step === 2) {
    let p = tween(0.3, 4.2);
    curve([286, 134], [175, -6, 107, 64], [107, 191], '#061415', 30);
    curve([286, 134], [175, -6, 107, 64], [107, 191], '#9eb2b1', 22);
    curve([107, 191], [100, 398, 756, 398], [747, 191], '#061415', 30);
    curve([107, 191], [100, 398, 756, 398], [747, 191], '#9eb2b1', 22);
    curve([747, 191], [747, 64, 679, -6], [568, 134], '#061415', 30);
    curve([747, 191], [747, 64, 679, -6], [568, 134], '#9eb2b1', 22);
    usbPlug(298, 141, 1.15, 0);
    usbPlug(556, 141, 1.15, Math.PI);
    for (let i = 0; i < 3; i++) {
      let x = 389 + i * 29;
      arrow(x - 10, 141, x + 8, 141, (i + Math.floor(time * 3)) % 3 === 0 ? P : A, 3);
    }
    tag('USB-C', 255, 228);
    tag('USB-C', 599, 228);
    if (p > 0.7) check(427, 252, 22);
    return;
  }
  let q = tween(1, 4.65);
  rect(535, 14, 333, 361, 23, '#10191a', '#738589', 2);
  rect(550, 24, 325, 341, 15, grad(550, 19, 790, 340, ['#234d74', '#0d2e51']), '#4977a5', 2);
  for (let i = 0; i < 9; i++) {
    let y = 61 + i * 30;
    line(
      [
        [675, y],
        [712, y],
        [738, y + 23],
        [820, y + 23],
      ],
      '#3b6683',
      2.5,
    );
    circ(820, y + 23, 4, '#97b0b6');
  }
  for (let y of [106, 267]) {
    rect(505, y - 43, 106, 86, 6, metal(520, y - 43, 0, 86), '#40575c', 2);
    rect(504, y - 35, 13, 70, 6, '#192224');
    rect(509, y - 25, 4, 50, 2, '#bacfcb');
    for (let i = 0; i < 10; i++) rect(612, y - 24 + 5 * i, 18, 3, 1, '#e2c483');
  }
  tag('USB OTG', 727, 106, G, 20);
  tag('UART', 727, 267, A, 23);
  rect(24, 65, 198, 129, 10, '#172024', '#a2b7b4', 5);
  rect(35, 75, 176, 107, 5, '#263c45');
  rect(9, 194, 229, 12, 5, '#afbfbd');
  text('USB-C', 122, 130, 20, A, 'center');
  let dx = 298 + 202 * q;
  curve([115, 207], [115, 289, 126, 267], [dx - 93, 267], '#cdd9d8', 18);
  save(() => {
    rect(0, 205, 505, 115, 0, null);
    c.clip();
    usbPlug(dx, 267, 1.04);
  });
  if (q < 0.51) arrow(dx + 71, 267, 492, 267, A, 4);
  else if (q > 0.98) check(472, 335, 23);
}
// ODROID M.2 socket, notch alignment, insertion and retaining screw.
function ssdFace(x, y, sc = 1) {
  local(
    x,
    y,
    () => {
      rect(0, 0, 478, 133, 4, '#253334', '#9aa69d', 2);
      rect(12, 4, 449, 125, 4, '#162525');
      for (let i = 0; i < 29; i++) {
        if (i === 5 || i === 6) continue;
        rect(-5, 4 + i * 4.35, 26, 3.15, 0, '#f9cc6b');
      }
      rect(-8, 25, 50, 11, 4, '#102523');
      rect(51, 14, 101, 105, 6, '#111b1d', '#4d6563');
      rect(175, 14, 112, 105, 6, '#111b1d', '#4d6563');
      rect(310, 14, 112, 105, 6, '#111b1d', '#4d6563');
      for (let x of [58, 191, 324])
        for (let i = 0; i < 6; i++) rect(x + i * 12, 3, 7, 5, 1, '#a4a697');
      circ(477, 66, 16, '#c9a253');
      circ(477, 66, 11, '#102523');
      text('NVMe', 228, 69, 27, P, 'center');
    },
    0,
    sc,
  );
}
function nvme() {
  if (step === 0) {
    const f = photo('odroid', 20, 11, 444, 369);
    let [x, y] = f(722, 533);
    local(x, y, () => rect(-59, -115, 118, 230, 9, null, '#ffd06e', 4), 0.56);
    ssdFace(508, 72, 0.62);
    tag('M.2 2280', 661, 207, A, 22);
    text('NVMe', 620, 273, 26, P, 'center');
    check(742, 273, 19);
    text('SATA', 620, 329, 26, G, 'center');
    cross(742, 329, 12);
    return;
  }
  if (step === 1 || step === 5) {
    let f = photo('odroid', 17, 9, 451, 372),
      [x, y] = f(576, 751),
      [u, v] = f(893, 293);
    focus(x, y, 39, 27, A);
    focus(u, v, 16, 16, B);
    leader(
      [
        [u + 17, v],
        [455, v],
        [515, 89],
      ],
      B,
    );
    leader([
      [x + 38, y],
      [461, y],
      [518, 294],
    ]);
    let g = fitPhoto('odroid', 508, 8, 322, 174, 716, 178, 354);
    focus(...g(893, 293), 27, 25, B);
    let h = fitPhoto('odroid', 508, 198, 322, 184, 401, 582, 401);
    if (step === 5) {
      check(790, 46, 21);
      check(790, 336, 21);
    } else {
      tag('M.2', 769, 347, A, 18);
      local(555, 69, () => {
        screw(0, 0, 19, -tween(2, 5) * Math.PI * 3);
        arrow(0, -26, 0, -48, B, 3);
      });
    }
    return;
  }
  if (step === 2) {
    let q = tween(1, 4.5),
      X = 341 - 62 * q;
    rect(49, 44, 155, 273, 13, '#254e44', '#4c9181', 2);
    for (let k = 0; k < 18; k++) rect(102, 75 + k * 12, 32, 6, 1, '#c8b478');
    rect(129, 60, 86, 243, 10, '#152122', '#879d96', 2);
    rect(190, 88, 26, 189, 3, '#030b0d');
    let key = 118;
    rect(186, key - 6, 33, 12, 2, '#e0bf6a');
    ssdFace(X, 88, 1);
    line(
      [
        [216, key],
        [X + 26, key],
      ],
      B,
      2,
      [5, 6],
    );
    focus(X + 12, key, 31, 20, B);
    focus(204, key, 27, 23, B);
    arrow(X + 108, 277, 225, 277, A, 4);
    tag('M-Key', 435, 335, A, 22);
    return;
  }
  const dropping = step === 4,
    slide = dropping ? 1 : tween(1.1, 5.75),
    lower = dropping ? tween(0.6, 3.5) : 0;
  let baseX = 175 + (1 - slide) * 101,
    baseY = 263 - (1 - slide) * 33,
    angle = -0.313 * (1 - lower);
  rect(58, 315, 742, 18, 4, '#1c5c4c', '#639d83', 2);
  rect(58, 333, 742, 15, 4, '#0b322f');
  for (let x = 93; x < 787; x += 32) rect(x, 319, 13, 4, 1, '#82ac8e');
  rect(664, 277, 40, 39, 4, metal(664, 278, 40, 0));
  rect(657, 276, 54, 10, 3, '#c5a260');
  rect(90, 230, 100, 84, 5, '#192529', '#728780', 2);
  rect(120, 253, 78, 30, 3, '#070c0b');
  rect(119, 274, 72, 10, 2, '#d8ac5f');
  local(
    baseX,
    baseY,
    () => {
      rect(-12, 0, 528, 14, 2, '#3a8870', '#a2cbbc', 1.5);
      rect(-13, 0, 38, 11, 1, '#e9bd64');
      for (let x of [44, 183, 322]) {
        rect(x, -24, 112, 24, 3, '#0c1416', '#728787');
        for (let j = 0; j < 4; j++) rect(x + j * 25 + 6, -3, 8, 4, 1, '#bed2d3');
      }
      for (let i = 0; i < 3; i++) rect(450 + i * 14, -9, 9, 9, 1, '#c2c4bb');
    },
    angle,
  );
  if (!dropping) {
    tag('M.2', 135, 130, A, 23);
    arrow(423 - 80 * slide, 96 + 25 * slide, 293 - 80 * slide, 138 + 25 * slide, A, 5);
    focus(178, 265, 43, 38, B);
    if (slide > 0.97) check(228, 168);
  } else {
    if (lower < 0.93) arrow(751, 130 + lower * 60, 751, 255, B, 5);
    let d = tween(3.7, 6.5),
      yy = 91 + 147 * d;
    rect(676, yy + 14, 16, 36, 2, '#b1c0c4');
    for (let i = 0; i < 5; i++)
      line(
        [
          [675, yy + 20 + i * 6],
          [693, yy + 15 + i * 6],
        ],
        K,
        2,
      );
    screw(684, yy + 12, 21, d * 7.8);
    if (d < 0.82)
      line(
        [
          [684, yy + 54],
          [684, 271],
        ],
        B,
        2,
        [3, 6],
      );
    else if (d > 0.96) check(751, 192);
    if (lower > 0.97)
      line(
        [
          [220, 214],
          [588, 214],
        ],
        A,
        3,
        [9, 7],
      );
  }
}
// Cables and startup. The monitor is a schematic, not a recording of a boot.
function monitor(x, y, s, boot) {
  local(
    x,
    y,
    () => {
      rect(-23, 78, 46, 28, 3, '#7b9393');
      rect(-72, 103, 144, 7, 3, '#adbcbd');
      rect(-156, -97, 312, 184, 10, '#1e292d', '#97aeab', 3);
      rect(-145, -86, 290, 156, 4, boot ? '#0b141c' : '#0d191b');
      circ(134, 78, 2.7, boot ? A : G);
      if (boot) {
        text('Petitboot', 0, -22, 31, P, 'center');
        let q = tween(2.7, 5.9);
        rect(-87, 13, 174, 5, 2, '#38514e');
        if (q > 0) rect(-87, 13, 174 * q, 5, 2, A);
      } else text('HDMI', 0, -9, 27, A, 'center');
    },
    0,
    s,
  );
}
function plug(type, x, y, s) {
  local(
    x,
    y,
    () => {
      let color = type === 3 ? '#57a5f9' : type === 4 ? '#f0b968' : '#b6c7cb';
      line(
        [
          [85, 0],
          [230, 0],
        ],
        '#081212',
        29,
      );
      line(
        [
          [85, 0],
          [230, 0],
        ],
        color,
        21,
      );
      rect(74, -19, 54, 38, 7, '#36494f');
      for (let i = 0; i < 5; i++) rect(86 + 8 * i, -16, 5, 32, 2, '#516973');
      if (type === 1) {
        rect(-73, -32, 76, 64, 3, metal(0, -33, 0, 66), '#c2d0d6', 1.6);
        for (let y of [-20, 9]) rect(-51, y, 14, 12, 1, '#26383a');
        rect(-72, -29, 5, 58, 1, '#a8bcbe');
      } else if (type === 2) {
        poly(
          [
            [-86, -21],
            [-70, -34],
            [6, -34],
            [6, 34],
            [-70, 34],
            [-86, 21],
          ],
          metal(0, -33, 0, 69),
          '#cfddde',
          1,
        );
        for (let i = 0; i < 17; i++) rect(-83, -20 + i * 2.42, 11, 1.5, 0, '#b17831');
      } else if (type === 3) {
        rect(-96, -34, 104, 68, 3, '#acc5d2', '#dce4e8', 2);
        for (let i = 0; i < 8; i++) {
          rect(-94, -29 + i * 7.8, 30, 4.9, 0, '#b4842a');
          line(
            [
              [-60, -27 + i * 7.8],
              [-26, -27 + i * 7.8],
              [8, -21 + i * 6],
            ],
            [
              '#f8f3e7',
              '#dc8135',
              '#e0edf6',
              '#4289b9',
              '#f2ecce',
              '#338960',
              '#fffaef',
              '#91553b',
            ][i],
            4.6,
          );
        }
        poly(
          [
            [-67, -35],
            [-47, -51],
            [23, -51],
            [20, -41],
            [-44, -39],
            [-48, -34],
          ],
          '#aabec4',
          '#e6f0f3',
          1,
        );
      } else {
        rect(-108, -17, 113, 34, 3, metal(0, -18, 0, 36));
        rect(-110, -16, 9, 32, 3, '#111517');
        rect(-102, -16, 10, 32, 2, '#ebc460');
      }
      rect(
        -4,
        -42,
        91,
        84,
        10,
        grad(0, -43, 0, 84, ['#667881', '#384d59', '#192e35']),
        '#8ba4ac',
        2,
      );
      for (let i = 0; i < 5; i++) rect(38 + i * 8, -29, 4, 58, 2, '#1c3338');
      rect(6, -29, 10, 58, 3, color);
    },
    0,
    s,
  );
}
function cables() {
  if (step === 5) {
    monitor(428, 168, 1.39, time > 1.8);
    power(119, 153, 1.4, A);
    tag('HDMI', 734, 154, A, 20);
    if (time > 5.5) check(429, 346, 23);
    return;
  }
  let f = photo('odroid', 16, 8, 445, 373);
  const ids = ['DC', 'USB', 'HDMI', 'RJ45', 'DC'],
    centers = [
      [895, 912],
      [979, 712],
      [1109, 562],
      [1132, 422],
      [895, 912],
    ],
    radii = [
      [27, 24],
      [35, 48],
      [26, 23],
      [43, 32],
      [27, 24],
    ];
  let [x, y] = f(...centers[step]),
    [rx, ry] = radii[step],
    accent = step === 0 ? B : A;
  focus(x, y, rx, ry, accent);
  let xx = x + rx;
  leader(
    [
      [xx, y],
      [481, y],
      [516, 205],
      [555, 205],
    ],
    accent,
  );
  if (step === 0) {
    tag('DC', 650, 77, B, 24);
    plug(4, 719, 205, 0.9);
    cross(582, 205, 22);
    power(657, 314, 1.03, B);
    return;
  }
  let q = tween(1.4, 5.6);
  if (step === 1) {
    rect(563, 42, 160, 70, 8, '#213734', '#a4bab6', 2);
    for (let i = 0; i < 10; i++)
      for (let j = 0; j < 3; j++) rect(573 + i * 14, 50 + 14 * j, 10, 10, 2, '#b9c9c7');
    rect(603, 93, 81, 9, 3, '#bac8c4');
    rect(750, 39, 45, 78, 21, '#adc7c5');
    rect(770, 47, 5, 17, 2, K);
    line(
      [
        [752, 72],
        [793, 72],
      ],
      K,
      2,
    );
  } else if (step === 2) monitor(677, 73, 0.49, false);
  else if (step === 3) {
    rect(589, 70, 175, 38, 8, '#426b70', '#9ab9b6', 2);
    for (let i = 0; i < 5; i++) circ(609 + 13 * i, 89, 3, A);
    for (let x of [600, 754])
      line(
        [
          [x, 69],
          [x, 23],
        ],
        '#b1c8c8',
        5,
      );
  } else power(676, 75, 1.28, A);
  plug(step, 736 - q * 75, 205, 0.89);
  tag(ids[step], 671, 315, A, 25);
  if (q > 0.96) check(790, 315, 21);
  else arrow(577, 268, 534, 268, B);
}
// The cursor only indicates a choice. It never interacts with a device.
function pointAt(x, y, startX = 735, startY = 297, begin = 0.4, end = 3.7) {
  const p = tween(begin, end);
  cursor(lerp(startX, x, p), lerp(startY, y, p));
}
function highlight(x, y, w, h, color = A, begin = 0.4) {
  save(() => {
    c.globalAlpha = tween(begin, begin + 0.75);
    rect(x, y, w, h, 7, null, K, 8);
    rect(x, y, w, h, 7, null, color, 4);
  });
}
function centered(s, y, size = 22, color = P) {
  text(s, 427, y, size, color, 'center');
}
function etcher(active) {
  centered('balenaEtcher', 44, 26);
  ['Flash from file', 'Select target', 'Flash!'].forEach((item, i) => {
    const x = 171 + i * 256,
      done = i < active;
    rect(x - 113, 94, 226, 60, 10, active === i ? A : K, done ? A : M, 2);
    text(item, x, 124, 20, active === i ? K : done ? A : G, 'center');
    if (i < 2) arrow(x + 120, 124, x + 135, 124, done ? A : M, 2.5);
  });
}
function flashdrive() {
  if (step === 0) {
    card(36, 41, 782, 305);
    centered('releases.ubuntu.com/22.04.5/', 98, 23, G);
    centered('Ubuntu Server   ·   22.04.5 LTS', 158, 31);
    rect(85, 207, 684, 76, 8, '#fff');
    photo('iso', 105, 214, 644, 60);
    highlight(82, 204, 690, 82);
    pointAt(651, 260, 280, 336);
  } else if (step === 1) {
    tag('Ubuntu   /   22.04.5 LTS', 427, 48);
    card(57, 98, 740, 251);
    photo('hash', 88, 135, 241, 64);
    text('SHA256SUMS.gpg', 584, 168, 23, B, 'center');
    arrow(467, 168, 353, 168, B, 3);
    rect(91, 244, 287, 56, 8, '#17382d');
    rect(475, 244, 287, 56, 8, '#17382d');
    text('SHA-256  ·  ISO', 234, 272, 21, P, 'center');
    text('SHA-256  ·  Ubuntu', 619, 272, 21, P, 'center');
    if (time > 2) {
      centered('=', 272, 37, A);
      if (time > 3.8) check(427, 328, 21);
    }
    highlight(472, 131, 226, 72, B, 0.3);
  } else if (step === 2) {
    etcher(0);
    card(59, 207, 736, 119);
    centered('ubuntu-22.04.5-live-server-amd64.iso', 264, 27);
    pointAt(206, 138, 728, 307, 0.2, 2.1);
    highlight(70, 221, 714, 90, A, 2.3);
    if (time > 4) check(427, 329);
  } else if (step === 3) {
    fitPhoto('usbDrive', 22, 16, 517, 356, 95, 82, 881);
    tag('USB   ≥   4 GB', 692, 79, A, 24);
    warn(692, 201, 54);
    text('8 GB', 692, 316, 34, P, 'center');
    focus(283, 209, 39, 18, B);
  } else if (step === 4) {
    etcher(1);
    const p = tween(2, 4.1);
    for (const [i, label] of ['USB  ·  8 GB', 'SSD  ·  2 TB'].entries()) {
      let y = 230 + i * 78;
      rect(153, y - 31, 548, 62, 7, D, M, 2);
      circ(202, y, 12, null, G, 2);
      text(label, 259, y, 25, P);
      if (i) cross(650, y, 14);
    }
    if (p === 1) {
      circ(202, 230, 8, A);
      check(650, 230, 19);
    }
    highlight(153, 199, 548, 62, A, 2.5);
    pointAt(206, 235, 449, 140, 1.9, 4.1);
  } else {
    etcher(2);
    const p = tween(1.4, 3.7),
      q = tween(3.8, 6.3);
    card(71, 206, 712, 127);
    text('USB  ·  8 GB', 102, 248, 23);
    text(
      q === 1 ? '✓' : p === 1 ? 'Validating…' : 'Flashing…',
      711,
      248,
      21,
      q === 1 ? A : B,
      'right',
    );
    rect(104, 286, 643, 13, 6, M);
    rect(104, 286, Math.max(1, 643 * p), 13, 6, B);
    rect(104, 286, Math.max(1, 643 * q), 13, 6, A);
    if (q === 1) check(720, 247, 19);
    pointAt(718, 132, 227, 193, 0.1, 1.4);
  }
}
function boot() {
  if (step === 0) {
    const f = fitPhoto('nucRear', 20, 13, 814, 259, 105, 323, 1170);
    const labels = [
      ['LAN', 618, 567, 77, 56, 289],
      ['HDMI', 1066, 570, 54, 33, 714],
      ['USB', 855, 583, 72, 65, 500],
    ];
    labels.forEach(([s, u, v, rx, ry, tx], i) => {
      let [x, y] = f(u, v);
      save(() => {
        c.globalAlpha = tween(i * 1.45, i * 1.45 + 0.75);
        focus(x, y, rx, ry);
        leader([
          [x, y + ry],
          [x, 283],
          [tx, 318],
        ]);
        tag(s, tx, 343);
      });
    });
  } else if (step === 1 || step === 2) {
    const f = fitPhoto('nucFront', 20, 16, 552, 358, 470, 103, 620);
    if (step === 1) {
      const [x, y] = f(786, 376);
      focus(x, y, 68, 39);
      leader([
        [x + 68, y],
        [565, y],
        [646, 143],
      ]);
      tag('USB', 716, 143);
      text('≥ 4 GB', 716, 217, 27, P, 'center');
    } else {
      const [x, y] = f(935, 365);
      focus(x, y, 32, 34, B);
      leader(
        [
          [x + 32, y],
          [559, 185],
          [640, 110],
        ],
        B,
      );
      power(708, 99, 1.25, B);
      tag('F12  /  Esc', 710, 241, A, 23);
      text('?', 710, 311, 33, G, 'center');
    }
  } else if (step === 3) {
    card(85, 34, 684, 320);
    centered('Boot Menu', 88, 30);
    const p = tween(1.1, 2.4);
    rect(129, 130 + 73 * p, 596, 61, 6, '#245540', A, 2);
    ['UEFI   ·   SSD', 'UEFI   ·   USB   /   8 GB'].forEach((s, i) =>
      text(s, 170, 161 + i * 73, 25),
    );
    if (time > 2.7) tag('Enter', 427, 312);
  } else if (step === 4) {
    photo('os01', 29, 40, 796, 212, [60, 112, 414, 110], '#000');
    highlight(88, 133, 532, 42, A, 0.7);
    tag('Enter', 427, 319, time > 2.7 ? A : B, 26);
  } else {
    photo('os02', 27, 24, 800, 277, [38, 8, 800, 277], '#000');
    highlight(215, 155, 413, 27);
    tag('↑   ↓   Enter', 427, 348);
  }
}
function waveCover(name, desc) {
  fitPhoto('battery', 20, 11, 506, 367, 70, 538, 822);
  warn(691, 95, 52);
  tag(name, 691, 202, B, 24);
  text(desc, 691, 275, 23, P, 'center');
  text('TEST', 691, 332, 19, B, 'center');
}
function kern() {
  if (step === 0) return waveCover('Kern', 'v1.x   /   v3.x');
  if (step === 1) return usb();
  if (step === 2 || step === 3) {
    photo('kernStart', 24, 30, 806, 234, undefined, '#161b22');
    if (step === 2) {
      highlight(51, 86, 372, 49, B);
      warn(288, 324, 24);
      text('Latest CI Build', 334, 324, 24, B);
      pointAt(385, 122);
    } else {
      highlight(51, 178, 752, 46, B);
      tag('4B   ·   720×720', 426, 326, B);
      cross(572, 326, 15);
      pointAt(791, 202, 295, 304);
    }
  } else if (step === 4) {
    photo('kernPicked', 24, 9, 806, 370, undefined, '#161b22');
    highlight(51, 158, 752, 46);
    pointAt(451, 185, 786, 190);
    if (time > 3.8) check(759, 181, 17);
  } else {
    photo('kernConnect', 24, 26, 806, 139, [0, 0, 1008, 174], '#161b22');
    highlight(50, 83, 373, 58, B);
    warn(427, 239, 41);
    tag('Secure Boot + CI', 426, 330, Y, 24);
    cross(596, 330, 16);
  }
}
function port() {
  if (step === 0) return waveCover('SeedSigner', 'MicroPython');
  if (step === 1) {
    tag('esptool  ·  chip-id', 427, 51);
    card(47, 113, 760, 226);
    for (let i = 0; i < 2; i++) {
      let y = 178 + i * 96;
      text('ESP32-P4 (revision v' + (i ? '3.0' : '1.3') + ')', 80, y, 23);
      arrow(468, y, 567, y, i ? B : A);
      tag(i ? 'v3.x' : 'v1.x', 666, y, i ? B : A, 28);
      highlight(68, y - 29, 361, 55, i ? B : A, 0.5 + 2 * i);
    }
  } else if (step === 2) {
    tag('v1.x', 427, 56, A, 29);
    card(36, 119, 782, 228);
    centered('DIYbitcoin  /  guides', 169, 23, G);
    centered('seedsigner-waveshare-p4-35-pre-rev3-touchfix.zip', 253, 24);
    highlight(54, 220, 746, 66);
    pointAt(667, 279);
  } else if (step === 3) {
    tag('v3.x', 98, 40, B, 26);
    text('kdmukai / seedsigner-micropython-builder', 184, 40, 22);
    photo('workflow', 28, 89, 798, 265, [488, 236, 820, 272], '#fff');
    highlight(55, 95, 262, 48, B);
    highlight(71, 245, 40, 43, A, 1.7);
    highlight(627, 289, 78, 42, A, 2.3);
    pointAt(452, 279, 703, 344, 2.1, 4.1);
  } else if (step === 4) {
    tag('v3.x  ·  Artifacts', 427, 53, B);
    for (let i = 0; i < 2; i++) {
      const y = 160 + i * 112;
      card(56, y - 43, 742, 86);
      text('flashable-dist-waveshare-esp32-p4-', 86, y, 26);
      text(i ? '43' : '35', 619, y, 27, i ? Y : A);
      if (i) cross(741, y, 16);
      else check(741, y, 22);
    }
    highlight(605, 129, 70, 61);
    pointAt(637, 186);
  } else {
    card(49, 48, 756, 294);
    centered('Waveshare 3.5″  ·  ESP32-P4', 100, 27);
    tag('v1.x', 166, 187);
    text('DIYbitcoin', 239, 187, 21);
    tag('v3.x', 513, 187, B);
    text('kdmukai', 586, 187, 21);
    centered('Raspberry Pi   /   .img', 276, 23, G);
    cross(629, 276, 16);
    highlight(82, 143, 690, 88, A, 1.3);
  }
}

const compact = {
  flashdrive: [5, 5, 5, 4, 5, 6.7],
  boot: [5, 5, 5, 5, 5, 5],
  kern: [5, 5, 5, 5, 5, 5],
  port: [5, 5, 5, 5, 5, 5],
  battery: [3.5, 5.1, 4, 2.9, 4, 6.3],
  usb: [4, 3, 5.8, 5.6, 4.1, 6.3, 4.6, 5.2],
  nvme: [6, 4, 5.4, 3.3, 3.8, 4.3],
  cables: [4, 5.9, 6, 6, 6, 6.1],
};
// Use the lower strip for subtitles in motion. Use the full canvas for stills.
function render(k, i, t, isStill = false) {
  id = k;
  step = i;
  time = t;
  still = isStill;
  c.resetTransform();
  c.globalAlpha = 1;
  c.lineCap = 'round';
  c.lineJoin = 'round';
  rect(0, 0, 854, 480, 0, '#091513');
  const isNode = k === 'nvme' || k === 'cables';
  const h = still ? 428 : 350;
  save(() => {
    c.translate(0, 51);
    rect(0, 0, W, h, 0, '#122420');
    c.clip();
    grid();
    let scale = Math.min(1, h / 390);
    c.translate((W - W * scale) / 2, (h - 390 * scale) / 2);
    c.scale(scale, scale);
    ({ battery, usb, nvme, cables, flashdrive, boot, kern, port })[id]();
  });
  progress();
  if (!still) {
    rect(0, 401, 854, 79, 0, '#091513');
    let w = ((step + t / 7.5) / compact[id].length) * W;
    rect(0, 401, W, 2, 0, '#31453f');
    rect(0, 401, Math.max(0.1, w), 2, 0, A);
    if (k === 'boot' && step < 3) {
      local(
        18,
        226,
        () =>
          text(
            step === 0 ? 'scsibug  ·  CC BY 2.0' : 'Kent Madsen  ·  CC BY-SA 4.0',
            0,
            0,
            12,
            '#a6bfb4',
            'center',
            false,
          ),
        -Math.PI / 2,
      );
    }
    if (isNode) {
      local(
        18,
        226,
        () =>
          text('Hardkernel  /  ODROID Wiki  ·  CC BY-SA 4.0', 0, 0, 12, '#a6bfb4', 'center', false),
        -Math.PI / 2,
      );
    }
  }
}
async function make(k, encode) {
  if (!encode) {
    for (let i = 0; i < compact[k].length; i++) {
      render(k, i, compact[k][i], true);
      fs.writeFileSync(
        out + '/stills/' + k + '-' + (i + 1) + '.webp',
        cv.toBuffer('image/webp', 90),
      );
    }
    return;
  }
  const src =
    'Photo: Hardkernel company for Odroid Wiki via Wikimedia Commons. https://commons.wikimedia.org/wiki/File:Odroid_M1_with_Samsung_970_EVO_Plus_NVME_drive.jpg — Crops, annotations, animation and video adapted under CC BY-SA 4.0 https://creativecommons.org/licenses/by-sa/4.0/';
  const meta =
    k === 'boot'
      ? 'IntelNUC-002 by Kent Madsen https://commons.wikimedia.org/wiki/File:IntelNUC-002.jpg (CC BY-SA 4.0). Intel NUC setup by scsibug https://commons.wikimedia.org/wiki/File:Intel_NUC_setup_-_18544295225.jpg (CC BY 2.0 https://creativecommons.org/licenses/by/2.0/). Crops, annotations and video CC BY-SA 4.0 https://creativecommons.org/licenses/by-sa/4.0/. Ubuntu installer views from MiniBolt https://github.com/minibolt-guide/minibolt. ' +
        fs.readFileSync(path.join(__dirname, '../minibolt-LICENSE.txt'), 'utf8')
      : k === 'flashdrive'
        ? 'Usb flash 8gb by ゴスロリ https://commons.wikimedia.org/wiki/File:Usb_flash_8gb.jpg (CC0). Ubuntu file listings https://releases.ubuntu.com/22.04.5/. Etcher steps are diagrams.'
        : k === 'kern'
          ? 'DIYbitcoin workshop photo. Kern web flasher https://odudex.github.io/Kern/flash/. Screen captures with annotations. No device connected.'
          : k === 'port'
            ? 'DIYbitcoin workshop photo. Experimental port by kdmukai https://github.com/kdmukai/seedsigner-micropython-builder. Annotated workflow view and package diagrams.'
            : k === 'nvme' || k === 'cables'
              ? src
              : 'DIYbitcoin Guides — Waveshare ESP32-P4-WIFI6-Touch-LCD-3.5. Photo: DIYbitcoin Guides.' +
                (k === 'usb'
                  ? ' Screen captures: https://diybitcoin.github.io/kiss-signer/ (0.1.0-beta11).'
                  : '');
  let fps = 20;
  const dest = out + '/clips/' + k + '.mp4',
    langs = ['en', 'es', 'it', 'ko', 'ms', 'tr', 'ja', 'zh'],
    iso = ['eng', 'spa', 'ita', 'kor', 'msa', 'tur', 'jpn', 'zho'];
  let args = [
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
    '' + fps,
    '-i',
    'pipe:0',
  ];
  for (let lang of langs) args.push('-i', out + '/captions/' + k + '.' + lang + '.vtt');
  args.push('-map', '0:v');
  langs.forEach((l, j) =>
    args.push(
      '-map',
      j + 1 + ':s:0',
      '-metadata:s:s:' + j,
      'language=' + iso[j],
      '-disposition:s:' + j,
      j === 0 ? 'default' : '0',
    ),
  );
  args.push(
    '-an',
    '-c:v',
    'libx264',
    '-pix_fmt',
    'yuv420p',
    '-crf',
    '19',
    '-maxrate',
    '560k',
    '-bufsize',
    '1000k',
    '-preset',
    'fast',
    '-threads',
    '3',
    '-g',
    '60',
    '-c:s',
    'mov_text',
    '-movflags',
    '+faststart',
    '-metadata',
    'title=' + copy.en[k].title,
    '-metadata',
    'comment=' + meta,
    dest,
  );
  const proc = spawn(ff, args, { stdio: ['pipe', 'ignore', 'inherit'] });
  let done = once(proc, 'close');
  for (let i = 0; i < compact[k].length; i++) {
    for (let n = 0; n < 7.5 * fps; n++) {
      render(k, i, n / fps);
      if (!proc.stdin.write(Buffer.from(cv.data()))) await once(proc.stdin, 'drain');
    }
  }
  proc.stdin.end();
  let [status] = await done;
  if (status) throw Error('encode ' + status);
  console.log(k, fs.statSync(dest).size);
}

(async () => {
  const keys = process.argv.length > 3 ? process.argv.slice(3) : Object.keys(compact);
  if (!out || keys.some((k) => !Object.hasOwn(compact, k)))
    throw Error('Expected a new output folder followed by optional clip names.');
  const probe = require('node:child_process').spawnSync(ff, ['-version'], { stdio: 'ignore' });
  if (probe.status !== 0) throw Error('Set FFMPEG to the path of a working FFmpeg binary.');
  for (let file of [
    'battery.jpg',
    'odroid.jpg',
    'opener.png',
    'start.png',
    'picked.png',
    'warning.png',
    'ready.png',
    'iso.png',
    'hash.png',
    'usbDrive.jpg',
    'nucFront.jpg',
    'nucRear.jpg',
    'os01.png',
    'os02.png',
    'kernStart.png',
    'kernPicked.png',
    'kernConnect.png',
    'workflow.png',
  ]) {
    const source = file === 'battery.jpg' ? '../../signers/images/battery.jpg' : file;
    imgs[file.split('.')[0]] = await loadImage(path.resolve(__dirname, source));
  }
  fs.mkdirSync(out);
  for (let dir of ['captions', 'stills', 'clips']) fs.mkdirSync(path.join(out, dir));
  for (let k of keys) {
    captions(k);
    await make(k, false);
    await make(k, true);
  }
})().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
