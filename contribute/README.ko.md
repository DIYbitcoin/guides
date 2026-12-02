# 🤝 기여하기

기여할 수 있는 FOSS 프로젝트예요: 코드, 테스트, 번역, 문서, 버그 제보.

## 🧭 기여하는 방법

프로젝트마다 이슈와 PR에 관한 규칙이 따로 있어요. 시작하기 전에:

1. **먼저 프로젝트의 규칙을 읽어요.** 표에 링크된 CONTRIBUTING.md에 이슈, PR, 커밋 메시지, 테스트를 어떻게 원하는지 나와 있어요. 없다면 README와 최근에 병합된 PR 몇 개를 읽고 메인테이너가 무엇을 받아들이는지 살펴봐요.

2. **이슈일까, PR일까?** 프로젝트마다 다르니 1번에서 말한 규칙을 확인해요. 대부분은 직접 고치고 테스트한 버그라면 PR을 받고, 새 기능이나 큰 변경이라면 먼저 이슈를 원해요.

3. **보안 버그는 비공개로 알려요.** 누군가의 자금을 잃게 하거나 시드 단어를 유출할 수 있는 버그라면 이슈, PR, 채팅에 절대 올리지 마세요. 프로젝트의 SECURITY.md에 적힌 방법으로 제보해요. 없다면 먼저 메인테이너에게 비공개로 연락해요.

4. **좋은 PR을 만들어요.** 다른 사람의 작업을 반복하지 않도록 먼저 열린 이슈와 PR을 검색하고, 변경은 작게 유지하고, 무엇을 고치는지와 어떻게 테스트했는지 적고, PR에 달린 리뷰 댓글에 답해요.

5. **이슈나 PR을 텔레그램 채팅에 공유하지 마세요.** 메인테이너는 GitHub에서 새 이슈와 PR을 이미 모두 보고 있어요.

## 🛠️ DIY 서명 장치

| 프로젝트 | 설명 | 기여 안내 | 보안 |
|---|---|---|---|
| [Krux](https://github.com/selfcustody/krux) | M5StickV, Maix Amigo 같은 K210 보드용 서명 장치 | [CONTRIBUTING.md](https://github.com/selfcustody/krux/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/selfcustody/krux/blob/HEAD/SECURITY.md) |
| [Jade](https://github.com/Blockstream/Jade) | DIY로 만들거나 사서 쓰는 ESP32 보드용 서명 장치 | 없음 | [SECURITY.md](https://github.com/Blockstream/Jade/blob/HEAD/SECURITY.md) |
| [SeedSigner](https://github.com/SeedSigner/seedsigner) | Raspberry Pi Zero용 서명 장치 | 없음 | [SECURITY.md](https://github.com/SeedSigner/seedsigner/blob/HEAD/SECURITY.md) |
| [ShieldSigner](https://github.com/3rdIteration/seedsigner) | Raspberry Pi Zero와 Luckfox Pico용 SeedSigner 포크 | 없음 | [SECURITY.md](https://github.com/3rdIteration/seedsigner/blob/HEAD/SECURITY.md) |
| [Specter-DIY](https://github.com/cryptoadvance/specter-diy) | STM32F469 디스커버리 보드용 서명 장치 | 없음 | [SECURITY.md](https://github.com/cryptoadvance/specter-diy/blob/HEAD/SECURITY.md) |
| [Satochip-DIY](https://github.com/3rdIteration/Satochip-DIY) | 빈 자바카드용 Satochip 애플릿 | 없음 | 없음 |
| [Kern](https://github.com/odudex/Kern) | ESP32-P4 터치 보드용 서명 장치 | [CONTRIBUTING.md](https://github.com/odudex/Kern/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/odudex/Kern/blob/HEAD/SECURITY.md) |
| [KISS Signer](https://github.com/DIYbitcoin/kiss-signer) | ESP32-P4 터치 보드용 서명 장치 | [CONTRIBUTING.md](https://github.com/DIYbitcoin/kiss-signer/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/DIYbitcoin/kiss-signer/blob/HEAD/SECURITY.md) |

## 📚 라이브러리

| 프로젝트 | 설명 | 기여 안내 | 보안 |
|---|---|---|---|
| [embit](https://github.com/diybitcoinhardware/embit) | Krux, SeedSigner, Specter-DIY가 쓰는 Python 비트코인 라이브러리 | 없음 | [SECURITY.md](https://github.com/diybitcoinhardware/embit/blob/HEAD/SECURITY.md) |
| [libwally-core](https://github.com/ElementsProject/libwally-core) | Jade와 KISS Signer가 쓰는 C 비트코인 라이브러리 | 없음 | [SECURITY.md](https://github.com/ElementsProject/libwally-core/blob/HEAD/SECURITY.md) |
| [BDK](https://github.com/bitcoindevkit/bdk) | 비트코인 지갑을 만드는 Rust 라이브러리 | [CONTRIBUTING.md](https://github.com/bitcoindevkit/bdk/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/bitcoindevkit/bdk/blob/HEAD/SECURITY.md) |
| [bdk-sp](https://github.com/bitcoindevkit/bdk-sp) | BDK용 사일런트 페이먼트, 아직 실험 단계예요 | [CONTRIBUTING.md](https://github.com/bitcoindevkit/bdk-sp/blob/HEAD/CONTRIBUTING.md) | 없음 |

## 🟠 비트코인

### 👛 지갑

| 프로젝트 | 설명 | 기여 안내 | 보안 |
|---|---|---|---|
| [BlueWallet](https://github.com/BlueWallet/BlueWallet) | 모바일 지갑 | [CONTRIBUTING.md](https://github.com/BlueWallet/BlueWallet/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/BlueWallet/BlueWallet/blob/HEAD/SECURITY.md) |
| [Sparrow](https://github.com/sparrowwallet/sparrow) | 데스크톱 지갑 | 없음 | [SECURITY.md](https://github.com/sparrowwallet/sparrow/blob/HEAD/SECURITY.md) |

### ⛓️ 레이어 1

| 프로젝트 | 설명 | 기여 안내 | 보안 |
|---|---|---|---|
| [Bitcoin Core](https://github.com/bitcoin/bitcoin) | 비트코인 노드 소프트웨어 | [CONTRIBUTING.md](https://github.com/bitcoin/bitcoin/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/bitcoin/bitcoin/blob/HEAD/SECURITY.md) |
| [bitcoin-rs](https://github.com/gosuda/bitcoin-rs) | Rust로 작성된 풀 노드 | [CONTRIBUTING.md](https://github.com/gosuda/bitcoin-rs/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/gosuda/bitcoin-rs/blob/HEAD/SECURITY.md) |
| [Floresta](https://github.com/getfloresta/Floresta) | Utreexo 기반의 가벼운 풀 노드 | [CONTRIBUTING.md](https://github.com/getfloresta/Floresta/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/getfloresta/Floresta/blob/HEAD/SECURITY.md) |
| [electrs](https://github.com/romanz/electrs) | 내 노드용 Electrum 서버, 노드 가이드에서 써요 | [CONTRIBUTING.md](https://github.com/romanz/electrs/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/romanz/electrs/blob/HEAD/SECURITY.md) |
| [Frigate](https://github.com/sparrowwallet/frigate) | Sparrow 개발자가 만든 Electrum 서버 | 없음 | [SECURITY.md](https://github.com/sparrowwallet/frigate/blob/HEAD/SECURITY.md) |
