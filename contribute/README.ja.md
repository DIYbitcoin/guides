# 🤝 コントリビュート

コントリビュートできる FOSS プロジェクトです：コード、テスト、翻訳、ドキュメント、バグ報告。

## 🧭 コントリビュートのしかた

issue と PR のルールはプロジェクトごとに違います。始める前に：

1. **まずプロジェクトのルールを読みます。** 表にリンクのある CONTRIBUTING.md に、issue、PR、コミットメッセージ、テストをどうしてほしいかが書いてあります。ない場合は、README と最近マージされた PR をいくつか読んで、メンテナーが何を受け入れているかを確かめます。

2. **issue か PR か？** プロジェクトによって違うので、1 のルールを確認します。多くのプロジェクトは、自分で直してテストしたバグなら PR を受け付け、新しい機能や大きな変更なら先に issue を求めます。

3. **セキュリティのバグは非公開で伝えます。** 誰かが資金を失ったりシードワードが漏れたりするおそれのあるバグは、issue、PR、チャットに絶対に書かないでください。プロジェクトの SECURITY.md に書かれた方法で報告します。ない場合は、まずメンテナーに個別に連絡します。

4. **よい PR を作ります。** 他の人の作業と重ならないように、まず開いている issue と PR を検索し、変更は小さくまとめ、何を直すのかとどうテストしたかを書き、PR のレビューコメントに返事をします。

5. **issue や PR を Telegram のチャットで共有しないでください。** メンテナーは GitHub で新しい issue と PR をすべて見ています。

## 🛠️ DIY 署名デバイス

| プロジェクト | どんなものか | コントリビュート | セキュリティ |
|---|---|---|---|
| [Krux](https://github.com/selfcustody/krux) | M5StickV や Maix Amigo などの K210 ボード用の署名デバイス | [CONTRIBUTING.md](https://github.com/selfcustody/krux/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/selfcustody/krux/blob/HEAD/SECURITY.md) |
| [Jade](https://github.com/Blockstream/Jade) | ESP32 ボード用の署名デバイス。DIY で作ることも、買うこともできます | なし | [SECURITY.md](https://github.com/Blockstream/Jade/blob/HEAD/SECURITY.md) |
| [SeedSigner](https://github.com/SeedSigner/seedsigner) | Raspberry Pi Zero 用の署名デバイス | なし | [SECURITY.md](https://github.com/SeedSigner/seedsigner/blob/HEAD/SECURITY.md) |
| [ShieldSigner](https://github.com/3rdIteration/seedsigner) | Raspberry Pi Zero と Luckfox Pico 用の SeedSigner のフォーク | なし | [SECURITY.md](https://github.com/3rdIteration/seedsigner/blob/HEAD/SECURITY.md) |
| [Specter-DIY](https://github.com/cryptoadvance/specter-diy) | STM32F469 ディスカバリーボード用の署名デバイス | なし | [SECURITY.md](https://github.com/cryptoadvance/specter-diy/blob/HEAD/SECURITY.md) |
| [Satochip-DIY](https://github.com/3rdIteration/Satochip-DIY) | 空の javacard に入れる Satochip のアプレット | なし | なし |
| [Kern](https://github.com/odudex/Kern) | ESP32-P4 タッチボード用の署名デバイス | [CONTRIBUTING.md](https://github.com/odudex/Kern/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/odudex/Kern/blob/HEAD/SECURITY.md) |
| [KISS Signer](https://github.com/DIYbitcoin/kiss-signer) | ESP32-P4 タッチボード用の署名デバイス | [CONTRIBUTING.md](https://github.com/DIYbitcoin/kiss-signer/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/DIYbitcoin/kiss-signer/blob/HEAD/SECURITY.md) |

## 📚 ライブラリ

| プロジェクト | どんなものか | コントリビュート | セキュリティ |
|---|---|---|---|
| [embit](https://github.com/diybitcoinhardware/embit) | Krux、SeedSigner、Specter-DIY で使われている Python のビットコインライブラリ | なし | [SECURITY.md](https://github.com/diybitcoinhardware/embit/blob/HEAD/SECURITY.md) |
| [libwally-core](https://github.com/ElementsProject/libwally-core) | Jade と KISS Signer で使われている C のビットコインライブラリ | なし | [SECURITY.md](https://github.com/ElementsProject/libwally-core/blob/HEAD/SECURITY.md) |
| [BDK](https://github.com/bitcoindevkit/bdk) | ビットコインウォレットを作るための Rust ライブラリ | [CONTRIBUTING.md](https://github.com/bitcoindevkit/bdk/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/bitcoindevkit/bdk/blob/HEAD/SECURITY.md) |
| [bdk-sp](https://github.com/bitcoindevkit/bdk-sp) | BDK 用のサイレントペイメント。まだ実験的です | [CONTRIBUTING.md](https://github.com/bitcoindevkit/bdk-sp/blob/HEAD/CONTRIBUTING.md) | なし |

## 🟠 ビットコイン

### 👛 ウォレット

| プロジェクト | どんなものか | コントリビュート | セキュリティ |
|---|---|---|---|
| [BlueWallet](https://github.com/BlueWallet/BlueWallet) | スマートフォン用のウォレット | [CONTRIBUTING.md](https://github.com/BlueWallet/BlueWallet/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/BlueWallet/BlueWallet/blob/HEAD/SECURITY.md) |
| [Sparrow](https://github.com/sparrowwallet/sparrow) | デスクトップのウォレット | なし | [SECURITY.md](https://github.com/sparrowwallet/sparrow/blob/HEAD/SECURITY.md) |

### ⛓️ レイヤー1

| プロジェクト | どんなものか | コントリビュート | セキュリティ |
|---|---|---|---|
| [Bitcoin Core](https://github.com/bitcoin/bitcoin) | ビットコインのノードソフトウェア | [CONTRIBUTING.md](https://github.com/bitcoin/bitcoin/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/bitcoin/bitcoin/blob/HEAD/SECURITY.md) |
| [bitcoin-rs](https://github.com/gosuda/bitcoin-rs) | Rust で書かれたフルノード | [CONTRIBUTING.md](https://github.com/gosuda/bitcoin-rs/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/gosuda/bitcoin-rs/blob/HEAD/SECURITY.md) |
| [Floresta](https://github.com/getfloresta/Floresta) | Utreexo を使った軽量なフルノード | [CONTRIBUTING.md](https://github.com/getfloresta/Floresta/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/getfloresta/Floresta/blob/HEAD/SECURITY.md) |
| [electrs](https://github.com/romanz/electrs) | 自分のノード用の Electrum サーバー。ノードのガイドで使います | [CONTRIBUTING.md](https://github.com/romanz/electrs/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/romanz/electrs/blob/HEAD/SECURITY.md) |
| [Frigate](https://github.com/sparrowwallet/frigate) | Sparrow の開発者が作った Electrum サーバー | なし | [SECURITY.md](https://github.com/sparrowwallet/frigate/blob/HEAD/SECURITY.md) |
