# 📟 DIY 签名器

自己动手制作的开源比特币签名器。

<a id="builds"></a>

### 所有 DIY 签名器

每一个开源 DIY 签名器，以及它的制作方法。

- **Krux** · K210 开发板 · [用 Krux-Installer 安装](https://selfcustody.github.io/krux/getting-started/installing/from-gui/) · [ESP32-P4 移植版](https://github.com/kkdao/krux/tree/p4/port) *非官方。仅限测试资金。*
- **Jade DIY** · ESP32 和 ESP32-S3 开发板 · [选一块开发板并制作](https://github.com/Blockstream/Jade/tree/master/diy) · [接线示例](https://github.com/Blockstream/Jade/blob/master/diy/esp32-wrover-cam/README.md)
- **SeedSigner** · Raspberry Pi Zero · [零件清单和安装](https://github.com/SeedSigner/seedsigner#shopping-list) · [ESP32-P4 移植版](https://github.com/kdmukai/seedsigner-micropython-builder) *仅限测试资金。*
- **ShieldSigner** · Raspberry Pi 或 Luckfox Pico · [组装方案](https://github.com/3rdIteration/seedsigner/blob/dev/docs/hardware.md) · [购物清单](https://github.com/3rdIteration/seedsigner/blob/dev/docs/shopping_list.md)
- **Specter-DIY** · Discovery 开发板，已停售 · [ESP32-P4 移植版](https://github.com/sandman21vs/specter-diy/tree/esp32-p4-port) *非官方。仅限测试资金。*
- **Satochip-DIY** · Javacard · [图文指南](../javacards/) · [安装小程序](https://github.com/3rdIteration/Satochip-DIY#flashing-applets-to-javacards)
- **Kern** · ESP32-P4 触摸屏开发板 · [刷写 Waveshare 3.5 英寸](#workshop)
- **KISS Signer** · ESP32-P4 触摸屏开发板 · [刷写 Waveshare 3.5 英寸](#workshop)

### 刷写 Waveshare 3.5 英寸开发板

把 Kern、KISS Signer 或 SeedSigner 刷到工作坊的开发板上。

- [开始之前](#workshop)
- [Kern](#kern) · [KISS Signer](#kiss) · [SeedSigner](#seedsigner)
- [安装电池](#battery) · [故障排除](#troubleshooting)

## 📟 每个签名器和它的开发板

| 签名器 | 开发板 | 芯片 | ESP32-P4 |
|---|---|---|---|
| Krux | M5StickV、Maix Amigo、Maix Dock、Maix Cube、Yahboom、WonderMV、TZT、Embed Fire、WonderK PRO | K210 | [ESP32-P4 移植版](https://github.com/kkdao/krux/tree/p4/port)，Waveshare 3.5″ 和 Guition 4.3″，v1.x 芯片。并非 Krux 团队出品。仅限测试资金。 |
| Jade | TTGO T-Display、M5Stack、ESP32-CAM、Waveshare 开发板等 | ESP32、ESP32-S3 | |
| SeedSigner | Raspberry Pi Zero | Raspberry Pi | [实验性移植版](#seedsigner)，Waveshare 4.3″、Guition 4.3″ 和 Waveshare 3.5″。仅限测试资金。 |
| ShieldSigner | Raspberry Pi Zero、Luckfox Pico | Raspberry Pi、Rockchip | |
| Specter-DIY | STM32F469 Discovery 开发板，已停售 | STM32 | [ESP32-P4 移植版](https://github.com/sandman21vs/specter-diy/tree/esp32-p4-port)，Waveshare 4.3″，v1.x 和 v3.x 芯片。并非 Specter 团队出品。仅限测试资金。 |
| Satochip-DIY | J3H145 或 J3R180 javacard | 智能卡 | |
| Kern | Waveshare ESP32-P4 触摸屏开发板和 ESP32-P4-Pico、Elecrow CrowPanel、Guition 4.3 英寸 | ESP32-P4 | [Waveshare 3.5″ · v1.x / v3.x](#kern) |
| KISS Signer | Guition 4.3 英寸、Waveshare 3.5 英寸、Guition 7 英寸 | ESP32-P4 | [Waveshare 3.5″ · v1.x](#kiss) |

## 💬 代码和交流群

🦾 DIYbitcoin 群 [t.me/DIYbitcoin](https://t.me/DIYbitcoin)
欢迎关于这些签名器的任何问题。每个签名器自己的群在下面的表格里。

| 签名器 | 代码 | Telegram |
|---|---|---|
| Krux | [selfcustody/krux](https://github.com/selfcustody/krux) · [ESP32-P4 · 非官方移植版](https://github.com/kkdao/krux/tree/p4/port) | [t.me/KruxDIY](https://t.me/KruxDIY) |
| Jade | [Blockstream/Jade](https://github.com/Blockstream/Jade) | 有几位 Blockstream 员工在 [DIYbitcoin 群](https://t.me/DIYbitcoin)里 |
| SeedSigner | [SeedSigner/seedsigner](https://github.com/SeedSigner/seedsigner) · [ESP32-P4 · 实验性移植版](https://github.com/kdmukai/seedsigner-micropython-builder) | [SeedSigner 群](https://t.me/joinchat/GHNuc_nhNQjLPWsS) |
| ShieldSigner | [3rdIteration/seedsigner](https://github.com/3rdIteration/seedsigner) | [ShieldSigner 群](https://t.me/+mp3CIjCQuk0yMjUx) |
| Specter-DIY | [cryptoadvance/specter-diy](https://github.com/cryptoadvance/specter-diy) · [ESP32-P4 · 非官方移植版](https://github.com/sandman21vs/specter-diy/tree/esp32-p4-port) | [Specter-DIY 群](https://t.me/+VEinVSYkW5TUl5Ai) |
| Satochip-DIY | [3rdIteration/Satochip-DIY](https://github.com/3rdIteration/Satochip-DIY) | [Satochip_DIY 群](https://t.me/+mp3CIjCQuk0yMjUx) |
| Kern | [odudex/Kern](https://github.com/odudex/Kern) | [t.me/kern_custody](https://t.me/kern_custody) |
| KISS Signer | [DIYbitcoin/kiss-signer](https://github.com/DIYbitcoin/kiss-signer) | [t.me/KISS_signer](https://t.me/KISS_signer) |

## 🎮 买之前先试试

在买开发板之前，先在电脑上试玩每个签名器的画面。只有 KISS Signer 能在浏览器里运行；
其他的要安装到你的电脑上，有些还需要构建工具。

| 签名器 | 模拟器 | 运行在 |
|---|---|---|
| Krux | [Krux 设备模拟器](https://github.com/selfcustody/krux#run-the-device-simulator) | 你的电脑 |
| Jade | [Jade 模拟器](https://github.com/Blockstream/Jade#emulatorvirtualizer-qemu-in-docker) | 你的电脑，在 Docker 里 |
| SeedSigner | [SeedSigner 模拟器](https://github.com/enteropositivo/seedsigner-emulator)，一个社区项目 | 你的电脑 |
| ShieldSigner | [桌面模拟指南](https://github.com/3rdIteration/seedsigner/blob/dev/docs/desktop_simulation.md) | 你的电脑 |
| Specter-DIY | [Specter-DIY 模拟器](https://github.com/cryptoadvance/specter-diy/blob/master/docs/simulator.md) | 你的电脑（Linux 或 macOS） |
| Satochip-DIY | 没有：它是一张没有屏幕的卡 | |
| Kern | [Kern 桌面模拟器](https://github.com/odudex/Kern#desktop-simulator) | 你的电脑 |
| KISS Signer | [KISS Signer 模拟器](https://diybitcoin.github.io/kiss-signer/sim/) | 你的浏览器 |

## 🛒 在哪里买

每个项目自己推荐的开发板购买渠道。KISS Signer 的 README 只写了开发板型号，没有写商店，
所以它这一行列出的是这些开发板在哪里有卖。

| 签名器 | 在哪里买 |
|---|---|
| Krux | [Krux 零件清单](https://selfcustody.github.io/krux/parts/) |
| Jade | [Jade DIY 硬件指南](https://github.com/Blockstream/Jade/tree/master/diy) |
| SeedSigner | Raspberry Pi Zero：[SeedSigner 购物清单](https://github.com/SeedSigner/seedsigner#shopping-list)。ESP32-P4：[附商店链接的开发板列表](https://github.com/kdmukai/seedsigner-micropython-builder#readme) |
| ShieldSigner | [ShieldSigner 购物清单](https://github.com/3rdIteration/seedsigner/blob/dev/docs/shopping_list.md) |
| Specter-DIY | STM32F469 Discovery 开发板已停售。ESP32-P4 移植版：[Waveshare 4.3 英寸开发板](https://www.waveshare.com/esp32-p4-wifi6-touch-lcd-4.3.htm) |
| Satochip-DIY | [Satochip-DIY 购买渠道](https://github.com/3rdIteration/Satochip-DIY#where-to-buy) |
| Kern | [Kern 硬件列表](https://github.com/odudex/Kern#hardware)，每块开发板都附有商店链接 |
| KISS Signer | Waveshare 3.5 英寸：[Waveshare 官方商店](https://www.waveshare.com/esp32-p4-wifi6-touch-lcd-3.5.htm)，或你所在国家的 [Waveshare 经销商](https://www.waveshare.com/distributors)。Guition 4.3 英寸和 7 英寸：在 AliExpress 上搜索 [JC4880P443C](https://www.aliexpress.com/w/wholesale-JC4880P443C.html) 或 [JC1060P470C](https://www.aliexpress.com/w/wholesale-JC1060P470C.html)，或者在你所在国家的 Amazon 上搜索同样的型号 |

<a id="workshop"></a>

## 🛠️ 工作坊：Waveshare 3.5 英寸开发板

签名器是一种不联网的小设备，用来保存你的比特币密钥并签署交易，这样你的密钥永远不会接触电脑或手机。本指南会把一个开源签名器安装（也就是“刷写”）到
[Waveshare ESP32-P4-WIFI6-Touch-LCD-3.5](https://www.waveshare.com/esp32-p4-wifi6-touch-lcd-3.5.htm)
上，这是一块带摄像头和 microSD 卡槽的 3.5 英寸触摸屏开发板。不需要焊接。

📷 **使用方式**：签名器永远不联网。你用它的摄像头扫描二维码，把它和
Sparrow 这类钱包应用配对，签署交易也是用同样的方式。

⚠️ **在工作坊领到开发板后，先开机确认已安装的固件，再决定是否重刷。** 每块板子上预装的固件可能不同。如果已经装好了你想用的应用，就不用重刷。无法确认时，请停下来问工作坊的指导人员。

重新刷写会替换原有固件，也可能清除已保存的数据。只使用练习用助记词和测试网，切勿使用真实密钥或资金。

### 🧰 你需要准备

- 📟 Waveshare 3.5 英寸开发板
- 🔌 一根能传数据的 USB-C 线。只能充电的线可以给开发板供电，但电脑完全识别不到它。
- 💻 一台电脑：SeedSigner 需要 Mac、Linux 或 Windows；Kern 和 KISS Signer 只要电脑上有 **Chrome** 或 **Brave** 就行

### 👉 选择你的签名器

先看开机画面。画面可以帮助辨认应用，但不能证明固件的真伪，也不能说明芯片版本。要换固件时，只选下面一种方法。

- **[Kern](#kern)** 会先显示 Kern 标志，可能接着要求输入 PIN 或显示 **Kern is R&D**，随后进入 **KERN** 菜单。这里使用供研究用的 CI 构建，适用于未锁定的 v1.x 和 v3.x 开发板。
- **[KISS Signer](#kiss)** 开机时用 **FRUIT ISLAND** 游戏掩饰签名功能。在游戏菜单上用手指写出 **KISS**。这里的发行版**仅适用于 v1.x**。v3.x 另有未签名的测试版。
- **[SeedSigner](#seedsigner)** 显示标志后会出现 **Scan / Seeds / Tools / Settings** 菜单。3.5 英寸版是实验性移植版，与 Raspberry Pi 官方版分开开发。

<a id="kern"></a>

## 🌐 Kern

⚠️ 这里的 **Latest CI Build** 是研究用版本，适用于未被 Secure Boot 锁定的 v1.x 和 v3.x 开发板。如果已锁定，请停下。若打算切换固件，请勿启用 **Secure Boot** 锁定，一旦锁定就无法撤销。

需要 **Chrome** 或 **Brave**。Safari 和 Firefox 不能刷写。

1. 把 USB-C 线插到开发板上标有 **UART** 的接口，另一头插到电脑上。

   🐧 **在 Linux 上**，先做下面的 [Linux 步骤](#linux-kern)。

2. 打开 [Kern 网页刷写工具](https://odudex.github.io/Kern/flash/)。
3. 保持 **📦 Latest CI Build** 选中。
4. 在 **Board** 里选 **Waveshare ESP32-P4 3.5" (320×480 SPI)**。列表默认是另一块板子，所以一定要确认这一项。
5. 点 **🔌 Connect**。会弹出一个小窗口：在里面选你的开发板（🍎 名字里有 `usbmodem`，🐧 有 `ttyACM`，🪟 有 `COM`），然后点 **连接**。

   ✅ 按钮下面的黑框里会显示 `Connected to: ESP32-P4`。刷写工具会读取你的芯片，自动选 v1.x 或 v3.x 的版本。

6. 点 **⚡ Flash**，然后等待，不要拔线。

   ✅ 会显示 `Device reset. Flash successful! ✓`。

7. 拔下开发板，等 3 秒，再插回去。

   ✅ 开发板上启动了 Kern。🎉

<details id="linux-kern">
<summary><b>🐧 Linux 步骤：让浏览器能和开发板通信</b></summary>

1. 打开**终端**：按 **Ctrl + Alt + T**。
2. 运行：

   ```bash
   sudo usermod -aG dialout $USER
   ```

   🔒 它会要你输入电脑的密码。输入时什么都不显示，这是正常的，直接输入然后按 **Enter**。

3. **注销电脑再重新登录**，然后回到上面的第 2 步。

</details>

📦 [Kern 0.0.23 预发布版](https://github.com/odudex/Kern/releases)同时提供 3.5 英寸开发板的 v1.x 和 v3.x 版本，与上面选择的 CI 构建不同。

下一步：[🔋 安装电池](#battery)；如果出了问题，看[🩺 故障排除](#troubleshooting)。

<a id="kiss"></a>

## 🌐 KISS Signer

需要 **Chrome** 或 **Brave**。Safari 和 Firefox 不能刷写。

1. 使用两端都是 USB-C 的数据线。把一端插入开发板上标有 **UART** 的接口，另一端连接电脑。仅支持充电的线不能用。

   🐧 **在 Linux 上**，先做下面的 [Linux 步骤](#linux-kiss)。

   ⚠️ 这个发行版仅适用于 **v1.x** 芯片。请先[查看芯片版本](#ss-chip)，然后回到本页。如果芯片是 v3.x，或你不确定版本，请停在这里，不要擦除数据或刷写固件。

2. 打开 [KISS Signer 安装页面](https://diybitcoin.github.io/kiss-signer/)。
3. 在 **Which board is it?** 下面选 **Waveshare 3.5in**。
4. 安装会清除设备上的所有数据。请只用空白的练习板，并且只有在确认这些密钥没有管理任何资金后，才能勾选 **This erases the device. I'm starting with keys that hold nothing.**
5. 点 **Connect and install**。会弹出一个小窗口：在里面选你的开发板（🍎 名字里有 `usbmodem`，🐧 有 `ttyACM`，🪟 有 `COM`），然后点 **连接**。
6. 在下一个窗口里点 **Install KISS Signer (Waveshare 3.5in)**。勾选 **Erase device**，点 **Next**，再点 **Install**。等待，不要拔线。

   ✅ 会显示 **Installation complete!**

7. 拔下开发板，等 3 秒，再插回去。

   ✅ 开发板会启动到 **FRUIT ISLAND**，这是 KISS Signer 首先显示的游戏。🎉

8. 如果屏幕一直是黑的，请停下来，不要重新刷写。仅凭黑屏无法判断芯片版本。请[核对芯片版本](#ss-chip)，并参阅[故障排除](#troubleshooting)。

   ⚠️ 另有未签名的 **v3.x** 测试版，本指南不使用该版本。

<details id="linux-kiss">
<summary><b>🐧 Linux 步骤：让浏览器能和开发板通信</b></summary>

1. 打开**终端**：按 **Ctrl + Alt + T**。
2. 运行：

   ```bash
   sudo usermod -aG dialout $USER
   ```

   🔒 它会要你输入电脑的密码。输入时什么都不显示，这是正常的，直接输入然后按 **Enter**。

3. **注销电脑再重新登录**，然后[检查芯片版本](#ss-chip)。确认是 **v1.x** 后再回到上面的第 2 步。

</details>

下一步：[🔋 安装电池](#battery)；如果出了问题，看[🩺 故障排除](#troubleshooting)。

<a id="seedsigner"></a>

## 💻 SeedSigner 1（实验版）：准备好你的电脑

这块 3.5 英寸开发板使用 Keith 的 [kdmukai/seedsigner-micropython-builder](https://github.com/kdmukai/seedsigner-micropython-builder) 项目提供的实验性 MicroPython 移植版，与 Raspberry Pi 官方版不同。仅使用测试数据。刷写时，在**终端**里使用芯片厂商的工具 `esptool`。点击每条命令的**复制**按钮，把命令粘贴到终端，再按 **Enter**。

<details>
<summary><b>🍎 我用的是 Mac</b></summary>

1. 打开**终端**：按 **Cmd + 空格**，输入 `Terminal`，按 **Enter**。

2. 安装 **Homebrew**，它是 Mac 上给终端用的软件安装工具。如果已经装过就跳过（`brew --version` 会显示版本号）。

   ```bash
   /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
   ```

   🔒 它会要你输入 Mac 的密码。输入时什么都不显示，这是正常的，直接输入然后按 **Enter**。

   ⚠️ 装完后它会显示 **Next steps**，里面有两三条命令。把它们也复制并运行，不然 Mac 找不到 `brew`。

3. 安装 esptool：

   ```bash
   brew install esptool
   ```

</details>

<details>
<summary><b>🐧 我用的是 Linux</b></summary>

1. 打开**终端**：按 **Ctrl + Alt + T**。

2. 让你的用户能和开发板通信：

   ```bash
   sudo usermod -aG dialout $USER
   ```

   🔒 它会要你输入电脑的密码。输入时什么都不显示，这是正常的，直接输入然后按 **Enter**。

3. 安装 `esptool` 和 `unzip`，一次运行一行：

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

4. **注销电脑再重新登录**，然后重新打开终端。

</details>

<details>
<summary><b>🪟 我用的是 Windows</b></summary>

1. 打开 **PowerShell**：按 **Windows 键**，输入 `powershell`，按 **Enter**。

2. 检查有没有 Python：

   ```powershell
   py --version
   ```

   如果失败，先从 [python.org](https://www.python.org/downloads/) 安装 Python，然后关掉 PowerShell 再重新打开。

3. 安装 esptool：

   ```powershell
   py -m pip install --upgrade esptool
   ```

</details>

✅ 检查 esptool 能不能用：

🍎 Mac、🐧 Linux：

```bash
esptool version
```

🪟 Windows：

```powershell
py -m esptool version
```

必须显示 **5.3 或更新**。旧版本刷不了新的芯片：🍎 `brew upgrade esptool`，🐧 `pipx upgrade esptool`，🪟 `py -m pip install --upgrade esptool`。

下一步：[SeedSigner 2：插上开发板并查看芯片](#ss-chip)。

<a id="ss-chip"></a>

## 💻 SeedSigner 2：插上开发板并查看芯片

这块开发板的芯片有两个版本：旧板子是 **v1.x**，新板子是 **v3.x**，每个版本需要各自的 SeedSigner 版本。这一页告诉你自己的是哪一种。

1. 把 USB-C 线插到开发板上标有 **UART** 的接口，另一头插到电脑上。

2. 运行适合你电脑的那一行：

   🍎 Mac：

   ```bash
   esptool -p $(ls /dev/cu.usbmodem* | head -n 1) chip-id
   ```

   🐧 Linux：

   ```bash
   esptool -p $(ls /dev/ttyACM* | head -n 1) chip-id
   ```

   🪟 Windows：

   ```powershell
   py -m esptool chip-id
   ```

3. 找到写着 `ESP32-P4 (revision ...)` 的那一行：

   - `revision v1.3` 或任何 **v1**：你的是 **v1.x** 芯片。
   - `revision v3.0`、`v3.2` 或任何 **v3**：你的是 **v3.x** 芯片。

   记下来：下一页要用到。

下一步：[SeedSigner 3：下载适合你芯片的版本](#ss-download)。

<a id="ss-download"></a>

## 💻 SeedSigner 3（实验版）：下载适合你芯片的版本

只使用与[第 2 步](#ss-chip)查到的芯片版本匹配的实验版。**v1.x** 用 DIYbitcoin 提供的触摸修复版，**v3.x** 用 kdmukai 的构建工具在 GitHub Actions 中生成的文件。不确定芯片版本时，请停下。

<details open>
<summary><b>1️⃣ 我的芯片是 v1.x</b></summary>

点击把
[seedsigner-waveshare-p4-35-pre-rev3-touchfix.zip](https://github.com/DIYbitcoin/guides/releases/download/seedsigner-p4-35-touchfix/seedsigner-waveshare-p4-35-pre-rev3-touchfix.zip)
下载到你的**下载**文件夹。

它带有一个**触摸修复**，让滑动时滚动菜单，而不是按下按钮。这个修复还是一个[未合并的 pull request](https://github.com/kdmukai/esp-board-common/pull/21)，还没有正式进入 SeedSigner。已在一块 v1.3 开发板上测试过。

zip 的 SHA256：
`d372f345a1895f2e90ed5d86cf473136bd69948ec2384de7c8dd9313eea169e5`

</details>

<details open>
<summary><b>3️⃣ 我的芯片是 v3.x</b></summary>

Keith 的版本是在 GitHub 上构建的，下载需要一个免费的 GitHub 账号。

1. 在 [github.com/login](https://github.com/login) 登录，或者先在那里注册一个账号。
2. 打开 [kdmukai 的实验版构建](https://github.com/kdmukai/seedsigner-micropython-builder/actions/workflows/build-firmware.yml?query=branch%3Amain+is%3Asuccess)。
3. 点列表**最上面**的那一个构建，它是最新的。
4. 往下滚到 **Artifacts**，点 **flashable-dist-waveshare-esp32-p4-35**，把它下载到你的**下载**文件夹。

   ⚠️ 一定要确认名字以 **35** 结尾。`43` 的是给 4.3 英寸开发板的，Keith 的 Releases 页面上的文件也是 4.3 英寸的。它们在这块开发板上都启动不了。

</details>

下一步：[SeedSigner 4：解压并刷写](#ss-flash)。

<a id="ss-flash"></a>

## 💻 SeedSigner 4：解压并刷写

1. 开发板保持插在 **UART** 接口上。只运行适合你电脑和芯片的**那一行**。它会进入下载文件夹，解压版本（如果浏览器已经解压好，就直接用那个文件夹），然后刷写。

   🍎 Mac, v1.x 芯片：

   ```bash
   cd ~/Downloads && { [ -f seedsigner-waveshare-p4-35-pre-rev3-touchfix.zip ] && unzip -oq seedsigner-waveshare-p4-35-pre-rev3-touchfix.zip; cd seedsigner-waveshare-p4-35-pre-rev3-touchfix; } && esptool --chip esp32p4 -p $(ls /dev/cu.usbmodem* | head -n 1) write-flash @flash_args
   ```

   🍎 Mac, v3.x 芯片：

   ```bash
   cd ~/Downloads && { [ -f flashable-dist-waveshare-esp32-p4-35.zip ] && unzip -oq flashable-dist-waveshare-esp32-p4-35.zip -d flashable-dist-waveshare-esp32-p4-35; cd flashable-dist-waveshare-esp32-p4-35; } && esptool --chip esp32p4 -p $(ls /dev/cu.usbmodem* | head -n 1) write-flash @flash_args
   ```

   🐧 Linux, v1.x 芯片：

   ```bash
   cd ~/Downloads && { [ -f seedsigner-waveshare-p4-35-pre-rev3-touchfix.zip ] && unzip -oq seedsigner-waveshare-p4-35-pre-rev3-touchfix.zip; cd seedsigner-waveshare-p4-35-pre-rev3-touchfix; } && esptool --chip esp32p4 -p $(ls /dev/ttyACM* | head -n 1) write-flash @flash_args
   ```

   🐧 Linux, v3.x 芯片：

   ```bash
   cd ~/Downloads && { [ -f flashable-dist-waveshare-esp32-p4-35.zip ] && unzip -oq flashable-dist-waveshare-esp32-p4-35.zip -d flashable-dist-waveshare-esp32-p4-35; cd flashable-dist-waveshare-esp32-p4-35; } && esptool --chip esp32p4 -p $(ls /dev/ttyACM* | head -n 1) write-flash @flash_args
   ```

   🪟 Windows, v1.x 芯片：

   ```powershell
   cd ~\Downloads; Expand-Archive -Force seedsigner-waveshare-p4-35-pre-rev3-touchfix.zip .; cd seedsigner-waveshare-p4-35-pre-rev3-touchfix; py -m esptool --chip esp32p4 write-flash "@flash_args"
   ```

   🪟 Windows, v3.x 芯片：

   ```powershell
   cd ~\Downloads; Expand-Archive -Force flashable-dist-waveshare-esp32-p4-35.zip; cd flashable-dist-waveshare-esp32-p4-35; py -m esptool --chip esp32p4 write-flash "@flash_args"
   ```

   大约需要 4 分钟，所以不要拔开发板。开头出现几条 `Deprecated` 警告没关系。

   ✅ 完成后，开发板会重启进入 SeedSigner。🎉

2. 用测试数据试一试：在电脑上打开 [testqrs.com](https://testqrs.com)，把开发板的摄像头对准上面的二维码。那里的助记词是公开的，只能用来练习。

下一步：[🔋 安装电池](#battery)；如果出了问题，看[🩺 故障排除](#troubleshooting)。

<a id="battery"></a>

## 🔋 安装电池

带外壳的 Waveshare 3.5 英寸型号需要配套的 3.7 V 电池和一把小螺丝刀。照片右下角是电池插座。

1. 关闭开发板电源，拔掉 USB 线。取下背面的四个螺丝盖。
2. 拧下四颗螺丝，轻轻抬起后盖。扬声器的连线还接着，别拉扯。
3. 找到电路板角落的电池插座。不要拔动扬声器插头。
4. 将随附电池的插头对准插座，轻轻按入。不要硬塞。
5. 确认插头已完全插入。把两组线整理好，避免被外壳边缘夹住。
6. 装回后盖并拧紧螺丝。按下 PWR 键，确认屏幕亮起。

![打开外壳、插好电池的 Waveshare 3.5 英寸开发板](images/battery.jpg)

<a id="troubleshooting"></a>

## 🩺 故障排除

| 你看到 | 怎么办 |
|---|---|
| 浏览器窗口里没有可以选的开发板 | 用 **Chrome** 或 **Brave**、**UART** 接口和能传数据的线。🐧 做 [Kern](#linux-kern) 或 [KISS Signer](#linux-kiss) 页面上的 Linux 步骤。 |
| `port is busy` 或 `could not open port` | 关掉网页刷写工具的标签页，以及其他正在用开发板的终端，然后再试。 |
| 🍎 `no matches found: /dev/cu.usbmodem*` 或 🐧 `No such file or directory` | 电脑没识别到开发板：用 **UART** 接口和确定能传数据的线。 |
| 🪟 浏览器窗口里没有开发板，或 esptool 找不到开发板 | 打开**设备管理器**，看**端口 (COM 和 LPT)**。如果插上开发板后没有出现新端口，就安装 WCH 的 CH343 驱动，也就是 wch-ic.com 上的 `CH343SER` 安装包。 |
| 🐧 `Permission denied`，或者浏览器打不开开发板 | 做 Linux 步骤，包括注销再重新登录。 |
| `Failed to connect` | 关掉所有正在用开发板的程序，拔下开发板再插回去，然后再试。 |
| 🍎 `brew: command not found` | 运行 Homebrew 装完时显示的 **Next steps** 命令。 |
| 🐧 `esptool: command not found` | 注销再重新登录，然后打开一个新终端。 |
| `requires chip revision in range` | 版本和芯片不匹配：重做 [SeedSigner 2](#ss-chip)，下载另一个版本。 |
| `cd: no such file or directory: …` or `cd: …: No such file or directory` | 下载文件夹里没有这个版本，或者它是另一种芯片的版本：重做 [SeedSigner 3](#ss-download)。 |
| 刷写后屏幕上什么都没有 | 拔下来，等 3 秒，再插回去。检查版本和芯片是否匹配。 |
| `esptool` 刷不了芯片 | 必须是 5.3 或更新：🍎 `brew upgrade esptool`，🐧 `pipx upgrade esptool`，🪟 `py -m pip install --upgrade esptool`。 |

## 🙏 致谢

- [Kern](https://github.com/odudex/Kern)：odudex
- [SeedSigner · 实验性移植版 (ESP32-P4)](https://github.com/kdmukai/seedsigner-micropython-builder)：kdmukai
- [KISS Signer](https://github.com/DIYbitcoin/kiss-signer)：DIYbitcoin
