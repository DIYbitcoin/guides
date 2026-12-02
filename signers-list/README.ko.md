# 🗂️ 모든 DIY 서명 장치

모든 오픈 소스 DIY 서명 장치를 정리했어요: 실행되는 보드, 코드가 있는
곳, 질문할 곳, 먼저 써 보는 방법, 보드를 사는 곳이에요.

## 📟 모든 서명 장치와 보드

| 서명 장치 | 보드 | 칩 | ESP32-P4 |
|---|---|---|---|
| Krux | M5StickV, Maix Amigo, Maix Dock, Maix Cube, Yahboom, WonderMV, TZT, Embed Fire, WonderK PRO | K210 | 개발 중 |
| Jade | TTGO T-Display, M5Stack, ESP32-CAM, Waveshare 보드 등 | ESP32, ESP32-S3 | |
| SeedSigner | Raspberry Pi Zero | Raspberry Pi | 작동하지만 아직 출시 전 |
| ShieldSigner | Raspberry Pi Zero, Luckfox Pico | Raspberry Pi, Rockchip | |
| Specter-DIY | STM32F469 디스커버리 보드 | STM32 | 개발 중 |
| Satochip-DIY | J3H145 또는 J3R180 자바카드 | 스마트카드 | |
| Kern | Waveshare ESP32-P4 터치 보드, Elecrow CrowPanel | ESP32-P4 | 지금 작동 |
| KISS Signer | Guition 4.3인치, Waveshare 3.5인치, Guition 7인치 | ESP32-P4 | 지금 작동 |

## 💬 코드와 도움 채팅방

🦾 DIYbitcoin 채팅방 [t.me/DIYbitcoin](https://t.me/DIYbitcoin)에서는
이 서명 장치 어느 것에 대해서든 질문할 수 있어요. 서명 장치마다 따로
있는 채팅방은 아래 표에 있어요.

| 서명 장치 | 코드 | 텔레그램 |
|---|---|---|
| Krux | [selfcustody/krux](https://github.com/selfcustody/krux) | [t.me/KruxDIY](https://t.me/KruxDIY) |
| Jade | [Blockstream/Jade](https://github.com/Blockstream/Jade) | Blockstream 직원 여러 명이 [DIYbitcoin 채팅방](https://t.me/DIYbitcoin)에 있어요 |
| SeedSigner | [SeedSigner/seedsigner](https://github.com/SeedSigner/seedsigner) | [SeedSigner 채팅방](https://t.me/joinchat/GHNuc_nhNQjLPWsS) |
| ShieldSigner | [3rdIteration/seedsigner](https://github.com/3rdIteration/seedsigner) | [ShieldSigner 채팅방](https://t.me/+mp3CIjCQuk0yMjUx) |
| Specter-DIY | [cryptoadvance/specter-diy](https://github.com/cryptoadvance/specter-diy) | [t.me/spectersupport](https://t.me/spectersupport) |
| Satochip-DIY | [3rdIteration/Satochip-DIY](https://github.com/3rdIteration/Satochip-DIY) | [Satochip_DIY 채팅방](https://t.me/+mp3CIjCQuk0yMjUx) |
| Kern | [odudex/Kern](https://github.com/odudex/Kern) | [t.me/kern_custody](https://t.me/kern_custody) |
| KISS Signer | [DIYbitcoin/kiss-signer](https://github.com/DIYbitcoin/kiss-signer) | [t.me/KISS_signer](https://t.me/KISS_signer) |

## 🎮 사기 전에 써 보기

보드를 사기 전에 내 컴퓨터에서 각 서명 장치의 화면을 직접 만져 보세요.
브라우저에서 돌아가는 건 KISS Signer뿐이에요. 나머지는 내 컴퓨터에
설치해야 하고, 일부는 빌드 도구가 필요해요.

| 서명 장치 | 시뮬레이터 | 실행 환경 |
|---|---|---|
| Krux | [Krux 장치 시뮬레이터](https://github.com/selfcustody/krux#run-the-device-simulator) | 내 컴퓨터 |
| Jade | [Jade 에뮬레이터](https://github.com/Blockstream/Jade#emulatorvirtualizer-qemu-in-docker) | 내 컴퓨터, Docker 안에서 |
| SeedSigner | [SeedSigner 에뮬레이터](https://github.com/enteropositivo/seedsigner-emulator), 커뮤니티 프로젝트 | 내 컴퓨터 |
| ShieldSigner | [데스크톱 시뮬레이션 가이드](https://github.com/3rdIteration/seedsigner/blob/dev/docs/desktop_simulation.md) | 내 컴퓨터 |
| Specter-DIY | [Specter-DIY 시뮬레이터](https://github.com/cryptoadvance/specter-diy/blob/master/docs/simulator.md) | 내 컴퓨터 (Linux 또는 macOS) |
| Satochip-DIY | 없음: 화면이 없는 카드예요 | |
| Kern | [Kern 데스크톱 시뮬레이터](https://github.com/odudex/Kern#desktop-simulator) | 내 컴퓨터 |
| KISS Signer | [KISS Signer 시뮬레이터](https://diybitcoin.github.io/kiss-signer/sim/) | 내 브라우저 |

## 🛒 구매처

각 프로젝트가 안내하는 보드 구매처예요. KISS Signer의 README는 보드
이름만 적고 매장은 적지 않아서, 그 줄에는 보드를 파는 곳을 적었어요.

| 서명 장치 | 구매처 |
|---|---|
| Krux | [Krux 부품 목록](https://selfcustody.github.io/krux/parts/) |
| Jade | [Jade DIY 하드웨어 가이드](https://github.com/Blockstream/Jade/tree/master/diy) |
| SeedSigner | Raspberry Pi Zero: [SeedSigner 쇼핑 목록](https://github.com/SeedSigner/seedsigner#shopping-list). ESP32-P4: [스토어 링크가 있는 보드 목록](https://github.com/kdmukai/seedsigner-micropython-builder#readme) |
| ShieldSigner | [ShieldSigner 쇼핑 목록](https://github.com/3rdIteration/seedsigner/blob/dev/docs/shopping_list.md) |
| Specter-DIY | STM32F469 디스커버리 보드: [Specter-DIY 쇼핑 가이드](https://github.com/cryptoadvance/specter-diy/blob/master/docs/shopping.md). ESP32-P4: 미정 |
| Satochip-DIY | [Satochip-DIY 구매처](https://github.com/3rdIteration/Satochip-DIY#where-to-buy) |
| Kern | [Kern 하드웨어 목록](https://github.com/odudex/Kern#hardware), 보드마다 스토어 링크가 있어요 |
| KISS Signer | Waveshare 3.5인치: [Waveshare 스토어](https://www.waveshare.com/esp32-p4-wifi6-touch-lcd-3.5.htm) 또는 내 나라의 [Waveshare 판매점](https://www.waveshare.com/distributors). Guition 4.3인치와 7인치: AliExpress에서 [JC4880P443C](https://www.aliexpress.com/w/wholesale-JC4880P443C.html)나 [JC1060P470C](https://www.aliexpress.com/w/wholesale-JC1060P470C.html)를 검색하거나, 내 나라의 Amazon에서 같은 모델 번호를 검색하세요 |
