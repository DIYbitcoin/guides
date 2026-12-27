/* Small thumbnails for the build list. Keep the full reference off the critical path. */
const sharp = require('sharp');
const path = require('node:path');
const { mkdirSync } = require('node:fs');
const refs = {
  'seedsigner-pi': 'pi-home',
  krux: 'krux-logo',
  jade: 'jade-2',
  'jade-35': 'jade-35',
  shieldsigner: 'shield-sec1210',
  satochip: 'usb-smartcard',
  specter: 'specter-scanner',
  'kiss-fw': 'kiss-fruit-island',
  'kern-fw': 'kern-login',
  'krux-p4': 'krux-p4-start',
  'seedsigner-p4': 'pi-logo',
  'specter-p4': 'specter-p4-connect',
  picosigner: 'picosigner-device',
};
async function run() {
  const dir = path.resolve(__dirname, '../previews');
  mkdirSync(dir, { recursive: true });
  for (const [id, ref] of Object.entries(refs)) {
    const preview = sharp(path.resolve(__dirname, '../hardware/' + ref + '.webp'));
    const photo = ['pi-home', 'usb-smartcard', 'picosigner-device', 'specter-p4-connect'].includes(ref);
    await preview
      .resize(112, 96, { fit: photo ? 'cover' : 'contain', background: '#08120b' })
      .webp({ quality: 75 })
      .toFile(path.join(dir, id + '.webp'));
  }
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
