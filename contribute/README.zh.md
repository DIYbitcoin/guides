# 🤝 参与贡献

可以参与贡献的 FOSS 项目：代码、测试、翻译、文档、错误报告。

## 🧭 如何参与贡献

每个项目对 issue 和 PR 都有自己的规则。开始之前：

1. **先读项目自己的规则。** 表格里链接的 CONTRIBUTING.md 写明了它希望 issue、PR、提交信息和测试怎么写。如果没有，就读它的 README 和几个最近合并的 PR，看看维护者接受什么。

2. **issue 还是 PR？** 这取决于项目，所以请查看第 1 点里说的规则。大多数项目接受你已经修好并测试过的 bug 的 PR，而新功能或大改动则希望先开 issue。

3. **安全漏洞要私下报告。** 如果一个 bug 可能让别人丢失资金或泄露助记词，绝不要把它发在 issue、PR 或聊天里。按照项目的 SECURITY.md 写的方式报告。如果没有，先私下联系一位维护者。

4. **做一个好的 PR。** 先搜索开放的 issue 和 PR，避免重复别人的工作；改动保持小；说明它修复了什么、你是怎么测试的；并在 PR 里回复审查意见。

5. **不要把你的 issue 或 PR 分享到 Telegram 群里。** 维护者已经能在 GitHub 上看到每个新的 issue 和 PR。

## 🛠️ DIY 签名器

| 项目 | 简介 | 贡献指南 | 安全 |
|---|---|---|---|
| [Krux](https://github.com/selfcustody/krux) | 适用于 M5StickV 和 Maix Amigo 等 K210 开发板的签名器 | [CONTRIBUTING.md](https://github.com/selfcustody/krux/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/selfcustody/krux/blob/HEAD/SECURITY.md) |
| [Jade](https://github.com/Blockstream/Jade) | 适用于 ESP32 开发板的签名器，可以自己 DIY，也可以直接买 | 无 | [SECURITY.md](https://github.com/Blockstream/Jade/blob/HEAD/SECURITY.md) |
| [SeedSigner](https://github.com/SeedSigner/seedsigner) | 适用于 Raspberry Pi Zero 的签名器 | 无 | [SECURITY.md](https://github.com/SeedSigner/seedsigner/blob/HEAD/SECURITY.md) |
| [ShieldSigner](https://github.com/3rdIteration/seedsigner) | SeedSigner 的分支，适用于 Raspberry Pi Zero 和 Luckfox Pico | 无 | [SECURITY.md](https://github.com/3rdIteration/seedsigner/blob/HEAD/SECURITY.md) |
| [Specter-DIY](https://github.com/cryptoadvance/specter-diy) | 适用于 STM32F469 Discovery 开发板的签名器 | 无 | [SECURITY.md](https://github.com/cryptoadvance/specter-diy/blob/HEAD/SECURITY.md) |
| [Satochip-DIY](https://github.com/3rdIteration/Satochip-DIY) | 装在空白 javacard 上的 Satochip applet | 无 | 无 |
| [Kern](https://github.com/odudex/Kern) | 适用于 ESP32-P4 触摸屏开发板的签名器 | [CONTRIBUTING.md](https://github.com/odudex/Kern/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/odudex/Kern/blob/HEAD/SECURITY.md) |
| [KISS Signer](https://github.com/DIYbitcoin/kiss-signer) | 适用于 ESP32-P4 触摸屏开发板的签名器 | [CONTRIBUTING.md](https://github.com/DIYbitcoin/kiss-signer/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/DIYbitcoin/kiss-signer/blob/HEAD/SECURITY.md) |

## 📚 库

| 项目 | 简介 | 贡献指南 | 安全 |
|---|---|---|---|
| [embit](https://github.com/diybitcoinhardware/embit) | Krux、SeedSigner 和 Specter-DIY 使用的 Python 比特币库 | 无 | [SECURITY.md](https://github.com/diybitcoinhardware/embit/blob/HEAD/SECURITY.md) |
| [libwally-core](https://github.com/ElementsProject/libwally-core) | Jade 和 KISS Signer 使用的 C 语言比特币库 | 无 | [SECURITY.md](https://github.com/ElementsProject/libwally-core/blob/HEAD/SECURITY.md) |
| [BDK](https://github.com/bitcoindevkit/bdk) | 用来构建比特币钱包的 Rust 库 | [CONTRIBUTING.md](https://github.com/bitcoindevkit/bdk/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/bitcoindevkit/bdk/blob/HEAD/SECURITY.md) |
| [bdk-sp](https://github.com/bitcoindevkit/bdk-sp) | BDK 的静默支付，仍处于实验阶段 | [CONTRIBUTING.md](https://github.com/bitcoindevkit/bdk-sp/blob/HEAD/CONTRIBUTING.md) | 无 |

## 🟠 比特币

### 👛 钱包

| 项目 | 简介 | 贡献指南 | 安全 |
|---|---|---|---|
| [BlueWallet](https://github.com/BlueWallet/BlueWallet) | 手机钱包 | [CONTRIBUTING.md](https://github.com/BlueWallet/BlueWallet/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/BlueWallet/BlueWallet/blob/HEAD/SECURITY.md) |
| [Sparrow](https://github.com/sparrowwallet/sparrow) | 桌面钱包 | 无 | [SECURITY.md](https://github.com/sparrowwallet/sparrow/blob/HEAD/SECURITY.md) |

### ⛓️ 第一层

| 项目 | 简介 | 贡献指南 | 安全 |
|---|---|---|---|
| [Bitcoin Core](https://github.com/bitcoin/bitcoin) | 比特币节点软件 | [CONTRIBUTING.md](https://github.com/bitcoin/bitcoin/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/bitcoin/bitcoin/blob/HEAD/SECURITY.md) |
| [bitcoin-rs](https://github.com/gosuda/bitcoin-rs) | 用 Rust 编写的全节点 | [CONTRIBUTING.md](https://github.com/gosuda/bitcoin-rs/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/gosuda/bitcoin-rs/blob/HEAD/SECURITY.md) |
| [Floresta](https://github.com/getfloresta/Floresta) | 基于 Utreexo 的轻量全节点 | [CONTRIBUTING.md](https://github.com/getfloresta/Floresta/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/getfloresta/Floresta/blob/HEAD/SECURITY.md) |
| [electrs](https://github.com/romanz/electrs) | 给你自己的节点用的 Electrum 服务器，节点指南里用到了它 | [CONTRIBUTING.md](https://github.com/romanz/electrs/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/romanz/electrs/blob/HEAD/SECURITY.md) |
| [Frigate](https://github.com/sparrowwallet/frigate) | Sparrow 开发者做的 Electrum 服务器 | 无 | [SECURITY.md](https://github.com/sparrowwallet/frigate/blob/HEAD/SECURITY.md) |
