# 🗂️ 所有 DIY 签名器

每一个开源 DIY 签名器：它能运行在哪些开发板上、代码放在哪里、去哪里提问、怎样先试用，
以及去哪里买它的开发板。

## 📟 每个签名器和它的开发板

| 签名器 | 开发板 | 芯片 | ESP32-P4 |
|---|---|---|---|
| Krux | M5StickV、Maix Amigo、Maix Dock、Maix Cube、Yahboom、WonderMV、TZT、Embed Fire、WonderK PRO | K210 | 开发中 |
| Jade | TTGO T-Display、M5Stack、ESP32-CAM、Waveshare 开发板等 | ESP32、ESP32-S3 | |
| SeedSigner | Raspberry Pi Zero | Raspberry Pi | 能用，尚未发布 |
| ShieldSigner | Raspberry Pi Zero、Luckfox Pico | Raspberry Pi、Rockchip | |
| Specter-DIY | STM32F469 Discovery 开发板 | STM32 | 开发中 |
| Satochip-DIY | J3H145 或 J3R180 javacard | 智能卡 | |
| Kern | Waveshare ESP32-P4 触摸屏开发板、Elecrow CrowPanel | ESP32-P4 | 现在就能运行 |
| KISS Signer | Guition 4.3 英寸、Waveshare 3.5 英寸、Guition 7 英寸 | ESP32-P4 | 现在就能运行 |

## 💬 代码和交流群

🦾 DIYbitcoin 群 [t.me/DIYbitcoin](https://t.me/DIYbitcoin)
欢迎关于这些签名器的任何问题。每个签名器自己的群在下面的表格里。

| 签名器 | 代码 | Telegram |
|---|---|---|
| Krux | [selfcustody/krux](https://github.com/selfcustody/krux) | [t.me/KruxDIY](https://t.me/KruxDIY) |
| Jade | [Blockstream/Jade](https://github.com/Blockstream/Jade) | 有几位 Blockstream 员工在 [DIYbitcoin 群](https://t.me/DIYbitcoin)里 |
| SeedSigner | [SeedSigner/seedsigner](https://github.com/SeedSigner/seedsigner) | [SeedSigner 群](https://t.me/joinchat/GHNuc_nhNQjLPWsS) |
| ShieldSigner | [3rdIteration/seedsigner](https://github.com/3rdIteration/seedsigner) | [ShieldSigner 群](https://t.me/+mp3CIjCQuk0yMjUx) |
| Specter-DIY | [cryptoadvance/specter-diy](https://github.com/cryptoadvance/specter-diy) | [t.me/spectersupport](https://t.me/spectersupport) |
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
| Specter-DIY | STM32F469 Discovery 开发板：[Specter-DIY 购买指南](https://github.com/cryptoadvance/specter-diy/blob/master/docs/shopping.md)。ESP32-P4：待定 |
| Satochip-DIY | [Satochip-DIY 购买渠道](https://github.com/3rdIteration/Satochip-DIY#where-to-buy) |
| Kern | [Kern 硬件列表](https://github.com/odudex/Kern#hardware)，每块开发板都附有商店链接 |
| KISS Signer | Waveshare 3.5 英寸：[Waveshare 官方商店](https://www.waveshare.com/esp32-p4-wifi6-touch-lcd-3.5.htm)，或你所在国家的 [Waveshare 经销商](https://www.waveshare.com/distributors)。Guition 4.3 英寸和 7 英寸：在 AliExpress 上搜索 [JC4880P443C](https://www.aliexpress.com/w/wholesale-JC4880P443C.html) 或 [JC1060P470C](https://www.aliexpress.com/w/wholesale-JC1060P470C.html)，或者在你所在国家的 Amazon 上搜索同样的型号 |
