# 🗂️ すべての DIY 署名デバイス

オープンソースの DIY 署名デバイスすべてについて、動くボード、コードの場所、質問できる場所、先に試す方法、ボードの購入先をまとめました。

## 📟 すべての署名デバイスとそのボード

| 署名デバイス | ボード | チップ | ESP32-P4 |
|---|---|---|---|
| Krux | M5StickV、Maix Amigo、Maix Dock、Maix Cube、Yahboom、WonderMV、TZT、Embed Fire、WonderK PRO | K210 | 開発中 |
| Jade | TTGO T-Display、M5Stack、ESP32-CAM、Waveshare のボードなど | ESP32、ESP32-S3 | |
| SeedSigner | Raspberry Pi Zero | Raspberry Pi | 動くが、まだリリースされていない |
| ShieldSigner | Raspberry Pi Zero、Luckfox Pico | Raspberry Pi、Rockchip | |
| Specter-DIY | STM32F469 ディスカバリーボード | STM32 | 開発中 |
| Satochip-DIY | J3H145 または J3R180 の javacard | スマートカード | |
| Kern | Waveshare の ESP32-P4 タッチボード、Elecrow CrowPanel | ESP32-P4 | すでに動く |
| KISS Signer | Guition 4.3インチ、Waveshare 3.5インチ、Guition 7インチ | ESP32-P4 | すでに動く |

## 💬 コードとヘルプのチャット

🦾 DIYbitcoin チャット [t.me/DIYbitcoin](https://t.me/DIYbitcoin) では、これらの署名デバイスのどれについても質問できます。それぞれの署名デバイス専用のチャットは、下の表にあります。

| 署名デバイス | コード | Telegram |
|---|---|---|
| Krux | [selfcustody/krux](https://github.com/selfcustody/krux) | [t.me/KruxDIY](https://t.me/KruxDIY) |
| Jade | [Blockstream/Jade](https://github.com/Blockstream/Jade) | [DIYbitcoin チャット](https://t.me/DIYbitcoin)に Blockstream の社員が何人かいます |
| SeedSigner | [SeedSigner/seedsigner](https://github.com/SeedSigner/seedsigner) | [SeedSigner チャット](https://t.me/joinchat/GHNuc_nhNQjLPWsS) |
| ShieldSigner | [3rdIteration/seedsigner](https://github.com/3rdIteration/seedsigner) | [ShieldSigner チャット](https://t.me/+mp3CIjCQuk0yMjUx) |
| Specter-DIY | [cryptoadvance/specter-diy](https://github.com/cryptoadvance/specter-diy) | [t.me/spectersupport](https://t.me/spectersupport) |
| Satochip-DIY | [3rdIteration/Satochip-DIY](https://github.com/3rdIteration/Satochip-DIY) | [Satochip_DIY チャット](https://t.me/+mp3CIjCQuk0yMjUx) |
| Kern | [odudex/Kern](https://github.com/odudex/Kern) | [t.me/kern_custody](https://t.me/kern_custody) |
| KISS Signer | [DIYbitcoin/kiss-signer](https://github.com/DIYbitcoin/kiss-signer) | [t.me/KISS_signer](https://t.me/KISS_signer) |

## 🎮 買う前に試す

ボードを買う前に、パソコンでそれぞれの署名デバイスの画面を試せます。ブラウザで動くのは KISS Signer だけです。ほかはパソコンにインストールするもので、ビルドツールが必要なものもあります。

| 署名デバイス | シミュレーター | 動く場所 |
|---|---|---|
| Krux | [Krux デバイスシミュレーター](https://github.com/selfcustody/krux#run-the-device-simulator) | 自分のパソコン |
| Jade | [Jade エミュレーター](https://github.com/Blockstream/Jade#emulatorvirtualizer-qemu-in-docker) | 自分のパソコン（Docker の中） |
| SeedSigner | [SeedSigner エミュレーター](https://github.com/enteropositivo/seedsigner-emulator)、コミュニティのプロジェクト | 自分のパソコン |
| ShieldSigner | [デスクトップシミュレーションのガイド](https://github.com/3rdIteration/seedsigner/blob/dev/docs/desktop_simulation.md) | 自分のパソコン |
| Specter-DIY | [Specter-DIY シミュレーター](https://github.com/cryptoadvance/specter-diy/blob/master/docs/simulator.md) | 自分のパソコン（Linux または macOS） |
| Satochip-DIY | なし：画面のないカードです | |
| Kern | [Kern デスクトップシミュレーター](https://github.com/odudex/Kern#desktop-simulator) | 自分のパソコン |
| KISS Signer | [KISS Signer シミュレーター](https://diybitcoin.github.io/kiss-signer/sim/) | 自分のブラウザ |

## 🛒 購入先

それぞれのプロジェクトが案内しているボードの購入先です。KISS Signer の README はボードの名前だけでストアを挙げていないので、その行には販売している場所を載せています。

| 署名デバイス | 購入先 |
|---|---|
| Krux | [Krux の部品リスト](https://selfcustody.github.io/krux/parts/) |
| Jade | [Jade の DIY ハードウェアガイド](https://github.com/Blockstream/Jade/tree/master/diy) |
| SeedSigner | Raspberry Pi Zero：[SeedSigner の買い物リスト](https://github.com/SeedSigner/seedsigner#shopping-list)。ESP32-P4：[ストアへのリンク付きのボード一覧](https://github.com/kdmukai/seedsigner-micropython-builder#readme) |
| ShieldSigner | [ShieldSigner の買い物リスト](https://github.com/3rdIteration/seedsigner/blob/dev/docs/shopping_list.md) |
| Specter-DIY | STM32F469 ディスカバリーボード：[Specter-DIY の購入ガイド](https://github.com/cryptoadvance/specter-diy/blob/master/docs/shopping.md)。ESP32-P4：未定 |
| Satochip-DIY | [Satochip-DIY の購入先](https://github.com/3rdIteration/Satochip-DIY#where-to-buy) |
| Kern | [Kern のハードウェア一覧](https://github.com/odudex/Kern#hardware)、ボードごとにストアへのリンクがあります |
| KISS Signer | Waveshare 3.5インチ：[Waveshare のストア](https://www.waveshare.com/esp32-p4-wifi6-touch-lcd-3.5.htm)か、自分の国の [Waveshare 販売代理店](https://www.waveshare.com/distributors)。Guition 4.3インチと7インチ：AliExpress で [JC4880P443C](https://www.aliexpress.com/w/wholesale-JC4880P443C.html) か [JC1060P470C](https://www.aliexpress.com/w/wholesale-JC1060P470C.html) を検索するか、自分の国の Amazon で同じ型番を検索します |
