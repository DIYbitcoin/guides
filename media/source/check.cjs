/* Run from anywhere with Node. Set FFMPEG to also decode and inspect every MP4. */
const fs = require('node:fs'),
  path = require('node:path'),
  assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const root = path.resolve(__dirname, '../..'),
  resolve = (f) => path.join(root, f);
const read = (f) => fs.readFileSync(resolve(f), 'utf8'),
  stat = (f) => fs.statSync(resolve(f)).size;
const json = (f) => JSON.parse(read(f)),
  list = (f) => fs.readdirSync(resolve(f));
const langs = ['en', 'es', 'it', 'ko', 'ms', 'tr', 'ja', 'zh'];
const plans = json('media/source/storyboards.json'),
  manifest = json('media/manifest.json').clips;
const catalogue = json('signers/boards.json').signers,
  boards = json('media/hardware/index.json');
const flows = json('learn/flows.json'),
  terms = json('learn/definitions.json');
const base = json('signers/walkthroughs.json');
const keys = [...catalogue.map((s) => s.id), 'jade-35'].sort();
const stamp = (n) => new Date(n * 1000).toISOString().slice(11, 23);
assert.deepEqual(Object.keys(plans).sort(), keys);
const titles = Object.fromEntries(catalogue.map((s) => [s.id, s.name]));
titles['jade-35'] = titles.jade;
const ms = [],
  sizes = [],
  speeds = [],
  posters = [],
  summary = [];
