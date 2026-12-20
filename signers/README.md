# 📟 DIY signers

Open source bitcoin signing devices you build yourself.

<a id="builds"></a>

### All DIY signers

Every open source DIY signer and how to build it.

- **Krux** · K210 boards · [Install with Krux-Installer](https://selfcustody.github.io/krux/getting-started/installing/from-gui/) · [ESP32-P4 port](https://github.com/kkdao/krux/tree/p4/port) *Unofficial. Test funds only.*
- **Jade DIY** · ESP32 and ESP32-S3 boards · [Pick a board and build it](https://github.com/Blockstream/Jade/tree/master/diy) · [Wiring example](https://github.com/Blockstream/Jade/blob/master/diy/esp32-wrover-cam/README.md)
- **SeedSigner** · Raspberry Pi Zero · [Parts list and install](https://github.com/SeedSigner/seedsigner#shopping-list) · [ESP32-P4 port](https://github.com/kdmukai/seedsigner-micropython-builder) *Test funds only.*
- **ShieldSigner** · Raspberry Pi or Luckfox Pico · [Assembly options](https://github.com/3rdIteration/seedsigner/blob/dev/docs/hardware.md) · [Shopping list](https://github.com/3rdIteration/seedsigner/blob/dev/docs/shopping_list.md)
- **Specter-DIY** · Discovery board, no longer sold · [ESP32-P4 port](https://github.com/sandman21vs/specter-diy/tree/esp32-p4-port) *Unofficial. Test funds only.*
- **Satochip-DIY** · Javacard · [Illustrated guide](../javacards/) · [Install the applet](https://github.com/3rdIteration/Satochip-DIY#flashing-applets-to-javacards)
- **Kern** · ESP32-P4 touch boards · [Flash the Waveshare 3.5 inch](#workshop)
- **KISS Signer** · ESP32-P4 touch boards · [Flash the Waveshare 3.5 inch](#workshop)

### Flash the Waveshare 3.5 inch board

Put Kern, KISS Signer or SeedSigner on the workshop board.

- [Before you start](#workshop)
- [Kern](#kern) · [KISS Signer](#kiss) · [SeedSigner](#seedsigner)
- [Install the battery](#battery) · [Troubleshooting](#troubleshooting)

## 📟 Every signer and its boards

| Signer | Boards | Chip | ESP32-P4 |
|---|---|---|---|
| Krux | M5StickV, Maix Amigo, Maix Dock, Maix Cube, Yahboom, WonderMV, TZT, Embed Fire, WonderK PRO | K210 | [ESP32-P4 port](https://github.com/kkdao/krux/tree/p4/port), Waveshare 3.5″ and Guition 4.3″, v1.x chips. Not from the Krux team. Test funds only. |
| Jade | TTGO T-Display, M5Stack, ESP32-CAM, Waveshare boards and more | ESP32, ESP32-S3 | |
| SeedSigner | Raspberry Pi Zero | Raspberry Pi | [Experimental port](#seedsigner), Waveshare 4.3″, Guition 4.3″ and Waveshare 3.5″. Test funds only. |
| ShieldSigner | Raspberry Pi Zero, Luckfox Pico | Raspberry Pi, Rockchip | |
| Specter-DIY | STM32F469 discovery board, no longer sold | STM32 | [ESP32-P4 port](https://github.com/sandman21vs/specter-diy/tree/esp32-p4-port), Waveshare 4.3″, v1.x and v3.x chips. Not from the Specter team. Test funds only. |
| Satochip-DIY | J3H145 or J3R180 javacard | Smartcard | |
| Kern | Waveshare ESP32-P4 touch boards and ESP32-P4-Pico, Elecrow CrowPanel, Guition 4.3 inch | ESP32-P4 | [Waveshare 3.5″ · v1.x / v3.x](#kern) |
| KISS Signer | Guition 4.3 inch, Waveshare 3.5 inch, Guition 7 inch | ESP32-P4 | [Waveshare 3.5″ · v1.x](#kiss) |

## 💬 Code and help chats

The 🦾 DIYbitcoin chat, [t.me/DIYbitcoin](https://t.me/DIYbitcoin),
takes questions about any of these signers. Each signer's own chat is
in the table below.

| Signer | Code | Telegram |
|---|---|---|
| Krux | [selfcustody/krux](https://github.com/selfcustody/krux) · [ESP32-P4 · Unofficial port](https://github.com/kkdao/krux/tree/p4/port) | [t.me/KruxDIY](https://t.me/KruxDIY) |
| Jade | [Blockstream/Jade](https://github.com/Blockstream/Jade) | Several Blockstream employees are in the [DIYbitcoin chat](https://t.me/DIYbitcoin) |
| SeedSigner | [SeedSigner/seedsigner](https://github.com/SeedSigner/seedsigner) · [ESP32-P4 · Experimental port](https://github.com/kdmukai/seedsigner-micropython-builder) | [SeedSigner chat](https://t.me/joinchat/GHNuc_nhNQjLPWsS) |
| ShieldSigner | [3rdIteration/seedsigner](https://github.com/3rdIteration/seedsigner) | [ShieldSigner chat](https://t.me/+mp3CIjCQuk0yMjUx) |
| Specter-DIY | [cryptoadvance/specter-diy](https://github.com/cryptoadvance/specter-diy) · [ESP32-P4 · Unofficial port](https://github.com/sandman21vs/specter-diy/tree/esp32-p4-port) | [Specter-DIY chat](https://t.me/+VEinVSYkW5TUl5Ai) |
| Satochip-DIY | [3rdIteration/Satochip-DIY](https://github.com/3rdIteration/Satochip-DIY) | [Satochip_DIY chat](https://t.me/+mp3CIjCQuk0yMjUx) |
| Kern | [odudex/Kern](https://github.com/odudex/Kern) | [t.me/kern_custody](https://t.me/kern_custody) |
| KISS Signer | [DIYbitcoin/kiss-signer](https://github.com/DIYbitcoin/kiss-signer) | [t.me/KISS_signer](https://t.me/KISS_signer) |

## 🎮 Try it before you buy

Play with each signer's screens on your computer before buying a
board. Only KISS Signer runs in the browser; the others install on
your computer, and some need build tools.

| Signer | Simulator | Runs on |
|---|---|---|
| Krux | [Krux device simulator](https://github.com/selfcustody/krux#run-the-device-simulator) | Your computer |
| Jade | [Jade emulator](https://github.com/Blockstream/Jade#emulatorvirtualizer-qemu-in-docker) | Your computer, in Docker |
| SeedSigner | [SeedSigner emulator](https://github.com/enteropositivo/seedsigner-emulator), a community project | Your computer |
| ShieldSigner | [Desktop simulation guide](https://github.com/3rdIteration/seedsigner/blob/dev/docs/desktop_simulation.md) | Your computer |
| Specter-DIY | [Specter-DIY simulator](https://github.com/cryptoadvance/specter-diy/blob/master/docs/simulator.md) | Your computer (Linux or macOS) |
| Satochip-DIY | None: it's a card with no screen | |
| Kern | [Kern desktop simulator](https://github.com/odudex/Kern#desktop-simulator) | Your computer |
| KISS Signer | [KISS Signer simulator](https://diybitcoin.github.io/kiss-signer/sim/) | Your browser |

## 🛒 Where to buy

Where each project says to buy its boards. KISS Signer's README names
its boards without a store, so its row lists where they are sold.

| Signer | Where to buy |
|---|---|
| Krux | [Krux parts list](https://selfcustody.github.io/krux/parts/) |
| Jade | [Jade DIY hardware guide](https://github.com/Blockstream/Jade/tree/master/diy) |
| SeedSigner | Raspberry Pi Zero: [SeedSigner shopping list](https://github.com/SeedSigner/seedsigner#shopping-list). ESP32-P4: [board list with store links](https://github.com/kdmukai/seedsigner-micropython-builder#readme) |
| ShieldSigner | [ShieldSigner shopping list](https://github.com/3rdIteration/seedsigner/blob/dev/docs/shopping_list.md) |
| Specter-DIY | The STM32F469 discovery board is no longer sold. ESP32-P4 port, the [Waveshare 4.3 inch board](https://www.waveshare.com/esp32-p4-wifi6-touch-lcd-4.3.htm) |
| Satochip-DIY | [Satochip-DIY where to buy](https://github.com/3rdIteration/Satochip-DIY#where-to-buy) |
| Kern | [Kern hardware list](https://github.com/odudex/Kern#hardware), with a store link for each board |
| KISS Signer | Waveshare 3.5 inch: [Waveshare's store](https://www.waveshare.com/esp32-p4-wifi6-touch-lcd-3.5.htm) or a [Waveshare distributor](https://www.waveshare.com/distributors) in your country. Guition 4.3 inch and 7 inch: search AliExpress for [JC4880P443C](https://www.aliexpress.com/w/wholesale-JC4880P443C.html) or [JC1060P470C](https://www.aliexpress.com/w/wholesale-JC1060P470C.html), or Amazon in your country for the same model numbers |

<a id="workshop"></a>

## 🛠️ Workshop: Waveshare 3.5 inch board

A signer is a small offline device that holds your bitcoin keys and signs
transactions, so your keys never touch a computer or phone. This guide
installs ("flashes") an open source signer onto the
[Waveshare ESP32-P4-WIFI6-Touch-LCD-3.5](https://www.waveshare.com/esp32-p4-wifi6-touch-lcd-3.5.htm),
a 3.5 inch touchscreen board with a camera and a microSD slot. No soldering.

📷 **How you use it:** the signer never connects to the internet. You
pair it with a wallet app like Sparrow by scanning QR codes with its
camera, and sign transactions the same way.

**Already have a workshop board?** Turn it on before flashing. Check what is installed. If it already runs the signer you want, skip flashing. If you’re unsure, ask the workshop organiser before changing anything.

- **KISS Signer** starts with the decoy game **FRUIT ISLAND**. Draw `KISS` on the game’s menu to reveal the signer.
- **Kern** shows its logo, possibly a PIN prompt or **Kern is R&D**, then the **KERN** menu.
- **SeedSigner** shows its logo, then **Scan / Seeds / Tools / Settings**.

These screens help identify the app. They can’t prove the firmware is genuine or tell you the chip revision.

⚠️ **Flashing replaces the installed firmware and may erase data. Use test data only. Never enter real keys or seed words, or use real funds.**

### 🧰 What you need

- 📟 The Waveshare 3.5 inch board
- 🔌 A USB-C data cable. For KISS Signer, use USB-C at both ends.
- 💻 A computer: a Mac, Linux or Windows one for SeedSigner; any computer with
  **Chrome** or **Brave** for Kern and KISS Signer

### 👉 Pick your signer

Follow just one path. [Check the chip revision](#ss-chip) if you don’t know it.

- 🌐 **[Kern](#kern)** uses an automatically generated research build (CI) on unlocked **v1.x** or **v3.x** boards. If you plan to switch signers, leave **Secure Boot** off. Locking is irreversible.
- 🌐 **[KISS Signer](#kiss)** uses a release for **v1.x only**. Stop if the revision is unknown or **v3.x**. The separate v3.x test builds are unsigned.
- 💻 **[Experimental SeedSigner](#seedsigner)** is kdmukai’s MicroPython port for this 3.5-inch board. It’s separate from the official Raspberry Pi software.

<a id="kern"></a>

## 🌐 Kern

You need **Chrome** or **Brave**. Safari and Firefox can't flash.

⚠️ Use the research **Latest CI Build** only on an unlocked practice board. Don’t enable **Secure Boot** if you want to change signers later. The lock is permanent.

1. Plug the USB-C cable into the port on the board marked **UART**, and
   the other end into your computer.

   🐧 **On Linux**, do the [Linux step](#linux-kern) below first.

2. Open the [Kern web flasher](https://odudex.github.io/Kern/flash/).
3. Leave **📦 Latest CI Build** selected.
4. Under **Board**, pick **Waveshare ESP32-P4 3.5" (320×480 SPI)**. The
   list starts on a different board, so check this one.
5. Click **🔌 Connect**. A small window opens: pick your board in it
   (🍎 its name has `usbmodem` in it, 🐧 `ttyACM`,
   🪟 `COM`), then click
   **Connect**.

   ✅ The black box under the buttons prints `Connected to: ESP32-P4`.
   The flasher reads your chip and picks the v1.x or v3.x build itself.

6. Click **⚡ Flash** and wait, without unplugging.

   ✅ It prints `Device reset. Flash successful! ✓`.

7. Unplug the board, wait 3 seconds, plug it back in.

   ✅ Kern starts on the board. 🎉

<details id="linux-kern">
<summary><b>🐧 Linux step: let the browser talk to the board</b></summary>

1. Open the **Terminal**: press **Ctrl + Alt + T**.
2. Run:

   ```bash
   sudo usermod -aG dialout $USER
   ```

   🔒 It asks for your computer's password. Nothing shows while you type;
   that's normal, just type it and press **Enter**.

3. **Log out of your computer and log back in**, then go back to step 2
   above.

</details>

📦 The [Kern 0.0.23 prerelease](https://github.com/odudex/Kern/releases/tag/0.0.23) includes 3.5-inch builds for both **v1.x** and **v3.x**. The steps above use the CI build.

Next: [🔋 install the battery](#battery), or
[🩺 troubleshooting](#troubleshooting) if something went wrong.

<a id="kiss"></a>

## 🌐 KISS Signer

You need **Chrome** or **Brave**. Safari and Firefox can't flash.

⚠️ This installer supports only **v1.x** chips. Flashing erases the
device. Use an empty practice board with no funds at risk.

1. Use a **USB-C to USB-C data cable**. Plug one end into the port
   marked **UART** and the other into your computer.

   🐧 **On Linux**, do the [Linux step](#linux-kiss) below first.

   [Check your chip revision](#ss-chip), then return here. Stop if
   you see **v3.x** or can’t confirm **v1.x**.

2. Open the [KISS Signer install page](https://diybitcoin.github.io/kiss-signer/).
3. Under **Which board is it?**, pick **Waveshare 3.5in**.
4. Tick the box **This erases the device. I'm starting with keys that
   hold nothing.**
5. Click **Connect and install**. A small window opens: pick your board in
   it (🍎 its name has `usbmodem` in it, 🐧 `ttyACM`,
   🪟 `COM`), then click
   **Connect**.
6. In the next window, click **Install KISS Signer (Waveshare 3.5in)**.
   Tick **Erase device**, click **Next**, then click **Install**. Wait,
   without unplugging.

   ✅ It says **Installation complete!**

7. Unplug the board, wait 3 seconds, plug it back in.

   ✅ The board starts on **FRUIT ISLAND**, the game KISS Signer shows
   first. 🎉

8. If the screen stays black, **stop**. A blank screen doesn't tell you
   which chip you have. [Check the revision](#ss-chip) and see
   [troubleshooting](#troubleshooting) before trying again.

⚠️ Separate test builds for **v3.x** exist. They are unsigned and are
outside this guide.

<details id="linux-kiss">
<summary><b>🐧 Linux step: let the browser talk to the board</b></summary>

1. Open the **Terminal**: press **Ctrl + Alt + T**.
2. Run:

   ```bash
   sudo usermod -aG dialout $USER
   ```

   🔒 It asks for your computer's password. Nothing shows while you type;
   that's normal, just type it and press **Enter**.

3. **Log out and log back in**, then [check your chip revision](#ss-chip).
   Return to step 2 only if you confirm **v1.x**.

</details>

Next: [🔋 install the battery](#battery), or
[🩺 troubleshooting](#troubleshooting) if something went wrong.

<a id="seedsigner"></a>

## 💻 SeedSigner 1: prepare your computer for the experimental port

This is [kdmukai’s experimental MicroPython port](https://github.com/kdmukai/seedsigner-micropython-builder) for the Waveshare 3.5-inch board. Use test data only. The official Raspberry Pi version uses different software.

Run the commands in the **Terminal** with `esptool`, the chip maker’s tool. Use the **copy** button, paste each command and press **Enter**.

<details>
<summary><b>🍎 I'm on a Mac</b></summary>

1. Open the **Terminal**: press **Cmd + Space**, type `Terminal`, press
   **Enter**.

2. Install **Homebrew**, the Mac app installer for the Terminal. Skip
   this if you already have it (`brew --version` prints a version).

   ```bash
   /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
   ```

   🔒 It asks for your Mac's password. Nothing shows while you type;
   that's normal, just type it and press **Enter**.

   ⚠️ When it finishes, it prints **Next steps** with two or three
   commands. Copy and run those too, or the Mac won't find `brew`.

3. Install esptool:

   ```bash
   brew install esptool
   ```

</details>

<details>
<summary><b>🐧 I'm on Linux</b></summary>

1. Open the **Terminal**: press **Ctrl + Alt + T**.

2. Let your user talk to the board:

   ```bash
   sudo usermod -aG dialout $USER
   ```

   🔒 It asks for your computer's password. Nothing shows while you type;
   that's normal, just type it and press **Enter**.

3. Install `esptool` and `unzip`, one line at a time:

   ```bash
   sudo apt update
   ```

   ```bash
   sudo apt install pipx unzip
   ```

   ```bash
   pipx install esptool
   ```

   ```bash
   pipx ensurepath
   ```

4. **Log out of your computer and log back in**, then open the Terminal
   again.

</details>

<details>
<summary><b>🪟 I'm on Windows</b></summary>

1. Open **PowerShell**: press the **Windows key**, type `powershell`,
   press **Enter**.

2. Check you have Python:

   ```powershell
   py --version
   ```

   If it fails, install Python from
   [python.org](https://www.python.org/downloads/), then close
   PowerShell and open it again.

3. Install esptool:

   ```powershell
   py -m pip install --upgrade esptool
   ```

</details>

✅ Check esptool works:

🍎 Mac, 🐧 Linux:

```bash
esptool version
```

🪟 Windows:

```powershell
py -m esptool version
```

It must print **5.3 or newer**. An older one can't flash the newer chips:
🍎 `brew upgrade esptool`, 🐧 `pipx upgrade esptool`,
🪟 `py -m pip install --upgrade esptool`.

Next: [SeedSigner 2: plug in and check your chip](#ss-chip).

<a id="ss-chip"></a>

## 💻 SeedSigner 2: plug in and check your chip

The board ships with one of two versions of its chip, **v1.x** on older
boards or **v3.x** on newer ones, and each needs its own SeedSigner
build. This page tells you which one you have.

1. Plug the USB-C cable into the port on the board marked **UART**, and
   the other end into your computer.

2. Run the line for your computer:

   🍎 Mac:

   ```bash
   esptool -p $(ls /dev/cu.usbmodem* | head -n 1) chip-id
   ```

   🐧 Linux:

   ```bash
   esptool -p $(ls /dev/ttyACM* | head -n 1) chip-id
   ```

   🪟 Windows:

   ```powershell
   py -m esptool chip-id
   ```

3. Find the line that says `ESP32-P4 (revision ...)`:

   - `revision v1.3` or any **v1**: you have a **v1.x** chip.
   - `revision v3.0`, `v3.2` or any **v3**: you have a **v3.x** chip.

   Write it down: the next page asks for it.

Next: [SeedSigner 3: download the build for your chip](#ss-download).

<a id="ss-download"></a>

## 💻 SeedSigner 3: choose the experimental build for your chip

Use the revision you found in SeedSigner 2. For **v1.x**, use the DIYbitcoin archive with the touch fix. For **v3.x**, use the 3.5-inch build from kdmukai’s MicroPython builder. Stop if you’re unsure.

<details open>
<summary><b>1️⃣ My chip is v1.x</b></summary>

Click to download
[seedsigner-waveshare-p4-35-pre-rev3-touchfix.zip](https://github.com/DIYbitcoin/guides/releases/download/seedsigner-p4-35-touchfix/seedsigner-waveshare-p4-35-pre-rev3-touchfix.zip)
into your **Downloads** folder.

It includes a **touch fix** so swipes scroll through menus instead of
pressing a button. The fix is still an
[open pull request](https://github.com/kdmukai/esp-board-common/pull/21),
not yet part of SeedSigner. Tested on a v1.3 board.

SHA256 of the zip:
`d372f345a1895f2e90ed5d86cf473136bd69948ec2384de7c8dd9313eea169e5`

</details>

<details open>
<summary><b>3️⃣ My chip is v3.x</b></summary>

Keith's builds come from GitHub, and you need a free GitHub account to
download them.

1. Sign in at [github.com/login](https://github.com/login), or make an
   account there first.
2. Open
   [the latest experimental builds from kdmukai](https://github.com/kdmukai/seedsigner-micropython-builder/actions/workflows/build-firmware.yml?query=branch%3Amain+is%3Asuccess).
3. Click the **top** build in the list, which is the newest.
4. Scroll down to **Artifacts** and click
   **flashable-dist-waveshare-esp32-p4-35** to download it into your
   **Downloads** folder.

   ⚠️ Make sure the name ends in **35**. The `43` ones are for the 4.3
   inch board, and the file on Keith's Releases page is the 4.3 inch one
   too. Neither starts on this board.

</details>

Next: [SeedSigner 4: unzip and flash](#ss-flash).

<a id="ss-flash"></a>

## 💻 SeedSigner 4: unzip and flash

1. Keep the board plugged into the **UART** port. Run the **one** line for
   your computer and chip. It goes to your Downloads folder, unzips the
   build (or uses the folder if your browser already unzipped it) and
   flashes it.

   🍎 Mac, v1.x chip:

   ```bash
   cd ~/Downloads && { [ -f seedsigner-waveshare-p4-35-pre-rev3-touchfix.zip ] && unzip -oq seedsigner-waveshare-p4-35-pre-rev3-touchfix.zip; cd seedsigner-waveshare-p4-35-pre-rev3-touchfix; } && esptool --chip esp32p4 -p $(ls /dev/cu.usbmodem* | head -n 1) write-flash @flash_args
   ```

   🍎 Mac, v3.x chip:

   ```bash
   cd ~/Downloads && { [ -f flashable-dist-waveshare-esp32-p4-35.zip ] && unzip -oq flashable-dist-waveshare-esp32-p4-35.zip -d flashable-dist-waveshare-esp32-p4-35; cd flashable-dist-waveshare-esp32-p4-35; } && esptool --chip esp32p4 -p $(ls /dev/cu.usbmodem* | head -n 1) write-flash @flash_args
   ```

   🐧 Linux, v1.x chip:

   ```bash
   cd ~/Downloads && { [ -f seedsigner-waveshare-p4-35-pre-rev3-touchfix.zip ] && unzip -oq seedsigner-waveshare-p4-35-pre-rev3-touchfix.zip; cd seedsigner-waveshare-p4-35-pre-rev3-touchfix; } && esptool --chip esp32p4 -p $(ls /dev/ttyACM* | head -n 1) write-flash @flash_args
   ```

   🐧 Linux, v3.x chip:

   ```bash
   cd ~/Downloads && { [ -f flashable-dist-waveshare-esp32-p4-35.zip ] && unzip -oq flashable-dist-waveshare-esp32-p4-35.zip -d flashable-dist-waveshare-esp32-p4-35; cd flashable-dist-waveshare-esp32-p4-35; } && esptool --chip esp32p4 -p $(ls /dev/ttyACM* | head -n 1) write-flash @flash_args
   ```

   🪟 Windows, v1.x chip:

   ```powershell
   cd ~\Downloads; Expand-Archive -Force seedsigner-waveshare-p4-35-pre-rev3-touchfix.zip .; cd seedsigner-waveshare-p4-35-pre-rev3-touchfix; py -m esptool --chip esp32p4 write-flash "@flash_args"
   ```

   🪟 Windows, v3.x chip:

   ```powershell
   cd ~\Downloads; Expand-Archive -Force flashable-dist-waveshare-esp32-p4-35.zip; cd flashable-dist-waveshare-esp32-p4-35; py -m esptool --chip esp32p4 write-flash "@flash_args"
   ```

   It takes about 4 minutes, so don't unplug the board. A few
   `Deprecated` warnings at the start are harmless.

   ✅ When it finishes, the board restarts into SeedSigner. 🎉

2. Try it with test data: open [testqrs.com](https://testqrs.com) on
   your computer and point the board's camera at its QR codes. Its seed
   words are public, so use them only for practice.

Next: [🔋 install the battery](#battery), or
[🩺 troubleshooting](#troubleshooting) if something went wrong.

<a id="battery"></a>

## 🔋 Install the battery

For the enclosed Waveshare 3.5″ model, use the matching 3.7 V battery and a small screwdriver. The photo shows the battery socket at the bottom right.

1. Turn off the board and unplug USB. Remove the four screw covers on the back.
2. Undo the four screws. Lift the back gently. The speaker wire is still attached.
3. Find the battery socket near the corner of the board. Leave the speaker plug in place.
4. Line up the supplied battery plug with the socket. Press it in gently. Never force it.
5. Check that the plug is fully seated. Keep both wires clear of the case edges.
6. Refit the back and screws. Press PWR and check that the screen turns on.

![Waveshare 3.5 inch board with the case open and the battery plugged in](images/battery.jpg)

<a id="troubleshooting"></a>

## 🩺 Troubleshooting

| You see | What to do |
|---|---|
| The browser window lists no board to pick | Use **Chrome** or **Brave**, the **UART** port and a data cable. 🐧 Do the Linux step on the [Kern](#linux-kern) or [KISS Signer](#linux-kiss) page. |
| `port is busy` or `could not open port` | Close the browser flasher tab and any other Terminal using the board, then try again. |
| 🍎 `no matches found: /dev/cu.usbmodem*` or 🐧 `No such file or directory` | The computer doesn't see the board: use the **UART** port and a cable you know carries data. |
| 🪟 No board in the browser window, or esptool finds no board | Open **Device Manager** and look under **Ports (COM & LPT)**. If no new port appears when you plug the board in, install WCH's CH343 driver, the `CH343SER` package from wch-ic.com. |
| 🐧 `Permission denied`, or the browser can't open the board | Do the Linux step, including logging out and back in. |
| `Failed to connect` | Close anything else using the board, unplug it, plug it back in and try again. |
| 🍎 `brew: command not found` | Run the **Next steps** commands Homebrew printed when it finished installing. |
| 🐧 `esptool: command not found` | Log out and back in, then open a new Terminal. |
| `requires chip revision in range` | The build doesn't match your chip: redo [SeedSigner 2](#ss-chip) and download the other build. |
| `cd: no such file or directory: …` or `cd: …: No such file or directory` | The build isn't in your Downloads folder, or it's the other chip's build: redo [SeedSigner 3](#ss-download). |
| Nothing on screen after flashing | Unplug, wait 3 seconds, plug back in. Check the build matches your chip. |
| `esptool` can't flash the chip | It must be 5.3 or newer: 🍎 `brew upgrade esptool`, 🐧 `pipx upgrade esptool`, 🪟 `py -m pip install --upgrade esptool`. |

## 🙏 Credits

- [Kern](https://github.com/odudex/Kern) by odudex.
- [SeedSigner · Experimental port (ESP32-P4)](https://github.com/kdmukai/seedsigner-micropython-builder) by kdmukai.
- [KISS Signer](https://github.com/DIYbitcoin/kiss-signer) by DIYbitcoin.
