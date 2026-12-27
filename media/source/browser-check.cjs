/* Run against the local preview only. Requires Playwright and an H.264-capable browser. */
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const guides = require('../../signers/walkthroughs.json');
const languages = Object.keys(require('../../learn/flows.json'));
const site = 'http://127.0.0.1:8742/';

async function check(browser) {
  const context = await browser.newContext({
    viewport: { width: 375, height: 820 },
    reducedMotion: 'reduce',
  });
  const page = await context.newPage();
  page.setDefaultTimeout(10000);
  const errors = [],
    videos = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('response', (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  await context.route('**/*', (route) => {
    const url = route.request().url();
    if (!url.startsWith(site)) {
      errors.push(url);
      return route.abort();
    }
    if (url.endsWith('.mp4')) videos.push(url);
    return route.continue();
  });
  const open = async (section, lang = 'en', hash = '') => {
    await page.goto(`${site}?page=${section}&lang=${lang}${hash}`);
    await page.locator('.reader-tools').waitFor();
    assert.equal(await page.locator('html').getAttribute('lang'), lang);
  };
  const fits = async () =>
    assert(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
      page.url(),
    );
  for (const lang of languages) {
    await open('signers', lang);
    await page.locator('.lesson-title').first().waitFor();
    assert.equal(await page.locator('.build-name').count(), Object.keys(guides).length);
    assert.equal(await page.locator('.board-guides a').count(), Object.keys(guides).length);
    assert.match(await page.innerText('.shortcut'), /ESP32-P4/);
    await fits();
    for (const [id, g] of Object.entries(guides)) {
      const n = id.startsWith('jade') ? 5 : 1;
      await page.evaluate((hash) => (location.hash = hash), `#build-${id}-${n}`);
      const img = page.locator(`.open-photo img[src$="/${id}-${n}.webp"]`);
      await img.waitFor();
      await img.evaluate((el) => el.decode());
      assert.equal(await page.innerText('#reader .model'), g.board);
      if (n === 5) assert.equal(await page.textContent('.jade-command code'), g.chapters[1].steps[0]);
      await fits();
    }
    await open('nodes', lang, '#node-software');
    await page.locator('.node-list').waitFor();
    assert.equal(await page.locator('.node-list details').count(), 4);
    await fits();
  }
  assert.deepEqual(videos, []);
  await open('signers', 'en', '#boards');
  for (const [key, id] of [
    ['ws-s3-2', 'jade'],
    ['ws-s3-35', 'jade-35'],
  ]) {
    const link = page.locator(`[data-board="${key}"] .board-guides a`);
    assert.equal(await link.getAttribute('href'), `#build-${id}-1`);
  }
  assert.equal(await page.locator('[data-board="ws-s3-35b"] .board-guides a').count(), 0);
  await open('signers', 'en', '#build-jade-35-2');
  const key = 'diy:v1:jade-35',
    stored = () => page.evaluate((k) => localStorage.getItem(k), key);
  await page.check('[data-tick="s2"]');
  assert.equal(await stored(), null);
  await page.check('.opt');
  assert.equal(JSON.parse(await stored()).last, 2);
  await page.reload();
  await page.locator('.opt').waitFor();
  assert(await page.isChecked('[data-tick="s2"]'));
  await page.click('.clear');
  assert.equal(await stored(), null);
  await page.click('.watch');
  await page.waitForFunction(() => document.querySelector('video')?.currentTime > 5);
  await page.evaluate(() => document.querySelector('video').pause());
  await page.selectOption('.cc select', 'ja');
  await page.waitForFunction(() =>
    Array.from(document.querySelector('video').textTracks).some(
      (t) => t.language === 'ja' && t.mode === 'hidden' && t.cues?.length === 4,
    ),
  );
  await page.click('.watch');
  await page.locator('.open-photo').waitFor();
  assert(page.url().endsWith('#build-jade-35-2'));
  assert.deepEqual([...new Set(videos)], [site + 'media/clips/jade-35-1.mp4']);
  assert.deepEqual(errors, []);
  console.log(
    'Passed',
    languages.length,
    'languages,',
    Object.keys(guides).length,
    'builds, node directory, board links, progress and on-demand playback.',
  );
}
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  try {
    await check(browser);
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