for (const lang of langs) {
  const ext = lang === 'en' ? '' : '.' + lang,
    content = json('signers/walkthroughs' + ext + '.json');
  assert.deepEqual(Object.keys(content).sort(), keys);
  assert(!/minibolt/i.test(read('nodes/README' + ext + '.md')));
  assert.equal(Object.keys(flows[lang]).length, 6);
  assert.equal(terms[lang].length, 12);
  for (const id of keys) {
    const g = content[id];
    assert.equal(g.board, base[id].board);
    assert(g.warning && g.trouble && g.parts.length > 1);
    assert.equal(g.parts.length, base[id].parts.length);
    for (const k of ['source', 'install']) {
      assert.equal(g[k], base[id][k]);
      assert.equal(new URL(g[k]).protocol, 'https:');
    }
    assert.equal(g.chapters.length, 3);
    assert.equal(plans[id].length, 12);
    if (id === 'jade' || id === 'jade-35')
      assert(g.chapters[1].steps[0].includes(id === 'jade' ? 'lcd2.defaults' : 'lcd35.defaults'));
    for (const [i, ch] of g.chapters.entries()) {
      assert.equal(ch.steps.length, 4);
      assert(ch.title);
      const key = id + '-' + (i + 1),
        clip = manifest[key],
        vtt = read('media/captions/' + key + '.' + lang + '.vtt');
      assert.equal(clip.times.length, 5);
      const blocks = vtt.trim().split(/\r?\n\r?\n/);
      assert.equal(blocks.shift(), 'WEBVTT');
      assert.equal(blocks.length, 4);
      blocks.forEach((cue, n) => {
        const [line, ...text] = cue.split(/\r?\n/);
        assert.equal(line, stamp(clip.times[n]) + ' --> ' + stamp(clip.times[n + 1]));
        assert.equal(
          text.join('\n').replaceAll('&lt;', '<').replaceAll('&amp;', '&'),
          ch.steps[n],
          key + ' ' + lang,
        );
        assert(clip.times[n] < clip.times[n + 1]);
      });
    }
  }
}
for (const id of keys) {
  assert(stat('media/previews/' + id + '.webp') > 0);
  for (const a of boards[id]) assert(stat('media/hardware/' + a.file) > 0);
  for (let n = 1; n <= 12; n++) {
    const size = stat('media/stills/' + id + '-' + n + '.webp');
    assert(size > 500);
    if (n === 1) posters.push(size);
  }
  const clips = base[id].chapters.map(({ title }, i) => {
    const k = id + '-' + (i + 1),
      f = 'media/clips/' + k + '.mp4',
      meta = manifest[k];
    const seconds = meta.times.at(-1),
      bytes = stat(f);
    assert.equal(bytes, meta.bytes);
    assert(seconds >= 30 && seconds <= 90);
    for (const pic of meta.images) if (pic) assert(stat(pic) > 0);
    sizes.push(bytes);
    ms.push(seconds);
    speeds.push((bytes * 8) / seconds);
    return `[${title}](clips/${k}.mp4) · ${seconds}s · ${(bytes / 1e6).toFixed(2)} MB`;
  });
  const g = base[id];
  summary.push(
    `| [${titles[id]}](../?page=signers#build-${id}-1) · ${g.board} | ${clips.join(' | ')} | [Hardware](${g.source}) · [Install](${g.install}) |`,
  );
}
const all = list('media/clips').filter((f) => f.endsWith('.mp4'));
assert.equal(all.length, keys.length * 3 + 6);
assert.equal(list('media/captions').filter((f) => f.endsWith('.vtt')).length, all.length * langs.length);
for (const file of all) {
  const id = file.slice(0, -4);
  for (const l of langs) assert(read('media/captions/' + id + '.' + l + '.vtt').startsWith('WEBVTT'));
  if (!process.env.FFMPEG) continue;
  const proc = spawnSync(
    process.env.FFMPEG,
    [
      '-hide_banner',
      '-v',
      'info',
      '-xerror',
      '-i',
      resolve('media/clips/' + file),
      '-map',
      '0:v',
      '-f',
      'null',
      '-',
    ],
    { encoding: 'utf8' },
  );
  assert.equal(proc.status, 0, file + ' ' + proc.stderr.slice(-140));
  assert.equal((proc.stderr.match(/Subtitle: mov_text/g) || []).length, 8, file);
  assert(/Video: h264.*854x480/.test(proc.stderr), file);
  const d = /Duration: 00:(\d\d):([\d.]+)/.exec(proc.stderr);
  const sec = Number(d[1]) * 60 + Number(d[2]);
  assert(sec >= 30 && sec <= 90, file);
  if (manifest[id]) assert(Math.abs(sec - manifest[id].times.at(-1)) < 0.1, file);
}
const total = ms.reduce((sum, x) => sum + x, 0);
const report = `# Visual guide inventory

${keys.length} signer builds across ${catalogue.filter((s) => !s.portOf).length} projects. Each walkthrough has a parts list, 12 illustrated steps, three clips, an expected startup or card check and troubleshooting. The links to the guides open in the running site. The clip links point to individual files.

The ${ms.length} chapter clips run for ${Math.floor(total / 60)} minutes and ${total % 60} seconds together. Each lasts ${Math.min(...ms)}–${Math.max(...ms)} seconds and uses ${(Math.min(...sizes) / 1e6).toFixed(2)}–${(Math.max(...sizes) / 1e6).toFixed(2)} MB. The highest average bitrate is ${Math.ceil(Math.max(...speeds) / 1000)} kb/s. The largest opening still is ${Math.ceil(Math.max(...posters) / 1000)} kB. These are file measurements. Connection speed and playback performance vary.

Written steps, parts, warnings and captions are supplied in English, Spanish, Italian, Korean, Malay, Turkish, Japanese and Simplified Chinese. The MP4 files have selectable subtitles. Browser captions are also stored in [WebVTT files](captions/). Source screens and technical labels retain their original language.

| Walkthrough | Chapter 1 | Chapter 2 | Chapter 3 | Project references |
|---|---|---|---|---|
${summary.join('\n')}

## Additional clips

The library also contains [battery fit](clips/battery.mp4), [KISS preparation](clips/usb.mp4), [Kern board selection](clips/kern.mp4), [experimental SeedSigner package selection](clips/port.mp4), [ODROID-M1 SSD installation](clips/nvme.mp4) and [ODROID-M1 connections](clips/cables.mp4).

## Evidence and limits

These are silent, illustrated demonstrations using reference photographs, diagrams, software screens and simulator views. A successful installation on each physical board still needs independent testing. Use a blank practice device and test data. The project links provide version-specific instructions. No grant submission or publication is implied by this inventory.

[Photo and screenshot sources](hardware/SOURCES.md) · [Workshop and ODROID credits](CREDITS.txt) · [Timing and size data](manifest.json)
`;
if (process.argv.includes('--inventory')) fs.writeFileSync(resolve('media/GUIDE-COVERAGE.md'), report);
else assert.equal(read('media/GUIDE-COVERAGE.md'), report, 'Regenerate with --inventory');
console.log({
  builds: keys.length,
  steps: keys.length * 12,
  locales: langs.length,
  chapterClips: ms.length,
  seconds: total,
  allClips: all.length,
  decoded: !!process.env.FFMPEG,
});
