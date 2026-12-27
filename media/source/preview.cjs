/* Local preview of the static site. Byte ranges let the browser start a clip at any step. */
const { createServer } = require('node:http');
const { realpath, stat } = require('node:fs/promises');
const { createReadStream } = require('node:fs');
const { pipeline } = require('node:stream');
const path = require('node:path');

const root = path.resolve(__dirname, '../..');
const port = Number(process.env.PORT || 8742);
const host = '127.0.0.1';
const types = new Map(
  Object.entries({
    html: 'text/html; charset=utf-8',
    js: 'text/javascript; charset=utf-8',
    css: 'text/css; charset=utf-8',
    json: 'application/json',
    md: 'text/plain; charset=utf-8',
    txt: 'text/plain; charset=utf-8',
    mp4: 'video/mp4',
    vtt: 'text/vtt; charset=utf-8',
    webp: 'image/webp',
    png: 'image/png',
    jpg: 'image/jpeg',
    svg: 'image/svg+xml',
    woff2: 'font/woff2',
  }),
);

createServer(async (req, res) => {
  if (req.headers.host !== host + ':' + port && req.headers.host !== 'localhost:' + port)
    return res.writeHead(403).end();
  if (!['GET', 'HEAD'].includes(req.method)) return res.writeHead(405).end();
  try {
    const url = new URL(req.url, 'http://' + host);
    let name = decodeURIComponent(url.pathname);
    if (name.endsWith('/')) name += 'index.html';
    const file = await realpath(path.join(root, name));
    const type = types.get(path.extname(file).slice(1));
    if (
      !file.startsWith(root + path.sep) ||
      path
        .relative(root, file)
        .split(path.sep)
        .some((p) => p.startsWith('.')) ||
      !type
    )
      return res.writeHead(404).end();
    const info = await stat(file);
    if (!info.isFile()) return res.writeHead(404).end();
    const { size } = info;
    let start = 0,
      end = size - 1;
    const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range);
    const partial = range && (range[1] || range[2]) && req.method === 'GET';
    if (partial) {
      if (!range[1]) start = Math.max(0, size - Number(range[2]));
      else {
        start = Number(range[1]);
        if (range[2]) end = Math.min(end, Number(range[2]));
      }
      if (start > end) return res.writeHead(416, { 'Content-Range': 'bytes */' + size }).end();
      res.setHeader('Content-Range', `bytes ${start}-${end}/${size}`);
    }
    res.writeHead(partial ? 206 : 200, {
      'Content-Type': type,
      'Content-Length': end - start + 1,
      'Accept-Ranges': 'bytes',
      'Cache-Control': 'no-cache',
      'X-Content-Type-Options': 'nosniff',
    });
    if (req.method === 'HEAD' || !size) return res.end();
    pipeline(createReadStream(file, { start, end }), res, () => {});
  } catch {
    if (res.headersSent) res.destroy();
    else res.writeHead(404).end();
  }
}).listen(port, host, () => console.log(`DIYbitcoin local preview at http://${host}:${port}/`));
