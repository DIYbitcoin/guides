# 📚 DIYbitcoin guides

Build Bitcoin hardware with illustrated instructions in eight languages.

🌐 Read them as a website: <https://diybitcoin.github.io/guides/>

- 📟 [DIY signers](signers/) has a board catalogue and 13 illustrated walkthroughs for 9 projects. The two Jade DIY guides use Waveshare ESP32-S3 2″ and 3.5″ touchscreens.
- 🖥️ [Run your own bitcoin node](nodes/) covers ODROID-M1 and points to official installation guides for other setups.
- 💳 [Flashing javacards](javacards/): Satochip, Satodime, SeedKeeper or
  Keycard on a J3H145 card
- 🧰 [Useful tools](tools/): free tools for your node and signer, explained simply
- 🤝 [Contribute](contribute/): open source DIY and bitcoin projects to contribute to
- 📡 [Off-grid](off-grid/): send a signed bitcoin transaction with no
  internet, by radio, with btc-offgrid and two Meshtastic radios

Website icon: 🦾 from [Twemoji](https://github.com/jdecked/twemoji),
licensed [CC-BY 4.0](https://creativecommons.org/licenses/by/4.0/).


## Local preview and guide maintenance

From the project root, run `node media/source/preview.cjs` and open the address it prints. This local server supports byte ranges so each clip can start at the selected step. The site uses local JSON and Markdown requests. Opening the HTML file directly skips the web server.

[Visual guide inventory](media/GUIDE-COVERAGE.md) lists the projects, source documentation, clips, timing and testing limits. Each build has a stable ID across the eight `signers/walkthroughs*.json` files. The reader and subtitle generator share the same text. Keep the chapter and step order aligned when editing translations.

- Run `node media/source/check.cjs` to check the guide inventory, timing, subtitle content and referenced assets. Set `FFMPEG` to the FFmpeg executable for video decoding checks.
- With the preview running, run `node media/source/browser-check.cjs` to check all languages, direct board links, optional progress and playback. This check requires Playwright and a Chromium browser with H.264 support. Set `CHROMIUM_PATH` to use an installed browser.
- To render a change, use Node with `@napi-rs/canvas`, `sharp` and FFmpeg with libx264. The reference render uses Menlo. Run `node media/source/walkthroughs.cjs media` to produce chapter clips and stills, then `node media/source/walkthroughs.cjs media --captions` to package the eight subtitle tracks. Run `node media/source/previews.cjs` to refresh the board thumbnails. Both walkthrough commands can take a build ID at the end to update just that build. Regenerate the inventory with `node media/source/check.cjs --inventory`.
- The separate workshop and ODROID clips use `media/source/render.cjs`. Keep those stills available when rendering the related workshop chapters. [Image licenses](media/hardware/SOURCES.md) and [credits](media/CREDITS.txt) travel with these assets.
